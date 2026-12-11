/**
 * End-of-part practice passages: which passage a student gets, and the copy
 * of it that is safe to send to the browser before it is answered.
 *
 * A part's passage is the last step of the part: it opens once the exit quiz
 * has been passed. Slot 1 is the passage for the first time through. Slot 2
 * is held back for a repeat: it opens only after the student has finished
 * slot 1 and then passed the exit quiz AGAIN (sent back by a later
 * diagnostic, a teacher's review assignment, or their own choice).
 *
 * Pure. The database reads are in part-passage-server.ts.
 */
import { PART_PASSAGES, type PartPassage, type PartPassageBlock } from '@/data/mcat/part-passages'

/** Video lesson key → the topic whose exit quiz the passage follows. */
export const PART_PASSAGE_TOPICS: Record<string, string> = {
  'mcat-circ1': 'mcat-physics-electricity-dc-circuits-mcat',
  'mcat-circ2': 'mcat-physics-electricity-kirchhoff-power-mcat',
  'mcat-circ3': 'mcat-physics-electricity-emf-capacitors-mcat',
  'mcat-circ4': 'mcat-physics-electricity-rc-circuits-mcat',
  'mcat-es1': 'mcat-physics-electricity-electrostatics-mcat',
  'mcat-es2': 'mcat-physics-electricity-electric-fields-mcat',
  'mcat-es3': 'mcat-physics-electricity-electric-potential-mcat',
  'mcat-fl1': 'mcat-physics-mechanics-fluids-mcat',
  'mcat-fl2': 'mcat-physics-mechanics-buoyancy-mcat',
  'mcat-fl3': 'mcat-physics-mechanics-fluid-dynamics-mcat',
  'mcat-fl4': 'mcat-physics-mechanics-viscosity-mcat',
  // Magnetism Parts 1-3 (mcat-mg1..3): passages are written; add the topics
  // here when the video lessons go on the site.
}

/** A topic's passages in slot order (empty when the topic has none). */
export function passagesForTopic(topicSlug: string, all: readonly PartPassage[] = PART_PASSAGES): PartPassage[] {
  return all.filter((p) => PART_PASSAGE_TOPICS[p.lessonKey] === topicSlug).sort((a, b) => a.slot - b.slot)
}

export function hasPartPassage(topicSlug: string): boolean {
  return passagesForTopic(topicSlug).length > 0
}

export const partPassageHref = (topicSlug: string) => `/topics/${topicSlug}/passage`

/** The answer-log attempt id of one sitting of a passage. */
export const partPassageAttemptId = (passageId: string, at: Date) => `${passageId}@${at.getTime()}`
export const passageIdOfAttempt = (attemptId: string) => attemptId.split('@')[0]

/** One closing item of a part: a passage (MCAT) or a free-response question (AP). */
export type PartItemChoice<T> =
  /** Nothing for this topic. */
  | { state: 'none' }
  /** The exit quiz has not been passed yet. */
  | { state: 'locked'; passage: T }
  /** This one is waiting to be done. */
  | { state: 'ready'; passage: T; repeat: boolean }
  /** Nothing new: the last one finished, to review. */
  | { state: 'done'; passage: T; attemptId: string }

export type PartPassageChoice = PartItemChoice<PartPassage>

/**
 * Which of a part's items (in slot order) the student gets now. Shared by the
 * MCAT passages and the AP free-response questions.
 *
 * @param passes     when the student passed this topic's exit quiz (any order)
 * @param attempts   their finished sittings for this topic
 */
export function choosePartPassage<T extends { id: string }>(
  passages: readonly T[],
  passes: readonly Date[],
  attempts: readonly { passageId: string; attemptId: string; at: Date }[],
): PartItemChoice<T> {
  if (!passages.length) return { state: 'none' }
  const first = passages[0]
  if (!passes.length) return { state: 'locked', passage: first }
  const sorted = [...attempts].sort((a, b) => a.at.getTime() - b.at.getTime())
  let last: { passage: T; attemptId: string; at: Date } | null = null
  for (let i = 0; i < passages.length; i++) {
    const done = sorted.find((a) => a.passageId === passages[i].id)
    if (done) {
      last = { passage: passages[i], attemptId: done.attemptId, at: done.at }
      continue
    }
    if (i === 0) return { state: 'ready', passage: passages[i], repeat: false }
    // A later slot opens only on a repeat: an exit-quiz pass after the previous one was finished.
    const prev = last
    if (prev && passes.some((p) => p.getTime() > prev.at.getTime())) return { state: 'ready', passage: passages[i], repeat: true }
    break
  }
  return last ? { state: 'done', passage: last.passage, attemptId: last.attemptId } : { state: 'ready', passage: first, repeat: false }
}

export interface PublicPartPassageQuestion {
  question: string
  options: string[]
}

export interface PublicPartPassage {
  id: string
  title: string
  blocks: PartPassageBlock[]
  questions: PublicPartPassageQuestion[]
}

/** The passage without its answer key or explanations. */
export function publicPartPassage(p: PartPassage): PublicPartPassage {
  return { id: p.id, title: p.title, blocks: p.blocks, questions: p.questions.map((q) => ({ question: q.question, options: [...q.options] })) }
}

export interface PartPassageReviewQuestion extends PublicPartPassageQuestion {
  correctIndex: number
  chosenIndex: number | null
  explanation: string
  optionExplanations: string[]
}

export interface PartPassageReview {
  score: number
  total: number
  questions: PartPassageReviewQuestion[]
}

export function gradePartPassage(p: PartPassage, answers: readonly (number | null)[]): PartPassageReview {
  const questions = p.questions.map((q, i) => {
    const a = answers[i]
    const chosenIndex = typeof a === 'number' && a >= 0 && a < q.options.length ? a : null
    return { question: q.question, options: [...q.options], correctIndex: q.correctAnswer, chosenIndex, explanation: q.explanation, optionExplanations: [...q.optionExplanations] }
  })
  return { score: questions.filter((q) => q.chosenIndex === q.correctIndex).length, total: questions.length, questions }
}
