import { beforeEach, describe, expect, it, vi } from 'vitest'

const h = vi.hoisted(() => ({ rows: [] as unknown[], profile: {} as Record<string, unknown>, rewardExists: false, given: [] as unknown[], notified: 0 }))
vi.mock('@/lib/social-notify/server', () => ({ recordInApp: async () => { h.notified++ } }))
vi.mock('@/lib/prisma', async () => {
  const { Prisma } = await import('@prisma/client')
  const competitiveProfile = {
    findUnique: async () => ({ id: 'p', cosmetics: null }),
    update: async ({ data }: { data: unknown }) => { h.given.push(data) },
  }
  return {
    prisma: {
      ladderResult: { groupBy: async () => h.rows },
      seasonRun: { findUnique: async () => null, upsert: async () => ({}) },
      user: { findMany: async () => [{ id: 'maya' }] },
      seasonReward: {
        create: async () => {
          if (h.rewardExists) throw new Prisma.PrismaClientKnownRequestError('dup', { code: 'P2002', clientVersion: 'x' })
        },
      },
      competitiveProfile,
      $transaction: async (f: (t: unknown) => unknown) => f({ competitiveProfile }),
    },
  }
})

import { grantSeasonRewards } from '@/lib/seasons/server'
import { seasonsEndedBetween } from '@/lib/seasons/core'
import { SEASON_REWARD_MIN_MATCHES } from '@/lib/seasons/config'

const season = seasonsEndedBetween(new Date('2025-01-01'), new Date('2027-12-31'))[0]
const after = new Date(season.end.getTime() + 86_400_000)
/** Ledger groups: a 2v2 writes two rows for one match. */
const matches = (n: number, rowsEach: number) => Array.from({ length: n }, (_, i) => ({ userId: 'maya', matchId: `m${i}`, asyncChallengeId: null, _count: { _all: rowsEach } }))

beforeEach(() => Object.assign(h, { rows: [], rewardExists: false, given: [], notified: 0 }))

describe('season rewards', () => {
  it('count a 2v2 once', async () => {
    h.rows = matches(SEASON_REWARD_MIN_MATCHES - 1, 2)
    expect((await grantSeasonRewards(season.id, after)).granted).toBe(0)
    h.rows = matches(SEASON_REWARD_MIN_MATCHES, 2)
    expect((await grantSeasonRewards(season.id, after)).granted).toBe(1)
  })
  it('are delivered on a later run when the first stopped halfway, without a second notice', async () => {
    h.rows = matches(SEASON_REWARD_MIN_MATCHES, 1)
    h.rewardExists = true
    await grantSeasonRewards(season.id, after)
    expect(h.given).toHaveLength(1)
    expect(h.notified).toBe(0)
  })
})
