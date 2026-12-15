import Link from 'next/link'
import { Check, RotateCcw } from 'lucide-react'

/**
 * The optional review item on an MCAT study plan (plan rules v2,
 * src/lib/mcat-plan-evidence.ts): a topic the student cleared before but did
 * poorly on in this diagnostic. It is shown after the required topics, marked
 * Review and Optional, and never blocks the unit test or next diagnostic.
 */
export type ReviewTopicView = {
  slug: string
  name: string
  correct: number
  total: number
  lessonPath: string | null
  flashcardCount: number
  flashcardsPath: string
  exitQuizPath: string | null
  bestExitSincePercent: number | null
  isSatisfied: boolean
}

export default function ReviewTopicRow({ topic, number }: { topic: ReviewTopicView; number?: number }) {
  const missed = topic.total - topic.correct
  const action = 'rounded-md border border-sky-300 px-2.5 py-1 text-xs font-semibold text-sky-800 transition hover:bg-sky-50 dark:border-sky-700 dark:text-sky-200 dark:hover:bg-sky-900/30'
  return (
    <div
      data-testid="plan-review-topic"
      className={`rounded-xl border-2 border-dashed px-4 py-3 ${
        topic.isSatisfied
          ? 'border-green-300 bg-green-50 dark:border-green-800 dark:bg-green-900/20'
          : 'border-sky-300 bg-sky-50/60 dark:border-sky-700 dark:bg-sky-900/15'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          {number !== undefined && (
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-100 text-xs font-bold text-sky-800 dark:bg-sky-900/50 dark:text-sky-200">{number}</span>
          )}
          <RotateCcw className="h-4 w-4 shrink-0 text-sky-700 dark:text-sky-300" aria-hidden />
          <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">{topic.name}</span>
          <span className="rounded-full bg-sky-100 px-2 py-0.5 text-xs font-semibold text-sky-800 dark:bg-sky-900/50 dark:text-sky-200">Review</span>
          <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-semibold text-gray-700 dark:bg-gray-700 dark:text-gray-200">Optional</span>
        </div>
        {topic.isSatisfied ? (
          <span className="flex items-center gap-1 text-sm font-semibold text-green-700 dark:text-green-400">
            <Check className="h-4 w-4" aria-hidden /> Reviewed
          </span>
        ) : topic.bestExitSincePercent !== null ? (
          <span className="text-xs text-gray-600 dark:text-gray-400">best quiz since: {topic.bestExitSincePercent}%</span>
        ) : null}
      </div>
      <p className="mt-1.5 text-xs leading-relaxed text-gray-700 dark:text-gray-300">
        You cleared this topic before, but missed {missed} of {topic.total} question{topic.total === 1 ? '' : 's'} on it in this diagnostic.
        A review is a good idea, but it is optional: skipping it does not hold up your unit test or your next diagnostic.
      </p>
      {!topic.isSatisfied && (
        <div className="mt-2 flex flex-wrap gap-2">
          {topic.lessonPath && <Link href={topic.lessonPath} className={action}>Review the lesson</Link>}
          {topic.flashcardCount > 0 && <Link href={topic.flashcardsPath} className={action}>Flashcards ({topic.flashcardCount})</Link>}
          {topic.exitQuizPath && <Link href={topic.exitQuizPath} className={action}>Retake the exit quiz</Link>}
        </div>
      )}
    </div>
  )
}
