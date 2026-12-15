'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { ArrowRight, ClipboardCheck, Layers, ListChecks, SlidersHorizontal, Timer } from 'lucide-react'
import { formatTimeUntil } from '@/lib/format-due-time'
import { studyPlanTopicHref } from '@/lib/dashboard-next-step'
import { courseDiagnosticForKey } from '@/lib/student-courses'
import { TOPIC_CLEAR_PERCENT } from '@/lib/mastery'
import { AP_CYCLE_TEST_NAME, unitTestIsNextStep, unitTestName } from '@/lib/unit-test-courses'
import type { PlanTopic } from '@/components/StudyPlanNextUp'
import HelpLink, { HELP_ARTICLES } from '@/components/HelpLink'
import FullLengthProgress from '@/components/FullLengthProgress'
import ExamGoalCard from '@/components/ExamGoalCard'
import ReviewTopicRow, { type ReviewTopicView } from '@/components/mcat/ReviewTopicRow'
import { isFullLengthCourse } from '@/lib/full-length-progress'
import { mistakesHref, qbankHref, toolCourseFor, type ToolCourse } from '@/lib/question-tool-courses'
import { apExamCountdownLabel, apExamWeekLinks, apNextStepModeForDays } from '@/lib/ap-next-step'

/** The hub's mistake-log / question-bank course: MCAT, SAT or an AP course (ACT links them from its own page). */
const hubToolCourse = (courseKey: string, courseSlug?: string): ToolCourse | null =>
  courseKey === 'act' ? null : toolCourseFor(courseKey, courseSlug)

type PlanTopicStatus = PlanTopic & {
  priority?: 'high' | 'medium' | 'low'
  topicPath: string
  bestExitScorePercent?: number | null
}

export type PlanStatus = {
  hasDiagnostic: boolean
  canRetakeDiagnostic: boolean
  requiredScorePercent: number
  recommendedTopics: PlanTopicStatus[]
  pendingTopics: PlanTopicStatus[]
  /** 'hard' when the plan comes from a hard-track module (SAT 700-800 path). */
  planSource?: 'regular' | 'hard' | 'core-skills'
  /** The cycle's unit test (src/lib/unit-test-courses.ts). */
  unitTest?: { available?: boolean; passed: boolean; path: string; questionCount: number; passPercent: number; attempts: number; inProgressId?: string | null; locksDiagnostic?: boolean; testName?: string } | null
  /** AP track courses (src/lib/ap-track.ts): the student's difficulty track. */
  apTrack?: { track: 'foundation' | 'regular' | 'five'; label: string; explanation: string } | null
  /** DB course slug, when the payload carries it. */
  courseSlug?: string | null
  /** AP (plan-status): the latest sitting's estimated score and 1–5 band, and days to the course's exam (src/lib/ap-next-step.ts). */
  estimatedScore?: number | null
  scoreRange?: { low: number; high: number } | null
  examDaysLeft?: number | null
  /** MCAT plan rules v2: optional review item after the topics; never blocks the gate. */
  reviewTopic?: ReviewTopicView | null
}

type FlashcardStats = {
  due: number
  dueLaterToday: number
  nextDueAt: string | null
}

/**
 * Static Tailwind class sets per accent (no dynamic class names). `accent` is
 * the site theme (accent tokens); SAT and MCAT keep their identity colors.
 */
const ACCENTS = {
  accent: {
    cardBorder: 'border-accent-light dark:border-accent-hover',
    cardHover: 'hover:border-accent-muted dark:hover:border-accent',
    cta: 'bg-accent hover:bg-accent-hover',
    rowHover: 'hover:border-accent-muted hover:bg-accent-subtle/50 dark:hover:border-accent dark:hover:bg-accent-light/10',
    todo: 'text-accent-hover dark:text-accent-muted',
  },
  purple: {
    cardBorder: 'border-purple-300 dark:border-purple-700',
    cardHover: 'hover:border-purple-400 dark:hover:border-purple-500',
    cta: 'bg-purple-600 hover:bg-purple-700',
    rowHover: 'hover:border-purple-300 hover:bg-purple-50/50 dark:hover:border-purple-500 dark:hover:bg-purple-900/10',
    todo: 'text-purple-700 dark:text-purple-400',
  },
  emerald: {
    cardBorder: 'border-emerald-300 dark:border-emerald-700',
    cardHover: 'hover:border-emerald-400 dark:hover:border-emerald-500',
    cta: 'bg-emerald-600 hover:bg-emerald-700',
    rowHover: 'hover:border-emerald-300 hover:bg-emerald-50/50 dark:hover:border-emerald-500 dark:hover:bg-emerald-900/10',
    todo: 'text-emerald-700 dark:text-emerald-400',
  },
} as const

export type CourseStudyPlanAccent = keyof typeof ACCENTS

/** Courses with their own richer plan endpoint (the SAT track system, MCAT study surfaces). */
const DEDICATED_PLAN: Record<string, { endpoint: string; accent: CourseStudyPlanAccent }> = {
  sat: { endpoint: '/api/sat-diagnostic/plan-status', accent: 'purple' },
  mcat: { endpoint: '/api/mcat-diagnostic/plan-status', accent: 'emerald' },
}

interface GenericPlan {
  courseKey?: string
  courseSlug?: string | null
  canRetakeDiagnostic?: boolean
  unitTest?: PlanStatus['unitTest']
  requiredScorePercent?: number
  topics?: PlanTopicStatus[]
  apTrack?: PlanStatus['apTrack']
  estimatedScore?: number | null
  scoreRange?: { low: number; high: number } | null
  examDaysLeft?: number | null
}

/** One course's plan from the generic /api/study-plan/plan-status payload. */
export function planFromGenericPayload(body: unknown, courseKey: string): PlanStatus | null {
  const plans = (body as { plans?: GenericPlan[] } | null)?.plans
  if (!Array.isArray(plans)) return null
  const plan = plans.find((p) => p?.courseKey === courseKey)
  if (!plan || !Array.isArray(plan.topics) || plan.topics.length === 0) return null
  const topics = plan.topics
  return {
    hasDiagnostic: true,
    canRetakeDiagnostic: plan.canRetakeDiagnostic !== false,
    requiredScorePercent: plan.requiredScorePercent ?? TOPIC_CLEAR_PERCENT,
    recommendedTopics: topics,
    pendingTopics: topics.filter((t) => !t.isSatisfied),
    unitTest: plan.unitTest ?? null,
    apTrack: plan.apTrack ?? null,
    courseSlug: plan.courseSlug ?? null,
    estimatedScore: plan.estimatedScore ?? null,
    scoreRange: plan.scoreRange ?? null,
    examDaysLeft: plan.examDaysLeft ?? null,
  }
}

/**
 * A step that follows the plan's topics (the unit test, the next diagnostic):
 * a link when it is the step to do, plain text while it is still ahead.
 */
function PlanStepRow({
  icon,
  name,
  state,
  doneLabel,
  laterLabel,
  href,
  rowHover,
  todo,
  testId,
}: {
  icon: string
  name: string
  state: 'done' | 'todo' | 'later'
  doneLabel: string
  laterLabel: string
  href: string
  rowHover: string
  todo: string
  testId: string
}) {
  const inner = (
    <>
      <div className="flex items-center gap-3">
        <span className="text-lg" aria-hidden>{state === 'done' ? '✅' : icon}</span>
        <span className={`font-medium ${state === 'done' ? 'text-green-900 dark:text-green-300' : state === 'later' ? 'text-gray-500 dark:text-gray-400' : 'text-gray-900 dark:text-gray-100'}`}>
          {name}
        </span>
      </div>
      <span className={`shrink-0 text-sm font-semibold ${state === 'done' ? 'text-green-700 dark:text-green-400' : state === 'later' ? 'font-normal text-gray-500 dark:text-gray-400' : todo}`}>
        {state === 'done' ? doneLabel : state === 'later' ? laterLabel : 'To do →'}
      </span>
    </>
  )
  const base = 'flex items-center justify-between gap-3 rounded-xl border px-4 py-3'
  return (
    <li data-testid={testId} data-state={state}>
      {state === 'todo' ? (
        <Link href={href} className={`${base} transition border-gray-200 dark:border-gray-600 ${rowHover}`}>{inner}</Link>
      ) : (
        <div className={`${base} ${state === 'done' ? 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20' : 'border-dashed border-gray-200 dark:border-gray-700'}`}>{inner}</div>
      )}
    </li>
  )
}

interface CourseStudyPlanProps {
  /** CLASS_PLAN_COURSES key (e.g. 'calcab', 'sat') — plan-status's `courseKey`. */
  courseKey: string
  /** Short label in student-facing copy; defaults to the course's plan label. */
  courseLabel?: string
  /** DB course slug for the flashcards-due line (e.g. 'sat-prep'). */
  courseSlug?: string
  /** Diagnostic page; defaults to the course's diagnostic route. */
  diagnosticHref?: string
  accent?: CourseStudyPlanAccent
  /** Wrapper classes; defaults to a page-width container for hub pages. */
  className?: string
  /** Leave out the mistake-log and practice-set rows: the page lists them itself (the MCAT home's Practice and Track groups). */
  hideToolLinks?: boolean
}

/**
 * A course page's one "Start here" block, plus the personalized study plan.
 *
 * - Signed out, or no diagnostic yet: take the free diagnostic.
 * - A plan: the next topic to clear (one button), cards due, and the plan.
 * - Every topic cleared: retake the diagnostic.
 *
 * Client-only data (fetched after mount), so hub pages stay static: the
 * server render is always the signed-out version.
 */
export default function CourseStudyPlan({
  courseKey,
  courseLabel,
  courseSlug,
  diagnosticHref,
  accent,
  className = 'container pb-8',
  hideToolLinks = false,
}: CourseStudyPlanProps) {
  const { status } = useSession()
  const [plan, setPlan] = useState<PlanStatus | null>(null)
  const [cards, setCards] = useState<FlashcardStats | null>(null)
  const [loaded, setLoaded] = useState(false)

  const course = courseDiagnosticForKey(courseKey)
  const label = courseLabel ?? course?.label ?? 'this course'
  const diagHref = diagnosticHref ?? course?.diagnosticHref ?? '/topics'
  const gated = course?.gated === true
  const dedicated = DEDICATED_PLAN[courseKey]
  const a = ACCENTS[accent ?? dedicated?.accent ?? 'accent']

  useEffect(() => {
    if (status !== 'authenticated') return
    let cancelled = false
    if (courseSlug) {
      fetch(`/api/flashcards/review?courseSlug=${encodeURIComponent(courseSlug)}&tzOffset=${new Date().getTimezoneOffset()}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => { if (!cancelled && d?.stats) setCards(d.stats) })
        .catch(() => {})
    }
    fetch(dedicated?.endpoint ?? '/api/study-plan/plan-status')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (cancelled || !d) return
        setPlan(dedicated ? (d as PlanStatus) : planFromGenericPayload(d, courseKey))
      })
      .catch(() => {})
      .finally(() => { if (!cancelled) setLoaded(true) })
    return () => { cancelled = true }
  }, [status, courseSlug, courseKey, dedicated])

  const hasPlan = !!plan?.hasDiagnostic && (plan?.recommendedTopics?.length ?? 0) > 0
  const pending = hasPlan ? plan!.recommendedTopics.filter((t) => !t.isSatisfied) : []
  const allDone = hasPlan && pending.length === 0
  const nextTopic = pending[0] ?? null
  const cleared = hasPlan ? plan!.recommendedTopics.length - pending.length : 0
  const clearPercent = plan?.requiredScorePercent ?? TOPIC_CLEAR_PERCENT

  // Exam-aware AP next step (src/lib/ap-next-step.ts): the same mode as the
  // results screen and the dashboard, from the plan-status payload.
  const cram = hasPlan ? apExamWeekLinks(plan?.courseSlug ?? courseSlug, courseKey) : null
  const apDecision = hasPlan && cram ? apNextStepModeForDays(plan!.examDaysLeft, { estimatedScore: plan!.estimatedScore, scoreRange: plan!.scoreRange }) : null
  const apMode = apDecision?.mode ?? 'plan'
  const examChip = apExamCountdownLabel(apDecision?.daysToExam)
  const examChipEl = examChip ? (
    <span className="ml-2 rounded-full bg-accent-subtle px-2 py-0.5 text-[11px] font-bold normal-case tracking-normal text-accent-hover dark:bg-accent-light/20 dark:text-accent-muted" data-testid="hub-exam-chip">
      {examChip}
    </span>
  ) : null

  // Signed in and still fetching: hold the space instead of flashing the
  // "take the diagnostic" pitch at a student who already has a plan.
  const checking = status === 'authenticated' && !loaded

  return (
    <section className={className} aria-labelledby={`start-here-${courseKey}`}>
      <div className="mx-auto max-w-5xl space-y-4">
        {/* ── Start here: the one next step on this course ── */}
        <div className={`rounded-2xl border-2 bg-white p-6 shadow-sm dark:bg-gray-800 ${a.cardBorder}`}>
          <p id={`start-here-${courseKey}`} className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            Start here{examChipEl}
          </p>
          {checking ? (
            <div className="mt-2 animate-pulse space-y-2" aria-busy="true">
              <div className="h-6 w-2/3 rounded bg-gray-200 dark:bg-gray-700" />
              <div className="h-4 w-1/2 rounded bg-gray-200 dark:bg-gray-700" />
              <div className="h-10 w-48 rounded-lg bg-gray-200 dark:bg-gray-700" />
            </div>
          ) : hasPlan && apMode === 'exam-week' && cram ? (
            <div data-testid="hub-mode-exam-week">
              <h2 className="mt-1 flex items-center gap-2 text-xl font-bold text-gray-900 dark:text-white">
                <Timer className="h-5 w-5 shrink-0 text-accent" aria-hidden />
                {examChip} — do these three things
              </h2>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                With the {label} exam this close, reviewing and timed practice beat starting a new lesson. Your topic plan is below if you have more time.
              </p>
              <ol className="mt-4 space-y-3">
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-subtle text-xs font-bold text-accent-hover dark:bg-accent-light/20 dark:text-accent-muted">1</span>
                  <Link href={cram.flashcards} className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition ${a.cta}`}>
                    <Layers className="h-4 w-4" aria-hidden /> Review high-yield flashcards <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-subtle text-xs font-bold text-accent-hover dark:bg-accent-light/20 dark:text-accent-muted">2</span>
                  <Link href={cram.practice} className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
                    <ClipboardCheck className="h-4 w-4" aria-hidden /> Take a timed {label} practice exam
                  </Link>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-subtle text-xs font-bold text-accent-hover dark:bg-accent-light/20 dark:text-accent-muted">3</span>
                  <Link href={cram.mistakes} className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
                    <ListChecks className="h-4 w-4" aria-hidden /> Review every mistake
                  </Link>
                </li>
              </ol>
            </div>
          ) : nextTopic && apMode === 'confirm-5' && cram ? (
            <div data-testid="hub-mode-confirm-5">
              <h2 className="mt-1 text-xl font-bold text-gray-900 dark:text-white">You&apos;re on track for a 5 — confirm it with a full practice exam</h2>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                Your last {label} diagnostic estimated a 5. A full-length practice exam under real timing confirms it and shows anything left to fix.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                <Link href={cram.practice} className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition ${a.cta}`}>
                  <ClipboardCheck className="h-4 w-4" aria-hidden /> Take a practice exam <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link href={studyPlanTopicHref(nextTopic, courseKey)} className="text-sm font-semibold text-accent hover:underline">
                  Start {nextTopic.name} →
                </Link>
              </div>
            </div>
          ) : nextTopic ? (
            <>
              <h2 className="mt-1 text-xl font-bold text-gray-900 dark:text-white">Next topic: {nextTopic.name}</h2>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                From your {label} study plan ({cleared} of {plan!.recommendedTopics.length} cleared). Score {clearPercent}% on its exit quiz to clear it.
                <HelpLink article={HELP_ARTICLES.whatClearedMeans} label="What does cleared mean?" className="ml-1" />
              </p>
              <Link
                href={studyPlanTopicHref(nextTopic, courseKey)}
                className={`mt-4 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition ${a.cta}`}
              >
                Start this topic <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </>
          ) : allDone && plan?.unitTest && unitTestIsNextStep(plan.unitTest, plan.canRetakeDiagnostic, { requireAvailable: false }) ? (
            <>
              <h2 className="mt-1 text-xl font-bold text-gray-900 dark:text-white">📝 Every topic cleared — take your {unitTestName(plan.unitTest)}</h2>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                A {plan.unitTest.questionCount}-question test on your study-plan topics.{' '}
                {plan.unitTest.testName === AP_CYCLE_TEST_NAME && 'It mixes every topic your diagnostic recommended (not one course unit, like the unit tests). '}
                {plan.unitTest.locksDiagnostic !== false
                  ? `Score ${plan.unitTest.passPercent}% or better to unlock your next ${label} diagnostic.`
                  : `Score ${plan.unitTest.passPercent}% or better to finish this cycle, then retake the ${label} diagnostic to see your growth.`}
              </p>
              <Link
                href={plan.unitTest.path}
                className={`mt-4 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition ${a.cta}`}
              >
                {plan.unitTest.inProgressId ? 'Resume' : plan.unitTest.attempts > 0 ? 'Retake' : 'Take'} the {unitTestName(plan.unitTest)} <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </>
          ) : allDone ? (
            <>
              <h2 className="mt-1 text-xl font-bold text-gray-900 dark:text-white">🎉 Every topic in your study plan is cleared</h2>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                Retake the {label} diagnostic to see your growth and get a new plan.
              </p>
              <Link
                href={diagHref}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
              >
                Retake the diagnostic <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </>
          ) : (
            <>
              <h2 className="mt-1 text-xl font-bold text-gray-900 dark:text-white">Take the free {label} diagnostic</h2>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                It finds what you already know and builds your study plan: the topics to clear first, each a short lesson plus an exit quiz.
                <HelpLink article={HELP_ARTICLES.diagnosticsAndStudyPlans} label="How diagnostics and study plans work" className="ml-1" />
              </p>
              <Link
                href={diagHref}
                className={`mt-4 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition ${a.cta}`}
              >
                Take the free diagnostic <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </>
          )}
        </div>

        {/* Flashcards due in this course */}
        {cards && cards.due > 0 && (
          <Link
            href="/flashcards/review"
            className={`flex items-center justify-between gap-4 rounded-2xl border-2 bg-white p-5 shadow-sm transition hover:shadow-md dark:bg-gray-800 ${a.cardBorder} ${a.cardHover}`}
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl" aria-hidden>🃏</span>
              <div>
                <div className="text-lg font-bold text-gray-900 dark:text-white">
                  {cards.due} {label} flashcard{cards.due === 1 ? '' : 's'} due now
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Review them before new material — a few minutes keeps them from piling up.
                </div>
              </div>
            </div>
            <span className={`shrink-0 rounded-lg px-4 py-2 text-sm font-semibold text-white ${a.cta}`}>
              Review now →
            </span>
          </Link>
        )}
        {cards && cards.due === 0 && cards.dueLaterToday > 0 && (
          <div className="flex items-center gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-600/60 dark:bg-amber-900/20 dark:text-amber-300">
            <span className="text-xl" aria-hidden>⏳</span>
            <span>
              Flashcards: caught up for now — {cards.dueLaterToday} card{cards.dueLaterToday === 1 ? '' : 's'} return{cards.dueLaterToday === 1 ? 's' : ''} later today
              {cards.nextDueAt ? ` (next one ${formatTimeUntil(cards.nextDueAt)})` : ''}.
            </span>
          </div>
        )}

        {/* How close they are to their next full-length (MCAT 4 cycles, SAT and every AP course 2;
            isFullLengthCourse covers the AP class-plan keys, full-length = the AP practice exam) */}
        {status === 'authenticated' && loaded && isFullLengthCourse(courseKey) && (
          <FullLengthProgress course={courseKey} />
        )}

        {/* Target score (and schools) against the latest full-length score (AP: a 1–5 goal, no schools) */}
        {status === 'authenticated' && loaded && isFullLengthCourse(courseKey) && (
          <ExamGoalCard course={courseKey} />
        )}

        {/* Missed and flagged questions, until answered correctly twice (MCAT, SAT, every AP course) */}
        {!hideToolLinks && status === 'authenticated' && loaded && hubToolCourse(courseKey, courseSlug) && (
          <Link
            href={mistakesHref(hubToolCourse(courseKey, courseSlug)!)}
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 transition hover:border-accent-muted hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
          >
            <ListChecks className="h-4 w-4 shrink-0 text-accent" aria-hidden />
            <span className="font-medium">Your mistake log</span>
            <span className="hidden text-gray-500 sm:inline dark:text-gray-400">· questions you missed or flagged, ready to re-quiz</span>
            <ArrowRight className="ml-auto h-4 w-4 shrink-0" aria-hidden />
          </Link>
        )}

        {/* Custom question bank: pick sections (AP: units), topics, difficulty, timed or tutor (MCAT, SAT, every AP course) */}
        {!hideToolLinks && status === 'authenticated' && loaded && hubToolCourse(courseKey, courseSlug) && (
          <Link
            href={qbankHref(hubToolCourse(courseKey, courseSlug)!)}
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 transition hover:border-accent-muted hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
          >
            <SlidersHorizontal className="h-4 w-4 shrink-0 text-accent" aria-hidden />
            <span className="font-medium">Build a practice set</span>
            <span className="hidden text-gray-500 sm:inline dark:text-gray-400">· your sections, topics and difficulty, timed or tutor</span>
            <ArrowRight className="ml-auto h-4 w-4 shrink-0" aria-hidden />
          </Link>
        )}

        {/* The study plan from the last diagnostic */}
        {hasPlan && (
          <div className={`rounded-2xl border-2 bg-white p-6 shadow-sm dark:bg-gray-800 ${a.cardBorder}`}>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Your {label} study plan{examChipEl}
              </h2>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {plan!.planSource === 'hard'
                  ? 'From your last hard module'
                  : plan!.planSource === 'core-skills'
                    ? 'Core Skills — start here'
                    : 'From your last diagnostic'} · {cleared} of {plan!.recommendedTopics.length} cleared
              </span>
            </div>
            {plan!.apTrack && (
              <p className="-mt-2 mb-4 text-sm text-gray-600 dark:text-gray-400">
                <span className="mr-2 rounded-full bg-accent-subtle px-2 py-0.5 text-xs font-semibold text-accent-hover dark:bg-accent-light/20 dark:text-accent-muted">
                  {plan!.apTrack.label}
                </span>
                {plan!.apTrack.explanation}
              </p>
            )}
            <ul className="space-y-2">
              {plan!.recommendedTopics.map((topic) => (
                <li key={topic.slug}>
                  <Link
                    href={studyPlanTopicHref(topic, courseKey)}
                    className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 transition ${
                      topic.isSatisfied
                        ? 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20'
                        : `border-gray-200 dark:border-gray-600 ${a.rowHover}`
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg" aria-hidden>{topic.isSatisfied ? '✅' : '📘'}</span>
                      <span className={`font-medium ${topic.isSatisfied ? 'text-green-900 line-through decoration-green-700/40 dark:text-green-300' : 'text-gray-900 dark:text-gray-100'}`}>
                        {topic.name}
                      </span>
                      {topic.priority === 'high' && !topic.isSatisfied && (
                        <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-700 dark:bg-red-900/40 dark:text-red-300">
                          High priority
                        </span>
                      )}
                    </div>
                    <span className={`shrink-0 text-sm font-semibold ${topic.isSatisfied ? 'text-green-700 dark:text-green-400' : a.todo}`}>
                      {topic.isSatisfied ? 'Cleared' : 'To do →'}
                    </span>
                  </Link>
                </li>
              ))}
              {plan!.reviewTopic && (
                <li>
                  <ReviewTopicRow topic={plan!.reviewTopic} />
                </li>
              )}
              {/* After the topics: the unit test, then the next diagnostic, so the whole loop is on the page. */}
              {plan!.unitTest && (
                <PlanStepRow
                  icon="📝"
                  name={`${unitTestName(plan!.unitTest)[0].toUpperCase()}${unitTestName(plan!.unitTest).slice(1)} (${plan!.unitTest.questionCount} questions)`}
                  state={plan!.unitTest.passed ? 'done' : allDone ? 'todo' : 'later'}
                  doneLabel="Passed"
                  laterLabel="After your topics"
                  href={plan!.unitTest.path}
                  rowHover={a.rowHover}
                  todo={a.todo}
                  testId="plan-step-unit-test"
                />
              )}
              <PlanStepRow
                icon="🩺"
                name={`Next ${label} diagnostic`}
                state={allDone && !unitTestIsNextStep(plan!.unitTest, plan!.canRetakeDiagnostic, { requireAvailable: false }) ? 'todo' : 'later'}
                doneLabel=""
                laterLabel={plan!.unitTest && !plan!.unitTest.passed ? `After the ${unitTestName(plan!.unitTest)}` : 'After your topics'}
                href={diagHref}
                rowHover={a.rowHover}
                todo={a.todo}
                testId="plan-step-diagnostic"
              />
            </ul>
            {!allDone && (
              <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">
                Clear a topic by scoring {clearPercent}% or better on its exit quiz (or by testing out on its entrance quiz).{' '}
                {gated
                  ? plan?.unitTest
                    ? `Clear them all, then pass a ${plan.unitTest.questionCount}-question ${unitTestName(plan.unitTest)} on them, to unlock your next diagnostic.`
                    : 'Clear them all to unlock your next diagnostic.'
                  : plan?.unitTest
                  ? `When you've cleared them all, take a ${plan.unitTest.questionCount}-question ${unitTestName(plan.unitTest)} on them, then retake the diagnostic to see your growth and get a new plan.`
                  : "When you've cleared them all, retake the diagnostic to see your growth and get a new plan."}
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
