/**
 * The scheduler choice (owner, 2026-12-04): the standard schedule stays the
 * default and is untouched; FSRS with a target retention is opt-in. Both go
 * through scheduleReview, which the live route, the offline queue and the
 * button previews share.
 */
import { describe, it, expect } from 'vitest'
import { buttonToQuality, calculateNextReview, previewIntervals } from '@/lib/spaced-repetition'
import {
  STANDARD_SCHEDULER,
  parseSchedulerPrefs,
  parseStoredFsrsParams,
  resolveClassLock,
  previewSchedule,
  scheduleReview,
  schedulerPrefsFor,
  type SchedulableCard,
  type SchedulerPrefs,
  type SchedulerRating,
} from '@/lib/flashcard-scheduler'
import { applyLocalRating, type OfflineCard } from '@/lib/flashcard-offline-queue'

const RATINGS: SchedulerRating[] = ['again', 'hard', 'good', 'easy']
const NEW: SchedulableCard = { easeFactor: 2.5, interval: 0, repetitions: 0, isMinuteInterval: false }
const fsrs = (desiredRetention = 0.9): SchedulerPrefs => ({ mode: 'fsrs', desiredRetention })
const TZ = 300 // US Eastern (standard time)
const at = (iso: string) => new Date(iso)

/** Rate a card and return its next state, as the server stores it. */
function rate(card: SchedulableCard, rating: SchedulerRating, now: Date, prefs: SchedulerPrefs): SchedulableCard & { nextReview: Date } {
  const r = scheduleReview(rating, card, { prefs, tzOffsetMinutes: TZ, now })
  return {
    easeFactor: r.easeFactor,
    interval: r.interval,
    repetitions: r.repetitions,
    isMinuteInterval: r.isMinuteInterval,
    fsrsStability: r.fsrsStability,
    fsrsDifficulty: r.fsrsDifficulty,
    lastReviewed: now,
    nextReview: r.nextReview,
  }
}

describe('standard scheduler (the default)', () => {
  const cards: SchedulableCard[] = [
    NEW,
    { easeFactor: 2.5, interval: 5, repetitions: 1, isMinuteInterval: true },
    { easeFactor: 2.3, interval: 8, repetitions: 6, isMinuteInterval: false },
    { easeFactor: 2.6, interval: 67, repetitions: 12, isMinuteInterval: false },
  ]

  it('is exactly calculateNextReview, whether prefs are missing or standard', () => {
    const now = at('2026-12-04T15:00:00Z')
    for (const card of cards) {
      for (const rating of RATINGS) {
        const want = calculateNextReview(buttonToQuality(rating), card.easeFactor, card.interval, card.repetitions, card.isMinuteInterval ?? false, TZ, now)
        for (const prefs of [undefined, null, STANDARD_SCHEDULER]) {
          const got = scheduleReview(rating, card, { prefs, tzOffsetMinutes: TZ, now })
          expect(got).toEqual({ ...want, fsrsStability: null, fsrsDifficulty: null })
        }
      }
    }
  })

  it('ignores (and clears) FSRS memory left on a card', () => {
    const card = { ...cards[2], fsrsStability: 300, fsrsDifficulty: 3, lastReviewed: at('2026-11-20T15:00:00Z') }
    const r = scheduleReview('good', card, { prefs: STANDARD_SCHEDULER, tzOffsetMinutes: TZ, now: at('2026-12-04T15:00:00Z') })
    expect(r.interval).toBe(13)
    expect(r.fsrsStability).toBeNull()
    expect(r.fsrsDifficulty).toBeNull()
  })

  it('previews match the old previewIntervals', () => {
    for (const card of cards) {
      expect(previewSchedule(card)).toEqual(previewIntervals(card.easeFactor, card.interval, card.repetitions, card.isMinuteInterval ?? false))
    }
    expect(previewSchedule(null)).toEqual(previewIntervals())
  })
})

describe('reading the setting', () => {
  it('anything but an explicit "fsrs" is the standard scheduler', () => {
    expect(schedulerPrefsFor(null)).toEqual(STANDARD_SCHEDULER)
    expect(schedulerPrefsFor({ flashcardScheduler: 'standard', flashcardDesiredRetention: 0.8 }).mode).toBe('standard')
    expect(schedulerPrefsFor({ flashcardScheduler: 'sm2' }).mode).toBe('standard')
    expect(schedulerPrefsFor({ flashcardScheduler: 'fsrs', flashcardDesiredRetention: null })).toEqual({ mode: 'fsrs', desiredRetention: 0.9 })
    expect(schedulerPrefsFor({ flashcardScheduler: 'fsrs', flashcardDesiredRetention: 0.85 })).toEqual({ mode: 'fsrs', desiredRetention: 0.85 })
    expect(parseSchedulerPrefs(undefined)).toEqual(STANDARD_SCHEDULER)
    expect(parseSchedulerPrefs('fsrs')).toEqual(STANDARD_SCHEDULER)
    expect(parseSchedulerPrefs({ mode: 'fsrs', desiredRetention: 2 })).toEqual({ mode: 'fsrs', desiredRetention: 0.97 })
  })
})

describe('FSRS scheduler', () => {
  it('keeps the same learning steps as the standard scheduler', () => {
    expect(previewSchedule(NEW, { prefs: fsrs() })).toMatchObject({ again: '1m', hard: '3m', good: '5m' })
    const step = rate(NEW, 'good', at('2026-12-04T15:00:00Z'), fsrs())
    expect(step.isMinuteInterval).toBe(true)
    expect(step.interval).toBe(5)
    expect(step.fsrsStability).toBeGreaterThan(0)
    // Again on a graduated card is a 1-minute relearning step, and stability drops.
    const mature: SchedulableCard = { easeFactor: 2.5, interval: 30, repetitions: 8, fsrsStability: 30, fsrsDifficulty: 5, lastReviewed: at('2026-11-04T15:00:00Z') }
    const lapse = rate(mature, 'again', at('2026-12-04T15:00:00Z'), fsrs())
    expect(lapse.isMinuteInterval).toBe(true)
    expect(lapse.interval).toBe(1)
    expect(lapse.fsrsStability!).toBeLessThan(30)
    expect(lapse.fsrsDifficulty!).toBeGreaterThan(5)
  })

  it('graduates from a learning step to days, due at the 4am rollover', () => {
    const t0 = at('2026-12-04T15:00:00Z')
    const step = rate(NEW, 'good', t0, fsrs())
    const grad = rate(step, 'good', new Date(t0.getTime() + 5 * 60_000), fsrs())
    expect(grad.isMinuteInterval).toBe(false)
    expect(grad.interval).toBeGreaterThanOrEqual(1)
    // 4am Eastern = 09:00 UTC, `interval` study days on.
    expect(grad.nextReview.toISOString()).toBe(new Date(Date.UTC(2026, 11, 4 + grad.interval, 9)).toISOString())
  })

  it('a review orders Hard < Good < Easy and grows the interval on Good', () => {
    const card: SchedulableCard = { easeFactor: 2.5, interval: 10, repetitions: 5, fsrsStability: 10, fsrsDifficulty: 5, lastReviewed: at('2026-11-24T15:00:00Z') }
    const now = at('2026-12-04T15:00:00Z')
    const [hard, good, easy] = (['hard', 'good', 'easy'] as const).map((r) => rate(card, r, now, fsrs()).interval)
    expect(hard).toBeLessThan(good)
    expect(good).toBeLessThan(easy)
    expect(good).toBeGreaterThan(10)
  })

  it('a higher target retention gives shorter intervals', () => {
    const card: SchedulableCard = { easeFactor: 2.5, interval: 20, repetitions: 6, fsrsStability: 20, fsrsDifficulty: 5, lastReviewed: at('2026-11-14T15:00:00Z') }
    const now = at('2026-12-04T15:00:00Z')
    const good = [0.8, 0.9, 0.95].map((r) => rate(card, 'good', now, fsrs(r)).interval)
    expect(good[0]).toBeGreaterThan(good[1])
    expect(good[1]).toBeGreaterThan(good[2])
  })

  it('never schedules past a year', () => {
    const card: SchedulableCard = { easeFactor: 2.9, interval: 300, repetitions: 14, fsrsStability: 900, fsrsDifficulty: 1.5, lastReviewed: at('2026-02-04T15:00:00Z') }
    for (const rating of ['hard', 'good', 'easy'] as const) {
      expect(rate(card, rating, at('2026-12-04T15:00:00Z'), fsrs(0.7)).interval).toBeLessThanOrEqual(365)
    }
  })

  it('all-Good from new climbs steadily and never goes backwards', () => {
    let card: SchedulableCard & { nextReview?: Date } = NEW
    let now = at('2026-12-04T15:00:00Z')
    const days: number[] = []
    for (let i = 0; i < 10; i++) {
      const next = rate(card, 'good', now, fsrs())
      if (!next.isMinuteInterval) days.push(next.interval)
      card = next
      // Review each card the afternoon it comes due.
      now = next.isMinuteInterval ? next.nextReview : new Date(next.nextReview.getTime() + 6 * 3_600_000)
    }
    expect(days.length).toBeGreaterThanOrEqual(8)
    // Strictly longer each time, until the one-year cap.
    for (let i = 1; i < days.length; i++) {
      if (days[i - 1] < 365) expect(days[i]).toBeGreaterThan(days[i - 1])
      else expect(days[i]).toBe(365)
    }
    expect(days[days.length - 1]).toBeGreaterThan(30)
  })
})

describe('switching schedulers', () => {
  const now = at('2026-12-04T15:00:00Z')
  // A card the standard scheduler took to 13 days, reviewed on time.
  const standardCard: SchedulableCard = { easeFactor: 2.5, interval: 13, repetitions: 7, isMinuteInterval: false, lastReviewed: at('2026-11-21T15:00:00Z') }

  it('standard → FSRS: a card with no memory gets one from its interval and moves forward', () => {
    const r = rate(standardCard, 'good', now, fsrs())
    expect(r.fsrsStability).toBeGreaterThan(13)
    expect(r.interval).toBeGreaterThan(13)
    expect(r.repetitions).toBe(8)
  })

  it('FSRS → standard: the card carries on up the standard ladder from its FSRS interval', () => {
    const onFsrs = rate(standardCard, 'good', now, fsrs())
    const later = new Date(onFsrs.nextReview.getTime() + 6 * 3_600_000)
    const back = rate(onFsrs, 'good', later, STANDARD_SCHEDULER)
    const want = calculateNextReview(4, onFsrs.easeFactor, onFsrs.interval, onFsrs.repetitions, false, TZ, later)
    expect(back.interval).toBe(want.interval)
    expect(back.fsrsStability).toBeNull()
  })

  it('a card pulled back by a missed card check (ladder reset, memory cleared) restarts under FSRS', () => {
    const pulledBack: SchedulableCard = { easeFactor: 2.5, interval: 1, repetitions: 0, isMinuteInterval: false, fsrsStability: null, fsrsDifficulty: null, lastReviewed: at('2026-12-03T15:00:00Z') }
    const r = rate(pulledBack, 'good', now, fsrs())
    expect(r.isMinuteInterval).toBe(true)
    expect(r.interval).toBe(5)
  })
})

describe('offline review uses the same scheduler', () => {
  const card: OfflineCard = {
    id: 'p1',
    easeFactor: 2.5,
    interval: 10,
    repetitions: 5,
    isMinuteInterval: false,
    nextReview: '2026-12-04T09:00:00.000Z',
    reviewCount: 5,
    fsrsStability: 10,
    fsrsDifficulty: 5,
    lastReviewed: '2026-11-24T15:00:00.000Z',
    flashcard: { id: 'c1', front: 'f', back: 'b', topic: { title: 'T', slug: 't' } },
  }
  const now = at('2026-12-04T15:00:00Z')

  it('a local FSRS rating equals what the server will compute, and keeps the memory for the next preview', () => {
    const local = applyLocalRating(card, 'good', now.getTime(), TZ, fsrs(0.85))
    const server = scheduleReview('good', card, { prefs: fsrs(0.85), tzOffsetMinutes: TZ, now })
    expect(local.interval).toBe(server.interval)
    expect(local.card.nextReview).toBe(server.nextReview.toISOString())
    expect(local.card.fsrsStability).toBe(server.fsrsStability)
    expect(local.card.fsrsDifficulty).toBe(server.fsrsDifficulty)
    expect(local.card.lastReviewed).toBe(now.toISOString())
  })

  it('without prefs (an older cached pack) it schedules the standard way', () => {
    const local = applyLocalRating(card, 'good', now.getTime(), TZ)
    expect(local.interval).toBe(13)
    expect(local.card.fsrsStability).toBeNull()
  })
})

describe('a student’s own FSRS parameters and a class lock', () => {
  // A learner who holds cards far longer than average: larger first stabilities, faster growth.
  const OWN = [1.2, 4.0, 9.5, 30, 6.4133, 0.8334, 3.0194, 0.001, 2.4, 0.1666, 0.796, 1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542]
  const now = at('2026-12-04T15:00:00Z')
  const due: SchedulableCard = { easeFactor: 2.5, interval: 10, repetitions: 5, isMinuteInterval: false, fsrsStability: 10, fsrsDifficulty: 5, lastReviewed: at('2026-11-24T15:00:00Z') }

  it('own parameters change the FSRS schedule; the standard schedule ignores them', () => {
    const plain = scheduleReview('good', due, { prefs: fsrs(), tzOffsetMinutes: TZ, now })
    const fitted = scheduleReview('good', due, { prefs: { ...fsrs(), weights: OWN }, tzOffsetMinutes: TZ, now })
    expect(fitted.interval).toBeGreaterThan(plain.interval)
    expect(fitted.fsrsStability).toBeGreaterThan(plain.fsrsStability!)
    // Graduating a new card uses the fitted first stability.
    const graduate = (prefs: SchedulerPrefs) => {
      const learning = rate(NEW, 'good', now, prefs)
      expect(learning.isMinuteInterval).toBe(true)
      return rate(learning, 'good', new Date(now.getTime() + 5 * 60_000), prefs)
    }
    const a = graduate(fsrs())
    const b = graduate({ ...fsrs(), weights: OWN })
    expect(a.isMinuteInterval).toBe(false)
    expect(b.interval).toBeGreaterThan(a.interval)
    // Standard: identical with or without stored parameters.
    expect(scheduleReview('good', due, { prefs: { ...STANDARD_SCHEDULER, weights: OWN }, tzOffsetMinutes: TZ, now })).toEqual(
      scheduleReview('good', due, { prefs: STANDARD_SCHEDULER, tzOffsetMinutes: TZ, now }),
    )
  })

  it('the offline queue and the button previews use the same parameters as the server', () => {
    const prefs = parseSchedulerPrefs(JSON.parse(JSON.stringify({ ...fsrs(0.9), weights: OWN })))
    expect(prefs.weights).toEqual(OWN)
    const server = scheduleReview('good', due, { prefs, tzOffsetMinutes: TZ, now })
    const preview = previewSchedule(due, { prefs, tzOffsetMinutes: TZ, now })
    expect(preview.good).not.toBe(previewSchedule(due, { prefs: fsrs(0.9), tzOffsetMinutes: TZ, now }).good)
    const card: OfflineCard = { easeFactor: 2.5, interval: 10, repetitions: 5, isMinuteInterval: false, fsrsStability: 10, fsrsDifficulty: 5, id: 'p1', nextReview: '2026-12-04T09:00:00.000Z', reviewCount: 5, lastReviewed: '2026-11-24T15:00:00.000Z', flashcard: { id: 'c1', front: 'f', back: 'b', topic: { title: 'T', slug: 't' } } }
    expect(applyLocalRating(card, 'good', now.getTime(), TZ, prefs).interval).toBe(server.interval)
  })

  it('malformed parameters from storage or the network fall back to the defaults', () => {
    expect(parseSchedulerPrefs({ mode: 'fsrs', desiredRetention: 0.9, weights: [1, 2] }).weights).toBeUndefined()
    expect(schedulerPrefsFor({ flashcardScheduler: 'fsrs', flashcardFsrsParams: { w: 'nope' } }).weights).toBeUndefined()
    expect(parseStoredFsrsParams(null)).toBeNull()
    expect(schedulerPrefsFor({ flashcardScheduler: 'fsrs', flashcardFsrsParams: { w: OWN, at: '2026-12-05T00:00:00.000Z', reviews: 600 } }).weights).toEqual(OWN)
  })

  it('a class lock decides the mode and target; the student’s parameters still apply under an FSRS lock', () => {
    const student = { flashcardScheduler: 'fsrs', flashcardDesiredRetention: 0.8, flashcardFsrsParams: { w: OWN } }
    expect(schedulerPrefsFor(student, { mode: 'standard', desiredRetention: 0.9, className: 'P3' })).toEqual({ mode: 'standard', desiredRetention: 0.8, weights: OWN, locked: true })
    expect(schedulerPrefsFor({ flashcardScheduler: 'standard' }, { mode: 'fsrs', desiredRetention: 0.95, className: 'P3' })).toEqual({ mode: 'fsrs', desiredRetention: 0.95, locked: true })
    expect(schedulerPrefsFor(student, { mode: 'fsrs', desiredRetention: 0.95, className: 'P3' })).toMatchObject({ mode: 'fsrs', desiredRetention: 0.95, weights: OWN })
    expect(schedulerPrefsFor(student).locked).toBeUndefined()
  })

  it('resolveClassLock: none, one, and the more cautious of several', () => {
    expect(resolveClassLock([])).toBeNull()
    expect(resolveClassLock([{ name: 'A', flashcardSchedulerLock: null }, { name: 'B', flashcardSchedulerLock: 'other' }])).toBeNull()
    expect(resolveClassLock([{ name: 'A', flashcardSchedulerLock: 'fsrs', flashcardLockRetention: null }])).toEqual({ mode: 'fsrs', desiredRetention: 0.9, className: 'A' })
    expect(
      resolveClassLock([
        { name: 'A', flashcardSchedulerLock: 'fsrs', flashcardLockRetention: 0.95 },
        { name: 'B', flashcardSchedulerLock: 'standard' },
        { name: 'C', flashcardSchedulerLock: 'fsrs', flashcardLockRetention: 0.85 },
      ]),
    ).toMatchObject({ mode: 'standard', className: 'B' })
    expect(
      resolveClassLock([
        { name: 'A', flashcardSchedulerLock: 'fsrs', flashcardLockRetention: 0.85 },
        { name: 'C', flashcardSchedulerLock: 'fsrs', flashcardLockRetention: 0.95 },
      ]),
    ).toEqual({ mode: 'fsrs', desiredRetention: 0.95, className: 'C' })
  })
})
