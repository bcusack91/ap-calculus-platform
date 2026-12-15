'use client'

import { useId, useMemo, useState } from 'react'
import { AlertTriangle, Mail, Send } from 'lucide-react'
import FocusTrapDialog from '@/components/FocusTrapDialog'
import type { HostClass, HostSession } from '@/lib/scheduled-sessions/server'
import { addDays, formatSeries, formatWhen, localParts, occurrences, zonedToUtc } from '@/lib/scheduled-sessions/time'
import { describeSend } from './summary'
import { BTN_PRIMARY, BTN_QUIET, ERROR, INPUT, LABEL, MUTED } from './ui'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const WEEKDAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const LENGTHS = [30, 45, 60, 75, 90, 105, 120, 150, 180, 240]
const lengthLabel = (m: number) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`)

type Outcome = { text: string; problem: boolean }

interface Props {
  classes: HostClass[]
  initialClassId: string | null
  /** Set when editing an existing session. */
  editing: HostSession | null
  /** Sessions in the series from this one on, itself included. */
  laterCount: number
  onClose: () => void
  onDone: (outcome: Outcome) => void
}

/** Schedule a session, or edit one. Nothing is emailed until a button says so. */
export default function SessionForm({ classes, initialClassId, editing, laterCount, onClose, onDone }: Props) {
  const uid = useId()
  const browserZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/New_York'
  const tz = editing?.timeZone ?? browserZone
  const [today] = useState(() => localParts(new Date(), tz).date)
  const start = editing ? localParts(new Date(editing.startsAt), tz) : null

  const [classId, setClassId] = useState(() => classes.find((c) => c.id === initialClassId)?.id ?? (classes.length === 1 ? classes[0].id : ''))
  const [picked, setPicked] = useState<Set<string>>(() => new Set())
  const [title, setTitle] = useState(editing?.title ?? '')
  const [note, setNote] = useState(editing?.note ?? '')
  const [date, setDate] = useState(start?.date ?? '')
  const [time, setTime] = useState(start?.time ?? '19:00')
  const [durationMin, setDuration] = useState(editing?.durationMin ?? 60)
  const [place, setPlace] = useState<'room' | 'link'>(editing?.meetingUrl ? 'link' : 'room')
  const [meetingUrl, setMeetingUrl] = useState(editing?.meetingUrl ?? '')
  const [repeats, setRepeats] = useState(false)
  const [weekdays, setWeekdays] = useState<Set<number>>(() => new Set())
  const [until, setUntil] = useState('')
  const [scope, setScope] = useState<'one' | 'upcoming'>('one')
  const [busy, setBusy] = useState<'save' | 'test' | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [testSent, setTestSent] = useState<string | null>(null)

  const cls = classes.find((c) => c.id === classId) ?? null
  const students = cls?.students ?? []
  const chosen = students.filter((s) => picked.has(s.id))
  const unverified = chosen.filter((s) => s.canEmail && !s.verified)
  const unreachable = chosen.filter((s) => !s.canEmail)
  const reachable = chosen.length - unreachable.length
  const wholeClass = students.length > 0 && chosen.length === students.length

  const starts = useMemo(() => {
    if (!date || !time) return []
    if (!repeats) return [zonedToUtc(date, time, tz)]
    if (!until || weekdays.size === 0) return []
    return occurrences({ date, time, timeZone: tz, repeat: { weekdays: [...weekdays], until } })
  }, [date, time, tz, repeats, until, weekdays])

  const pickDate = (d: string) => {
    setDate(d)
    // The first session's own day is always one of the repeat days.
    if (d && repeats) setWeekdays((w) => new Set([...w, new Date(`${d}T00:00:00Z`).getUTCDay()]))
  }
  const toggleRepeat = (on: boolean) => {
    setRepeats(on)
    if (!on || !date) return
    setWeekdays((w) => (w.size ? w : new Set([new Date(`${date}T00:00:00Z`).getUTCDay()])))
    if (!until) setUntil(addDays(date, 28))
  }
  const toggle = <T,>(set: Set<T>, v: T) => {
    const next = new Set(set)
    if (!next.delete(v)) next.add(v)
    return next
  }

  const problem = (needStudents: boolean): string | null => {
    if (!editing && !cls) return 'Choose a class.'
    if (!editing && needStudents && chosen.length === 0) return 'Choose at least one student.'
    if (!title.trim()) return 'Add a topic.'
    if (!date || !time) return 'Choose a date and time.'
    if (repeats && weekdays.size === 0) return 'Choose at least one day to repeat on.'
    if (repeats && !until) return 'Choose the last day.'
    if (!editing && starts.length === 0) return 'None of those days fall between the first and last day.'
    if (place === 'link' && !meetingUrl.trim()) return 'Paste the meeting link, or use the Study Mondo live room.'
    return null
  }

  const createBody = () => ({
    classroomId: classId,
    userIds: chosen.map((s) => s.id),
    title, note, date, time, durationMin,
    timeZone: tz,
    meetingUrl: place === 'link' ? meetingUrl : null,
    repeat: repeats ? { weekdays: [...weekdays].sort(), until } : null,
  })

  const post = async (url: string, method: string, body: unknown) => {
    const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    const d = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(d.error || 'That did not work. Please try again.')
    return d
  }

  const sendTest = async () => {
    const p = problem(false)
    setError(p)
    if (p) return
    setBusy('test')
    setTestSent(null)
    try {
      // The server checks the same shape as a real one; the test goes to you only.
      const d = await post('/api/teacher/sessions/test', 'POST', { ...createBody(), userIds: ['test'] })
      setTestSent(d.to)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'The test could not be sent.')
    } finally {
      setBusy(null)
    }
  }

  const save = async () => {
    const p = problem(true)
    setError(p)
    if (p) return
    setBusy('save')
    try {
      if (editing) {
        const d = await post(`/api/teacher/sessions/${editing.id}`, 'PATCH', {
          scope, title, note, date, time, durationMin, timeZone: tz, meetingUrl: place === 'link' ? meetingUrl : null,
        })
        onDone(describeSend(d.count === 1 ? 'Session updated.' : `${d.count} sessions updated.`, d.email))
      } else {
        const d = await post('/api/teacher/sessions', 'POST', createBody())
        onDone(describeSend(d.count === 1 ? 'Session scheduled.' : `${d.count} sessions scheduled.`, d.email))
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'That did not work. Please try again.')
      setBusy(null)
    }
  }

  const heading = editing ? 'Edit session' : 'Schedule a session'
  const radio = 'mt-0.5 h-4 w-4 accent-[var(--color-accent,#0369a1)]'

  return (
    <FocusTrapDialog open onClose={() => { if (!busy) onClose() }} title={heading} className="max-w-2xl w-full mx-4">
      <form onSubmit={(e) => { e.preventDefault(); void save() }} className="space-y-5 p-5 sm:p-6">
        <h2 className="pr-8 text-xl font-bold text-gray-900 dark:text-white">{heading}</h2>

        {!editing && (
          <>
            <label className={LABEL}>
              Class
              <select value={classId} onChange={(e) => { setClassId(e.target.value); setPicked(new Set()) }} className={INPUT}>
                <option value="">Choose a class</option>
                {classes.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.students.length})</option>)}
              </select>
            </label>
            {cls && (
              <fieldset>
                <div className="flex items-center justify-between gap-3">
                  <legend className={LABEL}>Students</legend>
                  {students.length > 0 && (
                    <button type="button" onClick={() => setPicked(wholeClass ? new Set() : new Set(students.map((s) => s.id)))} className="rounded text-sm font-semibold text-accent-hover hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring dark:text-accent-muted">
                      {wholeClass ? 'Clear' : `Whole class (${students.length})`}
                    </button>
                  )}
                </div>
                {students.length === 0 ? (
                  <p className={`${MUTED} mt-1`}>No students have joined this class yet.</p>
                ) : (
                  <ul className="mt-1 max-h-52 divide-y divide-gray-100 overflow-y-auto rounded-lg border border-gray-300 dark:divide-gray-700 dark:border-gray-600">
                    {students.map((s) => (
                      <li key={s.id}>
                        <label className="flex cursor-pointer items-start gap-3 px-3 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-700/50">
                          <input type="checkbox" checked={picked.has(s.id)} onChange={() => setPicked((p) => toggle(p, s.id))} className="mt-0.5 h-4 w-4 rounded" />
                          <span className="min-w-0 flex-1">
                            <span className="font-medium text-gray-900 dark:text-white">{s.name}</span>
                            {!s.canEmail ? (
                              <span className="block text-xs text-gray-600 dark:text-gray-400">{s.optedOut ? 'Opted out of emails' : 'No usable email'}: sees it on Study Mondo only</span>
                            ) : !s.verified ? (
                              <span className="block break-all text-xs text-amber-800 dark:text-amber-300">Email not verified: {s.email}</span>
                            ) : null}
                          </span>
                        </label>
                      </li>
                    ))}
                  </ul>
                )}
              </fieldset>
            )}
          </>
        )}

        <label className={LABEL}>
          Topic
          <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} placeholder="Fluids review" className={INPUT} />
        </label>

        <div className="grid gap-4 sm:grid-cols-3">
          <label className={LABEL}>
            {repeats ? 'First day' : 'Date'}
            <input type="date" value={date} min={today} disabled={!!editing && scope === 'upcoming'} onChange={(e) => pickDate(e.target.value)} className={`${INPUT} disabled:opacity-60`} />
          </label>
          <label className={LABEL}>
            Start time
            <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className={INPUT} />
          </label>
          <label className={LABEL}>
            Length
            <select value={durationMin} onChange={(e) => setDuration(Number(e.target.value))} className={INPUT}>
              {[...new Set([...LENGTHS, durationMin])].sort((a, b) => a - b).map((m) => <option key={m} value={m}>{lengthLabel(m)}</option>)}
            </select>
          </label>
        </div>

        {editing && laterCount > 1 && (
          <fieldset className="space-y-2">
            <legend className={LABEL}>Apply to</legend>
            {([['one', 'Only this session'], ['upcoming', `This and the ${laterCount - 1} after it (each keeps its own day)`]] as const).map(([v, text]) => (
              <label key={v} className="flex items-start gap-2 text-sm text-gray-800 dark:text-gray-200">
                <input type="radio" name={`${uid}-scope`} checked={scope === v} onChange={() => { setScope(v); if (v === 'upcoming' && start) setDate(start.date) }} className={radio} /> {text}
              </label>
            ))}
          </fieldset>
        )}

        {!editing && (
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-800 dark:text-gray-200">
              <input type="checkbox" checked={repeats} onChange={(e) => toggleRepeat(e.target.checked)} className="h-4 w-4 rounded" /> Repeat every week
            </label>
            {repeats && (
              <div className="mt-3 flex flex-wrap items-end gap-4">
                <div role="group" aria-label="Repeat on" className="flex flex-wrap gap-1.5">
                  {WEEKDAYS.map((w, i) => (
                    <button
                      key={w}
                      type="button"
                      aria-pressed={weekdays.has(i)}
                      aria-label={WEEKDAY_NAMES[i]}
                      onClick={() => setWeekdays((s) => toggle(s, i))}
                      className={`rounded-lg border px-2.5 py-2 text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring ${weekdays.has(i) ? 'border-accent-hover bg-accent-hover text-white' : 'border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-700'}`}
                    >
                      {w}
                    </button>
                  ))}
                </div>
                <label className={LABEL}>
                  Last day
                  <input type="date" value={until} min={date || today} onChange={(e) => setUntil(e.target.value)} className={INPUT} />
                </label>
              </div>
            )}
          </div>
        )}

        {starts.length > 0 && !(editing && scope === 'upcoming') && (
          <p className="rounded-lg bg-accent-subtle px-3 py-2 text-sm font-medium text-gray-900 dark:bg-accent-light/10 dark:text-gray-100" aria-live="polite">
            {starts.length === 1 ? formatWhen(starts[0], tz) : formatSeries(starts, tz)}
          </p>
        )}

        <fieldset className="space-y-2">
          <legend className={LABEL}>Where</legend>
          <label className="flex items-start gap-2 text-sm text-gray-800 dark:text-gray-200">
            <input type="radio" name={`${uid}-place`} checked={place === 'room'} onChange={() => setPlace('room')} className={radio} />
            <span>Study Mondo live room <span className="text-gray-600 dark:text-gray-400">(opens for students when you start the live lesson)</span></span>
          </label>
          <label className="flex items-start gap-2 text-sm text-gray-800 dark:text-gray-200">
            <input type="radio" name={`${uid}-place`} checked={place === 'link'} onChange={() => setPlace('link')} className={radio} />
            <span>Zoom, Meet or another link</span>
          </label>
          {place === 'link' && (
            <input type="url" aria-label="Meeting link" value={meetingUrl} onChange={(e) => setMeetingUrl(e.target.value)} placeholder="https://zoom.us/j/..." className={INPUT} />
          )}
          {!editing && place === 'room' && chosen.length > 0 && !wholeClass && (
            <p className={MUTED}>The live room is open to the whole class. For a private session, use a Zoom or Meet link.</p>
          )}
        </fieldset>

        <label className={LABEL}>
          Note <span className="font-normal text-gray-600 dark:text-gray-400">(optional)</span>
          <textarea value={note} onChange={(e) => setNote(e.target.value)} maxLength={1000} rows={2} placeholder="Bring your last problem set." className={INPUT} />
        </label>

        {!editing && (unverified.length > 0 || unreachable.length > 0) && (
          <div className="flex gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:border-amber-700 dark:bg-amber-950/30 dark:text-amber-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <div className="space-y-1">
              {unverified.length > 0 && <p>{unverified.length} of the {chosen.length} you picked never verified their email. Check those addresses above, or uncheck them.</p>}
              {unreachable.length > 0 && <p>{unreachable.map((s) => s.name).join(', ')} won&apos;t get an email, but will see the session on Study Mondo.</p>}
            </div>
          </div>
        )}

        {error && <p role="alert" className={ERROR}>{error}</p>}
        {testSent && <p role="status" className="text-sm font-medium text-green-700 dark:text-green-400">Test sent to {testSent}. Nothing was scheduled.</p>}

        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-gray-200 pt-4 dark:border-gray-700">
          {!editing && (
            <button type="button" onClick={() => void sendTest()} disabled={!!busy} className={`${BTN_QUIET} sm:mr-auto`}>
              <Mail className="h-4 w-4" aria-hidden /> {busy === 'test' ? 'Sending test…' : 'Send a test to me'}
            </button>
          )}
          <button type="button" onClick={onClose} disabled={!!busy} className={BTN_QUIET}>Close</button>
          <button type="submit" disabled={!!busy} className={BTN_PRIMARY}>
            <Send className="h-4 w-4" aria-hidden />
            {busy === 'save' ? 'Sending…' : editing ? 'Save and tell students' : chosen.length === 0 ? 'Schedule and send invites' : reachable ? `Schedule and email ${reachable} student${reachable === 1 ? '' : 's'}` : 'Schedule without emailing'}
          </button>
        </div>
      </form>
    </FocusTrapDialog>
  )
}
