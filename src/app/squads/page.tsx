'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { ChevronRight, Flame, HandHeart, Target, UserPlus, Users } from 'lucide-react'
import type { SquadSummary } from '@/lib/squads/types'
import { SQUAD_MAX_MEMBERS, SQUAD_MAX_PER_USER } from '@/lib/squads/constants'
import { isUnder13 } from '@/lib/display-name'
import { isNameChangeResponse } from '@/components/NameChangeGate'
import { GoalBar, StreakPill, squadTz } from '@/components/squads/squad-ui'

const inputClass =
  'flex-1 min-w-0 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent-ring focus:border-accent'

function ErrorNote({ text }: { text: string }) {
  if (!text) return null
  return (
    <p role="alert" className="mt-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
      {text}
    </p>
  )
}

export default function SquadsPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [squads, setSquads] = useState<SquadSummary[] | null>(null)
  const [newName, setNewName] = useState('')
  const [joinCode, setJoinCode] = useState('')
  const [busy, setBusy] = useState<'create' | 'join' | null>(null)
  const [createError, setCreateError] = useState('')
  const [joinError, setJoinError] = useState('')

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/squads?tz=${squadTz()}`, { cache: 'no-store' })
      if (res.ok) {
        const d = await res.json()
        setSquads(d.squads ?? [])
        return
      }
    } catch {
      /* fall through */
    }
    setSquads([])
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (status === 'authenticated') load()
  }, [status, load])

  const createSquad = async () => {
    if (!newName.trim()) return
    setBusy('create')
    setCreateError('')
    try {
      const res = await fetch('/api/squads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newName }),
      })
      if (res.ok) {
        const d = await res.json()
        router.push(`/squads/${d.squad.id}`)
        return
      }
      if (await isNameChangeResponse(res)) {
        setCreateError('Choose a new display name first, then try again.')
      } else {
        const d = await res.json().catch(() => ({}))
        setCreateError(d.error ?? 'Could not start the squad. Please try again.')
      }
    } catch {
      setCreateError('Something went wrong. Please try again.')
    }
    setBusy(null)
  }

  const joinSquad = async () => {
    if (!joinCode.trim()) return
    setBusy('join')
    setJoinError('')
    try {
      const res = await fetch('/api/squads/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: joinCode }),
      })
      if (res.ok) {
        const d = await res.json()
        router.push(`/squads/${d.squadId}`)
        return
      }
      if (await isNameChangeResponse(res)) {
        setJoinError('Choose a new display name first, then try again.')
      } else {
        const d = await res.json().catch(() => ({}))
        setJoinError(d.error ?? 'That squad code did not work.')
      }
    } catch {
      setJoinError('Something went wrong. Please try again.')
    }
    setBusy(null)
  }

  if (status === 'unauthenticated') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-accent-subtle via-white to-white dark:from-accent-subtle dark:via-gray-950 dark:to-gray-950">
        <div className="container py-16 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-gradient-br text-white">
              <Users className="h-8 w-8" aria-hidden />
            </div>
            <h1 className="mb-3 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">Squads</h1>
            <p className="mb-8 text-lg text-gray-600 dark:text-gray-400">
              Study with up to {SQUAD_MAX_MEMBERS} friends. Share a weekly goal, keep a group streak going and cheer
              each other on.
            </p>
            <div className="mb-10 grid gap-4 text-left sm:grid-cols-3">
              {[
                { icon: Target, title: 'Weekly goal', body: 'Minutes or questions, added up across the squad.' },
                { icon: Flame, title: 'Group streak', body: 'A day counts when at least half the squad studies.' },
                { icon: HandHeart, title: 'Cheers, not chat', body: 'Send quick reactions. No messages, so it stays friendly.' },
              ].map(({ icon: Icon, title, body }) => (
                <div key={title} className="rounded-xl border border-card-border bg-card p-5">
                  <Icon className="mb-2 h-5 w-5 text-accent dark:text-accent-muted" aria-hidden />
                  <h2 className="mb-1 font-semibold text-gray-900 dark:text-white">{title}</h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{body}</p>
                </div>
              ))}
            </div>
            <Link
              href="/auth/signin?callbackUrl=/squads"
              className="inline-block rounded-lg bg-accent px-8 py-3 font-semibold text-white shadow-lg transition-colors hover:bg-accent-hover"
            >
              Sign in to get started
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const atLimit = (squads?.length ?? 0) >= SQUAD_MAX_PER_USER
  // Under-13 students can join a friend's squad but not start one.
  const canStart = !isUnder13(session?.user?.birthYear)

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent-subtle via-white to-white dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
      <div className="container max-w-4xl py-8 sm:py-12">
        <h1 className="mb-2 flex items-center gap-2 text-3xl font-bold text-gray-900 dark:text-white">
          <Users className="h-7 w-7 text-accent dark:text-accent-muted" aria-hidden />
          Squads
        </h1>
        <p className="mb-8 text-gray-600 dark:text-gray-400">
          Small study teams of up to {SQUAD_MAX_MEMBERS}: a shared weekly goal, a group streak and cheers. No chat.
        </p>

        <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">Your squads</h2>
        {squads === null ? (
          <div className="mb-10 space-y-3 animate-pulse" aria-hidden>
            {[1, 2].map((i) => (
              <div key={i} className="h-24 rounded-xl bg-gray-100 dark:bg-gray-800" />
            ))}
          </div>
        ) : squads.length === 0 ? (
          <div className="mb-10 rounded-xl border border-dashed border-gray-300 p-8 text-center text-gray-600 dark:border-gray-700 dark:text-gray-400">
            You&apos;re not in a squad yet. Start one below, or join with a code from a friend.
          </div>
        ) : (
          <ul className="mb-10 space-y-3">
            {squads.map((s) => (
              <li key={s.id}>
                <Link
                  href={`/squads/${s.id}`}
                  className="block rounded-xl border border-gray-200 bg-white p-5 transition-colors hover:border-accent dark:border-gray-700 dark:bg-gray-800"
                >
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="truncate font-bold text-gray-900 dark:text-white">{s.name}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {s.memberCount} member{s.memberCount === 1 ? '' : 's'} · {s.studiedToday} studied today
                        {s.yourRole === 'OWNER' ? ' · You own this squad' : ''}
                      </p>
                    </div>
                    <span className="flex shrink-0 items-center gap-2">
                      <StreakPill streak={s.streak} />
                      <ChevronRight className="h-5 w-5 text-gray-400" aria-hidden />
                    </span>
                  </div>
                  <GoalBar goal={s.goal} compact />
                </Link>
              </li>
            ))}
          </ul>
        )}

        {atLimit && (
          <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
            You&apos;re in {SQUAD_MAX_PER_USER} squads, the most at once. Leave one to start or join another.
          </p>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          {canStart && (
          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
            <h2 className="mb-3 flex items-center gap-2 font-bold text-gray-900 dark:text-white">
              <Users className="h-5 w-5 text-accent dark:text-accent-muted" aria-hidden />
              Start a squad
            </h2>
            <label htmlFor="create-squad-name" className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Squad name
            </label>
            <div className="flex gap-2">
              <input
                id="create-squad-name"
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && createSquad()}
                placeholder="e.g. Calc Crew"
                className={inputClass}
                maxLength={20}
                disabled={atLimit}
              />
              <button
                onClick={createSquad}
                disabled={busy !== null || !newName.trim() || atLimit}
                className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover disabled:opacity-50"
              >
                {busy === 'create' ? 'Starting...' : 'Start'}
              </button>
            </div>
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">Up to 20 letters, numbers and spaces. Everyone in the squad sees it.</p>
            <ErrorNote text={createError} />
          </div>
          )}

          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
            <h2 className="mb-3 flex items-center gap-2 font-bold text-gray-900 dark:text-white">
              <UserPlus className="h-5 w-5 text-accent dark:text-accent-muted" aria-hidden />
              Join a squad
            </h2>
            <label htmlFor="join-squad-code" className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Squad code
            </label>
            <div className="flex gap-2">
              <input
                id="join-squad-code"
                type="text"
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                onKeyDown={(e) => e.key === 'Enter' && joinSquad()}
                placeholder="e.g. KX7P2M"
                className={`${inputClass} uppercase tracking-widest`}
                maxLength={8}
                autoCapitalize="characters"
                autoComplete="off"
                disabled={atLimit}
              />
              <button
                onClick={joinSquad}
                disabled={busy !== null || !joinCode.trim() || atLimit}
                className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50 disabled:opacity-50 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600"
              >
                {busy === 'join' ? 'Joining...' : 'Join'}
              </button>
            </div>
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">Squad codes are 6 letters and numbers. Ask a friend for theirs.</p>
            <ErrorNote text={joinError} />
          </div>
        </div>
      </div>
    </div>
  )
}
