/**
 * The MCAT part of the site as ONE map: four groups, in the order a student
 * uses them (owner, 2026-12-04: students found the 14 equal tool cards
 * overwhelming). The MCAT home page (/mcat) lists the groups and the strip
 * under the navbar (McatCourseStrip) links to them from every MCAT page, so
 * both always agree. Each item says WHEN to use it.
 *
 * Pure data and path helpers with no imports: the strip's gate runs on every
 * page of the site, so this file must stay tiny.
 *
 * Vocabulary (one name per thing, MCAT pages):
 *   study plan      the topics a diagnostic recommends (clear them all)
 *   unit test       the 25-question test that ends a study plan
 *   subject test    a stand-alone test on one subject (/mcat-unit-tests)
 *   study schedule  a dated 3/6/12-month template (/mcat-study-plans)
 */

export type McatGroupId = 'learn' | 'practice' | 'test' | 'track'

export interface McatNavItem {
  title: string
  /** When to use it, one sentence. */
  when: string
  href: string
  /** Passage practice: one link per exam section, shown as chips after the item. */
  chips?: { label: string; href: string }[]
}

export interface McatNavGroup {
  id: McatGroupId
  title: string
  /** What the group is for, one sentence. */
  purpose: string
  items: McatNavItem[]
}

export const MCAT_HOME_HREF = '/mcat'
export const MCAT_DIAGNOSTIC_HREF = '/mcat-diagnostic'

export const MCAT_NAV_GROUPS: McatNavGroup[] = [
  {
    id: 'learn',
    title: 'Learn',
    purpose: 'Start here each day: review your due cards, then work on the next topic in your study plan.',
    items: [
      { title: 'Lessons', when: 'Read or watch a topic, then pass its exit quiz to clear it.', href: '/courses/mcat-prep' },
      { title: 'Flashcards', when: 'Review the cards due today. A topic’s cards unlock when you clear it.', href: '/flashcards/review' },
      { title: 'Reference sheets', when: 'Look up an equation, amino acid, hormone or theory.', href: '/mcat-reference' },
    ],
  },
  {
    id: 'practice',
    title: 'Practice',
    purpose: 'Extra questions for after a lesson. None of these change your study plan.',
    items: [
      {
        title: 'Passages by section',
        when: 'Untimed passages with full explanations.',
        href: '/mcat-chem-phys',
        chips: [
          { label: 'Chem/Phys', href: '/mcat-chem-phys' },
          { label: 'CARS', href: '/mcat-cars' },
          { label: 'Bio/Biochem', href: '/mcat-bio-biochem' },
          { label: 'Psych/Soc', href: '/mcat-psych-soc' },
        ],
      },
      { title: 'Build a practice set', when: 'Choose the sections, topics, difficulty and length yourself.', href: '/mcat/qbank' },
      { title: 'Timed section test', when: 'Sit one full section against the clock.', href: '/mcat-practice' },
      { title: 'Subject tests', when: 'Drill one subject, such as organic chemistry or physics.', href: '/mcat-unit-tests' },
      { title: 'Daily question', when: 'One question a day to keep a streak going.', href: '/mcat-daily-question' },
    ],
  },
  {
    id: 'test',
    title: 'Test',
    purpose: 'These measure where you are. The diagnostic and the unit test move your study plan forward.',
    items: [
      { title: 'Diagnostic', when: '45 questions in 55 minutes. It builds your study plan.', href: MCAT_DIAGNOSTIC_HREF },
      { title: 'Unit test', when: '25 questions on your study-plan topics. Pass it to unlock your next diagnostic.', href: '/mcat-unit-test' },
      { title: 'Full-length exam', when: 'All four sections, scored 472–528. Take one when your readiness bar is full.', href: '/mcat-full-length' },
      { title: 'Score predictor', when: 'An estimate of your score from your work so far.', href: '/mcat-score-predictor' },
    ],
  },
  {
    id: 'track',
    title: 'Track',
    purpose: 'See what you have done and plan what comes next.',
    items: [
      { title: 'Mistake log', when: 'Re-quiz the questions you missed or flagged.', href: '/mcat/mistakes' },
      { title: 'Study time', when: 'How long you studied this week, by activity.', href: '/study-time?course=mcat' },
      { title: 'Calendar', when: 'Your lessons spaced out to your target date.', href: '/calendar' },
      { title: 'Study schedules', when: 'A dated 3, 6 or 12-month schedule to follow.', href: '/mcat-study-plans' },
    ],
  },
]

/** The hub anchor of a group: the strip links here from every MCAT page. */
export function mcatGroupHref(id: McatGroupId): string {
  return `${MCAT_HOME_HREF}#${id}`
}

const pathOf = (href: string) => href.split(/[?#]/)[0]

/** `pathname` is `href` or a page under it ("/mcat-unit-test" never matches "/mcat-unit-tests"). */
function under(pathname: string, href: string): boolean {
  const p = pathOf(href)
  return pathname === p || pathname.startsWith(`${p}/`)
}

/** An MCAT topic's pages (/topics/mcat-…) or an MCAT section's lesson list (/categories/mcat-…): every MCAT slug starts with "mcat-". */
function isMcatTopicPath(pathname: string): boolean {
  return pathname.startsWith('/topics/mcat-') || pathname.startsWith('/categories/mcat-')
}

/** Timed sittings: no strip, so nothing invites a student to leave mid-test. */
const EXAM_PATHS = [MCAT_DIAGNOSTIC_HREF, '/mcat-unit-test', '/mcat-full-length']

/** Pages that are not MCAT-only by address: the strip shows there only for a student with an MCAT study plan. */
const SHARED_PATHS = ['/flashcards']

/**
 * Where the MCAT strip shows:
 *   'always'        an MCAT page
 *   'mcat-student'  a shared page (flashcards): only for a student with an MCAT study plan
 *   'never'         everything else, and timed sittings
 */
export function mcatStripMode(pathname: string | null | undefined): 'always' | 'mcat-student' | 'never' {
  if (!pathname) return 'never'
  if (EXAM_PATHS.some((p) => under(pathname, p))) return 'never'
  if (pathname === MCAT_HOME_HREF || pathname.startsWith('/mcat/') || pathname.startsWith('/mcat-')) return 'always'
  if (under(pathname, '/courses/mcat-prep') || isMcatTopicPath(pathname) || under(pathname, '/competitive/mcat')) return 'always'
  if (SHARED_PATHS.some((p) => under(pathname, p))) return 'mcat-student'
  return 'never'
}

/** Which group the page belongs to (the strip marks it), or null (the home page, pages outside the groups). */
export function mcatGroupForPath(pathname: string | null | undefined): McatGroupId | null {
  if (!pathname) return null
  if (isMcatTopicPath(pathname) || under(pathname, '/flashcards')) return 'learn'
  for (const group of MCAT_NAV_GROUPS) {
    for (const item of group.items) {
      if (under(pathname, item.href)) return group.id
      if (item.chips?.some((c) => under(pathname, c.href))) return group.id
    }
  }
  return null
}

/** localStorage flag: this browser's student has an MCAT study plan (set by the strip; read by its gate on shared pages). */
export const MCAT_STUDENT_HINT_KEY = 'sm-mcat-student'
/** localStorage flag: this browser was signed in on its last visit, so a page can lead with the student's view before the session check returns. */
export const SIGNED_IN_HINT_KEY = 'sm-signed-in'
