'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { CalendarClock, Check } from 'lucide-react'
import { HELP_ARTICLES, helpHref } from '@/data/help/slugs'

type Lock = null | 'standard' | 'fsrs'
type Snapshot = { lock: Lock; desiredRetention: number; bounds: { min: number; max: number; default: number } }

const CHOICES: { value: Lock; id: string; label: string; detail: string }[] = [
  {
    value: null,
    id: 'students',
    label: 'Students choose',
    detail: 'Each student keeps the Standard schedule unless they switch to FSRS under Flashcards › Advanced.',
  },
  {
    value: 'standard',
    id: 'standard',
    label: 'Standard for everyone',
    detail: 'Every student in this class uses the Study Mondo schedule (1, 2, 3, 5, 8, 13, 21, 34 days). They cannot switch to FSRS.',
  },
  {
    value: 'fsrs',
    id: 'fsrs',
    label: 'FSRS for everyone',
    detail: 'Every student in this class uses FSRS with the target retention you set below. They cannot change it.',
  },
]

const pct = (r: number) => Math.round(r * 100)

/** What the class is set to, in one sentence (also the saved notice). */
export function lockSummary(lock: Lock, desiredRetention: number): string {
  if (lock === 'standard') return 'Every student in this class is on the Standard schedule.'
  if (lock === 'fsrs') return `Every student in this class is on FSRS with a target of ${pct(desiredRetention)}%.`
  return 'Each student chooses their own schedule.'
}

/**
 * Class setting for the flashcard scheduler (teacher classroom page ›
 * Settings): let students choose (the default), or set Standard or FSRS for
 * the whole class. Reads/writes /api/teacher/classrooms/[id]/flashcard-scheduler.
 */
export default function ClassFlashcardSchedulerSetting({ classroomId }: { classroomId: string }) {
  const endpoint = `/api/teacher/classrooms/${classroomId}/flashcard-scheduler`
  const [snap, setSnap] = useState<Snapshot | null>(null)
  const [choice, setChoice] = useState<Lock>(null)
  const [target, setTarget] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  const apply = (data: Snapshot) => {
    setSnap(data)
    setChoice(data.lock)
    setTarget(String(pct(data.desiredRetention)))
  }

  const load = useCallback(async () => {
    try {
      const res = await fetch(endpoint, { cache: 'no-store' })
      if (!res.ok) throw new Error()
      apply((await res.json()) as Snapshot)
    } catch {
      setError('Couldn’t load the flashcard schedule setting. Reload the page to try again.')
    }
  }, [endpoint])

  useEffect(() => {
    void load()
  }, [load])

  const n = Number(target)
  const targetValid = !!snap && target.trim() !== '' && Number.isInteger(n) && n >= pct(snap.bounds.min) && n <= pct(snap.bounds.max)
  const changed = !!snap && (choice !== snap.lock || (choice === 'fsrs' && n !== pct(snap.desiredRetention)))
  const canSave = changed && (choice !== 'fsrs' || targetValid) && !saving

  const save = async () => {
    setSaving(true)
    setError(null)
    setNotice(null)
    try {
      const body = choice === 'fsrs' ? { lock: choice, desiredRetention: n / 100 } : { lock: choice }
      const res = await fetch(endpoint, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Couldn’t save. Try again.')
      apply(data as Snapshot)
      setNotice(`Saved. ${lockSummary(data.lock, data.desiredRetention)}`)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Couldn’t save. Try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="rounded-2xl bg-white p-6 shadow-lg dark:bg-gray-800">
      <h2 className="mb-1 flex items-center gap-2 text-xl font-bold text-gray-900 dark:text-white">
        <CalendarClock className="h-5 w-5 text-accent" aria-hidden /> Flashcard schedule
      </h2>
      <p className="mb-4 text-sm text-gray-600 dark:text-gray-300">
        How the gap before a card&apos;s next review is chosen. Students can pick between the Standard schedule and FSRS themselves, or you can set one for the
        whole class. It changes how their next ratings are scheduled, not the dates their cards are already due.{' '}
        <Link href={helpHref(HELP_ARTICLES.flashcardScheduling, 'for-teachers')} className="font-semibold text-accent hover:underline dark:text-accent-muted">
          How the two schedules work
        </Link>
      </p>
      {snap ? (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (canSave) void save()
          }}
        >
          <fieldset className="space-y-2">
            <legend className="sr-only">Flashcard schedule for this class</legend>
            {CHOICES.map((c) => (
              <label key={c.id} className="flex items-start gap-3 text-sm text-gray-900 dark:text-white">
                <input
                  type="radio"
                  name="class-flashcard-scheduler"
                  id={`class-flashcard-scheduler-${c.id}`}
                  checked={choice === c.value}
                  onChange={() => {
                    setChoice(c.value)
                    setNotice(null)
                  }}
                  className="mt-0.5 h-4 w-4 border-gray-300 text-accent focus:ring-accent dark:border-gray-600"
                />
                <span>
                  <span className="font-semibold">{c.label}</span>
                  <span className="block text-xs text-gray-500 dark:text-gray-400">{c.detail}</span>
                </span>
              </label>
            ))}
          </fieldset>
          {choice === 'fsrs' && (
            <div className="mt-4">
              <label htmlFor="class-flashcard-retention" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-200">
                Target retention (%)
              </label>
              <input
                id="class-flashcard-retention"
                type="number"
                inputMode="numeric"
                min={pct(snap.bounds.min)}
                max={pct(snap.bounds.max)}
                step={1}
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                className="w-32 rounded-lg border-2 border-gray-200 bg-white px-3 py-2 text-gray-900 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent-light dark:border-gray-600 dark:bg-gray-900 dark:text-white"
              />
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                From {pct(snap.bounds.min)} to {pct(snap.bounds.max)}. The share of cards a student should still remember when they come up. 95 is closest to the
                Standard schedule; {pct(snap.bounds.default)} means far fewer reviews.
              </p>
            </div>
          )}
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button type="submit" disabled={!canSave} className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 font-semibold text-white hover:bg-accent-hover disabled:opacity-50">
              <Check className="h-4 w-4" aria-hidden /> Save
            </button>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {lockSummary(snap.lock, snap.desiredRetention)} A student in more than one class with a set schedule gets Standard if any class sets it, otherwise
              the highest FSRS target.
            </p>
          </div>
        </form>
      ) : (
        !error && <p className="text-sm text-gray-500 dark:text-gray-400">Loading…</p>
      )}
      {error && <p className="mt-3 text-sm text-red-600 dark:text-red-400" role="alert">{error}</p>}
      {notice && <p className="mt-3 text-sm text-green-700 dark:text-green-400" role="status">{notice}</p>}
    </div>
  )
}
