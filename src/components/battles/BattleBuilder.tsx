'use client'

/**
 * Battle builder (Plan E11.3): course, topics, number of questions, format and
 * window, plus which of your classes plays and the label the other class sees.
 * Used inside a teacher thread (propose), for own-class battles, and to edit
 * a proposal.
 */
import { useEffect, useMemo, useState } from 'react'
import { Loader2, Swords } from 'lucide-react'
import {
  BATTLE_DEFAULT_DAYS,
  BATTLE_DEFAULT_LIVE_MINUTES,
  BATTLE_DEFAULT_QUESTIONS,
  BATTLE_MAX_DAYS,
  BATTLE_MAX_LIVE_MINUTES,
  BATTLE_MAX_QUESTIONS,
  BATTLE_MIN_DAYS,
  BATTLE_MIN_LIVE_MINUTES,
  BATTLE_MIN_QUESTIONS,
  BATTLE_TOPICS_MAX,
} from '@/lib/battles/constants'

export interface ClassOption {
  id: string
  name: string
  section: string | null
  students: number
  hasUnder13: boolean
}

export interface BuilderValues {
  courseSlug: string
  topicSlugs: string[]
  questionCount: number
  format: 'ASYNC' | 'LIVE'
  windowDays: number
  startsAt: string | null
  liveMinutes: number
  classroomId: string
  label: string
  opponentClassroomId?: string
  opponentLabel?: string
  under13Consent: boolean
}

interface Props {
  mode: 'thread' | 'own' | 'edit'
  initial?: Partial<BuilderValues>
  /** The other side's classes include an under-13 student (edit/accept in a thread). */
  otherHasUnder13?: boolean
  submitLabel: string
  onSubmit: (v: BuilderValues) => Promise<string | null>
  onCancel?: () => void
}

const field = 'w-full rounded-xl border border-card-border bg-card px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent'
const labelCls = 'mb-1 block text-xs font-semibold uppercase tracking-wide text-muted-foreground'

function classLabel(c: ClassOption): string {
  return c.section ? `${c.name} · ${c.section}` : c.name
}

/** ISO -> value for <input type="datetime-local"> in the browser's zone. */
function toLocalInput(iso: string | null | undefined): string {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export default function BattleBuilder({ mode, initial, otherHasUnder13, submitLabel, onSubmit, onCancel }: Props) {
  const [courses, setCourses] = useState<{ slug: string; name: string }[]>([])
  const [topics, setTopics] = useState<{ slug: string; title: string; count: number }[]>([])
  const [classes, setClasses] = useState<ClassOption[] | null>(null)
  const [topicFilter, setTopicFilter] = useState('')
  const [v, setV] = useState<BuilderValues>({
    courseSlug: initial?.courseSlug ?? '',
    topicSlugs: initial?.topicSlugs ?? [],
    questionCount: initial?.questionCount ?? BATTLE_DEFAULT_QUESTIONS,
    format: initial?.format ?? 'ASYNC',
    windowDays: initial?.windowDays ?? BATTLE_DEFAULT_DAYS,
    startsAt: initial?.startsAt ?? null,
    liveMinutes: initial?.liveMinutes ?? BATTLE_DEFAULT_LIVE_MINUTES,
    classroomId: initial?.classroomId ?? '',
    label: initial?.label ?? '',
    opponentClassroomId: initial?.opponentClassroomId ?? '',
    opponentLabel: initial?.opponentLabel ?? '',
    under13Consent: initial?.under13Consent ?? false,
  })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/teacher/lobby/courses')
      .then((r) => (r.ok ? r.json() : { courses: [] }))
      .then((j) => setCourses(j.courses ?? []))
      .catch(() => setCourses([]))
    fetch('/api/battles/classes')
      .then((r) => (r.ok ? r.json() : { classes: [] }))
      .then((j) => setClasses(j.classes ?? []))
      .catch(() => setClasses([]))
  }, [])

  useEffect(() => {
    if (!v.courseSlug) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- clears topics when no course is picked
      setTopics([])
      return
    }
    let live = true
    fetch(`/api/teacher/lobby/courses?course=${encodeURIComponent(v.courseSlug)}`)
      .then((r) => (r.ok ? r.json() : { topics: [] }))
      .then((j) => live && setTopics(j.topics ?? []))
      .catch(() => live && setTopics([]))
    return () => {
      live = false
    }
  }, [v.courseSlug])

  const set = <K extends keyof BuilderValues>(k: K, val: BuilderValues[K]) => setV((p) => ({ ...p, [k]: val }))

  const chosenClasses = useMemo(
    () => (classes ?? []).filter((c) => c.id === v.classroomId || c.id === v.opponentClassroomId),
    [classes, v.classroomId, v.opponentClassroomId],
  )
  const under13 = !!otherHasUnder13 || chosenClasses.some((c) => c.hasUnder13)
  const visibleTopics = topics.filter((t) => !topicFilter || t.title.toLowerCase().includes(topicFilter.toLowerCase()))
  const available = v.topicSlugs.length
    ? topics.filter((t) => v.topicSlugs.includes(t.slug)).reduce((n, t) => n + t.count, 0)
    : null

  const toggleTopic = (slug: string) =>
    set('topicSlugs', v.topicSlugs.includes(slug) ? v.topicSlugs.filter((t) => t !== slug) : [...v.topicSlugs, slug].slice(0, BATTLE_TOPICS_MAX))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!v.courseSlug) return setError('Pick a course.')
    if (mode !== 'edit' && !v.classroomId) return setError('Pick which of your classes will play.')
    if (mode === 'own' && !v.opponentClassroomId) return setError('Pick the class to battle against.')
    if (v.format === 'LIVE' && !v.startsAt) return setError('A live battle needs a start time.')
    setBusy(true)
    const err = await onSubmit(v)
    setBusy(false)
    if (err) setError(err)
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="bb-course">Course</label>
          <select id="bb-course" className={field} value={v.courseSlug} onChange={(e) => setV((p) => ({ ...p, courseSlug: e.target.value, topicSlugs: [] }))}>
            <option value="">Choose a course</option>
            {courses.map((c) => (
              <option key={c.slug} value={c.slug}>{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls} htmlFor="bb-count">Questions</label>
          <select id="bb-count" className={field} value={v.questionCount} onChange={(e) => set('questionCount', Number(e.target.value))}>
            {Array.from({ length: BATTLE_MAX_QUESTIONS - BATTLE_MIN_QUESTIONS + 1 }, (_, i) => BATTLE_MIN_QUESTIONS + i).map((n) => (
              <option key={n} value={n}>{n} questions</option>
            ))}
          </select>
        </div>
      </div>

      {v.courseSlug && (
        <div>
          <div className="mb-1 flex items-center justify-between gap-2">
            <span className={labelCls}>Topics (optional, up to {BATTLE_TOPICS_MAX})</span>
            <span className="text-xs text-muted-foreground">
              {v.topicSlugs.length === 0 ? 'All topics' : `${v.topicSlugs.length} chosen · ${available} questions available`}
            </span>
          </div>
          <input className={`${field} mb-2`} placeholder="Filter topics" value={topicFilter} onChange={(e) => setTopicFilter(e.target.value)} />
          <div className="max-h-48 overflow-y-auto rounded-xl border border-card-border p-2">
            {topics.length === 0 && <p className="p-2 text-sm text-muted-foreground">Loading topics...</p>}
            {visibleTopics.map((t) => (
              <label key={t.slug} className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-sm text-foreground hover:bg-accent-subtle">
                <input type="checkbox" checked={v.topicSlugs.includes(t.slug)} onChange={() => toggleTopic(t.slug)} />
                <span className="flex-1">{t.title}</span>
                <span className="text-xs text-muted-foreground">{t.count}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      <fieldset>
        <legend className={labelCls}>Format</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {(['ASYNC', 'LIVE'] as const).map((f) => (
            <label key={f} className={`cursor-pointer rounded-xl border p-3 text-sm ${v.format === f ? 'border-accent bg-accent-subtle' : 'border-card-border bg-card'}`}>
              <input type="radio" name="bb-format" className="mr-2" checked={v.format === f} onChange={() => set('format', f)} />
              <span className="font-semibold text-foreground">{f === 'ASYNC' ? 'Play any time (recommended)' : 'Live at a set time'}</span>
              <span className="mt-1 block text-xs text-muted-foreground">
                {f === 'ASYNC'
                  ? 'Each student plays once or twice during a 1 to 7 day window, so bell schedules and time zones do not matter.'
                  : 'Both classes play during the same short window.'}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {v.format === 'ASYNC' ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls} htmlFor="bb-days">Window</label>
            <select id="bb-days" className={field} value={v.windowDays} onChange={(e) => set('windowDays', Number(e.target.value))}>
              {Array.from({ length: BATTLE_MAX_DAYS - BATTLE_MIN_DAYS + 1 }, (_, i) => BATTLE_MIN_DAYS + i).map((n) => (
                <option key={n} value={n}>{n} {n === 1 ? 'day' : 'days'}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelCls} htmlFor="bb-start">Start (optional)</label>
            <input id="bb-start" type="datetime-local" className={field} value={toLocalInput(v.startsAt)} onChange={(e) => set('startsAt', e.target.value ? new Date(e.target.value).toISOString() : null)} />
            <p className="mt-1 text-xs text-muted-foreground">Leave empty to open as soon as both teachers agree.</p>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls} htmlFor="bb-live-start">Start time</label>
            <input id="bb-live-start" type="datetime-local" className={field} value={toLocalInput(v.startsAt)} onChange={(e) => set('startsAt', e.target.value ? new Date(e.target.value).toISOString() : null)} />
          </div>
          <div>
            <label className={labelCls} htmlFor="bb-mins">Length</label>
            <select id="bb-mins" className={field} value={v.liveMinutes} onChange={(e) => set('liveMinutes', Number(e.target.value))}>
              {[10, 15, 20, 30, 45, 60, 90].filter((m) => m >= BATTLE_MIN_LIVE_MINUTES && m <= BATTLE_MAX_LIVE_MINUTES).map((m) => (
                <option key={m} value={m}>{m} minutes</option>
              ))}
            </select>
          </div>
        </div>
      )}

      {mode !== 'edit' && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls} htmlFor="bb-class">{mode === 'own' ? 'First class' : 'Your class'}</label>
            <select id="bb-class" className={field} value={v.classroomId} onChange={(e) => set('classroomId', e.target.value)}>
              <option value="">{classes === null ? 'Loading...' : 'Choose a class'}</option>
              {(classes ?? []).map((c) => (
                <option key={c.id} value={c.id}>{classLabel(c)} ({c.students})</option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelCls} htmlFor="bb-label">Label the other class sees</label>
            <input id="bb-label" className={field} maxLength={40} placeholder="e.g. Westfield HS · Period 3" value={v.label} onChange={(e) => set('label', e.target.value)} />
          </div>
          {mode === 'own' && (
            <>
              <div>
                <label className={labelCls} htmlFor="bb-opp">Second class</label>
                <select id="bb-opp" className={field} value={v.opponentClassroomId} onChange={(e) => set('opponentClassroomId', e.target.value)}>
                  <option value="">Choose a class</option>
                  {(classes ?? []).filter((c) => c.id !== v.classroomId).map((c) => (
                    <option key={c.id} value={c.id}>{classLabel(c)} ({c.students})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelCls} htmlFor="bb-opp-label">Its label</label>
                <input id="bb-opp-label" className={field} maxLength={40} placeholder="e.g. Period 5" value={v.opponentLabel} onChange={(e) => set('opponentLabel', e.target.value)} />
              </div>
            </>
          )}
        </div>
      )}
      {classes !== null && classes.length === 0 && mode !== 'edit' && (
        <p className="text-sm text-muted-foreground">You need a class with students first. Create one from your teacher dashboard.</p>
      )}

      {under13 && (
        <label className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-700 dark:bg-amber-900/20 dark:text-amber-200">
          <input type="checkbox" className="mt-1" checked={v.under13Consent} onChange={(e) => set('under13Consent', e.target.checked)} />
          <span>
            At least one student in these classes is under 13. I agree to this battle for my class. Students never contact each other,
            and only class totals and anonymous labels are shared with the other class. Both teachers must tick this box.
          </span>
        </label>
      )}

      {error && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{error}</p>}

      <div className="flex flex-wrap gap-2">
        <button type="submit" disabled={busy} className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-60">
          {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Swords className="h-4 w-4" aria-hidden />}
          {submitLabel}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="rounded-xl border border-card-border px-5 py-2.5 text-sm font-semibold text-foreground hover:border-accent">
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

/** The API body for a builder's values. */
export function builderPayload(v: BuilderValues): Record<string, unknown> {
  return {
    courseSlug: v.courseSlug,
    topicSlugs: v.topicSlugs,
    questionCount: v.questionCount,
    format: v.format,
    windowDays: v.windowDays,
    startsAt: v.startsAt,
    liveMinutes: v.liveMinutes,
    under13Consent: v.under13Consent,
    ...(v.classroomId ? { classroomId: v.classroomId } : {}),
    ...(v.label.trim() ? { label: v.label.trim() } : {}),
    ...(v.opponentClassroomId ? { opponentClassroomId: v.opponentClassroomId } : {}),
    ...(v.opponentLabel?.trim() ? { opponentLabel: v.opponentLabel.trim() } : {}),
  }
}
