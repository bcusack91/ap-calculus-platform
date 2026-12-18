'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Flame, Check, X, ArrowRight } from 'lucide-react'
import { MathText } from '@/components/MathText'
import { shuffleOptions } from '@/lib/shuffle-options'

interface Question {
  question: string
  options: string[]
  correctAnswer: number
  explanation?: string
  passage?: string
}

interface Props {
  /** The course's daily-question feed, e.g. /api/ap-calcab-daily-question. */
  apiPath: string
  courseName: string
  /** Where "more like this" goes: the diagnostic when there is one. */
  nextHref: string
  nextLabel: string
  dailyHref: string
}

const LETTERS = ['A', 'B', 'C', 'D', 'E']

/**
 * Today's question for a course, playable on the landing page with no account.
 *
 * A landing page of links gives a visitor nothing to do. This puts one real
 * question in front of them: pick an answer, see at once whether it was right
 * and why, then go on to the diagnostic. It loads after the page does, so the
 * page stays static, and it renders nothing if the feed fails.
 */
export default function CourseTryQuestionClient({ apiPath, courseName, nextHref, nextLabel, dailyHref }: Props) {
  const [q, setQ] = useState<Question | null>(null)
  const [failed, setFailed] = useState(false)
  const [picked, setPicked] = useState<number | null>(null)

  useEffect(() => {
    let live = true
    fetch(apiPath)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        const raw = data?.questions?.[0]?.question as Question | undefined
        if (!raw || !Array.isArray(raw.options) || raw.options.length < 2 || typeof raw.correctAnswer !== 'number') {
          throw new Error('no question')
        }
        const s = shuffleOptions(raw.options, raw.correctAnswer, raw.question)
        if (live) setQ({ ...raw, options: s.options, correctAnswer: s.correctIndex })
      })
      .catch(() => live && setFailed(true))
    return () => {
      live = false
    }
  }, [apiPath])

  if (failed) return null

  const answered = picked !== null
  const right = answered && q !== null && picked === q.correctAnswer

  return (
    <section className="container pb-10" aria-labelledby="try-question-heading">
      <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border-2 border-accent-muted bg-white shadow-sm dark:border-accent-light/40 dark:bg-gray-800">
        <div className="flex flex-wrap items-center justify-between gap-2 bg-accent-subtle px-5 py-3 dark:bg-accent-light/20">
          <h2 id="try-question-heading" className="flex items-center gap-2 text-base font-bold text-gray-900 dark:text-white">
            <Flame className="h-5 w-5 text-orange-500" aria-hidden />
            Can you get today&apos;s {courseName} question?
          </h2>
          <span className="text-xs font-medium text-gray-700 dark:text-gray-300">No account needed</span>
        </div>

        <div className="min-h-[16rem] p-5 sm:p-6">
          {!q ? (
            <div className="animate-pulse space-y-3" aria-hidden>
              <div className="h-4 w-11/12 rounded bg-gray-200 dark:bg-gray-700" />
              <div className="h-4 w-8/12 rounded bg-gray-200 dark:bg-gray-700" />
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="h-11 rounded-xl bg-gray-100 dark:bg-gray-700/60" />
              ))}
            </div>
          ) : (
            <>
              {q.passage && (
                <div className="mb-4 rounded-xl bg-gray-50 p-4 text-sm text-gray-800 dark:bg-gray-900/40 dark:text-gray-200">
                  <MathText text={q.passage} />
                </div>
              )}
              <div className="text-base font-medium text-gray-900 dark:text-white">
                <MathText text={q.question} />
              </div>
              <div className="mt-4 grid gap-2" role="group" aria-label="Answer choices">
                {q.options.map((opt, i) => {
                  const isRight = i === q.correctAnswer
                  const isPicked = i === picked
                  let tone = 'border-gray-200 bg-white hover:border-accent hover:bg-accent-subtle dark:border-gray-600 dark:bg-gray-800 dark:hover:bg-accent-light/20'
                  if (answered && isRight) tone = 'border-green-500 bg-green-50 dark:border-green-500 dark:bg-green-900/30'
                  else if (answered && isPicked) tone = 'border-red-400 bg-red-50 dark:border-red-500 dark:bg-red-900/30'
                  else if (answered) tone = 'border-gray-200 bg-white opacity-60 dark:border-gray-700 dark:bg-gray-800'
                  return (
                    <button
                      key={i}
                      type="button"
                      disabled={answered}
                      onClick={() => setPicked(i)}
                      className={`flex w-full items-center gap-3 rounded-xl border-2 px-4 py-2.5 text-left text-gray-900 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-default dark:text-gray-100 ${tone}`}
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gray-100 text-sm font-bold text-gray-700 dark:bg-gray-700 dark:text-gray-200">
                        {answered && isRight ? <Check className="h-4 w-4 text-green-600" aria-hidden /> : answered && isPicked ? <X className="h-4 w-4 text-red-600" aria-hidden /> : LETTERS[i]}
                      </span>
                      <MathText text={opt} inline />
                    </button>
                  )
                })}
              </div>

              <div aria-live="polite">
                {answered && (
                  <div className="mt-5">
                    <p className={`text-lg font-bold ${right ? 'text-green-700 dark:text-green-400' : 'text-gray-900 dark:text-white'}`}>
                      {right ? 'Correct! 🎉' : 'Not quite. Here is why:'}
                    </p>
                    {q.explanation && (
                      <div className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                        <MathText text={q.explanation} />
                      </div>
                    )}
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <Link
                        href={nextHref}
                        className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-5 py-2.5 font-semibold text-white shadow transition hover:shadow-lg"
                      >
                        {nextLabel}
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </Link>
                      <Link href={dailyHref} className="text-sm font-medium text-accent hover:underline">
                        A new question comes tomorrow
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
