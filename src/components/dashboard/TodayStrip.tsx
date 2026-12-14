'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronDown, ChevronUp, ClipboardList, Layers, NotebookPen, Play, Target } from 'lucide-react'
import MistakeLogChip from '@/components/MistakeLogChip'
import { DailyChallenge } from '@/components/DailyChallenge'
import { FLASHCARD_REVIEW_HREF } from '@/lib/dashboard-next-step'

const chip =
  'inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-800 transition-colors hover:border-accent-muted hover:text-accent-hover dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:text-accent-muted'

export interface TodayStripProps {
  /** What "Your next step" already shows, so the strip doesn't repeat it. */
  nextStepKind: string
  dueFlashcards: number
  totalFlashcards: number
  deckName: string | null
  pendingAssignments: number
  classDiagnostics: { id: string; href: string }[]
  continueTopic: { topicTitle: string; href: string } | null
}

/**
 * "Today": the day's smaller jobs in one row (Plan F). The page's single
 * flashcard entry point lives here; the daily question expands in place.
 */
export default function TodayStrip({
  nextStepKind,
  dueFlashcards,
  totalFlashcards,
  deckName,
  pendingAssignments,
  classDiagnostics,
  continueTopic,
}: TodayStripProps) {
  const [showDaily, setShowDaily] = useState(false)
  const diagsLeft = nextStepKind === 'class-diagnostic' ? classDiagnostics.slice(1) : classDiagnostics

  return (
    <section aria-labelledby="today-heading" className="mb-6">
      <div className="flex flex-wrap items-center gap-2">
        <h2 id="today-heading" className="mr-1 text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">
          Today
        </h2>
        {continueTopic && (
          <Link data-tour="continue" href={continueTopic.href} className={chip} title="Continue where you left off">
            <Play className="h-4 w-4 text-accent dark:text-accent-muted" aria-hidden />
            <span className="max-w-[14rem] truncate">Continue: {continueTopic.topicTitle}</span>
          </Link>
        )}
        {totalFlashcards > 0 && nextStepKind !== 'flashcards' && (
          <Link
            data-tour="flashcards"
            href={FLASHCARD_REVIEW_HREF}
            className={chip}
            title={deckName ? `Deck: ${deckName}` : undefined}
          >
            <Layers className="h-4 w-4 text-accent dark:text-accent-muted" aria-hidden />
            {dueFlashcards > 0
              ? `${dueFlashcards} card${dueFlashcards === 1 ? '' : 's'} due`
              : 'Flashcards: nothing due'}
          </Link>
        )}
        {nextStepKind !== 'assignments' && pendingAssignments > 0 && (
          <Link href="/assignments" className={chip}>
            <ClipboardList className="h-4 w-4 text-accent dark:text-accent-muted" aria-hidden />
            {pendingAssignments} class assignment{pendingAssignments === 1 ? '' : 's'}
          </Link>
        )}
        {diagsLeft.length > 0 && (
          <Link href={diagsLeft[0].href} className={chip}>
            <NotebookPen className="h-4 w-4 text-accent dark:text-accent-muted" aria-hidden />
            {diagsLeft.length === 1 ? 'Class diagnostic due' : `${diagsLeft.length} class diagnostics due`}
          </Link>
        )}
        {/* Each chip hides itself when the log is empty. */}
        {(['mcat', 'sat'] as const).map((course) => <MistakeLogChip key={course} course={course} />)}
        <button
          type="button"
          onClick={() => setShowDaily((v) => !v)}
          aria-expanded={showDaily}
          aria-controls="dashboard-daily-question"
          className={chip}
        >
          <Target className="h-4 w-4 text-accent dark:text-accent-muted" aria-hidden />
          Daily question
          {showDaily ? <ChevronUp className="h-3.5 w-3.5" aria-hidden /> : <ChevronDown className="h-3.5 w-3.5" aria-hidden />}
        </button>
      </div>
      {showDaily && (
        <div id="dashboard-daily-question" className="mt-3">
          <DailyChallenge />
        </div>
      )}
    </section>
  )
}
