/**
 * W10b: PURE planning for the ghost-run history backfill
 * (scripts/overhaul/backfill-ghost-runs.ts). Turns one finished match into
 * GhostRun rows with W10's own converter (ghostRunRowsFor in
 * src/lib/ghosts/record-server.ts), plus the backfill's stricter rules:
 *
 * - Human vs human only: a match with a bot on either side is skipped.
 * - Same match rules as live recording: Speed Race / Accuracy Challenge,
 *   never practice-bot matches, team battles or scripted (ghost / Rival) ones.
 * - A side is skipped when its runner is a bot, demo, hidden
 *   (hideFromRankings) or under 13 (at the time of the match; birth year only,
 *   so that also covers "under 13 now").
 * - Every answer must carry a boolean `correct`, or the side is skipped.
 * - Timing is never invented: an answer's gap comes only from its server `at`
 *   stamp. A side without a stamp on every answer is skipped as "untimed"
 *   unless includeUntimed is set, when it is written replayable: false (the AI
 *   Rival's accuracy fit reads it; it is never replayed as a ghost).
 * - Rating at the time: the LadderResult row of that match and runner (W2's
 *   replayed ladder rating) when one exists, else the match's stored
 *   playerNMMRBefore.
 * - createdAt is the match's completion time, so labels ("run · Tuesday") and
 *   the Rival refit window see the real date.
 */
import { isGhostMode } from '@/lib/ghosts/run'
import { opponentInfoOf, scriptedOf } from '@/lib/ghosts/scripted'
import { isAIOpponent, isUnder13 } from '@/lib/ai-opponent'
import { ghostRunRowsFor, type GhostRunRow, type RecordGameData, type RunSourceMatch, type RunSourceUser } from '@/lib/ghosts/record-server'

export type Slot = 'player1' | 'player2'

export interface BackfillUser extends RunSourceUser {
  hideFromRankings: boolean
}

export interface BackfillMatch extends RunSourceMatch {
  status: string
  completedAt: Date | null
  gameData: unknown
  player1: BackfillUser | null
  player2: BackfillUser | null
}

/** LadderResult facts for one runner in one match. */
export interface LadderResultFact {
  ladder: string
  ratingBefore: number
}

export type MatchSkip =
  | 'not-completed'
  | 'mode'
  | 'practice'
  | 'team'
  | 'scripted'
  | 'no-questions'
  | 'bot-opponent'

export type SlotSkip =
  | 'already-backfilled'
  | 'hidden'
  | 'demo'
  | 'under-13'
  | 'no-answers'
  | 'no-correctness'
  | 'untimed'

export type RatingSource = 'ladder-result' | 'match-mmr'

export interface PlannedRun {
  row: GhostRunRow & { createdAt: Date }
  ratingSource: RatingSource
}

export interface MatchPlan {
  matchSkip: MatchSkip | null
  runs: PlannedRun[]
  slotSkips: Array<{ slot: Slot; reason: SlotSkip }>
}

export function gameDataOf(match: Pick<BackfillMatch, 'gameData'>): RecordGameData {
  return (match.gameData && typeof match.gameData === 'object' ? match.gameData : {}) as RecordGameData
}

/** Why a whole match can't be backfilled, or null. */
export function matchSkipReason(match: BackfillMatch): MatchSkip | null {
  if (match.status !== 'COMPLETED') return 'not-completed'
  if (!isGhostMode(match.gameMode)) return 'mode'
  const gd = gameDataOf(match)
  if (gd.isPracticeMatch) return 'practice'
  if (gd.isTeamBattle) return 'team'
  if (scriptedOf(gd) || opponentInfoOf(gd)) return 'scripted'
  if (!Array.isArray(gd.questions) || gd.questions.length === 0) return 'no-questions'
  for (const u of [match.player1, match.player2]) {
    if (!u || isAIOpponent(u.id, u.email, u.isBot)) return 'bot-opponent'
  }
  return null
}

/** Ladder for the match before resolving from the topic: the rating stamp, then a LadderResult row. */
export function knownLadder(gd: RecordGameData, results: Array<LadderResultFact | undefined>): string | null {
  if (typeof gd.rating?.ladder === 'string' && gd.rating.ladder) return gd.rating.ladder
  for (const r of results) if (r?.ladder) return r.ladder
  return null
}

function hasCorrectness(answers: unknown[]): boolean {
  return answers.every((a) => !!a && typeof a === 'object' && typeof (a as { correct?: unknown }).correct === 'boolean')
}

export interface PlanInput {
  match: BackfillMatch
  ladder: string
  /** LadderResult for each slot's runner in this match, when W2 wrote one. */
  ladderResults: Partial<Record<Slot, LadderResultFact>>
  /** Slots of this match that already have a GhostRun (or whose runner does). */
  existingSlots: ReadonlySet<Slot>
  includeUntimed: boolean
}

export function planMatch(input: PlanInput): MatchPlan {
  const { match, ladder, ladderResults, existingSlots, includeUntimed } = input
  const plan: MatchPlan = { matchSkip: matchSkipReason(match), runs: [], slotSkips: [] }
  if (plan.matchSkip) return plan
  const gd = gameDataOf(match)
  const runAt = match.completedAt ?? match.startedAt

  // Per-slot eligibility first; W10's converter then builds the kept sides.
  const keep = new Set<Slot>()
  for (const slot of ['player1', 'player2'] as const) {
    const user = (slot === 'player1' ? match.player1 : match.player2) as BackfillUser
    const stored = (slot === 'player1' ? gd.player1Answers : gd.player2Answers) ?? []
    const reason: SlotSkip | null = existingSlots.has(slot)
      ? 'already-backfilled'
      : user.isDemo
        ? 'demo'
        : user.hideFromRankings
          ? 'hidden'
          : isUnder13(user.birthYear, runAt)
            ? 'under-13'
            : !Array.isArray(stored) || stored.length === 0
              ? 'no-answers'
              : !hasCorrectness(stored)
                ? 'no-correctness'
                : null
    if (reason) plan.slotSkips.push({ slot, reason })
    else keep.add(slot)
  }
  if (keep.size === 0) return plan

  for (const row of ghostRunRowsFor(match, gd, ladder, runAt)) {
    const slot = row.slot
    if (!keep.has(slot)) continue
    if (!row.replayable && !includeUntimed) {
      plan.slotSkips.push({ slot, reason: 'untimed' })
      continue
    }
    const lr = ladderResults[slot]
    plan.runs.push({
      row: { ...row, ladderRatingAtRun: lr ? lr.ratingBefore : row.ladderRatingAtRun, createdAt: runAt },
      ratingSource: lr ? 'ladder-result' : 'match-mmr',
    })
  }
  return plan
}
