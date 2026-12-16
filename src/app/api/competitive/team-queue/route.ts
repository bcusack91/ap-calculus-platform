import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { generateMatchQuestions, SPEED_RACE_POOL_SIZE, type MatchTier } from '@/lib/competitive-utils'
import { paceMatchQuestions } from '@/lib/bot-pacing-server'
import { Prisma } from '@prisma/client'
import { teamBattleMatchData } from '@/lib/team-match-create'
import { liveTeamMatchFor } from '@/lib/team-match-live'
import { isClassVocabSlug } from '@/lib/class-vocab-slug'
import { requirePlayableNameByEmail } from '@/lib/name-gate-server'
import { resolveLadder } from '@/lib/rating/ladder-resolve-server'
import { currentLadderRating } from '@/lib/rating/settle-server'
import { sweepStaleMatchesForUser } from '../_lib/sweep-stale-matches'

/**
 * Team Battle 2v2 Queue
 * Collects 4 players, then splits them into 2 teams and creates a match.
 * Team data is stored in the gameData JSON field of CompetitiveMatch.
 */

/**
 * Pair the caller with three waiting players, or return null to keep waiting.
 * No age limit in 2v2: skill, not age, decides a fair match (owner, 2026-12-16).
 *
 * The queue rows are locked FOR UPDATE and re-read before anyone is claimed:
 * four players who poll or join at once all see the same candidates, and only
 * one of them may build the match. A caller who is already queued has their
 * OWN row locked in the same statement. Without that, someone else could claim
 * the caller between the read and the lock, and the caller would land in two
 * matches. One statement in id order also means two callers who are each
 * other's candidate cannot deadlock.
 */
async function claimTeamMatch(
  tx: Prisma.TransactionClient,
  opts: {
    userId: string
    mmr: number
    mmrRange: number
    topicSlug: string
    completedTopicSlugs: string[]
    tier?: MatchTier
    /** The caller's own queue row, when they are already waiting. */
    ownEntryId?: string
  },
): Promise<string | null> {
  const { userId, mmr, mmrRange, topicSlug, tier, ownEntryId } = opts
  const found = await tx.matchmakingQueue.findMany({
    where: {
      topicSlug,
      gameMode: 'TEAM_BATTLE',
      // Public queue only: class-pool rows pair inside their own pool.
      poolId: null,
      userId: { not: userId },
      mmr: { gte: mmr - mmrRange, lte: mmr + mmrRange },
    },
    orderBy: { joinedAt: 'asc' },
    take: 3,
    select: { id: true },
  })
  if (found.length < 3) return null

  const ids = [...found.map((c) => c.id), ...(ownEntryId ? [ownEntryId] : [])]
  const locked = await tx.$queryRaw<Array<{ id: string; userId: string; mmr: number }>>`
    SELECT id, "userId", mmr FROM "MatchmakingQueue" WHERE id IN (${Prisma.join(ids)}) AND "poolId" IS NULL ORDER BY id FOR UPDATE
  `
  if (locked.length < ids.length) return null // someone was claimed or left first

  // Balance teams by MMR: highest + lowest vs the middle two.
  const others = locked.filter((r) => r.id !== ownEntryId).map((r) => ({ userId: r.userId, mmr: r.mmr }))
  const [a, b, c, d] = [...others, { userId, mmr }].sort((x, y) => y.mmr - x.mmr)

  // Team battles are first-to-15 and cycle questions with a modulo index, so
  // the pool is deep enough that an active player does not see repeats.
  const drawn = await generateMatchQuestions(SPEED_RACE_POOL_SIZE, topicSlug, opts.completedTopicSlugs, tier)
  if (drawn.length === 0) throw new Error(`no questions for team topic ${topicSlug}`)
  const { questions, pacing } = await paceMatchQuestions(drawn, topicSlug, 'TEAM_BATTLE')

  await tx.matchmakingQueue.deleteMany({ where: { id: { in: ids } } })
  const match = await tx.competitiveMatch.create({
    data: teamBattleMatchData({
      team1: [a, d],
      team2: [b, c],
      topicSlug,
      questions,
      pacing,
      tier,
    }),
  })
  return match.id
}

// POST - Join the 2v2 team queue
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
    const topicSlug = typeof body.topicSlug === 'string' && body.topicSlug ? body.topicSlug : 'cumulative'
    // A class's word list is playable only through that class's own pool.
    if (topicSlug.length > 200 || isClassVocabSlug(topicSlug)) {
      return NextResponse.json({ error: 'Pick a topic for your team match.' }, { status: 400 })
    }
    // Optional question-difficulty tier — used by the claiming joiner only
    // (MatchmakingQueue has no tier column; no migration).
    const tier: MatchTier | undefined = ['easy', 'medium', 'hard'].includes(body.tier) ? body.tier : undefined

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

    // A class match pool entry counts as queued: one queue row per user, and
    // the pool owns it until they leave the pool.
    if (user.matchmakingEntry?.poolId) {
      return NextResponse.json({ status: 'in_class_pool', poolId: user.matchmakingEntry.poolId, error: 'Leave your class match first.' }, { status: 409 })
    }

    // Close matches this player abandoned, then send them back to one they are
    // still in, so nobody plays two rated matches at once. A game against
    // practice bots never blocks a real one.
    await sweepStaleMatchesForUser(user.id)
    const live1v1 = await prisma.competitiveMatch.findFirst({
      where: {
        status: 'IN_PROGRESS',
        gameMode: { not: 'TEAM_BATTLE' },
        player1: { isBot: false },
        player2: { isBot: false },
        OR: [{ player1Id: user.id }, { player2Id: user.id }],
      },
      orderBy: { startedAt: 'desc' },
      select: { id: true },
    })
    if (live1v1) {
      return NextResponse.json({ status: 'matched', matchId: live1v1.id, isTeamMatch: false, alreadyInMatch: true })
    }

    // Queue and balance on this course LADDER's rating (src/lib/ladders.ts).
    const mmr = await currentLadderRating(prisma, user.id, await resolveLadder(topicSlug))

    // Clean stale entries (older than 5 min). Public rows only — class pools
    // prune their own waiting lists.
    await prisma.matchmakingQueue.deleteMany({
      where: { poolId: null, joinedAt: { lt: new Date(Date.now() - 5 * 60 * 1000) } },
    })

    const completedTopicSlugs = user.topicProgress.map((tp) => tp.topic.slug)

    const joined = await prisma.$transaction(async (tx) => {
      // One join at a time per player, so a double click cannot claim two sets
      // of opponents or queue the player again behind their own match.
      const key = `team-queue:${user.id}`
      await tx.$queryRaw`SELECT 1 AS ok FROM (SELECT pg_advisory_xact_lock(hashtext(${key}))) AS l`

      const live = await liveTeamMatchFor(tx, user.id, { humansOnly: true })
      if (live) return { status: 'matched' as const, matchId: live.id }

      const entry = await tx.matchmakingQueue.findUnique({ where: { userId: user.id } })
      if (entry?.poolId) return { status: 'in_class_pool' as const, poolId: entry.poolId }
      if (entry && entry.gameMode === 'TEAM_BATTLE' && entry.topicSlug === topicSlug) {
        return { status: 'already_in_queue' as const }
      }
      // Left over from another mode or topic: this search replaces it. Kept, it
      // would pair the player on a topic they are no longer waiting for.
      if (entry && (await tx.matchmakingQueue.deleteMany({ where: { id: entry.id } })).count === 0) {
        // Claimed while we waited for the row: play the match it went into.
        const claimed = await liveTeamMatchFor(tx, user.id, { humansOnly: true })
        if (claimed) return { status: 'matched' as const, matchId: claimed.id }
      }

      const matchId = await claimTeamMatch(tx, {
        userId: user.id, mmr, mmrRange: 200, topicSlug, completedTopicSlugs, tier,
      })
      if (matchId) return { status: 'matched' as const, matchId }

      // Not enough players: wait in the queue.
      await tx.matchmakingQueue.create({ data: { userId: user.id, topicSlug, mmr, gameMode: 'TEAM_BATTLE' } })
      return { status: 'searching' as const }
    }, { timeout: 15000 })

    if (joined.status === 'matched') return NextResponse.json({ ...joined, isTeamMatch: true, teamMode: '2v2' })
    if (joined.status === 'in_class_pool') {
      return NextResponse.json({ ...joined, error: 'Leave your class match first.' }, { status: 409 })
    }

    const queueSize = await prisma.matchmakingQueue.count({
      where: { topicSlug, gameMode: 'TEAM_BATTLE', poolId: null },
    })

    return NextResponse.json({
      status: joined.status,
      playersInQueue: queueSize,
      playersNeeded: 4,
    })
  } catch (error) {
    console.error('Error joining team queue:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// DELETE - Leave the team queue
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
    console.error('Error leaving team queue:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// GET - Check team queue status (with expanding MMR range)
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
      // Claimed by another player's join, as lead or partner. An abandoned
      // match is closed first, so nobody is sent back into a dead one.
      await sweepStaleMatchesForUser(user.id)
      const live = await liveTeamMatchFor(prisma, user.id, { humansOnly: true })
      if (live) return NextResponse.json({ status: 'matched', matchId: live.id, isTeamMatch: true })

      return NextResponse.json({ status: 'not_in_queue' })
    }

    // A class match pool entry is matched by its pool, never here.
    if (entry.poolId) {
      return NextResponse.json({ status: 'in_class_pool', poolId: entry.poolId })
    }

    // Waiting for another game mode (a second tab): the 1v1 queue owns that row.
    if (entry.gameMode !== 'TEAM_BATTLE') return NextResponse.json({ status: 'not_in_queue' })

    // Expand MMR range over time
    const waitMs = Date.now() - entry.joinedAt.getTime()
    const mmrRange = waitMs < 10000 ? 200 : waitMs < 30000 ? 400 : 600

    const matchId = await prisma.$transaction((tx) => claimTeamMatch(tx, {
      userId: user.id,
      mmr: entry.mmr,
      mmrRange,
      topicSlug: entry.topicSlug,
      completedTopicSlugs: user.topicProgress.map((tp) => tp.topic.slug),
      ownEntryId: entry.id,
    }), { timeout: 15000 })

    if (matchId) return NextResponse.json({ status: 'matched', matchId, isTeamMatch: true })

    const queueSize = await prisma.matchmakingQueue.count({
      where: { topicSlug: entry.topicSlug, gameMode: 'TEAM_BATTLE', poolId: null },
    })

    return NextResponse.json({
      status: 'in_queue',
      playersInQueue: queueSize,
      playersNeeded: 4,
      waitTime: waitMs,
    })
  } catch (error) {
    console.error('Error checking team queue:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
