'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { CalendarClock, Check, Video, X } from 'lucide-react'
import type { SessionDetail } from '@/lib/scheduled-sessions/server'
import { formatDuration } from '@/lib/scheduled-sessions/time'
import { BTN_PRIMARY, BTN_QUIET, CARD, ERROR, MUTED } from './ui'

const whenText = (iso: string) =>
  new Date(iso).toLocaleString(undefined, { weekday: 'long', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' })

/** One session as a student (or its teacher) sees it. */
export default function SessionView({ initial }: { initial: SessionDetail | null }) {
  const [s, setS] = useState(initial)
  // Times show in the viewer's own zone, so they wait for the browser.
  const [now, setNow] = useState<number | null>(null)
  const [all, setAll] = useState(false)
  const [busy, setBusy] = useState<'YES' | 'NO' | null>(null)
  const [error, setError] = useState<string | null>(null)
  const id = s?.id

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the clock only exists in the browser; rendering it on the server would mismatch
    setNow(Date.now())
    const t = setInterval(() => setNow(Date.now()), 30_000)
    return () => clearInterval(t)
  }, [])

  const refresh = useCallback(async () => {
    if (!id) return
    const res = await fetch(`/api/sessions/${id}`, { cache: 'no-store' }).catch(() => null)
    if (res?.ok) setS((await res.json()).session)
  }, [id])

  const start = s ? Date.parse(s.startsAt) : 0
  const end = s ? Date.parse(s.endsAt) : 0
  const over = now !== null && now > end
  // From 15 minutes before until it ends, watch for the live room opening.
  const waiting = !!s && !s.cancelled && !s.meetingUrl && !s.liveSessionId && now !== null && now > start - 15 * 60_000 && now < end
  useEffect(() => {
    if (!waiting) return
    const t = setInterval(() => void refresh(), 30_000)
    return () => clearInterval(t)
  }, [waiting, refresh])

  if (!s) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">This session isn&apos;t on your account</h1>
        <p className={`mt-2 ${MUTED}`}>You may be signed in with a different email than the one your teacher invited, or you were taken off the session.</p>
        <Link href="/dashboard" className={`${BTN_PRIMARY} mt-5`}>Go to your dashboard</Link>
      </div>
    )
  }

  const reply = async (value: 'YES' | 'NO') => {
    setBusy(value)
    setError(null)
    const res = await fetch(`/api/sessions/${s.id}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ reply: value, all: all && s.later.length > 0 }),
    }).catch(() => null)
    setBusy(null)
    if (!res?.ok) {
      const d = await res?.json().catch(() => ({}))
      setError(d?.error || 'Your reply was not saved. Please try again.')
      return
    }
    setS({ ...s, reply: value })
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-10">
      <div className={`${CARD} p-5 sm:p-7`}>
        <p className={MUTED}>{s.className} · with {s.teacherName}</p>
        <h1 className={`mt-1 text-2xl font-bold text-gray-900 dark:text-white ${s.cancelled ? 'line-through' : ''}`}>{s.title}</h1>
        {s.cancelled && <p className="mt-2 font-semibold text-red-700 dark:text-red-300">This session was cancelled.</p>}
        <p className="mt-4 flex items-start gap-2 text-gray-900 dark:text-white">
          <CalendarClock className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
          <span className="min-h-[3rem]">
            <span className="block font-semibold">{now === null ? ' ' : whenText(s.startsAt)}</span>
            <span className={MUTED}>{formatDuration(s.durationMin)}{over && !s.cancelled ? ' · ended' : ''}</span>
          </span>
        </p>
        {s.note && <p className="mt-3 whitespace-pre-wrap text-gray-800 dark:text-gray-200">{s.note}</p>}

        {!s.cancelled && !over && (
          <div className="mt-5">
            {s.meetingUrl ? (
              <a href={s.meetingUrl} target="_blank" rel="noopener noreferrer" className={`${BTN_PRIMARY} w-full py-3 text-base`}>
                <Video className="h-5 w-5" aria-hidden /> Join on {new URL(s.meetingUrl).hostname.replace(/^www\./, '')}
              </a>
            ) : s.liveSessionId ? (
              <Link href={`/live/${s.liveSessionId}`} className={`${BTN_PRIMARY} w-full py-3 text-base`}>
                <Video className="h-5 w-5" aria-hidden /> Join the live room
              </Link>
            ) : s.isHost ? (
              <Link href={`/teacher/classroom/${s.classroomId}`} className={`${BTN_PRIMARY} w-full py-3 text-base`}>
                <Video className="h-5 w-5" aria-hidden /> Go to the class to start the live lesson
              </Link>
            ) : (
              <p className="rounded-lg bg-accent-subtle px-4 py-3 text-sm text-gray-900 dark:bg-accent-light/10 dark:text-gray-100" aria-live="polite">
                The Join button appears here when {s.teacherName} starts the session. Come back to this page at the start time.
              </p>
            )}
          </div>
        )}

        {!s.isHost && !s.cancelled && !over && (
          <div className="mt-6 border-t border-gray-200 pt-5 dark:border-gray-700">
            <h2 className="font-semibold text-gray-900 dark:text-white">Will you be there?</h2>
            <div className="mt-2 flex gap-2">
              {([['YES', 'Yes', Check], ['NO', 'No', X]] as const).map(([v, text, Icon]) => (
                <button key={v} type="button" aria-pressed={s.reply === v} disabled={!!busy} onClick={() => void reply(v)} className={`${s.reply === v ? BTN_PRIMARY : BTN_QUIET} flex-1 py-2.5`}>
                  <Icon className="h-4 w-4" aria-hidden /> {text}
                </button>
              ))}
            </div>
            {s.later.length > 0 && (
              <label className="mt-3 flex items-center gap-2 text-sm text-gray-800 dark:text-gray-200">
                <input type="checkbox" checked={all} onChange={(e) => setAll(e.target.checked)} className="h-4 w-4 rounded" />
                Same answer for the {s.later.length} later session{s.later.length === 1 ? '' : 's'}
              </label>
            )}
            {s.reply && <p role="status" className={`mt-2 ${MUTED}`}>{s.teacherName} can see your answer. You can change it until the session ends.</p>}
            {error && <p role="alert" className={`mt-2 ${ERROR}`}>{error}</p>}
          </div>
        )}
        {s.isHost && (
          <p className="mt-5"><Link href="/teacher/sessions" className="text-sm font-semibold text-accent-hover hover:underline dark:text-accent-muted">See replies and make changes →</Link></p>
        )}
      </div>

      {s.later.length > 0 && now !== null && (
        <section className="mt-6" aria-label="Later sessions">
          <h2 className="mb-2 text-sm font-bold text-gray-900 dark:text-white">Later in this series</h2>
          <ul className="space-y-1">
            {s.later.slice(0, 6).map((l) => (
              <li key={l.id}><Link href={`/sessions/${l.id}`} className="text-sm font-medium text-accent-hover hover:underline dark:text-accent-muted">{whenText(l.startsAt)}</Link></li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
