/**
 * Scripted opponents (plan E10): a ghost (a real student's recorded run) or
 * the AI Rival. PURE and client-safe types; the server replays the script.
 *
 * A scripted opponent never runs in the browser. Its whole match is decided
 * at creation and stored in gameData.scripted (stripped from every response):
 * one entry per answer, in order, with whether it is right and how long after
 * its previous answer it lands. The server applies every scripted answer that
 * is due on ITS clock (match start + the running sum of `ms`) whenever the
 * match is read or the student answers (src/lib/ghosts/advance-server.ts), so
 * a tampered client can neither speed the opponent up nor hold it back, and
 * the answer keys never leave the server (unlike practice-bot matches).
 *
 * The scoring rules mirror match/[id]/answer exactly (Speed Race: +1 right,
 * −1 wrong (floor 0), first to 10; Accuracy Challenge: +1 right, highest
 * accuracy then most answered, on the match clock). CHAOS and team modes
 * never get scripted opponents.
 */
import { accuracyMatchWinner, accuracySide } from '@/lib/accuracy-match'
import { passageIdOf } from '@/lib/mcat-passage-slug'


/** The student page shows right/wrong feedback this long before the next question. */
export const SCRIPTED_FEEDBACK_MS = 1600
/** A single scripted gap is never longer than this (a ghost who wandered off mid-run). */
export const MAX_SCRIPTED_GAP_MS = 5 * 60 * 1000
export const MIN_SCRIPTED_GAP_MS = 1500
export const SPEED_RACE_TARGET = 10

export type ScriptedKind = 'ghost' | 'rival'
export type Slot = 'player1' | 'player2'

export interface ScriptedAnswer {
  /** Correct? */
  c: boolean
  /** Milliseconds after the scripted side's previous answer (or match start). */
  ms: number
}

export interface ScriptedPlan {
  kind: ScriptedKind
  slot: Slot
  answers: ScriptedAnswer[]
}

/**
 * What the CLIENT may know about a scripted opponent (gameData.opponent).
 * Never contains the script.
 */
export interface OpponentInfo {
  kind: ScriptedKind
  /** Visible identity line, e.g. "Maya's run · Tuesday" or "AI Rival · Volt". */
  label: string
  /** Rated against the run's rating (ghost) or never rated (Rival). */
  rated: boolean
  ladder: string
  ladderLabel: string
  /** Ghost: the runner's ladder rating when the run was played. */
  ghostRating?: number
  ghostRunId?: string
  /** Ghost: when the run was recorded (ISO). */
  recordedAt?: string
  /** Rival: one-line personality. */
  personality?: string
  /** Rival: head-to-head, filled in when the match ends. */
  record?: { weekWins: number; weekLosses: number; wins: number; losses: number }
  /** How the student got here: the empty-queue fallback, or picked on purpose. */
  via?: 'queue-fallback' | 'direct'
}

function isSlot(v: unknown): v is Slot {
  return v === 'player1' || v === 'player2'
}

/** The script stored on a match, or null for every other match. */
export function scriptedOf(gameData: unknown): ScriptedPlan | null {
  if (!gameData || typeof gameData !== 'object') return null
  const s = (gameData as { scripted?: unknown }).scripted
  if (!s || typeof s !== 'object') return null
  const plan = s as Partial<ScriptedPlan>
  if ((plan.kind !== 'ghost' && plan.kind !== 'rival') || !isSlot(plan.slot) || !Array.isArray(plan.answers)) return null
  const answers = plan.answers.filter(
    (a): a is ScriptedAnswer => !!a && typeof a === 'object' && typeof a.c === 'boolean' && typeof a.ms === 'number' && Number.isFinite(a.ms),
  )
  return { kind: plan.kind, slot: plan.slot, answers }
}

/** The client-safe opponent info on a match, or null. */
export function opponentInfoOf(gameData: unknown): OpponentInfo | null {
  if (!gameData || typeof gameData !== 'object') return null
  const o = (gameData as { opponent?: unknown }).opponent
  if (!o || typeof o !== 'object') return null
  const info = o as Partial<OpponentInfo>
  if ((info.kind !== 'ghost' && info.kind !== 'rival') || typeof info.label !== 'string') return null
  return info as OpponentInfo
}

/**
 * Server time (ms) of the student's last answer in a scripted match, or null
 * when they have not answered (or the row has no stamps). `slot` is the
 * OPPONENT's slot.
 */
export function lastStudentAnswerAt(gameData: unknown, slot: Slot): number | null {
  const gd = (gameData && typeof gameData === 'object' ? gameData : {}) as { player1Answers?: unknown; player2Answers?: unknown }
  const mine = slot === 'player1' ? gd.player2Answers : gd.player1Answers
  if (!Array.isArray(mine)) return null
  let last: number | null = null
  for (const a of mine as Array<{ at?: unknown }>) {
    if (typeof a?.at === 'number' && (last === null || a.at > last)) last = a.at
  }
  return last
}

/** Clamp one scripted gap to a human range. */
export function clampGap(ms: number): number {
  if (!Number.isFinite(ms)) return MIN_SCRIPTED_GAP_MS
  return Math.round(Math.min(MAX_SCRIPTED_GAP_MS, Math.max(MIN_SCRIPTED_GAP_MS, ms)))
}

/** Due time (ms after match start) of each scripted answer. */
export function cumulativeDue(answers: ScriptedAnswer[]): number[] {
  const out: number[] = []
  let t = 0
  for (const a of answers) {
    t += clampGap(a.ms)
    out.push(t)
  }
  return out
}

export interface StoredAnswer {
  questionIndex: number
  answerIndex: number
  correct: boolean
  /** Server time the answer was recorded (ms since epoch). */
  at?: number
}

/** The slice of a live match the replay reads and writes (mutated in place). */
export interface ScriptedMatchState {
  gameMode: string
  questions: Array<{ answerIndex?: unknown; options?: unknown }>
  startedAtMs: number
  /** Accuracy Challenge clock in ms (ignored for Speed Race). */
  timeLimitMs: number
  player1Score: number
  player2Score: number
  player1QuestionIndex: number
  player2QuestionIndex: number
  player1Answers: StoredAnswer[]
  player2Answers: StoredAnswer[]
}

export interface CatchUpResult {
  /** Scripted answers applied by this call. */
  applied: number
  /** The match is over (someone reached 10, both finished, or the clock ran out). */
  complete: boolean
  /** Winner when complete; null = tie (or not complete). */
  winnerSlot: Slot | null
}

/** A wrong option for a scripted wrong answer (never the key). */
export function wrongAnswerIndex(q: { answerIndex?: unknown; options?: unknown } | undefined, salt: number): number {
  const key = typeof q?.answerIndex === 'number' ? q.answerIndex : 0
  const total = Array.isArray(q?.options) && q!.options.length > 0 ? (q!.options as unknown[]).length : 16
  if (total <= 1) return key
  const step = 1 + (Math.abs(salt) % (total - 1))
  return (key + step) % total
}

function answersOf(state: ScriptedMatchState, slot: Slot): StoredAnswer[] {
  return slot === 'player1' ? state.player1Answers : state.player2Answers
}

/** Accuracy Challenge winner, by the one rule in src/lib/accuracy-match.ts. */
export function accuracyWinner(state: ScriptedMatchState): Slot | null {
  const total = state.questions.length
  return accuracyMatchWinner(accuracySide(state.player1Answers, total), accuracySide(state.player2Answers, total), {
    accuracyOnly: passageIdOf(state.questions as { passageId?: unknown }[]) !== null,
  })
}

/** Ms since match start when the next scripted answer is due (null = none left). */
export function nextScriptedDue(state: ScriptedMatchState, plan: ScriptedPlan): number | null {
  const applied = answersOf(state, plan.slot).length
  if (state.gameMode === 'ACCURACY_CHALLENGE' && applied >= state.questions.length) return null
  if (applied >= plan.answers.length) return null
  return cumulativeDue(plan.answers)[applied]
}

/** True when a read at `nowMs` would change the match (an answer is due, or the clock ran out). */
export function scriptedWorkDue(state: ScriptedMatchState, plan: ScriptedPlan, nowMs: number): boolean {
  const elapsed = nowMs - state.startedAtMs
  if (state.gameMode === 'ACCURACY_CHALLENGE' && elapsed >= state.timeLimitMs) return true
  const due = nextScriptedDue(state, plan)
  return due !== null && due <= elapsed
}

/**
 * Apply every scripted answer due by `nowMs` (mutates `state`), stopping the
 * moment the match ends. For the Accuracy Challenge an answer due after the
 * clock is dropped (as the answer route drops late answers), and a read after
 * the clock completes the match.
 */
export function catchUpScripted(state: ScriptedMatchState, plan: ScriptedPlan, nowMs: number): CatchUpResult {
  const due = cumulativeDue(plan.answers)
  const accuracy = state.gameMode === 'ACCURACY_CHALLENGE'
  const total = state.questions.length
  const elapsed = nowMs - state.startedAtMs
  const mine = answersOf(state, plan.slot)
  let applied = 0

  while (mine.length < plan.answers.length) {
    const i = mine.length
    if (due[i] > elapsed) break
    if (accuracy && (i >= total || due[i] >= state.timeLimitMs)) break
    const step = plan.answers[i]
    const qIndex = plan.slot === 'player1' ? state.player1QuestionIndex : state.player2QuestionIndex
    const q = state.questions[qIndex]
    const key = typeof q?.answerIndex === 'number' ? q.answerIndex : 0
    mine.push({
      questionIndex: qIndex,
      answerIndex: step.c ? key : wrongAnswerIndex(q, i),
      correct: step.c,
      at: state.startedAtMs + due[i],
    })
    applied++

    if (accuracy) {
      if (step.c) {
        if (plan.slot === 'player1') state.player1Score += 1
        else state.player2Score += 1
      }
      if (plan.slot === 'player1') state.player1QuestionIndex += 1
      else state.player2QuestionIndex += 1
      const bothDone = state.player1Answers.length >= total && state.player2Answers.length >= total
      if (bothDone) return { applied, complete: true, winnerSlot: accuracyWinner(state) }
    } else {
      const delta = step.c ? 1 : -1
      if (plan.slot === 'player1') state.player1Score = Math.max(0, state.player1Score + delta)
      else state.player2Score = Math.max(0, state.player2Score + delta)
      const len = Math.max(1, total)
      if (plan.slot === 'player1') state.player1QuestionIndex = (state.player1QuestionIndex + 1) % len
      else state.player2QuestionIndex = (state.player2QuestionIndex + 1) % len
      if (state.player1Score >= SPEED_RACE_TARGET || state.player2Score >= SPEED_RACE_TARGET) {
        return { applied, complete: true, winnerSlot: state.player1Score >= SPEED_RACE_TARGET ? 'player1' : 'player2' }
      }
    }
  }

  if (accuracy && elapsed >= state.timeLimitMs) {
    return { applied, complete: true, winnerSlot: accuracyWinner(state) }
  }
  return { applied, complete: false, winnerSlot: null }
}
