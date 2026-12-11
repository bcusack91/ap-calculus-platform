/**
 * End-of-lesson free-response questions (AP Physics 2 video lessons): the AP
 * twin of the MCAT end-of-part passages. Which question a student gets follows
 * the same rule (choosePartPassage in part-passage.ts): slot 1 once the exit
 * quiz is passed, slot 2 only after slot 1 is scored and the exit quiz is
 * passed again.
 *
 * The student works on paper, then scores the work against the scoring
 * guidelines, one point per line.
 *
 * Pure. The database reads are in part-frq-server.ts.
 */
import { PART_FRQS, type PartFrq } from '@/data/ap-physics-2-frq/part-frqs'

/** Video lesson key → the topic whose exit quiz the question follows. */
export const PART_FRQ_TOPICS: Record<string, string> = {
  'ap2-es1': 'electric-charge-coulombs-law',
  'ap2-es2': 'electric-fields-potential',
  'ap2-circ1': 'current-resistance-ohms-law',
  'ap2-circ2': 'series-parallel-circuits',
  'ap2-circ3': 'kirchhoffs-laws',
}

/** The Course.slug free-response practice is filed under for these lessons. */
export const PART_FRQ_COURSE = 'ap-physics-2'

export function frqsForTopic(topicSlug: string, all: readonly PartFrq[] = PART_FRQS): PartFrq[] {
  return all.filter((q) => PART_FRQ_TOPICS[q.lessonKey] === topicSlug).sort((a, b) => a.slot - b.slot)
}

export function hasPartFrq(topicSlug: string): boolean {
  return frqsForTopic(topicSlug).length > 0
}

export const partFrqHref = (topicSlug: string) => `/topics/${topicSlug}/free-response`

/** The rubric lines of a question in order, as (part index, line index) pairs: one logged row each. */
export function frqLines(q: PartFrq): { part: number; line: number }[] {
  return q.parts.flatMap((p, pi) => p.rubric.map((_, li) => ({ part: pi, line: li })))
}

/** Per-part ticks from a flat list of earned flags in frqLines order. */
export function ticksByPart(q: PartFrq, flat: readonly (boolean | null | undefined)[]): boolean[][] {
  let i = 0
  return q.parts.map((p) => p.rubric.map(() => !!flat[i++]))
}
