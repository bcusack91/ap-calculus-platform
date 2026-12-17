import { actQuestionPool } from '@/data/exit-quizzes/act'
import { actMathQuestionBank } from '@/data/competitive-questions/act-math-bank'
import { actScienceQuestionBank } from '@/data/competitive-questions/act-science-bank'
import { ACT_ENGLISH_READING_POOL } from '@/data/unit-tests/act-english-reading'
import type { CourseUnitTestConfig, UnitDef, UnitPoolQuestion } from '@/lib/unit-tests/engine'
import { ACT_REBUILD_LIVE, ACT_REBUILD_TOPICS, type ActSection } from '@/lib/act-rebuild-topics'
import { asAdded } from '@/lib/unit-tests/extras'
import added from '@/data/unit-tests/extra/act-prep.json'

/** A unit's topics: the rebuilt one-hour topics once that course is live, else the old lessons. */
const unitTopics = (section: ActSection, old: string[]) =>
  ACT_REBUILD_LIVE ? ACT_REBUILD_TOPICS.filter((t) => t.section === section).map((t) => t.slug) : old

/**
 * ACT unit tests — one "unit" per scored ACT section (English, Math, Reading,
 * Science).
 *
 * English and Reading draw from the rebuilt course's own exit pools
 * (act-english-reading.ts, Dec 2026). Math and Science still draw from:
 *   1. the 64-question ACT exit-quiz pool (domain-tagged), and
 *   2. the 201-question ACT Math and 201-question ACT Science competitive banks
 *      (untagged, but each bank is entirely one section, so the section is
 *      known from the bank itself).
 */

export const ACT_UNITS: UnitDef[] = [
  { id: 'english', unitNumber: 1, name: 'ACT English', shortName: 'English', description: 'Sentence structure, punctuation, grammar, word choice, organization, and the writer’s goal.', topicSlugs: unitTopics('english', ['act-english-punctuation-act', 'act-english-grammar-act', 'act-english-rhetorical-act', 'act-english-strategy-act']), exam_weight: '50 questions · 35 min', color: 'from-rose-500 to-pink-500', icon: '✍️' },
  { id: 'math', unitNumber: 2, name: 'ACT Math', shortName: 'Math', description: 'Pre-algebra, elementary and intermediate algebra, coordinate and plane geometry, trigonometry.', topicSlugs: unitTopics('math', ['act-pre-algebra-basics-act', 'act-algebra-equations-act', 'act-intermediate-algebra-act', 'act-coordinate-geometry-act', 'act-plane-geometry-act', 'act-trigonometry-act', 'act-statistics-probability-act']), exam_weight: '45 questions · 50 min', color: 'from-blue-500 to-indigo-500', icon: '🔢' },
  { id: 'reading', unitNumber: 3, name: 'ACT Reading', shortName: 'Reading', description: 'Main ideas, details, inferences, words in context, tone, structure, and paired passages.', topicSlugs: unitTopics('reading', ['act-reading-main-ideas-act', 'act-reading-passage-types-act', 'act-reading-strategy-act', 'act-reading-science-tips-act']), exam_weight: '36 questions · 40 min', color: 'from-amber-500 to-orange-500', icon: '📖' },
  { id: 'science', unitNumber: 4, name: 'ACT Science', shortName: 'Science', description: 'Data representation, research summaries, and conflicting viewpoints.', topicSlugs: unitTopics('science', ['act-science-data-act', 'act-science-experiments-act', 'act-science-reasoning-act']), exam_weight: '40 questions · 40 min (optional)', color: 'from-emerald-500 to-teal-500', icon: '🔬' },
]

const fromExitPool: UnitPoolQuestion[] = actQuestionPool.filter((q) => q.domain === 'math' || q.domain === 'science').map((q) => ({
  question: q.question,
  options: q.options,
  correctAnswer: q.correctAnswer,
  explanation: q.explanation,
  domain: q.domain,
  topicSlug: q.topicSlug,
}))

// Each competitive bank is single-section, so the domain is implied by the bank.
const fromMathBank: UnitPoolQuestion[] = actMathQuestionBank.map((q) => ({
  question: q.question,
  options: q.options,
  correctAnswer: q.correctAnswer,
  explanation: q.explanation,
  domain: 'math',
  topicSlug: 'act-algebra-equations-act',
}))

const fromScienceBank: UnitPoolQuestion[] = actScienceQuestionBank.map((q) => ({
  question: q.question,
  options: q.options,
  correctAnswer: q.correctAnswer,
  explanation: q.explanation,
  domain: 'science',
  topicSlug: 'act-science-reasoning-act',
}))

const pool: UnitPoolQuestion[] = [
  ...fromExitPool,
  ...fromMathBank,
  ...fromScienceBank,
  ...asAdded(ACT_ENGLISH_READING_POOL),
]

export const ACT_UNIT_TESTS_CONFIG: CourseUnitTestConfig = {
  courseSlug: 'act-prep',
  courseHubHref: '/act',
  courseTitle: 'ACT',
  unitTestRoute: '/act-unit-tests',
  units: ACT_UNITS,
  pool: [...pool, ...asAdded(added)],
}
