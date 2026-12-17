'use client'

import { useState, useEffect, useRef, Suspense } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { AlertTriangle, BarChart3, BookOpen, HelpCircle, School, Swords, Wrench } from 'lucide-react'
import AvatarDisplay from '@/components/AvatarDisplay'
import { AvatarData } from '@/types/avatar'
import AchievementToast from '@/components/AchievementToast'
import DashboardSkeleton from '@/components/dashboard/DashboardSkeleton'
import DashboardTutorial from '@/components/DashboardTutorial'
import NextStepCard from '@/components/dashboard/NextStepCard'
import ClassMatchBanner from '@/components/competitive/ClassMatchBanner'
import DashboardAlertStrip from '@/components/dashboard/DashboardAlertStrip'
import YourExamsCard, { type YourExamsPlan } from '@/components/dashboard/YourExamsCard'
import TodayStrip from '@/components/dashboard/TodayStrip'
import NewUserPreview from '@/components/dashboard/NewUserPreview'
import AvatarPrompt from '@/components/dashboard/AvatarPrompt'
import { SquadSummaryCard } from '@/components/squads/SquadSummaryCard'
import SeasonBanner from '@/components/SeasonBanner'
import ClassBattlesCard from '@/components/battles/ClassBattlesCard'
import { deckDisplayName, type ContextOption } from '@/components/StudyModeSwitcher'
import {
  isFirstVisit,
  pickContinueTopic,
  resolveNextStep,
  type NextStepClassDiagnostic,
  type NextStepCourse,
} from '@/lib/dashboard-next-step'
import { isFullLengthCourse } from '@/lib/full-length-progress'
import { courseDiagnosticForSlug } from '@/lib/student-courses'
import { getCourseHref } from '@/data/course-metadata'
import { legacyDashboardTabHref } from '@/lib/dashboard-tabs'
import { visiblePlans } from '@/lib/hidden-plans'

interface DashboardData {
  overview: {
    topicsStarted: number
    topicsCompleted: number
    topicsMastered: number
    topicsInProgress: number
    totalTimeSpentMinutes: number
    totalFlashcards: number
    dueFlashcards: number
  }
  streak: {
    current: number
    longest: number
    lastActive: string | null
  }
  /** The student's chosen / most-studied course (for the next step). */
  primaryCourse?: { slug: string; name: string } | null
  recentActivity: {
    topicTitle: string
    topicSlug: string
    courseName: string
    status: string
    masteryLevel: number
    lastAccessed: string
  }[]
}

/** A diagnostic study plan from /api/study-plan/plan-status (one per course with a diagnostic). */
type StudyPlan = YourExamsPlan & {
  gated: boolean
  canRetakeDiagnostic?: boolean
  requiredScorePercent: number
  unitTest?: {
    available: boolean
    passed: boolean
    attempts: number
    path: string
    passPercent: number
    questionCount: number
    inProgressId?: string | null
    locksDiagnostic?: boolean
    testName?: string
  } | null
  courseSlug?: string | null
}

/**
 * The student dashboard (Plan F, Dec 2026): ONE next step, one alert strip,
 * one "Your exams" card, one "Today" row. Charts, achievements and history
 * moved to /progress; schedules, notes, the timer, saved lessons and weekly
 * challenges to /tools. A brand-new student sees only the next step and a
 * preview of what's coming, never a wall of zeros.
 */
function DashboardContent() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const searchParams = useSearchParams()
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [fetchError, setFetchError] = useState(false)
  const [avatarData, setAvatarData] = useState<AvatarData | null>(null)
  const [avatarLoaded, setAvatarLoaded] = useState(false)
  const [pendingAssignments, setPendingAssignments] = useState(0)
  // Pending class diagnostics: an input to the one "Your next step" card.
  const [classDiags, setClassDiags] = useState<(NextStepClassDiagnostic & { id: string })[]>([])
  const [activeDeck, setActiveDeck] = useState<ContextOption | null>(null)
  const [showTutorial, setShowTutorial] = useState(false)
  const [pathTopic, setPathTopic] = useState<string | null>(null)
  const [newAchievements, setNewAchievements] = useState<string[]>([])
  const [streakAtRisk, setStreakAtRisk] = useState(false)
  const [plansLoaded, setPlansLoaded] = useState(false)
  const hiddenSave = useRef<Promise<Response | null>>(Promise.resolve(null))
  const [studyPlans, setStudyPlans] = useState<StudyPlan[]>([])
  // The plan request failed: say so, never guess "take a diagnostic".
  const [plansFailed, setPlansFailed] = useState(false)
  // A dated study cycle exists (self target or teacher due date): the
  // next-step card links the calendar.
  const [hasSchedule, setHasSchedule] = useState(false)

  // The old dashboard tabs moved to their own pages; keep old links working.
  const legacyTab = legacyDashboardTabHref(searchParams.get('tab'))
  useEffect(() => {
    if (legacyTab) router.replace(legacyTab)
  }, [legacyTab, router])

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin?callbackUrl=/dashboard')
      return
    }
    if (status === 'authenticated' && !legacyTab) {
      fetchAll()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status])

  /** Load the study plans. Null (and an error state) when they couldn't be read. */
  const loadPlans = async (): Promise<StudyPlan[] | null> => {
    setPlansFailed(false)
    try {
      const res = await fetch('/api/study-plan/plan-status')
      const d = res.ok ? await res.json() : null
      if (Array.isArray(d?.plans)) {
        setStudyPlans(d.plans)
        setPlansLoaded(true)
        return d.plans
      }
    } catch { /* reported below */ }
    setPlansFailed(true)
    return null
  }

  const fetchAll = async () => {
    const [dashRes, avatarRes, assignRes, onboardRes, classDiagRes] = await Promise.allSettled([
      fetch('/api/dashboard'),
      fetch('/api/user/avatar'),
      fetch('/api/student/assignments'),
      fetch('/api/onboarding'),
      fetch('/api/class-diagnostics/pending', { cache: 'no-store' }),
    ])

    if (dashRes.status === 'fulfilled' && dashRes.value.ok) {
      try {
        setData(await dashRes.value.json())
        setFetchError(false)
      } catch {
        setFetchError(true)
      }
    } else {
      setFetchError(true)
    }
    if (avatarRes.status === 'fulfilled' && avatarRes.value.ok) {
      try {
        const d = await avatarRes.value.json()
        setAvatarData(d.avatarData ?? null)
        setAvatarLoaded(true)
      } catch { /* silent */ }
    }
    if (assignRes.status === 'fulfilled' && assignRes.value.ok) {
      try {
        const d = await assignRes.value.json()
        const pending = (d.assignments || []).filter(
          (a: { submission: { status: string } }) => a.submission.status !== 'COMPLETED'
        ).length
        setPendingAssignments(pending)
      } catch { /* silent */ }
    }
    if (onboardRes.status === 'fulfilled' && onboardRes.value.ok) {
      try {
        const d = await onboardRes.value.json()
        // ?from=onboarding means the user just finished or skipped the wizard:
        // never bounce them straight back (the skip is also saved server-side,
        // this covers a failed save so it can't loop).
        if (!d.hasCompletedOnboarding && searchParams.get('from') !== 'onboarding') {
          router.push('/onboarding')
          return
        }
        if (d.learningPath?.currentTopic) setPathTopic(d.learningPath.currentTopic)
      } catch { /* silent */ }
    }
    if (classDiagRes.status === 'fulfilled' && classDiagRes.value.ok) {
      try {
        const d = await classDiagRes.value.json()
        setClassDiags(Array.isArray(d?.pending) ? d.pending : [])
      } catch { /* silent */ }
    }

    // Core inputs have settled: paint now, fill the rest in after.
    setLoading(false)

    const [planRes, deckRes, streakRes] = await Promise.allSettled([
      loadPlans(),
      fetch('/api/study-context', { cache: 'no-store' }),
      fetch('/api/streak/status'),
    ])
    const loadedPlans = (planRes.status === 'fulfilled' && planRes.value) || []
    try {
      if (deckRes.status === 'fulfilled' && deckRes.value.ok) {
        const d = await deckRes.value.json()
        const active = (d.contexts as ContextOption[] | undefined)?.find((c) => c.key === d.active)
        if (active) setActiveDeck(active)
      }
    } catch { /* silent */ }
    try {
      if (streakRes.status === 'fulfilled' && streakRes.value.ok) {
        const d = await streakRes.value.json()
        setStreakAtRisk(d?.atRisk === true && (d.currentStreak ?? 0) > 0)
      }
    } catch { /* silent */ }
    // A dated study cycle means the calendar has the lessons spaced out.
    if (loadedPlans.some((p) => isFullLengthCourse(p.courseKey))) {
      try {
        const today = new Date().toISOString().slice(0, 10)
        const calRes = await fetch(`/api/calendar?from=${today}&to=${today}`, { cache: 'no-store' })
        if (calRes.ok) {
          const cal = await calRes.json()
          const cycles: { dueDate: string | null }[] = Array.isArray(cal?.cycles) ? cal.cycles : []
          setHasSchedule(cycles.some((c) => !!c.dueDate))
        }
      } catch { /* silent: the link is a convenience */ }
    }

    // New achievements: after first paint so the POST never blocks it.
    try {
      const checkRes = await fetch('/api/achievements', { method: 'POST' })
      if (checkRes.ok) {
        const d = await checkRes.json()
        if (d.newlyUnlocked?.length > 0) setNewAchievements(d.newlyUnlocked)
      }
    } catch { /* silent */ }
  }

  /** Take a course off the dashboard or put it back. False when it couldn't be saved. */
  const setPlanHidden = async (courseKey: string, hidden: boolean): Promise<boolean> => {
    const mark = (value: boolean) => setStudyPlans((all) => all.map((p) => (p.courseKey === courseKey ? { ...p, hidden: value } : p)))
    mark(hidden)
    // One at a time, in click order: a quick Remove then Undo must end as Undo.
    const res = await (hiddenSave.current = hiddenSave.current.then(() => fetch('/api/study-plan/hidden', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ courseKey, hidden }),
      // Queued behind the page's own loading on a slow connection: leaving
      // the page must not drop it.
      keepalive: true,
    }).catch(() => null)))
    if (res?.ok) return true
    mark(!hidden)
    return false
  }

  const retryFetch = () => {
    setFetchError(false)
    setLoading(true)
    fetchAll()
  }

  if (status === 'loading' || loading || legacyTab) {
    return <DashboardSkeleton />
  }

  if (!session) return null

  const overview = data?.overview
  const streak = data?.streak
  const recentActivity = data?.recentActivity ?? []

  // ── The one "Your next step" (see src/lib/dashboard-next-step.ts) ──
  const dueFlashcards = overview?.dueFlashcards ?? 0
  const totalFlashcards = overview?.totalFlashcards ?? 0
  const primaryCourse = data?.primaryCourse ?? null
  const primaryDiagnostic = courseDiagnosticForSlug(primaryCourse?.slug)
  const preferredCourse: NextStepCourse | null = primaryCourse
    ? {
        key: primaryDiagnostic?.key ?? null,
        label: primaryDiagnostic?.label ?? primaryCourse.name,
        diagnosticHref: primaryDiagnostic?.diagnosticHref ?? null,
        courseHref: getCourseHref(primaryCourse.slug),
      }
    : null
  const nextStep = resolveNextStep({
    pendingAssignments,
    classDiagnostics: classDiags,
    dueFlashcards,
    // A course the student removed is never the next step.
    plans: plansLoaded ? visiblePlans(studyPlans) : null,
    preferredCourse,
    firstTopicSlug: pathTopic,
  })
  const clearedSlugs = new Set(studyPlans.flatMap((p) => p.topics.filter((t) => t.isSatisfied).map((t) => t.slug)))
  const continueTopic = pickContinueTopic(
    recentActivity,
    clearedSlugs,
    nextStep.kind === 'plan-topic' ? nextStep.topic.slug : null,
  )
  const firstVisit = isFirstVisit({
    topicsStarted: overview?.topicsStarted ?? 0,
    totalFlashcards,
    longestStreak: streak?.longest ?? 0,
    // Unknown plans: not a reason to treat them as new.
    hasPlans: studyPlans.length > 0 || plansFailed,
  })
  const deckName = activeDeck ? deckDisplayName(activeDeck) : null
  const currentStreak = streak?.current ?? 0
  const firstName = (session.user?.name || '').trim().split(/\s+/)[0] || 'there'

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent-subtle via-white to-blue-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
      {newAchievements.length > 0 && (
        <AchievementToast achievements={newAchievements} onDismiss={() => setNewAchievements([])} />
      )}

      <div className="container max-w-4xl py-6 sm:py-10">
        {/* Header: who, the one streak display, and two quiet actions */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            {avatarData && <AvatarDisplay avatarData={avatarData} size={48} className="ring-2 ring-accent rounded-full" />}
            <div className="min-w-0">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
                {firstVisit ? 'Welcome' : 'Welcome back'}, {firstName}!
              </h1>
              {currentStreak > 0 ? (
                <Link
                  href="/progress"
                  className={`mt-0.5 inline-flex items-center gap-1 text-sm font-medium hover:underline ${streakAtRisk ? 'text-orange-800 dark:text-orange-300' : 'text-gray-700 dark:text-gray-300'}`}
                >
                  <span aria-hidden>🔥</span> {currentStreak}-day streak
                  {streakAtRisk && <span>: study today to keep it</span>}
                </Link>
              ) : (
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {firstVisit ? 'Your first step is right below.' : 'Here’s what to do next.'}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              data-tour="join-class"
              href="/join-class"
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              <School className="h-4 w-4" aria-hidden /> Join a class
            </Link>
            <button
              onClick={() => setShowTutorial(true)}
              title="How StudyMondo works (replay the tour)"
              aria-label="How StudyMondo works (replay the tour)"
              className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-accent-subtle hover:text-accent-hover dark:text-gray-400 dark:hover:bg-accent-light/20 dark:hover:text-accent-muted"
            >
              <HelpCircle className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>

        {/* 1. The one next step. Each input loads from its own endpoint, so a
            failed stats payload never hides class work or due cards. */}
        {/* Only while the student's class has a match open. */}
        <ClassMatchBanner />
        {nextStep.kind === 'loading' && plansFailed ? (
          <div role="alert" className="mb-6 flex flex-wrap items-center gap-3 rounded-2xl border border-red-200 bg-white p-6 text-sm dark:border-red-800 dark:bg-gray-800">
            <AlertTriangle className="h-4 w-4 shrink-0 text-red-600 dark:text-red-400" aria-hidden />
            <span className="flex-1 text-gray-800 dark:text-gray-200">Couldn&apos;t load your study plan. Your progress is saved. Please try again.</span>
            <button onClick={() => void loadPlans()} className="font-semibold text-accent-hover hover:underline dark:text-accent-muted">
              Retry
            </button>
          </div>
        ) : (
          <NextStepCard step={nextStep} hasSchedule={hasSchedule} />
        )}

        {/* 2. One compact strip: live class, card check, announcements, verify email */}
        <DashboardAlertStrip refreshKey={dueFlashcards} />

        {fetchError && (
          <div role="alert" className="mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-red-200 bg-white px-4 py-3 text-sm dark:border-red-800 dark:bg-gray-800">
            <AlertTriangle className="h-4 w-4 shrink-0 text-red-600 dark:text-red-400" aria-hidden />
            <span className="flex-1 text-gray-800 dark:text-gray-200">Couldn&apos;t load your progress. Check your connection and try again.</span>
            <button onClick={retryFetch} className="font-semibold text-accent-hover hover:underline dark:text-accent-muted">
              Retry
            </button>
          </div>
        )}

        {firstVisit && !fetchError ? (
          <NewUserPreview />
        ) : (
          <>
            {/* After the first study session: the avatar step moved here from sign-up */}
            {avatarLoaded && !avatarData && !firstVisit && <AvatarPrompt onSaved={setAvatarData} />}

            {/* 3. Your exams: one row per course with a plan */}
            {plansLoaded && <YourExamsCard plans={studyPlans} onHiddenChange={setPlanHidden} />}

            {/* 4. Today */}
            <TodayStrip
              nextStepKind={nextStep.kind}
              dueFlashcards={dueFlashcards}
              totalFlashcards={totalFlashcards}
              deckName={deckName}
              pendingAssignments={pendingAssignments}
              classDiagnostics={classDiags}
              continueTopic={continueTopic}
            />

            <SquadSummaryCard className="mb-6" />

            <ClassBattlesCard className="mb-6" />

            <SeasonBanner className="mb-6" />
          </>
        )}

        {/* Everything else is one click away, not stacked on this page */}
        <nav aria-label="More from your dashboard" className="mt-2 flex flex-wrap gap-2 text-sm">
          {!firstVisit && (
            <Link href="/progress" className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 font-medium text-gray-700 hover:bg-white hover:text-accent-hover dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-accent-muted">
              <BarChart3 className="h-4 w-4" aria-hidden /> Your progress
            </Link>
          )}
          <Link href="/tools" className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 font-medium text-gray-700 hover:bg-white hover:text-accent-hover dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-accent-muted">
            <Wrench className="h-4 w-4" aria-hidden /> Study tools
          </Link>
          <Link data-tour="competitive" href="/competitive" className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 font-medium text-gray-700 hover:bg-white hover:text-accent-hover dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-accent-muted">
            <Swords className="h-4 w-4" aria-hidden /> Compete
          </Link>
          <Link href="/topics" className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 font-medium text-gray-700 hover:bg-white hover:text-accent-hover dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-accent-muted">
            <BookOpen className="h-4 w-4" aria-hidden /> All courses
          </Link>
        </nav>
      </div>

      {/* Dashboard tour: replayable via the header help button */}
      <DashboardTutorial forceOpen={showTutorial} onClose={() => setShowTutorial(false)} />
    </div>
  )
}

export default function DashboardPage() {
  // useSearchParams() in a client page must be rendered below a Suspense boundary (Next 15)
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent />
    </Suspense>
  )
}
