/**
 * One-off (owner decision 2026-12-14): bring students who received the whole
 * SAT vocabulary deck at once back to the trickle rule (src/lib/vocab-release.ts).
 *
 * For each student holding vocabulary word cards:
 *   - keep the words they have earned under the self-study rule (30 for
 *     finishing Words in Context + 15 per other SAT topic), first in release order;
 *   - keep every word they have reviewed even once (in any deck);
 *   - remove the rest (never-reviewed rows only, in every deck).
 * Strategy cards are never touched. Students in a class that teaches SAT keep
 * the same self-study amount; their teacher releases more from there.
 *
 *   npx tsx scripts/trim-sat-vocab.ts                 # dry run, local DB (.env.local)
 *   APPLY=1 npx tsx scripts/trim-sat-vocab.ts         # apply locally
 *   PROD=1 npx tsx scripts/trim-sat-vocab.ts          # dry run against production
 *   PROD=1 APPLY=1 npx tsx scripts/trim-sat-vocab.ts  # production (owner OK first, after the deploy)
 */
import { config } from 'dotenv'
import { PrismaClient } from '@prisma/client'
import { SAT_COURSE_SLUG, VOCAB_DECKS, selfStudyVocabTarget, splitVocabDeck } from '../src/lib/vocab-release'

const VOCAB_TOPIC_SLUGS = VOCAB_DECKS.sat.topicSlugs

const env: Record<string, string> = {}
config({ path: process.env.PROD ? '.env' : '.env.local', processEnv: env })
const host = new URL(env.DATABASE_URL).hostname
if (process.env.PROD ? !host.endsWith('neon.tech') : !/^(localhost|127\.0\.0\.1)$/.test(host)) {
  throw new Error(`Refusing to run: ${process.env.PROD ? 'PROD set but the database is not Neon' : 'database is not local'} (${host})`)
}
const APPLY = process.env.APPLY === '1'
const prisma = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } })

async function main() {
  console.log(`${APPLY ? 'APPLY' : 'DRY RUN'} against ${process.env.PROD ? 'PRODUCTION' : 'local'} (${host})\n`)
  const cards = await prisma.flashcard.findMany({
    where: { topic: { slug: { in: [...VOCAB_TOPIC_SLUGS] } }, videoDeck: null },
    select: { id: true, front: true },
  })
  const { wordIds, strategyIds } = splitVocabDeck(cards)
  console.log(`Deck: ${wordIds.length} word cards, ${strategyIds.length} strategy cards\n`)

  const rows = await prisma.flashcardProgress.findMany({
    where: { flashcardId: { in: wordIds } },
    select: { userId: true, flashcardId: true, reviewCount: true },
  })
  const byUser = new Map<string, typeof rows>()
  for (const r of rows) byUser.set(r.userId, [...(byUser.get(r.userId) ?? []), r])

  let totalRemoved = 0
  for (const [userId, list] of byUser) {
    const [finished, otherTopics] = await Promise.all([
      // Same test as the app: holds a strategy card, or took the topic's exit quiz under either slug.
      Promise.all([
        prisma.flashcardProgress.findFirst({ where: { userId, flashcardId: { in: strategyIds } }, select: { id: true } }),
        prisma.exitQuizAttempt.findFirst({ where: { userId, topicSlug: { in: [...VOCAB_TOPIC_SLUGS] } }, select: { id: true } }),
      ]).then(([card, quiz]) => card !== null || quiz !== null),
      prisma.topic.count({
        where: {
          slug: { notIn: [...VOCAB_TOPIC_SLUGS] },
          category: { course: { slug: SAT_COURSE_SLUG } },
          flashcards: { some: { progress: { some: { userId } } } },
        },
      }),
    ])
    const target = selfStudyVocabTarget({ finishedVocabTopic: finished, otherTopics })
    const heldWords = new Set(list.map((r) => r.flashcardId))
    const reviewed = new Set(list.filter((r) => r.reviewCount > 0).map((r) => r.flashcardId))
    const keep = new Set([...wordIds.filter((id) => heldWords.has(id)).slice(0, target), ...reviewed])
    const remove = [...heldWords].filter((id) => !keep.has(id))
    const rowsToRemove = list.filter((r) => remove.includes(r.flashcardId) && r.reviewCount === 0).length
    console.log(
      `student …${userId.slice(-6)}: holds ${heldWords.size} words, reviewed ${reviewed.size}; ` +
        `earned ${target} (Words in Context ${finished ? 'done' : 'not done'}, ${otherTopics} other SAT topics) → keep ${keep.size}, remove ${remove.length} words (${rowsToRemove} rows)`,
    )
    totalRemoved += rowsToRemove
    if (APPLY && remove.length > 0) {
      await prisma.flashcardProgress.deleteMany({ where: { userId, flashcardId: { in: remove }, reviewCount: 0 } })
    }
  }
  console.log(`\n${APPLY ? 'Removed' : 'Would remove'} ${totalRemoved} progress rows across ${byUser.size} students.`)
}

main().finally(() => prisma.$disconnect())
