/**
 * Abandoned-match sweeper.
 *
 * A competitive match is left `IN_PROGRESS` whenever the players close the tab
 * or lose connection: no client is left to drive it to COMPLETED. Lingering
 * matches are not just cosmetic: the queue routes treat a live match as a
 * reason to refuse new queueing, so an abandoned one can lock a student out.
 *
 * What counts as abandoned (isMatchAbandoned, pure). Age alone never ends a
 * match: an Accuracy Challenge clock runs 5 to 45 minutes, and a Speed Race
 * has no clock at all. A match must be at least STALE_MATCH_MS old AND quiet:
 *  - Speed Race, Chaos, 2v2: no answer from anyone for MATCH_IDLE_MS.
 *  - Accuracy Challenge: its own clock has run out and nobody answered for
 *    MATCH_IDLE_MS; or, before the clock ends, nobody answered for
 *    STALE_MATCH_MS and neither player has finished (a player who answered
 *    everything is waiting for a result and must get one).
 *  - Ghost / AI Rival: only the student's answers count as activity.
 *
 * What happens to it: a ghost or Rival plays on the server's clock, so its
 * match is brought up to date FIRST and settles normally. Closing the tab is a
 * loss when the opponent gets there, not a match that never happened. Any
 * other abandoned match is closed as COMPLETED with no winner and no
 * rating or history rows, as before: with two people gone there is no fair result.
 *
 * Concurrency: one `$transaction`, `SELECT ... FOR UPDATE` on the row, then
 * the same check again under the lock, so an answer or a /complete that landed
 * in the meantime wins. Best-effort: never throws to the caller.
 */
import { prisma } from '@/lib/prisma'
import { recordCompetitiveAssignment } from '@/lib/assignment-autocomplete'
import { matchTimeLimitSeconds } from '@/lib/bot-pacing'
import { onTeamWhere } from '@/lib/team-match-live'
import { advanceScriptedMatch } from '@/lib/ghosts/advance-server'
import { lastStudentAnswerAt, scriptedOf } from '@/lib/ghosts/scripted'

/** A match younger than this is never swept, whatever its mode. */
export const STALE_MATCH_MS = 15 * 60 * 1000
/** No answer for this long means nobody is playing (one question never takes ten minutes). */
export const MATCH_IDLE_MS = 10 * 60 * 1000

export interface SweepMatch {
  status: string
  startedAt: Date | null
  gameMode: string
  gameData: unknown
}

type AnswerLike = { at?: unknown }
type TeamLike = { answers?: Record<string, AnswerLike[]> }
interface SweepGameData {
  questions?: unknown[]
  player1Answers?: AnswerLike[]
  player2Answers?: AnswerLike[]
  team1?: TeamLike
  team2?: TeamLike
  timeLimitSeconds?: number
}

function gameDataOf(match: SweepMatch): SweepGameData {
  return (match.gameData && typeof match.gameData === 'object' ? match.gameData : {}) as SweepGameData
}

/** Server time of the last answer by a person (match start when there is none, or on rows without stamps). */
export function lastActivityMs(match: SweepMatch): number {
  const start = match.startedAt ? new Date(match.startedAt).getTime() : 0
  const gd = gameDataOf(match)
  const scripted = scriptedOf(gd)
  if (scripted) return lastStudentAnswerAt(gd, scripted.slot) ?? start
  const lists = [
    gd.player1Answers,
    gd.player2Answers,
    ...Object.values(gd.team1?.answers ?? {}),
    ...Object.values(gd.team2?.answers ?? {}),
  ]
  let last = start
  for (const list of lists) {
    if (!Array.isArray(list)) continue
    for (const a of list) if (typeof a?.at === 'number' && a.at > last) last = a.at
  }
  return last
}

/** PURE: nobody is playing this match any more (rules in the header). */
export function isMatchAbandoned(match: SweepMatch, nowMs: number = Date.now()): boolean {
  if (match.status !== 'IN_PROGRESS' || !match.startedAt) return false
  const age = nowMs - new Date(match.startedAt).getTime()
  if (age < STALE_MATCH_MS) return false
  const idle = nowMs - lastActivityMs(match)
  if (idle < MATCH_IDLE_MS) return false
  if (match.gameMode !== 'ACCURACY_CHALLENGE') return true

  const gd = gameDataOf(match)
  if (age >= matchTimeLimitSeconds(gd) * 1000) return true
  // The clock is still running. A ghost or Rival is settled when it ends.
  if (scriptedOf(gd)) return false
  const total = Array.isArray(gd.questions) ? gd.questions.length : 0
  const finished = (a?: AnswerLike[]) => total > 0 && (a?.length ?? 0) >= total
  return idle >= STALE_MATCH_MS && !finished(gd.player1Answers) && !finished(gd.player2Answers)
}

/** The fields advanceScriptedMatch and isMatchAbandoned read. */
const SWEEP_SELECT = {
  id: true,
  player1Id: true,
  player2Id: true,
  topicSlug: true,
  gameMode: true,
  poolId: true,
  player1MMRBefore: true,
  player2MMRBefore: true,
  player1Score: true,
  player2Score: true,
  startedAt: true,
  status: true,
  gameData: true,
} as const

/**
 * Finish a single match by id IF it is abandoned.
 *
 * Safe to call on any match id, in any state. Returns true only if THIS call
 * changed the match (so the caller can re-read it), false otherwise (still
 * being played, already finished, missing, or lost the race). Never throws.
 */
export async function sweepStaleMatchById(matchId: string): Promise<boolean> {
  try {
    const seen = await prisma.competitiveMatch.findUnique({ where: { id: matchId }, select: SWEEP_SELECT })
    if (!seen || seen.status !== 'IN_PROGRESS') return false

    // A ghost or Rival first: give it everything it is due. In an abandoned
    // Speed Race it plays its script out, which normally ends the match.
    let advanced = false
    if (scriptedOf(seen.gameData)) {
      advanced = await advanceScriptedMatch(seen, { playOutWhenIdleMs: MATCH_IDLE_MS, minAgeMs: STALE_MATCH_MS })
    } else if (!isMatchAbandoned(seen)) {
      return false
    }

    const swept = await prisma.$transaction(async (tx) => {
      // Lock the row first so a concurrent /complete, /answer, or sibling
      // sweeper can't interleave (mirrors match/[id]/complete).
      await tx.$queryRaw`SELECT id FROM "CompetitiveMatch" WHERE id = ${matchId} FOR UPDATE`
      const current = await tx.competitiveMatch.findUnique({
        where: { id: matchId },
        select: { status: true, startedAt: true, gameMode: true, gameData: true },
      })
      if (!current || !isMatchAbandoned(current)) return false

      // No winner and no CompetitiveProfile / MMRHistory rows, same as the
      // practice and tie paths. (Status is COMPLETED rather than CANCELLED
      // because the match client renders COMPLETED + winnerId=null as a tie;
      // CANCELLED would poll forever.)
      await tx.competitiveMatch.update({
        where: { id: matchId },
        data: { status: 'COMPLETED', winnerId: null, completedAt: new Date() },
      })
      return true
    }, { timeout: 15000 })
    // Abandoned matches still carry real answer history: credit any matching
    // COMPETITIVE_PRACTICE assignments (best-effort). Only when THIS call did
    // the transition, so credit records exactly once. (A ghost or Rival match
    // that settled above recorded its own.)
    if (swept) await recordCompetitiveAssignment(matchId)
    return swept || advanced
  } catch {
    // Best-effort: a lost race or transient DB hiccup must not break the
    // request that happened to trigger the sweep.
    return false
  }
}

/**
 * Sweep every abandoned IN_PROGRESS match a user is currently in.
 *
 * Used by entry points that gate on "does this user have a live match?" (the
 * queue routes) so an abandoned game doesn't permanently block re-queueing.
 * Returns the number of matches this call changed. Never throws.
 */
export async function sweepStaleMatchesForUser(userId: string): Promise<number> {
  let swept = 0
  try {
    const old = await prisma.competitiveMatch.findMany({
      where: {
        status: 'IN_PROGRESS',
        startedAt: { lt: new Date(Date.now() - STALE_MATCH_MS) },
        // onTeamWhere: a 2v2 partner is listed only inside gameData.
        OR: [{ player1Id: userId }, { player2Id: userId }, onTeamWhere(userId)],
      },
      select: { id: true },
    })
    for (const m of old) {
      if (await sweepStaleMatchById(m.id)) swept++
    }
  } catch {
    // Best-effort: never block the caller on cleanup.
  }
  return swept
}
