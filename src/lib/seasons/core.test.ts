import { describe, it, expect } from 'vitest'
import { AP_LADDERS, SEASONS, type SeasonDef } from './config'
import {
  activeSeasons,
  crossesYear,
  daysLeft,
  nextSeason,
  qualifiesForReward,
  seasonById,
  seasonForLadder,
  seasonInstance,
  seasonsEndedBetween,
  seasonsStartedBetween,
  softResetRating,
} from './core'
import { LADDERS } from '@/lib/ladders'
import { getCosmetic, COSMETICS } from '@/lib/cosmetics-catalog'

const d = (iso: string) => new Date(iso)
const byKey = (k: string) => SEASONS.find((s) => s.key === k)!

describe('season windows', () => {
  it('AP May Season runs Mar 1 through May 20 inclusive (UTC)', () => {
    const ap = seasonInstance(byKey('ap-may'), 2027)
    expect(ap.id).toBe('ap-may-2027')
    expect(ap.start.toISOString()).toBe('2027-03-01T00:00:00.000Z')
    expect(ap.end.toISOString()).toBe('2027-05-21T00:00:00.000Z')
    expect(activeSeasons(d('2027-02-28T23:59:59Z')).map((s) => s.key)).not.toContain('ap-may')
    expect(activeSeasons(d('2027-03-01T00:00:00Z')).map((s) => s.key)).toContain('ap-may')
    expect(activeSeasons(d('2027-05-20T23:59:59Z')).map((s) => s.key)).toContain('ap-may')
    expect(activeSeasons(d('2027-05-21T00:00:00Z')).map((s) => s.key)).not.toContain('ap-may')
  })
  it('handles a season that crosses New Year', () => {
    const w = byKey('winter-review')
    expect(crossesYear(w)).toBe(true)
    const dec = activeSeasons(d('2026-12-14T12:00:00Z')).find((s) => s.key === 'winter-review')
    expect(dec?.id).toBe('winter-review-2026')
    const jan = activeSeasons(d('2027-01-05T12:00:00Z')).find((s) => s.key === 'winter-review')
    expect(jan?.id).toBe('winter-review-2026')
    expect(jan?.end.toISOString()).toBe('2027-01-10T00:00:00.000Z')
    expect(activeSeasons(d('2027-01-10T00:00:00Z')).map((s) => s.key)).not.toContain('winter-review')
  })
  it('orders overlapping seasons soonest-ending first and picks per ladder', () => {
    const now = d('2027-03-10T12:00:00Z') // SAT March, ACT Spring, AP May all live
    expect(activeSeasons(now).map((s) => s.key)).toEqual(['sat-march', 'act-spring', 'ap-may'])
    expect(seasonForLadder('sat', now)?.key).toBe('sat-march')
    expect(seasonForLadder('act', now)?.key).toBe('act-spring')
    expect(seasonForLadder('ap-biology', now)?.key).toBe('ap-may')
    expect(seasonForLadder('geometry', now)).toBeNull()
  })
  it('finds the next season and days left', () => {
    expect(nextSeason(d('2027-06-01T00:00:00Z'))?.id).toBe('fall-kickoff-2027')
    const ap = seasonInstance(byKey('ap-may'), 2027)
    expect(daysLeft(ap, d('2027-05-20T12:00:00Z'))).toBe(1)
    expect(daysLeft(ap, d('2027-06-01T00:00:00Z'))).toBe(0)
  })
  it('lists seasons that ended or started in a window (cron work lists)', () => {
    const ended = seasonsEndedBetween(d('2027-05-15T00:00:00Z'), d('2027-05-22T00:00:00Z')).map((s) => s.id)
    expect(ended).toEqual(['ap-may-2027'])
    const started = seasonsStartedBetween(d('2026-11-10T00:00:00Z'), d('2026-11-20T00:00:00Z')).map((s) => s.id)
    expect(started).toEqual(['winter-review-2026'])
  })
  it('parses instance ids', () => {
    expect(seasonById('ap-may-2028')?.start.toISOString()).toBe('2028-03-01T00:00:00.000Z')
    expect(seasonById('nope-2028')).toBeNull()
    expect(seasonById('ap-may')).toBeNull()
  })
  it('a synthetic same-month window works', () => {
    const def: SeasonDef = { key: 't', name: 'T', tagline: '', icon: '', start: { m: 6, d: 1 }, end: { m: 6, d: 30 }, ladders: 'all', rewardCosmeticId: 'x' }
    expect(crossesYear(def)).toBe(false)
    expect(activeSeasons(d('2027-06-15T00:00:00Z'), [def]).map((s) => s.id)).toEqual(['t-2027'])
  })
})

describe('config integrity', () => {
  it('every season ladder exists and every AP ladder is in the AP season', () => {
    for (const s of SEASONS) if (s.ladders !== 'all') for (const l of s.ladders) expect(LADDERS[l], l).toBeDefined()
    const apLadders = Object.keys(LADDERS).filter((id) => id.startsWith('ap-'))
    expect([...AP_LADDERS].sort()).toEqual(apLadders.sort())
  })
  it('every reward is a reward-only cosmetic that the shop does not sell', () => {
    for (const s of SEASONS) {
      const c = getCosmetic(s.rewardCosmeticId)
      expect(c?.rewardOnly, s.rewardCosmeticId).toBe(true)
      expect(COSMETICS.some((x) => x.id === s.rewardCosmeticId)).toBe(false)
    }
  })
})

describe('soft reset and rewards', () => {
  it('pulls ratings halfway to 1000', () => {
    expect(softResetRating(1800)).toBe(1400)
    expect(softResetRating(600)).toBe(800)
    expect(softResetRating(1000)).toBe(1000)
    expect(softResetRating(1801)).toBe(1401)
    expect(softResetRating(2000, 0.25)).toBe(1250)
    expect(softResetRating(NaN)).toBe(1000)
  })
  it('needs 5 matches for the reward', () => {
    expect(qualifiesForReward(4)).toBe(false)
    expect(qualifiesForReward(5)).toBe(true)
  })
})
