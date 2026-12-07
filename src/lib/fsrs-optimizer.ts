/**
 * Fits the FSRS parameters to one student's review history (Anki's
 * "Optimize"; owner, 2026-12-05). Pure maths: no Prisma, no React.
 *
 * What it does, as the FSRS optimiser does:
 *   1. Replays every card's ratings in order through the memory model.
 *   2. Before each review that came at least a day after the last one, asks
 *      the model for the chance the student would remember the card, and
 *      scores that prediction against what happened (Again = forgot).
 *   3. Moves the 21 parameters to make those predictions better (log loss),
 *      with a pull towards the defaults so a short history cannot drag them
 *      far.
 *
 * The fitted set is kept only when it predicts the student's own reviews
 * better than the defaults do.
 *
 * Same-day reviews (the minute learning steps) update the memory but are not
 * scored, as in FSRS-6. Gradients are one-sided finite differences on the
 * unrounded model (22 passes over the history per step): a student's history is a few thousand reviews, so a fit
 * takes a second or two. That is a second or two of solid computing, so the
 * server uses optimizeFsrsAsync, which lets other requests through between
 * passes.
 */
import {
  FSRS_WEIGHTS,
  FSRS_WEIGHT_BOUNDS,
  createFsrs,
  memoryFromInterval,
  sanitizeWeights,
  type FsrsGrade,
  type FsrsMemory,
  type FsrsWeights,
} from '@/lib/fsrs'

/** Scored reviews a student needs before a fit is offered (Anki's long-standing guidance). */
export const FSRS_OPTIMIZE_MIN_REVIEWS = 400

/** Same study-day rollover as the scheduler (4am local). */
const DAY_ROLLOVER_HOUR = 4
const DAY_MS = 86_400_000

/**
 * How far each parameter typically sits from its default across learners
 * (the FSRS optimiser's spread table). Sets the step size and the strength
 * of the pull towards the defaults, parameter by parameter.
 */
const SPREAD: readonly number[] = [
  6.43, 9.66, 17.58, 27.85, 0.57, 0.28, 0.6, 0.12, 0.39, 0.18, 0.33, 0.3, 0.09, 0.16, 0.57, 0.25, 1.03, 0.31, 0.32, 0.14, 0.27,
]
/** Strength of the pull towards the defaults (the FSRS optimiser's gamma). */
const GAMMA = 1
const P_MIN = 1e-4

/** One rating from the review log. */
export interface ReviewEvent {
  /** Identifies the card within one deck (context + card id). */
  card: string
  grade: FsrsGrade
  /** When it was rated (ms since epoch). */
  at: number
  /** The card's first-ever rating in this deck. */
  wasNew?: boolean
  /** The card's interval in days before this rating (0 = in a minute step). */
  intervalBefore?: number
}

interface Step {
  grade: FsrsGrade
  /** Whole study days since the card's previous rating. */
  elapsed: number
  /** Count this review's outcome against the model's prediction. */
  scored: boolean
}

export interface TrainingCard {
  /** Memory before the first logged rating: null = a new card. */
  seed: FsrsMemory | null
  steps: Step[]
}

export interface TrainingSet {
  cards: TrainingCard[]
  /** Reviews that count towards the fit. */
  scored: number
}

function studyDay(at: number, tzOffsetMinutes: number): number {
  return Math.floor((at - tzOffsetMinutes * 60_000 - DAY_ROLLOVER_HOUR * 3_600_000) / DAY_MS)
}

/**
 * The review log as per-card histories. A card whose log starts mid-life
 * (reviewed before logging began) starts from the memory its interval
 * implies, and that first logged review is not scored.
 */
export function buildTrainingSet(events: readonly ReviewEvent[], tzOffsetMinutes = 0): TrainingSet {
  const tz = Number.isFinite(tzOffsetMinutes) ? tzOffsetMinutes : 0
  const byCard = new Map<string, ReviewEvent[]>()
  for (const e of events) {
    if (!Number.isFinite(e.at) || !(e.grade >= 1 && e.grade <= 4)) continue
    const list = byCard.get(e.card)
    if (list) list.push(e)
    else byCard.set(e.card, [e])
  }
  const cards: TrainingCard[] = []
  let scored = 0
  for (const list of byCard.values()) {
    list.sort((a, b) => a.at - b.at)
    const first = list[0]
    const before = Math.round(first.intervalBefore ?? 0)
    const midLife = !first.wasNew && before >= 1
    const steps: Step[] = []
    for (let i = 0; i < list.length; i++) {
      const elapsed = i === 0 ? (midLife ? before : 0) : Math.max(0, studyDay(list[i].at, tz) - studyDay(list[i - 1].at, tz))
      const counts = i > 0 && elapsed >= 1
      if (counts) scored++
      steps.push({ grade: list[i].grade, elapsed, scored: counts })
    }
    cards.push({ seed: midLife ? memoryFromInterval(before, 2.5) : null, steps })
  }
  return { cards, scored }
}

/** Mean log loss of the model's recall predictions over the scored reviews (lower is better). */
export function logLoss(set: TrainingSet, weights: FsrsWeights = FSRS_WEIGHTS): number {
  if (set.scored === 0) return 0
  const model = createFsrs(weights, true)
  let sum = 0
  for (const card of set.cards) {
    let memory = card.seed
    for (const step of card.steps) {
      if (step.scored && memory) {
        const p = Math.min(Math.max(model.retrievability(step.elapsed, memory.stability), P_MIN), 1 - P_MIN)
        sum -= step.grade === 1 ? Math.log(1 - p) : Math.log(p)
      }
      memory = model.nextMemory(memory, step.elapsed, step.grade)
    }
  }
  return sum / set.scored
}

function project(w: number[]): number[] {
  for (let i = 0; i < w.length; i++) w[i] = Math.min(Math.max(w[i], FSRS_WEIGHT_BOUNDS[i][0]), FSRS_WEIGHT_BOUNDS[i][1])
  for (let i = 1; i < 4; i++) w[i] = Math.max(w[i], w[i - 1])
  return w
}

function objective(set: TrainingSet, w: readonly number[]): number {
  let pull = 0
  for (let i = 0; i < w.length; i++) pull += ((w[i] - FSRS_WEIGHTS[i]) / SPREAD[i]) ** 2
  return logLoss(set, w) + (GAMMA * pull) / set.scored
}

export interface OptimizeOptions {
  /** Most passes over the history. */
  maxIterations?: number
  /** Stop after this long and keep the best set found. */
  budgetMs?: number
  minReviews?: number
}

export type OptimizeResult =
  /** Not enough history yet. */
  | { status: 'too_few'; reviews: number; needed: number }
  /** The defaults already predict this student as well as anything found. */
  | { status: 'no_gain'; reviews: number; lossBefore: number; lossAfter: number }
  | { status: 'fitted'; reviews: number; lossBefore: number; lossAfter: number; weights: number[] }

/** The fit, one pass over the history per step; the generator's return value is the result. */
function* fitSteps(set: TrainingSet, opts: OptimizeOptions): Generator<void, OptimizeResult, void> {
  const needed = opts.minReviews ?? FSRS_OPTIMIZE_MIN_REVIEWS
  if (set.scored < needed) return { status: 'too_few', reviews: set.scored, needed }
  const maxIterations = opts.maxIterations ?? 120
  const deadline = Date.now() + (opts.budgetMs ?? 20_000)
  const n = FSRS_WEIGHTS.length

  // Adam, stepping each parameter in units of its typical spread.
  const LR = 0.04
  const B1 = 0.9
  const B2 = 0.999
  let w = [...FSRS_WEIGHTS]
  const m = new Array<number>(n).fill(0)
  const v = new Array<number>(n).fill(0)
  let best = [...w]
  let bestObjective = objective(set, w)
  /** The objective at `w`, reused as the base of every probe. */
  let current = bestObjective
  let stale = 0

  for (let iter = 1; iter <= maxIterations && Date.now() < deadline; iter++) {
    const grad = new Array<number>(n).fill(0)
    for (let i = 0; i < n; i++) {
      // One probe per parameter, towards whichever side stays inside its range.
      const h = 1e-3 * SPREAD[i]
      const to = w[i] + h <= FSRS_WEIGHT_BOUNDS[i][1] ? w[i] + h : w[i] - h
      if (to < FSRS_WEIGHT_BOUNDS[i][0]) continue
      const probe = [...w]
      probe[i] = to
      // Gradient with respect to the scaled parameter (w / spread).
      grad[i] = ((objective(set, probe) - current) / (to - w[i])) * SPREAD[i]
    }
    const rate = LR * (0.5 * (1 + Math.cos((Math.PI * (iter - 1)) / maxIterations))) // cosine decay
    for (let i = 0; i < n; i++) {
      m[i] = B1 * m[i] + (1 - B1) * grad[i]
      v[i] = B2 * v[i] + (1 - B2) * grad[i] * grad[i]
      const step = (m[i] / (1 - B1 ** iter)) / (Math.sqrt(v[i] / (1 - B2 ** iter)) + 1e-8)
      w[i] -= rate * step * SPREAD[i]
    }
    w = project(w)
    current = objective(set, w)
    if (current < bestObjective - 1e-6) {
      bestObjective = current
      best = [...w]
      stale = 0
    } else if (++stale >= 15) {
      break
    }
    yield
  }

  const lossBefore = logLoss(set, FSRS_WEIGHTS)
  const weights = sanitizeWeights(best.map((x) => Math.round(x * 1e4) / 1e4))
  const lossAfter = weights ? logLoss(set, weights) : lossBefore
  if (!weights || !(lossAfter < lossBefore - 1e-4)) return { status: 'no_gain', reviews: set.scored, lossBefore, lossAfter }
  return { status: 'fitted', reviews: set.scored, lossBefore, lossAfter, weights }
}

/** Fit the parameters to a student's history (blocks until done: tests and scripts). */
export function optimizeFsrs(set: TrainingSet, opts: OptimizeOptions = {}): OptimizeResult {
  const steps = fitSteps(set, opts)
  for (;;) {
    const step = steps.next()
    if (step.done) return step.value
  }
}

/** The same fit for a server: other requests run between passes. */
export async function optimizeFsrsAsync(set: TrainingSet, opts: OptimizeOptions = {}): Promise<OptimizeResult> {
  const steps = fitSteps(set, opts)
  for (;;) {
    const step = steps.next()
    if (step.done) return step.value
    await new Promise<void>((resolve) => setTimeout(resolve, 0))
  }
}
