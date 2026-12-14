'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { BookOpenText } from 'lucide-react'

type Progress = { held: number; total: number; teacherReleases: boolean; studiesSat: boolean; perTopic: number; starter: number }

/**
 * One line on the flashcard review page telling an SAT student how the
 * vocabulary deck reaches them (src/lib/sat-vocab-release.ts): how many words
 * they have, and what releases the next ones. Renders nothing for students
 * who have no SAT cards.
 */
export default function VocabProgressNote({ className = '' }: { className?: string }) {
  const [p, setP] = useState<Progress | null>(null)

  useEffect(() => {
    let cancelled = false
    fetch('/api/flashcards/vocabulary', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (!cancelled && d) setP(d as Progress) })
      .catch(() => {})
    return () => { cancelled = true }
  }, [])

  if (!p || !p.studiesSat || p.total === 0) return null
  const pct = Math.round((p.held / p.total) * 100)
  const done = p.held >= p.total

  return (
    <div className={`rounded-xl border border-card-border bg-card px-5 py-4 ${className}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="flex items-center gap-2 font-semibold text-foreground">
          <BookOpenText className="h-4 w-4 text-accent" aria-hidden /> SAT vocabulary
        </p>
        <p className="text-sm tabular-nums text-muted-foreground">
          {p.held} of {p.total} words unlocked
        </p>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700" role="progressbar" aria-valuemin={0} aria-valuemax={p.total} aria-valuenow={p.held} aria-label="SAT vocabulary words unlocked">
        <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-2 text-sm text-muted-foreground">
        {done ? (
          'You have every word in the deck.'
        ) : p.teacherReleases ? (
          'Your teacher releases new words after class and through your assignments.'
        ) : (
          <>
            Every SAT topic you finish (lesson and exit quiz) unlocks {p.perTopic} more words. Finishing{' '}
            <Link href="/topics/sat-words-in-context-blanks" className="text-accent hover:underline">Words in Context</Link> unlocks {p.starter}.
          </>
        )}
      </p>
    </div>
  )
}
