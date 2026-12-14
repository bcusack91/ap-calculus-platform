/**
 * Guest challenge plays, server side (plan E1). See core.ts for the rules.
 */
import { Prisma } from '@prisma/client'
import { cookies } from 'next/headers'
import { prisma } from '@/lib/prisma'
import {
  GUEST_CHALLENGE_COOKIE,
  GUEST_COOKIE_MAX_AGE,
  claimTarget,
  isClaimable,
  isWellFormedGuestKey,
  recipientOutcome,
  winnerIdFor,
} from './core'
import { hashGuestKey, newGuestKey } from './keys'

/** The caller's guest key hash, or null when they have no guest cookie. */
export async function currentGuestKeyHash(): Promise<string | null> {
  const jar = await cookies()
  const key = jar.get(GUEST_CHALLENGE_COOKIE)?.value
  return isWellFormedGuestKey(key) ? hashGuestKey(key) : null
}

/** The caller's guest key hash, creating the cookie when missing. */
export async function ensureGuestKeyHash(): Promise<string> {
  const jar = await cookies()
  const existing = jar.get(GUEST_CHALLENGE_COOKIE)?.value
  if (isWellFormedGuestKey(existing)) return hashGuestKey(existing)
  const key = newGuestKey()
  jar.set(GUEST_CHALLENGE_COOKIE, key, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: GUEST_COOKIE_MAX_AGE,
  })
  return hashGuestKey(key)
}

/**
 * A player arriving from a challenge link skips the competitive unlock gate
 * (plan E1): their profile is marked unlocked, as accepting an old-style
 * challenge link always did (/api/competitive/accept-challenge).
 */
export async function unlockCompetitiveViaChallenge(userId: string): Promise<void> {
  try {
    await prisma.competitiveProfile.upsert({
      where: { userId },
      update: { competitiveModeUnlocked: true },
      create: { userId, competitiveModeUnlocked: true },
    })
  } catch (err) {
    console.error('[guest-challenge] unlock failed (ignored):', err)
  }
}

export interface ClaimResult {
  originalId: string
  /** The challenge that now holds the result (null when discarded). */
  challengeId: string | null
  target: 'complete-original' | 'copy' | 'discard'
}

/**
 * Claim every unclaimed, finished guest play of this browser into the
 * signed-in user's account. The result counts as the user's attempt at the
 * challenge and is UNRATED (they had no account when they played, so no
 * ladder rating moves; plan E1 / E12). The caller notifies the challengers
 * (notifyChallengeCompleted) after the response.
 */
export async function claimGuestPlays(userId: string, guestKeyHash: string, now: Date = new Date()): Promise<ClaimResult[]> {
  const plays = await prisma.guestChallengePlay.findMany({
    where: { guestKeyHash, claimedAt: null, finishedAt: { not: null } },
    orderBy: { finishedAt: 'asc' },
    take: 20,
  })
  const results: ClaimResult[] = []
  for (const play of plays) {
    if (!isClaimable(play, now)) continue
    try {
      const r = await claimOne(userId, play.id, now)
      if (r) results.push(r)
    } catch (err) {
      console.error('[guest-challenge] claim failed (skipped):', err)
    }
  }
  if (results.some((r) => r.target !== 'discard')) await unlockCompetitiveViaChallenge(userId)
  return results
}

async function claimOne(userId: string, playId: string, now: Date): Promise<ClaimResult | null> {
  return prisma.$transaction(async (tx) => {
    // Lock the play row so two tabs cannot claim it twice.
    await tx.$queryRaw`SELECT id FROM "GuestChallengePlay" WHERE id = ${playId} FOR UPDATE`
    const play = await tx.guestChallengePlay.findUnique({ where: { id: playId } })
    if (!play || play.claimedAt || play.score == null) return null

    await tx.$queryRaw`SELECT id FROM "AsyncChallenge" WHERE id = ${play.challengeId} FOR UPDATE`
    const challenge = await tx.asyncChallenge.findUnique({ where: { id: play.challengeId } })
    if (!challenge) {
      await tx.guestChallengePlay.update({ where: { id: playId }, data: { claimedAt: now, claimedByUserId: userId } })
      return { originalId: play.challengeId, challengeId: null, target: 'discard' as const }
    }

    const target = claimTarget(challenge, userId)
    if (target === 'discard') {
      await tx.guestChallengePlay.update({ where: { id: playId }, data: { claimedAt: now, claimedByUserId: userId } })
      return { originalId: challenge.id, challengeId: null, target }
    }

    const outcome = recipientOutcome(
      { score: play.score, timeMs: play.timeMs },
      { score: challenge.challengerScore, timeMs: challenge.challengerTime },
    )
    const winnerId = winnerIdFor(outcome, userId, challenge.challengerId)
    const recipientData = {
      recipientId: userId,
      recipientScore: play.score,
      recipientTime: play.timeMs,
      recipientAnswers: (play.answers ?? []) as Prisma.InputJsonValue,
      recipientPlayedAt: play.finishedAt ?? now,
      status: 'COMPLETED' as const,
      winnerId,
      completedAt: now,
    }

    let challengeId: string
    if (target === 'complete-original') {
      await tx.asyncChallenge.update({ where: { id: challenge.id }, data: recipientData })
      challengeId = challenge.id
    } else {
      // Someone else answered the link first: the guest gets their own
      // completed copy of the same questions against the same challenger run.
      const copy = await tx.asyncChallenge.create({
        data: {
          challengerId: challenge.challengerId,
          topicSlug: challenge.topicSlug,
          questionCount: challenge.questionCount,
          timeLimit: challenge.timeLimit,
          questions: challenge.questions as Prisma.InputJsonValue,
          challengerScore: challenge.challengerScore,
          challengerTime: challenge.challengerTime,
          challengerAnswers: challenge.challengerAnswers === null ? Prisma.JsonNull : (challenge.challengerAnswers as Prisma.InputJsonValue),
          challengerPlayedAt: challenge.challengerPlayedAt,
          expiresAt: challenge.expiresAt,
          ...recipientData,
        },
      })
      challengeId = copy.id
    }
    await tx.guestChallengePlay.update({
      where: { id: playId },
      data: { claimedAt: now, claimedByUserId: userId, claimedChallengeId: challengeId },
    })
    return { originalId: challenge.id, challengeId, target }
  })
}

/** True when this AsyncChallenge's recipient result came from a claimed guest play (unrated). */
export async function wasGuestClaim(challengeId: string): Promise<boolean> {
  const row = await prisma.guestChallengePlay.findFirst({ where: { claimedChallengeId: challengeId }, select: { id: true } })
  return !!row
}

/**
 * Data minimisation (daily, from /api/cron/seasons): unclaimed guest plays
 * are deleted 45 days after they start, and old social-notification rows
 * after 120 days.
 */
export async function pruneGuestAndSocialData(now: Date = new Date()): Promise<{ guestPlays: number; notifications: number }> {
  const [g, n] = await Promise.all([
    prisma.guestChallengePlay.deleteMany({ where: { claimedAt: null, createdAt: { lt: new Date(now.getTime() - 45 * 86400000) } } }),
    prisma.socialNotification.deleteMany({ where: { createdAt: { lt: new Date(now.getTime() - 120 * 86400000) } } }),
  ])
  return { guestPlays: g.count, notifications: n.count }
}
