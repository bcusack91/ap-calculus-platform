'use client'

import { useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import type { PartPassageReview, PublicPartPassage } from '@/lib/part-passage'
import MCATFigure from '@/components/MCATFigure'
import { RichTextBlock, SafeSvgFigure } from '@/components/MCATDiagnosticVisuals'
import { OptionList } from '@/components/AttemptReview'
import StudyPlanNextUp from '@/components/StudyPlanNextUp'
import { FIGURE_THEME_CLASSES } from '@/lib/lesson-figure'

/**
 * The end-of-part practice passage: the passage on the left, its questions on
 * the right, answered together and checked once, the way a passage set is
 * worked on the exam. After checking, every option shows why it is right or
 * wrong, and the panel below leads to the next topic.
 */
export default function PartPassageRunner({
  topicSlug,
  topicTitle,
  topicHref,
  passage,
  repeat,
  initialReview,
}: {
  topicSlug: string
  topicTitle: string
  topicHref: string
  passage: PublicPartPassage
  /** This is the second passage, shown on a repeat of the part. */
  repeat: boolean
  /** A finished sitting: opens straight on the review. */
  initialReview: PartPassageReview | null
}) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => passage.questions.map(() => null))
  const [struck, setStruck] = useState<Record<string, boolean>>({})
  const [review, setReview] = useState<PartPassageReview | null>(initialReview)
  const [justFinished, setJustFinished] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showPassageMobile, setShowPassageMobile] = useState(true)
  const startedAt = useRef(Date.now())
  const unanswered = answers.filter((a) => a == null).length

  const submit = async () => {
    if (saving) return
    setSaving(true)
    setError(null)
    try {
      const res = await fetch('/api/part-passage/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topicSlug, passageId: passage.id, answers, durationMs: Date.now() - startedAt.current }),
      })
      const data = await res.json().catch(() => null)
      if (!res.ok || !data?.review) throw new Error(data?.error || 'Could not check your answers')
      setReview(data.review)
      setJustFinished(true)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not check your answers. Try again.')
    } finally {
      setSaving(false)
    }
  }

  const passagePane = useMemo(
    () => (
      <div className="space-y-4">
        {passage.blocks.map((b, i) =>
          'text' in b ? (
            <RichTextBlock key={i} text={b.text} className="prose prose-sm max-w-none leading-relaxed text-gray-800 dark:prose-invert dark:text-gray-200" />
          ) : b.figure.chart ? (
            <figure key={i}>
              <MCATFigure spec={{ ...b.figure.chart, title: `${b.figure.label}. ${b.figure.caption}` }} />
            </figure>
          ) : (
            <figure key={i} className="rounded-xl border border-gray-200 bg-gray-50 p-3 dark:border-gray-700 dark:bg-gray-900/40">
              {b.figure.svg && (
                <div role="img" aria-label={b.figure.alt}>
                  <SafeSvgFigure svg={b.figure.svg} className={`${FIGURE_THEME_CLASSES} overflow-x-auto rounded-lg p-2 [&>svg]:mx-auto [&>svg]:h-auto [&>svg]:w-full [&>svg]:max-w-xl`} />
                </div>
              )}
              {b.figure.table && <RichTextBlock text={b.figure.table} className="prose prose-sm max-w-none overflow-x-auto dark:prose-invert" />}
              <figcaption className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                <RichTextBlock text={`**${b.figure.label}.** ${b.figure.caption}`} />
              </figcaption>
            </figure>
          ),
        )}
      </div>
    ),
    [passage],
  )

  return (
    <main className="mx-auto max-w-7xl px-4 py-6">
      <Link href={topicHref} className="inline-flex items-center gap-1 text-sm text-gray-600 hover:underline dark:text-gray-300">
        <ArrowLeft className="h-4 w-4" aria-hidden /> {topicTitle}
      </Link>
      <div className="mt-2 mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-accent dark:text-accent-muted">
            {repeat ? 'Practice passage 2' : 'Practice passage'} · {passage.questions.length} questions
          </p>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{passage.title}</h1>
        </div>
        {review && (
          <p className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-lg font-bold text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-white" role="status">
            <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" aria-hidden />
            {review.score} of {review.total} correct
          </p>
        )}
      </div>
      {!review && (
        <p className="mb-4 text-sm text-gray-700 dark:text-gray-300">
          Work it like the exam: read the passage, answer every question, then check them together. Aim for about 10 minutes. No calculator.
        </p>
      )}

      <button
        onClick={() => setShowPassageMobile((v) => !v)}
        className="mb-3 w-full rounded-lg border border-gray-200 py-2 text-sm font-medium text-gray-700 lg:hidden dark:border-gray-700 dark:text-gray-300"
        aria-expanded={showPassageMobile}
      >
        {showPassageMobile ? 'Hide' : 'Show'} passage
      </button>
      <div className="grid gap-6 lg:grid-cols-2">
        <section aria-label="Passage" className={`${showPassageMobile ? '' : 'hidden'} lg:block`}>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto dark:border-gray-700 dark:bg-gray-800">
            {passagePane}
          </div>
        </section>

        <section aria-label="Questions" className="space-y-5">
          {passage.questions.map((q, qi) => {
            const reviewed = review?.questions[qi]
            return (
              <div key={qi} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                <div className="mb-3 flex gap-2 text-gray-900 dark:text-white">
                  <span className="font-bold">{qi + 1}.</span>
                  <RichTextBlock text={q.question} className="min-w-0 flex-1 font-medium" />
                </div>
                {reviewed ? (
                  <OptionList item={reviewed} chosenIndex={reviewed.chosenIndex} ready />
                ) : (
                  <div role="radiogroup" aria-label={`Question ${qi + 1}`} className="space-y-2">
                    {q.options.map((opt, oi) => {
                      const picked = answers[qi] === oi
                      const isStruck = !!struck[`${qi}:${oi}`]
                      return (
                        <div key={oi} className="flex items-center gap-2">
                          <button
                            role="radio"
                            aria-checked={picked}
                            onClick={() => setAnswers((a) => a.map((v, i) => (i === qi ? oi : v)))}
                            className={`flex min-w-0 flex-1 items-start gap-2 rounded-lg border px-3 py-2 text-left text-sm ${
                              picked
                                ? 'border-accent bg-accent-subtle text-gray-900 dark:bg-accent-light/20 dark:text-white'
                                : 'border-gray-200 text-gray-800 hover:border-accent-light dark:border-gray-700 dark:text-gray-200'
                            } ${isStruck && !picked ? 'opacity-50 line-through' : ''}`}
                          >
                            <span className="font-bold">{String.fromCharCode(65 + oi)}.</span>
                            <RichTextBlock text={opt} className="min-w-0 flex-1" />
                          </button>
                          <button
                            onClick={() => setStruck((s) => ({ ...s, [`${qi}:${oi}`]: !isStruck }))}
                            aria-pressed={isStruck}
                            aria-label={`${isStruck ? 'Restore' : 'Cross out'} option ${String.fromCharCode(65 + oi)}`}
                            className="shrink-0 text-xs text-gray-500 hover:text-red-600 dark:text-gray-400"
                          >
                            {isStruck ? 'restore' : 'cross out'}
                          </button>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}

          {!review ? (
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={submit}
                disabled={saving || unanswered > 0}
                className="rounded-xl bg-accent px-6 py-3 font-semibold text-white hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving ? 'Checking…' : 'Check my answers'}
              </button>
              {unanswered > 0 && (
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {unanswered} {unanswered === 1 ? 'question' : 'questions'} left to answer
                </p>
              )}
              {error && <p className="text-sm text-red-700 dark:text-red-400" role="alert">{error}</p>}
            </div>
          ) : (
            <div className="rounded-2xl border border-gray-200 bg-white p-5 text-center shadow-sm dark:border-gray-700 dark:bg-gray-800">
              <p className="mb-4 text-sm text-gray-700 dark:text-gray-300">
                {justFinished
                  ? 'Read the note under every option, including the ones you got right: the wrong answers are the mistakes the exam is built to catch.'
                  : 'You finished this passage. Your answers and the explanations stay here.'}
              </p>
              <StudyPlanNextUp
                topicSlug={topicSlug}
                completion="quiz"
                quizPassed
                fallback={({ hasPrimary }) => (
                  <Link
                    href={topicHref}
                    className={
                      hasPrimary
                        ? 'inline-block rounded-xl border-2 border-accent-light px-6 py-3 font-semibold text-accent-hover hover:bg-accent-subtle dark:border-accent-hover dark:text-accent-muted'
                        : 'inline-block rounded-xl bg-accent px-6 py-3 font-semibold text-white hover:bg-accent-hover'
                    }
                  >
                    Back to the lesson
                  </Link>
                )}
              />
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
