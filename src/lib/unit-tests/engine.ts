/**
 * Generic AP unit-test engine.
 *
 * Drives the per-course unit-test pages from a course's question pool. Each
 * unit gets `variantCount` fixed versions.
 *
 * How a unit's pool is split into versions is the LAYOUT, and it is stored on
 * every attempt so old ones can still be rebuilt:
 *   1 (until Dec 2026)  each version drew its own sample, so versions shared
 *                       about 5 of 12 questions;
 *   2                   no question is in two versions, and every topic keeps
 *                       some questions out of all of them for the "Fix what you
 *                       missed" review (reserveFor).
 * Never change how layout 1 draws.
 */
import { shuffleOptions } from '@/lib/shuffle-options'
import { canonicalApTopicSlug } from '@/lib/ap-topic-canonical'

export type UnitTestLayout = 1 | 2
export const CURRENT_LAYOUT: UnitTestLayout = 2
/** Questions each topic keeps out of the versions, for the review after a test. */
export const RESERVE_PER_TOPIC = 3

/** The layout stored on an attempt (or sent by a page): anything but 2 is the old one. */
export const asLayout = (v: unknown): UnitTestLayout => (Number(v) === 2 ? 2 : 1)

export interface UnitPoolQuestion {
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
  domain: string
  topicSlug: string
  /** Optional picture above the question (one isSafeSvg inline SVG) and its text alternative. */
  figure?: string
  figureAlt?: string
  /** Set on questions added with layout 2 (src/data/unit-tests/extra), which layout 1 must not draw. */
  addedIn?: 2
  /** 0 easy to 2 hard, where a pool is rated: versions then get the same mix. */
  level?: 0 | 1 | 2
}

export interface UnitDef {
  id: string                 // matches the course's `domain` id
  unitNumber: number
  name: string               // College-Board style unit title
  shortName: string
  description: string
  topicSlugs: string[]       // canonical topics covered (used for review links)
  exam_weight: string        // approximate weight on the AP exam
  color: string              // tailwind gradient suffix
  icon: string               // emoji
}

export interface CourseUnitTestConfig {
  courseSlug: string         // e.g. 'ap-chemistry' (course landing page)
  courseHubHref: string      // e.g. '/ap-chemistry'
  courseTitle: string        // e.g. 'AP Chemistry'
  /**
   * What this page calls its tests when "unit test" means something else in
   * the course. MCAT: "subject test" (its "unit test" is the 25-question test
   * that ends a study plan), and its units are subjects, not AP units.
   */
  naming?: { plural: string; singular: string; unit: string; exam: string }
  unitTestRoute: string      // e.g. '/ap-chem-unit-tests'
  units: UnitDef[]
  pool: UnitPoolQuestion[]
  slugLabels?: Record<string, string>
  questionsPerVariantCap?: number  // default 12
  variantCount?: number            // default 4
  timeLimitMinutesPerQuestion?: number // default 1.5 (90 s)
  /** Layout 1 drew from a pool reshuffled on every build, so those attempts can't say what was seen. */
  layout1Varied?: boolean
}

export interface UnitTestQuestion {
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
  topicSlug: string
  figure?: string
  figureAlt?: string
}

export interface UnitTestData {
  unitId: string
  unitName: string
  unitNumber: number
  variant: number
  questions: UnitTestQuestion[]
  totalQuestions: number
  timeLimitMinutes: number
}

export interface UnitTestResults {
  unitId: string
  unitName: string
  unitNumber: number
  variant: number
  totalCorrect: number
  totalQuestions: number
  percentage: number
  level: 'strong' | 'moderate' | 'weak'
}

const DEFAULT_VARIANT_COUNT = 4
const DEFAULT_CAP = 12
const DEFAULT_TIME_PER_Q = 1.5

/* ------------------------------------------------------------------ */
/*  Seeded shuffle (LCG)                                               */
/* ------------------------------------------------------------------ */

function seededShuffle<T>(arr: T[], seed: number): T[] {
  const result = [...arr]
  let s = seed | 0
  const next = () => {
    s = (Math.imul(s, 1664525) + 1013904223) | 0
    return ((s >>> 0) / 0x100000000)
  }
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

function unitSeed(unitId: string, variant: number): number {
  let h = 2166136261
  for (let i = 0; i < unitId.length; i++) {
    h ^= unitId.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return (h ^ (variant * 2654435761)) | 0
}

/* ------------------------------------------------------------------ */
/*  Public API                                                         */
/* ------------------------------------------------------------------ */

export function getUnit(config: CourseUnitTestConfig, unitId: string): UnitDef | undefined {
  return config.units.find(u => u.id === unitId)
}

/**
 * The questions a unit draws: the pool items whose `domain` is the unit's id,
 * with repeated stems dropped (a pool can carry one stem under two topics).
 */
export function unitPool(config: CourseUnitTestConfig, unitId: string, layout: UnitTestLayout = CURRENT_LAYOUT): UnitPoolQuestion[] {
  const seen = new Set<string>()
  return config.pool.filter(q => {
    if (q.domain !== unitId || seen.has(q.question) || (layout === 1 && q.addedIn)) return false
    seen.add(q.question)
    return true
  })
}

/**
 * How a course maps its exit pool onto its CED units. The engine selects a
 * unit's questions by `domain === unit.id`, so a course whose pool domains do
 * not line up one-to-one with its CED units re-tags each item with its unit's
 * id. Rules apply most specific first: `stems`, then `topics`, then `domains`.
 * An item no rule matches keeps its domain (the AP unit-test guard test fails
 * if that domain is not a unit id). A stem mapped to null drops the item: use
 * it only for items that test no CED content (e.g. questions about exam rules).
 */
export interface UnitAssignment {
  /** Pool domain -> unit id. */
  domains?: Record<string, string>
  /** Pool topicSlug -> unit id, for a domain whose topics span CED units. */
  topics?: Record<string, string>
  /** Question-stem prefix -> unit id (or null to leave the item out), for a topic whose items span CED units. */
  stems?: Record<string, string | null>
}

/**
 * True when a stem rule maps the question to null: an item that tests no CED
 * content (exam rules, timing, calculator notation). Diagnostics that sample
 * the same exit pool use this to leave those items out too.
 */
export function isDroppedByAssignment(question: string, rules: UnitAssignment): boolean {
  for (const [prefix, unit] of Object.entries(rules.stems ?? {})) {
    if (unit === null && question.startsWith(prefix)) return true
  }
  return false
}

export function assignUnits<T extends Pick<UnitPoolQuestion, 'domain' | 'topicSlug' | 'question'>>(
  pool: T[],
  rules: UnitAssignment,
): T[] {
  const stems = Object.entries(rules.stems ?? {})
  const out: T[] = []
  for (const q of pool) {
    const byStem = stems.find(([prefix]) => q.question.startsWith(prefix))
    if (byStem && byStem[1] === null) continue
    const unit = byStem?.[1] ?? rules.topics?.[q.topicSlug] ?? rules.domains?.[q.domain]
    out.push(unit && unit !== q.domain ? { ...q, domain: unit } : q)
  }
  return out
}

/** The topic a question is reviewed under: a pool can tag one topic with several older slugs. */
export const reviewTopic = (config: { courseSlug: string }, topicSlug: string): string =>
  canonicalApTopicSlug(config.courseSlug, topicSlug)

/** Questions in each version: the cap, or fewer when that would leave topics nothing to review with. */
export function getQuestionsPerVariant(config: CourseUnitTestConfig, unitId: string): number {
  const cap = config.questionsPerVariantCap ?? DEFAULT_CAP
  const pool = unitPool(config, unitId)
  const variants = variantCountFor(config)
  const perTopic = new Map<string, number>()
  for (const q of pool) perTopic.set(reviewTopic(config, q.topicSlug), (perTopic.get(reviewTopic(config, q.topicSlug)) ?? 0) + 1)
  const reserve = [...perTopic.values()].reduce((n, count) => n + Math.min(RESERVE_PER_TOPIC, count), 0)
  const roomy = Math.floor((pool.length - reserve) / variants)
  return Math.max(1, Math.min(cap, Math.max(roomy, Math.min(8, Math.floor(pool.length / variants)))))
}

export function variantCountFor(config: CourseUnitTestConfig): number {
  return config.variantCount ?? DEFAULT_VARIANT_COUNT
}

const hashOf = (text: string): number => {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619)
  return h >>> 0
}

/**
 * Layout 2: the unit's questions dealt into versions that share nothing, plus
 * the ones held back. Topics are represented in proportion to their questions,
 * but each keeps RESERVE_PER_TOPIC back when the pool allows it. Editing a pool can
 * move questions between versions, so each attempt stores the questions it served.
 */
export function splitUnitPool(config: CourseUnitTestConfig, unitId: string): UnitSplit {
  let ofConfig = splits.get(config)
  if (!ofConfig) splits.set(config, (ofConfig = new Map()))
  let split = ofConfig.get(unitId)
  if (!split) ofConfig.set(unitId, (split = computeSplit(config, unitId)))
  return split
}

export interface UnitSplit { versions: UnitPoolQuestion[][]; reserve: UnitPoolQuestion[] }
/** The page asks for the same split on every render, and some pools hold thousands of questions. */
const splits = new WeakMap<CourseUnitTestConfig, Map<string, UnitSplit>>()

function computeSplit(config: CourseUnitTestConfig, unitId: string): UnitSplit {
  const byTopic = new Map<string, UnitPoolQuestion[]>()
  for (const q of unitPool(config, unitId)) {
    const topic = reviewTopic(config, q.topicSlug)
    const list = byTopic.get(topic)
    if (list) list.push(q)
    else byTopic.set(topic, [q])
  }
  const topics = [...byTopic.entries()]
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([, items]) => ({ items: items.map((q) => ({ q, h: hashOf(q.question) })).sort((a, b) => a.h - b.h).map((x) => x.q), take: 0 }))
  const variants = variantCountFor(config)
  const size = topics.length ? getQuestionsPerVariant(config, unitId) : 0
  for (let left = size * variants; left > 0; left--) {
    const share = (t: (typeof topics)[number]) => t.take / t.items.length
    const free = topics.filter((t) => t.take < t.items.length - RESERVE_PER_TOPIC)
    const from = free.length ? free : topics.filter((t) => t.take < t.items.length)
    if (!from.length) break
    from.reduce((best, t) => (share(t) < share(best) ? t : best)).take++
  }
  const versions: UnitPoolQuestion[][] = Array.from({ length: variants }, () => [])
  topics
    .flatMap((t) => t.items.slice(0, t.take))
    .sort((a, b) => (a.level ?? 0) - (b.level ?? 0)) // stable: topics stay together within a level
    .forEach((q, i) => versions[i % variants].push(q))
  return { versions, reserve: topics.flatMap((t) => t.items.slice(t.take)) }
}

/** Layout 1: every version samples the whole pool on its own. */
function drawLayout1(config: CourseUnitTestConfig, unitId: string, v: number, pool: UnitPoolQuestion[]): UnitPoolQuestion[] {
  const variants = variantCountFor(config)
  const target = Math.max(1, Math.min(config.questionsPerVariantCap ?? DEFAULT_CAP, pool.length))
  const shuffled = seededShuffle(pool, unitSeed(unitId, v))
  const offset = (v - 1) * Math.max(1, Math.floor(shuffled.length / variants))
  // target <= pool size, so the window never wraps onto itself.
  return Array.from({ length: target }, (_, i) => shuffled[(offset + i) % shuffled.length])
}

export function generateUnitTest(
  config: CourseUnitTestConfig,
  unitId: string,
  variant: number,
  layout: UnitTestLayout = CURRENT_LAYOUT,
): UnitTestData {
  const unit = getUnit(config, unitId)
  if (!unit) throw new Error(`Unknown unit for ${config.courseSlug}: ${unitId}`)

  const variants = variantCountFor(config)
  const v = Math.max(1, Math.min(variants, Math.floor(variant) || 1))

  const pool = unitPool(config, unitId, layout)
  if (pool.length === 0) throw new Error(`No question pool for unit: ${unitId}`)

  const selected = layout === 1 ? drawLayout1(config, unitId, v, pool) : splitUnitPool(config, unitId).versions[v - 1]

  // Final order shuffle (deterministic per (unit, variant)).
  const ordered = seededShuffle(selected, unitSeed(unitId, v) ^ 0x9e3779b9)

  const questions: UnitTestQuestion[] = ordered.map(q => ({
    question: q.question,
    options: q.options,
    correctAnswer: q.correctAnswer,
    explanation: q.explanation,
    topicSlug: q.topicSlug,
    ...(q.figure ? { figure: q.figure, figureAlt: q.figureAlt ?? '' } : {}),
  }))

  const perQ = config.timeLimitMinutesPerQuestion ?? DEFAULT_TIME_PER_Q
  const timeLimitMinutes = Math.max(5, Math.round(questions.length * perQ))

  return {
    unitId,
    unitName: unit.name,
    unitNumber: unit.unitNumber,
    variant: v,
    questions,
    totalQuestions: questions.length,
    timeLimitMinutes,
  }
}

/**
 * Seed for a unit-test question's option order. The page shuffles with it,
 * and the server recomputes it to log and rebuild an attempt, so the two must
 * never drift: always go through this helper.
 */
export function unitTestOptionSeed(courseSlug: string, unitId: string, variant: number, question: string): string {
  return `${courseSlug}-${unitId}-${variant}-${question}`
}

/** One question with its options in the order the unit-test page shows them. */
export function shownUnitTestQuestion<T extends { question: string; options: string[]; correctAnswer: number }>(
  courseSlug: string,
  unitId: string,
  variant: number,
  q: T,
): T {
  const s = shuffleOptions(q.options, q.correctAnswer, unitTestOptionSeed(courseSlug, unitId, variant, q.question))
  return { ...q, options: s.options, correctAnswer: s.correctIndex }
}

/** generateUnitTest with every question's options in the shown (shuffled) order. */
export function generateShownUnitTest(config: CourseUnitTestConfig, unitId: string, variant: number, layout: UnitTestLayout = CURRENT_LAYOUT): UnitTestData {
  const data = generateUnitTest(config, unitId, variant, layout)
  return {
    ...data,
    // Seeded with the variant as requested (what the page passes and the attempt stores).
    questions: data.questions.map((q) => shownUnitTestQuestion(config.courseSlug, unitId, variant, q)),
  }
}

export function scoreUnitTest(
  config: CourseUnitTestConfig,
  test: UnitTestData,
  answers: Record<number, number>,
): UnitTestResults {
  let totalCorrect = 0
  test.questions.forEach((q, i) => {
    if (answers[i] !== undefined && answers[i] === q.correctAnswer) totalCorrect++
  })
  const totalQuestions = test.questions.length
  const percentage = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0
  const level: 'strong' | 'moderate' | 'weak' =
    percentage >= 75 ? 'strong' : percentage >= 50 ? 'moderate' : 'weak'

  return {
    unitId: test.unitId,
    unitName: test.unitName,
    unitNumber: test.unitNumber,
    variant: test.variant,
    totalCorrect,
    totalQuestions,
    percentage,
    level,
  }
}
