/**
 * Generic AP unit-test engine.
 *
 * Drives the per-course unit-test pages by sampling questions from
 * a course's diagnostic question pool. Each AP unit gets `variantCount`
 * deterministic test variations so a student can retake the same unit
 * several times without the exact same set of questions.
 */
import { shuffleOptions } from '@/lib/shuffle-options'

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
  /** Optional review path builder. Defaults to /courses/{courseSlug}/{topicSlug}. */
  reviewHrefForTopic?: (topicSlug: string) => string
  /**
   * Serializable alternative to `reviewHrefForTopic`: send every review link to
   * this one URL. Needed for configs consumed by a Client Component (a function
   * can't cross the server/client boundary), and for courses whose pool is
   * tagged with bank slugs rather than curriculum topic slugs — where a
   * per-topic review URL would 404. Takes precedence over the default path.
   */
  reviewHrefBase?: string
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
  missedTopicSlugs: string[]
  recommendedTopics: { slug: string; name: string }[]
}

const DEFAULT_VARIANT_COUNT = 4
const DEFAULT_CAP = 12
const DEFAULT_MIN_QUESTIONS = 5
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
export function unitPool(config: CourseUnitTestConfig, unitId: string): UnitPoolQuestion[] {
  const seen = new Set<string>()
  return config.pool.filter(q => {
    if (q.domain !== unitId || seen.has(q.question)) return false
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

export function getUnitPoolSize(config: CourseUnitTestConfig, unitId: string): number {
  return unitPool(config, unitId).length
}

export function getQuestionsPerVariant(config: CourseUnitTestConfig, unitId: string): number {
  const cap = config.questionsPerVariantCap ?? DEFAULT_CAP
  const poolSize = getUnitPoolSize(config, unitId)
  return Math.max(1, Math.min(cap, poolSize))
}

export function variantCountFor(config: CourseUnitTestConfig): number {
  return config.variantCount ?? DEFAULT_VARIANT_COUNT
}

export function generateUnitTest(
  config: CourseUnitTestConfig,
  unitId: string,
  variant: number,
): UnitTestData {
  const unit = getUnit(config, unitId)
  if (!unit) throw new Error(`Unknown unit for ${config.courseSlug}: ${unitId}`)

  const variants = variantCountFor(config)
  const v = Math.max(1, Math.min(variants, Math.floor(variant) || 1))

  const pool = unitPool(config, unitId)
  if (pool.length === 0) throw new Error(`No question pool for unit: ${unitId}`)

  const target = getQuestionsPerVariant(config, unitId)

  const shuffled = seededShuffle(pool, unitSeed(unitId, v))
  // Offset window so different variants start at different points in the
  // shuffled pool. When the pool is large enough, variants share fewer
  // questions; when the pool is small, variants will inevitably overlap.
  const offset = (v - 1) * Math.max(1, Math.floor(shuffled.length / variants))
  const selected: UnitPoolQuestion[] = []
  const seen = new Set<number>()
  for (let i = 0; i < target; i++) {
    let idx = (offset + i) % shuffled.length
    // If pool < target, accept duplicates only after exhausting unique entries.
    if (seen.size < shuffled.length && seen.has(idx)) {
      // walk forward until we find an unseen index
      for (let k = 1; k < shuffled.length; k++) {
        const candidate = (idx + k) % shuffled.length
        if (!seen.has(candidate)) {
          idx = candidate
          break
        }
      }
    }
    seen.add(idx)
    selected.push(shuffled[idx])
  }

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
export function generateShownUnitTest(config: CourseUnitTestConfig, unitId: string, variant: number): UnitTestData {
  const data = generateUnitTest(config, unitId, variant)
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
  const missed = new Set<string>()
  test.questions.forEach((q, i) => {
    if (answers[i] !== undefined && answers[i] === q.correctAnswer) totalCorrect++
    else missed.add(q.topicSlug)
  })
  const totalQuestions = test.questions.length
  const percentage = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0
  const level: 'strong' | 'moderate' | 'weak' =
    percentage >= 75 ? 'strong' : percentage >= 50 ? 'moderate' : 'weak'

  const missedTopicSlugs = [...missed]
  const labels = config.slugLabels ?? {}
  const recommendedTopics = missedTopicSlugs.slice(0, 3).map(slug => ({
    slug,
    name:
      labels[slug] ??
      slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
  }))

  return {
    unitId: test.unitId,
    unitName: test.unitName,
    unitNumber: test.unitNumber,
    variant: test.variant,
    totalCorrect,
    totalQuestions,
    percentage,
    level,
    missedTopicSlugs,
    recommendedTopics,
  }
}

// silence unused warnings for shared default
export { DEFAULT_MIN_QUESTIONS }
