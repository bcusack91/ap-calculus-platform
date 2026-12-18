/**
 * Shared entry checks for starting a ghost or AI Rival match directly
 * (POST /api/competitive/ghost, POST /api/competitive/rival): the name gate,
 * competitive unlock, one live match at a time, and leaving the public queue.
 */
import { isMcatPassageSlug } from '@/lib/mcat-passage-slug'
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requirePlayableName } from '@/lib/name-gate-server'
import { resolveLadder } from '@/lib/rating/ladder-resolve-server'
import { sweepStaleMatchesForUser } from '@/app/api/competitive/_lib/sweep-stale-matches'
import type { ScriptedMatchInput, ScriptedMode } from '@/lib/ghosts/match-server'

export type EntryResult =
  | { response: NextResponse }
  | { existingMatchId: string }
  | { input: ScriptedMatchInput }

export async function prepareScriptedEntry(userId: string, body: unknown, via: ScriptedMatchInput['via'] = 'direct'): Promise<EntryResult> {
  const gate = await requirePlayableName(userId)
  if (gate) return { response: gate }

  const b = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>
  const topicSlug = typeof b.topicSlug === 'string' ? b.topicSlug.trim() : ''
  if (!topicSlug || topicSlug.length > 500) {
    return { response: NextResponse.json({ error: 'Choose a topic first.' }, { status: 400 }) }
  }
  const gameMode: ScriptedMode = b.gameMode === 'ACCURACY_CHALLENGE' || isMcatPassageSlug(typeof b.topicSlug === 'string' ? b.topicSlug : null) ? 'ACCURACY_CHALLENGE' : 'SPEED_RACE'
  if (b.gameMode !== undefined && b.gameMode !== 'SPEED_RACE' && b.gameMode !== 'ACCURACY_CHALLENGE') {
    return { response: NextResponse.json({ error: 'Rivals and recorded runs play Speed Race or Accuracy Challenge.' }, { status: 400 }) }
  }
  const tier = b.tier === 'easy' || b.tier === 'medium' || b.tier === 'hard' ? b.tier : undefined

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      competitiveProfile: { select: { id: true } },
      topicProgress: {
        where: { status: { in: ['COMPLETED', 'MASTERED'] }, masteryLevel: { gte: 0.8 } },
        select: { topic: { select: { slug: true } } },
      },
    },
  })
  if (!user?.competitiveProfile) {
    return { response: NextResponse.json({ error: 'Competitive mode not unlocked' }, { status: 403 }) }
  }

  await sweepStaleMatchesForUser(user.id)
  const live = await prisma.competitiveMatch.findFirst({
    where: { status: 'IN_PROGRESS', OR: [{ player1Id: user.id }, { player2Id: user.id }] },
    orderBy: { startedAt: 'desc' },
    select: { id: true },
  })
  if (live) return { existingMatchId: live.id }

  // Starting a solo match takes the student out of the public queue.
  await prisma.matchmakingQueue.deleteMany({ where: { userId: user.id, poolId: null } })

  const ladder = await resolveLadder(topicSlug)
  return {
    input: {
      userId: user.id,
      topicSlug,
      gameMode,
      ladder,
      completedTopicSlugs: user.topicProgress.map((tp) => tp.topic.slug),
      tier,
      via,
    },
  }
}
