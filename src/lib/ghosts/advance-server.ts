/**
 * Server-side replay of a ghost or AI Rival (plan E10). The scripted side
 * answers on the server's clock: every read of the match (the page polls
 * every 500 ms), every student answer and the Accuracy timer call into here
 * to apply whatever scripted answers are due, and finish the match when the
 * script decides it. Nothing about the opponent is trusted to the browser.
 *
 * Deterministic: a scripted answer's effect depends only on the script and
 * the match start time, so a catch-up that is rolled back (for example by a
 * rejected student answer) is simply re-applied by the next read.
 */
import type { CompetitiveMode, Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { accuracySide } from '@/lib/accuracy-match'
import { matchTimeLimitSeconds } from '@/lib/bot-pacing'
import { settleLiveMatch, unratedReasonText } from '@/lib/rating/settle-server'
import { ratingStamp } from '@/lib/rating/match-stamp'
import {
  accuracyWinner,
  catchUpScripted,
  lastStudentAnswerAt,
  scriptedOf,
  scriptedWorkDue,
  type ScriptedMatchState,
  type ScriptedPlan,
  type Slot,
  type StoredAnswer,
} from '@/lib/ghosts/scripted'

type Tx = Prisma.TransactionClient

/** The match fields the replay and the rating service read. */
export interface ScriptedMatchRow {
  id: string
  player1Id: string
  player2Id: string
  topicSlug: string
  gameMode: CompetitiveMode
  poolId: string | null
  player1MMRBefore: number
  player2MMRBefore: number
  player1Score: number
  player2Score: number
  startedAt: Date | null
  status: string
  gameData: unknown
}

type Gd = Record<string, unknown> & {
  questions?: Array<{ answerIndex?: unknown; options?: unknown }>
  player1QuestionIndex?: number
  player2QuestionIndex?: number
  player1Answers?: StoredAnswer[]
  player2Answers?: StoredAnswer[]
}

function stateOf(match: ScriptedMatchRow, gd: Gd): ScriptedMatchState {
  return {
    gameMode: match.gameMode,
    questions: Array.isArray(gd.questions) ? gd.questions : [],
    startedAtMs: (match.startedAt ?? new Date()).getTime(),
    timeLimitMs: matchTimeLimitSeconds(gd) * 1000,
    player1Score: match.player1Score,
    player2Score: match.player2Score,
    player1QuestionIndex: gd.player1QuestionIndex ?? 0,
    player2QuestionIndex: gd.player2QuestionIndex ?? 0,
    player1Answers: [...(gd.player1Answers ?? [])],
    player2Answers: [...(gd.player2Answers ?? [])],
  }
}

/** Copy a replayed state back onto the match objects (both are mutated). */
function writeBack(match: ScriptedMatchRow, gd: Gd, s: ScriptedMatchState): void {
  match.player1Score = s.player1Score
  match.player2Score = s.player2Score
  gd.player1QuestionIndex = s.player1QuestionIndex
  gd.player2QuestionIndex = s.player2QuestionIndex
  gd.player1Answers = s.player1Answers
  gd.player2Answers = s.player2Answers
}

function humanSlotOf(plan: ScriptedPlan): Slot {
  return plan.slot === 'player1' ? 'player2' : 'player1'
}

/** Finish a scripted match: ratings through the rating service, then the match row. */
async function finalize(tx: Tx, match: ScriptedMatchRow, gd: Gd, s: ScriptedMatchState, winnerSlot: Slot | null, plan: ScriptedPlan) {
  const winnerId = winnerSlot === 'player1' ? match.player1Id : winnerSlot === 'player2' ? match.player2Id : null
  // An Accuracy Challenge is scored out of every question (src/lib/accuracy-match.ts).
  const acc = (a: StoredAnswer[]) => (a.length === 0 ? null : match.gameMode === 'ACCURACY_CHALLENGE' ? accuracySide(a, s.questions.length).share : a.filter((x) => x.correct).length / a.length)
  const settled = await settleLiveMatch(
    tx,
    match,
    // The same object is spread into the match row below (the Rival's record is added to it).
    gd as { isPracticeMatch?: boolean; paceCourseKey?: unknown },
    winnerId,
    {
      p1Accuracy: acc(s.player1Answers),
      p2Accuracy: acc(s.player2Answers),
      p1Performance: { score: s.player1Score, answered: s.player1Answers.length, accuracy: acc(s.player1Answers) },
      p2Performance: { score: s.player2Score, answered: s.player2Answers.length, accuracy: acc(s.player2Answers) },
    },
  )
  await tx.competitiveMatch.update({
    where: { id: match.id },
    data: {
      status: 'COMPLETED',
      winnerId,
      completedAt: new Date(),
      player1Score: s.player1Score,
      player2Score: s.player2Score,
      gameData: {
        ...gd,
        player1QuestionIndex: s.player1QuestionIndex,
        player2QuestionIndex: s.player2QuestionIndex,
        player1Answers: s.player1Answers,
        player2Answers: s.player2Answers,
        ...ratingStamp(settled),
      } as unknown as Prisma.InputJsonValue,
      player1MMRBefore: settled.player1MMRBefore,
      player2MMRBefore: settled.player2MMRBefore,
      player1MMRAfter: settled.player1MMRAfter,
      player2MMRAfter: settled.player2MMRAfter,
    },
  })
  const human = humanSlotOf(plan)
  const isP1 = human === 'player1'
  return {
    matchComplete: true as const,
    winnerId,
    finalScores: { player1: s.player1Score, player2: s.player2Score },
    mmrChange: isP1 ? settled.player1MMRAfter - settled.player1MMRBefore : settled.player2MMRAfter - settled.player2MMRBefore,
    newMMR: isP1 ? settled.player1MMRAfter : settled.player2MMRAfter,
    ratingNote: unratedReasonText(isP1 ? settled.p1Reason : settled.p2Reason),
  }
}

/**
 * Passage mode against a ghost or Rival: the student hands in every answer at
 * once (match/[id]/submit-passage). The scripted opponent then plays the rest
 * of its recorded answers up to the end of the clock, exactly as it would have
 * had the student waited, and the match is finished here. Runs inside the
 * caller's locked transaction. Returns null when the match is not scripted.
 */
export async function submitPassageScriptedInTx(
  tx: Tx,
  match: ScriptedMatchRow,
  gameData: Gd,
  humanAnswers: StoredAnswer[],
): Promise<{ winnerId: string | null } | null> {
  const plan = scriptedOf(gameData)
  if (!plan) return null
  const s = stateOf(match, gameData)
  const human = humanSlotOf(plan)
  const correct = humanAnswers.filter((a) => a.correct).length
  if (human === 'player1') {
    s.player1Answers = humanAnswers
    s.player1Score = correct
    s.player1QuestionIndex = s.questions.length
  } else {
    s.player2Answers = humanAnswers
    s.player2Score = correct
    s.player2QuestionIndex = s.questions.length
  }
  const res = catchUpScripted(s, plan, s.startedAtMs + s.timeLimitMs)
  gameData[`${human}Submitted`] = true
  const payload = await finalize(tx, match, gameData, s, res.complete ? res.winnerSlot : accuracyWinner(s), plan)
  return { winnerId: payload.winnerId }
}

export type CatchUpOutcome =
  | null
  | { error: string; status: number }
  | { data: Record<string, unknown>; status: 200 }

/**
 * Inside match/[id]/answer's locked transaction, BEFORE the student's answer
 * is scored: apply every scripted answer due by now. Mutates `match` and
 * `gameData` so the route carries on from the caught-up state. Returns null
 * to let the route continue, an error to return, or the finished-match
 * payload when the opponent won before this answer arrived (the late answer
 * is not counted).
 */
export async function catchUpScriptedInTx(
  tx: Tx,
  match: ScriptedMatchRow,
  gameData: Gd,
  ctx: { nowMs: number; sessionUserId: string; submittedPlayerId?: string | null; questionIndex: number; answerIndex: number },
): Promise<CatchUpOutcome> {
  const plan = scriptedOf(gameData)
  if (!plan) return null
  // Only the student answers in a scripted match; the server plays the opponent.
  if (ctx.submittedPlayerId && ctx.submittedPlayerId !== ctx.sessionUserId) {
    return { error: 'The opponent in this match is played by the server.', status: 400 }
  }
  const s = stateOf(match, gameData)
  const res = catchUpScripted(s, plan, ctx.nowMs)
  writeBack(match, gameData, s)
  if (!res.complete) return null
  const human = humanSlotOf(plan)
  const qIdx = human === 'player1' ? s.player1QuestionIndex : s.player2QuestionIndex
  const q = s.questions[ctx.questionIndex] ?? s.questions[qIdx]
  const key = typeof q?.answerIndex === 'number' ? q.answerIndex : null
  const payload = await finalize(tx, match, gameData, s, res.winnerSlot, plan)
  return {
    data: { ...payload, correct: key !== null && ctx.answerIndex === key, correctAnswerIndex: key, lateAnswer: true },
    status: 200,
  }
}

/**
 * Bring a scripted match up to date (the match GET and the Accuracy timer
 * call this). Cheap no-op unless an answer is due or the clock ran out.
 * Returns true when it changed the match (re-read it).
 *
 * `opts` is for the abandoned-match sweep: in a Speed Race (no clock of its
 * own) at least `minAgeMs` old, where the student has not answered for
 * `playOutWhenIdleMs`, the opponent plays the rest of its script now instead
 * of over the next hour. The result is the one the student would have got by
 * staying away, so closing the tab is not a way out of a loss.
 */
export async function advanceScriptedMatch(
  match: ScriptedMatchRow,
  opts: { playOutWhenIdleMs?: number; minAgeMs?: number } = {},
): Promise<boolean> {
  if (match.status !== 'IN_PROGRESS') return false
  const plan = scriptedOf(match.gameData)
  if (!plan) return false
  const gd0 = (match.gameData && typeof match.gameData === 'object' ? match.gameData : {}) as Gd
  /** The time to replay up to: now, or the end of the script for an abandoned Speed Race. */
  const replayUntil = (row: ScriptedMatchRow, gd: Gd, p: ScriptedPlan): number => {
    const now = Date.now()
    if (opts.playOutWhenIdleMs === undefined || row.gameMode === 'ACCURACY_CHALLENGE' || !row.startedAt) return now
    const started = new Date(row.startedAt).getTime()
    const idle = now - (lastStudentAnswerAt(gd, p.slot) ?? started)
    return now - started >= (opts.minAgeMs ?? 0) && idle >= opts.playOutWhenIdleMs ? Infinity : now
  }
  if (!scriptedWorkDue(stateOf(match, gd0), plan, replayUntil(match, gd0, plan))) return false

  let completed = false
  try {
    const changed = await prisma.$transaction(
      async (tx) => {
        await tx.$queryRaw`SELECT id FROM "CompetitiveMatch" WHERE id = ${match.id} FOR UPDATE`
        const row = await tx.competitiveMatch.findUnique({
          where: { id: match.id },
          select: {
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
          },
        })
        if (!row || row.status !== 'IN_PROGRESS') return false
        const p = scriptedOf(row.gameData)
        if (!p) return false
        const gd = (row.gameData && typeof row.gameData === 'object' ? { ...(row.gameData as object) } : {}) as Gd
        const s = stateOf(row, gd)
        const res = catchUpScripted(s, p, replayUntil(row, gd, p))
        if (res.complete) {
          await finalize(tx, row, gd, s, res.winnerSlot, p)
          completed = true
          return true
        }
        if (res.applied === 0) return false
        await tx.competitiveMatch.update({
          where: { id: row.id },
          data: {
            player1Score: s.player1Score,
            player2Score: s.player2Score,
            gameData: {
              ...gd,
              player1QuestionIndex: s.player1QuestionIndex,
              player2QuestionIndex: s.player2QuestionIndex,
              player1Answers: s.player1Answers,
              player2Answers: s.player2Answers,
            } as unknown as Prisma.InputJsonValue,
          },
        })
        return true
      },
      { timeout: 15000 },
    )
    if (completed) {
      const [{ recordCompetitiveAssignment }, { recordMatchRuns }] = await Promise.all([
        import('@/lib/assignment-autocomplete'),
        import('@/lib/ghosts/record-server'),
      ])
      await recordCompetitiveAssignment(match.id)
      await recordMatchRuns(match.id)
    }
    return changed
  } catch (error) {
    console.error(`[ghosts] advanceScriptedMatch ${match.id} failed:`, error)
    return false
  }
}
