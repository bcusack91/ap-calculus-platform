import { describe, expect, it } from 'vitest'
import {
  BASE_ACCURACY,
} from '@/lib/bot-pacing'
import {
  fitRivalModel,
  initialControl,
  modelPCorrect,
  nextRivalControl,
  normal,
  parseParams,
  priorParams,
  rivalPCorrect,
  rivalTargetRating,
  simulateRivalScript,
  sigmoid,
  type AccuracyObs,
  type RivalControl,
  type RivalResult,
  type Tier,
  type TimeObs,
  P_CORRECT_BOUNDS,
  TIERS,
} from '@/lib/rival/model'
import {
  DEFAULT_TRUE_WORLD,
  makeItems,
  playMatch,
  seededRng,
  studentScript,
  type SimStudent,
  type TrueWorld,
} from '@/lib/rival/simulate'

describe('rival prior (from the bot-pacing tables)', () => {
  it('reproduces the medium bot at 1000 on medium items', () => {
    const p = priorParams('sat')
    expect(modelPCorrect(p, 1000, p.tierDifficulty.medium)).toBeCloseTo(BASE_ACCURACY.medium, 1)
    expect(p.tierDifficulty.easy).toBeLessThan(0)
    expect(p.tierDifficulty.hard).toBeGreaterThan(0)
    // Higher rating → more accurate and faster.
    expect(modelPCorrect(p, 1200, 0)).toBeGreaterThan(modelPCorrect(p, 800, 0))
    expect(p.time['1200-1399'].medium.mu).toBeLessThan(p.time['800-999'].medium.mu)
  })

  it('clamps so it still misses hard items and hits easy ones', () => {
    const p = priorParams('mcat')
    expect(rivalPCorrect(p, 3000, p.tierDifficulty.hard)).toBeLessThanOrEqual(P_CORRECT_BOUNDS.max)
    expect(rivalPCorrect(p, 300, p.tierDifficulty.easy)).toBeGreaterThanOrEqual(P_CORRECT_BOUNDS.min)
    expect(rivalPCorrect(p, 1000, p.tierDifficulty.easy)).toBeGreaterThan(rivalPCorrect(p, 1000, p.tierDifficulty.hard))
  })

  it('parses malformed stored params back to the prior', () => {
    expect(parseParams(null, 'sat').a).toBe(priorParams('sat').a)
    expect(parseParams({ a: 'x', b: 2 }, 'sat').b).toBe(2)
  })
})

describe('model fit recovers parameters from synthetic data', () => {
  it('recovers slope, intercept, item difficulties and the time model', () => {
    const rng = seededRng(7)
    const truth = { a: 1.4, b: 0.6 }
    const prior = priorParams('ap-calculus-ab')
    const itemD = new Map<string, { d: number; tier: Tier }>()
    for (let i = 0; i < 120; i++) {
      const tier = TIERS[i % 3]
      const mean = tier === 'easy' ? -0.9 : tier === 'hard' ? 1.0 : 0.1
      itemD.set(`q:${i}`, { d: mean + 0.4 * normal(rng), tier })
    }
    const keys = [...itemD.keys()]
    const acc: AccuracyObs[] = []
    const time: TimeObs[] = []
    for (let n = 0; n < 30000; n++) {
      const rating = 600 + rng() * 1200
      const key = keys[Math.floor(rng() * keys.length)]
      const { d, tier } = itemD.get(key)!
      const p = sigmoid(truth.a * ((rating - 1000) / 400) + truth.b - d)
      const correct = rng() < p
      acc.push({ rating, key, tier, correct })
      const mu = 0.2 - 0.5 * ((rating - 1000) / 400)
      time.push({ rating, tier, correct, logRatio: mu + 0.4 * normal(rng) + (correct ? 0 : 0.3) })
    }
    const { params, items } = fitRivalModel({ ladder: 'ap-calculus-ab', version: 1, accuracy: acc, time, prior })
    expect(params.a).toBeGreaterThan(truth.a - 0.15)
    expect(params.a).toBeLessThan(truth.a + 0.15)
    expect(params.b).toBeGreaterThan(truth.b - 0.2)
    expect(params.b).toBeLessThan(truth.b + 0.2)
    // Item difficulties: strongly correlated with the truth and centred right.
    let err = 0
    for (const it of items) err += Math.abs(it.difficulty - itemD.get(it.key)!.d)
    expect(err / items.length).toBeLessThan(0.2)
    // Time: the 1000-1199 band's mean (rating ~1100 → 0.2 − 0.125) within 0.06.
    expect(Math.abs(params.time['1000-1199'].medium.mu - (0.2 - 0.5 * 0.25))).toBeLessThan(0.06)
    expect(params.wrongTimeDelta).toBeGreaterThan(0.2)
    expect(params.wrongTimeDelta).toBeLessThan(0.4)
  })

  it('shrinks toward the prior when there is little data', () => {
    const prior = priorParams('sat')
    const few: AccuracyObs[] = [
      { rating: 1000, key: 'q:a', tier: 'medium', correct: false },
      { rating: 1000, key: 'q:a', tier: 'medium', correct: false },
    ]
    const { params, items } = fitRivalModel({ ladder: 'sat', version: 1, accuracy: few, time: [], prior })
    expect(Math.abs(params.a - prior.a)).toBeLessThan(0.1)
    expect(Math.abs(params.b - prior.b)).toBeLessThan(0.2)
    // Two misses nudge the item harder, but nowhere near "impossible".
    expect(items[0].difficulty).toBeGreaterThan(0)
    expect(items[0].difficulty).toBeLessThan(1.5)
    expect(params.time['1000-1199'].medium.mu).toBe(prior.time['1000-1199'].medium.mu)
  })
})

describe('per-student controller', () => {
  it('moves the Rival up after a student win and down after a loss', () => {
    const c0 = initialControl()
    expect(nextRivalControl(c0, 'W').offset).toBeGreaterThan(0)
    expect(nextRivalControl(c0, 'L').offset).toBeLessThan(0)
    expect(rivalTargetRating(1200, c0)).toBe(1165)
  })

  it('has zero drift at a 55% win rate', () => {
    let c: RivalControl = { offset: 0, matches: 1000, recent: [] }
    const pattern: RivalResult[] = []
    for (let i = 0; i < 20; i++) pattern.push(i % 20 < 11 ? 'W' : 'L')
    for (const r of pattern) c = nextRivalControl(c, r)
    expect(Math.abs(c.offset)).toBeLessThan(60)
  })
})

/**
 * Simulated students in `world` play their Rival 25 times each; the Rival
 * uses only the bot-pacing prior plus the per-student controller. Returns
 * each skill band's student win rate over matches 11–25.
 */
function simulate(world: TrueWorld, seed: number, ratingBias = 0) {
  const rng = seededRng(seed)
  const params = priorParams('sim')
  const bands = [700, 900, 1100, 1300, 1500]
  const STUDENTS = 60
  const MATCHES = 25
  let total = 0
  const late: Record<number, number[]> = {}
  for (const skill of bands) {
    late[skill] = []
    for (let s = 0; s < STUDENTS; s++) {
      const student: SimStudent = {
        skill,
        rating: skill + ratingBias + 120 * normal(rng),
        speed: Math.exp(0.25 * normal(rng)),
      }
      let control = initialControl()
      for (let m = 0; m < MATCHES; m++) {
        const mode = m % 3 === 2 ? 'ACCURACY_CHALLENGE' : 'SPEED_RACE'
        const items = makeItems(mode === 'ACCURACY_CHALLENGE' ? 20 : 40, rng, world, params.tierDifficulty)
        const timeLimitMs = items.reduce((t, it) => t + it.expectedSeconds, 0) * 1.15 * 1000
        const rival = simulateRivalScript({ params, rating: rivalTargetRating(student.rating, control), items, gameMode: mode, rng })
        const human = studentScript(student, items, mode, world, rng)
        const r = playMatch(human, rival, mode, timeLimitMs)
        if (m >= 10) late[skill].push(r === 'W' ? 1 : r === 'T' ? 0.5 : 0)
        control = nextRivalControl(control, r)
        total++
      }
    }
  }
  const rates = Object.fromEntries(bands.map((b) => [b, late[b].reduce((t, x) => t + x, 0) / late[b].length]))
  return { total, rates }
}

describe('simulation: 1,000+ matches settle at a 50–60% student win rate within 10 matches', () => {
  it('holds for every skill band when real students are weaker and slower than the prior', () => {
    const { total, rates } = simulate(DEFAULT_TRUE_WORLD, 20261214)
    expect(total).toBeGreaterThanOrEqual(1000)
    for (const [skill, rate] of Object.entries(rates)) {
      expect(rate, `skill ${skill}: ${(rate * 100).toFixed(1)}%`).toBeGreaterThanOrEqual(0.5)
      expect(rate, `skill ${skill}: ${(rate * 100).toFixed(1)}%`).toBeLessThanOrEqual(0.6)
    }
  })

  it('holds when students are stronger and faster than the prior and their ratings run 150 low', () => {
    const strong: TrueWorld = { ...DEFAULT_TRUE_WORLD, a: 2.0, b: 1.8, timeMu0: -0.3, timeSlope: -0.7 }
    const { total, rates } = simulate(strong, 77, -150)
    expect(total).toBeGreaterThanOrEqual(1000)
    for (const [skill, rate] of Object.entries(rates)) {
      expect(rate, `skill ${skill}: ${(rate * 100).toFixed(1)}%`).toBeGreaterThanOrEqual(0.5)
      expect(rate, `skill ${skill}: ${(rate * 100).toFixed(1)}%`).toBeLessThanOrEqual(0.6)
    }
  })
})
