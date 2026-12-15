'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import ReviewTopicRow, { type ReviewTopicView } from '@/components/mcat/ReviewTopicRow'
import {
  generateMCATDiagnosticTest,
  scoreMCATDiagnostic,
  type MCATDiagnosticTestData,
  type MCATDiagnosticResults,
} from '@/data/mcat-practice/diagnostic-generator'
import { projectionRange } from '@/lib/mcat-scoring'
import { reportDiagnosticSubmit, trackCustomEvent } from '@/lib/analytics'
import DiagnosticReview from '@/components/DiagnosticReview'
import { MathText } from '@/components/MathText'
import DiagnosticChallengeCard from '@/components/DiagnosticChallengeCard'
import { shuffleOptions } from '@/lib/shuffle-options'
import { arrangeInPassageBlocks } from '@/lib/mcat-diagnostic-order'
import { DataVisual, DiagnosticPassageContent, FigureStudy } from '@/components/MCATDiagnosticVisuals'
import { loadSeenKeys, recordSeenKeys } from '@/lib/diagnostic-seen'
import { signUpUrl } from '@/lib/auth-redirect'
import { TOPIC_CLEAR_PERCENT } from '@/lib/mastery'
import { topicFlashcardReviewHref } from '@/lib/flashcard-links'
import HelpLink, { HELP_ARTICLES } from '@/components/HelpLink'
import { useActivitySurface } from '@/hooks/useActivitySurface'
import { attemptScoreLine, summarizeAttemptScores } from '@/lib/diagnostic-attempt-scores'
import StudiedSplitLine from '@/components/mcat/StudiedSplitLine'
import type { StudiedSplit } from '@/lib/mcat-studied-split'

/**
 * In-progress sitting, so a refresh or a closed tab does not destroy a
 * 55-minute attempt (the questions are already burned as "seen" the moment a
 * test is generated, so a lost attempt cost the student those items too).
 */
const MCAT_DIAGNOSTIC_RESUME_KEY = 'mcat-diagnostic-inprogress-v1'
/** Abandon a saved sitting after this long — a stale clock is worse than none. */
const RESUME_MAX_AGE_MS = 12 * 60 * 60 * 1000

interface ResumeState {
  testData: MCATDiagnosticTestData
  answers: (number | null)[]
  currentIndex: number
  timeRemaining: number
  assignedId: string | null
  savedAt: number
}

function readResumeState(): ResumeState | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(MCAT_DIAGNOSTIC_RESUME_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as ResumeState
    if (!parsed?.testData?.questions?.length) return null
    if (Date.now() - parsed.savedAt > RESUME_MAX_AGE_MS || parsed.timeRemaining <= 0) {
      window.localStorage.removeItem(MCAT_DIAGNOSTIC_RESUME_KEY)
      return null
    }
    return parsed
  } catch {
    return null
  }
}

function clearResumeState() {
  if (typeof window === 'undefined') return
  try { window.localStorage.removeItem(MCAT_DIAGNOSTIC_RESUME_KEY) } catch { /* quota/private mode */ }
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}


/* ------------------------------------------------------------------ */
/*  Remediation plan types + row                                       */
/* ------------------------------------------------------------------ */

type PlanTopicStatus = {
  slug: string
  name: string
  priority: 'high' | 'medium' | 'low'
  topicPath: string
  // What actually exists for this topic (plan-status enrichment) — older
  // cached responses may omit these, so all are optional.
  hasLesson?: boolean
  lessonPath?: string | null
  flashcardCount?: number
  flashcardsPath?: string
  hasExitQuiz?: boolean
  exitQuizPath?: string | null
  entranceSatisfied: boolean
  bestExitScorePercent: number | null
  exitSatisfied: boolean
  isSatisfied: boolean
}

type PlanStatus = {
  hasDiagnostic: boolean
  canRetakeDiagnostic: boolean
  /** The cycle's unit test (src/lib/mcat-unit-test.ts); null before any diagnostic. */
  unitTest?: {
    available: boolean
    passed: boolean
    attempts: number
    bestPercent: number | null
    passPercent: number
    questionCount: number
    path: string
    inProgressId: string | null
  } | null
  requiredScorePercent: number
  recommendedTopics: PlanTopicStatus[]
  pendingTopics: PlanTopicStatus[]
  summary?: {
    totalRecommended: number
    completed: number
    pending: number
  }
  /** Optional review item (plan rules v2); never blocks the gate. */
  reviewTopic?: ReviewTopicView | null
}

/**
 * One pending remediation topic, rendered as a row of DIRECT actions — the
 * interactive lesson (only when one really exists), flashcards, and the
 * practice quiz that clears the requirement — instead of a bare topic link
 * (most MCAT subtopic pages have no written lesson to land on).
 */
/** The cycle's last step: the unit test on the plan topics (src/lib/mcat-unit-test.ts). */
function UnitTestCallout({ unitTest }: { unitTest: NonNullable<PlanStatus['unitTest']> }) {
  if (!unitTest.available) {
    return (
      <p className="mt-4 text-xs text-emerald-800 dark:text-emerald-300">
        📝 After you clear these, a {unitTest.questionCount}-question unit test on the same topics ({unitTest.passPercent}% to pass) unlocks your next diagnostic.
      </p>
    )
  }
  return (
    <div className="mt-4 rounded-xl border border-emerald-400 bg-white p-4 dark:border-emerald-600 dark:bg-gray-800">
      <p className="text-sm font-semibold text-emerald-900 dark:text-emerald-200">
        📝 Every topic cleared — one step left
      </p>
      <p className="mt-1 text-xs text-gray-600 dark:text-gray-300">
        Pass the {unitTest.questionCount}-question unit test on these topics ({unitTest.passPercent}% or better) to unlock your next diagnostic.
        {unitTest.attempts > 0 && unitTest.bestPercent !== null ? ` Best so far: ${unitTest.bestPercent}%. Retakes use new questions.` : ''}
      </p>
      <Link
        href={unitTest.path}
        className="mt-3 inline-block rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
      >
        {unitTest.inProgressId ? 'Resume the unit test' : unitTest.attempts > 0 ? 'Retake the unit test' : 'Take the unit test'}
      </Link>
    </div>
  )
}

function RemediationTopicRow({ topic }: { topic: PlanTopicStatus }) {
  const flashcardCount = topic.flashcardCount ?? 0
  const hasActions = !!topic.hasLesson || flashcardCount > 0 || !!topic.hasExitQuiz
  return (
    <div className="rounded-lg border border-amber-200 bg-white px-3 py-2.5 dark:border-amber-800 dark:bg-gray-800">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{topic.name}</span>
          <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${topic.priority === 'high' ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' : 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400'}`}>
            {topic.priority === 'high' ? 'High' : 'Med'}
          </span>
        </span>
        {topic.bestExitScorePercent !== null && (
          <span className="text-xs text-gray-500 dark:text-gray-400">best quiz: {topic.bestExitScorePercent}%</span>
        )}
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        {topic.hasLesson && topic.lessonPath ? (
          <Link
            href={topic.lessonPath}
            className="rounded-md bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-emerald-700"
          >
            Lesson
          </Link>
        ) : null}
        {flashcardCount > 0 ? (
          <Link
            href={topic.flashcardsPath ?? topicFlashcardReviewHref(topic.slug)}
            className="rounded-md border border-emerald-300 px-2.5 py-1 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-50 dark:border-emerald-700 dark:text-emerald-300 dark:hover:bg-emerald-900/20"
          >
            Flashcards ({flashcardCount})
          </Link>
        ) : null}
        {topic.hasExitQuiz && topic.exitQuizPath ? (
          <Link
            href={topic.exitQuizPath}
            className="rounded-md border border-emerald-300 px-2.5 py-1 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-50 dark:border-emerald-700 dark:text-emerald-300 dark:hover:bg-emerald-900/20"
          >
            Practice quiz
          </Link>
        ) : null}
        {!hasActions && (
          <Link
            href={topic.topicPath}
            className="rounded-md border border-amber-300 px-2.5 py-1 text-xs font-semibold text-amber-700 transition hover:bg-amber-50 dark:border-amber-700 dark:text-amber-300 dark:hover:bg-amber-900/20"
          >
            Open topic →
          </Link>
        )}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function MCATDiagnosticPage() {
  const { status } = useSession()
  const router = useRouter()
  const searchParams = useSearchParams()
  const challengeToken = searchParams.get('challenge')
  // Assigned class diagnostic: load the teacher's frozen test instead of
  // generating, so the whole class answers identical questions.
  const assignedId = searchParams.get('assigned')
  // A teacher-assigned diagnostic overrides the personal remediation gate:
  // the class takes it on the teacher's schedule, and blocking it stranded
  // every student who hadn't cleared all 5 recommended modules that week.
  const gateBlocks = (planStatus: PlanStatus | null) =>
    !assignedId && !!planStatus?.hasDiagnostic && !planStatus.canRetakeDiagnostic
  // MCAT has a single form — challengeForm not used

  const [phase, setPhase] = useState<'menu' | 'testing' | 'results'>('menu')
  const [testData, setTestData] = useState<MCATDiagnosticTestData | null>(null)
  const [results, setResults] = useState<MCATDiagnosticResults | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>([])
  const [eliminatedOptions, setEliminatedOptions] = useState<Set<number>[]>([])
  const [timeRemaining, setTimeRemaining] = useState(0)
  // Teacher reports: the timed diagnostic counts reading time even without input.
  useActivitySurface({ surface: 'DIAGNOSTIC', courseSlug: 'mcat-prep', timed: phase === 'testing' })
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  // The countdown is started once per sitting, so it would capture the
  // handleFinish built when every answer was still null — a timeout then
  // submitted a BLANK sheet (0/45, a 472, recommendations from nothing) while
  // manual submits worked. The timer calls through this ref instead, which
  // every render keeps pointed at the current handler.
  const submitRef = useRef<() => void>(() => {})
  const submittedRef = useRef(false)
  const [resumable, setResumable] = useState<ResumeState | null>(null)
  const [history, setHistory] = useState<
    { id: string; category: string; results: string; createdAt: string }[]
  >([])
  const [planStatus, setPlanStatus] = useState<PlanStatus | null>(null)
  const [studiedSplit, setStudiedSplit] = useState<StudiedSplit | null>(null)
  const [challengeSubmitted, setChallengeSubmitted] = useState(false)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push(signUpUrl({ callbackUrl: '/mcat-diagnostic', reason: 'diagnostic', label: 'MCAT' }))
    }
  }, [status, router])

  // Fetch history
  useEffect(() => {
    if (status === 'authenticated') {
      fetch('/api/mcat-diagnostic/history')
        .then(r => (r.ok ? r.json() : { attempts: [] }))
        .then(data => setHistory(data.attempts ?? []))
        .catch(() => {})

      fetch('/api/mcat-diagnostic/plan-status')
        .then(r => (r.ok ? r.json() : null))
        .then(data => setPlanStatus(data))
        .catch(() => {})
    }
  }, [status])

  // Timer — the tick only counts down. Submitting from inside the state
  // updater ran the side effect more than once (React may re-invoke an
  // updater), so expiry is handled in its own effect below.
  useEffect(() => {
    if (phase !== 'testing') return
    timerRef.current = setInterval(() => {
      setTimeRemaining(prev => (prev <= 1 ? 0 : prev - 1))
    }, 1000)
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [phase])

  // An unfinished sitting from a refresh/closed tab. localStorage is an
  // external store, so read it in a callback rather than synchronously in the
  // effect body, and listen for `storage` so finishing or discarding the
  // sitting in another tab clears this offer too.
  useEffect(() => {
    if (phase !== 'menu') return
    let cancelled = false
    const read = () => { if (!cancelled) setResumable(readResumeState()) }
    queueMicrotask(read)
    window.addEventListener('storage', read)
    return () => {
      cancelled = true
      window.removeEventListener('storage', read)
    }
  }, [phase])

  // Persist the sitting as the student works. The frozen test is ~136 KB, so
  // an answer or a page change is saved at once, but a tick of the clock alone
  // is saved at most every 15 s — serialising the whole payload every second
  // for 55 minutes was 3,300 writes (and stalled the browser walkthrough).
  const lastPersistRef = useRef<{ answers: unknown; currentIndex: number; at: number }>({ answers: null, currentIndex: -1, at: 0 })
  useEffect(() => {
    if (phase !== 'testing' || !testData) return
    const now = Date.now()
    const last = lastPersistRef.current
    const structural = last.answers !== answers || last.currentIndex !== currentIndex
    if (!structural && now - last.at < 15_000) return
    try {
      window.localStorage.setItem(
        MCAT_DIAGNOSTIC_RESUME_KEY,
        JSON.stringify({ testData, answers, currentIndex, timeRemaining, assignedId, savedAt: now }),
      )
      lastPersistRef.current = { answers, currentIndex, at: now }
    } catch {
      // Private mode or quota — resume is a convenience, never a requirement.
    }
  }, [phase, testData, answers, currentIndex, timeRemaining, assignedId])

  const resumeTest = useCallback(() => {
    const saved = readResumeState()
    if (!saved) { setResumable(null); return }
    setTestData(saved.testData)
    setAnswers(saved.answers)
    setEliminatedOptions(saved.testData.questions.map(() => new Set<number>()))
    setCurrentIndex(saved.currentIndex)
    setTimeRemaining(saved.timeRemaining)
    setChallengeSubmitted(false)
    submittedRef.current = false
    setPhase('testing')
  }, [])

  // Time's up: grade what the student actually answered, exactly once.
  useEffect(() => {
    if (phase !== 'testing' || timeRemaining > 0 || submittedRef.current) return
    submittedRef.current = true
    if (timerRef.current) clearInterval(timerRef.current)
    submitRef.current()
  }, [phase, timeRemaining])

  const startTest = useCallback(async () => {
    if (assignedId) {
      const r = await fetch(`/api/class-diagnostics/${assignedId}`, { cache: 'no-store' })
      if (r.ok) {
        const d = await r.json()
        const data = d.diagnostic.testData as Awaited<ReturnType<typeof generateMCATDiagnosticTest>>
        // Assignments frozen before passage blocks existed stored a scattered
        // order; regroup so each passage's questions are consecutive. Scoring
        // and the saved review both use this displayed order, so it's safe.
        data.questions = arrangeInPassageBlocks(data.questions)
        // Option order still shuffles per student; the QUESTIONS are identical.
        data.questions.forEach((q) => {
          const s = shuffleOptions(q.options, q.correctAnswer, q.question)
          q.options = s.options
          q.correctAnswer = s.correctIndex
        })
        setTestData(data)
        setCurrentIndex(0)
        setAnswers(new Array(data.questions.length).fill(null))
        setEliminatedOptions(Array.from({ length: data.questions.length }, () => new Set<number>()))
        setTimeRemaining(data.timeLimitMinutes * 60)
        setChallengeSubmitted(false)
        submittedRef.current = false
        clearResumeState()
        setPhase('testing')
        return
      }
      // Assignment unavailable (deleted / not enrolled) — fall through to a
      // normal generated diagnostic rather than dead-ending the student.
    }
    // Ids this student has been served on ANY device: the browser's record
    // merged with the ids recovered from their submitted attempts.
    const seenQuestionIds = await loadSeenKeys('mcat')

    const data = await generateMCATDiagnosticTest({ excludeQuestionIds: seenQuestionIds })

    // Burn the served ids now (browser immediately, server best-effort) so a
    // sitting abandoned before submit is still not re-served here. Not
    // awaited: the network leg must never delay the start.
    void recordSeenKeys('mcat', data.questions.map((q) => q.id))

    // The generator already emits passage blocks; this is a cheap idempotent guard.
    data.questions = arrangeInPassageBlocks(data.questions)

    // Shuffle options so correct answer position is randomized
    data.questions.forEach((q) => {
      const s = shuffleOptions(q.options, q.correctAnswer, q.question)
      q.options = s.options
      q.correctAnswer = s.correctIndex
    })
        setTestData(data)
    setCurrentIndex(0)
    setAnswers(new Array(data.questions.length).fill(null))
    setEliminatedOptions(Array.from({ length: data.questions.length }, () => new Set<number>()))
    setTimeRemaining(data.timeLimitMinutes * 60)
    setChallengeSubmitted(false)
    submittedRef.current = false
    clearResumeState()
    setPhase('testing')
  }, [assignedId])

  const handleFinish = useCallback(async () => {
    if (!testData) return
    if (timerRef.current) clearInterval(timerRef.current)

    // Convert answers array to Record<number, number> for scoring
    const answersRecord: Record<number, number> = {}
    answers.forEach((a, i) => { if (a !== null) answersRecord[i] = a })
    const diagnosticResults = scoreMCATDiagnostic(testData.questions, answersRecord)
    const itemAnalytics = testData.questions.map((question, index) => {
      const selectedAnswer = answers[index]
      const isAnswered = selectedAnswer !== null
      const isCorrect = isAnswered && selectedAnswer === question.correctAnswer
      return {
        questionId: question.id,
        domain: question.domain,
        sourceSlug: question.sourceSlug,
        difficulty: question.difficulty ?? 'medium',
        family: question.family ?? 'core-domain-bank',
        promptType: question.promptType ?? 'standalone',
        passageId: question.passage?.id ?? null,
        isAnswered,
        isCorrect,
      }
    })
    setResults(diagnosticResults)
    clearResumeState()
    setResumable(null)
    setPhase('results')

    trackCustomEvent('mcat_diagnostic_complete', {
      page_template: 'diagnostic_page',
      course_slug: 'mcat',
      topic_slug: 'mcat-full-diagnostic',
      score_percent: diagnosticResults.percentage,
      estimated_score: diagnosticResults.estimatedScore,
      total_questions: diagnosticResults.totalQuestions,
      passage_questions: itemAnalytics.filter((item) => item.promptType === 'passage').length,
      hard_questions: itemAnalytics.filter((item) => item.difficulty === 'hard').length,
    })

    // Save to API
    try {
      const submitRes = await fetch('/api/mcat-diagnostic/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: 'mcat-full-diagnostic',
          classDiagnosticId: assignedId || undefined,
          results: JSON.stringify({
            review: { questions: testData.questions, answers, domainNames: Object.fromEntries(testData.domains.map((d: { id: string; name: string }) => [d.id, d.name])) },
            totalCorrect: diagnosticResults.totalCorrect,
            totalQuestions: diagnosticResults.totalQuestions,
            percentage: diagnosticResults.percentage,
            estimatedScore: diagnosticResults.estimatedScore,
            // Additive: honest ±6 band around the estimate (one short
            // diagnostic = medium evidence). estimatedScore semantics are
            // unchanged — trend rows keep reading it as the point estimate.
            scoreRange: projectionRange(diagnosticResults.estimatedScore, 'medium'),
            chemPhysScore: diagnosticResults.chemPhysScore,
            carsScore: diagnosticResults.carsScore,
            bioBiochemScore: diagnosticResults.bioBiochemScore,
            psychSocScore: diagnosticResults.psychSocScore,
            domains: diagnosticResults.domains,
            weakAreas: diagnosticResults.weakAreas,
            moderateAreas: diagnosticResults.moderateAreas,
            strengths: diagnosticResults.strengths,
            recommendedTopics: diagnosticResults.recommendedTopics,
            itemAnalytics,
          }),
          weakAreas: diagnosticResults.weakAreas.join(', '),
          strengths: diagnosticResults.strengths.join(', '),
        }),
      })
      {
        const range = projectionRange(diagnosticResults.estimatedScore, 'medium')
        void reportDiagnosticSubmit(submitRes, { courseSlug: 'mcat', scoreLabel: `${range.low}–${range.high}`, scorePercent: diagnosticResults.percentage })
      }
      if (submitRes.ok) {
        const saved = await submitRes.clone().json().catch(() => null)
        if (saved?.studiedSplit) setStudiedSplit(saved.studiedSplit as StudiedSplit)
        // The server re-scores recommendations with each question's exact topic.
        if (Array.isArray(saved?.recommendedTopics)) {
          setResults((prev) => (prev ? { ...prev, recommendedTopics: saved.recommendedTopics } : prev))
        }
      }

      const statusRes = await fetch('/api/mcat-diagnostic/plan-status')
      if (statusRes.ok) {
        const statusData = await statusRes.json()
        setPlanStatus(statusData)
      }

      if (challengeToken) {
        const challengeRes = await fetch(`/api/diagnostic-challenges/${challengeToken}/submit`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            category: 'mcat-full-diagnostic-1',
            score: diagnosticResults.percentage,
            correct: diagnosticResults.totalCorrect,
            total: diagnosticResults.totalQuestions,
            apScore: Math.max(1, Math.min(5, Math.ceil(diagnosticResults.percentage / 20))),
          }),
        })
        if (challengeRes.ok) {
          setChallengeSubmitted(true)
        }
      }
    } catch {
      // Silent fail
    }
  }, [testData, answers, challengeToken, assignedId])

  // Point the timer's escape hatch at the latest handleFinish every render, so
  // a timeout submits the answers the student actually gave.
  useEffect(() => {
    submitRef.current = handleFinish
  }, [handleFinish])

  // Loading state
  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
        <div className="container py-12">
          <div className="mx-auto max-w-2xl space-y-6">
            <div className="h-10 w-64 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-700" />
            <div className="h-64 animate-pulse rounded-xl bg-gray-200 dark:bg-gray-700" />
          </div>
        </div>
      </div>
    )
  }

  // Testing phase
  if (phase === 'testing' && testData) {
    const q = testData.questions[currentIndex]
    // The passage stays beside EVERY question in its set, as on test day.
    // (It used to hide when the previous question shared the passage, which
    // only worked because the old shuffle rarely put two in a row.)
    const currentPassageId = q.passage?.id ?? null
    const showPassage = !!q.passage
    let blockStart = currentIndex
    let blockEnd = currentIndex
    if (currentPassageId) {
      while (blockStart > 0 && testData.questions[blockStart - 1]?.passage?.id === currentPassageId) blockStart -= 1
      while (blockEnd < testData.questions.length - 1 && testData.questions[blockEnd + 1]?.passage?.id === currentPassageId) blockEnd += 1
    }
    const answeredCount = answers.filter(a => a !== null).length

    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 py-6 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            {/* Progress bar */}
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {currentIndex + 1}/{testData.questions.length}
                </span>
                <div className="h-2 w-32 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all"
                    style={{ width: `${((currentIndex + 1) / testData.questions.length) * 100}%` }}
                  />
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className={`text-sm font-mono font-bold ${timeRemaining < 300 ? 'text-red-500' : 'text-gray-600 dark:text-gray-400'}`}>
                  ⏱ {formatTime(timeRemaining)}
                </span>
                <button
                  onClick={() => {
                    if (!window.confirm('Leave this diagnostic? Your answers so far will be discarded.')) return
                    if (timerRef.current) clearInterval(timerRef.current)
                    clearResumeState()
                    setResumable(null)
                    setPhase('menu')
                    setTestData(null)
                  }}
                  className="text-sm text-gray-500 hover:text-red-500 dark:text-gray-400"
                >
                  Exit
                </button>
              </div>
            </div>

            {/* Domain label */}
            <div className="mb-4">
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                {q.domain}
              </span>
              <span className="ml-2 rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                {q.difficulty ?? 'medium'}
              </span>
              <span className="ml-2 rounded-full bg-cyan-100 px-3 py-1 text-xs font-semibold text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300">
                {q.promptType ?? 'standalone'}
              </span>
            </div>

            {/* Two-pane on large screens when a passage is present (test-day layout) */}
            <div className={showPassage && q.passage ? 'lg:grid lg:grid-cols-2 lg:gap-6 lg:items-start' : ''}>
            {showPassage && q.passage && (
              <div className="mb-6 rounded-2xl border border-cyan-200 bg-cyan-50 p-6 shadow-sm lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto dark:border-cyan-800 dark:bg-cyan-900/20">
                <p className="text-xs font-semibold uppercase tracking-wide text-cyan-700 dark:text-cyan-300">
                  Passage Set
                  {blockEnd > blockStart && (
                    <span className="ml-2 normal-case tracking-normal font-medium">
                      · Questions {blockStart + 1}–{blockEnd + 1} refer to this passage
                    </span>
                  )}
                </p>
                <h3 className="mt-1 text-lg font-bold text-gray-900 dark:text-white">{q.passage.title}</h3>
                {/* Rich text: science passages carry $…$ math, and authored figure
                    blocks carry pipe tables. Plain text printed the raw LaTeX. */}
                <DiagnosticPassageContent passage={q.passage} />
              </div>
            )}

            {/* Question */}
            <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
              {q.promptType === 'figure' && q.visual && (
                <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-900/20">
                  <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">Study</p>
                  {q.visual.study && <FigureStudy study={q.visual.study} />}
                  <DataVisual data={q.visual} />
                </div>
              )}
              {/* Bank-sourced questions carry $…$ LaTeX (ions, formulas) — render
                  through the shared MathText pipeline like every other surface. */}
              <MathText
                text={q.question}
                className="mb-6 whitespace-pre-line text-sm leading-relaxed text-gray-800 dark:text-gray-200"
              />
              <div className="space-y-2">
                {q.options.map((opt, i) => {
                  const isSelected = answers[currentIndex] === i
                  const isEliminated = eliminatedOptions[currentIndex]?.has(i) ?? false
                  return (
                    <button
                      key={i}
                      onClick={() => { const updated = [...answers]
                        updated[currentIndex] = i
                        setAnswers(updated)
                      }}
                      className={`w-full rounded-xl border px-4 py-3 text-left text-sm transition ${
                        isSelected
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-500'
                          : 'border-gray-200 text-gray-700 hover:border-emerald-300 hover:bg-emerald-50/50 dark:border-gray-600 dark:text-gray-300 dark:hover:border-emerald-500'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                      <span className={`flex-1 ${isEliminated ? 'line-through opacity-50 decoration-2 decoration-gray-400 dark:decoration-gray-500' : ''}`}>
                        <span className="mr-2 font-bold">{String.fromCharCode(65 + i)}.</span>
                        <MathText inline text={opt} />
                      </span>
                      <span
                        role="button"
                        tabIndex={0}
                        onClick={(e) => {
                          e.stopPropagation()
                          setEliminatedOptions(prev => {
                            const next = prev.map(set => new Set(set))
                            const qSet = new Set(next[currentIndex] ?? [])
                            if (qSet.has(i)) {
                              qSet.delete(i)
                            } else {
                              qSet.add(i)
                              if (answers[currentIndex] === i) {
                                const updated = [...answers]
                                updated[currentIndex] = null
                                setAnswers(updated)
                              }
                            }
                            next[currentIndex] = qSet
                            return next
                          })
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            e.stopPropagation()
                            setEliminatedOptions(prev => {
                              const next = prev.map(set => new Set(set))
                              const qSet = new Set(next[currentIndex] ?? [])
                              if (qSet.has(i)) qSet.delete(i)
                              else qSet.add(i)
                              next[currentIndex] = qSet
                              return next
                            })
                          }
                        }}
                        className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold transition ${isEliminated ? 'bg-gray-300 dark:bg-gray-600 text-gray-600 dark:text-gray-300' : 'text-gray-400 dark:text-gray-500 hover:bg-red-100 hover:text-red-500 dark:hover:bg-red-900/30 dark:hover:text-red-400'}`}
                        title={isEliminated ? 'Restore this answer' : 'Eliminate this answer'}
                        aria-label={isEliminated ? 'Restore this answer' : 'Eliminate this answer'}
                      >
                        ✕
                      </span>
                    </div>
                    </button>
                  )
                })}
              </div>
            </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
                disabled={currentIndex === 0}
                className="rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:opacity-40 dark:border-gray-600 dark:text-gray-400"
              >
                ← Previous
              </button>
              <span className="text-xs text-gray-500 dark:text-gray-400">{answeredCount}/{testData.questions.length} answered</span>
              <button
                onClick={() => { const updated = [...answers]
                  updated[currentIndex] = null
                  setAnswers(updated)
                  if (currentIndex < testData.questions.length - 1) {
                    setCurrentIndex(prev => prev + 1)
                  } else {
                    handleFinish()
                  }
                }}
                className="rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                I Would Be Guessing
              </button>
              {currentIndex < testData.questions.length - 1 ? (
                <button
                  onClick={() => setCurrentIndex(prev => prev + 1)}
                  className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow transition hover:bg-emerald-700"
                >
                  Next →
                </button>
              ) : (
                <button
                  onClick={handleFinish}
                  className="rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow transition hover:shadow-lg"
                >
                  Submit Diagnostic
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Results phase
  if (phase === 'results' && results) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 py-8 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
              MCAT Diagnostic Results
            </h2>

            {/* Score summary */}
            <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center dark:border-gray-700 dark:bg-gray-800">
                <p className="text-sm text-gray-500 dark:text-gray-400">Estimated Total</p>
                {(() => {
                  // One short diagnostic = medium evidence -> honest ±6 band;
                  // the point estimate is de-emphasized below it.
                  const range = projectionRange(results.estimatedScore, 'medium')
                  return (
                    <p className="text-4xl font-black text-emerald-600 dark:text-emerald-400">
                      {range.low}–{range.high}
                    </p>
                  )
                })()}
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  midpoint {results.estimatedScore} · out of 528
                </p>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  Estimated from {results.totalQuestions} questions — expect a score within this band
                </p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center dark:border-gray-700 dark:bg-gray-800">
                <p className="text-sm text-gray-500 dark:text-gray-400">Correct</p>
                <p className="text-4xl font-black text-teal-600 dark:text-teal-400">
                  {results.totalCorrect}/{results.totalQuestions}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{results.percentage}%</p>
              </div>
              <div className="sm:col-span-2 lg:col-span-1 rounded-2xl border border-gray-200 bg-white p-6 text-center dark:border-gray-700 dark:bg-gray-800">
                <p className="text-sm text-gray-500 dark:text-gray-400">Performance</p>
                <p className="text-4xl">
                  {results.percentage >= 80 ? '🎉' : results.percentage >= 60 ? '👍' : '📚'}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {results.percentage >= 80 ? 'Excellent' : results.percentage >= 60 ? 'Good' : 'Needs Review'}
                </p>
              </div>
            </div>

            {studiedSplit && (
              <div className="-mt-4 mb-8">
                <StudiedSplitLine split={studiedSplit} />
              </div>
            )}

            {/* Section Scores */}
            <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
              <h3 className="mb-4 text-lg font-semibold text-gray-800 dark:text-gray-200">
                Section Scores
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { label: 'Chem/Phys', score: results.chemPhysScore },
                  { label: 'CARS', score: results.carsScore },
                  { label: 'Bio/Biochem', score: results.bioBiochemScore },
                  { label: 'Psych/Soc', score: results.psychSocScore },
                ].map(s => (
                  <div key={s.label} className="rounded-xl bg-gray-50 p-4 dark:bg-gray-700/50">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {s.label}
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {s.score}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">out of 132</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Domain Breakdown */}
            <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
              <h3 className="mb-4 text-lg font-semibold text-gray-800 dark:text-gray-200">
                Domain Breakdown
              </h3>
              <div className="space-y-3">
                {results.domains.map(d => (
                  <div key={d.domainId} className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          {d.domainName}
                        </span>
                        <span className="text-sm text-gray-500">
                          {d.correct}/{d.total} ({d.percentage}%)
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                        <div
                          className={`h-full rounded-full transition-all ${
                            d.percentage >= 75
                              ? 'bg-green-500'
                              : d.percentage >= 50
                              ? 'bg-amber-500'
                              : 'bg-red-500'
                          }`}
                          style={{ width: `${d.percentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Strengths & Weaknesses */}
            <div className="mb-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-green-200 bg-green-50 p-5 dark:border-green-800 dark:bg-green-900/20">
                <h4 className="mb-2 font-semibold text-green-800 dark:text-green-300">
                  💪 Strengths
                </h4>
                <ul className="space-y-1 text-sm text-green-700 dark:text-green-400">
                  {results.strengths.length > 0
                    ? results.strengths.map(s => <li key={s}>• {s}</li>)
                    : <li>Complete more questions to identify strengths</li>}
                </ul>
              </div>
              <div className="rounded-2xl border border-red-200 bg-red-50 p-5 dark:border-red-800 dark:bg-red-900/20">
                <h4 className="mb-2 font-semibold text-red-800 dark:text-red-300">
                  📚 Areas to Improve
                </h4>
                <ul className="space-y-1 text-sm text-red-700 dark:text-red-400">
                  {results.weakAreas.length > 0
                    ? results.weakAreas.map(w => <li key={w}>• {w}</li>)
                    : <li>Great job — no major weak areas identified!</li>}
                </ul>
              </div>
            </div>

            {/* Recommended lessons — surfaces the recommendedTopics the scorer
                already computes so students get an AP-style remediation list. */}
            {results.recommendedTopics?.length ? (
              <div className="mb-8 rounded-2xl border-2 border-emerald-300 bg-white p-6 shadow-sm dark:border-emerald-700 dark:bg-gray-800">
                <h3 className="mb-1 text-lg font-semibold text-gray-800 dark:text-gray-200">📚 Recommended Lessons</h3>
                <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">Start with these to close your biggest gaps.</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {results.recommendedTopics.map(t => (
                    <Link
                      key={t.slug}
                      href={`/topics/${t.slug}`}
                      className="flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 transition hover:border-emerald-400 dark:border-emerald-700 dark:bg-emerald-900/20"
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{t.name}</span>
                        <span className={`rounded-full px-1.5 py-0.5 text-[10px] ${t.priority === 'high' ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' : 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400'}`}>
                          {t.priority === 'high' ? 'High' : 'Med'}
                        </span>
                      </span>
                      <span className="text-emerald-600 dark:text-emerald-400">Study →</span>
                    </Link>
                  ))}
                </div>
                {planStatus?.reviewTopic && (
                  <div className="mt-3">
                    <ReviewTopicRow topic={planStatus.reviewTopic} />
                  </div>
                )}
              </div>
            ) : null}

            {/* Review Test */}
            
          <DiagnosticChallengeCard
            category="mcat-full-diagnostic-1"
            score={results.percentage}
            correct={results.totalCorrect}
            total={results.totalQuestions}
            apScore={Math.max(1, Math.min(5, Math.ceil((results.percentage ?? 0) / 20)))}
            currentChallengeToken={challengeToken}
            challengeSubmitted={challengeSubmitted}
          />
          {testData && (
              <DiagnosticReview
                questions={testData.questions}
                answers={answers}
                domainNames={Object.fromEntries(testData.domains.map(d => [d.id, d.name]))}
              />
            )}

            {/* Actions */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {planStatus?.canRetakeDiagnostic || assignedId ? (
                <button
                  onClick={() => { setResults(null); setStudiedSplit(null); setTestData(null); setPhase('testing'); startTest() }}
                  className="flex-1 rounded-xl border-2 border-emerald-500 py-3 font-semibold text-emerald-600 transition hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-900/20"
                >
                  Take Next Diagnostic
                </button>
              ) : (
                <button
                  disabled
                  className="flex-1 cursor-not-allowed rounded-xl border-2 border-gray-300 py-3 font-semibold text-gray-500 dark:border-gray-600 dark:text-gray-400"
                >
                  Complete Recommended Modules First
                </button>
              )}
              <Link
                href="/mcat-practice"
                className="flex-1 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 py-3 text-center font-semibold text-white shadow transition hover:shadow-lg"
              >
                Practice Sections
              </Link>
              <Link
                href="/mcat-score-predictor"
                className="flex-1 rounded-xl border border-emerald-300 py-3 text-center font-semibold text-emerald-700 transition hover:bg-emerald-50 dark:border-emerald-700 dark:text-emerald-300 dark:hover:bg-emerald-900/20"
              >
                View Score Predictor
              </Link>
              <Link
                href="/mcat-daily-question"
                className="flex-1 rounded-xl border border-emerald-300 py-3 text-center font-semibold text-emerald-700 transition hover:bg-emerald-50 dark:border-emerald-700 dark:text-emerald-300 dark:hover:bg-emerald-900/20"
              >
                Today&apos;s Question
              </Link>
            </div>

            {!planStatus?.canRetakeDiagnostic && planStatus?.pendingTopics?.length ? (
              <div className="mt-6 rounded-2xl border border-amber-300 bg-amber-50 p-5 dark:border-amber-700 dark:bg-amber-900/20">
                <h4 className="mb-2 text-sm font-bold text-amber-900 dark:text-amber-200">
                  Next diagnostic is locked until remediation is complete{' '}
                  <HelpLink article={HELP_ARTICLES.whatClearedMeans} label="What does clearing a topic mean?" />
                </h4>
                <p className="mb-3 text-xs text-amber-800 dark:text-amber-300">
                  Scoring at least {planStatus.requiredScorePercent}% on a topic&apos;s exit quiz clears its requirement.
                </p>
                <div className="space-y-2">
                  {planStatus.pendingTopics.slice(0, 6).map((topic) => (
                    <RemediationTopicRow key={topic.slug} topic={topic} />
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    )
  }

  // Menu phase
  const lastResult = history.length > 0 ? (history[0].results as unknown as Record<string, unknown> ?? {}) : null

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
      <div className="container py-8 sm:py-12">
        <div className="mx-auto max-w-2xl">
          <Link
            href="/mcat"
            className="mb-4 inline-flex items-center gap-1 text-sm text-emerald-600 hover:underline dark:text-emerald-400"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            MCAT Prep
          </Link>
          <h1 className="mb-2 text-3xl font-bold text-gray-900 sm:text-4xl dark:text-white">
            MCAT Diagnostic Test
          </h1>
          <p className="mb-8 text-lg text-gray-600 dark:text-gray-400">
            Find out where you stand across all four MCAT sections and get personalized recommendations.
          </p>

          {/* Last result */}
          {lastResult && (
            <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
              <h3 className="mb-3 text-sm font-medium text-gray-500 uppercase dark:text-gray-400">
                Most Recent Result
              </h3>
              <div className="flex items-center justify-between">
                <div>
                  {(() => {
                    const s = summarizeAttemptScores(history[0].category, lastResult)
                    return (
                      <>
                        <p className="text-3xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                          {s.overall?.value ?? '—'}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Estimated Score{s.overall?.detail ? ` · ${s.overall.detail}` : ''}
                        </p>
                        {s.sections.length > 0 && (
                          <p className="mt-1 text-sm tabular-nums text-gray-600 dark:text-gray-300">
                            {s.sections.map((x) => `${x.key} ${x.value}`).join(' · ')}
                          </p>
                        )}
                      </>
                    )
                  })()}
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {String(lastResult.totalCorrect ?? '—')}/{String(lastResult.totalQuestions ?? '—')} correct
                  </p>
                  <p className="text-xs text-gray-400 dark:text-gray-400">
                    {new Date(history[0].createdAt).toLocaleDateString()}<br /><Link href={`/diagnostic-review/${history[0].id}`} className="mt-1 inline-block text-xs font-semibold text-purple-600 hover:underline dark:text-purple-400" onClick={(e) => e.stopPropagation()}>Review past attempt →</Link>
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Current study plan — the last diagnostic's recommended modules
              with live cleared/pending status, always visible on the menu
              (previously the list only appeared while the retake gate was
              locked, so a returning student couldn't review what was
              recommended). */}
          {planStatus?.hasDiagnostic && planStatus.recommendedTopics.length > 0 && (
            <div className="mb-6 rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-6 dark:border-emerald-700 dark:bg-emerald-900/20">
              <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-emerald-800 dark:text-emerald-300">🎯 Your Current Study Plan</h3>
                {planStatus.summary && (
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${planStatus.canRetakeDiagnostic ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'}`}>
                    {planStatus.summary.completed}/{planStatus.summary.totalRecommended} complete
                    {planStatus.canRetakeDiagnostic ? ' — next diagnostic unlocked' : ''}
                  </span>
                )}
              </div>
              <p className="mb-3 text-sm text-emerald-700 dark:text-emerald-400">
                From your last diagnostic — based on the questions you missed. Clear each module, then pass a
                short unit test on them, to unlock your next diagnostic. Clear a module by scoring {TOPIC_CLEAR_PERCENT}% or better on its
                exit quiz (or by testing out on its entrance quiz).
              </p>
              <div className="space-y-2">
                {planStatus.recommendedTopics.map((topic, i) => (
                  <Link
                    key={topic.slug}
                    href={`${topic.topicPath}/interactive`}
                    className="flex items-center justify-between rounded-xl border border-emerald-200 bg-white px-4 py-3 transition hover:border-emerald-400 hover:shadow-sm dark:border-emerald-700 dark:bg-gray-800 group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">{i + 1}</span>
                      <span className="text-sm font-medium text-gray-800 dark:text-gray-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-400">{topic.name}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${topic.priority === 'high' ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' : 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400'}`}>
                        {topic.priority === 'high' ? 'High' : 'Medium'}
                      </span>
                    </div>
                    <span className="flex items-center gap-2 text-xs">
                      {topic.isSatisfied ? (
                        <span className="font-semibold text-green-600 dark:text-green-400">✓ complete</span>
                      ) : topic.bestExitScorePercent !== null ? (
                        <span className="text-gray-500 dark:text-gray-400">best exit {topic.bestExitScorePercent}%</span>
                      ) : (
                        <span className="text-gray-400">not started</span>
                      )}
                      <span className="text-emerald-500 group-hover:translate-x-1 transition-transform">→</span>
                    </span>
                  </Link>
                ))}
                {planStatus.reviewTopic && (
                  <ReviewTopicRow topic={planStatus.reviewTopic} number={planStatus.recommendedTopics.length + 1} />
                )}
              </div>
              {planStatus.unitTest && !planStatus.unitTest.passed && !planStatus.canRetakeDiagnostic && (
                <UnitTestCallout unitTest={planStatus.unitTest} />
              )}
            </div>
          )}

          {/* Start card */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
            <h3 className="mb-2 text-lg font-semibold text-gray-800 dark:text-gray-200">
              What to Expect
            </h3>
            <ul className="mb-6 space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li className="flex items-start gap-2">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                45 questions across 9 MCAT domains, weighted like the real exam
              </li>
              <li className="flex items-start gap-2">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                55 minute time limit
              </li>
              <li className="flex items-start gap-2">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Includes data interpretation (figures, tables, trend analysis) and no-calculator-style arithmetic
              </li>
              <li className="flex items-start gap-2">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Estimated MCAT score (472–528) with section breakdown
              </li>
              <li className="flex items-start gap-2">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Personalized strengths and focus-area recommendations
              </li>
            </ul>

            {resumable ? (
              <div className="mb-3 rounded-xl border border-emerald-300 bg-emerald-50 p-4 dark:border-emerald-700 dark:bg-emerald-900/20">
                <p className="text-sm font-semibold text-emerald-900 dark:text-emerald-200">
                  You have a diagnostic in progress
                </p>
                <p className="mt-1 text-xs text-emerald-800 dark:text-emerald-300">
                  {resumable.answers.filter(a => a !== null).length} of {resumable.testData.questions.length} answered ·{' '}
                  {Math.ceil(resumable.timeRemaining / 60)} min left
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={resumeTest}
                    className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
                  >
                    Resume
                  </button>
                  <button
                    onClick={() => { clearResumeState(); setResumable(null) }}
                    className="rounded-lg border border-emerald-300 px-4 py-2 text-sm font-medium text-emerald-800 transition hover:bg-emerald-100 dark:border-emerald-700 dark:text-emerald-200 dark:hover:bg-emerald-900/40"
                  >
                    Discard
                  </button>
                </div>
              </div>
            ) : null}

            {gateBlocks(planStatus) && planStatus?.unitTest?.available && !planStatus.unitTest.passed ? (
              <Link
                href={planStatus.unitTest.path}
                className="block w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3 text-center font-semibold text-white shadow-lg transition hover:shadow-xl"
              >
                Pass the Unit Test to Unlock Your Next Diagnostic
              </Link>
            ) : gateBlocks(planStatus) ? (
              <button
                disabled
                className="w-full cursor-not-allowed rounded-xl bg-gray-300 px-6 py-3 font-semibold text-gray-700 dark:bg-gray-700 dark:text-gray-300"
              >
                Diagnostic Locked Until Remediation Complete
              </button>
            ) : (
              <button
                onClick={startTest}
                className="w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:shadow-xl"
              >
                {assignedId
                  ? 'Start Assigned Diagnostic'
                  : lastResult ? 'Take Next Diagnostic' : 'Start Diagnostic Test'}
              </button>
            )}
            {assignedId && planStatus?.hasDiagnostic && !planStatus.canRetakeDiagnostic ? (
              <p className="mt-2 text-center text-xs text-gray-600 dark:text-gray-400">
                Your teacher assigned this one, so it&apos;s open now even with modules still pending.
              </p>
            ) : null}
            <Link href="/mcat-score-predictor" className="mt-3 block text-center text-sm font-medium text-emerald-700 transition hover:underline dark:text-emerald-300">Prefer a quick estimate? Open the MCAT Score Predictor</Link>
            <Link href="/mcat-daily-question" className="mt-1 block text-center text-sm font-medium text-emerald-700 transition hover:underline dark:text-emerald-300">Need a warm-up first? Try today&apos;s MCAT question</Link>

            {planStatus && gateBlocks(planStatus) && planStatus.pendingTopics.length > 0 ? (
              <div className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-700 dark:bg-amber-900/20">
                <p className="text-sm font-semibold text-amber-900 dark:text-amber-200">
                  Complete your recommended modules before the next diagnostic.
                </p>
                <p className="mt-1 text-xs text-amber-800 dark:text-amber-300">
                  Scoring at least {planStatus.requiredScorePercent}% on a topic&apos;s exit quiz clears its requirement.
                </p>
                <div className="mt-3 space-y-2">
                  {planStatus.pendingTopics.slice(0, 5).map((topic) => (
                    <RemediationTopicRow key={topic.slug} topic={topic} />
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          {/* History */}
          {history.length > 1 && (
            <div className="mt-6">
              <h3 className="mb-3 text-sm font-medium text-gray-500 uppercase dark:text-gray-400">
                Previous Attempts
              </h3>
              <div className="space-y-2">
                {history.slice(1, 6).map(h => {
                  const parsed = (h.results ?? {}) as unknown as Record<string, unknown>
                  return (
                    <Link
                      key={h.id} href={`/diagnostic-review/${h.id}`}
                      className="flex items-center justify-between rounded-lg bg-gray-50 p-3 dark:bg-gray-700/50 cursor-pointer transition hover:bg-gray-100 dark:hover:bg-gray-600/60 hover:shadow-sm">
                      <span className="text-sm tabular-nums text-gray-700 dark:text-gray-300">
                        Score: {attemptScoreLine(h.category, parsed) || '—'}
                      </span>
                      <span className="text-xs text-gray-400 dark:text-gray-400">
                        {new Date(h.createdAt).toLocaleDateString()}
                      </span>
                    </Link>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
