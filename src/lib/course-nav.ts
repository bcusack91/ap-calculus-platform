/**
 * Every course hub's tools as ONE grouped map: Learn / Practice / Test / Track,
 * in the order a student uses them. This generalizes src/lib/mcat-nav.ts (the
 * pattern the owner likes) to every course, replacing the old equal-weight
 * grid of 8 tool cards (site review Plan F).
 *
 * The links come from src/data/course-feature-config.ts, so registering a tool
 * there is still the only step needed for it to appear on the hub. MCAT keeps
 * its own hand-written map (MCAT_NAV_GROUPS) and this file returns it as is.
 *
 * Pure data: no React, no server imports.
 *
 * Vocabulary (one name per thing, matching mcat-nav):
 *   study plan      the topics a diagnostic recommends (clear them all)
 *   unit tests      tests on one unit of the course
 *   study schedule  a dated template (the *-study-plans pages)
 */
import {
  courseDiagnosticMap,
  courseScorePredictorMap,
  courseDailyQuestionMap,
  coursePracticeTestMap,
  courseFRQMap,
  courseStudyPlanMap,
  courseUnitTestsMap,
  courseFlashcardMap,
} from '@/data/course-feature-config'
import { MCAT_NAV_GROUPS } from '@/lib/mcat-nav'

export type CourseNavGroupId = 'learn' | 'practice' | 'test' | 'track'

export interface CourseNavItem {
  title: string
  /** When to use it, one sentence. */
  when: string
  href: string
  chips?: { label: string; href: string }[]
}

export interface CourseNavGroup {
  id: CourseNavGroupId
  title: string
  /** What the group is for, one sentence. */
  purpose: string
  items: CourseNavItem[]
}

/**
 * A few courses are keyed differently in course-feature-config.ts than in the
 * DB / courseHubPaths: the test-prep tracks carry a "-prep" suffix in one and
 * not the other. Callers may pass either spelling.
 */
const CONFIG_ALIASES: Record<string, string> = {
  'sat-prep': 'sat',
  'act-prep': 'act',
  'mcat-prep': 'mcat',
  'ap-cs-principles': 'ap-computer-science-principles',
  'ap-csp': 'ap-computer-science-principles',
}

/** The DB course slug whose /courses/<slug> page lists the lessons. */
const LESSON_COURSE: Record<string, string> = {
  sat: 'sat-prep',
  psat: 'sat-prep',
  act: 'act-prep',
  mcat: 'mcat-prep',
}

/** Extra tools that only some courses have (not in course-feature-config). */
const GRADE_FLASHCARDS = (grade: number): { learn: CourseNavItem[] } => ({
  learn: [{ title: 'Flashcards', when: 'Review the cards due today. A topic’s cards unlock when you clear it.', href: `/flashcards?course=grade-${grade}-math` }],
})

const EXTRAS: Record<string, { learn?: CourseNavItem[]; practice?: CourseNavItem[]; track?: CourseNavItem[] }> = {
  'ap-chemistry': {
    learn: [{ title: 'Periodic table', when: 'An interactive table with trends and element data.', href: '/periodic-table' }],
    practice: [{ title: 'Virtual labs', when: 'Run the core AP Chemistry experiments on screen.', href: '/ap-chem-labs' }],
  },
  psat: {
    practice: [{ title: 'Reading practice', when: 'Short Reading and Writing passages, one question each.', href: '/sat-reading-practice' }],
    track: [{ title: 'Selection Index calculator', when: 'Turn section scores into a National Merit Selection Index.', href: '/psat-selection-index' }],
  },
  asvab: {
    track: [{ title: 'AFQT calculator', when: 'Estimate your AFQT percentile from four subtest scores.', href: '/asvab-afqt-calculator' }],
  },
  'grade-4-math': GRADE_FLASHCARDS(4),
  'grade-5-math': GRADE_FLASHCARDS(5),
  'grade-6-math': GRADE_FLASHCARDS(6),
  'grade-7-math': GRADE_FLASHCARDS(7),
  sat: {
    practice: [
      { title: 'Build a practice set', when: 'Choose the domains, difficulty and length yourself.', href: '/sat/qbank' },
      { title: 'Reading practice', when: 'Short Reading and Writing passages, one question each.', href: '/sat-reading-practice' },
      { title: 'Grid-in practice', when: 'Math questions where you type the answer.', href: '/sat-grid-in' },
    ],
    track: [
      { title: 'Mistake log', when: 'Re-quiz the questions you missed or flagged.', href: '/sat/mistakes' },
      { title: 'Study time', when: 'How long you studied this week, by activity.', href: '/study-time?course=sat' },
    ],
  },
  act: {
    practice: [{ title: 'Build a practice set', when: 'Choose the sections, difficulty and length yourself.', href: '/act/qbank' }],
    track: [
      { title: 'Mistake log', when: 'Re-quiz the questions you missed or flagged.', href: '/act/mistakes' },
      { title: 'Study time', when: 'How long you studied this week, by activity.', href: '/study-time?course=act' },
    ],
  },
}

function isRegistered(key: string): boolean {
  return Boolean(
    courseDiagnosticMap[key] || courseUnitTestsMap[key] || coursePracticeTestMap[key] ||
      courseFlashcardMap[key] || courseDailyQuestionMap[key] || courseScorePredictorMap[key],
  )
}

/** The key a course is registered under in course-feature-config.ts. */
export function courseNavKey(slug: string): string {
  const alias = CONFIG_ALIASES[slug]
  if (alias && !isRegistered(slug)) return alias
  return slug
}

/** True when the course uses the hand-written MCAT map. */
export function isMcatCourse(slug: string): boolean {
  return courseNavKey(slug) === 'mcat'
}

/** The four groups for one course, empty groups left out. */
export function courseNavGroups(slug: string): CourseNavGroup[] {
  const key = courseNavKey(slug)
  if (key === 'mcat') return MCAT_NAV_GROUPS

  const lessonSlug = LESSON_COURSE[key] ?? key
  const extras = EXTRAS[key] ?? {}

  const learn: CourseNavItem[] = [
    { title: 'Lessons', when: 'Work through a topic, then pass its exit quiz to clear it.', href: `/courses/${lessonSlug}` },
  ]
  if (courseFlashcardMap[key]) {
    learn.push({ title: 'Flashcards', when: 'Review the cards due today. A topic’s cards unlock when you clear it.', href: courseFlashcardMap[key].href })
  }
  for (const item of extras.learn ?? []) {
    if (!learn.some((l) => l.title === item.title)) learn.push(item)
  }

  const practice: CourseNavItem[] = []
  if (courseDailyQuestionMap[key]) {
    practice.push({ title: 'Daily question', when: 'One question a day to keep a streak going.', href: courseDailyQuestionMap[key].href })
  }
  if (courseFRQMap[key]) {
    practice.push({ title: 'Free-response practice', when: 'Write out exam-style free-response answers and check them against a rubric.', href: courseFRQMap[key].href })
  }
  practice.push(...(extras.practice ?? []))
  practice.push({ title: 'Competitive match', when: 'Optional: race a friend or a practice bot on this course’s questions.', href: '/competitive' })

  const test: CourseNavItem[] = []
  if (courseDiagnosticMap[key]) {
    test.push({ title: 'Diagnostic', when: 'Start here. It shows what you know and builds your study plan.', href: courseDiagnosticMap[key].href })
  }
  if (courseUnitTestsMap[key]) {
    test.push({ title: courseUnitTestsMap[key].label || 'Unit tests', when: 'Test yourself on one unit at a time.', href: courseUnitTestsMap[key].href })
  }
  if (coursePracticeTestMap[key]) {
    const label = coursePracticeTestMap[key].label
    test.push({
      title: /full-length/i.test(label) ? 'Full-length practice test' : 'Practice test',
      when: 'A mixed test across the whole course, like the real exam.',
      href: coursePracticeTestMap[key].href,
    })
  }

  const track: CourseNavItem[] = []
  if (courseScorePredictorMap[key]) {
    track.push({ title: 'Score predictor', when: 'An estimate of your score from your work so far.', href: courseScorePredictorMap[key].href })
  }
  track.push(...(extras.track ?? []))
  if (courseStudyPlanMap[key]) {
    track.push({ title: 'Study schedules', when: 'A dated week-by-week schedule to follow.', href: courseStudyPlanMap[key].href })
  }
  track.push({ title: 'Your progress', when: 'Topics cleared, quiz scores and your recent activity.', href: '/progress' })

  const groups: CourseNavGroup[] = [
    { id: 'learn', title: 'Learn', purpose: 'Start here each day: review your due cards, then work on your next topic.', items: learn },
    { id: 'practice', title: 'Practice', purpose: 'Extra questions for after a lesson. None of these change your study plan.', items: practice },
    { id: 'test', title: 'Test', purpose: 'These measure where you are. The diagnostic builds your study plan.', items: test },
    { id: 'track', title: 'Track', purpose: 'See what you have done and plan what comes next.', items: track },
  ]
  return groups.filter((g) => g.items.length > 0)
}

/**
 * What kind of tool a title names, so a landing page's own facts about a tool
 * ("35 questions · 45 min") can be shown beside the matching link whatever
 * each side happens to call it.
 */
export type ToolKind =
  | 'lessons' | 'flashcards' | 'daily' | 'frq' | 'diagnostic' | 'unit-tests' | 'practice-test' | 'score-predictor' | 'schedules'

export function toolKind(title: string): ToolKind | null {
  const t = title.toLowerCase()
  if (/diagnostic/.test(t)) return 'diagnostic'
  if (/unit test/.test(t)) return 'unit-tests'
  if (/flashcard/.test(t)) return 'flashcards'
  if (/daily|question of the day/.test(t)) return 'daily'
  if (/frq|free-response|free response/.test(t)) return 'frq'
  if (/score predictor/.test(t)) return 'score-predictor'
  if (/study (plan|schedule)/.test(t)) return 'schedules'
  if (/practice (test|exam)|full-length/.test(t)) return 'practice-test'
  if (/lesson/.test(t)) return 'lessons'
  return null
}

/**
 * The facts worth showing beside a tool link, taken from a landing page's
 * feature list. Only labels with a number in them are kept ("21 FRQs ·
 * Timed"); slogans ("Real-time · Leaderboard") are dropped.
 */
export function toolDetails(features: { title: string; stats?: string }[]): Partial<Record<ToolKind, string>> {
  const out: Partial<Record<ToolKind, string>> = {}
  for (const f of features) {
    const kind = toolKind(f.title)
    if (kind && f.stats && /\d/.test(f.stats) && !out[kind]) out[kind] = f.stats
  }
  return out
}
