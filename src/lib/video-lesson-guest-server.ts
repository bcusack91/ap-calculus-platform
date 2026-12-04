import {
  gradeNumericQuestion,
  isNumericQuestion,
  lessonParts,
  parseQuestions,
  shuffledQuestion,
  visibleSteps,
  type CheckpointQuestion,
  type StoredStep,
} from '@/lib/video-lesson-core'

/**
 * Server side of the free guest module (src/lib/video-lesson-guest.ts): which
 * clips a guest may be graded on, and grading without an account.
 */

/** The clips of the lesson's FIRST module, as a guest sees it (low-yield hidden). */
export function guestFreeClipIds(steps: readonly StoredStep[]): Set<string> {
  const visible = visibleSteps(steps, false)
  const first = lessonParts(visible.map((s) => s.meta.video))[0]
  return new Set(first ? visible.slice(first.start, first.end).map((s) => s.clipId) : [])
}

export type RawAnswer = { chosenIndex?: number; values?: string[] }

/** Grade what was chosen or typed; null when the answer does not fit the question. */
export function gradeCheckpoint(q: CheckpointQuestion, raw: RawAnswer): { correct: boolean; parts?: boolean[] } | null {
  if (isNumericQuestion(q)) {
    if (!Array.isArray(raw.values)) return null
    return gradeNumericQuestion(q, raw.values)
  }
  if (typeof raw.chosenIndex !== 'number') return null
  return { correct: raw.chosenIndex === shuffledQuestion(q).correctIndex }
}

/** A stored step's question by index, or undefined. */
export function questionAt(step: { questions: unknown } | undefined, index: number): CheckpointQuestion | undefined {
  return step ? parseQuestions(step.questions)[index] : undefined
}
