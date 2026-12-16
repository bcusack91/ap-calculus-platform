/**
 * Seed the ASVAB word deck (src/data/flashcards/asvab-vocabulary.ts) as
 * Flashcard rows on 'asvab-wk-vocabulary-in-context'. Idempotent: each word has
 * a stable id (asvab-vocab-<word>), so a re-run updates cards and never
 * duplicates them. Other cards on the topic are left alone.
 *
 * Run it AFTER the code that trickles the words is live (src/lib/vocab-release.ts):
 * older code would hand all of them out when a student finishes the topic.
 *
 *   npx tsx scripts/seed-asvab-vocabulary.ts                  # dry run, local DB (.env.local)
 *   APPLY=1 npx tsx scripts/seed-asvab-vocabulary.ts          # local, writes
 *   PROD=1 npx tsx scripts/seed-asvab-vocabulary.ts           # dry run, production
 *   PROD=1 APPLY=1 npx tsx scripts/seed-asvab-vocabulary.ts   # production (owner OK first)
 */
import { config } from 'dotenv'
config({ path: process.env.PROD ? '.env' : '.env.local', override: true })
import { PrismaClient } from '@prisma/client'
import { ASVAB_VOCABULARY, ASVAB_VOCAB_TOPIC_SLUG, asvabVocabCard, asvabVocabCardId } from '../src/data/flashcards/asvab-vocabulary'

async function main() {
  const host = new URL(process.env.DATABASE_URL ?? '').hostname
  if (process.env.PROD ? !host.endsWith('neon.tech') : !/^(localhost|127\.0\.0\.1)$/.test(host)) {
    throw new Error(`Unexpected database host for PROD=${process.env.PROD ?? ''}`)
  }
  const apply = process.env.APPLY === '1'
  const prisma = new PrismaClient()
  try {
    const topic = await prisma.topic.findUnique({ where: { slug: ASVAB_VOCAB_TOPIC_SLUG }, select: { id: true, title: true } })
    if (!topic) throw new Error(`Topic '${ASVAB_VOCAB_TOPIC_SLUG}' not found: run prisma/create-asvab-course.ts first.`)
    const have = new Map(
      (await prisma.flashcard.findMany({ where: { topicId: topic.id }, select: { id: true, front: true, back: true } })).map((c) => [c.id, c]),
    )
    const cards = ASVAB_VOCABULARY.map((w) => ({ id: asvabVocabCardId(w.word), ...asvabVocabCard(w) }))
    const create = cards.filter((c) => !have.has(c.id))
    const update = cards.filter((c) => have.has(c.id) && (have.get(c.id)!.front !== c.front || have.get(c.id)!.back !== c.back))
    console.log(`${process.env.PROD ? 'PRODUCTION' : 'local'}: ${topic.title}, ${have.size} cards now; ${create.length} to create, ${update.length} to update${apply ? '' : ' (dry run, nothing written)'}`)
    if (!apply) return
    await prisma.flashcard.createMany({
      // HIGH: always served, whatever the student's exam-yield settings.
      data: create.map((c) => ({ id: c.id, front: c.front, back: c.back, topicId: topic.id, examYield: 'HIGH' as const })),
      skipDuplicates: true,
    })
    for (const c of update) await prisma.flashcard.update({ where: { id: c.id }, data: { front: c.front, back: c.back } })
    console.log('written; cards on the topic:', await prisma.flashcard.count({ where: { topicId: topic.id } }))
  } finally {
    await prisma.$disconnect()
  }
}

main().catch((e) => { console.error(e); process.exit(1) })
