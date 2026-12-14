/**
 * Rewards for ghost and AI Rival matches (plan E10): they still feel worth
 * playing. A finished match counts as a study day (daily streak), and as one
 * match toward any competitive quest the student has joined (challenge XP,
 * the site's XP). A Rival WIN also extends the competitive win streak; a
 * Rival loss does not break it (the Rival is unrated practice). Ghost
 * matches are rated, so the rating service already moves their win streak.
 *
 * Runs inside the finalize transaction.
 */
import type { Prisma } from '@prisma/client'
import { touchDailyStreak } from '@/lib/streak'

type Tx = Prisma.TransactionClient

export async function creditScriptedMatchRewards(
  tx: Tx,
  userId: string,
  opts: { won: boolean; rivalWinStreak: boolean; now?: Date },
): Promise<void> {
  const now = opts.now ?? new Date()
  await touchDailyStreak(tx, userId)

  const open = await tx.challengeParticipant.findMany({
    where: {
      userId,
      completed: false,
      challenge: { category: 'COMPETITIVE', startsAt: { lte: now }, endsAt: { gt: now } },
    },
    select: { id: true, progress: true, challenge: { select: { requirement: true, xpReward: true } } },
  })
  for (const p of open) {
    const progress = Math.min(p.progress + 1, p.challenge.requirement)
    const completed = progress >= p.challenge.requirement
    await tx.challengeParticipant.update({
      where: { id: p.id },
      data: {
        progress,
        completed,
        completedAt: completed ? now : null,
        xpEarned: completed ? p.challenge.xpReward : 0,
      },
    })
  }

  if (opts.rivalWinStreak && opts.won) {
    const profile = await tx.competitiveProfile.findUnique({ where: { userId }, select: { winStreak: true, bestWinStreak: true } })
    if (profile) {
      await tx.competitiveProfile.update({
        where: { userId },
        data: { winStreak: profile.winStreak + 1, bestWinStreak: Math.max(profile.bestWinStreak, profile.winStreak + 1) },
      })
    }
  }
}
