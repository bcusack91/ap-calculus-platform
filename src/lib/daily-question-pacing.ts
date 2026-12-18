/**
 * Which of a course's topics a class has probably covered by today.
 *
 * The question of the day used to rotate through the whole course all year,
 * so a visitor in October could be shown a question from April's material. A
 * question nobody has been taught yet is a bad first impression (owner, Dec
 * 2026): it should come from work an average class finished three to four
 * weeks ago, so even a slow class has seen it.
 *
 * The model is deliberately simple and conservative. A course's topics are
 * listed in teaching order and assumed to take equal time between a late
 * start (Sept 1; many schools start in August) and the end of new material.
 * Today is pushed back by LAG_DAYS, and the topics up to that point are fair
 * game. After the year's material is done, and through the summer, every
 * topic is. A new school year begins on Aug 15.
 *
 * Pure: pass the date in.
 */

export type PacedCourse =
  /** AP courses: new material ends in late April, before the May exams. */
  | 'ap'
  /** Year-long school courses with no May exam. */
  | 'school'

/** How far behind "today" the question stays, in days (three to four weeks). */
export const LAG_DAYS = 25

/** Never fewer than this many topics, so September still has some variety. */
const MIN_TOPICS = 2

const DAY = 86_400_000

/** [month (0-based), day] on which new material ends, in the spring. */
const YEAR_END: Record<PacedCourse, [number, number]> = {
  ap: [3, 30],
  school: [5, 1],
}

/** How many topics from the start of the list are fair game on `now`. */
export function pacedTopicCount(total: number, course: PacedCourse, now: Date = new Date()): number {
  if (total <= MIN_TOPICS) return total
  const y = now.getUTCFullYear()
  // A new school year begins Aug 15; before that we are still in last year's.
  const startYear = now.getTime() >= Date.UTC(y, 7, 15) ? y : y - 1
  const start = Date.UTC(startYear, 8, 1)
  const [endMonth, endDay] = YEAR_END[course]
  const end = Date.UTC(startYear + 1, endMonth, endDay)
  const fraction = (now.getTime() - LAG_DAYS * DAY - start) / (end - start)
  if (fraction >= 1) return total
  return Math.min(total, Math.max(MIN_TOPICS, Math.floor(fraction * total)))
}

/** The topics a class has probably covered: the first pacedTopicCount of them. */
export function pacedTopics<T>(topics: readonly T[], course: PacedCourse, now: Date = new Date()): T[] {
  return topics.slice(0, pacedTopicCount(topics.length, course, now))
}
