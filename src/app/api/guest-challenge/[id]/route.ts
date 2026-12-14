import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { studentPublicName, PUBLIC_NAME_SELECT } from '@/lib/display-name'
import { currentGuestKeyHash } from '@/lib/guest-challenge/server'
import { recipientOutcome } from '@/lib/guest-challenge/core'
import { challengeSubjectLabel } from '@/lib/guest-challenge/topic-label-server'

/**
 * GET /api/guest-challenge/[id]   (no account)
 * What a signed-out visitor to a challenge link sees: the challenger's public
 * name and score, whether a guest may play it, and this browser's own result
 * when it already played. Never the questions (see ./start).
 */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const c = await prisma.asyncChallenge.findUnique({
    where: { id },
    select: {
      id: true,
      topicSlug: true,
      questionCount: true,
      timeLimit: true,
      status: true,
      expiresAt: true,
      recipientId: true,
      challengerScore: true,
      challengerTime: true,
      challenger: { select: { ...PUBLIC_NAME_SELECT, avatarData: true } },
    },
  })
  if (!c) return NextResponse.json({ error: 'Challenge not found' }, { status: 404 })

  // For guests a link lasts until its expiry date, even after someone else
  // answered it: on sign-up the guest gets their own copy (guest-challenge/server.ts).
  const expired = c.status === 'EXPIRED' || new Date() > c.expiresAt
  const challengerDone = c.status !== 'CHALLENGER_PLAYING'
  const reserved = c.recipientId !== null && c.status !== 'COMPLETED'
  const guestPlayable = !expired && challengerDone && !reserved

  const keyHash = await currentGuestKeyHash()
  const mine = keyHash
    ? await prisma.guestChallengePlay.findUnique({
        where: { challengeId_guestKeyHash: { challengeId: id, guestKeyHash: keyHash } },
        select: { score: true, timeMs: true, finishedAt: true, claimedAt: true, startedAt: true },
      })
    : null

  return NextResponse.json(
    {
      id: c.id,
      topicSlug: c.topicSlug,
      subject: await challengeSubjectLabel(c.topicSlug),
      questionCount: c.questionCount,
      timeLimit: c.timeLimit,
      status: expired ? 'EXPIRED' : c.status,
      reserved,
      guestPlayable,
      challenger: {
        name: studentPublicName(c.challenger, 'A friend'),
        avatarData: c.challenger.avatarData ?? null,
        // Their score is shown up front: that is the score to beat.
        score: challengerDone ? c.challengerScore : null,
        timeMs: challengerDone ? c.challengerTime : null,
      },
      myResult:
        mine?.finishedAt && mine.score != null
          ? {
              score: mine.score,
              timeMs: mine.timeMs,
              claimed: !!mine.claimedAt,
              outcome: recipientOutcome({ score: mine.score, timeMs: mine.timeMs }, { score: c.challengerScore, timeMs: c.challengerTime }),
            }
          : null,
      inProgress: !!mine && !mine.finishedAt,
    },
    { headers: { 'Cache-Control': 'private, no-store' } },
  )
}
