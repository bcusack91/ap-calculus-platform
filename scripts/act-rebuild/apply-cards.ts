/**
 * The flashcard decks of the rebuilt ACT topics, one seed file per topic:
 * prisma/card-seeds/cards-act-<name>.json, where the topic slug is
 * act-<name>-act (see lesson-yield-pipeline/act-rebuild). Same rules as
 * scripts/apply-sat-topic-cards.ts. Idempotent: a card is matched by
 * its front (or its `renameFrom` front, so a reworded card keeps its students'
 * progress), updated when its text differs, created when missing. Cards on the
 * topic that are not in the file are listed and left alone.
 *
 *   npx tsx scripts/act-rebuild/apply-cards.ts <name> [<name> ...]   # local database
 *   npx tsx scripts/act-rebuild/apply-cards.ts --all
 *   PROD=1 [DRY_RUN=1] npx tsx scripts/act-rebuild/apply-cards.ts --all
 */
import { config } from 'dotenv'
config({ path: process.env.PROD ? '.env' : '.env.local', override: true })
import fs from 'fs'
import katex from 'katex'
import { PrismaClient } from '@prisma/client'

type Seed = { topicSlug: string; front: string; back: string; renameFrom?: string }
const DRY = !!process.env.DRY_RUN
const HOST = new URL(process.env.DATABASE_URL ?? 'postgres://x').hostname
if (process.env.PROD ? !HOST.endsWith('neon.tech') : !/^(localhost|127\.0\.0\.1)$/.test(HOST)) {
  throw new Error(`Refusing to run: ${process.env.PROD ? 'PROD set but the database is not Neon' : 'database is not local'} (${HOST})`)
}

function mathProblems(text: string): string[] {
  const out: string[] = []
  if ((text.replace(/\\\$/g, '').match(/\$/g) ?? []).length % 2) out.push('unpaired $')
  for (const m of text.matchAll(/\$\$([^$]+)\$\$|\$([^$]+)\$/g)) {
    try { katex.renderToString(m[1] ?? m[2], { throwOnError: true }) } catch (e) { out.push(`KaTeX: ${(e as Error).message.slice(0, 80)}`) }
  }
  return out
}

async function main() {
  const args = process.argv.slice(2)
  const names = args.includes('--all')
    ? fs.readdirSync('prisma/card-seeds').filter((f) => /^cards-act-.+\.json$/.test(f)).map((f) => f.replace(/^cards-act-|\.json$/g, ''))
    : args
  if (names.length === 0) throw new Error('usage: apply-cards.ts <name> [<name> ...] | --all')
  const seeds = names.flatMap((n) => JSON.parse(fs.readFileSync(`prisma/card-seeds/cards-act-${n}.json`, 'utf8')) as Seed[])
  const errors = seeds.flatMap((s) => [...mathProblems(s.front), ...mathProblems(s.back)].map((p) => `${s.front.slice(0, 50)}: ${p}`))
  for (const s of seeds) if (s.front.length < 8 || s.front.length > 400 || s.back.length < 3 || s.back.length > 700) errors.push(`${s.front.slice(0, 50)}: length`)
  if (errors.length) { console.error(errors.join('\n')); process.exit(1) }

  const prisma = new PrismaClient()
  for (const slug of [...new Set(seeds.map((s) => s.topicSlug))]) {
    const topic = await prisma.topic.findUnique({ where: { slug }, select: { id: true } })
    if (!topic) throw new Error(`no topic ${slug}`)
    const existing = await prisma.flashcard.findMany({ where: { topicId: topic.id, videoDeck: null }, select: { id: true, front: true, back: true } })
    const byFront = new Map(existing.map((c) => [c.front, c]))
    const kept = new Set<string>()
    let created = 0, updated = 0, same = 0
    for (const s of seeds.filter((x) => x.topicSlug === slug)) {
      const row = byFront.get(s.front) ?? (s.renameFrom ? byFront.get(s.renameFrom) : undefined)
      if (!row) { created++; if (!DRY) await prisma.flashcard.create({ data: { topicId: topic.id, front: s.front, back: s.back } }); continue }
      kept.add(row.id)
      if (row.front === s.front && row.back === s.back) { same++; continue }
      updated++
      if (!DRY) await prisma.flashcard.update({ where: { id: row.id }, data: { front: s.front, back: s.back } })
    }
    const extra = existing.filter((c) => !kept.has(c.id))
    console.log(`${slug}: created ${created}, updated ${updated}, unchanged ${same}${DRY ? ' (dry run)' : ''}`)
    for (const c of extra) console.log(`  not in the file, left alone: ${c.front.slice(0, 70)}`)
  }
  await prisma.$disconnect()
}
main().catch((e) => { console.error(e); process.exit(1) })
