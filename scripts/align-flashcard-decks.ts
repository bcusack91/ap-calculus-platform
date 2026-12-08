/**
 * One memory per card across a student's decks (owner, 2026-12-07): reviews
 * now copy to every deck (src/lib/flashcard-rating.ts). This lines up cards
 * reviewed separately BEFORE that change: each copy takes the schedule of the
 * student's most recently reviewed copy. Cards never reviewed are left alone.
 * A dry run unless APPLY=1. Run after the deploy that carries the change.
 *
 *   npx tsx scripts/align-flashcard-decks.ts            # local, dry run
 *   PROD=1 APPLY=1 npx tsx scripts/align-flashcard-decks.ts
 */
import { config } from 'dotenv'
config({ path: process.env.PROD ? '.env' : '.env.local', override: true })
if (process.env.PROD) (process.env as Record<string, string>).NODE_ENV = 'production'

async function main() {
  const { prisma } = await import('../src/lib/prisma')
  const apply = process.env.APPLY === '1'
  console.log(`${process.env.PROD ? 'PRODUCTION' : 'local'} database: ${new URL(process.env.DATABASE_URL ?? 'postgres://unknown').hostname}`)
  const users = await prisma.flashcardProgress.groupBy({ by: ['userId'], where: { context: { not: 'personal' } } })
  let students = 0, changed = 0
  for (const { userId } of users) {
    const rows = await prisma.flashcardProgress.findMany({ where: { userId } })
    const byCard = new Map<string, typeof rows>()
    for (const r of rows) byCard.set(r.flashcardId, [...(byCard.get(r.flashcardId) ?? []), r])
    let mine = 0
    for (const copies of byCard.values()) {
      if (copies.length < 2) continue
      const reviewed = copies.filter((c) => c.reviewCount > 0)
      if (reviewed.length === 0) continue
      const best = reviewed.sort((a, b) => b.lastReviewed.getTime() - a.lastReviewed.getTime() || b.reviewCount - a.reviewCount)[0]
      const behind = copies.filter((c) => c.id !== best.id && (
        c.nextReview.getTime() !== best.nextReview.getTime() || c.interval !== best.interval || c.isMinuteInterval !== best.isMinuteInterval ||
        c.repetitions !== best.repetitions || c.easeFactor !== best.easeFactor || c.reviewCount !== best.reviewCount))
      if (behind.length === 0) continue
      mine += behind.length
      if (apply) {
        await prisma.flashcardProgress.updateMany({
          where: { id: { in: behind.map((c) => c.id) } },
          data: {
            easeFactor: best.easeFactor, interval: best.interval, isMinuteInterval: best.isMinuteInterval, repetitions: best.repetitions,
            nextReview: best.nextReview, lastReviewed: best.lastReviewed, reviewCount: best.reviewCount,
            fsrsStability: best.fsrsStability, fsrsDifficulty: best.fsrsDifficulty,
          },
        })
      }
    }
    if (mine > 0) { students++; changed += mine }
  }
  console.log(`${users.length} students with more than one deck; ${students} have copies out of step; ${changed} deck entries ${apply ? 'lined up' : 'to line up (dry run)'}`)
  await prisma.$disconnect()
}
main().catch((e) => { console.error(e); process.exit(1) })
