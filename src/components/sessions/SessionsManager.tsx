'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { CalendarPlus, Pencil, Repeat, Users, XCircle } from 'lucide-react'
import FocusTrapDialog from '@/components/FocusTrapDialog'
import type { HostClass, HostSession, OwedCancellation } from '@/lib/scheduled-sessions/server'
import { formatDuration } from '@/lib/scheduled-sessions/time'
import SessionForm from './SessionForm'
import { describeSend } from './summary'
import { BTN_DANGER, BTN_PRIMARY, BTN_QUIET, CARD, ERROR, MUTED } from './ui'

type Open = { kind: 'new' } | { kind: 'edit' | 'people' | 'cancel'; id: string } | null

const fmt = (iso: string) => new Date(iso).toLocaleString(undefined, { weekday: 'long', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
const PAGE = 10
const RETRY_CANCEL = 'Use "Send the cancellation again" on this page.'

/** /teacher/sessions: the admin's sessions, with replies and invite status. */
export default function SessionsManager({ openNew, initialClassId }: { openNew: boolean; initialClassId: string | null }) {
  const [data, setData] = useState<{ sessions: HostSession[]; classes: HostClass[]; owed: OwedCancellation[]; emailOn: boolean } | null>(null)
  const [loadError, setLoadError] = useState(false)
  const [open, setOpen] = useState<Open>(openNew ? { kind: 'new' } : null)
  const [outcome, setOutcome] = useState<{ text: string; problem: boolean } | null>(null)
  const [showAll, setShowAll] = useState(false)
  const [now, setNow] = useState(0)

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/teacher/sessions', { cache: 'no-store' })
      if (!res.ok) throw new Error()
      setData(await res.json())
      setNow(Date.now())
      setLoadError(false)
    } catch {
      setLoadError(true)
    }
  }, [])
  useEffect(() => { void load() }, [load])

  // ?new=1 opened the form once; a reload shouldn't open it again.
  useEffect(() => {
    if (openNew) window.history.replaceState(null, '', '/teacher/sessions')
  }, [openNew])

  const sessions = data?.sessions ?? []
  const upcoming = sessions.filter((s) => Date.parse(s.endsAt) > now)
  const past = sessions.filter((s) => Date.parse(s.endsAt) <= now).reverse()
  const selected = open && open.kind !== 'new' ? sessions.find((s) => s.id === open.id) ?? null : null
  const laterCount = selected ? upcoming.filter((s) => s.seriesId === selected.seriesId && s.startsAt >= selected.startsAt).length : 0

  const finish = (o: { text: string; problem: boolean }) => {
    setOutcome(o)
    setOpen(null)
    void load()
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <Link href="/teacher" className="text-sm font-medium text-accent-hover hover:underline dark:text-accent-muted">← Teacher dashboard</Link>
          <h1 className="mt-1 text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">Sessions</h1>
          <p className={`mt-1 ${MUTED}`}>Each student gets a private calendar invite by email and sees the session on their dashboard and calendar.</p>
        </div>
        <button type="button" onClick={() => { setOutcome(null); setOpen({ kind: 'new' }) }} disabled={!data} className={BTN_PRIMARY}>
          <CalendarPlus className="h-4 w-4" aria-hidden /> Schedule a session
        </button>
      </header>

      {data && !data.emailOn && (
        <p className="mb-4 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:border-amber-700 dark:bg-amber-950/30 dark:text-amber-200">
          Email is not set up on this server. Sessions are saved, but no invites go out.
        </p>
      )}
      {outcome && (
        <p role="status" className={`mb-4 rounded-lg border px-3 py-2 text-sm ${outcome.problem ? 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/30 dark:text-amber-200' : 'border-green-300 bg-green-50 text-green-900 dark:border-green-800 dark:bg-green-950/30 dark:text-green-200'}`}>
          {outcome.text}
        </p>
      )}
      {data && data.owed.length > 0 && <OwedCancellations owed={data.owed} onDone={finish} />}
      {loadError && (
        <p role="alert" className={`mb-4 ${ERROR}`}>
          Your sessions did not load. <button type="button" onClick={() => void load()} className="font-semibold underline">Try again</button>
        </p>
      )}

      {!data && !loadError && <div className="h-40 animate-pulse rounded-2xl bg-gray-200 dark:bg-gray-700" aria-busy="true" />}

      {data && (
        <section aria-label="Upcoming sessions">
          <h2 className="mb-3 text-lg font-bold text-gray-900 dark:text-white">Upcoming{upcoming.length ? ` (${upcoming.length})` : ''}</h2>
          {upcoming.length === 0 ? (
            <p className={`${CARD} p-6 text-center ${MUTED}`}>No sessions scheduled.</p>
          ) : (
            <ul className="space-y-3">
              {(showAll ? upcoming : upcoming.slice(0, PAGE)).map((s) => <SessionCard key={s.id} s={s} onOpen={setOpen} />)}
            </ul>
          )}
          {!showAll && upcoming.length > PAGE && (
            <button type="button" onClick={() => setShowAll(true)} className={`${BTN_QUIET} mt-3 w-full`}>Show all {upcoming.length}</button>
          )}
        </section>
      )}

      {past.length > 0 && (
        <details className="mt-8">
          <summary className="cursor-pointer text-lg font-bold text-gray-900 dark:text-white">Last 30 days ({past.length})</summary>
          <ul className="mt-3 space-y-3">{past.map((s) => <SessionCard key={s.id} s={s} />)}</ul>
        </details>
      )}

      {data && open?.kind === 'new' && (
        <SessionForm classes={data.classes} initialClassId={initialClassId} editing={null} laterCount={0} onClose={() => setOpen(null)} onDone={finish} />
      )}
      {data && selected && open?.kind === 'edit' && (
        <SessionForm key={selected.id} classes={data.classes} initialClassId={null} editing={selected} laterCount={laterCount} onClose={() => setOpen(null)} onDone={finish} />
      )}
      {selected && open?.kind === 'cancel' && <CancelDialog s={selected} laterCount={laterCount} onClose={() => setOpen(null)} onDone={finish} />}
      {data && selected && open?.kind === 'people' && (
        <PeopleDialog s={selected} now={now} laterCount={laterCount} cls={data.classes.find((c) => c.id === selected.classroomId) ?? null} onClose={() => setOpen(null)} onChanged={(o) => { setOutcome(o); void load() }} />
      )}
    </div>
  )
}

/** Cancelled sessions whose students have not been told yet. */
function OwedCancellations({ owed, onDone }: { owed: OwedCancellation[]; onDone: (o: { text: string; problem: boolean }) => void }) {
  const [busy, setBusy] = useState(false)
  const send = async () => {
    setBusy(true)
    const res = await fetch('/api/teacher/sessions/cancellations', { method: 'POST' }).catch(() => null)
    const d = await res?.json().catch(() => ({}))
    setBusy(false)
    onDone(res?.ok ? describeSend('', d.email, RETRY_CANCEL) : { text: 'The cancellation emails were not sent. Please try again.', problem: true })
  }
  return (
    <div className="mb-4 rounded-lg border border-amber-300 bg-amber-50 px-3 py-3 text-sm text-amber-900 dark:border-amber-700 dark:bg-amber-950/30 dark:text-amber-200">
      <p className="font-semibold">These students still have a cancelled session on their calendar:</p>
      <ul className="my-2 list-disc pl-5">
        {owed.map((o) => <li key={`${o.seriesId}:${o.userId}`}>{o.name}: {o.title}, {fmt(o.startsAt)}{o.sessionIds.length > 1 ? ` and ${o.sessionIds.length - 1} more` : ''}</li>)}
      </ul>
      <button type="button" disabled={busy} onClick={() => void send()} className={BTN_QUIET}>{busy ? 'Sending…' : 'Send the cancellation again'}</button>
    </div>
  )
}

function replyText(s: HostSession): string {
  const yes = s.people.filter((p) => p.reply === 'YES').length
  const no = s.people.filter((p) => p.reply === 'NO').length
  const none = s.people.length - yes - no
  return [yes ? `${yes} yes` : '', no ? `${no} no` : '', none ? `${none} no reply yet` : ''].filter(Boolean).join(' · ')
}

function SessionCard({ s, onOpen }: { s: HostSession; onOpen?: (o: Open) => void }) {
  const names = s.people.map((p) => p.name)
  const unsent = s.people.filter((p) => p.emailStatus !== 'SENT').length
  return (
    <li className={`${CARD} p-4`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-accent-hover dark:text-accent-muted">{fmt(s.startsAt)}</p>
          <h3 className="font-bold text-gray-900 dark:text-white">
            <Link href={`/sessions/${s.id}`} className="hover:underline">{s.title}</Link>
          </h3>
          <p className={MUTED}>
            {s.className} · {formatDuration(s.durationMin)}
            {s.upcomingInSeries > 1 && <span className="whitespace-nowrap"> · <Repeat className="inline h-3.5 w-3.5" aria-hidden /> Weekly</span>}
            {s.meetingUrl ? ' · Your meeting link' : ' · Live room'}
          </p>
          <p className={`${MUTED} mt-1`}>{names.length === 0 ? 'No students' : names.length <= 4 ? names.join(', ') : `${names.slice(0, 3).join(', ')} and ${names.length - 3} more`}</p>
          <p className="mt-1 text-sm font-medium text-gray-800 dark:text-gray-200">
            {replyText(s)}
            {onOpen && unsent > 0 && <span className="text-amber-800 dark:text-amber-300"> · {unsent} not emailed</span>}
          </p>
        </div>
        {onOpen && (
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => onOpen({ kind: 'people', id: s.id })} className={BTN_QUIET}><Users className="h-4 w-4" aria-hidden /> People</button>
            <button type="button" onClick={() => onOpen({ kind: 'edit', id: s.id })} className={BTN_QUIET}><Pencil className="h-4 w-4" aria-hidden /> Edit</button>
            <button type="button" onClick={() => onOpen({ kind: 'cancel', id: s.id })} className={BTN_DANGER}><XCircle className="h-4 w-4" aria-hidden /> Cancel</button>
          </div>
        )}
      </div>
    </li>
  )
}

function CancelDialog({ s, laterCount, onClose, onDone }: { s: HostSession; laterCount: number; onClose: () => void; onDone: (o: { text: string; problem: boolean }) => void }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const cancel = async (scope: 'one' | 'upcoming') => {
    setBusy(true)
    setError(null)
    const res = await fetch(`/api/teacher/sessions/${s.id}?scope=${scope}`, { method: 'DELETE' }).catch(() => null)
    const d = await res?.json().catch(() => ({}))
    if (!res?.ok) {
      setError(d?.error || 'The session was not cancelled. Please try again.')
      setBusy(false)
      return
    }
    onDone(describeSend(d.count === 1 ? 'Session cancelled.' : `${d.count} sessions cancelled.`, d.email, RETRY_CANCEL))
  }
  return (
    <FocusTrapDialog open onClose={() => { if (!busy) onClose() }} title="Cancel session" className="max-w-md w-full mx-4">
      <div className="space-y-4 p-5 sm:p-6">
        <h2 className="pr-8 text-xl font-bold text-gray-900 dark:text-white">Cancel {s.title}?</h2>
        <p className={MUTED}>{fmt(s.startsAt)}. Everyone who was invited gets a cancellation email, and it comes off their calendar.</p>
        {error && <p role="alert" className={ERROR}>{error}</p>}
        <div className="flex flex-col gap-2">
          <button type="button" disabled={busy} onClick={() => void cancel('one')} className={BTN_DANGER}>{busy ? 'Cancelling…' : laterCount > 1 ? 'Cancel only this session' : 'Cancel the session'}</button>
          {laterCount > 1 && <button type="button" disabled={busy} onClick={() => void cancel('upcoming')} className={BTN_DANGER}>Cancel this and the {laterCount - 1} after it</button>}
          <button type="button" disabled={busy} onClick={onClose} className={BTN_QUIET}>Keep it</button>
        </div>
      </div>
    </FocusTrapDialog>
  )
}

const EMAIL_STATUS: Record<string, string> = { SENT: 'Invite sent', FAILED: 'Email failed', SKIPPED: 'Not emailed', PENDING: 'Not emailed yet' }

function PeopleDialog({ s, now, laterCount, cls, onClose, onChanged }: {
  s: HostSession; now: number; laterCount: number; cls: HostClass | null; onClose: () => void; onChanged: (o: { text: string; problem: boolean }) => void
}) {
  const [busy, setBusy] = useState<string | null>(null)
  const [message, setMessage] = useState<{ text: string; problem: boolean } | null>(null)
  const started = Date.parse(s.startsAt) <= now
  const on = new Set(s.people.map((p) => p.userId))
  const others = (cls?.students ?? []).filter((x) => !on.has(x.id))
  const unsent = s.people.filter((p) => p.emailStatus === 'FAILED' || p.emailStatus === 'PENDING')

  const act = async (action: 'add' | 'remove' | 'resend', userIds: string[], done: string) => {
    setBusy(`${action}:${userIds.join()}`)
    setMessage(null)
    const res = await fetch(`/api/teacher/sessions/${s.id}/people`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action, userIds }),
    }).catch(() => null)
    const d = await res?.json().catch(() => ({}))
    setBusy(null)
    if (!res?.ok) {
      setMessage({ text: d?.error || 'That did not work. Please try again.', problem: true })
      return
    }
    const o = describeSend(done, d.email, action === 'remove' ? RETRY_CANCEL : undefined)
    setMessage(o)
    onChanged(o)
  }
  const small = 'rounded px-1 text-sm font-semibold hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring disabled:opacity-50'

  return (
    <FocusTrapDialog open onClose={() => { if (!busy) onClose() }} title="People on this session" className="max-w-lg w-full mx-4">
      <div className="space-y-4 p-5 sm:p-6">
        <div>
          <h2 className="pr-8 text-xl font-bold text-gray-900 dark:text-white">{s.title}</h2>
          <p className={MUTED}>{fmt(s.startsAt)}</p>
        </div>
        {laterCount > 1 && <p className={MUTED}>Adding or removing someone applies to this session and the {laterCount - 1} after it.</p>}
        {message && <p role="status" className={`text-sm font-medium ${message.problem ? 'text-amber-800 dark:text-amber-300' : 'text-green-700 dark:text-green-400'}`}>{message.text}</p>}
        <ul className="divide-y divide-gray-100 dark:divide-gray-700">
          {s.people.map((p) => (
            <li key={p.userId} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2">
              <div className="min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white">{p.name}</p>
                <p className={`text-xs ${p.emailStatus === 'SENT' ? 'text-gray-600 dark:text-gray-400' : 'text-amber-800 dark:text-amber-300'}`}>
                  {p.reply === 'YES' ? 'Coming' : p.reply === 'NO' ? "Can't come" : 'No reply yet'} · {EMAIL_STATUS[p.emailStatus] ?? p.emailStatus}
                </p>
              </div>
              {!started && (
                <div className="flex gap-2">
                  <button type="button" disabled={!!busy} onClick={() => void act('resend', [p.userId], '')} className={`${small} text-accent-hover dark:text-accent-muted`}>{busy === `resend:${p.userId}` ? 'Sending…' : 'Send again'}</button>
                  <button type="button" disabled={!!busy} onClick={() => { if (confirm(`Take ${p.name} off${laterCount > 1 ? ` this session and the ${laterCount - 1} after it` : ' this session'}? They get a cancellation email.`)) void act('remove', [p.userId], `${p.name} was taken off.`) }} className={`${small} text-red-700 dark:text-red-300`} aria-label={`Remove ${p.name}`}>Remove</button>
                </div>
              )}
            </li>
          ))}
        </ul>
        {!started && unsent.length > 1 && (
          <button type="button" disabled={!!busy} onClick={() => void act('resend', unsent.map((p) => p.userId), '')} className={`${BTN_QUIET} w-full`}>Send to the {unsent.length} not emailed</button>
        )}
        {!started && others.length > 0 && (
          <label className="block text-sm font-semibold text-gray-800 dark:text-gray-200">
            Add a student
            <select
              value=""
              disabled={!!busy}
              onChange={(e) => {
                const x = others.find((o) => o.id === e.target.value)
                if (x && confirm(`Add ${x.name} and email them the invite${x.canEmail && !x.verified ? ` at ${x.email} (not verified)` : ''}?`)) void act('add', [x.id], `${x.name} was added.`)
              }}
              className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            >
              <option value="">Choose a student</option>
              {others.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
            </select>
          </label>
        )}
        <button type="button" onClick={onClose} disabled={!!busy} className={`${BTN_QUIET} w-full`}>Close</button>
      </div>
    </FocusTrapDialog>
  )
}
