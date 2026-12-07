/**
 * Which scheduler a student's flashcards use (owner, 2026-12-04: keep the
 * site's schedule as the default; offer FSRS with a target retention behind
 * an "Advanced" button, as Anki does).
 *
 *   standard  src/lib/spaced-repetition.ts, unchanged.
 *   fsrs      the same short learning steps (Again 1m, Hard 3m, Good 5m …),
 *             so a session feels the same, but every day-scale interval comes
 *             from the FSRS memory model (src/lib/fsrs.ts): the days until
 *             recall is predicted to fall to the student's target retention.
 *
 * Every rating goes through scheduleReview(): the live route, the offline
 * queue, the offline sync and the button previews, so they always agree.
 * Pure and client-safe (no Prisma, no React).
 *
 * Two things can change what a student gets:
 *   their own parameters  FSRS fitted to their review history
 *                         (src/lib/fsrs-optimizer.ts), stored on the User row.
 *   a class lock          a teacher can set the scheduler for a class
 *                         (Classroom.flashcardSchedulerLock); the student's
 *                         own choice is kept and returns when it is lifted.
 *
 * Switching is safe in both directions: FSRS keeps writing the interval
 * columns the standard scheduler reads, and a card with no FSRS memory yet
 * gets one from its current interval the first time it is rated.
 */

import {
  buttonToQuality,
  calculateNextReview,
  dayIntervalDueDate,
  formatIntervalShort,
  type ButtonIntervalPreview,
  type ReviewResult,
} from '@/lib/spaced-repetition'
import {
  DEFAULT_DESIRED_RETENTION,
  intervalFor,
  memoryFromInterval,
  nextMemory,
  normalizeRetention,
  sanitizeWeights,
  type FsrsGrade,
  type FsrsMemory,
  type FsrsWeights,
} from '@/lib/fsrs'

export type SchedulerMode = 'standard' | 'fsrs'
export type SchedulerRating = 'again' | 'hard' | 'good' | 'easy'

export interface SchedulerPrefs {
  mode: SchedulerMode
  /** FSRS target retention, 0.70–0.97. Ignored by the standard scheduler. */
  desiredRetention: number
  /** The student's own fitted FSRS parameters; absent = the defaults. */
  weights?: number[] | null
  /** Set by the student's class: they cannot change mode or target. */
  locked?: boolean
}

/** A class's scheduler lock, as it applies to one student. */
export interface ClassSchedulerLock {
  mode: SchedulerMode
  /** The class's FSRS target (meaningful when mode is 'fsrs'). */
  desiredRetention: number
  className: string
}

/** What is stored in User.flashcardFsrsParams after a fit. */
export interface StoredFsrsParams {
  w: number[]
  /** When they were fitted (ISO). */
  at: string
  /** Reviews the fit was scored on. */
  reviews: number
  lossBefore: number
  lossAfter: number
}

/** A stored parameter record, or null when missing or malformed. */
export function parseStoredFsrsParams(value: unknown): StoredFsrsParams | null {
  const v = value as Partial<StoredFsrsParams> | null | undefined
  if (!v || typeof v !== 'object') return null
  const w = sanitizeWeights(v.w)
  if (!w) return null
  return {
    w,
    at: typeof v.at === 'string' ? v.at : '',
    reviews: typeof v.reviews === 'number' ? v.reviews : 0,
    lossBefore: typeof v.lossBefore === 'number' ? v.lossBefore : 0,
    lossAfter: typeof v.lossAfter === 'number' ? v.lossAfter : 0,
  }
}

/**
 * The lock a student is under, from their active classes. A student in more
 * than one locked class gets the more cautious setting: Standard beats FSRS,
 * and between FSRS classes the higher target (more reviews) wins.
 */
export function resolveClassLock(
  classes: readonly { name: string; flashcardSchedulerLock?: string | null; flashcardLockRetention?: number | null }[],
): ClassSchedulerLock | null {
  let lock: ClassSchedulerLock | null = null
  for (const c of classes) {
    if (c.flashcardSchedulerLock === 'standard') {
      if (lock?.mode !== 'standard') lock = { mode: 'standard', desiredRetention: DEFAULT_DESIRED_RETENTION, className: c.name }
    } else if (c.flashcardSchedulerLock === 'fsrs') {
      const desiredRetention = normalizeRetention(c.flashcardLockRetention)
      if (!lock || (lock.mode === 'fsrs' && desiredRetention > lock.desiredRetention)) lock = { mode: 'fsrs', desiredRetention, className: c.name }
    }
  }
  return lock
}

export const STANDARD_SCHEDULER: SchedulerPrefs = { mode: 'standard', desiredRetention: DEFAULT_DESIRED_RETENTION }

/** The exam-prep cap both schedulers share. */
const MAX_INTERVAL_DAYS = 365
/** Same study-day rollover as dayIntervalDueDate (4am local). */
const DAY_ROLLOVER_HOUR = 4
const DAY_MS = 86_400_000

const GRADE: Record<SchedulerRating, FsrsGrade> = { again: 1, hard: 2, good: 3, easy: 4 }

/**
 * Prefs from a User row (server) — anything unexpected is the standard
 * scheduler. A class lock, when there is one, decides the mode and target.
 */
export function schedulerPrefsFor(
  user: { flashcardScheduler?: string | null; flashcardDesiredRetention?: number | null; flashcardFsrsParams?: unknown } | null | undefined,
  lock?: ClassSchedulerLock | null,
): SchedulerPrefs {
  const prefs: SchedulerPrefs = {
    mode: lock ? lock.mode : user?.flashcardScheduler === 'fsrs' ? 'fsrs' : 'standard',
    desiredRetention: lock?.mode === 'fsrs' ? lock.desiredRetention : normalizeRetention(user?.flashcardDesiredRetention),
  }
  const weights = parseStoredFsrsParams(user?.flashcardFsrsParams)?.w
  if (weights) prefs.weights = weights
  if (lock) prefs.locked = true
  return prefs
}

/** Prefs from an API response (client) — a missing or malformed value is the standard scheduler. */
export function parseSchedulerPrefs(value: unknown): SchedulerPrefs {
  const v = value as { mode?: unknown; desiredRetention?: unknown; weights?: unknown; locked?: unknown } | null | undefined
  if (!v || typeof v !== 'object') return STANDARD_SCHEDULER
  const prefs: SchedulerPrefs = { mode: v.mode === 'fsrs' ? 'fsrs' : 'standard', desiredRetention: normalizeRetention(v.desiredRetention) }
  const weights = sanitizeWeights(v.weights)
  if (weights) prefs.weights = weights
  if (v.locked === true) prefs.locked = true
  return prefs
}

/** The scheduling columns of a card (FlashcardProgress, UserFlashcard, or a cached copy). */
export interface SchedulableCard {
  easeFactor: number
  interval: number
  repetitions: number
  isMinuteInterval?: boolean | null
  fsrsStability?: number | null
  fsrsDifficulty?: number | null
  lastReviewed?: Date | string | null
}

export interface ScheduledReview extends ReviewResult {
  /** FSRS memory to store with the card; null under the standard scheduler. */
  fsrsStability: number | null
  fsrsDifficulty: number | null
}

export interface ScheduleOptions {
  prefs?: SchedulerPrefs | null
  /** Student's timezone offset (JS getTimezoneOffset, minutes). */
  tzOffsetMinutes?: number
  /** When the rating happened (offline ratings pass their own time). */
  now?: Date
}

/** In the day phase: a graduated card waiting a whole number of days. */
function inDayPhase(card: SchedulableCard): boolean {
  return !card.isMinuteInterval && card.repetitions > 0 && card.interval >= 1
}

/** The card's FSRS memory: stored, or (a card the standard scheduler graduated) built from its interval. */
function memoryOf(card: SchedulableCard, weights?: FsrsWeights | null): FsrsMemory | null {
  const s = card.fsrsStability
  const d = card.fsrsDifficulty
  if (typeof s === 'number' && typeof d === 'number' && s > 0 && d >= 1) return { stability: s, difficulty: d }
  return inDayPhase(card) ? memoryFromInterval(card.interval, card.easeFactor, weights) : null
}

function studyDay(at: number, tzOffsetMinutes: number): number {
  return Math.floor((at - tzOffsetMinutes * 60_000 - DAY_ROLLOVER_HOUR * 3_600_000) / DAY_MS)
}

/** Whole study days since the card was last rated (0 = the same study day). */
function elapsedStudyDays(card: SchedulableCard, now: Date, tzOffsetMinutes?: number): number {
  const last = card.lastReviewed ? new Date(card.lastReviewed).getTime() : NaN
  // No record of the last rating: assume it was reviewed on schedule.
  if (!Number.isFinite(last)) return inDayPhase(card) ? Math.round(card.interval) : 0
  const tzKnown = tzOffsetMinutes !== undefined && Number.isFinite(tzOffsetMinutes)
  const days = tzKnown
    ? studyDay(now.getTime(), tzOffsetMinutes!) - studyDay(last, tzOffsetMinutes!)
    : Math.floor((now.getTime() - last) / DAY_MS)
  return Math.max(0, days)
}

/** The schedule a rating sets for a card, under the student's scheduler. */
export function scheduleReview(rating: SchedulerRating, card: SchedulableCard, opts: ScheduleOptions = {}): ScheduledReview {
  const now = opts.now ?? new Date()
  const wasMinute = card.isMinuteInterval ?? false
  // The standard result also gives FSRS its learning steps and its counters.
  const base = calculateNextReview(
    buttonToQuality(rating),
    card.easeFactor,
    card.interval,
    card.repetitions,
    wasMinute,
    opts.tzOffsetMinutes,
    now,
  )
  if (opts.prefs?.mode !== 'fsrs') return { ...base, fsrsStability: null, fsrsDifficulty: null }

  const retention = normalizeRetention(opts.prefs.desiredRetention)
  // The student's own fitted parameters, when they have them.
  const weights = opts.prefs.weights ?? null
  const before = memoryOf(card, weights)
  const elapsed = elapsedStudyDays(card, now, opts.tzOffsetMinutes)
  const after = nextMemory(before, elapsed, GRADE[rating], weights)
  const memory = { fsrsStability: after.stability, fsrsDifficulty: after.difficulty }

  // Learning and relearning steps stay in minutes, exactly as in the standard scheduler.
  if (base.isMinuteInterval) return { ...base, ...memory }

  let interval: number
  if (inDayPhase(card)) {
    // A review: Hard < Good < Easy, as in Anki.
    const days = (g: FsrsGrade) => intervalFor(nextMemory(before, elapsed, g, weights).stability, retention, weights)
    const hard = days(2)
    const good = Math.max(days(3), hard + 1)
    const easy = Math.max(days(4), good + 1)
    interval = rating === 'hard' ? hard : rating === 'easy' ? easy : good
  } else {
    // Graduating from a learning step.
    interval = intervalFor(after.stability, retention, weights)
  }
  interval = Math.min(Math.max(1, interval), MAX_INTERVAL_DAYS)
  return {
    ...base,
    interval,
    isMinuteInterval: false,
    nextReview: dayIntervalDueDate(interval, opts.tzOffsetMinutes, now),
    ...memory,
  }
}

/** Rating-button labels: what each rating would schedule for this card right now. */
export function previewSchedule(card: SchedulableCard | null | undefined, opts: ScheduleOptions = {}): ButtonIntervalPreview {
  const state: SchedulableCard = card ?? { easeFactor: 2.5, interval: 0, repetitions: 0, isMinuteInterval: false }
  const label = (rating: SchedulerRating) => {
    const r = scheduleReview(rating, state, opts)
    return formatIntervalShort(r.interval, r.isMinuteInterval)
  }
  return { again: label('again'), hard: label('hard'), good: label('good'), easy: label('easy') }
}

/** Target retention as the whole percent the settings show (0.9 → 90). */
export function retentionPercent(retention: number): number {
  return Math.round(normalizeRetention(retention) * 100)
}
