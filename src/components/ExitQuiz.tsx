'use client'

import { useState, useEffect, useCallback, useMemo , useRef } from 'react'
import ReportProblem from '@/components/ReportProblem'
import { preloadKatex } from '@/lib/katex-lazy'
import { renderRichText } from '@/lib/render-rich-text'
import { EXIT_QUIZ_PASS_FRACTION, EXIT_QUIZ_REDO_FRACTION, TOPIC_CLEAR_PERCENT } from '@/lib/mastery'
import { competitiveHrefForCourse } from '@/lib/competitive-course-map'
import Link from 'next/link'
import 'katex/dist/katex.min.css'
import ReferenceSheetModal from './ReferenceSheetModal'
import { hasReferenceSheet, getCourseSlugFromTopic } from '@/data/ap-reference-sheets'
import ScratchPad from '@/components/ScratchPad'
import DesmosCalculatorLink from '@/components/DesmosCalculatorLink'
import StudyPlanNextUp from '@/components/StudyPlanNextUp'
import PartPassageCard from '@/components/PartPassageCard'
import { OPTION_ORDER, shuffleOptions } from '@/lib/shuffle-options'
import QuestionFigure from '@/components/QuestionFigure'
import { isSatMathTopic } from '@/lib/sat-math-topics'
import { trackExitQuizComplete } from '@/lib/analytics'
import ShareResult from '@/components/ShareResult' // W11 plan E2: share an exit-quiz pass

interface ExitQuizQuestion {
  id: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
  category: string
  topicSlug?: string
  partNumber?: number
  /** Optional picture (inline SVG, drawn only after isSafeSvg) and its text alternative. */
  figure?: string
  figureAlt?: string
}

interface ExitQuizProps {
  topicSlug: string
  topicTitle: string
  courseSlug?: string
  questions: ExitQuizQuestion[]
  onComplete: (score: number, total: number, passed: boolean, mustRedoUnit: boolean, wrongTopicSlugs?: string[], wrongPartNumbers?: number[]) => void
  onCancel: () => void
  previousAttempts: number
  lastScore: number | null
  mustRedoUnit: boolean // from last attempt
  variant?: number // current content variant (1-3)
  seed?: number // generation seed — lets the server regenerate + regrade this exact quiz
  difficulty?: 'easy' | 'medium' | 'hard' | 'foundation-mix' | 'five-mix' // tier (or AP track mix, src/lib/ap-track.ts) the quiz was generated at
  includeLowYield?: boolean // the draw included low-yield items (student's lesson setting)
  onPracticeAtDifficulty?: (difficulty: 'easy' | 'medium' | 'hard') => void // re-open as tiered practice
  /**
   * Start a NEW graded attempt right away (fresh draw). Surfaces that can
   * redraw pass this; without it the results screen offers "Back to the
   * lesson" instead of promising a retake it cannot deliver.
   */
  onRetake?: (score: number, totalQuestions: number) => void | Promise<void>
  /** The quiz was failed: the parts to review, as soon as the result is recorded (the student may close the page here). */
  onNeedsReview?: (parts: number[]) => void
  /**
   * The lesson's parts (lesson surface only). With these, a failed quiz works
   * like the entrance quiz: the parts whose questions were missed are listed
   * and the one action is to review them, then retake — never a bare retry.
   */
  reviewParts?: { partNumber: number; title: string }[]
  /**
   * The server refused this quiz's AP track mix (409 TRACK_MIX_MISMATCH: the
   * student's track changed since the quiz was drawn, e.g. a teacher pinned
   * them to a harder one). Nothing was recorded. The lesson surface re-reads
   * its settings and redraws the quiz at the current track.
   */
  onTrackMixRejected?: () => void | Promise<void>
  /**
   * The topic was already cleared before this quiz opened (a practice retake):
   * a pass is still recorded, but analytics does not count it as a new clear.
   */
  alreadyCleared?: boolean
}

// Render text with markdown tables and KaTeX math
function renderLatex(text: string): string {
  return renderRichText(text)
}

export default function ExitQuiz({
  topicSlug,
  topicTitle,
  courseSlug,
  questions,
  onComplete,
  onCancel,
  previousAttempts,
  lastScore: _lastScore,
  mustRedoUnit: _mustRedoUnit,
  variant,
  seed,
  difficulty,
  includeLowYield,
  onPracticeAtDifficulty,
  onRetake,
  onNeedsReview,
  reviewParts,
  onTrackMixRejected,
  alreadyCleared,
}: ExitQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)
  const [answers, setAnswers] = useState<{ questionId: string; selectedAnswer: number; correct: boolean; order: number }[]>([])
  const [quizComplete, setQuizComplete] = useState(false)
  // Flips once the results POST has settled (success or failure) — the
  // study-plan panel waits for it so its status fetch sees this attempt.
  const [submitSettled, setSubmitSettled] = useState(false)
  // The saved attempt's id, for the permanent "Review this quiz" link.
  const [savedAttemptId, setSavedAttemptId] = useState<string | null>(null)
  // The submit route refused the quiz's track mix (see onTrackMixRejected):
  // the results screen gives way to a short notice while the quiz is redrawn.
  const [trackMixRejected, setTrackMixRejected] = useState(false)
  const [startTime] = useState(Date.now())
  // One submission per mounted quiz, ever.
  const hasSubmittedRef = useRef(false)
  const [katexReady, setKatexReady] = useState(false)
  const [showReference, setShowReference] = useState(false)
  const [eliminatedOptions, setEliminatedOptions] = useState<Set<number>>(new Set())
  const resolvedCourseSlug = courseSlug || getCourseSlugFromTopic(topicSlug)
  // CourseEntranceQuiz reuses this component for COURSE-level quizzes
  // (topicSlug === courseSlug). There is no topic to clear, no topic
  // flashcards and no plan topic; its onComplete reveals the student's
  // personalized topic list, which is that surface's next step.
  const isCourseLevelQuiz = !!courseSlug && topicSlug === courseSlug
  const courseHref = resolvedCourseSlug ? `/courses/${resolvedCourseSlug}` : '/topics'
  const courseLabel = resolvedCourseSlug ? 'Back to course' : 'Browse more topics'
  const competitiveHref = competitiveHrefForCourse(resolvedCourseSlug, isCourseLevelQuiz ? undefined : topicSlug)

  // Eagerly load KaTeX on mount
  useEffect(() => { preloadKatex().then(() => setKatexReady(true)) }, [])

  const question = questions[currentQuestion]
  const totalQuestions = questions.length

  // Shuffle options so the correct answer position is randomized
  const shuffled = useMemo(
    () => question ? shuffleOptions(question.options, question.correctIndex, question.id + question.question) : { options: [], correctIndex: 0 },
    [question]
  )

  // Precompute rendered HTML for the current question.
  // `katexReady` is an intentional re-render trigger: renderLatex falls back to
  // raw text until KaTeX finishes loading async, so these memos must recompute
  // once it's ready even though katexReady isn't read inside the callback.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const renderedQuestion = useMemo(() => renderLatex(question?.question || ''), [question?.question, katexReady])
  const renderedOptions = useMemo(
    () => shuffled.options.map(o => renderLatex(o)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [shuffled.options, katexReady]
  )
  const renderedExplanation = useMemo(
    () => renderLatex(question?.explanation || ''),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [question?.explanation, katexReady]
  )

  const handleSelectAnswer = (index: number) => {
    if (showExplanation) return // already answered
    if (eliminatedOptions.has(index)) return // eliminated
    setSelectedAnswer(index)
  }

  const toggleEliminate = (idx: number) => {
    if (showExplanation) return
    setEliminatedOptions(prev => {
      const next = new Set(prev)
      if (next.has(idx)) {
        next.delete(idx)
      } else {
        next.add(idx)
        if (selectedAnswer === idx) setSelectedAnswer(null)
      }
      return next
    })
  }

  const handleConfirm = () => {
    if (selectedAnswer === null) return
    const correct = selectedAnswer === shuffled.correctIndex
    setShowExplanation(true)
    setAnswers(prev => [...prev, {
      questionId: question.id,
      order: OPTION_ORDER,
      selectedAnswer,
      correct
    }])
  }

  const handleGuessing = () => {
    setAnswers(prev => [...prev, {
      questionId: question.id,
      order: OPTION_ORDER,
      selectedAnswer: -1,
      correct: false
    }])
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(prev => prev + 1)
      setSelectedAnswer(null)
      setShowExplanation(false)
      setEliminatedOptions(new Set())
    } else {
      setQuizComplete(true)
    }
  }

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(prev => prev + 1)
      setSelectedAnswer(null)
      setShowExplanation(false)
      setEliminatedOptions(new Set())
    } else {
      // Quiz finished
      setQuizComplete(true)
    }
  }

  const score = useMemo(() => answers.filter(a => a.correct).length, [answers])
  const passThreshold = Math.ceil(totalQuestions * EXIT_QUIZ_PASS_FRACTION)
  const redoThreshold = Math.ceil(totalQuestions * EXIT_QUIZ_REDO_FRACTION)
  const passed = score >= passThreshold
  const quizMustRedoUnit = score < redoThreshold

  // Compute unique topic slugs where the student got wrong answers
  const wrongTopicSlugs = useMemo(() => {
    const wrongSlugs = new Set<string>()
    answers.forEach((a, i) => {
      if (!a.correct && questions[i]?.topicSlug) {
        wrongSlugs.add(questions[i].topicSlug!)
      }
    })
    return Array.from(wrongSlugs)
  }, [answers, questions])

  // Compute unique part numbers where the student got wrong answers (for variant retry targeting)
  const wrongPartNumbers = useMemo(() => {
    const wrongParts = new Set<number>()
    answers.forEach((a, i) => {
      if (!a.correct && questions[i]?.partNumber) {
        wrongParts.add(questions[i].partNumber!)
      }
    })
    return Array.from(wrongParts).sort((a, b) => a - b)
  }, [answers, questions])

  // The parts a failed quiz sends the student back to: every part a missed
  // question came from — or, if none could be placed, the whole lesson.
  const partsToReview = useMemo(() => {
    if (!reviewParts?.length) return wrongPartNumbers
    const known = new Set(reviewParts.map((p) => p.partNumber))
    const placed = wrongPartNumbers.filter((p) => known.has(p))
    return placed.length > 0 ? placed : reviewParts.map((p) => p.partNumber)
  }, [reviewParts, wrongPartNumbers])
  // Guard with a ref, never state. A `submitting` state flag cannot be a
  // dependency of this callback: setting it gives the callback a new identity,
  // which re-fires the effect below that depends on it — and resetting the flag
  // in `finally` reopens the guard before that re-run. That fed back on itself
  // at one POST per round-trip until the user navigated away, writing thousands
  // of duplicate attempts per quiz. A ref is read at call time and never
  // participates in identity, so it cannot re-trigger the effect.
  const submitResults = useCallback(async () => {
    if (hasSubmittedRef.current) return
    hasSubmittedRef.current = true
    let needsReview = !passed && !alreadyCleared
    try {
      const timeSpent = Math.round((Date.now() - startTime) / 1000)
      const res = await fetch('/api/exit-quiz/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topicSlug,
          score,
          totalQuestions,
          passed,
          mustRedoUnit: quizMustRedoUnit,
          answers,
          timeSpent,
          variant: variant ?? 1,
          ...(typeof seed === 'number' ? { seed } : {}),
          ...(difficulty ? { difficulty } : {}),
          ...(includeLowYield ? { includeLowYield: true } : {})
        })
      })
      if (res.ok) {
        const data = await res.json().catch(() => null)
        if (data?.passed === true) needsReview = false
        const id = data?.attemptId ?? data?.attempt?.id
        if (typeof id === 'string') setSavedAttemptId(id)
        // Key events: a recorded exit quiz (never a course-level entrance or
        // final quiz). The server's regraded verdict wins over the browser's;
        // a deduplicated re-post carries the same attempt id, so the once
        // guard drops it.
        if (typeof id === 'string' && !isCourseLevelQuiz) {
          trackExitQuizComplete({
            courseSlug: resolvedCourseSlug || '',
            topicSlug,
            scorePercent: totalQuestions > 0 ? (score / totalQuestions) * 100 : 0,
            passed: typeof data?.passed === 'boolean' ? data.passed : passed,
            attemptKey: id,
            alreadyCleared,
          })
        }
      } else if (res.status === 409) {
        const data = await res.json().catch(() => null)
        if (data?.code === 'TRACK_MIX_MISMATCH' && onTrackMixRejected) {
          needsReview = false
          setTrackMixRejected(true)
          await onTrackMixRejected()
        }
      }
    } catch (err) {
      console.error('Failed to submit exit quiz:', err)
    } finally {
      setSubmitSettled(true)
    }
    if (needsReview && reviewParts?.length) onNeedsReview?.(partsToReview)
  }, [startTime, topicSlug, score, totalQuestions, passed, quizMustRedoUnit, answers, variant, seed, difficulty, includeLowYield, onTrackMixRejected, isCourseLevelQuiz, resolvedCourseSlug, alreadyCleared, reviewParts, partsToReview, onNeedsReview])

  useEffect(() => {
    if (quizComplete) {
      submitResults()
    }
  }, [quizComplete, submitResults])

  // ===== QUIZ COMPLETE SCREEN =====
  if (quizComplete && trackMixRejected) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center" role="status">
          <h2 className="text-2xl font-bold mb-2">Your track changed</h2>
          <p className="text-gray-600 dark:text-gray-400">
            This quiz was drawn for a different difficulty track than the one you are on now, so it was not counted.
            Drawing a new quiz at your current track…
          </p>
        </div>
      </div>
    )
  }
  if (quizComplete) {
    const pct = Math.round((score / totalQuestions) * 100)
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center">
          <div className="text-6xl mb-4">
            {passed ? '🎉' : quizMustRedoUnit ? '📚' : '🔄'}
          </div>
          <h2 className="text-3xl font-bold mb-2">
            {passed ? 'Quiz Passed!' : 'Not Quite Yet'}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
            You scored <span className="font-bold text-2xl">{score}/{totalQuestions}</span> ({pct}%)
          </p>

          {/* Score breakdown bar */}
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-6 mb-6 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-1000 ${
                passed ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                quizMustRedoUnit ? 'bg-gradient-to-r from-red-500 to-orange-500' :
                'bg-gradient-to-r from-yellow-500 to-amber-500'
              }`}
              style={{ width: `${pct}%` }}
            />
          </div>

          {passed ? (
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-6 mb-6">
              <p className="text-green-800 dark:text-green-300 font-semibold text-lg">
                {isCourseLevelQuiz ? 'You passed!' : 'You cleared this topic!'}
              </p>
              <p className="text-green-600 dark:text-green-400 text-sm mt-2">
                {isCourseLevelQuiz
                  ? `You scored at least ${TOPIC_CLEAR_PERCENT}% on ${topicTitle}.`
                  : `${topicTitle} counts as done in your study plan, and its flashcards are now in your deck.`}
              </p>
              <ShareResult kind="exit-quiz" subject={topicTitle} score={score} other={totalQuestions} courseSlug={courseSlug} path={`/topics/${topicSlug}/interactive`} variant="compact" label="Share your pass" className="mt-4" />
            </div>
          ) : reviewParts && reviewParts.length > 0 ? (
            <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-6 mb-6">
              <p className="text-amber-800 dark:text-amber-300 font-semibold text-lg">
                Not yet. Review the parts you missed, then retake.
              </p>
              <p className="text-amber-700 dark:text-amber-400 text-sm mt-2">
                You need {passThreshold}/{totalQuestions} to pass. The parts below are where your missed questions came from; work through them and the quiz comes back with fresh questions.
              </p>
              <ul className="mt-4 space-y-2" aria-label="Parts to review">
                {reviewParts.map((pt) => {
                  const needs = partsToReview.includes(pt.partNumber)
                  return (
                    <li
                      key={pt.partNumber}
                      className={`flex items-center justify-between rounded-xl border-2 p-3 ${needs ? 'border-amber-300 bg-white dark:border-amber-700 dark:bg-gray-800' : 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20'}`}
                    >
                      <span className="flex items-center gap-3">
                        <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${needs ? 'bg-amber-200 text-amber-800 dark:bg-amber-800 dark:text-amber-200' : 'bg-green-200 text-green-800 dark:bg-green-800 dark:text-green-200'}`}>
                          {pt.partNumber}
                        </span>
                        <span className={`text-sm font-medium ${needs ? 'text-gray-900 dark:text-white' : 'text-green-800 dark:text-green-200'}`}>{pt.title}</span>
                      </span>
                      <span className={`text-xs font-semibold ${needs ? 'text-amber-700 dark:text-amber-300' : 'text-green-700 dark:text-green-300'}`}>
                        {needs ? '📚 Review' : '✓ Got it'}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>
          ) : quizMustRedoUnit ? (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 mb-6">
              <p className="text-red-800 dark:text-red-300 font-semibold text-lg">
                Review this section before retaking the quiz.
              </p>
              <p className="text-red-600 dark:text-red-400 text-sm mt-2">
                Score at least {redoThreshold}/{totalQuestions} to be able to retry the quiz directly, or {passThreshold}/{totalQuestions} to pass.
                Go through the section material again to reinforce your understanding.
              </p>
            </div>
          ) : (
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-6 mb-6">
              <p className="text-yellow-800 dark:text-yellow-300 font-semibold text-lg">
                You&apos;re close! You can retake the quiz immediately.
              </p>
              <p className="text-yellow-600 dark:text-yellow-400 text-sm mt-2">
                You need {passThreshold}/{totalQuestions} to pass. Review the explanations below and try again!
              </p>
            </div>
          )}

          {/* NEXT STEP FIRST (owner rule 2026-09-28). The action row sits ABOVE
              the answer review so a student never has to scroll past ten
              explanations to find out what to do next. On a pass the primary
              action is the student's next study step — the StudyPlanNextUp
              panel's next topic when this topic is in their diagnostic plan,
              else "Review your N flashcards" when this pass unlocked cards,
              else "Back to course". Competitive Mode is a secondary link.
              StudyPlanNextUp mounts only after the results POST settles so its
              fetches see this attempt. */}
          {passed ? (
            <div className="mt-2">
              {/* The part's practice passage, when one is waiting, comes before the move to the next topic. */}
              {submitSettled && !isCourseLevelQuiz && <PartPassageCard topicSlug={topicSlug} />}
              {isCourseLevelQuiz ? (
                <div className="flex justify-center">
                  <button
                    onClick={() => onComplete(score, totalQuestions, true, false, wrongTopicSlugs, wrongPartNumbers)}
                    className="px-8 py-3 rounded-xl font-semibold bg-gradient-to-r from-accent to-pink-600 text-white hover:from-accent-hover hover:to-pink-700 shadow-lg"
                  >
                    Continue →
                  </button>
                </div>
              ) : submitSettled ? (
                <StudyPlanNextUp
                  topicSlug={topicSlug}
                  completion="quiz"
                  quizPassed
                  fallback={({ hasPrimary }) => (
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                      <Link
                        href={courseHref}
                        className={
                          hasPrimary
                            ? 'px-6 py-3 rounded-xl font-semibold border-2 border-accent-light dark:border-accent-hover text-accent-hover dark:text-accent-muted hover:bg-accent-subtle dark:hover:bg-accent-light/30 text-center'
                            : 'px-8 py-3 rounded-xl font-semibold bg-gradient-to-r from-accent to-pink-600 text-white hover:from-accent-hover hover:to-pink-700 shadow-lg text-center'
                        }
                      >
                        {courseLabel}
                      </Link>
                    </div>
                  )}
                />
              ) : (
                <p className="text-sm text-gray-500 dark:text-gray-400" role="status">
                  Saving your result…
                </p>
              )}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm">
                {!isCourseLevelQuiz && (
                  <button
                    type="button"
                    onClick={() => onComplete(score, totalQuestions, true, false, wrongTopicSlugs, wrongPartNumbers)}
                    className="text-gray-600 dark:text-gray-300 hover:underline"
                  >
                    ← Back to the lesson
                  </button>
                )}
                {isCourseLevelQuiz && (
                  <Link href={courseHref} className="text-gray-600 dark:text-gray-300 hover:underline">
                    {courseLabel}
                  </Link>
                )}
                <Link
                  href={competitiveHref}
                  className="text-gray-600 dark:text-gray-300 hover:underline"
                >
                  ⚔️ Try Competitive Mode
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-2 flex flex-col sm:flex-row gap-4 justify-center">
              {reviewParts && reviewParts.length > 0 ? (
                <button
                  onClick={() => onComplete(score, totalQuestions, false, quizMustRedoUnit, wrongTopicSlugs, partsToReview)}
                  className="px-8 py-3 rounded-xl font-semibold bg-gradient-to-r from-accent to-pink-600 text-white hover:from-accent-hover hover:to-pink-700 shadow-lg"
                >
                  📚 Review {partsToReview.length === 1 ? 'this part' : `these ${partsToReview.length} parts`}
                </button>
              ) : quizMustRedoUnit ? (
                <button
                  onClick={() => onComplete(score, totalQuestions, false, true, wrongTopicSlugs, wrongPartNumbers)}
                  className="px-8 py-3 rounded-xl font-semibold bg-gradient-to-r from-accent to-pink-600 text-white hover:from-accent-hover hover:to-pink-700 shadow-lg"
                >
                  📚 Review This Section
                </button>
              ) : onRetake ? (
                <button
                  onClick={() => { onRetake(score, totalQuestions) }}
                  disabled={!submitSettled}
                  className="px-8 py-3 rounded-xl font-semibold bg-gradient-to-r from-yellow-500 to-amber-500 text-white hover:from-yellow-600 hover:to-amber-600 shadow-lg disabled:opacity-60"
                >
                  🔄 Retake Quiz Now
                </button>
              ) : (
                /* No redraw available on this surface — say what the button does. */
                <button
                  onClick={() => onComplete(score, totalQuestions, false, false, wrongTopicSlugs, wrongPartNumbers)}
                  className="px-8 py-3 rounded-xl font-semibold bg-gradient-to-r from-yellow-500 to-amber-500 text-white hover:from-yellow-600 hover:to-amber-600 shadow-lg"
                >
                  ← Back to the Lesson
                </button>
              )}
            </div>
          )}

          {/* Answer Review */}
          <div className="text-left mt-8">
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-bold">Review Your Answers</h3>
              {savedAttemptId && (
                <Link
                  href={`/review/exit/${savedAttemptId}`}
                  className="rounded text-sm font-medium text-accent hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring dark:text-accent-muted"
                >
                  Review this quiz →
                </Link>
              )}
            </div>
            <div className="space-y-4">
              {questions.map((q, i) => {
                const answer = answers[i]
                return (
                  <div key={i} className={`p-4 rounded-xl border ${
                    answer?.correct
                      ? 'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/10'
                      : 'border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/10'
                  }`}>
                    <div className="flex items-start gap-2">
                      <span className="text-lg">{answer?.correct ? '✅' : '❌'}</span>
                      <div className="flex-1">
                        <QuestionFigure svg={q.figure} alt={q.figureAlt} size="sm" className="mb-2" />
                        <p className="font-medium" dangerouslySetInnerHTML={{ __html: renderLatex(q.question) }} />
                        {!answer?.correct && (
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1" dangerouslySetInnerHTML={{ __html: renderLatex(q.explanation) }} />
                        )}
                        <div className="mt-1.5">
                          <ReportProblem questionId={String(q.id ?? i)} topicSlug={topicSlug} context={q.question.slice(0, 200)} />
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {onPracticeAtDifficulty && (
            <div className="mt-6 pt-5 border-t border-gray-200 dark:border-gray-700 text-center">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-3">
                Practice more at your level:
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {([
                  { d: 'easy' as const, label: 'Easy', cls: 'from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600' },
                  { d: 'medium' as const, label: 'Medium', cls: 'from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600' },
                  { d: 'hard' as const, label: 'Hard', cls: 'from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600' },
                ]).map(({ d, label, cls }) => (
                  <button
                    key={d}
                    onClick={() => onPracticeAtDifficulty(d)}
                    className={`px-5 py-2 rounded-lg font-semibold text-white text-sm shadow bg-gradient-to-r ${cls} ${difficulty === d ? 'ring-2 ring-offset-2 ring-gray-400 dark:ring-offset-gray-800' : ''}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
                Practice runs don&apos;t change your mastery: they&apos;re just extra reps at the level you choose.
              </p>
            </div>
          )}
        </div>
      </div>
    )
  }

  // ===== INTRO SCREEN (attempt info) =====
  // This is shown briefly as part of the quiz flow header

  // ===== QUESTION SCREEN =====
  return (
    <div className="max-w-2xl mx-auto p-3 sm:p-6">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-4 sm:p-8">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-6">
          <div className="min-w-0">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white break-words">
              Exit Quiz: {topicTitle}
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              {previousAttempts > 0 && `Attempt #${previousAttempts + 1} • `}
              Score {passThreshold}/{totalQuestions} ({TOPIC_CLEAR_PERCENT}%){' '}
              {isCourseLevelQuiz ? 'to pass' : 'to clear this topic and unlock its flashcards'}
            </p>
          </div>
          <button
            onClick={onCancel}
            className="shrink-0 p-2 -m-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 text-sm"
          >
            ✕ Cancel
          </button>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            Question {currentQuestion + 1}/{totalQuestions}
          </span>
          <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-accent to-pink-500 h-2 rounded-full transition-all"
              style={{ width: `${((currentQuestion + (showExplanation ? 1 : 0)) / totalQuestions) * 100}%` }}
            />
          </div>
          <span className="text-sm font-semibold text-green-600 dark:text-green-400">
            {score}/{currentQuestion + (showExplanation ? 1 : 0)}
          </span>
        </div>

        {/* Category tag */}
        <div className="mb-4">
          <span className="text-xs font-medium px-2 py-1 rounded-full bg-accent-light dark:bg-accent-light/30 text-accent-hover dark:text-accent-muted">
            {question.category}
          </span>
        </div>

        {/* Reference material & tools */}
        <div className="flex gap-2 mb-4">
          {resolvedCourseSlug && hasReferenceSheet(resolvedCourseSlug) && (
            <button
              onClick={() => setShowReference(true)}
              className="text-xs font-medium px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              📋 Reference Sheet
            </button>
          )}
          <ScratchPad storageKey={`exit-quiz-${topicSlug}`} />
          {isSatMathTopic(topicSlug) && <DesmosCalculatorLink />}
        </div>
        <ReferenceSheetModal open={showReference} onClose={() => setShowReference(false)} courseSlug={resolvedCourseSlug} topicSlug={topicSlug} />

        {/* Question */}
        <QuestionFigure svg={question.figure} alt={question.figureAlt} />
        <div
          className="text-base sm:text-lg font-medium text-gray-900 dark:text-white mb-6 leading-relaxed break-words overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: renderedQuestion }}
        />

        {/* Options */}
        <div className="space-y-3 mb-6" role="radiogroup" aria-label={`Answer choices for question ${currentQuestion + 1}`}>
          {question.options.map((_, i) => {
            const isSelected = selectedAnswer === i
            const isCorrect = i === shuffled.correctIndex
            const isEliminated = eliminatedOptions.has(i)
            let style = 'border-gray-200 dark:border-gray-600 hover:border-accent-muted dark:hover:border-accent cursor-pointer'

            if (showExplanation) {
              if (isCorrect) {
                style = 'border-green-500 bg-green-50 dark:bg-green-900/20 dark:border-green-500'
              } else if (isSelected && !isCorrect) {
                style = 'border-red-500 bg-red-50 dark:bg-red-900/20 dark:border-red-500'
              } else {
                style = 'border-gray-200 dark:border-gray-700 opacity-50'
              }
            } else if (isSelected) {
              style = 'border-accent bg-accent-subtle dark:bg-accent-light/20 dark:border-accent ring-2 ring-accent-muted dark:ring-accent'
            }

            return (
              <div key={i} className="relative group">
                <button
                  onClick={() => handleSelectAnswer(i)}
                  disabled={showExplanation || isEliminated}
                  role="radio"
                  aria-checked={isSelected}
                  aria-disabled={showExplanation || isEliminated}
                  className={`w-full text-left p-3 sm:p-4 pr-10 rounded-xl border-2 transition-all ${style} ${
                    isEliminated && !showExplanation ? 'opacity-45 line-through decoration-2 decoration-gray-400 dark:decoration-gray-500 cursor-default' : ''
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                      showExplanation && isCorrect ? 'bg-green-500 text-white' :
                      showExplanation && isSelected && !isCorrect ? 'bg-red-500 text-white' :
                      isSelected ? 'bg-accent text-white' :
                      'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                    }`}>
                      {String.fromCharCode(65 + i)}
                    </div>
                    <span
                      className="text-gray-900 dark:text-white min-w-0 flex-1 break-words overflow-x-auto"
                      dangerouslySetInnerHTML={{ __html: renderedOptions[i] }}
                    />
                  </div>
                </button>
                {/* Eliminate / restore button */}
                {!showExplanation && (
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleEliminate(i) }}
                    title={isEliminated ? 'Restore this answer' : 'Eliminate this answer'}
                    aria-label={isEliminated ? `Restore answer ${String.fromCharCode(65 + i)}` : `Eliminate answer ${String.fromCharCode(65 + i)}`}
                    aria-pressed={isEliminated}
                    className={`absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center transition-all text-xs font-bold ${
                      isEliminated
                        ? 'bg-gray-300 dark:bg-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-400 dark:hover:bg-gray-500'
                        : 'bg-transparent text-gray-400 dark:text-gray-500 opacity-40 sm:opacity-0 sm:group-hover:opacity-100 group-focus-within:opacity-100 focus:opacity-100 hover:bg-red-100 hover:text-red-500 dark:hover:bg-red-900/30 dark:hover:text-red-400'
                    }`}
                  >
                    ✕
                  </button>
                )}
              </div>
            )
          })}
        </div>

        {/* Explanation */}
        {showExplanation && (
          <div className={`p-4 rounded-xl mb-6 ${
            answers[answers.length - 1]?.correct
              ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
              : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
          }`}>
            <p className="font-semibold mb-1">
              {answers[answers.length - 1]?.correct ? '✅ Correct!' : '❌ Incorrect'}
            </p>
            <p
              className="text-sm text-gray-700 dark:text-gray-300"
              dangerouslySetInnerHTML={{ __html: renderedExplanation }}
            />
          </div>
        )}

        {/* Action buttons */}
        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
          {!showExplanation ? (
            <>
              <button
                onClick={handleGuessing}
                className="w-full sm:w-auto px-4 sm:px-6 py-3 rounded-xl font-semibold border-2 border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                I Would Be Guessing
              </button>
              <button
                onClick={handleConfirm}
                disabled={selectedAnswer === null}
                className="w-full sm:w-auto px-4 sm:px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-accent to-pink-600 text-white hover:from-accent-hover hover:to-pink-700 disabled:opacity-40 disabled:cursor-not-allowed shadow-lg"
              >
                Confirm Answer
              </button>
            </>
          ) : (
            <button
              onClick={handleNext}
              className="w-full sm:w-auto px-4 sm:px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-accent to-pink-600 text-white hover:from-accent-hover hover:to-pink-700 shadow-lg"
            >
              {currentQuestion < totalQuestions - 1 ? 'Next Question →' : 'See Results'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
