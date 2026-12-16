import { describe, expect, it } from 'vitest'
import { awardLeaguePoints, closeFinishedWeeks } from '@/lib/rating/leagues-server'
import { LADDERS } from '@/lib/ladders'

interface Member { id: string; leagueId: string; userId: string; ladder: string; weekStart: Date; points: number; wins: number; joinedAt: Date; outcome: string | null; finalRank: number | null }
interface League { id: string; ladder: string; weekStart: Date; division: string; groupNumber: number; closedAt: Date | null }

const LAST = new Date('2026-12-14T00:00:00Z')
/** Sunday 8:05 pm in New York: already Monday 01:05 UTC, before or after a failed cron run. */
const SUNDAY_EVENING = new Date('2026-12-21T01:05:00Z')

function db() {
  const leagues: League[] = [{ id: 'L1', ladder: 'sat', weekStart: LAST, division: 'SILVER', groupNumber: 1, closedAt: null }]
  const members: Member[] = ['maya', 'leo', 'kim', 'ana', 'sam'].map((userId, i) => ({
    id: `m${i}`, leagueId: 'L1', userId, ladder: 'sat', weekStart: LAST, points: 50 - i * 8, wins: 5 - i, joinedAt: LAST, outcome: null, finalRank: null,
  }))
  const tx = {
    $queryRaw: async () => [],
    weeklyLeague: {
      findUnique: async ({ where }: { where: { id: string } }) => leagues.find((l) => l.id === where.id) ?? null,
      findMany: async ({ where }: { where: { closedAt?: null; division?: string; weekStart: Date | { lt: Date } } }) =>
        leagues.filter((l) => ('closedAt' in where ? !l.closedAt && l.weekStart < (where.weekStart as { lt: Date }).lt : l.division === where.division && +l.weekStart === +(where.weekStart as Date)))
          .map((l) => ({ ...l, _count: { members: members.filter((m) => m.leagueId === l.id).length } })),
      create: async ({ data }: { data: Omit<League, 'id' | 'closedAt'> }) => { const l = { ...data, id: `L${leagues.length + 1}`, closedAt: null }; leagues.push(l); return l },
      update: async ({ where, data }: { where: { id: string }; data: Partial<League> }) => Object.assign(leagues.find((l) => l.id === where.id)!, data),
    },
    weeklyLeagueMember: {
      findUnique: async ({ where }: { where: { id?: string; userId_ladder_weekStart?: { userId: string; weekStart: Date } } }) =>
        members.find((m) => (where.id ? m.id === where.id : m.userId === where.userId_ladder_weekStart!.userId && +m.weekStart === +where.userId_ladder_weekStart!.weekStart)) ?? null,
      findFirst: async ({ where }: { where: { userId: string } }) => {
        const m = members.filter((x) => x.userId === where.userId && x.weekStart < new Date('2026-12-21')).at(-1)
        return m ? { ...m, league: leagues.find((l) => l.id === m.leagueId)! } : null
      },
      findMany: async ({ where }: { where: { leagueId: string } }) => members.filter((m) => m.leagueId === where.leagueId).map((m) => ({ ...m })),
      create: async ({ data }: { data: Pick<Member, 'leagueId' | 'userId' | 'ladder' | 'weekStart'> }) => {
        const m: Member = { id: `m${members.length}`, points: 0, wins: 0, joinedAt: SUNDAY_EVENING, outcome: null, finalRank: null, ...data }
        members.push(m)
        return m
      },
      update: async ({ where, data }: { where: { id: string }; data: Partial<Member> }) => {
        if (!('points' in data)) Object.assign(members.find((m) => m.id === where.id)!, data)
      },
    },
  }
  const client = { ...tx, $transaction: async (f: (t: unknown) => unknown) => f(tx) }
  return { leagues, members, tx: tx as never, client: client as never }
}
const play = (tx: never, userId: string) =>
  awardLeaguePoints(tx, { userId, ladder: LADDERS.sat, rating: 1100, won: true, weight: 1, now: SUNDAY_EVENING })

describe('a match on Sunday evening, before last week is closed', () => {
  it('keeps the promotion the player earned, for the whole group', async () => {
    const d = db()
    await play(d.tx, 'maya')
    const now = d.members.find((m) => m.userId === 'maya' && m.weekStart > LAST)!
    expect(d.leagues.find((l) => l.id === now.leagueId)!.division).toBe('GOLD')
    expect(d.members.slice(0, 2).map((m) => [m.finalRank, m.outcome])).toEqual([[1, 'PROMOTED'], [2, 'STAYED']])
    // The job that runs later finds nothing left to do and changes nothing.
    expect(await closeFinishedWeeks(d.client, SUNDAY_EVENING)).toEqual({ groups: 0, members: 0 })
    await play(d.tx, 'leo')
    const leo = d.members.find((m) => m.userId === 'leo' && m.weekStart > LAST)!
    expect(d.leagues.find((l) => l.id === leo.leagueId)!.division).toBe('SILVER')
  })
})
