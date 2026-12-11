/**
 * End-of-lesson free-response questions (AP Physics 2 video lessons).
 *
 * The AP twin of the MCAT end-of-part passages (src/data/mcat/part-passages):
 * after the exit quiz of a video lesson the student gets ONE exam-style
 * free-response question on that lesson's content. Slot 1 the first time
 * through, slot 2 when they clear the lesson again
 * (src/lib/part-passage.ts decides which).
 *
 * Built to the current exam: four question types, every scoring-guideline
 * line worth one point. The student works on paper, as on the exam, then
 * scores the work against the guidelines.
 */
import type { PartPassageBlock, PartPassageFigure } from '@/data/mcat/part-passages/types'
import type { Physics2FRQType } from '../questions'

export interface PartFrqRubricPoint {
  /** What earns this one point, in scoring-guideline wording ("For …"). */
  description: string
}

export interface PartFrqPart {
  /** "(a)", "(b)(i)", … */
  label: string
  prompt: string
  /** A figure that belongs to this part (blank axes to sketch on, a second diagram). */
  figure?: PartPassageFigure
  /** One point each; a part's points = rubric.length. */
  rubric: PartFrqRubricPoint[]
  /** A full-credit response, written the way a strong student would write it. */
  sampleAnswer: string
  /** A figure that belongs to the sample answer (the completed sketch or graph). */
  sampleFigure?: PartPassageFigure
}

export interface PartFrq {
  /** Stable id, e.g. "pf-ap2-circ1-a". Never reuse or rename: scores are logged against it. */
  id: string
  /** Video lesson key the question closes: ap2-circ1..3, ap2-es1..2. */
  lessonKey: string
  /** 1 = first time through the lesson, 2 = on a repeat. */
  slot: 1 | 2
  type: Physics2FRQType
  title: string
  /** The scenario: prose and figures in reading order, before the lettered parts. */
  blocks: PartPassageBlock[]
  parts: PartFrqPart[]
  /** Suggested minutes, as on the exam for this type. */
  minutes: number
}

export const partFrqPoints = (q: PartFrq) => q.parts.reduce((n, p) => n + p.rubric.length, 0)
