import { ACT_REBUILT_POOL } from '@/data/unit-tests/act-pool'
import { asAdded } from '@/lib/unit-tests/extras'
import { ACT_REBUILD_TOPICS, type ActSection } from '@/lib/act-rebuild-topics'
import type { CourseUnitTestConfig, UnitDef } from '@/lib/unit-tests/engine'

const unitTopics = (section: ActSection) => ACT_REBUILD_TOPICS.filter((t) => t.section === section).map((t) => t.slug)

/** ACT unit tests: one "unit" per scored section (English, Math, Reading, Science). */
export const ACT_UNITS: UnitDef[] = [
  { id: 'english', unitNumber: 1, name: 'ACT English', shortName: 'English', description: 'Sentence structure, punctuation, grammar, word choice, organization, and the writer’s goal.', topicSlugs: unitTopics('english'), exam_weight: '50 questions · 35 min', color: 'from-rose-500 to-pink-500', icon: '✍️' },
  { id: 'math', unitNumber: 2, name: 'ACT Math', shortName: 'Math', description: 'Numbers, algebra, functions, geometry, trigonometry, statistics, and probability.', topicSlugs: unitTopics('math'), exam_weight: '45 questions · 50 min', color: 'from-blue-500 to-indigo-500', icon: '🔢' },
  { id: 'reading', unitNumber: 3, name: 'ACT Reading', shortName: 'Reading', description: 'Main ideas, details, inferences, words in context, tone, structure, and paired passages.', topicSlugs: unitTopics('reading'), exam_weight: '36 questions · 40 min', color: 'from-amber-500 to-orange-500', icon: '📖' },
  { id: 'science', unitNumber: 4, name: 'ACT Science', shortName: 'Science', description: 'Tables and graphs, experimental design, research summaries, and conflicting viewpoints.', topicSlugs: unitTopics('science'), exam_weight: '40 questions · 40 min (optional)', color: 'from-emerald-500 to-teal-500', icon: '🔬' },
]

export const ACT_UNIT_TESTS_CONFIG: CourseUnitTestConfig = {
  courseSlug: 'act-prep',
  courseHubHref: '/act',
  courseTitle: 'ACT',
  unitTestRoute: '/act-unit-tests',
  units: ACT_UNITS,
  // Marked as added: attempts from before Dec 2026 drew from other questions.
  pool: asAdded(ACT_REBUILT_POOL),
}
