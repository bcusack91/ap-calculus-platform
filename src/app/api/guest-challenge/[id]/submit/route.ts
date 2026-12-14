import { NextResponse, after } from 'next/server'
import { Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { studentPublicName, PUBLIC_NAME_SELECT } from '@/lib/display-name'
import { currentGuestKeyHash } from '@/lib/guest-challenge/server'
import { clampGuestTime, recipientOutcome, scoreAnswers, type StoredQuestion } from '@/lib/guest-challenge/core'
import { notifyGuestPlayed } from '@/lib/social-notify/server'

/**
 * POST /api/guest-challenge/[id]/submit   (no account)
 *   { answers: [{ questionIndex, answerIndex, timeMs }], totalTime }
 * Scores this browser's guest play on the server (same scoring as a signed-in
 * recipient) and returns the head-to-head result. The challenge row itself is
 * untouched until the guest signs up and claims it (./../claim).
 */
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = (await request.json().catch(() => null)) as { answers?: unknown; totalTime?: unknown } | null
  if (!body || !Array.isArray(body.answers) || body.answers.length > 100) {
    return NextResponse.json({ error: 'answers array is required' }, { status: 400 })
  }
  const keyHash = await currentGuestKeyHash()
  if (!keyHash) return NextResponse.json({ error: 'Start the challenge first.' }, { status: 400 })

  const play = await prisma.guestChallengePlay.findUnique({
    where: { challengeId_guestKeyHash: { challengeId: id, guestKeyHash: keyHash } },
  })
  if (!play) return NextResponse.json({ error: 'Start the challenge first.' }, { status: 400 })

  const c = await prisma.asyncChallenge.findUnique({
    where: { id },
    select: {
      id: true,
      challengerId: true,
      questions: true,
      timeLimit: true,
      challengerScore: true,
      challengerTime: true,
      challenger: { select: PUBLIC_NAME_SELECT },
    },
  })
  if (!c) return NextResponse.json({ error: 'Challenge not found' }, { status: 404 })
  const questions = (Array.isArray(c.questions) ? c.questions : []) as StoredQuestion[]

  let score: number
  let timeMs: number
  if (play.finishedAt && play.score != null) {
    // Already submitted (double tap, retry after a network blip): same answer.
    score = play.score
    timeMs = play.timeMs ?? 0
  } else {
    const scored = scoreAnswers(questions, body.answers)
    score = scored.score
    timeMs = clampGuestTime(body.totalTime, play.startedAt, new Date(), c.timeLimit)
    const updated = await prisma.guestChallengePlay.updateMany({
      where: { id: play.id, finishedAt: null },
      data: { score, timeMs, answers: scored.scored as unknown as Prisma.InputJsonValue, finishedAt: new Date() },
    })
    if (updated.count === 1) after(() => notifyGuestPlayed(c.id, c.challengerId, score, questions.length))
  }

  const outcome = recipientOutcome({ score, timeMs }, { score: c.challengerScore, timeMs: c.challengerTime })
  return NextResponse.json({
    score,
    total: questions.length,
    timeMs,
    challengerScore: c.challengerScore,
    challengerTimeMs: c.challengerTime,
    challengerName: studentPublicName(c.challenger, 'Your friend'),
    outcome,
    // Both answer sheets for the breakdown: the guest has seen every question.
    questions,
  })
}
