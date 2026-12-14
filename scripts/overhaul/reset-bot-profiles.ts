/**
 * W2 (plan A2): reset the practice bots' competitive records. Bots never
 * compete, but before the isBot flag some rows built up MMR and totals.
 * For every bot account (@studyai.com or id 'ai-bot'):
 *   - CompetitiveProfile: overallMMR 1000, rank Bronze, all totals/streaks/accuracy 0;
 *   - delete their MMRHistory, LadderRating, LadderResult and league rows;
 *   - set isBot = true, hideFromRankings = true, and the labelled name
 *     ("Practice bot · Alex" etc., src/lib/ai-opponent.ts).
 * Match rows are kept (they are students' history too).
 *
 *   npx tsx scripts/overhaul/reset-bot-profiles.ts                 # local, dry run
 *   npx tsx scripts/overhaul/reset-bot-profiles.ts --apply         # local, write
 *   npx tsx scripts/overhaul/reset-bot-profiles.ts --prod          # PRODUCTION, dry run
 *   npx tsx scripts/overhaul/reset-bot-profiles.ts --prod --apply  # PRODUCTION, write
 *
 * Run AFTER migration 20261214100000_w2_ratings_ladders_leagues.
 */
import { APPLY, guardDatabase } from './w2-db-guard'
import { PrismaClient } from '@prisma/client'
import { PRACTICE_BOT_ACCOUNTS } from '../../src/lib/ai-opponent'

const NAMES: Record<string, string> = Object.fromEntries(Object.values(PRACTICE_BOT_ACCOUNTS).map((a) => [a.email, a.name]))

async function main() {
  guardDatabase()
  const prisma = new PrismaClient()
  try {
    const bots = await prisma.user.findMany({
      where: { OR: [{ email: { endsWith: '@studyai.com', mode: 'insensitive' } }, { id: 'ai-bot' }] },
      select: {
        id: true,
        email: true,
        name: true,
        competitiveProfile: { select: { overallMMR: true, totalMatches: true, wins: true, losses: true } },
        _count: { select: { mmrHistory: true, ladderRatings: true, ladderResults: true, weeklyLeagueMemberships: true } },
      },
    })
    for (const b of bots) {
      const p = b.competitiveProfile
      console.log(
        `${b.email ?? b.id}: "${b.name}" → "${(b.email && NAMES[b.email.toLowerCase()]) || b.name}"  ` +
          `MMR ${p?.overallMMR ?? '-'} ${p ? `${p.wins}W/${p.losses}L of ${p.totalMatches}` : 'no profile'}  ` +
          `history ${b._count.mmrHistory}, ladders ${b._count.ladderRatings}, ledger ${b._count.ladderResults}, leagues ${b._count.weeklyLeagueMemberships}`,
      )
    }
    if (!APPLY) {
      console.log(`\nDry run: ${bots.length} bots. Nothing written. Re-run with --apply to write.`)
      return
    }
    const ids = bots.map((b) => b.id)
    await prisma.$transaction(async (tx) => {
      await tx.mMRHistory.deleteMany({ where: { userId: { in: ids } } })
      await tx.ladderRating.deleteMany({ where: { userId: { in: ids } } })
      await tx.ladderResult.deleteMany({ where: { userId: { in: ids } } })
      await tx.weeklyLeagueMember.deleteMany({ where: { userId: { in: ids } } })
      await tx.competitiveProfile.updateMany({
        where: { userId: { in: ids } },
        data: {
          overallMMR: 1000,
          rank: 'Bronze',
          totalMatches: 0,
          wins: 0,
          losses: 0,
          winStreak: 0,
          bestWinStreak: 0,
          averageAccuracy: 0,
          accuracyMatches: 0,
          averageSpeed: 0,
        },
      })
      for (const b of bots) {
        const name = (b.email && NAMES[b.email.toLowerCase()]) || undefined
        await tx.user.update({ where: { id: b.id }, data: { isBot: true, hideFromRankings: true, ...(name ? { name } : {}) } })
      }
    })
    console.log(`\nReset ${bots.length} bots.`)
  } finally {
    await prisma.$disconnect()
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
