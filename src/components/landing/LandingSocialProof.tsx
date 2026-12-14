'use client'

import { useEffect, useState } from 'react'

interface SiteStats {
  students?: number
  lessonsStudied?: number
  flashcardsReviewed?: number
  matchesPlayed?: number
}

/**
 * Real-usage numbers for the landing page, from /api/stats (which excludes
 * bots and staff accounts). A number only shows once it is big enough to be
 * worth saying out loud: no zeros, no "3 matches played". If nothing clears
 * its floor, or the fetch fails, the strip renders nothing at all.
 */
const ITEMS: { key: keyof SiteStats; label: string; floor: number }[] = [
  { key: 'students', label: 'Students', floor: 100 },
  { key: 'lessonsStudied', label: 'Lessons studied', floor: 500 },
  { key: 'flashcardsReviewed', label: 'Flashcard reviews', floor: 1000 },
  { key: 'matchesPlayed', label: 'Matches played', floor: 100 },
]

export function formatStat(n: number): string {
  if (n >= 1_000_000) return `${(Math.floor(n / 100_000) / 10).toFixed(1).replace(/\.0$/, '')}M+`
  if (n >= 10_000) return `${Math.floor(n / 1000)}K+`
  if (n >= 1000) return `${(Math.floor(n / 100) / 10).toFixed(1).replace(/\.0$/, '')}K+`
  return `${Math.floor(n / 10) * 10}+`
}

export function visibleStats(stats: SiteStats | null): { label: string; value: string }[] {
  if (!stats) return []
  return ITEMS.flatMap(({ key, label, floor }) => {
    const n = stats[key]
    return typeof n === 'number' && Number.isFinite(n) && n >= floor ? [{ label, value: formatStat(n) }] : []
  })
}

export default function LandingSocialProof() {
  const [stats, setStats] = useState<SiteStats | null>(null)

  useEffect(() => {
    let cancelled = false
    fetch('/api/stats')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (!cancelled) setStats(d) })
      .catch(() => {})
    return () => { cancelled = true }
  }, [])

  const items = visibleStats(stats)
  if (items.length === 0) return null

  return (
    <dl className="mx-auto mt-10 flex max-w-2xl flex-wrap items-start justify-center gap-x-10 gap-y-4" aria-label="StudyMondo by the numbers">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col-reverse text-center">
          <dt className="text-xs font-medium text-gray-600 dark:text-gray-300">{item.label}</dt>
          <dd className="text-2xl font-bold text-accent-hover dark:text-accent-muted">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}
