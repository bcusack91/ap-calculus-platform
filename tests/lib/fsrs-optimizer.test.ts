/**
 * Fitting the FSRS parameters to a student's history (src/lib/fsrs-optimizer.ts).
 * A simulated student whose memory follows KNOWN parameters is the check: the
 * fit must predict that student better than the defaults do, and move the
 * schedule the right way.
 */
import { describe, it, expect } from 'vitest'
import { clipFSRS6Parameters } from 'ts-fsrs/models/fsrs-6'
import { FSRS_WEIGHTS, FSRS_WEIGHT_BOUNDS, createFsrs, intervalFor, nextMemory, sanitizeWeights, type FsrsGrade, type FsrsMemory } from '@/lib/fsrs'
import { FSRS_OPTIMIZE_MIN_REVIEWS, buildTrainingSet, logLoss, optimizeFsrs, type ReviewEvent } from '@/lib/fsrs-optimizer'

const DAY = 86_400_000
const START = Date.parse('2026-06-01T15:00:00Z')

function rng(seed: number) {
  let s = seed
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

/** A student reviewing `cards` cards for `days` days on a 90% FSRS schedule; their true memory follows `truth`. */
function simulate(truth: readonly number[], cards: number, days: number, seed = 11): ReviewEvent[] {
  const rand = rng(seed)
  const real = createFsrs(truth, true)
  const events: ReviewEvent[] = []
  for (let c = 0; c < cards; c++) {
    let memory: FsrsMemory | null = null
    let believed: FsrsMemory | null = null
    let day = Math.floor(rand() * 20)
    let last = day
    while (day < days) {
      const elapsed = day - last
      let grade: FsrsGrade
      if (!memory) {
        grade = rand() < 0.2 ? 1 : rand() < 0.7 ? 3 : 4
      } else {
        const p = real.retrievability(elapsed, memory.stability)
        grade = rand() > p ? 1 : rand() < 0.15 ? 2 : rand() < 0.85 ? 3 : 4
      }
      events.push({ card: `c${c}`, grade, at: START + day * DAY, wasNew: !memory, intervalBefore: memory ? Math.max(1, elapsed) : 0 })
      memory = real.nextMemory(memory, elapsed, grade)
      // The schedule the student is on uses the DEFAULT parameters.
      believed = nextMemory(believed, elapsed, grade)
      last = day
      day += intervalFor(believed.stability, 0.9)
    }
  }
  return events
}

describe('parameter bounds', () => {
  it('match the reference implementation', () => {
    const n = FSRS_WEIGHTS.length
    expect(FSRS_WEIGHT_BOUNDS.map((b) => b[0])).toEqual(clipFSRS6Parameters(new Array(n).fill(-1e9)))
    expect(FSRS_WEIGHT_BOUNDS.map((b) => b[1])).toEqual(clipFSRS6Parameters(new Array(n).fill(1e9)))
  })

  it('sanitizeWeights accepts a real set and refuses anything else', () => {
    expect(sanitizeWeights([...FSRS_WEIGHTS])).toEqual([...FSRS_WEIGHTS])
    expect(sanitizeWeights(null)).toBeNull()
    expect(sanitizeWeights([1, 2, 3])).toBeNull()
    expect(sanitizeWeights(FSRS_WEIGHTS.map((w, i) => (i === 5 ? NaN : w)))).toBeNull()
    expect(sanitizeWeights(FSRS_WEIGHTS.map((w, i) => (i === 5 ? '1' : w)))).toBeNull()
    // Out-of-range values are clipped, and the first-rating stabilities stay in order.
    const clipped = sanitizeWeights(FSRS_WEIGHTS.map((w, i) => (i === 0 ? 500 : i === 20 ? 5 : w)))!
    expect(clipped[0]).toBe(100)
    expect(clipped.slice(0, 4)).toEqual([100, 100, 100, 100])
    expect(clipped[20]).toBe(0.8)
  })
})

describe('buildTrainingSet', () => {
  it('scores only reviews a day or more after the last one, per card', () => {
    const e = (card: string, day: number, grade: FsrsGrade, extra: Partial<ReviewEvent> = {}): ReviewEvent => ({ card, grade, at: START + day * DAY, ...extra })
    const set = buildTrainingSet([
      e('a', 3, 1), // out of order on purpose
      e('a', 0, 3, { wasNew: true }),
      e('a', 0.001, 3), // same day: a learning step
      e('b', 0, 3, { wasNew: true }),
    ])
    expect(set.scored).toBe(1)
    const a = set.cards.find((c) => c.steps.length === 3)!
    expect(a.seed).toBeNull()
    expect(a.steps.map((s) => [s.elapsed, s.scored])).toEqual([[0, false], [0, false], [3, true]])
  })

  it('a card first logged mid-life starts from its interval and that review is not scored', () => {
    const set = buildTrainingSet([
      { card: 'a', grade: 3, at: START, wasNew: false, intervalBefore: 8 },
      { card: 'a', grade: 3, at: START + 13 * DAY, intervalBefore: 13 },
    ])
    expect(set.cards[0].seed?.stability).toBe(8)
    expect(set.cards[0].steps.map((s) => [s.elapsed, s.scored])).toEqual([[8, false], [13, true]])
    expect(set.scored).toBe(1)
  })

  it('counts days by the 4am study day in the student’s timezone', () => {
    // 11pm and 1am the next calendar day, US Eastern (offset 300): the same study day.
    const set = buildTrainingSet(
      [
        { card: 'a', grade: 3, at: Date.parse('2026-06-02T04:00:00Z'), wasNew: true },
        { card: 'a', grade: 3, at: Date.parse('2026-06-02T06:00:00Z') },
      ],
      300,
    )
    expect(set.scored).toBe(0)
  })
})

describe('optimizeFsrs', () => {
  it('refuses a short history', () => {
    const set = buildTrainingSet(simulate(FSRS_WEIGHTS, 20, 60))
    expect(set.scored).toBeLessThan(FSRS_OPTIMIZE_MIN_REVIEWS)
    expect(optimizeFsrs(set)).toEqual({ status: 'too_few', reviews: set.scored, needed: FSRS_OPTIMIZE_MIN_REVIEWS })
  })

  it('a student who remembers far longer than the defaults predict gets longer intervals', () => {
    // Truth: cards start three times as stable and stability grows faster.
    const truth = FSRS_WEIGHTS.map((w, i) => (i < 4 ? w * 3 : i === 8 ? w + 0.5 : w))
    const set = buildTrainingSet(simulate(truth, 400, 240))
    expect(set.scored).toBeGreaterThan(1500)
    const result = optimizeFsrs(set)
    expect(result.status).toBe('fitted')
    if (result.status !== 'fitted') return
    expect(result.lossAfter).toBeLessThan(result.lossBefore)
    // Most of the way from the defaults to the best any parameters could do.
    const ideal = logLoss(set, truth)
    expect(result.lossAfter - ideal).toBeLessThan((result.lossBefore - ideal) * 0.25)
    expect(sanitizeWeights(result.weights)).toEqual(result.weights)
    // Good, Good, Good on a new card: the fitted schedule waits longer.
    const third = (w?: number[]) => {
      let m: FsrsMemory | null = null
      let gap = 0
      for (let i = 0; i < 3; i++) {
        m = nextMemory(m, gap, 3, w)
        gap = intervalFor(m.stability, 0.9, w)
      }
      return gap
    }
    expect(third(result.weights)).toBeGreaterThan(third())
  }, 60_000)

  it('a student who forgets faster than the defaults predict gets shorter intervals', () => {
    const truth = FSRS_WEIGHTS.map((w, i) => (i < 4 ? w * 0.4 : i === 8 ? w - 0.5 : w))
    const set = buildTrainingSet(simulate(truth, 300, 200, 5))
    const result = optimizeFsrs(set)
    expect(result.status).toBe('fitted')
    if (result.status !== 'fitted') return
    const first = (w?: number[]) => intervalFor(nextMemory(null, 0, 3, w).stability, 0.9, w)
    expect(first(result.weights)).toBeLessThanOrEqual(first())
    expect(result.lossAfter).toBeLessThan(result.lossBefore)
  }, 60_000)

  it('a student the defaults already describe stays close to them', () => {
    const set = buildTrainingSet(simulate(FSRS_WEIGHTS, 300, 240, 3))
    const result = optimizeFsrs(set)
    // Either nothing better was found, or the gain is small.
    if (result.status === 'fitted') expect(result.lossBefore - result.lossAfter).toBeLessThan(0.02)
    else expect(result.status).toBe('no_gain')
  }, 60_000)
})

describe('optimizeFsrsAsync', () => {
  it('gives the same answer as the blocking fit and lets other work run meanwhile', async () => {
    const truth = FSRS_WEIGHTS.map((w, i) => (i < 4 ? w * 0.4 : w))
    const set = buildTrainingSet(simulate(truth, 150, 200, 5))
    const { optimizeFsrsAsync } = await import('@/lib/fsrs-optimizer')
    let ticks = 0
    const timer = setInterval(() => ticks++, 1)
    const viaAsync = await optimizeFsrsAsync(set, { maxIterations: 30 })
    clearInterval(timer)
    expect(viaAsync).toEqual(optimizeFsrs(set, { maxIterations: 30 }))
    // The timer fired during the fit: the event loop was not held for the whole run.
    expect(ticks).toBeGreaterThan(5)
  }, 60_000)
})
