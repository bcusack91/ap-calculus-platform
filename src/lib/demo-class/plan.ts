/**
 * Demo class generator (pure). Builds a believable AP Calculus AB class, about
 * eight weeks into the year, for a teacher's "Demo class (sample data)".
 *
 * Nothing here touches the database: `buildDemoClassPlan` returns plain data
 * that src/lib/demo-class/server.ts writes. Keeping it pure means the shape of
 * the sample class (who needs attention, who is ahead, what the gradebook
 * shows) is unit-tested and the same every time for a given `now`.
 *
 * The roster is chosen so every teacher surface has something real to show:
 *   - strong and steady students fill the gradebook and the mastery charts;
 *   - two struggling students score below target on the derivative-rules quiz
 *     and fail two limits exit quizzes, which feeds "Suggested review";
 *   - one student skipped the quiz (overdue, not submitted);
 *   - one student has been inactive for 19 days;
 *   - one student was added but never signed in.
 * Names are first names only (no last names anywhere, per the owner's rule) and invented for the demo.
 */

export type DemoArchetype = 'strong' | 'steady' | 'skipper' | 'struggling' | 'inactive' | 'never-signed-in'

export interface DemoRosterEntry {
  name: string
  archetype: DemoArchetype
  /** 0..1, roughly the share of exit-quiz questions they get right. */
  skill: number
}

export const DEMO_ROSTER: DemoRosterEntry[] = [
  { name: 'Maya', archetype: 'strong', skill: 0.95 },
  { name: 'Jordan', archetype: 'strong', skill: 0.92 },
  { name: 'Priya', archetype: 'strong', skill: 0.9 },
  { name: 'Diego', archetype: 'steady', skill: 0.86 },
  { name: 'Aaliyah', archetype: 'steady', skill: 0.87 },
  { name: 'Ethan', archetype: 'steady', skill: 0.84 },
  { name: 'Noah', archetype: 'steady', skill: 0.83 },
  { name: 'Sofia', archetype: 'skipper', skill: 0.85 },
  { name: 'Liam', archetype: 'struggling', skill: 0.62 },
  { name: 'Zoe', archetype: 'struggling', skill: 0.66 },
  { name: 'Marcus', archetype: 'inactive', skill: 0.78 },
  { name: 'Hannah', archetype: 'never-signed-in', skill: 0 },
]

/** AP Calculus AB topics in teaching order, with a title fallback. */
export const DEMO_TOPICS: { slug: string; title: string }[] = [
  { slug: 'what-is-a-limit', title: 'What is a Limit?' },
  { slug: 'one-sided-limits', title: 'One-Sided Limits' },
  { slug: 'direct-substitution-method', title: 'Direct Substitution Method' },
  { slug: 'factoring-method-limits', title: 'Factoring Method for Limits' },
  { slug: 'limits-at-infinity', title: 'Limits at Infinity' },
  { slug: 'continuity-introduction', title: 'What is Continuity?' },
  { slug: 'types-of-discontinuity', title: 'Types of Discontinuity' },
  { slug: 'definition-of-derivative-calcab', title: 'Definition of the Derivative' },
  { slug: 'basic-differentiation-rules-calcab', title: 'Basic Differentiation Rules' },
  { slug: 'chain-rule-calcab', title: 'Chain Rule' },
  { slug: 'implicit-differentiation', title: 'Implicit Differentiation' },
  { slug: 'related-rates', title: 'Related Rates' },
]

/** Topics the struggling students fail, so "Suggested review" has rows. */
export const DEMO_WEAK_TOPICS = ['factoring-method-limits', 'limits-at-infinity']

/** Days ago each topic was taught: the first 56 days ago, then every 5 days. */
export const topicTaughtDaysAgo = (index: number) => 56 - index * 5

export const DEMO_JOINED_DAYS_AGO = 60
export const DEMO_INACTIVE_DAYS = 19

export type DemoAssignmentType = 'INTERACTIVE_LESSON' | 'QUIZ'

export interface DemoAssignmentPlan {
  key: string
  title: string
  type: DemoAssignmentType
  topicSlugs: string[]
  /** Positive = days in the past, negative = days from now. */
  dueDaysAgo: number
  requiredScore: number
  maxAttempts: number
  createdDaysAgo: number
}

export const DEMO_ASSIGNMENTS: DemoAssignmentPlan[] = [
  { key: 'a1', title: 'Limits: one-sided limits and direct substitution', type: 'INTERACTIVE_LESSON', topicSlugs: ['one-sided-limits', 'direct-substitution-method'], dueDaysAgo: 42, requiredScore: 0.8, maxAttempts: 3, createdDaysAgo: 50 },
  { key: 'a2', title: 'Continuity and discontinuities', type: 'INTERACTIVE_LESSON', topicSlugs: ['continuity-introduction', 'types-of-discontinuity'], dueDaysAgo: 27, requiredScore: 0.8, maxAttempts: 3, createdDaysAgo: 34 },
  { key: 'a3', title: 'The definition of the derivative', type: 'INTERACTIVE_LESSON', topicSlugs: ['definition-of-derivative-calcab'], dueDaysAgo: 17, requiredScore: 0.8, maxAttempts: 3, createdDaysAgo: 22 },
  { key: 'a4', title: 'Derivative rules quiz', type: 'QUIZ', topicSlugs: ['basic-differentiation-rules-calcab', 'chain-rule-calcab'], dueDaysAgo: 5, requiredScore: 0.8, maxAttempts: 2, createdDaysAgo: 10 },
  { key: 'a5', title: 'Implicit differentiation', type: 'INTERACTIVE_LESSON', topicSlugs: ['implicit-differentiation'], dueDaysAgo: -3, requiredScore: 0.8, maxAttempts: 3, createdDaysAgo: 4 },
  { key: 'a6', title: 'Related rates', type: 'INTERACTIVE_LESSON', topicSlugs: ['related-rates'], dueDaysAgo: -10, requiredScore: 0.8, maxAttempts: 3, createdDaysAgo: 1 },
]

export interface DemoCompetitionPlan {
  title: string
  topicSlug: string
  /** Negative = in the future. */
  scheduledDaysAgo: number
  durationSec: number
}

export const DEMO_COMPETITIONS: DemoCompetitionPlan[] = [
  { title: 'Friday derivatives review game', topicSlug: 'basic-differentiation-rules-calcab', scheduledDaysAgo: -3, durationSec: 600 },
]

export type DemoSubmissionStatus = 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED'

export interface DemoSubmission {
  assignmentKey: string
  status: DemoSubmissionStatus
  /** 0..1, or null when not completed. */
  score: number | null
  attempts: number
  timeSpent: number
  startedAt: Date | null
  completedAt: Date | null
}

export interface DemoTopicProgress {
  topicSlug: string
  status: 'IN_PROGRESS' | 'COMPLETED'
  masteryLevel: number
  timeSpent: number
  lastAccessed: Date
  completedAt: Date | null
}

export interface DemoExitQuiz {
  topicSlug: string
  score: number
  totalQuestions: number
  passed: boolean
  mustRedoUnit: boolean
  startedAt: Date
  completedAt: Date
  timeSpent: number
}

export interface DemoDay {
  /** UTC midnight, for @db.Date columns. */
  day: Date
}

export interface DemoStudentPlan {
  index: number
  name: string
  archetype: DemoArchetype
  joinedAt: Date
  lastActiveAt: Date | null
  streak: { current: number; longest: number; lastActiveDate: Date } | null
  topicProgress: DemoTopicProgress[]
  exitQuizzes: DemoExitQuiz[]
  flashcardDays: (DemoDay & { reviews: number; newCards: number })[]
  activeTime: (DemoDay & { surface: 'LESSON' | 'EXIT_QUIZ' | 'FLASHCARDS'; seconds: number })[]
  submissions: DemoSubmission[]
}

export interface DemoClassPlan {
  students: DemoStudentPlan[]
  assignments: (DemoAssignmentPlan & { dueDate: Date; createdAt: Date })[]
  competitions: (DemoCompetitionPlan & { scheduledAt: Date; endsAt: Date })[]
}

const DAY_MS = 86_400_000
export const EXIT_QUIZ_QUESTIONS = 10
/** Matches src/lib/mastery.ts (EXIT_QUIZ_PASS_FRACTION = 0.8). */
const PASS_FRACTION = 0.8

/** Small deterministic PRNG (mulberry32), so a plan is reproducible. */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v))

/** Most recent day (in days ago) a student of this archetype was active. */
function lastActiveDaysAgo(archetype: DemoArchetype, rand: () => number): number | null {
  switch (archetype) {
    case 'never-signed-in':
      return null
    case 'inactive':
      return DEMO_INACTIVE_DAYS
    case 'strong':
      return rand() < 0.6 ? 0 : 1
    case 'struggling':
      return 2 + Math.floor(rand() * 3)
    default:
      return 1 + Math.floor(rand() * 2)
  }
}

/** How many days after a topic is taught the student gets to it. */
function studyLag(archetype: DemoArchetype, rand: () => number): number {
  if (archetype === 'strong') return Math.floor(rand() * 2)
  if (archetype === 'struggling') return 1 + Math.floor(rand() * 3)
  return Math.floor(rand() * 3)
}

export function buildDemoClassPlan(opts: { now: Date; seed?: number }): DemoClassPlan {
  const { now } = opts
  const seed = opts.seed ?? 20261214
  const at = (daysAgo: number, hour = 17) => {
    const d = new Date(now.getTime() - daysAgo * DAY_MS)
    d.setUTCHours(hour, (daysAgo * 7) % 60, 0, 0)
    // Never in the future (a "today" timestamp late in the UTC day).
    return d.getTime() > now.getTime() ? new Date(now.getTime() - 60_000) : d
  }
  const dayOf = (daysAgo: number) => {
    const d = new Date(now.getTime() - daysAgo * DAY_MS)
    return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()))
  }

  const assignments = DEMO_ASSIGNMENTS.map((a) => ({
    ...a,
    dueDate: at(a.dueDaysAgo, 23),
    createdAt: at(a.createdDaysAgo, 15),
  }))
  // A due date "23:00, N days ago" for a negative N is in the future: keep it.
  for (const a of assignments) {
    if (a.dueDaysAgo < 0) {
      const d = new Date(now.getTime() - a.dueDaysAgo * DAY_MS)
      d.setUTCHours(23, 0, 0, 0)
      a.dueDate = d
    }
  }

  const competitions = DEMO_COMPETITIONS.map((c) => {
    const start = new Date(now.getTime() - c.scheduledDaysAgo * DAY_MS)
    start.setUTCHours(15, 0, 0, 0)
    return { ...c, scheduledAt: start, endsAt: new Date(start.getTime() + c.durationSec * 1000) }
  })

  const students: DemoStudentPlan[] = DEMO_ROSTER.map((entry, index) => {
    const rand = seededRandom(seed + index * 7919)
    const { archetype, skill } = entry
    const lastDaysAgo = lastActiveDaysAgo(archetype, rand)
    const joinedAt = at(DEMO_JOINED_DAYS_AGO, 14)

    const topicProgress: DemoTopicProgress[] = []
    const exitQuizzes: DemoExitQuiz[] = []
    const studyDays = new Set<number>()
    const quizDays = new Set<number>()
    // Score per topic, for lesson-assignment grades.
    const topicScore = new Map<string, number>()

    if (lastDaysAgo !== null) {
      DEMO_TOPICS.forEach((topic, i) => {
        const studiedDaysAgo = topicTaughtDaysAgo(i) - studyLag(archetype, rand)
        if (studiedDaysAgo < lastDaysAgo) return // after they stopped (or not yet)
        // The newest topic a student has reached is still in progress.
        const isNewest = studiedDaysAgo - lastDaysAgo < 3 && i >= DEMO_TOPICS.length - 2
        studyDays.add(studiedDaysAgo)
        if (isNewest) {
          topicProgress.push({
            topicSlug: topic.slug,
            status: 'IN_PROGRESS',
            masteryLevel: Math.round(clamp(skill * 0.5, 0, 1) * 100) / 100,
            timeSpent: 600 + Math.floor(rand() * 900),
            lastAccessed: at(studiedDaysAgo, 18),
            completedAt: null,
          })
          return
        }
        const weak = archetype === 'struggling' && DEMO_WEAK_TOPICS.includes(topic.slug)
        const raw = weak ? 0.4 + rand() * 0.2 : clamp(skill + (rand() * 0.2 - 0.12), 0.3, 1)
        const score = Math.round(raw * EXIT_QUIZ_QUESTIONS)
        const passed = score >= Math.ceil(PASS_FRACTION * EXIT_QUIZ_QUESTIONS)
        const quizDaysAgo = Math.max(lastDaysAgo, studiedDaysAgo - 1)
        quizDays.add(quizDaysAgo)
        const completedAt = at(quizDaysAgo, 19)
        const timeSpent = 420 + Math.floor(rand() * 360)
        exitQuizzes.push({
          topicSlug: topic.slug,
          score,
          totalQuestions: EXIT_QUIZ_QUESTIONS,
          passed,
          mustRedoUnit: score < 5,
          startedAt: new Date(completedAt.getTime() - timeSpent * 1000),
          completedAt,
          timeSpent,
        })
        topicScore.set(topic.slug, score / EXIT_QUIZ_QUESTIONS)
        topicProgress.push({
          topicSlug: topic.slug,
          status: passed ? 'COMPLETED' : 'IN_PROGRESS',
          masteryLevel: score / EXIT_QUIZ_QUESTIONS,
          timeSpent: 1500 + Math.floor(rand() * 1500),
          lastAccessed: completedAt,
          completedAt: passed ? completedAt : null,
        })
      })
    }

    // Flashcards over the last two weeks while the student was still active.
    const flashcardDays: DemoStudentPlan['flashcardDays'] = []
    if (lastDaysAgo !== null) {
      const p = archetype === 'strong' ? 0.85 : archetype === 'struggling' ? 0.35 : 0.6
      for (let d = 27; d >= lastDaysAgo; d--) {
        if (d === lastDaysAgo || rand() < p) {
          const reviews = 10 + Math.floor(rand() * (archetype === 'strong' ? 60 : 35))
          flashcardDays.push({ day: dayOf(d), reviews, newCards: Math.min(reviews, 5 + Math.floor(rand() * 10)) })
        }
      }
    }

    // Active study time, one row per (day, surface).
    const activeTime: DemoStudentPlan['activeTime'] = []
    for (const d of [...studyDays].sort((a, b) => b - a)) {
      activeTime.push({ day: dayOf(d), surface: 'LESSON', seconds: 1200 + Math.floor(rand() * 1500) })
    }
    for (const d of [...quizDays].sort((a, b) => b - a)) {
      activeTime.push({ day: dayOf(d), surface: 'EXIT_QUIZ', seconds: 360 + Math.floor(rand() * 420) })
    }
    for (const f of flashcardDays) {
      activeTime.push({ day: f.day, surface: 'FLASHCARDS', seconds: f.reviews * (6 + Math.floor(rand() * 5)) })
    }

    // Assignment submissions (one row per student per assignment, like the
    // real assignments route creates).
    const submissions: DemoSubmission[] = assignments.map((a) => {
      const none: DemoSubmission = {
        assignmentKey: a.key, status: 'NOT_STARTED', score: null, attempts: 0, timeSpent: 0, startedAt: null, completedAt: null,
      }
      if (lastDaysAgo === null) return none
      if (archetype === 'skipper' && a.type === 'QUIZ') return none
      const upcoming = a.dueDaysAgo < 0
      // Finished a few days before the due date, never after they went quiet.
      const doneDaysAgo = upcoming
        ? Math.max(lastDaysAgo, a.createdDaysAgo - 1 - Math.floor(rand() * 2))
        : a.dueDaysAgo + Math.floor(rand() * 3)
      if (doneDaysAgo < lastDaysAgo) return none
      if (upcoming) {
        // Only the strong students have finished work that isn't due yet.
        if (a.key === 'a5' && archetype === 'strong') {
          // fall through to a completed row below
        } else if (a.key === 'a5' && (archetype === 'steady' || archetype === 'skipper') && rand() < 0.6) {
          const startedAt = at(lastDaysAgo, 18)
          return { ...none, status: 'IN_PROGRESS', attempts: 0, timeSpent: 300 + Math.floor(rand() * 600), startedAt }
        } else {
          return none
        }
      }
      let score: number
      if (a.type === 'QUIZ') {
        score = archetype === 'struggling'
          ? 0.55 + rand() * 0.15
          : clamp(skill + (rand() * 0.14 - 0.08), 0.5, 1)
      } else {
        const scores = a.topicSlugs.map((s) => topicScore.get(s)).filter((s): s is number => s !== undefined)
        score = scores.length > 0
          ? scores.reduce((x, y) => x + y, 0) / scores.length
          : clamp(skill + (rand() * 0.1 - 0.05), 0.5, 1)
      }
      score = Math.round(score * 100) / 100
      const completedAt = at(doneDaysAgo, 20)
      const timeSpent = (a.type === 'QUIZ' ? 900 : 2400) + Math.floor(rand() * 900)
      return {
        assignmentKey: a.key,
        status: 'COMPLETED',
        score,
        attempts: score < a.requiredScore && a.maxAttempts > 1 ? 2 : 1,
        timeSpent,
        startedAt: new Date(completedAt.getTime() - timeSpent * 1000),
        completedAt,
      }
    })

    const lastActiveAt = lastDaysAgo === null ? null : at(lastDaysAgo, 19)
    let streak: DemoStudentPlan['streak'] = null
    if (lastActiveAt) {
      const current =
        archetype === 'strong' ? 9 + Math.floor(rand() * 7)
        : archetype === 'steady' || archetype === 'skipper' ? 2 + Math.floor(rand() * 4)
        : archetype === 'struggling' ? Math.floor(rand() * 2)
        : 0
      streak = { current, longest: Math.max(current, 4 + Math.floor(rand() * 14)), lastActiveDate: lastActiveAt }
    }

    return {
      index,
      name: entry.name,
      archetype,
      joinedAt,
      lastActiveAt,
      streak,
      topicProgress,
      exitQuizzes,
      flashcardDays,
      activeTime,
      submissions,
    }
  })

  return { students, assignments, competitions }
}
