import { describe, expect, it } from 'vitest'
import {
  LEAGUE_GROUP_SIZE,
  chooseGroup,
  closeGroup,
  leaguePoints,
  nextWeekDivision,
  placementDivision,
  shiftDivision,
  weekStartUTC,
} from '@/lib/rating/leagues'
import { openQueueAgeWhere, ratingPreview } from '@/lib/rating/queue-guards'
import { LADDERS } from '@/lib/ladders'

describe('weeks', () => {
  it('start Monday 00:00 UTC', () => {
    expect(weekStartUTC(new Date('2026-12-14T00:00:00Z')).toISOString()).toBe('2026-12-14T00:00:00.000Z') // Monday
    expect(weekStartUTC(new Date('2026-12-20T23:59:59Z')).toISOString()).toBe('2026-12-14T00:00:00.000Z') // Sunday
    expect(weekStartUTC(new Date('2026-12-16T10:00:00Z')).toISOString()).toBe('2026-12-14T00:00:00.000Z')
  })
})

describe('points', () => {
  it('only rated results earn points, scaled by the repeat weight', () => {
    expect(leaguePoints(true, true, 1)).toBe(10)
    expect(leaguePoints(false, true, 1)).toBe(2)
    expect(leaguePoints(null, true, 1)).toBe(5)
    expect(leaguePoints(true, true, 0.5)).toBe(5)
    expect(leaguePoints(true, false, 1)).toBe(0)
  })
})

describe('groups', () => {
  it('fill to ~30 then open a new group', () => {
    expect(chooseGroup([])).toBe(1)
    expect(chooseGroup([{ groupNumber: 1, members: 12 }])).toBe(1)
    expect(chooseGroup([{ groupNumber: 1, members: LEAGUE_GROUP_SIZE }])).toBe(2)
    expect(chooseGroup([{ groupNumber: 1, members: 30 }, { groupNumber: 2, members: 4 }])).toBe(2)
  })
})

describe('promotion and relegation', () => {
  const rows = (pts: number[], wins = 1) => pts.map((p, i) => ({ userId: `u${i}`, points: p, wins, joinedAt: new Date(2026, 0, 1, 0, i) }))

  it('top 20% up, bottom 20% down', () => {
    const closed = closeGroup(rows([100, 90, 80, 70, 60, 50, 40, 30, 20, 10]), 'SILVER')
    expect(closed.filter((r) => r.outcome === 'PROMOTED').map((r) => r.userId)).toEqual(['u0', 'u1'])
    expect(closed.filter((r) => r.outcome === 'RELEGATED').map((r) => r.userId)).toEqual(['u8', 'u9'])
    expect(closed[0].finalRank).toBe(1)
  })

  it('never relegates from Bronze or promotes from Diamond', () => {
    expect(closeGroup(rows([5, 4, 3, 2, 1]), 'BRONZE').some((r) => r.outcome === 'RELEGATED')).toBe(false)
    expect(closeGroup(rows([5, 4, 3, 2, 1]), 'DIAMOND').some((r) => r.outcome === 'PROMOTED')).toBe(false)
  })

  it('nobody moves in a group under five, or up without a win', () => {
    for (const pts of [[2], [50, 10], [50, 40, 30, 20]]) expect(closeGroup(rows(pts), 'GOLD').every((r) => r.outcome === 'STAYED')).toBe(true)
    expect(closeGroup(rows([10, 8, 6, 4, 2], 0), 'BRONZE').every((r) => r.outcome === 'STAYED')).toBe(true)
    expect(closeGroup(rows([50, 8, 6, 4, 2]), 'BRONZE')[0].outcome).toBe('PROMOTED')
  })

  it('next week starts one division over', () => {
    expect(shiftDivision('GOLD', 'PROMOTED')).toBe('PLATINUM')
    expect(shiftDivision('BRONZE', 'RELEGATED')).toBe('BRONZE')
    expect(nextWeekDivision({ division: 'SILVER', outcome: 'RELEGATED' }, 1600, 4)).toBe('BRONZE')
  })

  it('new players place from their rating; Diamond is earned, not placed', () => {
    expect(placementDivision(900, 4)).toBe('BRONZE')
    expect(placementDivision(1050, 4)).toBe('SILVER')
    expect(placementDivision(1500, 4)).toBe('GOLD')
    expect(placementDivision(2600, 6)).toBe('PLATINUM')
    expect(nextWeekDivision(null, 1050, 4)).toBe('SILVER')
  })
})

describe('queue guards', () => {
  it('age filter only when the birth year is known', () => {
    expect(openQueueAgeWhere(null)).toEqual({})
    expect(openQueueAgeWhere(2010)).toEqual({
      user: { OR: [{ birthYear: null }, { birthYear: { gte: 2007, lte: 2013 } }] },
    })
  })
  it('practice play is announced up front', () => {
    expect(ratingPreview(LADDERS['grades-4-8'], true).practicePlay).toBe(true)
    expect(ratingPreview(LADDERS['grades-4-8'], true).note).toMatch(/will not change ratings/)
    expect(ratingPreview(LADDERS.sat, false).note).toBeUndefined()
  })
})
