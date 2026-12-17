'use client'

import { useState, useEffect, useCallback, useRef, useMemo } from 'react'
import { trackUnitTestComplete } from '@/lib/analytics'
import DesmosCalculatorLink from '@/components/DesmosCalculatorLink'
import { isSatMathDomain } from '@/lib/sat-math-topics'
import Link from 'next/link'
import { RefreshCw } from 'lucide-react'
import {
  generateShownUnitTest,
  scoreUnitTest,
  variantCountFor,
  CURRENT_LAYOUT,
  reviewTopic,
  type CourseUnitTestConfig,
  type UnitDef,
  type UnitTestData,
  type UnitTestResults,
} from '@/lib/unit-tests/engine'
import { diagnosticItemKey } from '@/lib/ap-topic-canonical'
import {
  nextVersion,
  planReview,
  missedByTopic,
  seenQuestions,
  topicLabel,
  versionStatuses,
  type VersionStatus,
} from '@/lib/unit-tests/review'
import { useUnitTestHistory } from '@/components/unit-tests/useUnitTestHistory'
import FixWhatYouMissed, { LearnMore, type LoadedRecap, type NextStep, type PracticeAnswer } from '@/components/unit-tests/FixWhatYouMissed'
import { RichText } from '@/components/unit-tests/RichText'
import { qbankHref, toolCourseSlug, TOOL_COURSES } from '@/lib/question-tool-courses'
import { InArticleAd } from '@/components/ad-banner'
import { ToolPageSeoBody } from '@/components/ToolPageSeoBody'
import QuestionFigure from '@/components/QuestionFigure'

type Phase = 'menu' | 'testing' | 'results' | 'review'

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

function levelStyles(level: 'strong' | 'moderate' | 'weak') {
  if (level === 'strong')
    return {
      label: 'Mastered',
      color: 'text-emerald-700 dark:text-emerald-400',
      bg: 'bg-emerald-100 dark:bg-emerald-900/30',
      ring: 'ring-emerald-300 dark:ring-emerald-700',
    }
  if (level === 'moderate')
    return {
      label: 'Almost there',
      color: 'text-amber-700 dark:text-amber-400',
      bg: 'bg-amber-100 dark:bg-amber-900/30',
      ring: 'ring-amber-300 dark:ring-amber-700',
    }
  return {
    label: 'Needs review',
    color: 'text-rose-700 dark:text-rose-400',
    bg: 'bg-rose-100 dark:bg-rose-900/30',
    ring: 'ring-rose-300 dark:ring-rose-700',
  }
}

export interface UnitTestsClientProps {
  config: CourseUnitTestConfig
  /** Page-level theme (mostly used for the menu hero gradient + back link). */
  theme?: {
    bgGradient?: string         // tailwind classes
    badgeClass?: string         // tailwind classes for the menu badge
    accentBlock?: string        // tailwind classes for the info block at bottom
  }
}

export default function UnitTestsClient({ config, theme }: UnitTestsClientProps) {
  // What the tests are called here (MCAT: "subject tests"; see CourseUnitTestConfig.naming).
  const naming = config.naming ?? { plural: 'Unit Tests', singular: 'unit test', unit: 'unit', exam: 'AP' }
  const variantCount = variantCountFor(config)
  // ?unit=<id> deep link — a UNIT_TEST assignment targeting a specific unit
  // lands here. Highlight and scroll to that unit rather than auto-starting:
  // the student should still choose their version (and their moment).
  // Read from window.location instead of useSearchParams: these pages are
  // statically prerendered, and useSearchParams would demand a Suspense
  // boundary in every one of the 35 course pages.
  const [assignedUnitId, setAssignedUnitId] = useState<string | null>(null)
  const assignedRef = useRef<HTMLDivElement | null>(null)
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('unit')
    // The URL is only known in the browser, after the prerendered page has loaded.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (id && config.units.some(u => u.id === id)) setAssignedUnitId(id)
  }, [config.units])
  useEffect(() => {
    if (assignedUnitId && assignedRef.current) {
      assignedRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [assignedUnitId])
  const [phase, setPhase] = useState<Phase>('menu')
  const [activeUnit, setActiveUnit] = useState<UnitDef | null>(null)
  const [activeVariant, setActiveVariant] = useState<number>(1)
  const [testData, setTestData] = useState<UnitTestData | null>(null)
  const [results, setResults] = useState<UnitTestResults | null>(null)
  // Versions taken and review questions answered before now, for "new" and "repeat".
  const { taken, practiced, addTaken, addPracticed } = useUnitTestHistory(config.courseSlug)
  const seen = useMemo(() => seenQuestions(config, taken, practiced), [config, taken, practiced])
  // How many of this test's questions the student had met before taking it.
  const [repeatsBefore, setRepeatsBefore] = useState(0)
  const [recaps, setRecaps] = useState<Record<string, LoadedRecap> | null>(null)
  const [reviewed, setReviewed] = useState<ReadonlySet<string>>(new Set())
  const [plan, setPlan] = useState<ReturnType<typeof planReview> | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>([])
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [reviewing, setReviewing] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  // One recorded attempt per test run — the countdown expiring and the student
  // pressing Finish can both call handleFinish.
  const submittedRef = useRef(false)
  // The test on screen, so a slow recap load can't land on the next one.
  const currentTest = useRef<UnitTestData | null>(null)

  useEffect(() => {
    if (phase !== 'testing') {
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
      return
    }
    timerRef.current = setInterval(() => {
      setTimeRemaining(prev => Math.max(0, prev - 1))
    }, 1000)
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [phase])

  const startTest = useCallback(
    (unit: UnitDef, variant: number) => {
      // Options in the shown order; the server recomputes the same order to
      // log each answer (and to rebuild the attempt for review).
      const data = generateShownUnitTest(config, unit.id, variant)
      setActiveUnit(unit)
      setActiveVariant(variant)
      setTestData(data)
      setResults(null)
      setCurrentIndex(0)
      setAnswers(new Array(data.questions.length).fill(null))
      setTimeRemaining(data.timeLimitMinutes * 60)
      setReviewing(false)
      setRecaps(null)
      setReviewed(new Set())
      setPlan(null)
      submittedRef.current = false
      setPhase('testing')
      // The recaps are ready by the time the test is done. A failed load leaves
      // the review without them, not stuck.
      currentTest.current = data
      const topics = [...new Set(data.questions.map(q => reviewTopic(config, q.topicSlug)))]
      fetch(`/api/unit-tests/recaps?courseSlug=${encodeURIComponent(config.courseSlug)}&topics=${encodeURIComponent(topics.join(','))}`)
        .then(res => (res.ok ? res.json() : null))
        .catch(() => null)
        .then(body => { if (currentTest.current === data) setRecaps(body?.recaps ?? {}) })
      if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [config],
  )

  const handleFinish = useCallback(() => {
    if (!testData) return
    const answersRecord: Record<number, number> = {}
    answers.forEach((a, i) => {
      if (a !== null) answersRecord[i] = a
    })
    const r = scoreUnitTest(config, testData, answersRecord)
    setResults(r)
    setPhase('results')

    // Record the attempt so it reaches the teacher's student report. Every
    // course's unit-test page renders through this component, so this single
    // call covers all of them. Guarded against a double fire (the timer and a
    // manual finish can race) and deliberately not awaited — a logged-out user
    // or a network blip must never cost the student their results screen.
    if (!submittedRef.current) {
      submittedRef.current = true
      const stems = testData.questions.map(q => diagnosticItemKey(q.question))
      setRepeatsBefore(stems.filter(s => seen.has(s)).length)
      addTaken({ unitId: testData.unitId, variant: testData.variant, layout: CURRENT_LAYOUT, stems, percentage: r.percentage, completedAt: new Date().toISOString() })
      const spent = Math.max(0, testData.timeLimitMinutes * 60 - timeRemaining)
      void fetch('/api/unit-tests/attempt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseSlug: config.courseSlug,
          unitId: activeUnit?.id ?? '',
          unitTitle: activeUnit?.name ?? '',
          variant: activeVariant,
          layout: CURRENT_LAYOUT,
          correct: r.totalCorrect,
          total: r.totalQuestions,
          timeSpent: spent,
          // Per-question answer log (AP courses): the choice in the shown
          // order, and a fingerprint of each stem so the server can check it
          // is grading the questions this page showed.
          answers,
          stems,
        }),
      })
        .then(async (res) => {
          const body = res.ok ? await res.json().catch(() => null) : null
          if (typeof body?.id !== 'string') return
          trackUnitTestComplete({
            courseSlug: config.courseSlug,
            attemptKey: body.id,
            testType: 'unit',
            scorePercent: r.totalQuestions > 0 ? (r.totalCorrect / r.totalQuestions) * 100 : 0,
          })
        })
        .catch(() => {})
    }

    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [testData, answers, config, activeUnit, activeVariant, timeRemaining, addTaken, seen])
  // Time is up. Not from inside the countdown, which only knows the render that
  // started it: that scored every timed-out test as if nothing was answered.
  useEffect(() => {
    if (phase !== 'testing' || timeRemaining > 0) return
    const t = setTimeout(handleFinish, 0)
    return () => clearTimeout(t)
  }, [phase, timeRemaining, handleFinish])

  const goToMenu = useCallback(() => {
    setPhase('menu')
    setTestData(null)
    setResults(null)
    setActiveUnit(null)
    setReviewing(false)
  }, [])

  const nameOf = useCallback((topic: string) => recaps?.[topic]?.title ?? topicLabel(config, topic), [config, recaps])

  const startReview = useCallback(() => {
    if (!testData) return
    setPlan(planReview(config, testData, answers, seen, reviewed))
    setPhase('review')
  }, [config, testData, answers, seen, reviewed])

  const finishTopic = useCallback((topic: string, given: PracticeAnswer[]) => {
    setReviewed(prev => new Set([...prev, topic]))
    if (!given.length) return
    addPracticed(given.map(a => a.stem))
    // Best effort, like recording the test itself. Signed out it is refused and nothing is lost.
    void fetch('/api/unit-tests/review', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ courseSlug: config.courseSlug, answers: given }),
    }).catch(() => {})
  }, [config.courseSlug, addPracticed])

  const bgGradient =
    theme?.bgGradient ??
    'bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900'
  const badgeClass =
    theme?.badgeClass ??
    'bg-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'
  const accentBlock =
    theme?.accentBlock ??
    'border-blue-200 bg-blue-50 text-blue-900 dark:border-blue-800 dark:bg-blue-900/20 dark:text-blue-200'

  /* ------------------------------ MENU ------------------------------ */
  if (phase === 'menu') {
    return (
      <div className={`min-h-screen ${bgGradient}`}>
        <section className="container py-12 sm:py-16">
          <div className="mx-auto max-w-4xl text-center">
            <Link
              href={config.courseHubHref}
              className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
            >
              ← Back to {config.courseTitle}
            </Link>
            <div className={`mt-4 mb-3 inline-flex items-center gap-2 rounded-full ${badgeClass}`}>
              📝 {naming.plural}
            </div>
            <h1 className="mb-3 text-3xl font-black tracking-tight text-gray-900 sm:text-4xl md:text-5xl dark:text-white">
              {config.courseTitle} {naming.plural}
            </h1>
            <p className="mx-auto max-w-2xl text-base text-gray-600 sm:text-lg dark:text-gray-400">
              Pick a {naming.unit} to drill it head-on. Each {naming.unit} has{' '}
              <span className="font-semibold text-gray-800 dark:text-gray-200">
                {variantCount} versions with different questions
              </span>
              , and a short review of what you missed after each one.
            </p>
          </div>
        </section>

        <section className="container pb-16">
          <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2">
            {config.units.map(unit => (
              <div
                key={unit.id}
                ref={unit.id === assignedUnitId ? assignedRef : undefined}
                className={unit.id === assignedUnitId ? 'rounded-2xl ring-2 ring-accent ring-offset-2 dark:ring-offset-gray-900' : undefined}
              >
                {unit.id === assignedUnitId && (
                  <p className="mb-1 text-center text-xs font-semibold text-accent">📌 Assigned by your teacher</p>
                )}
                <UnitCard
                  unit={unit}
                  statuses={versionStatuses(config, unit.id, taken, seen)}
                  onStart={v => startTest(unit, v)}
                />
              </div>
            ))}
          </div>

          <div className={`mx-auto mt-10 max-w-3xl rounded-2xl border p-6 text-sm ${accentBlock}`}>
            <p className="font-semibold">How {naming.singular}s work</p>
            <ul className="mt-2 list-inside list-disc space-y-1">
              <li>Focused on a single {naming.exam} {naming.unit}, between a single-topic quiz and the full diagnostic.</li>
              <li>{variantCount} versions per {naming.unit}, and no question is in two of them.</li>
              <li>Roughly 90 seconds per question.</li>
              <li>Afterward you get your score, every question explained, and a short review of the topics you missed with new questions to try.</li>
            </ul>
          </div>
        </section>

        <ToolPageSeoBody subjectName={config.courseTitle} />
      </div>
    )
  }

  /* ----------------------------- TESTING ---------------------------- */
  if (phase === 'testing' && testData && activeUnit) {
    const q = testData.questions[currentIndex]
    const answered = answers.filter(a => a !== null).length
    const progressPct = Math.round((answered / testData.questions.length) * 100)
    return (
      <div className={`min-h-screen ${bgGradient}`}>
        <section className="container py-8 sm:py-10">
          <div className="mx-auto max-w-3xl">
            <div className="mb-4 flex items-center justify-between">
              <button
                onClick={() => {
                  if (window.confirm(`Quit this ${naming.singular}? Your progress will not be saved.`)) goToMenu()
                }}
                className="text-sm font-medium text-gray-500 hover:text-rose-600 dark:text-gray-400 dark:hover:text-rose-400"
              >
                ✕ Quit
              </button>
              <div className="rounded-full bg-white px-4 py-1.5 text-sm font-bold tabular-nums text-gray-800 shadow ring-1 ring-gray-200 dark:bg-gray-800 dark:text-gray-100 dark:ring-gray-700">
                ⏱ {formatTime(timeRemaining)}
              </div>
            </div>

            <div className="mb-2 flex items-center justify-between text-xs font-medium text-gray-600 dark:text-gray-400">
              <span className="flex items-center gap-2">
                <span>{activeUnit.icon} {activeUnit.shortName} · Version {activeVariant}</span>
                {/* Digital SAT supplies Desmos on Math domains only. */}
                {config.courseSlug === 'sat-prep' && isSatMathDomain(activeUnit.id) && (
                  <DesmosCalculatorLink label="Calculator" />
                )}
              </span>
              <span>
                Question {currentIndex + 1} of {testData.questions.length}
              </span>
            </div>
            <div className="mb-6 h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
              <div
                className={`h-full bg-gradient-to-r ${activeUnit.color} transition-all`}
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
              <QuestionFigure svg={q.figure} alt={q.figureAlt} />
              <RichText
                text={q.question}
                className="mb-5 block text-base font-medium text-gray-900 sm:text-lg dark:text-white"
              />
              <div className="space-y-2">
                {q.options.map((opt, i) => {
                  const selected = answers[currentIndex] === i
                  return (
                    <button
                      key={i}
                      onClick={() => {
                        const next = [...answers]
                        next[currentIndex] = i
                        setAnswers(next)
                      }}
                      className={`w-full rounded-xl border px-4 py-3 text-left text-sm transition sm:text-base ${
                        selected
                          ? 'border-blue-500 bg-blue-50 text-blue-900 ring-2 ring-blue-300 dark:border-blue-400 dark:bg-blue-900/30 dark:text-blue-100'
                          : 'border-gray-200 bg-white text-gray-800 hover:border-blue-300 hover:bg-blue-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700'
                      }`}
                    >
                      <span className="mr-2 inline-block w-5 font-bold text-gray-500 dark:text-gray-400">
                        {String.fromCharCode(65 + i)}.
                      </span>
                      <RichText text={opt} />
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <button
                onClick={() => setCurrentIndex(i => Math.max(0, i - 1))}
                disabled={currentIndex === 0}
                className="rounded-xl border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
              >
                ← Previous
              </button>

              {currentIndex < testData.questions.length - 1 ? (
                <button
                  onClick={() => setCurrentIndex(i => Math.min(testData.questions.length - 1, i + 1))}
                  className={`rounded-xl bg-gradient-to-r ${activeUnit.color} px-6 py-2.5 text-sm font-semibold text-white shadow transition hover:shadow-lg`}
                >
                  Next →
                </button>
              ) : (
                <button
                  onClick={() => {
                    if (
                      answered < testData.questions.length &&
                      !window.confirm(
                        `You have ${testData.questions.length - answered} unanswered question(s). Submit anyway?`,
                      )
                    )
                      return
                    handleFinish()
                  }}
                  className="rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-2.5 text-sm font-semibold text-white shadow transition hover:shadow-lg"
                >
                  Submit Test ✓
                </button>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {testData.questions.map((_, i) => {
                const filled = answers[i] !== null
                const current = i === currentIndex
                return (
                  <button
                    key={i}
                    onClick={() => setCurrentIndex(i)}
                    className={`h-9 w-9 rounded-lg text-xs font-semibold transition ${
                      current
                        ? 'bg-blue-600 text-white ring-2 ring-blue-300'
                        : filled
                        ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200 dark:bg-emerald-900/40 dark:text-emerald-200'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300'
                    }`}
                    aria-label={`Jump to question ${i + 1}`}
                  >
                    {i + 1}
                  </button>
                )
              })}
            </div>
          </div>
        </section>
      </div>
    )
  }

  const statuses = activeUnit ? versionStatuses(config, activeUnit.id, taken, seen) : []
  const next = nextVersion(statuses)
  const nextIsNew = !!next && next.repeats === 0

  /* ----------------------- FIX WHAT YOU MISSED ----------------------- */
  if (phase === 'review' && plan && testData && activeUnit) {
    const tool = TOOL_COURSES.find(c => toolCourseSlug(c) === config.courseSlug)
    const left = missedByTopic(config, testData, answers).filter(t => !reviewed.has(t.topic)).length
    const steps: NextStep[] = [
      ...(left > 0 ? [{ label: `Review ${left} more ${left === 1 ? 'topic' : 'topics'} you missed`, onClick: startReview, primary: true }] : []),
      ...(next ? [{ label: `Take version ${next.variant}`, note: versionNote(next), onClick: () => startTest(activeUnit, next.variant), primary: left === 0 && nextIsNew }] : []),
      ...(tool ? [{ label: 'More practice questions', note: 'Pick the topics yourself in the question bank', href: qbankHref(tool) }] : []),
      { label: `Pick another ${naming.unit}`, onClick: goToMenu },
      { label: 'Go back to my results', onClick: () => setPhase('results') },
    ]
    return (
      <div className={`min-h-screen ${bgGradient}`}>
        <section className="container py-12">
          <FixWhatYouMissed
            key={plan.topics.map(t => t.topic).join()}
            topics={plan.topics}
            minutes={plan.minutes}
            recaps={recaps}
            nameOf={nameOf}
            nextSteps={steps}
            onTopicDone={finishTopic}
            onBack={() => setPhase('results')}
          />
        </section>
      </div>
    )
  }

  /* ----------------------------- RESULTS ---------------------------- */
  if (phase === 'results' && results && testData && activeUnit) {
    const styles = levelStyles(results.level)
    const missedTopics = missedByTopic(config, testData, answers).map(t => t.topic)
    const toReview = planReview(config, testData, answers, seen, reviewed)

    return (
      <div className={`min-h-screen ${bgGradient}`}>
        <section className="container py-12">
          <div className="mx-auto max-w-3xl">
            <div className="rounded-3xl border border-gray-200 bg-white p-5 sm:p-8 shadow-sm dark:border-gray-700 dark:bg-gray-800">
              <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                {activeUnit.icon} {activeUnit.name} · Version {activeVariant}
              </div>
              <h1 className="mb-4 text-3xl font-black text-gray-900 sm:text-4xl dark:text-white">
                {results.percentage}%: {results.totalCorrect} of {results.totalQuestions} correct
              </h1>
              <span
                className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold ring-1 ${styles.bg} ${styles.color} ${styles.ring}`}
              >
                {styles.label}
              </span>
              {repeatsBefore > 0 && (
                <p className="mt-4 flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                  <RefreshCw className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  <span>
                    <span className="font-semibold">Repeat score.</span>{' '}
                    {repeatsBefore >= results.totalQuestions
                      ? 'You had seen all of these questions before'
                      : `You had seen ${repeatsBefore} of these ${results.totalQuestions} questions before`}
                    , so it may be higher than a new version would give.
                  </span>
                </p>
              )}

              {toReview.topics.length > 0 ? (
                <div className="mt-6 rounded-2xl border border-gray-200 bg-gray-50 p-5 dark:border-gray-700 dark:bg-gray-900/40">
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white">Fix what you missed</h2>
                  <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">
                    About {toReview.minutes} minutes: the key ideas, the questions you got wrong, then a few to try.
                  </p>
                  <p className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
                    {recaps && toReview.topics.map(t => nameOf(t.topic)).join(' · ')}
                    {toReview.remaining > 0 && ` · and ${toReview.remaining} more after that`}
                  </p>
                  <button
                    onClick={startReview}
                    className="mt-4 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white shadow transition hover:bg-accent-hover"
                  >
                    Start the review
                  </button>
                </div>
              ) : (
                <p className="mt-6 text-gray-700 dark:text-gray-300">
                  {missedTopics.length ? 'You have reviewed every topic you missed.' : 'You got every question right. Nothing to fix here.'}
                </p>
              )}

              <div className="mt-6 flex flex-wrap gap-3">
                {next && next.variant !== activeVariant && (
                  <button onClick={() => startTest(activeUnit, next.variant)} className={resultsBtn}>
                    Take version {next.variant}
                    <span className="block text-xs font-normal text-gray-600 dark:text-gray-400">{versionNote(next)}</span>
                  </button>
                )}
                <button onClick={() => setReviewing(r => !r)} className={resultsBtn}>
                  {reviewing ? 'Hide the questions' : 'See every question'}
                </button>
                <button onClick={goToMenu} className={resultsBtn}>
                  Pick another {naming.unit}
                </button>
                <button onClick={() => startTest(activeUnit, activeVariant)} className={resultsBtn}>
                  Retake version {activeVariant}
                  <span className="block text-xs font-normal text-gray-600 dark:text-gray-400">Same questions</span>
                </button>
              </div>
            </div>

            <LearnMore topics={missedTopics} recaps={recaps} nameOf={nameOf} />

            {/* Ad — on the results screen, after the score breakdown */}
            <InArticleAd />

            {reviewing && (
              <div className="mt-6 space-y-4">
                {testData.questions.map((q, i) => {
                  const userAnswer = answers[i]
                  const correct = userAnswer === q.correctAnswer
                  return (
                    <div
                      key={i}
                      className={`rounded-2xl border p-5 ${
                        correct
                          ? 'border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-900/10'
                          : 'border-rose-200 bg-rose-50 dark:border-rose-800 dark:bg-rose-900/10'
                      }`}
                    >
                      <p className="mb-3 text-sm font-semibold text-gray-500 dark:text-gray-400">
                        Question {i + 1} {correct ? '· Correct' : '· Incorrect'}
                      </p>
                      <QuestionFigure svg={q.figure} alt={q.figureAlt} size="sm" className="mb-3" />
                      <RichText
                        text={q.question}
                        className="mb-3 block font-medium text-gray-900 dark:text-white"
                      />
                      <ul className="mb-3 space-y-1 text-sm">
                        {q.options.map((opt, j) => {
                          const isCorrect = j === q.correctAnswer
                          const isUser = j === userAnswer
                          return (
                            <li
                              key={j}
                              className={`rounded-lg px-3 py-2 ${
                                isCorrect
                                  ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/30 dark:text-emerald-100'
                                  : isUser
                                  ? 'bg-rose-100 text-rose-900 dark:bg-rose-900/30 dark:text-rose-100'
                                  : 'text-gray-700 dark:text-gray-300'
                              }`}
                            >
                              <span className="mr-2 font-bold">{String.fromCharCode(65 + j)}.</span>
                              <RichText text={opt} />
                              {isCorrect && <span className="ml-2 text-xs font-bold">(correct)</span>}
                              {isUser && !isCorrect && (
                                <span className="ml-2 text-xs font-bold">(your answer)</span>
                              )}
                            </li>
                          )
                        })}
                      </ul>
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        <span className="font-semibold">Explanation:</span>{' '}
                        <RichText text={q.explanation} />
                      </p>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </section>
      </div>
    )
  }

  return null
}

const resultsBtn =
  'rounded-xl border border-gray-300 bg-white px-5 py-2.5 text-left text-sm font-semibold text-gray-800 transition hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700'

/** "All new questions", or how much of a version is a repeat. */
function versionNote(s: VersionStatus): string {
  if (s.repeats === 0) return 'All new questions'
  return s.repeats >= s.total ? 'Repeat: you have seen these questions' : `${s.total - s.repeats} of ${s.total} questions are new`
}

function UnitCard({ unit, statuses, onStart }: { unit: UnitDef; statuses: VersionStatus[]; onStart: (variant: number) => void }) {
  const next = nextVersion(statuses)
  const size = statuses[0]?.total ?? 0
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r text-2xl ${unit.color}`}
          aria-hidden
        >
          <span>{unit.icon}</span>
        </div>
        <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-semibold text-gray-600 dark:bg-gray-700 dark:text-gray-300">
          {unit.exam_weight} of exam
        </span>
      </div>
      <h3 className="mb-1 text-lg font-bold text-gray-900 dark:text-white">{unit.name}</h3>
      <p className="mb-3 text-sm text-gray-600 dark:text-gray-400">{unit.description}</p>
      <p className="mb-4 text-xs font-medium text-gray-600 dark:text-gray-400">
        {size} questions · ~{Math.max(5, Math.round(size * 1.5))} min
      </p>

      {next && (
        <button
          onClick={() => onStart(next.variant)}
          className="w-full rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-white shadow transition hover:bg-accent-hover"
          aria-label={`Start version ${next.variant}, ${versionNote(next)}, ${unit.shortName}`}
        >
          Start version {next.variant}
          <span className="block text-xs font-normal text-white">{versionNote(next)}</span>
        </button>
      )}
      <div className="mt-3 grid grid-cols-4 gap-2">
        {statuses.map(s => (
          <button
            key={s.variant}
            onClick={() => onStart(s.variant)}
            className="rounded-lg border border-gray-300 px-2 py-1.5 text-sm font-semibold text-gray-800 transition hover:bg-gray-50 dark:border-gray-600 dark:text-gray-100 dark:hover:bg-gray-700"
            aria-label={`${s.variant}: ${s.lastScore !== null ? `last score ${s.lastScore}%, ` : ''}${versionNote(s)}, ${unit.shortName}`}
          >
            {s.variant}
            <span className="block text-[11px] font-normal text-gray-600 dark:text-gray-400">
              {s.lastScore !== null ? `${s.lastScore}%` : s.repeats === 0 ? 'New' : `${s.total - s.repeats} new`}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
