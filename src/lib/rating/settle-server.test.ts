import { describe, expect, it } from 'vitest'
import { settleOneVsOne, settleTeamMatch } from '@/lib/rating/settle-server'
import { LADDERS } from '@/lib/ladders'

/** A tiny in-memory database where advisory locks are real, so overlap is visible. */
function memoryDb() {
  const ratings = new Map<string, number>()
  const held = new Map<string, Promise<void>>()
  const lockOrder: string[][] = []
  const pause = () => new Promise((r) => setTimeout(r, 1))
  async function transaction(run: (tx: never) => Promise<unknown>) {
    const releases: Array<() => void> = []
    const mine: string[] = []
    lockOrder.push(mine)
    const tx = {
      $queryRaw: async (_s: TemplateStringsArray, key: string) => {
        mine.push(key)
        while (held.has(key)) await held.get(key)
        let release!: () => void
        held.set(key, new Promise<void>((r) => { release = () => { held.delete(key); r() } }))
        releases.push(release)
        return []
      },
      user: { findUnique: async ({ where }: { where: { id: string } }) => ({ id: where.id, email: null, isBot: false, hideFromRankings: true, isDemo: false, birthYear: 2008, competitiveProfile: null }) },
      ladderRating: {
        findMany: async ({ where }: { where: { userId: string } }) => {
          const r = ratings.get(where.userId)
          await pause()
          return r === undefined ? [] : [{ ladder: 'sat', rating: r, matches: 0, ratedToday: 0, ratedDay: null }]
        },
        upsert: async ({ where, update }: { where: { userId_ladder: { userId: string } }; update: { rating: number } }) => {
          await pause()
          ratings.set(where.userId_ladder.userId, update.rating)
        },
      },
      ladderResult: { findMany: async () => [], createMany: async () => ({}) },
      mMRHistory: { create: async () => ({}) },
    }
    try { return await run(tx as never) } finally { releases.reverse().forEach((r) => r()) }
  }
  return { ratings, lockOrder, transaction }
}

describe('two matches settling at once for the same player', () => {
  it('keep both rating changes', async () => {
    const db = memoryDb()
    for (const id of ['star', 'a', 'b']) db.ratings.set(id, 1200)
    const beat = (loser: string, matchId: string) =>
      db.transaction((tx) => settleOneVsOne(tx, {
        source: 'async', ladder: LADDERS.sat, topicSlug: 'sat-math', gameMode: 'ACCURACY_CHALLENGE', matchId,
        winnerId: 'star', p1: { userId: 'star' }, p2: { userId: loser },
      })) as Promise<{ p1: { before: number; after: number; delta: number } }>
    const [m1, m2] = await Promise.all([beat('a', 'm1'), beat('b', 'm2')])
    expect(m1.p1.delta).toBeGreaterThan(0)
    expect(m2.p1.before).toBe(m1.p1.after)
    expect(db.ratings.get('star')).toBe(1200 + m1.p1.delta + m2.p1.delta)
  })
  it('take player locks in one fixed order, so they cannot deadlock', async () => {
    const db = memoryDb()
    await db.transaction((tx) => settleTeamMatch(tx, { ladder: LADDERS.sat, topicSlug: 'sat-math', matchId: 'm', team1: ['d', 'a'], team2: ['c', 'b'], winningTeam: 1 }))
    expect(db.lockOrder[0]).toEqual(['rating:a', 'rating:b', 'rating:c', 'rating:d'])
  })
})

describe('a 2v2 teammate who never answered', () => {
  const settle = async (winningTeam: 1 | 2) => {
    const db = memoryDb()
    for (const id of ['a', 'idle', 'c', 'd']) db.ratings.set(id, 1200)
    return (await db.transaction((tx) => settleTeamMatch(tx, {
      ladder: LADDERS.sat, topicSlug: 'sat-math', matchId: 'm', team1: ['a', 'idle'], team2: ['c', 'd'], winningTeam, answered: { a: 20, idle: 0, c: 9, d: 9 },
    }))) as Map<string, { before: number; after: number; reason: string | null }>
  }
  it('gains nothing from the win their partner earned', async () => {
    const r = await settle(1)
    expect(r.get('idle')).toMatchObject({ before: 1200, after: 1200, reason: 'no-answers' })
    expect(r.get('a')!.after).toBeGreaterThan(1200)
  })
  it('still takes a loss, so leaving is not a way out', async () => {
    expect((await settle(2)).get('idle')!.after).toBeLessThan(1200)
  })
})
