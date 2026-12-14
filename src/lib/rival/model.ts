/**
 * The AI Rival's learning model (plan E10). PURE: no Prisma, no clock.
 *
 * Per course ladder, it learns how a student at a given ladder rating plays:
 *
 *   Accuracy  P(correct) = logistic(a·(rating − 1000)/400 + b − d_item)
 *             A one-parameter item-response model. Every question (keyed by
 *             the questionKey hash) gets its own difficulty d_item from all
 *             real attempts, shrunk toward its label's mean (easy / medium /
 *             hard); a and b map rating to skill.
 *   Speed     log(think seconds / the item's expected seconds) is normal per
 *             rating band × difficulty tier (a log-normal time), with an extra
 *             term on wrong answers (people who miss tend to have been stuck).
 *
 * The PRIOR is today's hand-set practice-bot tables in bot-pacing.ts: the
 * easy / medium / hard bots stand for students at 800 / 1000 / 1200 (the
 * practice-ai route's own mapping), their accuracy table gives a, b and the
 * label difficulties, and their pace bands give the time model. Every fit is
 * a Bayesian MAP estimate with Gaussian priors centred there, so with little
 * data the Rival plays like the bot tables and it moves toward real students
 * as matches accumulate (shrinkage: early data can't swing it).
 *
 * Playing: the Rival plays at a TARGET rating, the student's ladder rating
 * minus 35 (Elo's 55% point) plus a per-student offset (RivalState) that a
 * stochastic-approximation controller moves after every result so the
 * student's long-run win rate against it settles at 55% (50–60% band).
 */
import {
  BASE_ACCURACY,
  STRENGTH_FACTOR,
  accuracyShift,
  type BotStrength,
} from '@/lib/bot-pacing'
import { clampGap, SCRIPTED_FEEDBACK_MS, type ScriptedAnswer } from '@/lib/ghosts/scripted'

export type Tier = 'easy' | 'medium' | 'hard'
export const TIERS: Tier[] = ['easy', 'medium', 'hard']

// ── Rating bands ───────────────────────────────────────────────────────────

export const BAND_IDS = ['<800', '800-999', '1000-1199', '1200-1399', '1400-1599', '1600+'] as const
export type BandId = (typeof BAND_IDS)[number]
const BAND_EDGES = [800, 1000, 1200, 1400, 1600]
export const BAND_CENTERS: Record<BandId, number> = {
  '<800': 700,
  '800-999': 900,
  '1000-1199': 1100,
  '1200-1399': 1300,
  '1400-1599': 1500,
  '1600+': 1700,
}

export function ratingBand(rating: number): BandId {
  let i = 0
  while (i < BAND_EDGES.length && rating >= BAND_EDGES[i]) i++
  return BAND_IDS[i]
}

export function tierOf(label: unknown): Tier {
  return label === 'easy' || label === 'hard' ? label : 'medium'
}

// ── Parameters ─────────────────────────────────────────────────────────────

export interface TimeCell {
  /** Mean of log(think seconds / expected seconds). */
  mu: number
  /** Standard deviation of the same. */
  sigma: number
  /** Real observations behind the cell. */
  n: number
}

export interface RivalParams {
  version: number
  ladder: string
  /** Logits of skill per 400 rating points. */
  a: number
  /** Skill (logits) at rating 1000. */
  b: number
  /** Mean item difficulty per label (logits). */
  tierDifficulty: Record<Tier, number>
  time: Record<BandId, Record<Tier, TimeCell>>
  /** Extra log-time on a wrong answer. */
  wrongTimeDelta: number
  n: { accuracy: number; time: number; items: number }
}

const logit = (p: number) => Math.log(p / (1 - p))
export const sigmoid = (x: number) => 1 / (1 + Math.exp(-x))

/** The bot strengths stand for these ratings (practice-ai: easy −200, hard +200 around 1000). */
const STRENGTH_RATING: Record<BotStrength, number> = { easy: 800, medium: 1000, hard: 1200 }

/** Median of the practice bot's pace factor (drawStrengthFactor: lo + (hi−lo)·u^1.5 at u = ½). */
function medianPaceFactor(s: BotStrength): number {
  const { lo, hi } = STRENGTH_FACTOR[s]
  return lo + (hi - lo) * Math.pow(0.5, 1.5)
}

/** Prior time mean for a rating, a straight line through the bot pace medians. */
function priorTimeMu(rating: number): number {
  const lEasy = Math.log(medianPaceFactor('easy'))
  const lMed = Math.log(medianPaceFactor('medium'))
  const lHard = Math.log(medianPaceFactor('hard'))
  const slope = (lHard - lEasy) / ((STRENGTH_RATING.hard - STRENGTH_RATING.easy) / 400)
  const intercept = (lEasy + lMed + lHard) / 3
  return Math.min(0.7, Math.max(-1.2, intercept + slope * ((rating - 1000) / 400)))
}

export const PRIOR_TIME_SIGMA = 0.3
export const PRIOR_WRONG_TIME_DELTA = 0.15

/** The prior for a ladder, derived from the bot-pacing tables. */
export function priorParams(ladder: string): RivalParams {
  const strengths: BotStrength[] = ['easy', 'medium', 'hard']
  const L = strengths.map((s) => logit(BASE_ACCURACY[s]))
  const xs = strengths.map((s) => (STRENGTH_RATING[s] - 1000) / 400)
  const xMean = xs.reduce((s, x) => s + x, 0) / xs.length
  const lMean = L.reduce((s, x) => s + x, 0) / L.length
  let sxx = 0
  let sxy = 0
  for (let i = 0; i < xs.length; i++) {
    sxx += (xs[i] - xMean) ** 2
    sxy += (xs[i] - xMean) * (L[i] - lMean)
  }
  const a = sxy / sxx
  const b = lMean - a * xMean
  const med = BASE_ACCURACY.medium
  const tierDifficulty: Record<Tier, number> = {
    easy: logit(med) - logit(med + accuracyShift('easy', 'medium')),
    medium: 0,
    hard: logit(med) - logit(med + accuracyShift('hard', 'medium')),
  }
  const time = {} as Record<BandId, Record<Tier, TimeCell>>
  for (const band of BAND_IDS) {
    const mu = priorTimeMu(BAND_CENTERS[band])
    time[band] = {
      easy: { mu, sigma: PRIOR_TIME_SIGMA, n: 0 },
      medium: { mu, sigma: PRIOR_TIME_SIGMA, n: 0 },
      hard: { mu, sigma: PRIOR_TIME_SIGMA, n: 0 },
    }
  }
  return {
    version: 0,
    ladder,
    a: round4(a),
    b: round4(b),
    tierDifficulty: { easy: round4(tierDifficulty.easy), medium: 0, hard: round4(tierDifficulty.hard) },
    time,
    wrongTimeDelta: PRIOR_WRONG_TIME_DELTA,
    n: { accuracy: 0, time: 0, items: 0 },
  }
}

function round4(x: number): number {
  return Math.round(x * 10000) / 10000
}

/** Parse stored params (RivalModel.params), falling back to the prior on anything malformed. */
export function parseParams(raw: unknown, ladder: string): RivalParams {
  const prior = priorParams(ladder)
  if (!raw || typeof raw !== 'object') return prior
  const p = raw as Partial<RivalParams>
  const num = (v: unknown, d: number) => (typeof v === 'number' && Number.isFinite(v) ? v : d)
  const time = {} as Record<BandId, Record<Tier, TimeCell>>
  for (const band of BAND_IDS) {
    time[band] = {} as Record<Tier, TimeCell>
    for (const t of TIERS) {
      const c = (p.time as Record<string, Record<string, Partial<TimeCell>>> | undefined)?.[band]?.[t]
      const pc = prior.time[band][t]
      time[band][t] = { mu: num(c?.mu, pc.mu), sigma: Math.max(0.05, num(c?.sigma, pc.sigma)), n: num(c?.n, 0) }
    }
  }
  return {
    version: num(p.version, 0),
    ladder,
    a: num(p.a, prior.a),
    b: num(p.b, prior.b),
    tierDifficulty: {
      easy: num(p.tierDifficulty?.easy, prior.tierDifficulty.easy),
      medium: num(p.tierDifficulty?.medium, prior.tierDifficulty.medium),
      hard: num(p.tierDifficulty?.hard, prior.tierDifficulty.hard),
    },
    time,
    wrongTimeDelta: num(p.wrongTimeDelta, prior.wrongTimeDelta),
    n: {
      accuracy: num(p.n?.accuracy, 0),
      time: num(p.n?.time, 0),
      items: num(p.n?.items, 0),
    },
  }
}

// ── Prediction ─────────────────────────────────────────────────────────────

/** The Rival never gets a question below/above these, so it still misses hard items and hits easy ones. */
export const P_CORRECT_BOUNDS = { min: 0.08, max: 0.99 }

export function skill(params: Pick<RivalParams, 'a' | 'b'>, rating: number): number {
  return params.a * ((rating - 1000) / 400) + params.b
}

/** Unclamped model probability (for fitting and the self-check). */
export function modelPCorrect(params: Pick<RivalParams, 'a' | 'b'>, rating: number, difficulty: number): number {
  return sigmoid(skill(params, rating) - difficulty)
}

/** The Rival's chance on one item (clamped). */
export function rivalPCorrect(params: Pick<RivalParams, 'a' | 'b'>, rating: number, difficulty: number): number {
  const p = modelPCorrect(params, rating, difficulty)
  return Math.min(P_CORRECT_BOUNDS.max, Math.max(P_CORRECT_BOUNDS.min, p))
}

/** An item's difficulty: its learned value when known, else its label's mean. */
export function itemDifficulty(params: Pick<RivalParams, 'tierDifficulty'>, tier: Tier, learned?: number | null): number {
  return typeof learned === 'number' && Number.isFinite(learned) ? learned : params.tierDifficulty[tier]
}

/** Time cell for a rating, linearly interpolated between band centres (no jumps at band edges). */
/** How far past the outer bands the time trend is carried. */
export const TIME_EXTRAPOLATION = 500

export function timeCellAt(params: Pick<RivalParams, 'time'>, rating: number, tier: Tier): { mu: number; sigma: number } {
  const centers = BAND_IDS.map((b) => BAND_CENTERS[b])
  const last = centers.length - 1
  // Past either end, keep the trend of the outer two bands for up to
  // TIME_EXTRAPOLATION points, so the controller can still make the Rival
  // faster for a very strong student (or slower for a struggling one)
  // instead of stalling at the top or bottom band's pace.
  if (rating <= centers[0] || rating >= centers[last]) {
    const top = rating >= centers[last]
    const [inner, outer] = top ? [BAND_IDS[last - 1], BAND_IDS[last]] : [BAND_IDS[1], BAND_IDS[0]]
    const span = Math.abs(centers[top ? last : 0] - centers[top ? last - 1 : 1])
    const dist = Math.min(TIME_EXTRAPOLATION, Math.abs(rating - centers[top ? last : 0]))
    const o = params.time[outer][tier]
    const step = (o.mu - params.time[inner][tier].mu) / span
    // Only ever faster going up and slower going down.
    const slope = top ? Math.min(0, step) : Math.max(0, step)
    return { mu: o.mu + slope * dist, sigma: o.sigma }
  }
  let i = 0
  while (rating > centers[i + 1]) i++
  const f = (rating - centers[i]) / (centers[i + 1] - centers[i])
  const lo = params.time[BAND_IDS[i]][tier]
  const hi = params.time[BAND_IDS[i + 1]][tier]
  return { mu: lo.mu + f * (hi.mu - lo.mu), sigma: lo.sigma + f * (hi.sigma - lo.sigma) }
}

/** Median think seconds the model predicts (self-check). */
export function predictedMedianSeconds(params: RivalParams, rating: number, tier: Tier, expectedSeconds: number, correct = true): number {
  const { mu } = timeCellAt(params, rating, tier)
  return expectedSeconds * Math.exp(mu + (correct ? 0 : params.wrongTimeDelta))
}

export type Rng = () => number

/** Standard normal draw (Box–Muller). */
export function normal(rng: Rng): number {
  const u = Math.max(1e-12, rng())
  const v = rng()
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
}

export const TIME_RATIO_BOUNDS = { min: 0.15, max: 3 }
export const MIN_THINK_SECONDS = 2
/** Now and then a person re-reads the question: this often, this much longer. */
export const DOUBLE_CHECK = { chance: 0.06, factor: 1.35 }

/** Think seconds for one answer: log-normal with human jitter, bounded. */
export function drawThinkSeconds(
  params: RivalParams,
  rating: number,
  tier: Tier,
  correct: boolean,
  expectedSeconds: number,
  rng: Rng,
): number {
  const { mu, sigma } = timeCellAt(params, rating, tier)
  const z = normal(rng)
  let ratio = Math.exp(mu + sigma * z + (correct ? 0 : params.wrongTimeDelta))
  if (rng() < DOUBLE_CHECK.chance) ratio *= DOUBLE_CHECK.factor
  ratio = Math.min(TIME_RATIO_BOUNDS.max, Math.max(TIME_RATIO_BOUNDS.min, ratio))
  return Math.max(MIN_THINK_SECONDS, expectedSeconds * ratio)
}

export interface ScriptItem {
  difficulty: number
  tier: Tier
  expectedSeconds: number
}

/**
 * The Rival's whole match at `rating`: one entry per answer (Speed Race
 * cycles the question pool as the match does; Accuracy answers each once).
 */
export function simulateRivalScript(input: {
  params: RivalParams
  rating: number
  items: ScriptItem[]
  gameMode: string
  rng: Rng
  maxAnswers?: number
}): ScriptedAnswer[] {
  const { params, rating, items, rng } = input
  if (items.length === 0) return []
  const count = input.gameMode === 'ACCURACY_CHALLENGE' ? items.length : (input.maxAnswers ?? 80)
  const out: ScriptedAnswer[] = []
  for (let i = 0; i < count; i++) {
    const it = items[i % items.length]
    const correct = rng() < rivalPCorrect(params, rating, it.difficulty)
    const think = drawThinkSeconds(params, rating, it.tier, correct, it.expectedSeconds, rng)
    out.push({ c: correct, ms: clampGap(think * 1000 + SCRIPTED_FEEDBACK_MS) })
  }
  return out
}

// ── Fitting ────────────────────────────────────────────────────────────────

export interface AccuracyObs {
  rating: number
  key: string
  tier: Tier
  correct: boolean
}

export interface TimeObs {
  rating: number
  tier: Tier
  correct: boolean
  /** log(think seconds / expected seconds) */
  logRatio: number
}

export interface ItemFit {
  key: string
  tier: Tier
  difficulty: number
  n: number
  correct: number
}

/** Prior standard deviations / pseudo-counts (how hard the fit is pulled to the prior). */
export const FIT_PRIOR = {
  aSd: 0.3,
  bSd: 0.3,
  /** Item difficulty around its label's mean. */
  itemSd: 0.8,
  /** Label means: pseudo-items at the prior value. */
  tierPseudoItems: 10,
  /** Time cells: pseudo-observations at the prior. */
  timePseudoObs: 20,
  wrongPseudoObs: 30,
}

/**
 * MAP fit of the accuracy model: alternating Newton steps on (a, b) and on
 * each item's difficulty, with the label means re-estimated as shrunk means
 * of their items.
 */
export function fitAccuracy(
  obs: AccuracyObs[],
  prior: RivalParams,
  iterations = 30,
): { a: number; b: number; tierDifficulty: Record<Tier, number>; items: ItemFit[] } {
  let a = prior.a
  let b = prior.b
  const tierD = { ...prior.tierDifficulty }
  const byItem = new Map<string, { tier: Tier; idx: number[] }>()
  obs.forEach((o, i) => {
    const e = byItem.get(o.key) ?? { tier: o.tier, idx: [] as number[] }
    e.idx.push(i)
    byItem.set(o.key, e)
  })
  const d = new Map<string, number>()
  for (const [key, e] of byItem) d.set(key, tierD[e.tier])
  const xs = obs.map((o) => (o.rating - 1000) / 400)
  const ys = obs.map((o) => (o.correct ? 1 : 0))
  const va = FIT_PRIOR.aSd ** 2
  const vb = FIT_PRIOR.bSd ** 2
  const vi = FIT_PRIOR.itemSd ** 2

  for (let it = 0; it < iterations; it++) {
    // (a, b) given item difficulties
    let ga = -(a - prior.a) / va
    let gb = -(b - prior.b) / vb
    let haa = -1 / va
    let hbb = -1 / vb
    let hab = 0
    for (let i = 0; i < obs.length; i++) {
      const p = sigmoid(a * xs[i] + b - (d.get(obs[i].key) ?? 0))
      const w = p * (1 - p)
      const e = ys[i] - p
      ga += e * xs[i]
      gb += e
      haa -= w * xs[i] * xs[i]
      hbb -= w
      hab -= w * xs[i]
    }
    const det = haa * hbb - hab * hab
    if (Math.abs(det) > 1e-12) {
      a -= (hbb * ga - hab * gb) / det
      b -= (haa * gb - hab * ga) / det
    }
    // each item given (a, b)
    for (const [key, e] of byItem) {
      let di = d.get(key) ?? 0
      for (let s = 0; s < 2; s++) {
        let g = -(di - tierD[e.tier]) / vi
        let h = -1 / vi
        for (const i of e.idx) {
          const p = sigmoid(a * xs[i] + b - di)
          g -= ys[i] - p
          h -= p * (1 - p)
        }
        di -= g / h
      }
      d.set(key, di)
    }
    // Ridge step: b − c and every d − c predict exactly the same, so slide
    // along that ridge to where the priors (on b and on the medium items,
    // whose label mean is the fixed reference) are best satisfied.
    // Coordinate steps alone crawl along this ridge.
    {
      let num = (b - prior.b) / vb
      let den = 1 / vb
      for (const [key, e] of byItem) {
        if (e.tier !== 'medium') continue
        num += ((d.get(key) ?? 0) - tierD.medium) / vi
        den += 1 / vi
      }
      const c = num / den
      b -= c
      for (const [key, v] of d) d.set(key, v - c)
      tierD.easy -= c
      tierD.hard -= c
    }
    // Label means: shrunk mean of their items. 'medium' stays at its prior
    // value: it is the reference that pins the scale (otherwise b and every
    // item difficulty could slide together without changing any prediction).
    for (const t of TIERS) {
      if (t === 'medium') continue
      let sum = 0
      let k = 0
      for (const [key, e] of byItem) {
        if (e.tier !== t) continue
        sum += d.get(key) ?? 0
        k++
      }
      const m0 = FIT_PRIOR.tierPseudoItems
      tierD[t] = (sum + m0 * prior.tierDifficulty[t]) / (k + m0)
    }
  }

  const items: ItemFit[] = []
  for (const [key, e] of byItem) {
    items.push({
      key,
      tier: e.tier,
      difficulty: round4(d.get(key) ?? tierD[e.tier]),
      n: e.idx.length,
      correct: e.idx.reduce((s, i) => s + ys[i], 0),
    })
  }
  return {
    a: round4(a),
    b: round4(b),
    tierDifficulty: { easy: round4(tierD.easy), medium: round4(tierD.medium), hard: round4(tierD.hard) },
    items,
  }
}

/** Shrunk fit of the time cells and the wrong-answer delta. */
export function fitTime(obs: TimeObs[], prior: RivalParams): { time: Record<BandId, Record<Tier, TimeCell>>; wrongTimeDelta: number } {
  const n0 = FIT_PRIOR.timePseudoObs
  let delta = prior.wrongTimeDelta
  let time = prior.time
  for (let pass = 0; pass < 3; pass++) {
    const acc = new Map<string, { n: number; sum: number; xs: number[] }>()
    for (const o of obs) {
      const k = `${ratingBand(o.rating)}|${o.tier}`
      const e = acc.get(k) ?? { n: 0, sum: 0, xs: [] }
      const x = o.logRatio - (o.correct ? 0 : delta)
      e.n++
      e.sum += x
      e.xs.push(x)
      acc.set(k, e)
    }
    const next = {} as Record<BandId, Record<Tier, TimeCell>>
    for (const band of BAND_IDS) {
      next[band] = {} as Record<Tier, TimeCell>
      for (const t of TIERS) {
        const pc = prior.time[band][t]
        const e = acc.get(`${band}|${t}`)
        if (!e) {
          next[band][t] = { ...pc, n: 0 }
          continue
        }
        const mu = (e.sum + n0 * pc.mu) / (e.n + n0)
        const ss = e.xs.reduce((s, x) => s + (x - mu) ** 2, 0)
        const sigma = Math.sqrt((ss + n0 * pc.sigma ** 2) / (e.n + n0))
        next[band][t] = { mu: round4(mu), sigma: round4(Math.max(0.05, sigma)), n: e.n }
      }
    }
    time = next
    let rs = 0
    let rn = 0
    for (const o of obs) {
      if (o.correct) continue
      rs += o.logRatio - time[ratingBand(o.rating)][o.tier].mu
      rn++
    }
    const w0 = FIT_PRIOR.wrongPseudoObs
    delta = (rs + w0 * prior.wrongTimeDelta) / (rn + w0)
  }
  return { time, wrongTimeDelta: round4(delta) }
}

/** Fit a full new version for a ladder. `prior` is the bot-pacing prior (never the last fit, so nothing drifts). */
export function fitRivalModel(input: {
  ladder: string
  version: number
  accuracy: AccuracyObs[]
  time: TimeObs[]
  prior?: RivalParams
}): { params: RivalParams; items: ItemFit[] } {
  const prior = input.prior ?? priorParams(input.ladder)
  const acc = fitAccuracy(input.accuracy, prior)
  const t = fitTime(input.time, prior)
  return {
    params: {
      version: input.version,
      ladder: input.ladder,
      a: acc.a,
      b: acc.b,
      tierDifficulty: acc.tierDifficulty,
      time: t.time,
      wrongTimeDelta: t.wrongTimeDelta,
      n: { accuracy: input.accuracy.length, time: input.time.length, items: acc.items.length },
    },
    items: acc.items,
  }
}

// ── Per-student controller (RivalState) ────────────────────────────────────

/** Elo's 55% point: the Rival starts this far below the student. */
export const RIVAL_RATING_GAP = 35
export const TARGET_WIN_RATE = 0.55
export const WIN_BAND = { min: 0.5, max: 0.6 }
/** The offset never takes the Rival further than this from the student's own rating. */
export const OFFSET_LIMIT = 900
export const RECENT_RESULTS = 10
export const RIVAL_RATING_BOUNDS = { min: 300, max: 3000 }

export type RivalResult = 'W' | 'L' | 'T'

export interface RivalControl {
  /** Rating points added to the target (− = easier Rival). */
  offset: number
  /** Rival matches finished. */
  matches: number
  /** The student's last results against the Rival, newest last. */
  recent: RivalResult[]
}

export function initialControl(): RivalControl {
  return { offset: 0, matches: 0, recent: [] }
}

/** Step size after the n-th match: big at first (settle within ~10 matches), then a floor to follow the student's progress. */
export function rivalGain(matches: number): number {
  return Math.max(45, 260 / (1 + matches / 3))
}

export function rollingWinRate(recent: RivalResult[]): number | null {
  if (recent.length === 0) return null
  const pts = recent.reduce((s, r) => s + (r === 'W' ? 1 : r === 'T' ? 0.5 : 0), 0)
  return pts / recent.length
}

/**
 * After a result (from the STUDENT's side): a win moves the Rival up by
 * gain × 0.45, a loss moves it down by gain × 0.55. Zero drift exactly when
 * the student wins 55% of the time, so that is where it settles. When the
 * last 10 drift outside the 50–60% band, an extra half step pushes back.
 */
export function nextRivalControl(c: RivalControl, result: RivalResult): RivalControl {
  const score = result === 'W' ? 1 : result === 'T' ? 0.5 : 0
  const gain = rivalGain(c.matches)
  let offset = c.offset + gain * (score - TARGET_WIN_RATE)
  const recent = [...c.recent, result].slice(-RECENT_RESULTS)
  const rolling = rollingWinRate(recent)
  if (recent.length >= 6 && rolling !== null && (rolling < WIN_BAND.min || rolling > WIN_BAND.max)) {
    offset += 0.5 * gain * (rolling - TARGET_WIN_RATE)
  }
  offset = Math.max(-OFFSET_LIMIT, Math.min(OFFSET_LIMIT, offset))
  return { offset: Math.round(offset * 10) / 10, matches: c.matches + 1, recent }
}

/** The rating the Rival plays at against this student. */
export function rivalTargetRating(studentRating: number, c: Pick<RivalControl, 'offset'>): number {
  const r = studentRating - RIVAL_RATING_GAP + c.offset
  return Math.round(Math.max(RIVAL_RATING_BOUNDS.min, Math.min(RIVAL_RATING_BOUNDS.max, r)))
}
