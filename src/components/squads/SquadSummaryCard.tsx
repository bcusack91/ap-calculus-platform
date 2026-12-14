'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { ChevronRight, Swords, Users } from 'lucide-react'
import type { SquadSummary } from '@/lib/squads/types'
import type { SquadOpenChallenges } from '@/lib/squad-challenges/types'
import { GoalBar, StreakPill, squadTz } from './squad-ui'

/**
 * Dashboard card: the student's squads with this week's goal and group
 * streak. Self-fetching; renders nothing when signed out or on error.
 */
export function SquadSummaryCard({ className = '', max = 2 }: { className?: string; max?: number }) {
  const { status } = useSession()
  const [squads, setSquads] = useState<SquadSummary[] | null>(null)
  const [failed, setFailed] = useState(false)
  // W19: open squad challenges per squad id.
  const [challenges, setChallenges] = useState<Record<string, SquadOpenChallenges>>({})

  useEffect(() => {
    if (status !== 'authenticated') return
    let cancelled = false
    fetch(`/api/squads?tz=${squadTz()}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: { squads?: SquadSummary[]; openChallenges?: Record<string, SquadOpenChallenges> }) => {
        if (cancelled) return
        setSquads(d.squads ?? [])
        setChallenges(d.openChallenges ?? {})
      })
      .catch(() => {
        if (!cancelled) setFailed(true)
      })
    return () => {
      cancelled = true
    }
  }, [status])

  if (status !== 'authenticated' || failed) return null

  return (
    <section className={`rounded-xl border border-card-border bg-card p-5 ${className}`} aria-labelledby="squad-card-title">
      <div className="mb-3 flex items-center justify-between">
        <h2 id="squad-card-title" className="flex items-center gap-2 font-semibold text-gray-900 dark:text-white">
          <Users className="h-5 w-5 text-accent dark:text-accent-muted" aria-hidden />
          Your squads
        </h2>
        <Link href="/squads" className="text-sm font-medium text-accent hover:text-accent-hover dark:text-accent-muted">
          {squads && squads.length > 0 ? 'All squads' : 'Open'}
        </Link>
      </div>

      {squads === null ? (
        <div className="space-y-2 animate-pulse" aria-hidden>
          <div className="h-4 w-2/3 rounded bg-gray-100 dark:bg-gray-800" />
          <div className="h-3 rounded bg-gray-100 dark:bg-gray-800" />
        </div>
      ) : squads.length === 0 ? (
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Study with friends: share a weekly goal and keep a group streak.{' '}
          <Link href="/squads" className="font-medium text-accent hover:text-accent-hover dark:text-accent-muted">
            Start or join a squad
          </Link>
        </p>
      ) : (
        <ul className="space-y-4">
          {squads.slice(0, max).map((s) => (
            <li key={s.id}>
              <Link href={`/squads/${s.id}`} className="group block">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="truncate font-medium text-gray-900 group-hover:text-accent dark:text-white">{s.name}</span>
                  <span className="flex shrink-0 items-center gap-2">
                    <StreakPill streak={s.streak} />
                    <ChevronRight className="h-4 w-4 text-gray-400" aria-hidden />
                  </span>
                </div>
                <GoalBar goal={s.goal} compact />
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  {s.studiedToday} of {s.memberCount} studied today
                </p>
              </Link>
              {challenges[s.id]?.open ? (
                <Link
                  href={challenges[s.id].nextId ? `/squads/${s.id}/challenges/${challenges[s.id].nextId}` : `/squads/${s.id}`}
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-accent hover:text-accent-hover dark:text-accent-muted"
                >
                  <Swords className="h-3.5 w-3.5" aria-hidden />
                  {challenges[s.id].toPlay > 0
                    ? `Squad challenge open: ${challenges[s.id].nextSubject ?? 'play it'}${challenges[s.id].toPlay > 1 ? ` (+${challenges[s.id].toPlay - 1} more)` : ''}`
                    : `${challenges[s.id].open} squad challenge${challenges[s.id].open === 1 ? '' : 's'} open. See the board`}
                </Link>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default SquadSummaryCard
