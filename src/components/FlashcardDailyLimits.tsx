'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ChevronDown, Lock, SlidersHorizontal } from 'lucide-react'
import {
  DEFAULT_MAX_REVIEWS_PER_DAY,
  DEFAULT_NEW_PER_DAY,
  MAX_REVIEWS_PER_DAY_MAX,
  MAX_REVIEWS_PER_DAY_MIN,
  NEW_PER_DAY_MAX,
  NEW_PER_DAY_MIN,
} from '@/lib/flashcard-daily-limits'
import { DEFAULT_DESIRED_RETENTION, DESIRED_RETENTION_MAX, DESIRED_RETENTION_MIN } from '@/lib/fsrs'
import { HELP_ARTICLES, helpHref } from '@/data/help/slugs'

/**
 * "Daily limits" control for the flashcard review dashboard.
 * Two number inputs (new cards/day, max reviews/day) saved optimistically to
 * PATCH /api/flashcards/settings on blur/Enter; blank = use the default
 * (see flashcard-daily-limits.ts). Reverts and shows an error if the save fails.
 *
 * The exam-yield toggles only appear for a student who has yield-labeled cards
 * (the MCAT deck and the AP Chemistry, AP Biology, AP Physics 1, AP Calculus
 * AB and AP Calculus BC decks); for everyone else they would change nothing
 * and just raise questions.
 *
 * "Advanced" (closed by default) holds the scheduler choice: the site's
 * standard schedule, or FSRS with a target retention, as in Anki (owner,
 * 2026-12-04). See src/lib/flashcard-scheduler.ts. Under FSRS a student can
 * fit the parameters to their own reviews (Anki's "Optimize"). When their
 * class has set the scheduler, the choice shows as set by the teacher and
 * cannot be changed here.
 */

/** "Dec 5, 2026" for a stored ISO time; '' when it is missing or unreadable. */
export function fitDateLabel(iso: string | null | undefined): string {
  const t = iso ? Date.parse(iso) : NaN
  if (!Number.isFinite(t)) return ''
  return new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

/** What a fit attempt tells the student. */
export function fitResultMessage(result: { status?: unknown; reviews?: unknown; needed?: unknown } | null | undefined): string {
  const reviews = typeof result?.reviews === 'number' ? result.reviews : 0
  if (result?.status === 'fitted') return `Done. FSRS is now fitted to ${reviews.toLocaleString('en-US')} of your reviews. Your next ratings use it.`
  if (result?.status === 'no_gain') return 'The default parameters already describe your reviews as well as a fit would, so you are staying on them.'
  if (result?.status === 'too_few') {
    const needed = typeof result.needed === 'number' ? result.needed : 0
    return `Not enough reviews yet. A fit needs ${needed.toLocaleString('en-US')} reviews that came a day or more after the card’s last one. You have ${reviews.toLocaleString('en-US')}.`
  }
  return 'The fit did not finish. Please try again.'
}

const RETENTION_MIN_PCT = Math.round(DESIRED_RETENTION_MIN * 100)
const RETENTION_MAX_PCT = Math.round(DESIRED_RETENTION_MAX * 100)
const RETENTION_DEFAULT_PCT = Math.round(DEFAULT_DESIRED_RETENTION * 100)

/** A typed target retention as a whole percent inside the bounds, or null. */
export function parseRetentionPercent(raw: string): number | null {
  const text = raw.trim().replace(/%$/, '')
  if (text === '') return null
  const num = Number(text)
  if (!Number.isFinite(num) || !Number.isInteger(num) || num < RETENTION_MIN_PCT || num > RETENTION_MAX_PCT) return null
  return num
}

/**
 * Show the medium/low-yield toggles? Only when the student has cards that
 * carry an exam-yield tier (MCAT and five AP decks). An older API
 * response without the flag hides them, the safe default for everyone else.
 */
export function shouldShowYieldToggles(settings: { hasYieldCards?: unknown } | null | undefined): boolean {
  return settings?.hasYieldCards === true
}

interface FlashcardDailyLimitsProps {
  /** Called after a successful save so the parent can refetch due counts. */
  onChanged?: () => void
}

type FieldKey = 'newPerDay' | 'maxReviewsPerDay'

const FIELDS: Array<{
  key: FieldKey
  label: string
  help: string
  min: number
  max: number
  defaultValue: number
}> = [
  {
    key: 'newPerDay',
    label: 'New cards per day',
    help: `How many never-studied cards are introduced each day (default ${DEFAULT_NEW_PER_DAY})`,
    min: NEW_PER_DAY_MIN,
    max: NEW_PER_DAY_MAX,
    defaultValue: DEFAULT_NEW_PER_DAY,
  },
  {
    key: 'maxReviewsPerDay',
    label: 'Max reviews per day',
    help: `The most due cards you'll be asked to review in a day (default ${DEFAULT_MAX_REVIEWS_PER_DAY})`,
    min: MAX_REVIEWS_PER_DAY_MIN,
    max: MAX_REVIEWS_PER_DAY_MAX,
    defaultValue: DEFAULT_MAX_REVIEWS_PER_DAY,
  },
]

export default function FlashcardDailyLimits({ onChanged }: FlashcardDailyLimitsProps) {
  // Input text per field ('' = unset → default applies).
  const [values, setValues] = useState<Record<FieldKey, string>>({ newPerDay: '', maxReviewsPerDay: '' })
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)
  // Exam-yield tiers: ultra-high and high are always in the queue;
  // medium (default on) and low (default off) are the student's choice.
  const [includeMediumYield, setIncludeMediumYield] = useState(true)
  const [includeLowYield, setIncludeLowYield] = useState(false)
  const [showYield, setShowYield] = useState(false)
  // Advanced: scheduler ('standard' | 'fsrs') and the FSRS target retention (whole percent).
  const [advancedOpen, setAdvancedOpen] = useState(false)
  const [scheduler, setScheduler] = useState<'standard' | 'fsrs'>('standard')
  const [retention, setRetention] = useState(String(RETENTION_DEFAULT_PCT))
  const confirmedRetention = useRef(String(RETENTION_DEFAULT_PCT))
  // Set by the student's class: shown, not editable.
  const [classLock, setClassLock] = useState<{ mode: 'standard' | 'fsrs'; desiredRetention: number; className: string } | null>(null)
  // The student's own fitted FSRS parameters (null = the defaults).
  const [fsrsParams, setFsrsParams] = useState<{ fittedAt: string; reviews: number } | null>(null)
  const [fitting, setFitting] = useState(false)
  const [fitMessage, setFitMessage] = useState<string | null>(null)
  // Last server-confirmed values, for reverting a failed optimistic save.
  const confirmed = useRef<Record<FieldKey, string>>({ newPerDay: '', maxReviewsPerDay: '' })
  const savedTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  // The student changed an advanced setting before the first load returned:
  // that (older) answer must not overwrite what they just chose.
  const advancedTouched = useRef(false)

  useEffect(() => {
    let cancelled = false
    fetch('/api/flashcards/settings')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled || !data) return
        const loaded: Record<FieldKey, string> = {
          newPerDay: data.newPerDay == null ? '' : String(data.newPerDay),
          maxReviewsPerDay: data.maxReviewsPerDay == null ? '' : String(data.maxReviewsPerDay),
        }
        confirmed.current = loaded
        setValues(loaded)
        setIncludeMediumYield(data.includeMediumYield !== false)
        setIncludeLowYield(!!data.includeLowYield)
        setShowYield(shouldShowYieldToggles(data))
        if (advancedTouched.current) return
        const fsrs = data.scheduler === 'fsrs'
        setScheduler(fsrs ? 'fsrs' : 'standard')
        // A student already on FSRS sees their setting without having to open the section.
        setAdvancedOpen(fsrs)
        const pct = typeof data.desiredRetention === 'number' ? String(Math.round(data.desiredRetention * 100)) : String(RETENTION_DEFAULT_PCT)
        confirmedRetention.current = pct
        setRetention(pct)
        const lock = data.classLock
        if (lock && (lock.mode === 'standard' || lock.mode === 'fsrs')) {
          setClassLock({ mode: lock.mode, desiredRetention: Number(lock.desiredRetention) || DEFAULT_DESIRED_RETENTION, className: String(lock.className ?? 'your class') })
          // A student whose class decided this should see that without hunting for it.
          setAdvancedOpen(true)
        }
        if (data.fsrsParams && typeof data.fsrsParams === 'object') {
          setFsrsParams({ fittedAt: String(data.fsrsParams.fittedAt ?? ''), reviews: Number(data.fsrsParams.reviews) || 0 })
        }
      })
      .catch(() => {})
    return () => {
      cancelled = true
      if (savedTimer.current) clearTimeout(savedTimer.current)
    }
  }, [])

  async function toggleYield(tier: 'includeMediumYield' | 'includeLowYield', next: boolean) {
    // Optimistic, like the limits: the checkbox already shows the new state.
    const set = tier === 'includeMediumYield' ? setIncludeMediumYield : setIncludeLowYield
    set(next)
    setError(null)
    try {
      const res = await fetch('/api/flashcards/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ [tier]: next }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => null)
        throw new Error(data?.error || 'Failed to save')
      }
      setSaved(true)
      if (savedTimer.current) clearTimeout(savedTimer.current)
      savedTimer.current = setTimeout(() => setSaved(false), 2500)
      onChanged?.()
    } catch (e) {
      set(!next)
      setError(e instanceof Error ? e.message : 'Failed to save — please try again.')
    }
  }

  /** PATCH one advanced setting; resolves false (with the error shown) if it did not save. */
  async function saveAdvanced(body: Record<string, unknown>): Promise<boolean> {
    setError(null)
    try {
      const res = await fetch('/api/flashcards/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => null)
        throw new Error(data?.error || 'Failed to save')
      }
      setSaved(true)
      if (savedTimer.current) clearTimeout(savedTimer.current)
      savedTimer.current = setTimeout(() => setSaved(false), 2500)
      onChanged?.()
      return true
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to save — please try again.')
      return false
    }
  }

  async function chooseScheduler(next: 'standard' | 'fsrs') {
    if (next === scheduler) return
    advancedTouched.current = true
    const previous = scheduler
    setScheduler(next)
    if (!(await saveAdvanced({ scheduler: next }))) setScheduler(previous)
  }

  async function commitRetention() {
    if (retention.trim() === confirmedRetention.current) return
    advancedTouched.current = true
    const pct = parseRetentionPercent(retention)
    if (pct === null) {
      setError(`Target retention must be a whole number between ${RETENTION_MIN_PCT} and ${RETENTION_MAX_PCT}.`)
      setRetention(confirmedRetention.current)
      return
    }
    if (await saveAdvanced({ desiredRetention: pct / 100 })) {
      confirmedRetention.current = String(pct)
      setRetention(String(pct))
    } else {
      setRetention(confirmedRetention.current)
    }
  }

  /** Fit FSRS to the student's own review history (a second or two on the server). */
  async function fitToMyReviews() {
    advancedTouched.current = true
    setFitting(true)
    setFitMessage(null)
    setError(null)
    try {
      const res = await fetch('/api/flashcards/settings/optimize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tzOffset: new Date().getTimezoneOffset() }),
      })
      const data = await res.json().catch(() => null)
      if (!res.ok) throw new Error(data?.error || 'The fit did not finish. Please try again.')
      if (data?.status === 'fitted') setFsrsParams({ fittedAt: String(data.fittedAt ?? ''), reviews: Number(data.reviews) || 0 })
      if (data?.status === 'no_gain') setFsrsParams(null)
      setFitMessage(fitResultMessage(data))
      if (data?.status !== 'too_few') onChanged?.()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'The fit did not finish. Please try again.')
    } finally {
      setFitting(false)
    }
  }

  async function useDefaultParameters() {
    setFitting(true)
    setFitMessage(null)
    setError(null)
    try {
      const res = await fetch('/api/flashcards/settings/optimize', { method: 'DELETE' })
      if (!res.ok) throw new Error('Could not switch back. Please try again.')
      setFsrsParams(null)
      setFitMessage('You are back on the default parameters.')
      onChanged?.()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not switch back. Please try again.')
    } finally {
      setFitting(false)
    }
  }

  const locked = classLock !== null

  async function commit(field: FieldKey) {
    const spec = FIELDS.find((f) => f.key === field)!
    const raw = values[field].trim()
    if (raw === confirmed.current[field]) return // unchanged

    let payloadValue: number | null = null
    if (raw !== '') {
      const num = Number(raw)
      if (!Number.isFinite(num) || !Number.isInteger(num) || num < spec.min || num > spec.max) {
        setError(`${spec.label} must be a whole number between ${spec.min} and ${spec.max}.`)
        setValues((v) => ({ ...v, [field]: confirmed.current[field] }))
        return
      }
      payloadValue = num
    }

    // Optimistic: the input already shows the new value; confirm or revert.
    setError(null)
    try {
      const res = await fetch('/api/flashcards/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ [field]: payloadValue }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => null)
        throw new Error(data?.error || 'Failed to save')
      }
      confirmed.current = { ...confirmed.current, [field]: raw }
      setSaved(true)
      if (savedTimer.current) clearTimeout(savedTimer.current)
      savedTimer.current = setTimeout(() => setSaved(false), 2500)
      onChanged?.()
    } catch (e) {
      setValues((v) => ({ ...v, [field]: confirmed.current[field] }))
      setError(e instanceof Error ? e.message : 'Failed to save — please try again.')
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl p-6 mb-8">
      <div className="flex items-center justify-between mb-1">
        <h2 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-accent" aria-hidden />
          Daily limits
        </h2>
        <span aria-live="polite" className="text-xs font-semibold text-green-700 dark:text-green-400">
          {saved ? 'Saved ✓' : ''}
        </span>
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        How many cards you see each day. Leave a field blank to use the defaults ({DEFAULT_NEW_PER_DAY} new
        cards / {DEFAULT_MAX_REVIEWS_PER_DAY} reviews).
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {FIELDS.map((f) => (
          <div key={f.key}>
            <label htmlFor={`daily-limit-${f.key}`} className="block text-sm font-semibold text-gray-900 dark:text-white mb-1">
              {f.label}
            </label>
            <input
              id={`daily-limit-${f.key}`}
              type="number"
              inputMode="numeric"
              min={f.min}
              max={f.max}
              step={1}
              placeholder={String(f.defaultValue)}
              value={values[f.key]}
              onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
              onBlur={() => commit(f.key)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') (e.target as HTMLInputElement).blur()
              }}
              aria-describedby={`daily-limit-${f.key}-help`}
              className="w-full px-3 py-2 rounded-lg border-2 border-gray-200 dark:border-gray-600 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent-light text-gray-900 dark:text-white bg-white dark:bg-gray-700"
            />
            <p id={`daily-limit-${f.key}-help`} className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              {f.help}
            </p>
          </div>
        ))}
      </div>

      {showYield && (
        <>
          <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">
            Cards in some courses (MCAT, AP Chemistry, AP Biology, AP Physics 1, AP Calculus AB and AP Calculus BC)
            are labeled by how often their content shows up on the exam. Ultra-high and high-yield
            cards are always in your queue; choose whether to add the rest. Your review history is
            kept either way.
          </p>
          <label className="mt-2 flex items-start gap-3 text-sm text-gray-900 dark:text-white">
            <input
              id="daily-limit-includeMediumYield"
              type="checkbox"
              checked={includeMediumYield}
              onChange={(e) => toggleYield('includeMediumYield', e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-gray-300 dark:border-gray-600 text-accent focus:ring-accent"
            />
            <span>
              <span className="font-semibold">Include medium-yield cards</span>
              <span className="block text-xs text-gray-500 dark:text-gray-400">Plausible but secondary material. On by default.</span>
            </span>
          </label>
          <label className="mt-2 flex items-start gap-3 text-sm text-gray-900 dark:text-white">
            <input
              id="daily-limit-includeLowYield"
              type="checkbox"
              checked={includeLowYield}
              onChange={(e) => toggleYield('includeLowYield', e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-gray-300 dark:border-gray-600 text-accent focus:ring-accent"
            />
            <span>
              <span className="font-semibold">Include low-yield cards</span>
              <span className="block text-xs text-gray-500 dark:text-gray-400">Detail most students will not need. Off by default.</span>
            </span>
          </label>
        </>
      )}
      <div className="mt-5 border-t border-gray-200 dark:border-gray-700 pt-4">
        <button
          type="button"
          onClick={() => setAdvancedOpen((v) => !v)}
          aria-expanded={advancedOpen}
          aria-controls="flashcard-advanced"
          className="flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover dark:text-accent-muted"
        >
          <ChevronDown className={`h-4 w-4 transition-transform ${advancedOpen ? 'rotate-180' : ''}`} aria-hidden />
          Advanced
        </button>
        {advancedOpen && (
          <div id="flashcard-advanced" className="mt-3">
            <fieldset>
              <legend className="text-sm font-semibold text-gray-900 dark:text-white">Scheduling</legend>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                How the gap before a card&apos;s next review is chosen. You can switch at any time; your cards and
                review history are kept.{' '}
                <Link href={helpHref(HELP_ARTICLES.flashcardScheduling)} className="font-semibold text-accent hover:underline dark:text-accent-muted">
                  How the two schedules work
                </Link>
              </p>
              {classLock && (
                <p id="flashcard-class-lock" className="mt-3 flex items-start gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-800 dark:border-gray-600 dark:bg-gray-700/50 dark:text-gray-100">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                  <span>
                    Your teacher set this for <span className="font-semibold">{classLock.className}</span>:{' '}
                    {classLock.mode === 'fsrs' ? `FSRS with a target of ${Math.round(classLock.desiredRetention * 100)}%` : 'the Standard schedule'}. Your own
                    choice comes back if they turn this off.
                  </span>
                </p>
              )}
              <label className="mt-3 flex items-start gap-3 text-sm text-gray-900 dark:text-white">
                <input
                  type="radio"
                  name="flashcard-scheduler"
                  checked={scheduler === 'standard'}
                  disabled={locked}
                  onChange={() => chooseScheduler('standard')}
                  className="mt-0.5 h-4 w-4 border-gray-300 dark:border-gray-600 text-accent focus:ring-accent"
                />
                <span>
                  <span className="font-semibold">Standard</span>
                  <span className="block text-xs text-gray-500 dark:text-gray-400">
                    The Study Mondo schedule: 1, 2, 3, 5, 8, 13, 21, 34 days, then slower growth. Recommended for most students.
                  </span>
                </span>
              </label>
              <label className="mt-2 flex items-start gap-3 text-sm text-gray-900 dark:text-white">
                <input
                  type="radio"
                  name="flashcard-scheduler"
                  checked={scheduler === 'fsrs'}
                  disabled={locked}
                  onChange={() => chooseScheduler('fsrs')}
                  className="mt-0.5 h-4 w-4 border-gray-300 dark:border-gray-600 text-accent focus:ring-accent"
                />
                <span>
                  <span className="font-semibold">FSRS</span>
                  <span className="block text-xs text-gray-500 dark:text-gray-400">
                    The scheduler Anki offers. It estimates how well you remember each card and shows it again when your
                    chance of recalling it falls to your target.
                  </span>
                </span>
              </label>
            </fieldset>
            {scheduler === 'fsrs' && (
              <div className="mt-4 sm:max-w-xs">
                <label htmlFor="flashcard-desired-retention" className="block text-sm font-semibold text-gray-900 dark:text-white mb-1">
                  Target retention (%)
                </label>
                <input
                  id="flashcard-desired-retention"
                  type="number"
                  inputMode="numeric"
                  min={RETENTION_MIN_PCT}
                  max={RETENTION_MAX_PCT}
                  step={1}
                  value={retention}
                  disabled={locked}
                  onChange={(e) => setRetention(e.target.value)}
                  onBlur={commitRetention}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') (e.target as HTMLInputElement).blur()
                  }}
                  aria-describedby="flashcard-desired-retention-help"
                  className="w-full px-3 py-2 rounded-lg border-2 border-gray-200 dark:border-gray-600 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent-light text-gray-900 dark:text-white bg-white dark:bg-gray-700"
                />
                <p id="flashcard-desired-retention-help" className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  The share of cards you want to still remember when they come up ({RETENTION_MIN_PCT} to {RETENTION_MAX_PCT},
                  default {RETENTION_DEFAULT_PCT}). Higher means more reviews each day; lower means fewer reviews and more forgotten cards.
                </p>
              </div>
            )}
            {scheduler === 'fsrs' && (
              <div id="flashcard-fsrs-fit" className="mt-5">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Fit FSRS to my reviews</h3>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  FSRS starts with parameters that suit the average learner. A fit reads your review history and adjusts them to how
                  you remember, so cards you hold longer come back later and cards you lose come back sooner. It changes your next
                  ratings, not the dates your cards are already due. Run it again every month or so.
                </p>
                <p className="mt-2 text-xs text-gray-700 dark:text-gray-300" id="flashcard-fsrs-fit-status">
                  {fsrsParams
                    ? `Using your own parameters, fitted${fitDateLabel(fsrsParams.fittedAt) ? ` on ${fitDateLabel(fsrsParams.fittedAt)}` : ''} from ${fsrsParams.reviews.toLocaleString('en-US')} reviews.`
                    : 'Using the default parameters.'}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={fitToMyReviews}
                    disabled={fitting}
                    className="rounded-lg bg-accent px-3 py-1.5 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-50"
                  >
                    {fitting ? 'Working…' : fsrsParams ? 'Fit again' : 'Fit to my reviews'}
                  </button>
                  {fsrsParams && (
                    <button
                      type="button"
                      onClick={useDefaultParameters}
                      disabled={fitting}
                      className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-700"
                    >
                      Use the default parameters
                    </button>
                  )}
                </div>
                {fitMessage && (
                  <p role="status" className="mt-2 text-sm text-gray-800 dark:text-gray-100">
                    {fitMessage}
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>
      {error && (
        <p role="alert" className="mt-3 text-sm text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg px-3 py-2">
          {error}
        </p>
      )}
    </div>
  )
}
