import { describe, expect, it } from 'vitest'
import { LADDERS, TIER_CEILINGS, ladderForTopic, pickCompositeLadder, ladderForCourseKey } from '@/lib/ladders'
import {
  ABOVE_CEILING_FACTOR,
  CEILING_BAND,
  DAILY_RATED_CAP,
  agesCompatible,
  accuracyPercent,
  ceilingMultiplier,
  computeHeadline,
  computeRatedOutcome,
  detectWinTrading,
  highestEstablishedTier,
  isPracticePlayFor,
  nextAverageAccuracy,
  ratedTodayAsOf,
  repeatOpponentWeight,
  startingLadderRating,
  utcDayKey,
  type LadderStanding,
  type PairResult,
  type PlayerRatingState,
} from '@/lib/rating/core'

const NOW = new Date('2026-12-14T15:00:00Z')
const hoursAgo = (h: number) => new Date(NOW.getTime() - h * 3600_000)

function player(userId: string, rating: number, extra: Partial<PlayerRatingState> = {}): PlayerRatingState {
  return { userId, rating, ladderMatches: 40, ratedToday: 0, highestEstablishedTier: 0, ...extra }
}

describe('ladders', () => {
  it('maps courses to the owner tier table', () => {
    expect(ladderForTopic('ap-calculus-bc').tier).toBe(5)
    expect(ladderForTopic('ap-calculus-ab').tier).toBe(4)
    expect(ladderForTopic('ap-physics-c-mech').id).toBe('ap-physics-c')
    expect(ladderForTopic('ap-physics-c-em').id).toBe('ap-physics-c')
    expect(ladderForTopic('ochem').id).toBe('organic-chemistry')
    expect(ladderForTopic('ochem').tier).toBe(5)
    expect(ladderForTopic('mcat').tier).toBe(6)
    expect(ladderForTopic('sat-math').id).toBe('sat')
    expect(ladderForTopic('act-reading').id).toBe('act')
    expect(ladderForTopic('asvab').tier).toBe(3)
    expect(ladderForTopic('algebra-2').tier).toBe(3)
    expect(ladderForTopic('geometry').tier).toBe(2)
    expect(ladderForTopic('algebra-1').tier).toBe(2)
    expect(ladderForTopic('negative-numbers-grade6').id).toBe('grades-4-8')
    expect(ladderForTopic('negative-numbers-grade6').tier).toBe(1)
    expect(ladderForTopic('pre-algebra-ratios').id).toBe('pre-algebra')
    expect(ladderForTopic('psat-math').id).toBe('psat')
  })

  it('uses the stored pace course key when given', () => {
    expect(ladderForTopic('power-rule', 'ap-calculus-bc').id).toBe('ap-calculus-bc')
    expect(ladderForCourseKey('unknown').id).toBe('general')
  })

  it('a composite mix takes the majority ladder, ties to the lower tier', () => {
    expect(pickCompositeLadder([LADDERS['ap-calculus-bc'], LADDERS['grades-4-8']]).id).toBe('grades-4-8')
    expect(pickCompositeLadder([LADDERS['ap-calculus-bc'], LADDERS['ap-calculus-bc'], LADDERS['grades-4-8']]).id).toBe('ap-calculus-bc')
    expect(ladderForTopic('multi:ap-calculus-bc,negative-numbers-grade6').id).toBe('grades-4-8')
  })

  it('has the tunable ceilings from the plan', () => {
    expect(TIER_CEILINGS).toEqual({ 1: 1300, 2: 1500, 3: 1700, 4: 2100, 5: 2400, 6: 2600 })
  })
})

describe('tier ceilings', () => {
  it('full gains below, x0.25 in the band, 0 beyond', () => {
    expect(ceilingMultiplier(1299, 1)).toBe(1)
    expect(ceilingMultiplier(1300, 1)).toBe(ABOVE_CEILING_FACTOR)
    expect(ceilingMultiplier(1300 + CEILING_BAND - 1, 1)).toBe(ABOVE_CEILING_FACTOR)
    expect(ceilingMultiplier(1300 + CEILING_BAND, 1)).toBe(0)
  })

  it('shrinks wins but never losses above the ceiling', () => {
    const ladder = LADDERS['grades-4-8']
    const win = computeRatedOutcome({ ladder, a: player('a', 1350), b: player('b', 1350), winnerId: 'a', pairHistory: [], now: NOW })
    expect(win.a.delta).toBe(Math.round(24 * 0.5 * ABOVE_CEILING_FACTOR))
    expect(win.a.reason).toBe('ceiling')
    expect(win.b.delta).toBe(-12)
    const capped = computeRatedOutcome({ ladder, a: player('a', 1400), b: player('b', 1400), winnerId: 'a', pairHistory: [], now: NOW })
    expect(capped.a.delta).toBe(0)
    expect(capped.a.rated).toBe(true)
  })

  it('a new ladder starts at the headline but never above the ceiling', () => {
    expect(startingLadderRating(1800, 1)).toBe(1300)
    expect(startingLadderRating(1100, 4)).toBe(1100)
    expect(startingLadderRating(null, 4)).toBe(1000)
  })
})

describe('practice play', () => {
  it('is practice when the highest established tier is 2+ above', () => {
    expect(isPracticePlayFor(5, 3)).toBe(true)
    expect(isPracticePlayFor(5, 4)).toBe(false)
    expect(isPracticePlayFor(0, 1)).toBe(false)
  })

  it('only established ladders (5+ matches) count', () => {
    expect(highestEstablishedTier([{ tier: 5, matches: 4 }, { tier: 2, matches: 9 }])).toBe(2)
    expect(highestEstablishedTier([{ tier: 5, matches: 5 }])).toBe(5)
  })

  it('makes the match unrated for BOTH players', () => {
    const out = computeRatedOutcome({
      ladder: LADDERS['grades-4-8'],
      a: player('bc', 1100, { highestEstablishedTier: 5 }),
      b: player('kid', 1100),
      winnerId: 'bc',
      pairHistory: [],
      now: NOW,
    })
    expect(out.matchReason).toBe('practice-play')
    expect(out.a.delta).toBe(0)
    expect(out.b.delta).toBe(0)
    expect(out.a.rated).toBe(false)
    expect(out.b.rated).toBe(false)
  })
})

describe('repeat-opponent discount', () => {
  const rated = (h: number): PairResult => ({ at: hoursAgo(h), winnerId: 'a', rated: true })
  it('100% then 50% then 25% then 0 within 24 h', () => {
    expect(repeatOpponentWeight([], NOW)).toBe(1)
    expect(repeatOpponentWeight([rated(1)], NOW)).toBe(0.5)
    expect(repeatOpponentWeight([rated(1), rated(2)], NOW)).toBe(0.25)
    expect(repeatOpponentWeight([rated(1), rated(2), rated(3)], NOW)).toBe(0)
    expect(repeatOpponentWeight([rated(1), rated(2), rated(3), rated(4)], NOW)).toBe(0)
  })
  it('older than 24 h and unrated results do not count', () => {
    expect(repeatOpponentWeight([rated(25), rated(30)], NOW)).toBe(1)
    expect(repeatOpponentWeight([{ at: hoursAgo(1), winnerId: 'a', rated: false }], NOW)).toBe(1)
  })
  it('scales the Elo change', () => {
    const ladder = LADDERS['sat']
    const full = computeRatedOutcome({ ladder, a: player('a', 1200), b: player('b', 1200), winnerId: 'a', pairHistory: [], now: NOW })
    const half = computeRatedOutcome({ ladder, a: player('a', 1200), b: player('b', 1200), winnerId: 'a', pairHistory: [rated(2)], now: NOW })
    const none = computeRatedOutcome({ ladder, a: player('a', 1200), b: player('b', 1200), winnerId: 'a', pairHistory: [rated(1), rated(2), rated(3)], now: NOW })
    expect(full.a.delta).toBe(12)
    expect(half.a.delta).toBe(6)
    expect(none.a.delta).toBe(0)
    expect(none.matchReason).toBe('repeat-opponent')
  })
})

describe('daily cap', () => {
  it('stops rating a player at 25 per ladder per day, the opponent still moves', () => {
    const out = computeRatedOutcome({
      ladder: LADDERS['sat'],
      a: player('a', 1200, { ratedToday: DAILY_RATED_CAP }),
      b: player('b', 1200, { ratedToday: 3 }),
      winnerId: 'a',
      pairHistory: [],
      now: NOW,
    })
    expect(out.a.reason).toBe('daily-cap')
    expect(out.a.delta).toBe(0)
    expect(out.b.delta).toBe(-12)
  })
  it('the counter resets on a new UTC day', () => {
    expect(ratedTodayAsOf(25, utcDayKey(NOW), NOW)).toBe(25)
    expect(ratedTodayAsOf(25, '2026-12-13', NOW)).toBe(0)
  })
})

describe('win-trading', () => {
  const series = (winners: string[], spacingH = 10): PairResult[] =>
    winners.map((w, i) => ({ at: hoursAgo((winners.length - i) * spacingH), winnerId: w, rated: true }))
  it('flags 7+ alternating results in 7 days', () => {
    expect(detectWinTrading(series(['a', 'b', 'a', 'b', 'a', 'b', 'a']), NOW)).toBe(true)
  })
  it('does not flag 6 results, or a lopsided series', () => {
    expect(detectWinTrading(series(['a', 'b', 'a', 'b', 'a', 'b']), NOW)).toBe(false)
    expect(detectWinTrading(series(['a', 'a', 'a', 'b', 'a', 'a', 'b', 'a']), NOW)).toBe(false)
  })
  it('ignores results older than 7 days', () => {
    expect(detectWinTrading(series(['a', 'b', 'a', 'b', 'a', 'b', 'a'], 30), NOW)).toBe(false)
  })
  it('makes further results unrated for both', () => {
    const out = computeRatedOutcome({
      ladder: LADDERS['ap-biology'],
      a: player('a', 1200),
      b: player('b', 1200),
      winnerId: 'b',
      pairHistory: series(['a', 'b', 'a', 'b', 'a', 'b', 'a'], 20),
      now: NOW,
    })
    expect(out.matchReason).toBe('win-trading')
    expect(out.b.delta).toBe(0)
  })
})

describe('age gap (open queue)', () => {
  it('allows up to 3 years apart and unknown birth years', () => {
    expect(agesCompatible(2010, 2013)).toBe(true)
    expect(agesCompatible(2008, 2013)).toBe(false)
    expect(agesCompatible(null, 2013)).toBe(true)
  })
})

describe('headline rating', () => {
  it('is the tier-weighted mean of established ladders only', () => {
    const s: LadderStanding[] = [
      { ladder: 'ap-calculus-bc', tier: 5, rating: 1600, matches: 20 },
      { ladder: 'grades-4-8', tier: 1, rating: 1300, matches: 50 },
      { ladder: 'mcat', tier: 6, rating: 2000, matches: 2 },
    ]
    // (1600*1.25 + 1300*0.25) / 1.5
    expect(computeHeadline(s, 1000)).toBe(Math.round((1600 * 1.25 + 1300 * 0.25) / 1.5))
  })
  it('keeps the current headline until a ladder is established', () => {
    expect(computeHeadline([{ ladder: 'sat', tier: 4, rating: 1500, matches: 4 }], 1180)).toBe(1180)
  })
})

describe('accuracy', () => {
  it('keeps a running mean as a fraction', () => {
    expect(nextAverageAccuracy(0, 0, 0.8)).toBeCloseTo(0.8)
    expect(nextAverageAccuracy(0.8, 1, 0.6)).toBeCloseTo(0.7)
    expect(nextAverageAccuracy(80, 1, 0.6)).toBeCloseTo(0.7) // legacy percent normalised
  })
  it('displays as a whole percentage', () => {
    expect(accuracyPercent(0.734)).toBe(73)
    expect(accuracyPercent(73.4)).toBe(73)
    expect(accuracyPercent(0)).toBe(0)
  })
})

/**
 * Plan E12 check: "a simulated BC student farming Grade 8: after 200 easy-
 * ladder wins, the headline rises by no more than the tier allows, and by 0
 * once the gap rule applies."
 */
describe('simulation: BC student farms Grade 8 for 200 wins', () => {
  type Ladder = { tier: 1 | 5; rating: number; matches: number; ratedDay: string; ratedToday: number }

  function farm(bc: Ladder, g8: Ladder, opts: { wins: number; perDay: number; opponents: number }) {
    let rated = 0
    const history = new Map<string, PairResult[]>()
    for (let i = 0; i < opts.wins; i++) {
      const day = Math.floor(i / opts.perDay)
      const now = new Date(Date.UTC(2026, 11, 1 + day, 12, i % opts.perDay))
      const oppId = `kid${i % opts.opponents}`
      const past = history.get(oppId) ?? []
      const out = computeRatedOutcome({
        ladder: LADDERS['grades-4-8'],
        a: {
          userId: 'bc',
          rating: g8.rating,
          ladderMatches: g8.matches,
          ratedToday: ratedTodayAsOf(g8.ratedToday, g8.ratedDay, now),
          highestEstablishedTier: highestEstablishedTier([
            { tier: bc.tier, matches: bc.matches },
            { tier: g8.tier, matches: g8.matches },
          ]),
        },
        // An 8th grader at the same visible number: every win "pays full value" under the old system.
        b: player(oppId, g8.rating, { ladderMatches: 20 }),
        winnerId: 'bc',
        pairHistory: past,
        now,
      })
      past.push({ at: now, winnerId: 'bc', rated: out.a.rated && out.a.weight > 0 })
      history.set(oppId, past)
      if (out.a.rated) {
        rated++
        g8.matches++
        g8.ratedToday = ratedTodayAsOf(g8.ratedToday, g8.ratedDay, now) + 1
        g8.ratedDay = utcDayKey(now)
      }
      g8.rating = out.a.after
    }
    return rated
  }

  it('with BC established, all 200 wins are practice play: headline +0', () => {
    const bc: Ladder = { tier: 5, rating: 1450, matches: 30, ratedDay: '', ratedToday: 0 }
    const g8: Ladder = { tier: 1, rating: startingLadderRating(1450, 1), matches: 0, ratedDay: '', ratedToday: 0 }
    const before = computeHeadline([{ ladder: 'bc', tier: 5, rating: bc.rating, matches: bc.matches }], 1450)
    const rated = farm(bc, g8, { wins: 200, perDay: 40, opponents: 50 })
    const after = computeHeadline(
      [
        { ladder: 'bc', tier: 5, rating: bc.rating, matches: bc.matches },
        { ladder: 'g8', tier: 1, rating: g8.rating, matches: g8.matches },
      ],
      before,
    )
    expect(rated).toBe(0)
    expect(after).toBe(before)
  })

  it('a brand-new account farming Grade 8 tops out near the tier ceiling', () => {
    const bc: Ladder = { tier: 5, rating: 1000, matches: 0, ratedDay: '', ratedToday: 0 }
    const g8: Ladder = { tier: 1, rating: 1000, matches: 0, ratedDay: '', ratedToday: 0 }
    const rated = farm(bc, g8, { wins: 200, perDay: 40, opponents: 50 })
    // Daily cap: 25 of each 40-win day are rated (5 days → 125 max).
    expect(rated).toBeLessThanOrEqual(125)
    expect(g8.rating).toBeLessThanOrEqual(TIER_CEILINGS[1] + CEILING_BAND)
    const headline = computeHeadline([{ ladder: 'g8', tier: 1, rating: g8.rating, matches: g8.matches }], 1000)
    expect(headline).toBeLessThanOrEqual(TIER_CEILINGS[1] + CEILING_BAND)
  })

  it('farming one opponent over and over stops paying within the day', () => {
    const bc: Ladder = { tier: 5, rating: 1000, matches: 0, ratedDay: '', ratedToday: 0 }
    const g8: Ladder = { tier: 1, rating: 1000, matches: 0, ratedDay: '', ratedToday: 0 }
    const start = g8.rating
    farm(bc, g8, { wins: 20, perDay: 20, opponents: 1 })
    // 100% + 50% + 25% of one win, then nothing.
    expect(g8.rating - start).toBeLessThan(40)
  })
})
