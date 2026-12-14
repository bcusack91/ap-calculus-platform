'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import {
  ArrowLeft,
  Check,
  Copy,
  Flag,
  LogOut,
  RefreshCw,
  Settings2,
  Trophy,
  UserMinus,
  Users,
} from 'lucide-react'
import type { SquadView } from '@/lib/squads/types'
import {
  SQUAD_GOAL_LIMITS,
  SQUAD_GOAL_PRESETS,
  SQUAD_REACTIONS,
  SQUAD_REPORT_REASONS,
  SQUAD_REPORT_NOTE_MAX,
  type SquadGoalTypeValue,
  type SquadReactionKindValue,
  type SquadReportReasonValue,
} from '@/lib/squads/constants'
import { GoalBar, SquadAvatar, StreakPill, goalUnit, squadTz } from '@/components/squads/squad-ui'
import { SquadChallengesPanel } from '@/components/squads/SquadChallengesPanel'

const REACTION_BY_KIND = Object.fromEntries(SQUAD_REACTIONS.map((r) => [r.kind, r]))

function timeAgo(iso: string): string {
  const mins = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000))
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins} min ago`
  const hrs = Math.round(mins / 60)
  if (hrs < 24) return `${hrs} h ago`
  const days = Math.round(hrs / 24)
  return `${days} day${days === 1 ? '' : 's'} ago`
}

async function errorText(res: Response, fallback: string): Promise<string> {
  const d = await res.json().catch(() => ({}))
  return typeof d?.error === 'string' ? d.error : fallback
}

const card = 'rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800'

export default function SquadPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const { status } = useSession()
  const [squad, setSquad] = useState<SquadView | null>(null)
  const [missing, setMissing] = useState(false)
  const [notice, setNotice] = useState('')
  const [copied, setCopied] = useState<'code' | 'link' | null>(null)
  const [editingGoal, setEditingGoal] = useState(false)
  const [goalType, setGoalType] = useState<SquadGoalTypeValue>('MINUTES')
  const [goalTarget, setGoalTarget] = useState('300')
  const [reporting, setReporting] = useState<{ userId: string | null; name: string } | null>(null)
  const [reportReason, setReportReason] = useState<SquadReportReasonValue>('INAPPROPRIATE_NAME')
  const [reportNote, setReportNote] = useState('')
  const [busy, setBusy] = useState(false)

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/squads/${id}?tz=${squadTz()}`, { cache: 'no-store' })
      if (res.ok) {
        const d = await res.json()
        setSquad(d.squad)
        return
      }
    } catch {
      /* fall through */
    }
    setMissing(true)
  }, [id])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (status === 'authenticated') load()
  }, [status, load])

  const flash = (text: string) => {
    setNotice(text)
    window.setTimeout(() => setNotice(''), 4000)
  }

  const send = async (kind: SquadReactionKindValue, toUserId: string | null) => {
    const res = await fetch(`/api/squads/${id}/reactions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind, toUserId, tz: squadTz() }),
    })
    if (res.ok) {
      flash(`${REACTION_BY_KIND[kind].emoji} Sent!`)
      load()
    } else {
      flash(await errorText(res, 'Could not send that. Try again.'))
    }
  }

  const copy = async (what: 'code' | 'link') => {
    if (!squad) return
    const text = what === 'code' ? squad.code : `${window.location.origin}/squads/join/${squad.code}`
    try {
      await navigator.clipboard.writeText(text)
      setCopied(what)
      window.setTimeout(() => setCopied(null), 2000)
    } catch {
      flash(text)
    }
  }

  const saveGoal = async () => {
    setBusy(true)
    const res = await fetch(`/api/squads/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ goalType, goalTarget: Number(goalTarget) }),
    })
    setBusy(false)
    if (res.ok) {
      setEditingGoal(false)
      load()
    } else {
      flash(await errorText(res, 'Could not save the goal.'))
    }
  }

  const resetCode = async () => {
    if (!window.confirm('Make a new squad code? The old code and invite link will stop working.')) return
    const res = await fetch(`/api/squads/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resetCode: true }),
    })
    if (res.ok) load()
    else flash(await errorText(res, 'Could not make a new code.'))
  }

  const removeMember = async (userId: string, name: string) => {
    if (!window.confirm(`Remove ${name} from the squad?`)) return
    const res = await fetch(`/api/squads/${id}/members/${userId}`, { method: 'DELETE' })
    if (res.ok) {
      flash(`${name} was removed. Make a new squad code if they should not rejoin.`)
      load()
    } else {
      flash(await errorText(res, 'Could not remove them.'))
    }
  }

  const leave = async () => {
    const owner = squad?.yourRole === 'OWNER'
    const msg = owner
      ? 'Leave this squad? The member who joined earliest becomes the new owner.'
      : 'Leave this squad? You can rejoin later with the code.'
    if (!window.confirm(msg)) return
    const res = await fetch(`/api/squads/${id}/leave`, { method: 'POST' })
    if (res.ok) router.push('/squads')
    else flash(await errorText(res, 'Could not leave the squad.'))
  }

  const closeSquad = async () => {
    if (!window.confirm('Close this squad for everyone? This cannot be undone.')) return
    const res = await fetch(`/api/squads/${id}`, { method: 'DELETE' })
    if (res.ok) router.push('/squads')
    else flash(await errorText(res, 'Could not close the squad.'))
  }

  const submitReport = async () => {
    if (!reporting) return
    setBusy(true)
    const res = await fetch(`/api/squads/${id}/report`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reason: reportReason, targetUserId: reporting.userId, note: reportNote }),
    })
    setBusy(false)
    if (res.ok) {
      setReporting(null)
      setReportNote('')
      flash('Thanks. The Study Mondo team will look at your report.')
    } else {
      flash(await errorText(res, 'Could not send the report.'))
    }
  }

  if (status === 'unauthenticated') {
    return (
      <div className="container max-w-xl py-16 text-center">
        <p className="mb-6 text-gray-700 dark:text-gray-300">Sign in to see your squad.</p>
        <Link
          href={`/auth/signin?callbackUrl=${encodeURIComponent(`/squads/${id}`)}`}
          className="inline-block rounded-lg bg-accent px-6 py-2.5 font-semibold text-white hover:bg-accent-hover"
        >
          Sign in
        </Link>
      </div>
    )
  }

  if (missing) {
    return (
      <div className="container max-w-xl py-16 text-center">
        <p className="mb-6 text-gray-700 dark:text-gray-300">This squad doesn&apos;t exist, or you&apos;re not in it.</p>
        <Link href="/squads" className="font-medium text-accent hover:text-accent-hover dark:text-accent-muted">
          Back to your squads
        </Link>
      </div>
    )
  }

  if (!squad) {
    return (
      <div className="container max-w-4xl py-10 animate-pulse" aria-hidden>
        <div className="mb-6 h-8 w-1/3 rounded bg-gray-100 dark:bg-gray-800" />
        <div className="mb-4 h-28 rounded-xl bg-gray-100 dark:bg-gray-800" />
        <div className="h-64 rounded-xl bg-gray-100 dark:bg-gray-800" />
      </div>
    )
  }

  const isOwner = squad.yourRole === 'OWNER'
  const membersById = new Map(squad.members.map((m) => [m.userId, m]))

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent-subtle via-white to-white dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
      <div className="container max-w-4xl py-8 sm:py-12">
        <Link href="/squads" className="mb-4 inline-flex items-center gap-1 text-sm text-gray-600 hover:text-accent dark:text-gray-400">
          <ArrowLeft className="h-4 w-4" aria-hidden /> All squads
        </Link>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="truncate text-3xl font-bold text-gray-900 dark:text-white">{squad.name}</h1>
            <p className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400">
              <Users className="h-4 w-4" aria-hidden />
              {squad.members.length} of {squad.maxMembers} members
            </p>
          </div>
          <StreakPill streak={squad.streak} />
        </div>

        {notice && (
          <p role="status" className="mb-4 rounded-lg border border-accent/30 bg-accent-subtle p-3 text-sm text-gray-800 dark:text-gray-200">
            {notice}
          </p>
        )}

        <div className="mb-6 grid gap-4 md:grid-cols-2">
          {/* Weekly goal */}
          <section className={card} aria-labelledby="goal-title">
            <div className="mb-3 flex items-center justify-between">
              <h2 id="goal-title" className="font-semibold text-gray-900 dark:text-white">This week&apos;s squad goal</h2>
              {isOwner && !editingGoal && (
                <button
                  onClick={() => {
                    setGoalType(squad.goal.type)
                    setGoalTarget(String(squad.goal.target))
                    setEditingGoal(true)
                  }}
                  className="inline-flex items-center gap-1 text-sm text-accent hover:text-accent-hover dark:text-accent-muted"
                >
                  <Settings2 className="h-4 w-4" aria-hidden /> Change
                </button>
              )}
            </div>
            {editingGoal ? (
              <div className="space-y-3">
                <div className="flex gap-2" role="radiogroup" aria-label="Goal type">
                  {(['MINUTES', 'QUESTIONS'] as const).map((t) => (
                    <button
                      key={t}
                      role="radio"
                      aria-checked={goalType === t}
                      onClick={() => {
                        setGoalType(t)
                        setGoalTarget(String(SQUAD_GOAL_PRESETS[t][1]))
                      }}
                      className={`flex-1 rounded-lg border px-3 py-1.5 text-sm font-medium ${
                        goalType === t
                          ? 'border-accent bg-accent-subtle text-accent-hover dark:text-accent-muted'
                          : 'border-gray-300 text-gray-700 dark:border-gray-600 dark:text-gray-300'
                      }`}
                    >
                      {t === 'MINUTES' ? 'Minutes studied' : 'Questions answered'}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  {SQUAD_GOAL_PRESETS[goalType].map((n) => (
                    <button
                      key={n}
                      onClick={() => setGoalTarget(String(n))}
                      className={`rounded-full border px-3 py-1 text-xs ${
                        goalTarget === String(n)
                          ? 'border-accent text-accent-hover dark:text-accent-muted'
                          : 'border-gray-300 text-gray-600 dark:border-gray-600 dark:text-gray-400'
                      }`}
                    >
                      {n.toLocaleString()}
                    </button>
                  ))}
                </div>
                <label className="block text-sm text-gray-700 dark:text-gray-300">
                  Weekly target ({SQUAD_GOAL_LIMITS[goalType].min} to {SQUAD_GOAL_LIMITS[goalType].max.toLocaleString()})
                  <input
                    type="number"
                    inputMode="numeric"
                    min={SQUAD_GOAL_LIMITS[goalType].min}
                    max={SQUAD_GOAL_LIMITS[goalType].max}
                    value={goalTarget}
                    onChange={(e) => setGoalTarget(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  />
                </label>
                <div className="flex gap-2">
                  <button
                    onClick={saveGoal}
                    disabled={busy}
                    className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover disabled:opacity-50"
                  >
                    Save goal
                  </button>
                  <button onClick={() => setEditingGoal(false)} className="px-3 py-2 text-sm text-gray-600 dark:text-gray-400">
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <GoalBar goal={squad.goal} />
                <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                  Everyone&apos;s {goalUnit(squad.goal, 2)} since Monday count toward the goal. Resets every Monday.
                </p>
              </>
            )}
          </section>

          {/* Group streak */}
          <section className={card} aria-labelledby="streak-title">
            <h2 id="streak-title" className="mb-2 font-semibold text-gray-900 dark:text-white">Group streak</h2>
            <p className="mb-1 text-3xl font-bold text-gray-900 dark:text-white">
              {squad.streak.current} day{squad.streak.current === 1 ? '' : 's'}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {squad.streak.todayQualified
                ? `Today counts: ${squad.streak.todayCount} of ${squad.members.length} studied.`
                : `Today: ${squad.streak.todayCount} of ${squad.streak.threshold} needed have studied.`}
            </p>
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
              A day counts when {squad.streak.threshold} or more members study for at least 5 minutes.
            </p>
          </section>
        </div>

        {/* W19: squad challenges (same questions for everyone, unrated) */}
        <SquadChallengesPanel squadId={squad.id} className="mb-6" />

        {/* Leaderboard + reactions */}
        <section className={`${card} mb-6`} aria-labelledby="board-title">
          <h2 id="board-title" className="mb-1 flex items-center gap-2 font-semibold text-gray-900 dark:text-white">
            <Trophy className="h-5 w-5 text-accent dark:text-accent-muted" aria-hidden />
            This week
          </h2>
          <p className="mb-4 text-xs text-gray-500 dark:text-gray-400">
            Ranked by {goalUnit(squad.goal, 2)} since Monday. Tap a reaction to cheer someone on.
          </p>
          <ol className="divide-y divide-gray-100 dark:divide-gray-700">
            {squad.leaderboard.map((row) => {
              const m = membersById.get(row.userId)
              const you = m?.isYou
              return (
                <li key={row.userId} className="flex flex-wrap items-center gap-3 py-3">
                  <span className="w-6 text-center text-sm font-semibold text-gray-500 dark:text-gray-400">{row.rank}</span>
                  <SquadAvatar name={row.name} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-gray-900 dark:text-white">
                      {row.name}
                      {you && <span className="ml-1 text-xs text-gray-500 dark:text-gray-400">(you)</span>}
                      {m?.role === 'OWNER' && <span className="ml-2 rounded bg-gray-100 px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-gray-600 dark:bg-gray-700 dark:text-gray-300">Owner</span>}
                    </p>
                    <p className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                      {row.value.toLocaleString()} {goalUnit(squad.goal, row.value)}
                      {m?.studiedToday && (
                        <>
                          {' · '}
                          <Check className="h-3 w-3 text-emerald-600" aria-hidden /> studied today
                        </>
                      )}
                    </p>
                  </div>
                  {!you && (
                    <div className="flex items-center gap-1">
                      {SQUAD_REACTIONS.map((r) => (
                        <button
                          key={r.kind}
                          onClick={() => send(r.kind, row.userId)}
                          disabled={squad.reactionsLeftToday <= 0}
                          title={`${r.label} to ${row.name}`}
                          aria-label={`${r.label} to ${row.name}`}
                          className="rounded-full p-1.5 text-lg leading-none hover:bg-gray-100 disabled:opacity-40 dark:hover:bg-gray-700"
                        >
                          {r.emoji}
                        </button>
                      ))}
                      <button
                        onClick={() => setReporting({ userId: row.userId, name: row.name })}
                        title={`Report ${row.name}`}
                        aria-label={`Report ${row.name}`}
                        className="rounded-full p-1.5 text-gray-400 hover:bg-gray-100 hover:text-red-600 dark:hover:bg-gray-700"
                      >
                        <Flag className="h-4 w-4" aria-hidden />
                      </button>
                      {isOwner && (
                        <button
                          onClick={() => removeMember(row.userId, row.name)}
                          title={`Remove ${row.name}`}
                          aria-label={`Remove ${row.name}`}
                          className="rounded-full p-1.5 text-gray-400 hover:bg-gray-100 hover:text-red-600 dark:hover:bg-gray-700"
                        >
                          <UserMinus className="h-4 w-4" aria-hidden />
                        </button>
                      )}
                    </div>
                  )}
                </li>
              )
            })}
          </ol>
        </section>

        <div className="mb-6 grid gap-4 md:grid-cols-2">
          {/* Cheer the squad + feed */}
          <section className={card} aria-labelledby="cheers-title">
            <h2 id="cheers-title" className="mb-3 font-semibold text-gray-900 dark:text-white">Cheers</h2>
            <div className="mb-4 flex flex-wrap gap-2">
              {SQUAD_REACTIONS.map((r) => (
                <button
                  key={r.kind}
                  onClick={() => send(r.kind, null)}
                  disabled={squad.reactionsLeftToday <= 0}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 px-3 py-1.5 text-sm text-gray-700 hover:border-accent disabled:opacity-40 dark:border-gray-600 dark:text-gray-300"
                >
                  <span aria-hidden>{r.emoji}</span> {r.label}
                </button>
              ))}
            </div>
            {squad.reactions.length === 0 ? (
              <p className="text-sm text-gray-500 dark:text-gray-400">No cheers yet this week. Send the first one!</p>
            ) : (
              <ul className="space-y-2 text-sm">
                {squad.reactions.map((r) => (
                  <li key={r.id} className="flex items-baseline justify-between gap-2 text-gray-700 dark:text-gray-300">
                    <span>
                      <strong className="font-medium">{r.fromName}</strong> sent{' '}
                      <span role="img" aria-label={REACTION_BY_KIND[r.kind]?.label}>{REACTION_BY_KIND[r.kind]?.emoji}</span>{' '}
                      {r.toName ? (r.toYou ? 'to you' : `to ${r.toName}`) : 'to the squad'}
                    </span>
                    <span className="shrink-0 text-xs text-gray-400">{timeAgo(r.createdAt)}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Invite */}
          <section className={card} aria-labelledby="invite-title">
            <h2 id="invite-title" className="mb-3 font-semibold text-gray-900 dark:text-white">Invite friends</h2>
            {squad.members.length >= squad.maxMembers ? (
              <p className="text-sm text-gray-600 dark:text-gray-400">This squad is full ({squad.maxMembers} members).</p>
            ) : (
              <>
                <p className="mb-2 text-sm text-gray-600 dark:text-gray-400">Share the code or the link. Only people you share it with can join.</p>
                <div className="mb-3 flex items-center gap-2">
                  <code className="rounded-lg bg-gray-100 px-3 py-2 font-mono text-lg tracking-widest text-gray-900 dark:bg-gray-700 dark:text-white">
                    {squad.code}
                  </code>
                  <button
                    onClick={() => copy('code')}
                    className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:text-gray-200"
                  >
                    {copied === 'code' ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
                    Code
                  </button>
                  <button
                    onClick={() => copy('link')}
                    className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:text-gray-200"
                  >
                    {copied === 'link' ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
                    Link
                  </button>
                </div>
              </>
            )}
            {isOwner && (
              <button onClick={resetCode} className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-accent dark:text-gray-400">
                <RefreshCw className="h-3.5 w-3.5" aria-hidden /> Make a new code
              </button>
            )}
          </section>
        </div>

        {reporting && (
          <section className={`${card} mb-6 border-red-200 dark:border-red-900`} aria-labelledby="report-title">
            <h2 id="report-title" className="mb-3 font-semibold text-gray-900 dark:text-white">
              Report {reporting.userId ? reporting.name : 'this squad'}
            </h2>
            <fieldset className="mb-3 space-y-1.5">
              <legend className="sr-only">Reason</legend>
              {SQUAD_REPORT_REASONS.map((r) => (
                <label key={r.reason} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                  <input
                    type="radio"
                    name="report-reason"
                    checked={reportReason === r.reason}
                    onChange={() => setReportReason(r.reason)}
                  />
                  {r.label}
                </label>
              ))}
            </fieldset>
            <label className="mb-3 block text-sm text-gray-700 dark:text-gray-300">
              Anything else? (optional; only the Study Mondo team sees this)
              <textarea
                value={reportNote}
                onChange={(e) => setReportNote(e.target.value)}
                maxLength={SQUAD_REPORT_NOTE_MAX}
                rows={3}
                className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              />
            </label>
            <div className="flex gap-2">
              <button
                onClick={submitReport}
                disabled={busy}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
              >
                Send report
              </button>
              <button onClick={() => setReporting(null)} className="px-3 py-2 text-sm text-gray-600 dark:text-gray-400">
                Cancel
              </button>
            </div>
          </section>
        )}

        <div className="flex flex-wrap items-center gap-4 text-sm">
          <button onClick={leave} className="inline-flex items-center gap-1 text-gray-600 hover:text-red-600 dark:text-gray-400">
            <LogOut className="h-4 w-4" aria-hidden /> Leave squad
          </button>
          <button
            onClick={() => {
              setReportReason('INAPPROPRIATE_NAME')
              setReporting({ userId: null, name: squad.name })
            }}
            className="inline-flex items-center gap-1 text-gray-600 hover:text-red-600 dark:text-gray-400"
          >
            <Flag className="h-4 w-4" aria-hidden /> Report squad
          </button>
          {isOwner && (
            <button onClick={closeSquad} className="text-gray-600 hover:text-red-600 dark:text-gray-400">
              Close squad for everyone
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
