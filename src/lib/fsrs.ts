/**
 * FSRS-6 memory model (the scheduler Anki offers as "FSRS"). Pure maths, no
 * imports: it runs on the server, in the browser (button previews) and
 * offline.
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
 * Parameters: the 21 published defaults (FSRS_WEIGHTS), or a student's own,
 * fitted to their review history (src/lib/fsrs-optimizer.ts, Anki's
 * "Optimize"). Every function takes the parameters as an optional last
 * argument.
 */

/** FSRS grades. */
export type FsrsGrade = 1 | 2 | 3 | 4 // Again, Hard, Good, Easy

export interface FsrsMemory {
  stability: number
  difficulty: number
}

/** The 21 FSRS-6 parameters (w0..w20). */
export type FsrsWeights = readonly number[]

/** FSRS-6 default parameters (w0..w20). */
export const FSRS_WEIGHTS: FsrsWeights = [
  0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666, 0.796,
  1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542,
]

/** The range each parameter may take (the reference implementation's clip bounds). */
export const FSRS_WEIGHT_BOUNDS: readonly (readonly [number, number])[] = [
  [0.001, 100], [0.001, 100], [0.001, 100], [0.001, 100], [1, 10], [0.001, 4], [0.001, 4], [0.001, 0.75],
  [0, 4.5], [0, 0.8], [0.001, 3.5], [0.001, 5], [0.001, 0.25], [0.001, 0.9], [0, 4], [0, 1], [1, 6],
  [0, 2], [0, 2], [0.01, 0.8], [0.1, 0.8],
]

const S_MIN = 0.001
const S_MAX = 36500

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

/**
 * Stored or received parameters as a usable set: 21 finite numbers, each
 * clipped into its range, with the four first-rating stabilities in order
 * (Again ≤ Hard ≤ Good ≤ Easy). Anything else is null (use the defaults).
 */
export function sanitizeWeights(value: unknown): number[] | null {
  if (!Array.isArray(value) || value.length !== FSRS_WEIGHTS.length) return null
  const out: number[] = []
  for (let i = 0; i < value.length; i++) {
    const n = value[i]
    if (typeof n !== 'number' || !Number.isFinite(n)) return null
    out.push(clamp(n, FSRS_WEIGHT_BOUNDS[i][0], FSRS_WEIGHT_BOUNDS[i][1]))
  }
  for (let i = 1; i < 4; i++) out[i] = Math.max(out[i], out[i - 1])
  return out
}

export interface FsrsModel {
  /** Chance of recall after `elapsedDays` for a card of this stability. */
  retrievability(elapsedDays: number, stability: number): number
  /** Days until recall falls to `desiredRetention` (at least 1). */
  intervalFor(stability: number, desiredRetention: number): number
  /**
   * The memory after a rating. `memory` null = the card's first rating.
   * `elapsedDays` = whole days since the last rating (0 = same day, which
   * uses the short-term formula, as Anki does for learning steps).
   */
  nextMemory(memory: FsrsMemory | null, elapsedDays: number, g: FsrsGrade): FsrsMemory
  /**
   * A memory for a card first scheduled by the site's standard scheduler
   * (Anki's own conversion for cards with no usable history): the stability
   * that makes its current interval a 90%-recall interval, and the
   * difficulty that its ease factor implies at that stability.
   */
  memoryFromInterval(intervalDays: number, easeFactor: number): FsrsMemory
}

/**
 * The model for one parameter set. `exact` skips the reference
 * implementation's 8-decimal rounding: the optimiser needs a smooth function
 * of the parameters; scheduling keeps the rounding so it matches Anki.
 */
export function createFsrs(W: FsrsWeights = FSRS_WEIGHTS, exact = false): FsrsModel {
  const rnd = exact ? (n: number) => n : round8
  const DECAY = -W[20]
  const FACTOR = rnd(Math.exp(Math.log(0.9) / DECAY) - 1)

  const retrievability = (elapsedDays: number, stability: number) =>
    rnd(Math.pow(1 + (FACTOR * elapsedDays) / stability, DECAY))

  const intervalFor = (stability: number, desiredRetention: number) =>
    Math.max(Math.round((stability / FACTOR) * (Math.pow(desiredRetention, 1 / DECAY) - 1)), 1)

  const initDifficulty = (g: FsrsGrade) => rnd(W[4] - Math.exp((g - 1) * W[5]) + 1)

  const nextDifficulty = (d: number, g: FsrsGrade) => {
    const delta = -W[6] * (g - 3)
    const next = d + rnd((delta * (10 - d)) / 9)
    return clamp(rnd(W[7] * initDifficulty(4) + (1 - W[7]) * next), 1, 10)
  }

  const recallStability = (d: number, s: number, r: number, g: FsrsGrade) => {
    const hardPenalty = g === 2 ? W[15] : 1
    const easyBonus = g === 4 ? W[16] : 1
    return rnd(
      clamp(
        s * (1 + Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) * (Math.exp((1 - r) * W[10]) - 1) * hardPenalty * easyBonus),
        S_MIN,
        S_MAX,
      ),
    )
  }

  const forgetStability = (d: number, s: number, r: number) =>
    rnd(clamp(W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp((1 - r) * W[14]), S_MIN, S_MAX))

  const shortTermStability = (s: number, g: FsrsGrade) => {
    const sinc = Math.pow(s, -W[19]) * Math.exp(W[17] * (g - 3 + W[18]))
    return rnd(clamp(s * (g >= 2 ? Math.max(sinc, 1) : sinc), S_MIN, S_MAX))
  }

  const nextMemory = (memory: FsrsMemory | null, elapsedDays: number, g: FsrsGrade): FsrsMemory => {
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
      stability = clamp(rnd(s / Math.exp(W[17] * W[18])), S_MIN, forgetStability(d, s, r))
    } else {
      stability = recallStability(d, s, r, g)
    }
    return { difficulty: nextDifficulty(d, g), stability }
  }

  const memoryFromInterval = (intervalDays: number, easeFactor: number): FsrsMemory => {
    const stability = clamp(intervalDays, S_MIN, S_MAX)
    const growth = Math.exp(W[8]) * Math.pow(stability, -W[9]) * (Math.exp((1 - 0.9) * W[10]) - 1)
    const difficulty = clamp(11 - (Math.max(easeFactor, 1.3) - 1) / growth, 1, 10)
    return { stability: rnd(stability), difficulty: rnd(difficulty) }
  }

  return { retrievability, intervalFor, nextMemory, memoryFromInterval }
}

const DEFAULT_MODEL = createFsrs()
const models = new WeakMap<FsrsWeights, FsrsModel>()

/** The (cached) model for a parameter set; no parameters = the defaults. */
export function fsrsModel(weights?: FsrsWeights | null): FsrsModel {
  if (!weights || weights === FSRS_WEIGHTS) return DEFAULT_MODEL
  let model = models.get(weights)
  if (!model) {
    model = createFsrs(weights)
    models.set(weights, model)
  }
  return model
}

/** Chance of recall after `elapsedDays` for a card of this stability. */
export function retrievability(elapsedDays: number, stability: number, weights?: FsrsWeights | null): number {
  return fsrsModel(weights).retrievability(elapsedDays, stability)
}

/** Days until recall falls to `desiredRetention` (at least 1). */
export function intervalFor(stability: number, desiredRetention: number, weights?: FsrsWeights | null): number {
  return fsrsModel(weights).intervalFor(stability, desiredRetention)
}

/** The memory after a rating (see FsrsModel.nextMemory). */
export function nextMemory(memory: FsrsMemory | null, elapsedDays: number, g: FsrsGrade, weights?: FsrsWeights | null): FsrsMemory {
  return fsrsModel(weights).nextMemory(memory, elapsedDays, g)
}

/** A memory for a card the standard scheduler graduated (see FsrsModel.memoryFromInterval). */
export function memoryFromInterval(intervalDays: number, easeFactor: number, weights?: FsrsWeights | null): FsrsMemory {
  return fsrsModel(weights).memoryFromInterval(intervalDays, easeFactor)
}
