/**
 * A small match simulator for the AI Rival (plan E10). PURE. Used by the
 * vitest simulation (the Rival must settle every skill band at a 50–60%
 * student win rate within 10 matches) and handy for tuning by hand.
 *
 * The simulated students live in a "true world" deliberately DIFFERENT from
 * the Rival's prior (less accurate, slower, noisy ratings, personal speed),
 * so the test shows the per-student controller absorbing model error rather
 * than a model playing against itself.
 */
import { SCRIPTED_FEEDBACK_MS, SPEED_RACE_TARGET, type ScriptedAnswer } from '@/lib/ghosts/scripted'
import { normal, sigmoid, type Rng, type ScriptItem, type Tier } from '@/lib/rival/model'

/** Deterministic PRNG (mulberry32) so tests are repeatable. */
export function seededRng(seed: number): Rng {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export interface TrueWorld {
  a: number
  b: number
  /** log time ratio at 1000 and its slope per 400 rating points. */
  timeMu0: number
  timeSlope: number
  timeSigma: number
  /** True item difficulty = label mean + N(0, itemSpread). */
  itemSpread: number
  tierMean: Record<Tier, number>
}

export const DEFAULT_TRUE_WORLD: TrueWorld = {
  a: 1.6,
  b: 0.9,
  timeMu0: 0.05,
  timeSlope: -0.6,
  timeSigma: 0.35,
  itemSpread: 0.5,
  tierMean: { easy: -0.8, medium: 0, hard: 0.9 },
}

export interface SimItem extends ScriptItem {
  /** The item's TRUE difficulty (the Rival only sees `difficulty`, its label mean). */
  trueDifficulty: number
}

export function makeItems(count: number, rng: Rng, world: TrueWorld, labelMeans: Record<Tier, number>): SimItem[] {
  const items: SimItem[] = []
  for (let i = 0; i < count; i++) {
    const u = rng()
    const tier: Tier = u < 0.3 ? 'easy' : u < 0.8 ? 'medium' : 'hard'
    const factor = tier === 'easy' ? 0.6 : tier === 'hard' ? 1.5 : 1
    items.push({
      tier,
      difficulty: labelMeans[tier],
      trueDifficulty: world.tierMean[tier] + world.itemSpread * normal(rng),
      expectedSeconds: 60 * factor,
    })
  }
  return items
}

export interface SimStudent {
  /** True skill on the rating scale. */
  skill: number
  /** The ladder rating the site shows (skill + noise). */
  rating: number
  /** Personal speed multiplier on think time. */
  speed: number
}

/** A student's answers in the true world, as a script. */
export function studentScript(student: SimStudent, items: SimItem[], gameMode: string, world: TrueWorld, rng: Rng): ScriptedAnswer[] {
  const count = gameMode === 'ACCURACY_CHALLENGE' ? items.length : 80
  const out: ScriptedAnswer[] = []
  for (let i = 0; i < count; i++) {
    const it = items[i % items.length]
    const p = sigmoid(world.a * ((student.skill - 1000) / 400) + world.b - it.trueDifficulty)
    const correct = rng() < p
    const mu = world.timeMu0 + world.timeSlope * ((student.skill - 1000) / 400)
    const think = Math.max(2, it.expectedSeconds * student.speed * Math.exp(mu + world.timeSigma * normal(rng) + (correct ? 0 : 0.15)))
    out.push({ c: correct, ms: think * 1000 + SCRIPTED_FEEDBACK_MS })
  }
  return out
}

/** Who wins: 'W' student, 'L' Rival, 'T' tie. Mirrors the match rules. */
export function playMatch(student: ScriptedAnswer[], rival: ScriptedAnswer[], gameMode: string, timeLimitMs: number): 'W' | 'L' | 'T' {
  if (gameMode === 'ACCURACY_CHALLENGE') {
    const tally = (s: ScriptedAnswer[]) => {
      let t = 0
      let n = 0
      let c = 0
      for (const a of s) {
        t += a.ms
        if (t >= timeLimitMs) break
        n++
        if (a.c) c++
      }
      return { n, acc: n > 0 ? c / n : 0 }
    }
    const h = tally(student)
    const r = tally(rival)
    if (h.acc > r.acc) return 'W'
    if (r.acc > h.acc) return 'L'
    if (h.n > r.n) return 'W'
    if (r.n > h.n) return 'L'
    return 'T'
  }
  // Speed Race: merge both timelines; first to 10.
  let hi = 0
  let ri = 0
  let ht = student[0]?.ms ?? Infinity
  let rt = rival[0]?.ms ?? Infinity
  let hs = 0
  let rs = 0
  while (hi < student.length || ri < rival.length) {
    if (ht <= rt && hi < student.length) {
      hs = Math.max(0, hs + (student[hi].c ? 1 : -1))
      hi++
      if (hs >= SPEED_RACE_TARGET) return 'W'
      ht = hi < student.length ? ht + student[hi].ms : Infinity
    } else if (ri < rival.length) {
      rs = Math.max(0, rs + (rival[ri].c ? 1 : -1))
      ri++
      if (rs >= SPEED_RACE_TARGET) return 'L'
      rt = ri < rival.length ? rt + rival[ri].ms : Infinity
    } else break
  }
  return hs > rs ? 'W' : rs > hs ? 'L' : 'T'
}
