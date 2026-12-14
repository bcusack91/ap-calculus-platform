/**
 * The Rival's self-check (plan E10). PURE. Compares what the model predicts
 * with what real students at each rating actually did, and how students are
 * faring against their Rivals:
 *
 *  - accuracy per rating band: mean predicted P(correct) vs actual share
 *    right; flagged when off by more than 5 points (with enough answers);
 *  - speed per rating band: predicted vs actual mean log think-time ratio;
 *    flagged when the typical time is off by more than 25%;
 *  - Rival win rates: each active student's last-10 win rate; flagged when
 *    the pooled rate misses the 50–60% band.
 */
import {
  BAND_IDS,
  itemDifficulty,
  modelPCorrect,
  ratingBand,
  rollingWinRate,
  timeCellAt,
  WIN_BAND,
  type AccuracyObs,
  type BandId,
  type RivalParams,
  type RivalResult,
  type TimeObs,
} from '@/lib/rival/model'

export const ACCURACY_FLAG_POINTS = 5
export const TIME_FLAG_RATIO = 0.25
export const MIN_BAND_ANSWERS = 30
export const MIN_RIVAL_RESULTS = 20

export interface AccuracyBandCheck {
  band: BandId
  n: number
  predicted: number | null
  actual: number | null
  /** Percentage points, predicted − actual. */
  errorPoints: number | null
  flagged: boolean
}

export interface TimeBandCheck {
  band: BandId
  n: number
  /** exp(predicted − actual mean log ratio) − 1: +0.2 = the model is 20% slower than students. */
  timeError: number | null
  flagged: boolean
}

export interface RivalWinCheck {
  students: number
  results: number
  pooledRate: number | null
  inBand: number
  below: number
  above: number
  flagged: boolean
}

export interface LadderSelfCheck {
  ladder: string
  modelVersion: number
  accuracy: AccuracyBandCheck[]
  time: TimeBandCheck[]
  rival: RivalWinCheck
  flags: string[]
}

export function accuracyByBand(params: RivalParams, learned: Map<string, number>, obs: AccuracyObs[]): AccuracyBandCheck[] {
  const acc = new Map<BandId, { n: number; p: number; y: number }>()
  for (const o of obs) {
    const b = ratingBand(o.rating)
    const e = acc.get(b) ?? { n: 0, p: 0, y: 0 }
    e.n++
    e.p += modelPCorrect(params, o.rating, itemDifficulty(params, o.tier, learned.get(o.key)))
    e.y += o.correct ? 1 : 0
    acc.set(b, e)
  }
  return BAND_IDS.map((band) => {
    const e = acc.get(band)
    if (!e || e.n === 0) return { band, n: 0, predicted: null, actual: null, errorPoints: null, flagged: false }
    const predicted = e.p / e.n
    const actual = e.y / e.n
    const errorPoints = Math.round((predicted - actual) * 1000) / 10
    return {
      band,
      n: e.n,
      predicted: Math.round(predicted * 1000) / 1000,
      actual: Math.round(actual * 1000) / 1000,
      errorPoints,
      flagged: e.n >= MIN_BAND_ANSWERS && Math.abs(errorPoints) > ACCURACY_FLAG_POINTS,
    }
  })
}

export function timeByBand(params: RivalParams, obs: TimeObs[]): TimeBandCheck[] {
  const acc = new Map<BandId, { n: number; pred: number; act: number }>()
  for (const o of obs) {
    const b = ratingBand(o.rating)
    const e = acc.get(b) ?? { n: 0, pred: 0, act: 0 }
    e.n++
    e.pred += timeCellAt(params, o.rating, o.tier).mu + (o.correct ? 0 : params.wrongTimeDelta)
    e.act += o.logRatio
    acc.set(b, e)
  }
  return BAND_IDS.map((band) => {
    const e = acc.get(band)
    if (!e || e.n === 0) return { band, n: 0, timeError: null, flagged: false }
    const timeError = Math.round((Math.exp((e.pred - e.act) / e.n) - 1) * 1000) / 1000
    return { band, n: e.n, timeError, flagged: e.n >= MIN_BAND_ANSWERS && Math.abs(timeError) > TIME_FLAG_RATIO }
  })
}

export function rivalWinCheck(states: Array<{ recent: RivalResult[] }>): RivalWinCheck {
  let results = 0
  let points = 0
  let inBand = 0
  let below = 0
  let above = 0
  let students = 0
  for (const s of states) {
    if (s.recent.length === 0) continue
    students++
    results += s.recent.length
    points += s.recent.reduce((t, r) => t + (r === 'W' ? 1 : r === 'T' ? 0.5 : 0), 0)
    const rate = rollingWinRate(s.recent) ?? 0
    if (s.recent.length >= 5) {
      if (rate < WIN_BAND.min) below++
      else if (rate > WIN_BAND.max) above++
      else inBand++
    }
  }
  const pooledRate = results > 0 ? Math.round((points / results) * 1000) / 1000 : null
  return {
    students,
    results,
    pooledRate,
    inBand,
    below,
    above,
    flagged: results >= MIN_RIVAL_RESULTS && pooledRate !== null && (pooledRate < WIN_BAND.min || pooledRate > WIN_BAND.max),
  }
}

export function selfCheckLadder(input: {
  ladder: string
  params: RivalParams
  learned: Map<string, number>
  accuracy: AccuracyObs[]
  time: TimeObs[]
  rivalStates: Array<{ recent: RivalResult[] }>
}): LadderSelfCheck {
  const accuracy = accuracyByBand(input.params, input.learned, input.accuracy)
  const time = timeByBand(input.params, input.time)
  const rival = rivalWinCheck(input.rivalStates)
  const flags: string[] = []
  for (const a of accuracy) {
    if (a.flagged) flags.push(`${input.ladder} ${a.band}: predicted accuracy off by ${a.errorPoints} points (n=${a.n})`)
  }
  for (const t of time) {
    if (t.flagged) flags.push(`${input.ladder} ${t.band}: predicted time off by ${Math.round((t.timeError ?? 0) * 100)}% (n=${t.n})`)
  }
  if (rival.flagged) flags.push(`${input.ladder}: students won ${Math.round((rival.pooledRate ?? 0) * 100)}% against the Rival (target 50–60%)`)
  return { ladder: input.ladder, modelVersion: input.params.version, accuracy, time, rival, flags }
}
