import { passageGameMode } from '@/lib/mcat-passage-slug'
import { passageMetaFor } from '@/lib/mcat-passage-match-server'
import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { generateMatchQuestions, matchQuestionCount } from '@/lib/competitive-utils'
import { paceMatchQuestions } from '@/lib/bot-pacing-server'
import { queueJoinSchema, parseBody } from '@/lib/validations'
import { sweepStaleMatchesForUser } from '../_lib/sweep-stale-matches'
import { liveTeamMatchFor } from '@/lib/team-match-live'
import type { Prisma } from '@prisma/client'
import { resolveLadder } from '@/lib/rating/ladder-resolve-server'
import { currentLadderRating, practicePlayFor } from '@/lib/rating/settle-server'
import { ratingPreview } from '@/lib/rating/queue-guards'
import { requirePlayableNameByEmail } from '@/lib/name-gate-server'
import { GHOST_FALLBACK_AFTER_MS } from '@/lib/ghosts/run'
import { startQueueFallback } from '@/lib/ghosts/match-server'

/**
 * Join the matchmaking queue
 * POST /api/competitive/queue
 */
export async function POST(req: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    // W3: a flagged/inappropriate public name must be changed before playing.
    const nameGate = await requirePlayableNameByEmail(session.user.email)
    if (nameGate) return nameGate

    const body = await req.json()
    const parsed = parseBody(queueJoinSchema, body)
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error }, { status: 400 })
    }
    const { topicSlug, tier } = parsed.data
    // A passage match is always an Accuracy Challenge.
    const gameMode = passageGameMode(topicSlug, parsed.data.gameMode ?? 'SPEED_RACE')

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: {
        competitiveProfile: true,
        matchmakingEntry: true,
        topicProgress: {
          where: {
            status: { in: ['COMPLETED', 'MASTERED'] },
            masteryLevel: { gte: 0.8 },
          },
          include: { topic: { select: { slug: true } } },
        },
      },
    })

    if (!user?.competitiveProfile) {
      return NextResponse.json({ error: 'Competitive mode not unlocked' }, { status: 403 })
    }

    // First reap any abandoned (stale IN_PROGRESS) matches this user is in, so a
    // game they disconnected from doesn't count as a "live match" below and lock
    // them out of requeueing forever. No-op for genuinely active matches.
    await sweepStaleMatchesForUser(user.id)

    // Reject queueing if the user already has a live match (#5). Otherwise a
    // user could sit in an IN_PROGRESS match and simultaneously queue for / get
    // pulled into a second one, ending up in two ranked games at once. Send
    // them back to the existing match instead.
    const existingMatch = await prisma.competitiveMatch.findFirst({
      where: {
        status: 'IN_PROGRESS',
        OR: [{ player1Id: user.id }, { player2Id: user.id }],
      },
      orderBy: { startedAt: 'desc' },
      select: { id: true, gameMode: true },
    })

    if (existingMatch) {
      return NextResponse.json({
        status: 'matched',
        matchId: existingMatch.id,
        isTeamMatch: existingMatch.gameMode === 'TEAM_BATTLE',
        alreadyInMatch: true,
      })
    }
    // A 2v2 partner is listed only inside the match data.
    const liveTeam = await liveTeamMatchFor(prisma, user.id, { humansOnly: true })
    if (liveTeam) {
      return NextResponse.json({ status: 'matched', matchId: liveTeam.id, isTeamMatch: true, alreadyInMatch: true })
    }

    // Ratings are per course LADDER (src/lib/ladders.ts): queue on this
    // ladder's rating, so a strong player in another course doesn't arrive
    // looking like a beginner here (or the reverse).
    const ladder = await resolveLadder(topicSlug)
    const mmr = await currentLadderRating(prisma, user.id, ladder)

    // Check if already in queue. A class match pool entry is the same single
    // queue row (userId is unique): the pool owns it until they leave the pool.
    if (user.matchmakingEntry?.poolId) {
      return NextResponse.json({ status: 'in_class_pool', poolId: user.matchmakingEntry.poolId }, { status: 409 })
    }
    // A leftover search for another topic or mode (a 2v2, say) is over: the
    // player is asking for this one now.
    const waiting = user.matchmakingEntry
    if (waiting && (waiting.topicSlug !== topicSlug || waiting.gameMode !== (gameMode || 'SPEED_RACE'))) {
      await prisma.matchmakingQueue.deleteMany({ where: { id: waiting.id, poolId: null } })
    } else if (waiting) {
      const queueCount = await prisma.matchmakingQueue.count({
        where: { topicSlug: waiting.topicSlug, poolId: null },
      })
      return NextResponse.json({
        status: 'already_in_queue',
        position: queueCount,
      })
    }

    // Clean up stale entries (older than 5 minutes). Public rows only — class
    // pools prune their own waiting lists.
    await prisma.matchmakingQueue.deleteMany({
      where: { poolId: null, joinedAt: { lt: new Date(Date.now() - 5 * 60 * 1000) } },
    })

    // Try to find an opponent already in the queue.
    //
    // The selection + match creation MUST be atomic. Previously this read an
    // opponent with findFirst and then created the match in a separate step, so
    // two joiners could pick the SAME opponent and either double-book them into
    // two matches or collide on the queue delete (one of them 500ing). Here we
    // re-select and CLAIM the opponent inside a transaction: lock the candidate
    // row FOR UPDATE, confirm it's still queued, then delete-claim it before
    // creating the match. The row lock serialises competing joiners; the loser
    // sees the row already gone and falls through to enqueue itself.
    const mmrRange = 50
    const completedTopicSlugs = user.topicProgress.map((tp) => tp.topic.slug)
    const questionCount = matchQuestionCount(gameMode)

    const claimed = await prisma.$transaction(async (tx) => {
      // Find a candidate opponent inside the tx. Prefer a same-tier opponent so
      // both players get the difficulty mix they picked; if none is waiting,
      // fall back to any opponent (don't starve a thin queue).
      const baseWhere = {
        topicSlug,
        // Public queue only: class-pool rows pair inside their own pool.
        poolId: null,
        userId: { not: user.id },
        mmr: { gte: mmr - mmrRange, lte: mmr + mmrRange },
        // Hard filter: only pair players who queued the SAME game mode. (This
        // also fixes a latent bug where a Speed Race joiner could claim an
        // Accuracy waiter; critical for CHAOS, which must never leak power-ups
        // into a ranked opponent's match.)
        gameMode: gameMode || 'SPEED_RACE',
      }
      const candidate =
        (await tx.matchmakingQueue.findFirst({ where: { ...baseWhere, tier: tier ?? null }, orderBy: { joinedAt: 'asc' }, select: { id: true } }))
        ?? (await tx.matchmakingQueue.findFirst({ where: baseWhere, orderBy: { joinedAt: 'asc' }, select: { id: true } }))
      if (!candidate) return null

      // Lock the candidate's queue row, then re-read it under the lock. If a
      // competing joiner already claimed (deleted) it, FOR UPDATE on a vanished
      // row returns nothing and we bail — no double-booking.
      const locked = await tx.$queryRaw<Array<{ id: string; userId: string; mmr: number; tier: string | null }>>`
        SELECT id, "userId", mmr, "tier" FROM "MatchmakingQueue" WHERE id = ${candidate.id} AND "poolId" IS NULL FOR UPDATE
      `
      const opponent = locked[0]
      if (!opponent) return null

      // Atomically claim the opponent: delete their queue entry. (Belt-and-
      // suspenders: scope the delete by id so it only removes the row we locked.)
      await tx.matchmakingQueue.delete({ where: { id: opponent.id } })

      // Practice play is decided now and shown up front (unrated for both).
      const practicePlay = await practicePlayFor(tx, [opponent.userId, user.id], ladder)

      // Match tier: the claiming joiner's choice, else the waiting opponent's.
      const matchTier = (tier ?? opponent.tier ?? undefined) as 'easy' | 'medium' | 'hard' | undefined
      const drawn = await generateMatchQuestions(questionCount, topicSlug, completedTopicSlugs, matchTier, await passageMetaFor([opponent.userId, user.id], topicSlug))
      // Pacing is stamped at creation (course key, per-question expected
      // seconds, the Accuracy clock) so both clients read the same numbers.
      const { questions, pacing } = await paceMatchQuestions(drawn, topicSlug, gameMode || 'SPEED_RACE')
      const competitiveMatch = await tx.competitiveMatch.create({
        data: {
          player1Id: opponent.userId,
          player2Id: user.id,
          gameMode: gameMode || 'SPEED_RACE',
          topicSlug,
          player1MMRBefore: opponent.mmr,
          player2MMRBefore: mmr,
          player1MMRAfter: opponent.mmr,
          player2MMRAfter: mmr,
          player1Score: 0,
          player2Score: 0,
          status: 'IN_PROGRESS',
          startedAt: new Date(),
          gameData: {
            questions,
            player1QuestionIndex: 0,
            player2QuestionIndex: 0,
            ...(matchTier ? { tier: matchTier } : {}),
            ...pacing,
            ratingPreview: ratingPreview(ladder, practicePlay),
          } as unknown as Prisma.InputJsonValue,
        },
      })

      return { matchId: competitiveMatch.id, opponentId: opponent.userId, practicePlay }
    }, { timeout: 15000 })

    if (claimed) {
      return NextResponse.json({
        status: 'matched',
        matchId: claimed.matchId,
        opponent: { id: claimed.opponentId },
        rating: ratingPreview(ladder, claimed.practicePlay),
      })
    }

    // No match found — add to queue
    await prisma.matchmakingQueue.create({
      data: {
        userId: user.id,
        topicSlug,
        mmr,
        gameMode: gameMode || 'SPEED_RACE',
        tier: tier ?? null,
      },
    })

    const queueSize = await prisma.matchmakingQueue.count({ where: { topicSlug, poolId: null } })

    return NextResponse.json({
      status: 'searching',
      queuePosition: queueSize,
      estimatedWait: estimateWaitTime(queueSize),
      rating: ratingPreview(ladder, false),
    })
  } catch (error) {
    console.error('Error joining queue:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

/**
 * Leave the matchmaking queue
 * DELETE /api/competitive/queue
 */
export async function DELETE() {
  try {
    const session = await auth()

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    await prisma.matchmakingQueue.deleteMany({ where: { userId: user.id, poolId: null } })

    return NextResponse.json({ status: 'left_queue' })
  } catch (error) {
    console.error('Error leaving queue:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

/**
 * Check queue status — also performs expanded-range matching for users who
 * have been waiting longer (MMR range widens over time).
 * GET /api/competitive/queue
 */
export async function GET() {
  try {
    const session = await auth()

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: {
        matchmakingEntry: true,
        topicProgress: {
          where: {
            status: { in: ['COMPLETED', 'MASTERED'] },
            masteryLevel: { gte: 0.8 },
          },
          include: { topic: { select: { slug: true } } },
        },
      },
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const entry = user.matchmakingEntry
    if (!entry) {
      // Before redirecting the user back into a "live" match, finalize any stale
      // one they abandoned — otherwise the poller would bounce them forever into
      // a dead game instead of returning not_in_queue.
      await sweepStaleMatchesForUser(user.id)

      // Queue entry may have been deleted by opponent's POST creating a match.
      // Check if the user has an active match they should be redirected to.
      const activeMatch = await prisma.competitiveMatch.findFirst({
        where: {
          status: 'IN_PROGRESS',
          OR: [{ player1Id: user.id }, { player2Id: user.id }],
        },
        orderBy: { startedAt: 'desc' },
        select: { id: true, gameMode: true },
      })

      if (activeMatch) {
        return NextResponse.json({
          status: 'matched',
          matchId: activeMatch.id,
          isTeamMatch: activeMatch.gameMode === 'TEAM_BATTLE',
        })
      }

      return NextResponse.json({ status: 'not_in_queue' })
    }

    // A class match pool entry is matched by its pool, never here.
    if (entry.poolId) {
      return NextResponse.json({ status: 'in_class_pool', poolId: entry.poolId })
    }
    // Nor is a 2v2 search: it needs four players (team-queue pairs those).
    if (entry.gameMode === 'TEAM_BATTLE') return NextResponse.json({ status: 'not_in_queue' })

    // Expand MMR range based on how long the player has waited
    const waitMs = Date.now() - entry.joinedAt.getTime()
    const mmrRange =
      waitMs < 5000
        ? 50
        : waitMs < 15000
          ? 100
          : waitMs < 30000
            ? 150
            : 250

    // Try to find an opponent with the expanded range, and claim them
    // atomically — same race-safe pattern as the POST handler. Without this,
    // two pollers (or a poller racing a POST) could select the same opponent
    // and create duplicate matches / collide on the queue deletes. We lock the
    // candidate's row, re-check it's still queued, then delete-claim both the
    // opponent's entry AND our own entry inside one transaction.
    const completedTopicSlugs = user.topicProgress.map((tp) => tp.topic.slug)
    const questionCount = matchQuestionCount(entry.gameMode as string)
    const ladder = await resolveLadder(entry.topicSlug)

    const claimed = await prisma.$transaction(async (tx) => {
      // Prefer an opponent who chose the same tier as the waiting player; fall
      // back to any opponent so a thin queue still pairs.
      const baseWhere = {
        topicSlug: entry.topicSlug,
        poolId: null,
        userId: { not: user.id },
        mmr: { gte: entry.mmr - mmrRange, lte: entry.mmr + mmrRange },
        // Same-mode pairing only (mirrors the POST handler's hard filter).
        gameMode: entry.gameMode || 'SPEED_RACE',
      }
      const candidate =
        (await tx.matchmakingQueue.findFirst({ where: { ...baseWhere, tier: entry.tier ?? null }, orderBy: { joinedAt: 'asc' }, select: { id: true } }))
        ?? (await tx.matchmakingQueue.findFirst({ where: baseWhere, orderBy: { joinedAt: 'asc' }, select: { id: true } }))
      if (!candidate) return null

      // Lock + re-read the candidate. If a competitor already claimed it, the
      // locked read returns nothing and we bail (fall through to "still waiting").
      // Our OWN row is locked with it: if someone claimed us a moment ago, this
      // player already has a match and must not be put into a second one. One
      // statement in id order, so two players claiming each other can't deadlock.
      const locked = await tx.$queryRaw<Array<{ id: string; userId: string; mmr: number; tier: string | null }>>`
        SELECT id, "userId", mmr, "tier" FROM "MatchmakingQueue" WHERE id IN (${candidate.id}, ${entry.id}) AND "poolId" IS NULL ORDER BY id FOR UPDATE
      `
      const opponent = locked.find((r) => r.id === candidate.id)
      if (!opponent || !locked.some((r) => r.id === entry.id)) return null

      // Claim the opponent and remove our own queue entry in the same tx.
      await tx.matchmakingQueue.delete({ where: { id: opponent.id } })
      await tx.matchmakingQueue.deleteMany({ where: { id: entry.id } })

      const practicePlay = await practicePlayFor(tx, [opponent.userId, user.id], ladder)

      // Match tier: the waiting player's choice, else the claimed opponent's.
      const matchTier = (entry.tier ?? opponent.tier ?? undefined) as 'easy' | 'medium' | 'hard' | undefined
      const drawn = await generateMatchQuestions(questionCount, entry.topicSlug, completedTopicSlugs, matchTier, await passageMetaFor([opponent.userId, user.id], entry.topicSlug))
      const { questions, pacing } = await paceMatchQuestions(drawn, entry.topicSlug, entry.gameMode || 'SPEED_RACE')
      const competitiveMatch = await tx.competitiveMatch.create({
        data: {
          player1Id: opponent.userId,
          player2Id: user.id,
          gameMode: (entry.gameMode as 'SPEED_RACE' | 'ACCURACY_CHALLENGE' | 'CHAOS') || 'SPEED_RACE',
          topicSlug: entry.topicSlug,
          player1MMRBefore: opponent.mmr,
          player2MMRBefore: entry.mmr,
          player1MMRAfter: opponent.mmr,
          player2MMRAfter: entry.mmr,
          player1Score: 0,
          player2Score: 0,
          status: 'IN_PROGRESS',
          startedAt: new Date(),
          gameData: {
            questions,
            player1QuestionIndex: 0,
            player2QuestionIndex: 0,
            ...(matchTier ? { tier: matchTier } : {}),
            ...pacing,
            ratingPreview: ratingPreview(ladder, practicePlay),
          } as unknown as Prisma.InputJsonValue,
        },
      })

      return { matchId: competitiveMatch.id, practicePlay }
    }, { timeout: 15000 })

    if (claimed) {
      return NextResponse.json({
        status: 'matched',
        matchId: claimed.matchId,
        rating: ratingPreview(ladder, claimed.practicePlay),
      })
    }

    // W10 empty-queue fallback: after ~20 s with no live opponent, play a
    // recorded run by another student (rated), else the AI Rival (unrated).
    if (waitMs >= GHOST_FALLBACK_AFTER_MS) {
      const fallback = await startQueueFallback({ userId: user.id, entry, completedTopicSlugs, ladder })
      if (fallback) {
        return NextResponse.json({ status: 'matched', matchId: fallback.matchId, opponentKind: fallback.kind, opponentLabel: fallback.label, rating: fallback.rating })
      }
    }

    // Still waiting
    const position = await prisma.matchmakingQueue.count({
      where: { topicSlug: entry.topicSlug, poolId: null, joinedAt: { lte: entry.joinedAt } },
    })

    return NextResponse.json({
      status: 'in_queue',
      position,
      waitTime: waitMs,
      topicSlug: entry.topicSlug,
    })
  } catch (error) {
    console.error('Error checking queue:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

function estimateWaitTime(queueSize: number): number {
  if (queueSize >= 2) return 5
  if (queueSize === 1) return 15
  return 30
}
