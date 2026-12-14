'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { ChevronRight, Swords, X } from 'lucide-react'
import { ChallengeAFriend } from '@/components/ChallengeAFriend'
import { isNameChangeResponse } from '@/components/NameChangeGate'
import { SQUAD_CHALLENGE_OPEN_DAYS, SQUAD_CHALLENGE_QUESTIONS } from '@/lib/squad-challenges/core'
import type { SquadChallengeSummary } from '@/lib/squad-challenges/types'

/**
 * Squad challenges on the squad page (plan E5, W19): the list of live and
 * recent challenges, and "Challenge your squad" (the Challenge a Friend
 * picker, posting to the squad instead of a public link).
 */

function daysLeft(iso: string): string {
  const ms = new Date(iso).getTime() - Date.now()
  if (ms <= 0) return 'closed'
  const hours = Math.ceil(ms / 3_600_000)
  if (hours < 24) return `${hours} h left`
  const days = Math.ceil(hours / 24)
  return `${days} day${days === 1 ? '' : 's'} left`
}

function statusLine(c: SquadChallengeSummary): string {
  if (c.phase === 'pending') return 'Play your round to send it to the squad.'
  const bar = c.bar ? `${c.bar.score}/${c.questionCount} to beat` : 'No score yet'
  const who = c.isPoster ? 'Your challenge' : `From ${c.posterName}`
  return `${who} · ${bar} · ${c.played} played`
}

export function SquadChallengesPanel({ squadId, className = '' }: { squadId: string; className?: string }) {
  const [challenges, setChallenges] = useState<SquadChallengeSummary[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [picking, setPicking] = useState(false)

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/squads/${squadId}/challenges`, { cache: 'no-store' })
      if (!res.ok) throw new Error(String(res.status))
      const d = (await res.json()) as { challenges?: SquadChallengeSummary[] }
      setChallenges(d.challenges ?? [])
    } catch {
      setFailed(true)
    }
  }, [squadId])

  useEffect(() => {
    void load()
  }, [load])

  const create = useCallback(
    async ({ topicSlug, courseSlug }: { topicSlug: string; courseSlug: string }) => {
      const res = await fetch(`/api/squads/${squadId}/challenges`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topicSlug, courseSlug }),
      })
      if (await isNameChangeResponse(res)) throw new Error('Choose a new display name first.')
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.challengeId) throw new Error(data.error || 'Could not post the challenge.')
      return `/squads/${squadId}/challenges/${data.challengeId}`
    },
    [squadId],
  )

  if (failed) return null

  const live = (challenges ?? []).filter((c) => c.phase !== 'closed')
  const closed = (challenges ?? []).filter((c) => c.phase === 'closed')

  return (
    <section
      className={`rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800 ${className}`}
      aria-labelledby="squad-challenges-title"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 id="squad-challenges-title" className="flex items-center gap-2 font-semibold text-gray-900 dark:text-white">
          <Swords className="h-5 w-5 text-accent dark:text-accent-muted" aria-hidden />
          Squad challenges
        </h2>
        {!picking && (
          <button
            onClick={() => setPicking(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-sm font-medium text-white hover:bg-accent-hover"
          >
            <Swords className="h-4 w-4" aria-hidden /> Challenge your squad
          </button>
        )}
      </div>
      <p className="mb-4 text-xs text-gray-500 dark:text-gray-400">
        Same {SQUAD_CHALLENGE_QUESTIONS} questions for everyone, one try each, open for {SQUAD_CHALLENGE_OPEN_DAYS} days.
        Practice only: your rating does not change. Answers count toward the squad goal.
      </p>

      {picking && (
        <div className="relative mb-4">
          <button
            onClick={() => setPicking(false)}
            aria-label="Close"
            className="absolute right-3 top-3 z-10 rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-700"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
          <ChallengeAFriend
            create={create}
            title="Challenge your squad"
            blurb={`Pick a topic and play ${SQUAD_CHALLENGE_QUESTIONS} questions. When you finish, everyone in your squad can answer the same ${SQUAD_CHALLENGE_QUESTIONS} and try to beat your score.`}
          />
        </div>
      )}

      {challenges === null ? (
        <div className="space-y-2 animate-pulse" aria-hidden>
          <div className="h-10 rounded bg-gray-100 dark:bg-gray-700" />
          <div className="h-10 rounded bg-gray-100 dark:bg-gray-700" />
        </div>
      ) : challenges.length === 0 ? (
        <p className="text-sm text-gray-600 dark:text-gray-400">No challenges yet. Post the first one!</p>
      ) : (
        <ul className="divide-y divide-gray-100 dark:divide-gray-700">
          {[...live, ...closed].map((c) => {
            const action =
              c.yourStatus === 'finished'
                ? `You: ${c.yourScore ?? 0}/${c.questionCount}`
                : c.yourStatus === 'playing'
                  ? 'Resume'
                  : c.phase === 'closed' || c.yourStatus === 'timed-out'
                    ? 'See results'
                    : 'Play'
            const highlight = action === 'Play' || action === 'Resume'
            return (
              <li key={c.id}>
                <Link href={`/squads/${squadId}/challenges/${c.id}`} className="group flex items-center gap-3 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-gray-900 group-hover:text-accent dark:text-white">{c.subject}</p>
                    <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                      {statusLine(c)} · {c.phase === 'closed' ? 'closed' : daysLeft(c.expiresAt)}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                      highlight
                        ? 'bg-accent text-white'
                        : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {action}
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-gray-400" aria-hidden />
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

export default SquadChallengesPanel
