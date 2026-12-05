/**
 * FSRS-6 memory model (the scheduler Anki offers as "FSRS"), with the
 * published default parameters. Pure maths, no imports: it runs on the
 * server, in the browser (button previews) and offline.
 *
 * A card's memory is two numbers:
 *   stability   days until the chance of recalling it falls to 90%
 *   difficulty  1 (easy) to 10 (hard)
 * Each rating updates both; the next interval is the number of days until
 * recall is predicted to fall to the student's target retention.
 *
 * Formulas: https://github.com/open-spaced-repetition/awesome-fsrs/wiki/The-Algorithm#fsrs-6
 * tests/lib/fsrs.test.ts checks every function against the reference
 * implementation (ts-fsrs, a dev dependency only).
 *
 * Not included: per-student parameter optimisation (Anki's "Optimize"
 * button). Every student uses the default parameters.
 */

/** FSRS grades. */
export type FsrsGrade = 1 | 2 | 3 | 4 // Again, Hard, Good, Easy

export interface FsrsMemory {
  stability: number
  difficulty: number
}

/** FSRS-6 default parameters (w0..w20). */
export const FSRS_WEIGHTS: readonly number[] = [
  0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666, 0.796,
  1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542,
]
const W = FSRS_WEIGHTS
const S_MIN = 0.001
const S_MAX = 36500
const DECAY = -W[20]
const FACTOR = round8(Math.exp(Math.log(0.9) / DECAY) - 1)

export const DEFAULT_DESIRED_RETENTION = 0.9
/** Bounds offered to students (Anki allows 0.70–0.99; past 0.97 the workload explodes). */
export const DESIRED_RETENTION_MIN = 0.7
export const DESIRED_RETENTION_MAX = 0.97

function round8(n: number): number {
  return Math.round(n * 1e8) / 1e8
}
function clamp(n: number, lo: number, hi: number): number {
  return Math.min(Math.max(n, lo), hi)
}

/** A usable retention: a finite number inside the offered bounds, else the default. */
export function normalizeRetention(value: unknown): number {
  const n = typeof value === 'number' ? value : NaN
  if (!Number.isFinite(n)) return DEFAULT_DESIRED_RETENTION
  return clamp(n, DESIRED_RETENTION_MIN, DESIRED_RETENTION_MAX)
}

/** Chance of recall after `elapsedDays` for a card of this stability. */
export function retrievability(elapsedDays: number, stability: number): number {
  return round8(Math.pow(1 + (FACTOR * elapsedDays) / stability, DECAY))
}

/** Days until recall falls to `desiredRetention` (at least 1). */
export function intervalFor(stability: number, desiredRetention: number): number {
  return Math.max(Math.round((stability / FACTOR) * (Math.pow(desiredRetention, 1 / DECAY) - 1)), 1)
}

function initDifficulty(g: FsrsGrade): number {
  return round8(W[4] - Math.exp((g - 1) * W[5]) + 1)
}

function nextDifficulty(d: number, g: FsrsGrade): number {
  const delta = -W[6] * (g - 3)
  const next = d + round8((delta * (10 - d)) / 9)
  return clamp(round8(W[7] * initDifficulty(4) + (1 - W[7]) * next), 1, 10)
}

function recallStability(d: number, s: number, r: number, g: FsrsGrade): number {
  const hardPenalty = g === 2 ? W[15] : 1
  const easyBonus = g === 4 ? W[16] : 1
  return round8(
    clamp(
      s * (1 + Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) * (Math.exp((1 - r) * W[10]) - 1) * hardPenalty * easyBonus),
      S_MIN,
      S_MAX,
    ),
  )
}

function forgetStability(d: number, s: number, r: number): number {
  return round8(clamp(W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp((1 - r) * W[14]), S_MIN, S_MAX))
}

function shortTermStability(s: number, g: FsrsGrade): number {
  const sinc = Math.pow(s, -W[19]) * Math.exp(W[17] * (g - 3 + W[18]))
  return round8(clamp(s * (g >= 2 ? Math.max(sinc, 1) : sinc), S_MIN, S_MAX))
}

/**
 * The memory after a rating. `memory` null = the card's first rating.
 * `elapsedDays` = whole days since the last rating (0 = same day, which uses
 * the short-term formula, as Anki does for learning steps).
 */
export function nextMemory(memory: FsrsMemory | null, elapsedDays: number, g: FsrsGrade): FsrsMemory {
  if (!memory || !(memory.stability >= S_MIN) || !(memory.difficulty >= 1)) {
    return { difficulty: clamp(initDifficulty(g), 1, 10), stability: clamp(W[g - 1], S_MIN, S_MAX) }
  }
  const { stability: s, difficulty: d } = memory
  const t = Math.max(0, elapsedDays)
  const r = retrievability(t, s)
  let stability: number
  if (t === 0) {
    stability = shortTermStability(s, g)
  } else if (g === 1) {
    // A lapse never raises stability.
    stability = clamp(round8(s / Math.exp(W[17] * W[18])), S_MIN, forgetStability(d, s, r))
  } else {
    stability = recallStability(d, s, r, g)
  }
  return { difficulty: nextDifficulty(d, g), stability }
}

/**
 * A memory for a card first scheduled by the site's standard scheduler
 * (Anki's own conversion for cards with no usable history): the stability
 * that makes its current interval a 90%-recall interval, and the difficulty
 * that its ease factor implies at that stability.
 */
export function memoryFromInterval(intervalDays: number, easeFactor: number): FsrsMemory {
  const stability = clamp(intervalDays, S_MIN, S_MAX)
  const growth = Math.exp(W[8]) * Math.pow(stability, -W[9]) * (Math.exp((1 - 0.9) * W[10]) - 1)
  const difficulty = clamp(11 - (Math.max(easeFactor, 1.3) - 1) / growth, 1, 10)
  return { stability: round8(stability), difficulty: round8(difficulty) }
}
