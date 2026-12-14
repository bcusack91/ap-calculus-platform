/**
 * Settling a ghost or AI Rival match (plan E10). Reached ONLY through the
 * rating service's settleLiveMatch (src/lib/rating/settle-server.ts), so the
 * finalize routes need no special cases.
 *
 *  - Ghost: rated for the student through settleVsGhost (the one rating
 *    path), against the run's rating at the time; the runner is untouched.
 *  - Rival: never rated and never on leaderboards (no LadderRating,
 *    LadderResult, MMRHistory or league write). The student's RivalState
 *    records the result and moves the Rival toward a 55% student win rate.
 *
 * Both count for the daily streak and competitive quests; a Rival win also
 * extends the win streak (rewards-server.ts).
 */
import type { Prisma } from '@prisma/client'
import { getLadder, type LadderDef } from '@/lib/ladders'
import { settleVsGhost, type LiveMatchLike, type LiveSettlement } from '@/lib/rating/settle-server'
import { opponentInfoOf, scriptedOf } from '@/lib/ghosts/scripted'
import { creditScriptedMatchRewards } from '@/lib/ghosts/rewards-server'
import { applyRivalResult, getOrCreateRivalState } from '@/lib/rival/server'
import { weekRecord } from '@/lib/rival/identity'
import type { RivalResult } from '@/lib/rival/model'

type Tx = Prisma.TransactionClient

export async function settleScriptedMatch(
  tx: Tx,
  match: LiveMatchLike,
  gameData: Record<string, unknown>,
  winnerId: string | null,
  sides: { p1Accuracy?: number | null; p2Accuracy?: number | null; p1Performance?: Record<string, unknown>; p2Performance?: Record<string, unknown> },
): Promise<LiveSettlement> {
  const plan = scriptedOf(gameData)
  const info = opponentInfoOf(gameData)
  const now = new Date()
  const humanIsP1 = plan?.slot !== 'player1'
  const humanId = humanIsP1 ? match.player1Id : match.player2Id
  const won = winnerId === null ? null : winnerId === humanId
  let ladder: LadderDef
  if (info?.ladder) ladder = getLadder(info.ladder)
  else {
    const { resolveLadder } = await import('@/lib/rating/ladder-resolve-server')
    ladder = await resolveLadder(match.topicSlug, typeof gameData.paceCourseKey === 'string' ? gameData.paceCourseKey : null)
  }

  const unrated = (): LiveSettlement => ({
    player1MMRBefore: match.player1MMRBefore,
    player1MMRAfter: match.player1MMRBefore,
    player2MMRBefore: match.player2MMRBefore,
    player2MMRAfter: match.player2MMRBefore,
    unratedReason: 'unranked-mode',
    p1Reason: 'unranked-mode',
    p2Reason: 'unranked-mode',
    ladder,
  })

  if (!plan || match.gameMode === 'CHAOS') return unrated()

  if (plan.kind === 'ghost') {
    const raw = (gameData.scripted ?? {}) as { runnerId?: unknown }
    const runnerId = typeof raw.runnerId === 'string' ? raw.runnerId : null
    const ghostRating = typeof info?.ghostRating === 'number' ? info.ghostRating : humanIsP1 ? match.player2MMRBefore : match.player1MMRBefore
    if (!runnerId) return unrated()
    const out = await settleVsGhost(tx, {
      ladder,
      topicSlug: match.topicSlug,
      gameMode: match.gameMode,
      matchId: match.id,
      userId: humanId,
      runnerId,
      ghostRating,
      won,
      accuracy: humanIsP1 ? sides.p1Accuracy : sides.p2Accuracy,
      performance: { ...((humanIsP1 ? sides.p1Performance : sides.p2Performance) ?? {}), ghostRunId: info?.ghostRunId ?? null },
      now,
    })
    await creditScriptedMatchRewards(tx, humanId, { won: won === true, rivalWinStreak: false, now })
    const reason = out.rated ? (out.reason === 'ceiling' ? 'ceiling' : null) : out.reason
    return {
      player1MMRBefore: humanIsP1 ? out.before : ghostRating,
      player1MMRAfter: humanIsP1 ? out.after : ghostRating,
      player2MMRBefore: humanIsP1 ? ghostRating : out.before,
      player2MMRAfter: humanIsP1 ? ghostRating : out.after,
      unratedReason: out.rated ? null : out.reason,
      p1Reason: humanIsP1 ? reason : null,
      p2Reason: humanIsP1 ? null : reason,
      ladder,
    }
  }

  // AI Rival: unrated; record the head-to-head and move the controller.
  const state = await getOrCreateRivalState(tx, humanId, ladder.id)
  const result: RivalResult = won === null ? 'T' : won ? 'W' : 'L'
  const next = await applyRivalResult(tx, state, result, now)
  const week = weekRecord(next, now)
  // The finalize route spreads this same gameData object into the match row.
  gameData.opponent = {
    ...(info ?? {}),
    record: { weekWins: week.wins, weekLosses: week.losses, wins: next.wins, losses: next.losses },
  }
  await creditScriptedMatchRewards(tx, humanId, { won: won === true, rivalWinStreak: true, now })
  return unrated()
}
