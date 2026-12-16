'use client'

import { useEffect, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { CalendarDays, Layers, Trophy, Lock, ArrowUp, ArrowDown } from 'lucide-react'

type Tab = 'week' | 'ladders' | 'all'

interface WeekGroup {
  ladder: string
  ladderLabel: string
  division: string
  divisionLabel: string
  groupNumber: number
  promoteCount: number
  relegateCount: number
  standings: Array<{ position: number; name: string; points: number; wins: number; matches: number; isYou: boolean }>
}

type WeekView =
  | { signedIn: false }
  | { signedIn: true; private: false; weekStart: string; groups: WeekGroup[] }
  | {
      signedIn: true
      private: true
      reason: 'under-13' | 'hidden'
      weekStart: string
      progress: Array<{ ladder: string; ladderLabel: string; rating: number; matches: number; weekPoints: number; weekMatches: number }>
    }

interface LadderOption {
  id: string
  label: string
  tier: number
  players: number
}

interface LadderBoard {
  ladder: { id: string; label: string; tier: number }
  entries: Array<{ position: number; name: string; rating: number; matches: number; wins: number; losses: number; established: boolean }>
}

const TABS: Array<{ id: Tab; label: string; icon: typeof Trophy }> = [
  { id: 'week', label: 'This week', icon: CalendarDays },
  { id: 'ladders', label: 'Course ladders', icon: Layers },
  { id: 'all', label: 'All-time', icon: Trophy },
]

const card = 'bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm'

function nextMondayLabel(weekStart: string): string {
  const end = new Date(new Date(weekStart).getTime() + 7 * 24 * 60 * 60 * 1000)
  return end.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric', timeZone: 'UTC' })
}

function WeekPanel() {
  const [data, setData] = useState<WeekView | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let cancelled = false
    fetch('/api/leaderboard/week')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: WeekView) => !cancelled && setData(d))
      .catch(() => !cancelled && setFailed(true))
    return () => {
      cancelled = true
    }
  }, [])

  if (failed) return <p className="py-10 text-center text-gray-600 dark:text-gray-400">Could not load this week&apos;s league. Try again soon.</p>
  if (!data) return <p className="py-10 text-center text-gray-500">Loading…</p>

  if (!data.signedIn) {
    return (
      <div className={`${card} p-8 text-center`}>
        <h2 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">Weekly leagues</h2>
        <p className="mb-4 text-gray-600 dark:text-gray-400">
          Each week you play in a group of about 30 players on the same course. The top players move up a division on
          Monday and the bottom players move down.
        </p>
        <Link href="/auth/signin?callbackUrl=%2Fleaderboard" className="inline-block rounded-lg bg-accent px-5 py-2.5 font-semibold text-white hover:bg-accent-hover">
          Sign in to see your league
        </Link>
      </div>
    )
  }

  if (data.private) {
    return (
      <div className={`${card} p-6`}>
        <p className="mb-4 flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
          <Lock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
          {data.reason === 'under-13'
            ? 'Public leagues are for students 13 and older. Here is your own progress this week, visible only to you.'
            : 'You are hidden from public leaderboards. Here is your own progress this week, visible only to you.'}
        </p>
        {data.progress.length === 0 ? (
          <p className="text-gray-600 dark:text-gray-400">Play a match to start tracking your progress.</p>
        ) : (
          <ul className="divide-y divide-gray-100 dark:divide-gray-700">
            {data.progress.map((p) => (
              <li key={p.ladder} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                <span className="font-semibold text-gray-900 dark:text-white">{p.ladderLabel}</span>
                <span className="text-gray-600 dark:text-gray-400 tabular-nums">
                  Rating {p.rating} · {p.weekPoints} points this week ({p.weekMatches} matches)
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    )
  }

  if (data.groups.length === 0) {
    return (
      <div className={`${card} p-8 text-center`}>
        <h2 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">No league yet this week</h2>
        <p className="mb-4 text-gray-600 dark:text-gray-400">
          Win or play a rated match on any course to join that course&apos;s league for the week. Leagues reset every Monday.
        </p>
        <Link href="/competitive" className="inline-block rounded-lg bg-accent px-5 py-2.5 font-semibold text-white hover:bg-accent-hover">
          Play a match
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <p className="text-sm text-gray-600 dark:text-gray-400">Groups close {nextMondayLabel(data.weekStart)} at 00:00 UTC.</p>
      {data.groups.map((g) => {
        const n = g.standings.length
        return (
          <section key={`${g.ladder}-${g.groupNumber}`} className={`${card} overflow-hidden`}>
            <header className="flex flex-wrap items-baseline justify-between gap-2 border-b border-gray-100 px-4 py-3 dark:border-gray-700">
              <h2 className="font-bold text-gray-900 dark:text-white">
                {g.ladderLabel} · {g.divisionLabel} league
              </h2>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {g.promoteCount + g.relegateCount === 0
                  ? n < 5 ? 'Nobody moves until 5 players join' : ''
                  : [g.promoteCount > 0 ? `Top ${g.promoteCount} with a win move up` : '', g.relegateCount > 0 ? `bottom ${g.relegateCount} move down` : ''].filter(Boolean).join(', ').replace(/^b/, 'B')}
              </span>
            </header>
            <ol>
              {g.standings.map((s) => {
                const up = s.position <= g.promoteCount && s.wins > 0
                const down = g.relegateCount > 0 && s.position > n - g.relegateCount
                return (
                  <li
                    key={s.position}
                    className={`grid grid-cols-[2.5rem_1fr_auto] items-center gap-2 border-t border-gray-50 px-4 py-2 text-sm dark:border-gray-700/60 ${
                      s.isYou ? 'bg-accent-subtle font-semibold dark:bg-accent-light/20' : ''
                    }`}
                  >
                    <span className="flex items-center gap-1 tabular-nums text-gray-500 dark:text-gray-400">
                      {s.position}
                      {up && <ArrowUp className="h-3.5 w-3.5 text-green-600 dark:text-green-400" aria-label="moving up" />}
                      {down && <ArrowDown className="h-3.5 w-3.5 text-red-600 dark:text-red-400" aria-label="moving down" />}
                    </span>
                    <span className="truncate text-gray-900 dark:text-white">{s.name}</span>
                    <span className="tabular-nums text-gray-700 dark:text-gray-300">
                      {s.points} pts <span className="text-xs text-gray-500">({s.wins}W / {s.matches})</span>
                    </span>
                  </li>
                )
              })}
            </ol>
          </section>
        )
      })}
    </div>
  )
}

function LaddersPanel() {
  const [options, setOptions] = useState<LadderOption[] | null>(null)
  const [selected, setSelected] = useState<string>('')
  const [board, setBoard] = useState<LadderBoard | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    fetch('/api/leaderboard/ladder')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: { ladders: LadderOption[] }) => {
        if (cancelled) return
        setOptions(d.ladders)
        if (d.ladders[0]) setSelected(d.ladders[0].id)
      })
      .catch(() => !cancelled && setFailed(true))
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (!selected) return
    let cancelled = false
    fetch(`/api/leaderboard/ladder?ladder=${encodeURIComponent(selected)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: LadderBoard) => !cancelled && setBoard(d))
      .catch(() => !cancelled && setFailed(true))
    return () => {
      cancelled = true
    }
  }, [selected])

  if (failed) return <p className="py-10 text-center text-gray-600 dark:text-gray-400">Could not load course ladders. Try again soon.</p>
  if (!options) return <p className="py-10 text-center text-gray-500">Loading…</p>
  if (options.length === 0) return <p className="py-10 text-center text-gray-600 dark:text-gray-400">No course ladders have players yet.</p>

  return (
    <div className="space-y-4">
      <label className="flex flex-wrap items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
        Course
        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm dark:border-gray-600 dark:bg-gray-800"
        >
          {options.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label} ({o.players})
            </option>
          ))}
        </select>
      </label>
      <p className="text-xs text-gray-500 dark:text-gray-400">
        Each course has its own rating, so only players of this course are ranked here. A rating counts as settled after 5 matches.
      </p>
      {board && board.ladder.id === selected && (
        <div className={`${card} overflow-x-auto`}>
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gradient-to-r from-accent to-accent-secondary text-white">
                <th className="px-4 py-2.5 text-left font-semibold">#</th>
                <th className="px-4 py-2.5 text-left font-semibold">Player</th>
                <th className="px-4 py-2.5 text-right font-semibold">Rating</th>
                <th className="px-4 py-2.5 text-right font-semibold">W/L</th>
              </tr>
            </thead>
            <tbody>
              {board.entries.map((e) => (
                <tr key={e.position} className="border-t border-gray-100 dark:border-gray-700">
                  <td className="px-4 py-2 font-bold text-gray-500 dark:text-gray-400">{e.position}</td>
                  <td className="px-4 py-2 font-semibold text-gray-900 dark:text-white">
                    {e.name}
                    {!e.established && <span className="ml-2 text-xs font-normal text-gray-500">(placing)</span>}
                  </td>
                  <td className="px-4 py-2 text-right font-mono font-semibold text-accent-hover dark:text-accent-muted">{e.rating}</td>
                  <td className="px-4 py-2 text-right">
                    <span className="text-green-600 dark:text-green-400">{e.wins}W</span> / <span className="text-red-600 dark:text-red-400">{e.losses}L</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

/**
 * Leaderboard tabs: This week (weekly league) / Course ladders / All-time.
 * The All-time panel is server-rendered (children) so the static page keeps
 * its content for every visitor; the other two load on demand.
 */
export default function LeaderboardTabs({ allTime }: { allTime: ReactNode }) {
  const [tab, setTab] = useState<Tab>('all')
  return (
    <div>
      <div role="tablist" aria-label="Leaderboard views" className="mb-6 flex flex-wrap justify-center gap-2">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            role="tab"
            id={`lb-tab-${id}`}
            aria-selected={tab === id}
            aria-controls={`lb-panel-${id}`}
            onClick={() => setTab(id)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              tab === id
                ? 'bg-accent text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
            }`}
          >
            <Icon className="h-4 w-4" aria-hidden />
            {label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`lb-panel-${tab}`} aria-labelledby={`lb-tab-${tab}`}>
        {tab === 'week' && <WeekPanel />}
        {tab === 'ladders' && <LaddersPanel />}
        {/* Kept mounted (hidden) so the server-rendered table stays in the HTML. */}
        <div hidden={tab !== 'all'}>{allTime}</div>
      </div>
    </div>
  )
}
