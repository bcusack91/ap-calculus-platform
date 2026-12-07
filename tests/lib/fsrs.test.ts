/**
 * src/lib/fsrs.ts against the reference implementation (ts-fsrs, FSRS-6
 * default parameters). The site ships its own small copy of the maths so the
 * browser bundle stays light; this test is what keeps that copy honest.
 */
import { describe, it, expect } from 'vitest'
import { FSRS6Algorithm, FSRS6_DEFAULT_WEIGHTS, FSRS6_MODEL_BOUNDS } from 'ts-fsrs/models/fsrs-6'
import {
  FSRS_WEIGHTS,
  intervalFor,
  memoryFromInterval,
  nextMemory,
  normalizeRetention,
  retrievability,
  type FsrsGrade,
  type FsrsMemory,
} from '@/lib/fsrs'

const ref = new FSRS6Algorithm([...FSRS6_DEFAULT_WEIGHTS], true, FSRS6_MODEL_BOUNDS)
const GRADES: FsrsGrade[] = [1, 2, 3, 4]

describe('FSRS maths matches the reference implementation', () => {
  it('uses the reference default parameters', () => {
    expect([...FSRS_WEIGHTS]).toEqual([...FSRS6_DEFAULT_WEIGHTS])
  })

  it('first rating', () => {
    for (const g of GRADES) expect(nextMemory(null, 0, g)).toEqual(ref.next_state(null, 0, g))
  })

  it('every rating, over a grid of memories and gaps (same day included)', () => {
    let checked = 0
    for (const stability of [0.2, 1.3, 2.3, 8.3, 20, 75, 300]) {
      for (const difficulty of [1, 2.1, 5.1, 7.4, 10]) {
        for (const elapsed of [0, 1, 2, 7, 30, 120, 400]) {
          for (const g of GRADES) {
            const got = nextMemory({ stability, difficulty }, elapsed, g)
            const want = ref.next_state({ stability, difficulty }, elapsed, g)
            expect(got.stability).toBeCloseTo(want.stability, 6)
            expect(got.difficulty).toBeCloseTo(want.difficulty, 6)
            checked++
          }
        }
      }
    }
    expect(checked).toBe(980)
  })

  it('a student’s own parameters: every function follows the reference with the same set', () => {
    const own = [0.6, 2.1, 5.4, 19.7, 5.9, 1.1, 2.4, 0.02, 1.5, 0.22, 1.0, 1.9, 0.09, 0.31, 2.1, 0.4, 2.6, 0.7, 0.2, 0.1, 0.25]
    const theirs = new FSRS6Algorithm(own, true, FSRS6_MODEL_BOUNDS)
    for (const g of GRADES) expect(nextMemory(null, 0, g, own)).toEqual(theirs.next_state(null, 0, g))
    for (const stability of [0.4, 3, 40, 500]) {
      for (const difficulty of [1.5, 5, 9.5]) {
        for (const elapsed of [0, 1, 9, 200]) {
          for (const g of GRADES) {
            const got = nextMemory({ stability, difficulty }, elapsed, g, own)
            const want = theirs.next_state({ stability, difficulty }, elapsed, g)
            expect(got.stability).toBeCloseTo(want.stability, 6)
            expect(got.difficulty).toBeCloseTo(want.difficulty, 6)
          }
          expect(retrievability(elapsed, stability, own)).toBeCloseTo(theirs.forgetting_curve(elapsed, stability), 7)
        }
      }
      for (const r of [0.7, 0.9, 0.97]) expect(intervalFor(stability, r, own)).toBe(theirs.next_interval(stability, r))
    }
    // And they really differ from the defaults.
    expect(nextMemory(null, 0, 3, own)).not.toEqual(nextMemory(null, 0, 3))
  })

  it('a long random review history stays in step', () => {
    let seed = 7
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    let mine: FsrsMemory | null = null
    let theirs: FsrsMemory | null = null
    for (let i = 0; i < 400; i++) {
      const g = (1 + Math.floor(rand() * 4)) as FsrsGrade
      const elapsed = Math.floor(rand() * 40)
      mine = nextMemory(mine, elapsed, g)
      theirs = ref.next_state(theirs, elapsed, g)
      expect(mine.stability).toBeCloseTo(theirs.stability, 6)
      expect(mine.difficulty).toBeCloseTo(theirs.difficulty, 6)
    }
  })

  it('forgetting curve and intervals', () => {
    for (const s of [0.5, 2.3, 10, 90, 365]) {
      for (const t of [0, 1, 5, 30, 200]) expect(retrievability(t, s)).toBeCloseTo(ref.forgetting_curve(t, s), 8)
      for (const r of [0.7, 0.8, 0.85, 0.9, 0.95, 0.97]) expect(intervalFor(s, r)).toBe(ref.next_interval(s, r))
    }
  })
})

describe('FSRS behaviour', () => {
  it('stability is the 90% interval: recall after `stability` days is 90%', () => {
    expect(retrievability(10, 10)).toBeCloseTo(0.9, 6)
    expect(intervalFor(10, 0.9)).toBe(10)
  })

  it('a higher target retention means a shorter interval', () => {
    const days = [0.7, 0.8, 0.9, 0.95, 0.97].map((r) => intervalFor(50, r))
    expect(days).toEqual([...days].sort((a, b) => b - a))
    expect(new Set(days).size).toBe(days.length)
  })

  it('normalizeRetention keeps values in 0.70–0.97 and defaults to 0.90', () => {
    expect(normalizeRetention(0.85)).toBe(0.85)
    expect(normalizeRetention(0.5)).toBe(0.7)
    expect(normalizeRetention(0.999)).toBe(0.97)
    expect(normalizeRetention(null)).toBe(0.9)
    expect(normalizeRetention(NaN)).toBe(0.9)
    expect(normalizeRetention('0.8')).toBe(0.9)
  })

  it('a card converted from the standard schedule keeps its interval at 90%', () => {
    for (const days of [1, 5, 21, 84]) {
      const m = memoryFromInterval(days, 2.5)
      expect(intervalFor(m.stability, 0.9)).toBe(days)
      expect(m.difficulty).toBeGreaterThanOrEqual(1)
      expect(m.difficulty).toBeLessThanOrEqual(10)
    }
    // A card rated Again or Hard often (low ease) converts as harder.
    expect(memoryFromInterval(10, 1.5).difficulty).toBeGreaterThan(memoryFromInterval(10, 2.8).difficulty)
  })
})
