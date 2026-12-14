/**
 * Carry the W8 flashcard fixes (Dec 2026 overhaul) to a database.
 *
 * The export/seed JSON files are snapshots: production never re-reads them
 * (restore-flashcards.ts and import-card-seeds.ts only insert cards whose front
 * is new, so after a front rewrite they would ADD a second copy). This script
 * edits the existing rows instead, from scripts/overhaul/card-fixes-manifest.json
 * (built by build-card-manifest.ts + card-structure.ts):
 *
 *   update  row matched by (topic slug, old front, old back); front/back/hint
 *           changed in place, so id, examYield, videoDeck and every student's
 *           progress stay. Falls back to (topic, old front) only when exactly
 *           one row matches, and says so.
 *   delete  MCAT parent-topic copy of a card that also sits on a subtopic.
 *           Before the row goes, each FlashcardProgress row moves to the kept
 *           card (unless that student already has one in that context, in
 *           which case theirs on the kept card wins), FlashcardReviewLog rows
 *           are re-pointed, and card-check attempt items are re-pointed.
 *   insert  second half of a split card, after its first half's topic; it
 *           copies lessonPart / isPremium / examYield from that card.
 *
 * Also rewrites `front` inside FlashcardCheckAttempt.items for updated cards,
 * so an open check and the variant rotation keep resolving.
 *
 * Never guesses: anything that does not match exactly (or uniquely) is listed
 * as a miss and left alone. Idempotent: a row already carrying the new text is
 * counted as done. New text must pass the import-card-seeds KaTeX/cloze gate
 * (or have failed it already before the edit).
 *
 *   npx tsx scripts/overhaul/apply-card-fixes.ts                  local, dry run
 *   APPLY=1 npx tsx scripts/overhaul/apply-card-fixes.ts          local, write
 *   PROD=1 npx tsx scripts/overhaul/apply-card-fixes.ts           production, dry run (owner only)
 *   PROD=1 APPLY=1 npx tsx scripts/overhaul/apply-card-fixes.ts   production, write (owner only)
 *
 * Writes a before-image backup of every row it will touch to
 * scripts/overhaul/_card-fixes-backup-<local|prod>-<stamp>.json before writing.
 */
import { config } from 'dotenv'
config({ path: process.env.PROD === '1' ? '.env' : '.env.local', override: true })
import fs from 'fs'
import path from 'path'
import katex from 'katex'
import { PrismaClient, Prisma } from '@prisma/client'
import { clozeInsideMath } from '../../src/lib/cloze-utils'

const PROD = process.env.PROD === '1'
const APPLY = process.env.APPLY === '1'
const MANIFEST = process.env.MANIFEST ?? 'scripts/overhaul/card-fixes-manifest.json'

interface CardText { front: string; back: string; hint: string | null }
type Op =
  | { op: 'update'; source: string; topicSlug: string; old: CardText; new: CardText }
  | { op: 'delete'; source: string; topicSlug: string; old: CardText; keep: { topicSlug: string; front: string; back: string } }
  | { op: 'insert'; source: string; topicSlug: string; new: CardText; after: { front: string } }

/** Same rules as validateText in scripts/import-card-seeds.ts, minus the unicode-script rule (existing cards use it). */
function gate(text: string): string | null {
  for (const seg of text.match(/\$\$?[^$]+\$\$?/g) ?? []) {
    const inner = seg.replace(/^\$\$?|\$\$?$/g, '')
    if (/(?<!\\)[&%]/.test(inner)) return 'bare & or % in math'
    try { katex.renderToString(inner, { throwOnError: true }) } catch (e) { return `katex: ${(e as Error).message.slice(0, 80)}` }
  }
  const opens = (text.match(/\{\{/g) ?? []).length
  if (opens > 0) {
    if (opens !== (text.match(/\}\}/g) ?? []).length) return 'unbalanced cloze braces'
    if (!/\{\{(?:c\d+::)?(?:[^{}]|\{[^{}]*\})+\}\}/.test(text)) return 'malformed cloze'
    if (clozeInsideMath(text)) return 'cloze inside $…$'
  }
  return null
}
const gateNew = (oldT: string | null, newT: string | null) => {
  if (newT == null || newT === oldT) return null
  const r = gate(newT)
  return r && (oldT == null || gate(oldT) == null) ? r : null
}

type Row = { id: string; topicId: string; front: string; back: string; hint: string | null; lessonPart: number | null; isPremium: boolean; examYield: string | null; topic: { slug: string } }

async function main() {
  const url = process.env.DATABASE_URL ?? ''
  const host = url.replace(/.*@/, '').split('/')[0].split('?')[0].split(':')[0]
  if (!host) throw new Error('DATABASE_URL is empty after loading the env file')
  const local = host === 'localhost' || host === '127.0.0.1'
  if (!PROD && !local) throw new Error(`refusing: .env.local points at ${host}, not localhost (production needs PROD=1)`)
  console.log(`DB: ${PROD ? 'PRODUCTION (.env)' : 'local (.env.local)'} → ${host}; ${APPLY ? 'WRITING' : 'DRY RUN (APPLY=1 to write)'}`)

  const ops = (JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) as { ops: Op[] }).ops
  if (!Array.isArray(ops)) throw new Error(`${MANIFEST} has no ops; run card-structure.ts --apply first`)
  const prisma = new PrismaClient()

  const slugs = [...new Set(ops.flatMap((o) => (o.op === 'delete' ? [o.topicSlug, o.keep.topicSlug] : [o.topicSlug])))]
  const rows: Row[] = await prisma.flashcard.findMany({
    where: { topic: { slug: { in: slugs } } },
    select: { id: true, topicId: true, front: true, back: true, hint: true, lessonPart: true, isPremium: true, examYield: true, topic: { select: { slug: true } } },
  })
  const bySlug = new Map<string, Row[]>()
  for (const r of rows) bySlug.set(r.topic.slug, [...(bySlug.get(r.topic.slug) ?? []), r])
  const find = (slug: string, front: string, back?: string): { row?: Row; how: string } => {
    const list = bySlug.get(slug) ?? []
    if (back !== undefined) {
      const exact = list.filter((r) => r.front === front && r.back === back)
      if (exact.length === 1) return { row: exact[0], how: 'exact' }
      if (exact.length > 1) return { how: `ambiguous: ${exact.length} rows with this front and back` }
    }
    const byFront = list.filter((r) => r.front === front)
    if (byFront.length === 1) return { row: byFront[0], how: back !== undefined ? 'front-only' : 'exact' }
    const trimmed = list.filter((r) => r.front.trim() === front.trim())
    if (trimmed.length === 1) return { row: trimmed[0], how: 'front-trimmed' }
    return { how: byFront.length > 1 ? `ambiguous: ${byFront.length} rows with this front` : 'no row' }
  }

  // Deletes and split anchors name cards by their NEW text; the live row may
  // still hold the old text (its update is in this same run).
  const oldOf = new Map<string, CardText>()
  for (const o of ops) if (o.op === 'update') oldOf.set(`${o.topicSlug}\u0000${o.new.front}\u0000${o.new.back}`, o.old)
  const oldFrontOf = new Map<string, string>()
  for (const o of ops) if (o.op === 'update') oldFrontOf.set(`${o.topicSlug}\u0000${o.new.front}`, o.old.front)
  const findNew = (slug: string, front: string, back?: string) => {
    const r = find(slug, front, back)
    if (r.row) return r
    const prev = back !== undefined ? oldOf.get(`${slug}\u0000${front}\u0000${back}`) : undefined
    if (prev) return find(slug, prev.front, prev.back)
    const pf = oldFrontOf.get(`${slug}\u0000${front}`)
    return pf !== undefined ? find(slug, pf) : r
  }

  const misses: string[] = []
  const notes: string[] = []
  const gateFails: string[] = []
  const updates: { row: Row; data: { front?: string; back?: string; hint?: string | null }; op: Op }[] = []
  const deletes: { row: Row; keep: Row; op: Op }[] = []
  const inserts: { anchor: Row; card: CardText; op: Op }[] = []
  let already = 0

  for (const o of ops) {
    if (o.op === 'update') {
      let { row, how } = find(o.topicSlug, o.old.front, o.old.back)
      if (!row) {
        const done = find(o.topicSlug, o.new.front, o.new.back)
        if (done.row && done.row.back === o.new.back) { already++; continue }
        // a parent-topic copy that this manifest also deletes (an earlier run removed it)
        if (ops.some((d) => d.op === 'delete' && d.topicSlug === o.topicSlug && d.old.front === o.new.front)) { already++; continue }
        misses.push(`update ${o.source} [${o.topicSlug}] ${how}: ${o.old.front.slice(0, 80)}`)
        continue
      }
      const data: { front?: string; back?: string; hint?: string | null } = {}
      if (o.new.front !== o.old.front && row.front !== o.new.front) data.front = o.new.front
      // only touch the back when the live back is the one the export recorded
      if (o.new.back !== o.old.back) {
        if (row.back === o.old.back) data.back = o.new.back
        else if (row.back !== o.new.back) misses.push(`update ${o.source} back NOT changed (live back differs from the export): ${o.old.front.slice(0, 70)}`)
      }
      if (o.new.hint !== o.old.hint && (row.hint ?? null) === o.old.hint) data.hint = o.new.hint
      if (!Object.keys(data).length) { already++; continue }
      if (how !== 'exact') notes.push(`update ${o.source} matched ${how} (live back differs from the export): ${o.old.front.slice(0, 70)}`)
      const g = gateNew(row.front, data.front ?? null) ?? gateNew(row.back, data.back ?? null) ?? gateNew(row.hint, data.hint ?? null)
      if (g) { gateFails.push(`update ${o.source}: ${g}`); continue }
      updates.push({ row, data, op: o })
    } else if (o.op === 'delete') {
      const d = findNew(o.topicSlug, o.old.front, o.old.back)
      const k = findNew(o.keep.topicSlug, o.keep.front, o.keep.back)
      if (!d.row) { if (d.how === 'no row') already++; else misses.push(`delete ${o.source} [${o.topicSlug}] ${d.how}`); continue }
      if (!k.row) { misses.push(`delete ${o.source}: kept card on ${o.keep.topicSlug} ${k.how}; NOT deleting`); continue }
      if (d.row.back !== k.row.back) notes.push(`delete ${o.source}: live backs differ slightly from the kept card's`)
      deletes.push({ row: d.row, keep: k.row, op: o })
    } else {
      const list = bySlug.get(o.topicSlug) ?? []
      if (list.some((r) => r.front.trim().toLowerCase() === o.new.front.trim().toLowerCase())) { already++; continue }
      const a = findNew(o.topicSlug, o.after.front)
      if (!a.row) { misses.push(`insert ${o.source}: anchor card ${a.how}: ${o.after.front.slice(0, 70)}`); continue }
      const g = gate(o.new.front) ?? gate(o.new.back)
      if (g) { gateFails.push(`insert ${o.source}: ${g}`); continue }
      inserts.push({ anchor: a.row, card: o.new, op: o })
    }
  }

  const delIds = deletes.map((d) => d.row.id)
  // no point rewriting a row that is about to be deleted
  for (let i = updates.length - 1; i >= 0; i--) if (delIds.includes(updates[i].row.id)) updates.splice(i, 1)
  const progress = delIds.length ? await prisma.flashcardProgress.findMany({ where: { flashcardId: { in: delIds } } }) : []
  const logs = delIds.length ? await prisma.flashcardReviewLog.count({ where: { flashcardId: { in: delIds } } }) : 0

  console.log(`ops in manifest: ${ops.length}`)
  console.log(`  updates to write: ${updates.length}`)
  console.log(`  deletes: ${deletes.length} (moving ${progress.length} progress rows, re-pointing ${logs} review-log rows)`)
  console.log(`  inserts: ${inserts.length}`)
  console.log(`  already applied / absent: ${already}`)
  console.log(`  misses (left alone): ${misses.length}`)
  console.log(`  gate failures (left alone): ${gateFails.length}`)
  for (const m of [...misses, ...gateFails]) console.log('  MISS ' + m)
  for (const n of notes) console.log('  NOTE ' + n)
  if (!APPLY) { await prisma.$disconnect(); return }

  const stamp = new Date().toISOString().replace(/[:.]/g, '-')
  const backupPath = path.join('scripts', 'overhaul', `_card-fixes-backup-${PROD ? 'prod' : 'local'}-${stamp}.json`)
  fs.writeFileSync(backupPath, JSON.stringify({
    updated: updates.map((u) => u.row),
    deleted: deletes.map((d) => ({ row: d.row, keptId: d.keep.id })),
    progress,
    reviewLogIds: delIds.length ? await prisma.flashcardReviewLog.findMany({ where: { flashcardId: { in: delIds } }, select: { id: true, flashcardId: true } }) : [],
  }, null, 1))
  console.log(`backup: ${backupPath}`)

  for (const u of updates) await prisma.flashcard.update({ where: { id: u.row.id }, data: u.data })

  let moved = 0, dropped = 0
  for (const d of deletes) {
    await prisma.$transaction(async (tx) => {
      const mine = await tx.flashcardProgress.findMany({ where: { flashcardId: d.row.id } })
      for (const p of mine) {
        const clash = await tx.flashcardProgress.findUnique({ where: { userId_flashcardId_context: { userId: p.userId, flashcardId: d.keep.id, context: p.context } } })
        if (clash) { await tx.flashcardProgress.delete({ where: { id: p.id } }); dropped++ }
        else { await tx.flashcardProgress.update({ where: { id: p.id }, data: { flashcardId: d.keep.id } }); moved++ }
      }
      await tx.flashcardReviewLog.updateMany({ where: { flashcardId: d.row.id }, data: { flashcardId: d.keep.id } })
      await tx.flashcard.delete({ where: { id: d.row.id } })
    })
  }

  for (const i of inserts) {
    await prisma.flashcard.create({
      data: {
        topicId: i.anchor.topicId, front: i.card.front, back: i.card.back, hint: i.card.hint,
        lessonPart: i.anchor.lessonPart, isPremium: i.anchor.isPremium,
        examYield: i.anchor.examYield as Prisma.FlashcardCreateInput['examYield'],
      },
    })
  }

  // card-check attempt items: keep fronts and ids pointing at live cards
  const frontById = new Map(updates.filter((u) => u.data.front).map((u) => [u.row.id, u.data.front!]))
  const keepById = new Map(deletes.map((d) => [d.row.id, d.keep]))
  let attemptsFixed = 0
  if (frontById.size || keepById.size) {
    let cursor: string | undefined
    for (;;) {
      const page = await prisma.flashcardCheckAttempt.findMany({ take: 500, ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}), orderBy: { id: 'asc' }, select: { id: true, items: true } })
      if (!page.length) break
      cursor = page[page.length - 1].id
      for (const a of page) {
        if (!Array.isArray(a.items)) continue
        let touched = false
        const items = (a.items as Prisma.JsonObject[]).map((it) => {
          const id = it.flashcardId as string
          const k = keepById.get(id)
          if (k) { touched = true; return { ...it, flashcardId: k.id, topicSlug: k.topic.slug, front: frontById.get(k.id) ?? k.front } }
          const f = frontById.get(id)
          if (f && it.front !== f) { touched = true; return { ...it, front: f } }
          return it
        })
        if (touched) { await prisma.flashcardCheckAttempt.update({ where: { id: a.id }, data: { items } }); attemptsFixed++ }
      }
    }
  }

  console.log(`wrote: ${updates.length} updates, ${deletes.length} deletes (progress moved ${moved}, dropped ${dropped} where the student already had the kept card), ${inserts.length} inserts, ${attemptsFixed} card-check attempts re-pointed`)
  await prisma.$disconnect()
}

main().catch((e) => { console.error(e); process.exit(1) })
