/**
 * Passage mode, "answer like the real exam" (owner, 2026-12-18): a student
 * moves freely between the passage's questions, changes answers, and hands
 * them all in ONCE. Nothing is marked right or wrong until the match is over.
 * These are the pure rules; the route is match/[id]/submit-passage.
 */
import { botAnswerIndex, botAnswerPlan, type PaceCourseKey } from '@/lib/bot-pacing'

export interface SubmittedAnswer {
  questionIndex: number
  answerIndex: number
  correct: boolean
  /** Server time the sheet was handed in (ms). */
  at: number
}

type KeyedQuestion = { answerIndex?: unknown; correctAnswer?: unknown; options?: unknown }

const keyOf = (q: KeyedQuestion | undefined): number | null =>
  typeof q?.answerIndex === 'number' ? q.answerIndex : typeof q?.correctAnswer === 'number' ? q.correctAnswer : null

/** Longest answer sheet the route will read (a passage has at most 7 questions). */
export const MAX_SHEET_LENGTH = 12

/**
 * A raw request body's `answers` as one entry per question: an option index,
 * or null for a blank. Anything that is not a valid option index is a blank.
 * Returns null when the body is not an answer sheet at all.
 */
export function parseAnswerSheet(raw: unknown, questions: readonly KeyedQuestion[]): (number | null)[] | null {
  if (!Array.isArray(raw) || raw.length > MAX_SHEET_LENGTH) return null
  return questions.map((q, i) => {
    const v = raw[i]
    const optionCount = Array.isArray(q.options) ? q.options.length : 4
    return typeof v === 'number' && Number.isInteger(v) && v >= 0 && v < optionCount ? v : null
  })
}

/** Score a sheet. Blanks are left out: they count as wrong because the match is scored out of every question. */
export function gradeAnswerSheet(sheet: readonly (number | null)[], questions: readonly KeyedQuestion[], atMs: number): SubmittedAnswer[] {
  const out: SubmittedAnswer[] = []
  sheet.forEach((answerIndex, questionIndex) => {
    if (answerIndex === null) return
    const key = keyOf(questions[questionIndex])
    out.push({ questionIndex, answerIndex, correct: key !== null && answerIndex === key, at: atMs })
  })
  return out
}

/**
 * The practice bot's answers to the questions it has not reached yet, so a
 * student who hands in early is not left waiting for it. Same strength model
 * as its live answers (bot-pacing.ts).
 */
export function botRemainingAnswers(
  questions: readonly (KeyedQuestion & Record<string, unknown>)[],
  already: readonly { questionIndex: number }[],
  course: PaceCourseKey | string | null | undefined,
  aiDifficulty: unknown,
  atMs: number,
  rng: () => number = Math.random,
): SubmittedAnswer[] {
  const done = new Set(already.map((a) => a.questionIndex))
  const out: SubmittedAnswer[] = []
  questions.forEach((q, questionIndex) => {
    if (done.has(questionIndex)) return
    const plan = botAnswerPlan(q as Parameters<typeof botAnswerPlan>[0], course, aiDifficulty, rng)
    out.push({ questionIndex, answerIndex: botAnswerIndex(q as Parameters<typeof botAnswerIndex>[0], plan.correct, rng), correct: plan.correct, at: atMs })
  })
  return out
}

/** A late sheet still counts if it arrives within this long after the clock (network delay on the auto-submit). */
export const SUBMIT_GRACE_MS = 5000
/** The browser hands the sheet in on its own this long before the clock ends. */
export const AUTO_SUBMIT_LEAD_SECONDS = 3
