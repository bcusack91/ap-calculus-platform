'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { BookOpenText } from 'lucide-react'
import type { VocabProgress } from '@/lib/vocab-release'

/**
 * A line on the flashcard review page for each vocabulary deck the student
 * studies (SAT, ASVAB; src/lib/vocab-release.ts): how many words they have,
 * and what releases the next ones. Renders nothing for other students.
 */
export default function VocabProgressNote({ className = '' }: { className?: string }) {
  const [decks, setDecks] = useState<VocabProgress[]>([])

  useEffect(() => {
    let cancelled = false
    fetch('/api/flashcards/vocabulary', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (!cancelled && Array.isArray(d?.decks)) setDecks(d.decks as VocabProgress[]) })
      .catch(() => {})
    return () => { cancelled = true }
  }, [])

  if (decks.length === 0) return null
  return (
    <div className={`space-y-4 ${className}`}>
      {decks.map((p) => {
        const pct = Math.round((p.held / p.total) * 100)
        return (
          <div key={p.key} className="rounded-xl border border-card-border bg-card px-5 py-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <p className="flex items-center gap-2 font-semibold text-foreground">
                <BookOpenText className="h-4 w-4 text-accent" aria-hidden /> {p.label} vocabulary
              </p>
              <p className="text-sm tabular-nums text-muted-foreground">
                {p.held} of {p.total} words unlocked
              </p>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700" role="progressbar" aria-valuemin={0} aria-valuemax={p.total} aria-valuenow={p.held} aria-label={`${p.label} vocabulary words unlocked`}>
              <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {p.held >= p.total ? (
                'You have every word in the deck.'
              ) : p.teacherReleases ? (
                'Your teacher releases new words after class and through your assignments.'
              ) : (
                <>
                  Every {p.label} topic you finish (lesson and exit quiz) unlocks {p.perTopic} more words. Finishing{' '}
                  <Link href={`/topics/${p.topicSlug}`} className="text-accent hover:underline">{p.topicTitle}</Link> unlocks {p.starter}.
                </>
              )}
            </p>
          </div>
        )
      })}
    </div>
  )
}
