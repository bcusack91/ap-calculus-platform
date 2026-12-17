/**
 * What a unit test offers next: which versions are new to this student, and
 * the short "Fix what you missed" review after a test. Pure, so the page runs
 * it in the browser over the pool it already has.
 */
import { diagnosticItemKey } from '@/lib/ap-topic-canonical'
import { shuffleOptions } from '@/lib/shuffle-options'
import {
  asLayout,
  CURRENT_LAYOUT,
  generateUnitTest,
  getUnit,
  reviewTopic,
  splitUnitPool,
  unitPool,
  type CourseUnitTestConfig,
  type UnitPoolQuestion,
  type UnitTestData,
  type UnitTestQuestion,
} from '@/lib/unit-tests/engine'

/** One recap as authored (src/data/unit-tests/recaps). */
export interface TopicRecap {
  title: string
  /** Lesson topic slugs, best first. */
  lessons: string[]
  points: string[]
  example: { problem: string; solution: string }
  watchOut: string
}

export interface ReviewLesson { title: string; href: string; cards: number; cardsHref: string }

/** A version the student has finished. */
export interface TakenVersion {
  unitId: string
  variant: number
  layout: number
  /** stemKey of each question served; missing or empty on older attempts. */
  stems?: string[]
  percentage: number
  completedAt: string
}

export const stemKey = diagnosticItemKey

/** Every question (by stem key) the student has met: versions taken, plus review practice. */
export function seenQuestions(config: CourseUnitTestConfig, taken: readonly TakenVersion[], practiced: Iterable<string> = []): Set<string> {
  const seen = new Set(practiced)
  const done = new Set<string>()
  for (const t of taken) {
    if (t.stems?.length) {
      t.stems.forEach((s) => seen.add(s))
      continue
    }
    if (config.layout1Varied && asLayout(t.layout) === 1) continue
    const id = `${t.unitId}|${t.variant}|${asLayout(t.layout)}`
    if (done.has(id) || !getUnit(config, t.unitId) || !unitPool(config, t.unitId, asLayout(t.layout)).length) continue
    done.add(id)
    for (const q of generateUnitTest(config, t.unitId, t.variant, asLayout(t.layout)).questions) seen.add(stemKey(q.question))
  }
  return seen
}

export interface VersionStatus {
  variant: number
  total: number
  /** How many of its questions the student has already met. */
  repeats: number
  /** Their latest score on this same version, if they have taken it. */
  lastScore: number | null
  lastTakenAt: string | null
}

export function versionStatuses(config: CourseUnitTestConfig, unitId: string, taken: readonly TakenVersion[], seen: ReadonlySet<string>): VersionStatus[] {
  return splitUnitPool(config, unitId).versions.filter((qs) => qs.length > 0).map((qs, i) => {
    const stems = qs.map((q) => stemKey(q.question))
    // By its questions, not its number: an edited pool can deal a version differently.
    const same = taken
      .filter((t) => t.unitId === unitId && (t.stems?.length
        ? stems.every((s) => t.stems!.includes(s))
        : t.variant === i + 1 && asLayout(t.layout) === CURRENT_LAYOUT))
      .sort((a, b) => b.completedAt.localeCompare(a.completedAt))[0]
    return {
      variant: i + 1,
      total: qs.length,
      repeats: stems.filter((s) => seen.has(s)).length,
      lastScore: same?.percentage ?? null,
      lastTakenAt: same?.completedAt ?? null,
    }
  })
}

/** The version to offer: the one with the most new questions, then the one taken longest ago. */
export function nextVersion(statuses: readonly VersionStatus[]): VersionStatus | null {
  return [...statuses].sort(
    (a, b) => a.repeats - b.repeats || (a.lastTakenAt ?? '').localeCompare(b.lastTakenAt ?? '') || a.variant - b.variant,
  )[0] ?? null
}

export interface MissedQuestion { question: UnitTestQuestion; chosenIndex: number | null }
export interface PracticeQuestion extends UnitTestQuestion {
  /** False when the student has met it before (nothing new was left). */
  isNew: boolean
}
export interface ReviewTopicPlan { topic: string; missed: MissedQuestion[]; practice: PracticeQuestion[] }

/** Topics in one sitting, so a review stays near five minutes. The rest come after it. */
export const TOPICS_PER_REVIEW = 3
const practiceCount = (topics: number) => (topics <= 1 ? 4 : topics === 2 ? 3 : 2)

/** The topics missed on a test, most misses first. Skipped questions count as missed. */
export function missedByTopic(config: CourseUnitTestConfig, test: UnitTestData, answers: readonly (number | null | undefined)[]): { topic: string; missed: MissedQuestion[] }[] {
  const groups = new Map<string, MissedQuestion[]>()
  test.questions.forEach((question, i) => {
    if (answers[i] === question.correctAnswer) return
    const topic = reviewTopic(config, question.topicSlug)
    groups.set(topic, [...(groups.get(topic) ?? []), { question, chosenIndex: answers[i] ?? null }])
  })
  return [...groups].map(([topic, missed]) => ({ topic, missed })).sort((a, b) => b.missed.length - a.missed.length)
}

/**
 * Practice for one topic: questions no version uses, then (only when those run
 * short) ones from versions still to come, last version first, then old ones.
 */
export function pickPractice(config: CourseUnitTestConfig, unitId: string, topic: string, count: number, seen: ReadonlySet<string>): PracticeQuestion[] {
  const ofTopic = (qs: UnitPoolQuestion[]) => qs.filter((q) => reviewTopic(config, q.topicSlug) === topic)
  const units = [unitId, ...config.units.map((u) => u.id).filter((id) => id !== unitId)]
  const splits = units.map((id) => splitUnitPool(config, id))
  const held = splits.flatMap((s) => ofTopic(s.reserve))
  const later = splits.flatMap((s) => [...s.versions].reverse().flatMap(ofTopic))
  const all = [...new Map([...held, ...later].map((q) => [stemKey(q.question), q])).entries()]
  const ordered = [...all.filter(([k]) => !seen.has(k)), ...all.filter(([k]) => seen.has(k))]
  return ordered.slice(0, count).map(([k, q]) => {
    const s = shuffleOptions(q.options, q.correctAnswer, `review-${config.courseSlug}-${k}`)
    return {
      question: q.question,
      options: s.options,
      correctAnswer: s.correctIndex,
      explanation: q.explanation,
      topicSlug: q.topicSlug,
      ...(q.figure ? { figure: q.figure, figureAlt: q.figureAlt ?? '' } : {}),
      isNew: !seen.has(k),
    }
  })
}

/** One sitting of the review. `skip` = topics already covered since the test. */
export function planReview(
  config: CourseUnitTestConfig,
  test: UnitTestData,
  answers: readonly (number | null | undefined)[],
  seen: ReadonlySet<string>,
  skip: ReadonlySet<string> = new Set(),
): { topics: ReviewTopicPlan[]; remaining: number; minutes: number } {
  const left = missedByTopic(config, test, answers).filter((t) => !skip.has(t.topic))
  const now = left.slice(0, TOPICS_PER_REVIEW)
  // Questions missed on this test are never their own practice.
  const missedKeys = new Set(now.flatMap((t) => t.missed.map((m) => stemKey(m.question.question))))
  const topics = now.map((t) => ({
    ...t,
    practice: pickPractice(config, test.unitId, t.topic, practiceCount(now.length) + missedKeys.size, seen)
      .filter((q) => !missedKeys.has(stemKey(q.question)))
      .slice(0, practiceCount(now.length)),
  }))
  const missed = now.reduce((n, t) => n + t.missed.length, 0)
  const practice = topics.reduce((n, t) => n + t.practice.length, 0)
  // About 40 s to read a recap, 15 s per missed question, 35 s per new one.
  const minutes = Math.max(2, Math.round((topics.length * 40 + missed * 15 + practice * 35) / 60))
  return { topics, remaining: left.length - now.length, minutes }
}

/** A fallback topic name when a recap has not loaded. */
export const topicLabel = (config: CourseUnitTestConfig, topic: string): string =>
  config.slugLabels?.[topic] ?? topic.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
