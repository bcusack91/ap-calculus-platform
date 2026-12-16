import { NextResponse, NextRequest, after } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { settleOneVsOne } from '@/lib/rating/settle-server'
import { resolveLadder } from '@/lib/rating/ladder-resolve-server'
import { requirePlayableName } from '@/lib/name-gate-server'
import { toPublicUser, PUBLIC_USER_SELECT } from '@/lib/display-name'
// W11: challenge emails (E7) and the unrated-guest-claim flag (E1).
import { notifyChallengeReceived, notifyChallengeCompleted } from '@/lib/social-notify/server'
import { wasGuestClaim } from '@/lib/guest-challenge/server'
import { clampGuestTime, recipientOutcome, scoreAnswers, winnerIdFor, type StoredQuestion } from '@/lib/guest-challenge/core'
import { challengerStart, recipientStart } from '@/lib/guest-challenge/turn-clock'

/**
 * GET  — Get async challenge details (questions only once it is over; ./start sends them for a turn)
 * POST — Submit all answers for your turn (challenger or recipient)
 */

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params
    const challenge = await prisma.asyncChallenge.findUnique({
      where: { id },
      include: {
        challenger: { select: PUBLIC_USER_SELECT },
        recipient: { select: PUBLIC_USER_SELECT },
      },
    })

    if (!challenge) {
      return NextResponse.json({ error: 'Challenge not found' }, { status: 404 })
    }

    const userId = session.user.id
    const isChallenger = challenge.challengerId === userId
    const isRecipient = challenge.recipientId === userId
    // If a recipient was pre-targeted (e.g. by a Rematch), only that user may accept.
    const isOpenInvite = challenge.recipientId === null
    const recipientAllowed = isRecipient || isOpenInvite

    // Check if expired
    if (challenge.status !== 'COMPLETED' && challenge.status !== 'EXPIRED' && new Date() > challenge.expiresAt) {
      await prisma.asyncChallenge.update({
        where: { id },
        data: { status: 'EXPIRED' },
      })
      return NextResponse.json({
        ...challenge,
        challenger: toPublicUser(challenge.challenger),
        recipient: toPublicUser(challenge.recipient),
        status: 'EXPIRED',
        questions: undefined,
        challengerAnswers: undefined,
        recipientAnswers: undefined,
      })
    }

    // Anyone can view; only the (designated) recipient can play. Open links allow anyone to join.
    const canPlay =
      (isChallenger && challenge.status === 'CHALLENGER_PLAYING') ||
      (!isChallenger && recipientAllowed && (challenge.status === 'WAITING_FOR_OPPONENT' || (isRecipient && challenge.status === 'RECIPIENT_PLAYING')))

    // Derive course slug from topic for client-side rematch picker
    let courseSlug: string | null = null
    const topic = await prisma.topic.findUnique({
      where: { slug: challenge.topicSlug },
      select: { category: { select: { course: { select: { slug: true } } } } },
    })
    if (topic?.category?.course?.slug) {
      courseSlug = topic.category.course.slug
    } else {
      // topicSlug may itself be a course slug (e.g. when no specific topic was picked)
      const course = await prisma.course.findUnique({ where: { slug: challenge.topicSlug }, select: { slug: true } })
      if (course) courseSlug = course.slug
    }

    // Build response. The questions (with their keys) are never here before the
    // challenge is over: ./start sends them when the player's clock starts.
    const response: Record<string, unknown> = {
      id: challenge.id,
      topicSlug: challenge.topicSlug,
      courseSlug,
      questionCount: challenge.questionCount,
      timeLimit: challenge.timeLimit,
      status: challenge.status,
      expiresAt: challenge.expiresAt,
      createdAt: challenge.createdAt,
      // Alias or first name only, no profile photos (W3).
      challenger: toPublicUser(challenge.challenger),
      recipient: toPublicUser(challenge.recipient),
      challengerScore: challenge.challengerScore,
      challengerTime: challenge.challengerTime,
      recipientScore: challenge.recipientScore,
      recipientTime: challenge.recipientTime,
      winnerId: challenge.winnerId,
      completedAt: challenge.completedAt,
      isChallenger,
      isRecipient,
      canPlay,
      isOpenInvite,
      // Said before playing, so nobody expects a rating change.
      unrated: isOpenInvite,
    }

    // Show both answers only when completed
    if (challenge.status === 'COMPLETED') {
      response.questions = challenge.questions
      response.challengerAnswers = challenge.challengerAnswers
      response.recipientAnswers = challenge.recipientAnswers
      // W11: a result claimed from a guest play is unrated.
      response.unratedGuestClaim = await wasGuestClaim(id).catch(() => false)
      response.unrated = !!(await prisma.ladderResult
        .findFirst({ where: { userId: session.user.id, asyncChallengeId: id, unratedReason: 'open-link' }, select: { id: true } })
        .catch(() => null))
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching async challenge:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params
    const body = await request.json()
    const { answers, totalTime } = body

    // W3: a flagged/inappropriate public name must be changed before playing.
    const nameGate = await requirePlayableName(session.user.id)
    if (nameGate) return nameGate

    if (!Array.isArray(answers) || answers.length > 100) {
      return NextResponse.json({ error: 'answers array is required' }, { status: 400 })
    }

    const challenge = await prisma.asyncChallenge.findUnique({
      where: { id },
    })

    if (!challenge) {
      return NextResponse.json({ error: 'Challenge not found' }, { status: 404 })
    }

    if (new Date() > challenge.expiresAt && challenge.status !== 'COMPLETED') {
      await prisma.asyncChallenge.update({
        where: { id },
        data: { status: 'EXPIRED' },
      })
      return NextResponse.json({ error: 'Challenge has expired' }, { status: 410 })
    }

    const userId = session.user.id
    const isChallenger = challenge.challengerId === userId
    const questions = (Array.isArray(challenge.questions) ? challenge.questions : []) as StoredQuestion[]

    // One answer per question, in range: a repeated or made-up index scores nothing.
    const { score, scored: scoredAnswers } = scoreAnswers(questions, answers)

    // Equal scores are decided on time, so the time is the server's (./start).
    // A submission with no recorded start is charged the whole clock.
    const startedAt = isChallenger ? challengerStart(challenge.challengerAnswers) : recipientStart(challenge.recipientAnswers, userId)
    const safeTime = startedAt === null
      ? challenge.timeLimit * 1000
      : clampGuestTime(totalTime, new Date(startedAt), new Date(), challenge.timeLimit)

    if (isChallenger && challenge.status === 'CHALLENGER_PLAYING') {
      // Challenger submitting their answers
      // (guarded on the status, so a second submission cannot replace the first)
      const updated = await prisma.asyncChallenge.updateMany({
        where: { id, status: 'CHALLENGER_PLAYING' },
        data: {
          challengerScore: score,
          challengerTime: safeTime,
          challengerAnswers: JSON.parse(JSON.stringify(scoredAnswers)),
          challengerPlayedAt: new Date(),
          status: 'WAITING_FOR_OPPONENT',
        },
      })
      if (updated.count === 0) {
        return NextResponse.json({ error: 'Cannot submit answers in current state' }, { status: 409 })
      }
      // W11: email a reserved recipient (rematch) that it is their turn. Never throws.
      after(() => notifyChallengeReceived(id))

      return NextResponse.json({
        score,
        total: questions.length,
        time: safeTime,
        status: 'WAITING_FOR_OPPONENT',
        shareUrl: `/competitive/async/${id}`,
      })
    }

    if (!isChallenger && (challenge.status === 'WAITING_FOR_OPPONENT' || challenge.status === 'RECIPIENT_PLAYING')) {
      // If a recipient was pre-designated (rematch), only that user may submit
      if (challenge.recipientId && challenge.recipientId !== userId) {
        return NextResponse.json({ error: 'This challenge is reserved for another player' }, { status: 403 })
      }
      // Recipient submitting their answers — determine winner
      const challengerScore = challenge.challengerScore
      // Higher score wins, then the faster player; equal on both is a tie (null).
      const winnerId = winnerIdFor(
        recipientOutcome({ score, timeMs: safeTime }, { score: challengerScore, timeMs: challenge.challengerTime }),
        userId,
        challenge.challengerId,
      )

      // === Atomic completion: challenge result + MMR / win-loss for both players ===
      // A rematch sent to one player counts toward the same competitive ladder as
      // live matches; an open link is recorded but unrated.
      // Ties result in 0 MMR change for both players.
      //
      // Everything happens in ONE transaction: if any MMR bookkeeping fails, the
      // challenge completion rolls back too, so the challenge stays in its
      // pre-submit state and the recipient can simply retry. (Previously the
      // challenge was marked COMPLETED first and MMR errors were swallowed,
      // which could permanently desync ratings from results.)
      // Resolve the rating ladder outside the transaction (may scan banks once).
      const asyncLadder = await resolveLadder(challenge.topicSlug)
      let updated
      try {
        updated = await prisma.$transaction(async (tx) => {
          // Lock the challenge row so concurrent submissions can't both complete it
          await tx.$queryRaw`SELECT id FROM "AsyncChallenge" WHERE id = ${id} FOR UPDATE`
          const current = await tx.asyncChallenge.findUnique({
            where: { id },
            select: { status: true },
          })
          if (!current || (current.status !== 'WAITING_FOR_OPPONENT' && current.status !== 'RECIPIENT_PLAYING')) {
            throw Object.assign(new Error('Challenge already completed'), { code: 'ALREADY_COMPLETED' })
          }

          const completedChallenge = await tx.asyncChallenge.update({
            where: { id },
            data: {
              recipientId: userId,
              recipientScore: score,
              recipientTime: safeTime,
              recipientAnswers: JSON.parse(JSON.stringify(scoredAnswers)),
              recipientPlayedAt: new Date(),
              status: 'COMPLETED',
              winnerId,
              completedAt: new Date(),
            },
          })

          const [challengerProfile, recipientProfile] = await Promise.all([
            tx.competitiveProfile.findUnique({ where: { userId: challenge.challengerId } }),
            tx.competitiveProfile.findUnique({ where: { userId } }),
          ])

          // Auto-create a profile if missing so brand-new accounts still get rated.
          const ensuredChallenger = challengerProfile ?? await tx.competitiveProfile.create({
            data: { userId: challenge.challengerId, competitiveModeUnlocked: true },
          })
          const ensuredRecipient = recipientProfile ?? await tx.competitiveProfile.create({
            data: { userId, competitiveModeUnlocked: true },
          })

          void ensuredChallenger; void ensuredRecipient
          // Ratings through the one rating service (src/lib/rating, W2): the
          // course LADDER rating moves, with the anti-padding guards (repeat
          // opponents, daily cap, practice play, win-trading between the same
          // two accounts). Ties move nobody.
          await settleOneVsOne(tx, {
            source: 'async',
            ladder: asyncLadder,
            topicSlug: challenge.topicSlug,
            gameMode: 'ACCURACY_CHALLENGE',
            asyncChallengeId: id,
            winnerId,
            // An open link can be played signed out first, answers and all, so
            // it never moves ratings (owner, 2026-12-16). A rematch sent to one
            // player can only be opened by that player, and still counts.
            forceUnrated: challenge.recipientId === null ? 'open-link' : null,
            p1: {
              userId: challenge.challengerId,
              accuracy: challenge.questionCount > 0 ? challenge.challengerScore / challenge.questionCount : null,
              performance: { score: challenge.challengerScore, total: challenge.questionCount, timeMs: challenge.challengerTime },
            },
            p2: {
              userId,
              accuracy: challenge.questionCount > 0 ? score / challenge.questionCount : null,
              performance: { score, total: challenge.questionCount, timeMs: safeTime },
            },
          })

          return completedChallenge
        })
      } catch (completionErr) {
        if ((completionErr as { code?: string })?.code === 'ALREADY_COMPLETED') {
          return NextResponse.json({ error: 'Cannot submit answers in current state' }, { status: 409 })
        }
        // The transaction rolled back — challenge is still open, so the client
        // can retry the submission safely.
        console.error('Async challenge completion failed (rolled back, retriable):', completionErr)
        return NextResponse.json(
          { error: 'Failed to record challenge result. Please try submitting again.' },
          { status: 500 }
        )
      }
      // W11: tell the challenger their challenge was played. Never throws.
      after(() => notifyChallengeCompleted(id))

      return NextResponse.json({
        score,
        total: questions.length,
        time: safeTime,
        challengerScore,
        winnerId: updated.winnerId,
        status: 'COMPLETED',
      })
    }

    return NextResponse.json({ error: 'Cannot submit answers in current state' }, { status: 409 })
  } catch (error) {
    console.error('Error submitting async challenge answers:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
