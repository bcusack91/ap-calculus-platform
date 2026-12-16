/**
 * The dashboard's ONE "Your next step" — which single action a student should
 * take right now, and the "Continue where you left off" topic beside it.
 *
 * Priority (owner rule, UX plan Phase 2):
 *   1. a pending teacher assignment
 *   2. a pending class diagnostic
 *   3. flashcards due today
 *   4. the next uncleared topic in the student's diagnostic study plan
 *      (once every plan topic is cleared: the cycle's unit test if it is
 *      still to pass — MCAT requires it, SAT/ACT recommend it — otherwise
 *      the diagnostic retake)
 *   5. no diagnostic yet: the free diagnostic for their course
 *      (a course without one: keep going in that course / the onboarding
 *      topic; nothing known: choose a course)
 *
 * AP plans are exam-aware (src/lib/ap-next-step.ts, Phase 3 W4): within 21
 * days of the course's exam, step 4 becomes the cram path (high-yield
 * flashcards → timed practice exam → mistake log) whether or not topics are
 * pending; an estimated 5 before that gets "confirm it with a practice
 * exam" with the next topic secondary. Steps 1–3 (class work, due cards)
 * still come first.
 *
 * Pure so it can be unit-tested; the dashboard page feeds it what it fetched.
 */

import { pickNextPendingTopic, studyPlanTopicHref, type PlanTopic } from '@/components/StudyPlanNextUp'

// ONE helper links a plan topic everywhere (dashboard, course hub, the
// post-completion panel): it lives beside the panel; re-exported so existing
// imports keep working.
export { studyPlanTopicHref }
import { TOPIC_CLEAR_PERCENT } from '@/lib/mastery'
import { isHiddenTopicSlug } from '@/lib/legacy-topic-redirects'
import { unitTestIsNextStep, unitTestName } from '@/lib/unit-test-courses'
import { aOrAn } from '@/lib/full-length-progress'
import { apExamCountdownLabel, apExamWeekLinks, apNextStepModeForDays, type ApExamWeekLinks } from '@/lib/ap-next-step'

/** The rated review session — the one flashcard destination on the dashboard. */
export const FLASHCARD_REVIEW_HREF = '/flashcards/review'

export interface NextStepPlan {
  courseKey: string
  label: string
  diagnosticRoute: string
  gated?: boolean
  canRetakeDiagnostic?: boolean
  topics: PlanTopic[]
  /** The cycle's unit test (src/lib/unit-test-courses.ts): MCAT, SAT, ACT, and every AP course (its "cycle test"). */
  unitTest?: { available: boolean; passed: boolean; attempts: number; path: string; inProgressId?: string | null; locksDiagnostic?: boolean; testName?: string } | null
  /** Full-length readiness (MCAT, SAT, AP): level 10 = enough cycles done to sit a full-length. */
  fullLength?: { ready: boolean; level: number; href: string; label: string; externalLabel: string; coursePage: string } | null
  /** DB course slug ('ap-chemistry'); the AP cram links need it. */
  courseSlug?: string | null
  /** AP (plan-status): the latest sitting's estimated score and 1–5 band, and days to the course's exam. */
  estimatedScore?: number | null
  scoreRange?: { low: number; high: number } | null
  examDaysLeft?: number | null
}

export interface NextStepClassDiagnostic {
  title: string
  href: string
  classroomName?: string
  dueDate?: string | null
}

export interface NextStepCourse {
  /** CLASS_PLAN_COURSES key, or null for a course with no diagnostic. */
  key: string | null
  label: string
  /** The course's diagnostic, when it has one. */
  diagnosticHref: string | null
  /** The course's page (hub), for a course with no diagnostic. */
  courseHref: string
}

export interface NextStepInput {
  pendingAssignments: number
  classDiagnostics: NextStepClassDiagnostic[]
  dueFlashcards: number
  /** Diagnostic study plans (plan-status); null while loading, and when they couldn't be loaded. */
  plans: NextStepPlan[] | null
  /** The student's chosen / most-studied course, if known. */
  preferredCourse: NextStepCourse | null
  /** Onboarding's first topic, for a student with no course activity yet. */
  firstTopicSlug?: string | null
}

export type NextStep =
  | { kind: 'loading' }
  | { kind: 'assignments'; count: number }
  | { kind: 'class-diagnostic'; diagnostic: NextStepClassDiagnostic; count: number }
  | { kind: 'flashcards'; count: number }
  | { kind: 'plan-topic'; topic: PlanTopic; courseKey: string; planLabel: string; done: number; total: number; examDaysLeft?: number | null }
  | { kind: 'ap-exam-week'; planLabel: string; courseKey: string; days: number; links: ApExamWeekLinks }
  | { kind: 'ap-confirm-5'; planLabel: string; courseKey: string; days: number | null; href: string; topic: PlanTopic }
  | { kind: 'unit-test'; planLabel: string; href: string; attempts: number; resume: boolean; locks: boolean; name: string }
  | { kind: 'full-length'; planLabel: string; href: string; label: string; externalLabel: string; coursePage: string }
  | { kind: 'retake-diagnostic'; planLabel: string; href: string }
  | { kind: 'take-diagnostic'; courseLabel: string; href: string }
  | { kind: 'open-course'; courseLabel: string; href: string }
  | { kind: 'first-topic'; href: string }
  | { kind: 'choose-course' }

/** The AP plan's exam-aware mode and cram links; null for a non-AP plan (no practice exam / mistake log). */
function apPlanMode(plan: NextStepPlan): { mode: 'plan' | 'exam-week' | 'confirm-5'; days: number | null; links: ApExamWeekLinks } | null {
  const links = apExamWeekLinks(plan.courseSlug, plan.courseKey)
  if (!links) return null
  const d = apNextStepModeForDays(plan.examDaysLeft, { estimatedScore: plan.estimatedScore, scoreRange: plan.scoreRange })
  return { mode: d.mode, days: d.daysToExam, links }
}

export function resolveNextStep(input: NextStepInput): NextStep {
  if (input.pendingAssignments > 0) return { kind: 'assignments', count: input.pendingAssignments }
  if (input.classDiagnostics.length > 0) {
    return { kind: 'class-diagnostic', diagnostic: input.classDiagnostics[0], count: input.classDiagnostics.length }
  }
  if (input.dueFlashcards > 0) return { kind: 'flashcards', count: input.dueFlashcards }

  // Never guess "take a diagnostic" before we know whether they have a plan.
  if (input.plans === null) return { kind: 'loading' }

  const plans = input.plans.filter((p) => Array.isArray(p.topics) && p.topics.length > 0)
  if (plans.length > 0) {
    const preferredKey = input.preferredCourse?.key ?? null
    // The preferred course's plan first, then plan-status's order (most
    // pending work first).
    const ordered = [
      ...plans.filter((p) => p.courseKey === preferredKey),
      ...plans.filter((p) => p.courseKey !== preferredKey),
    ]
    for (const plan of ordered) {
      const ap = apPlanMode(plan)
      // Exam week: cram, whether or not plan topics are pending.
      if (ap?.mode === 'exam-week' && ap.days !== null) {
        return { kind: 'ap-exam-week', planLabel: plan.label, courseKey: plan.courseKey, days: ap.days, links: ap.links }
      }
      const next = pickNextPendingTopic(plan.topics)
      if (next) {
        if (ap?.mode === 'confirm-5') {
          return { kind: 'ap-confirm-5', planLabel: plan.label, courseKey: plan.courseKey, days: ap.days, href: ap.links.practice, topic: next }
        }
        const done = plan.topics.filter((t) => t.isSatisfied).length
        return { kind: 'plan-topic', topic: next, courseKey: plan.courseKey, planLabel: plan.label, done, total: plan.topics.length, examDaysLeft: ap?.days ?? null }
      }
    }
    // Every recommended topic is cleared. The cycle ends with its unit test
    // (MCAT: required unless a teacher waived it; SAT/ACT: recommended).
    const plan = ordered[0]
    // Enough complete cycles (MCAT 4, SAT 2): a full-length comes before the
    // next diagnostic — and before the SAT's recommended unit test, since the
    // cycles that got them here are already complete. Encouraged, never
    // locked: the diagnostic stays open.
    if (plan.fullLength?.ready) {
      const fl = plan.fullLength
      return { kind: 'full-length', planLabel: plan.label, href: fl.href, label: fl.label, externalLabel: fl.externalLabel, coursePage: fl.coursePage }
    }
    const unitTest = plan.unitTest
    if (unitTest && unitTestIsNextStep(unitTest, plan.canRetakeDiagnostic)) {
      return {
        kind: 'unit-test',
        planLabel: plan.label,
        href: unitTest.path,
        attempts: unitTest.attempts,
        resume: !!unitTest.inProgressId,
        locks: unitTest.locksDiagnostic !== false,
        name: unitTestName(unitTest),
      }
    }
    return { kind: 'retake-diagnostic', planLabel: plan.label, href: plan.diagnosticRoute }
  }

  const course = input.preferredCourse
  if (course?.diagnosticHref) {
    return { kind: 'take-diagnostic', courseLabel: course.label, href: course.diagnosticHref }
  }
  if (course) return { kind: 'open-course', courseLabel: course.label, href: course.courseHref }
  if (input.firstTopicSlug) return { kind: 'first-topic', href: `/topics/${input.firstTopicSlug}/interactive` }
  return { kind: 'choose-course' }
}

export interface NextStepCopy {
  title: string
  /** One sentence of why. */
  reason: string
  cta: string
  href: string
  /** "Exam in N days" beside the label, for AP plans with a date ahead. */
  chip?: string | null
  /** Text links after the one button (the exam-week card's other two things; confirm-5's topic). */
  secondary?: { label: string; href: string }[]
}

/** The card's text and its one button, for every step but 'loading'. */
export function describeNextStep(step: Exclude<NextStep, { kind: 'loading' }>): NextStepCopy {
  switch (step.kind) {
    case 'assignments':
      return {
        title: `${step.count} assignment${step.count === 1 ? '' : 's'} from your teacher`,
        reason: 'Class work comes first. Your teacher sees it when you finish.',
        cta: 'See your assignments',
        href: '/assignments',
      }
    case 'class-diagnostic': {
      const d = step.diagnostic
      return {
        title: d.classroomName ? `${d.classroomName}: ${d.title}` : d.title,
        reason: 'Your teacher assigned this diagnostic. It shows them what the class needs and builds your study plan.',
        cta: 'Take the diagnostic',
        href: d.href,
      }
    }
    case 'flashcards':
      return {
        title: `${step.count} flashcard${step.count === 1 ? '' : 's'} due today`,
        reason: 'Reviewing cards on the day they are due is what makes them stick. It takes a few minutes.',
        cta: 'Review your flashcards',
        href: FLASHCARD_REVIEW_HREF,
      }
    case 'plan-topic':
      return {
        title: step.topic.name,
        reason: `Next in your ${step.planLabel} study plan (${step.done} of ${step.total} cleared). Score ${TOPIC_CLEAR_PERCENT}% on the exit quiz to clear it.`,
        cta: 'Start this topic',
        href: studyPlanTopicHref(step.topic, step.courseKey),
        chip: apExamCountdownLabel(step.examDaysLeft),
      }
    case 'ap-exam-week':
      return {
        title: `${apExamCountdownLabel(step.days)} — do these three things`,
        reason: `Your ${step.planLabel} exam is ${step.days} day${step.days === 1 ? '' : 's'} away. Reviewing and timed practice beat starting a new lesson now: high-yield flashcards first, then a timed practice exam, then every mistake.`,
        cta: 'Review high-yield flashcards',
        href: step.links.flashcards,
        chip: apExamCountdownLabel(step.days),
        secondary: [
          { label: 'Take a timed practice exam', href: step.links.practice },
          { label: 'Review every mistake', href: step.links.mistakes },
        ],
      }
    case 'ap-confirm-5':
      return {
        title: `You're on track for a 5 in ${step.planLabel}`,
        reason: 'Your diagnostic estimates a 5. Confirm it with a full practice exam under real timing; it shows anything left to fix before the exam.',
        cta: 'Take a practice exam',
        href: step.href,
        chip: apExamCountdownLabel(step.days),
        secondary: [{ label: `Start ${step.topic.name}`, href: studyPlanTopicHref(step.topic, step.courseKey) }],
      }
    case 'unit-test':
      return {
        title: `Pass your ${step.planLabel} ${step.name}`,
        reason: step.locks
          ? step.attempts > 0
            ? `One step left: pass the ${step.name} on your study-plan topics to unlock your next diagnostic. Retakes use new questions.`
            : 'You cleared every topic in your study plan. Pass a 25-question test on them to unlock your next diagnostic.'
          : step.attempts > 0
            ? `Finish this study cycle: pass the ${step.name} on your study-plan topics. Retakes use new questions.`
            : 'You cleared every topic in your study plan. A 25-question test on them shows what stuck before your next diagnostic.',
        cta: `${step.resume ? 'Resume' : step.attempts > 0 ? 'Retake' : 'Take'} the ${step.name}`,
        href: step.href,
      }
    case 'full-length':
      return {
        title: `You're ready for ${aOrAn(step.label)} ${step.label}`,
        reason: `Level 10: you've finished every study cycle before your next full-length. Sit one now to see where you stand, or enter ${aOrAn(step.externalLabel)} ${step.externalLabel} score on your ${step.planLabel} page.`,
        cta: `Take ${aOrAn(step.label)} ${step.label}`,
        href: step.href,
      }
    case 'retake-diagnostic':
      return {
        title: `Retake the ${step.planLabel} diagnostic`,
        reason: 'You cleared every topic in your study plan. A fresh diagnostic shows your growth and builds a new plan.',
        cta: 'Retake the diagnostic',
        href: step.href,
      }
    case 'take-diagnostic':
      return {
        title: `Take your free ${step.courseLabel} diagnostic`,
        reason: 'It finds what you already know and turns the rest into your study plan.',
        cta: 'Start the diagnostic',
        href: step.href,
      }
    case 'open-course':
      return {
        title: `Keep going in ${step.courseLabel}`,
        reason: 'Pick the next topic in your course: a short lesson, then an exit quiz.',
        cta: 'Open your course',
        href: step.href,
      }
    case 'first-topic':
      return {
        title: 'Start your first topic',
        reason: 'Each topic is a short lesson followed by an exit quiz.',
        cta: 'Start the topic',
        href: step.href,
      }
    case 'choose-course':
      return {
        title: 'Choose a course',
        reason: 'Pick what you are studying and take its free diagnostic to get a study plan.',
        cta: 'Choose a course',
        href: '/topics',
      }
  }
}

export interface ContinueActivity {
  topicTitle: string
  topicSlug: string
  courseName: string
  status: string
  masteryLevel: number
}

/**
 * "Continue where you left off": the most recent topic that is NOT already
 * cleared (MASTERED, or satisfied in a study plan) and is not the topic the
 * next-step card already points at. Always opens the interactive lesson, so a
 * retired topic is skipped: its page redirects to a different lesson, and it
 * could never be finished.
 */
export function pickContinueTopic(
  recentActivity: ContinueActivity[],
  clearedSlugs: ReadonlySet<string>,
  excludeSlug?: string | null,
): (ContinueActivity & { href: string }) | null {
  const topic = recentActivity.find(
    (a) => a.status !== 'MASTERED' && !clearedSlugs.has(a.topicSlug) && a.topicSlug !== excludeSlug && !isHiddenTopicSlug(a.topicSlug),
  )
  return topic ? { ...topic, href: `/topics/${topic.topicSlug}/interactive` } : null
}

/**
 * "Welcome" (not "Welcome back") for a student who has never done anything:
 * no topics, no flashcards, no streak day, no diagnostic plan.
 */
export function isFirstVisit(input: {
  topicsStarted: number
  totalFlashcards: number
  longestStreak: number
  hasPlans: boolean
}): boolean {
  return input.topicsStarted === 0 && input.totalFlashcards === 0 && input.longestStreak === 0 && !input.hasPlans
}
