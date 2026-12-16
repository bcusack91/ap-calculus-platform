/** The 1v1 queue: leftovers from a 2v2 search, and never two matches for one player (2026-12-16). */
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { NextRequest } from 'next/server'

type Row = { id: string; userId: string; topicSlug: string; gameMode: string; poolId: string | null; mmr: number; tier: string | null; joinedAt: Date }
const h = vi.hoisted(() => ({ rows: [] as Row[], matches: [] as Record<string, unknown>[], claimedMeanwhile: null as string | null, team: null as { id: string } | null }))
vi.mock('@/lib/auth', () => ({ auth: async () => ({ user: { id: 'me', email: 'me@x.com' } }) }))
vi.mock('@/lib/name-gate-server', () => ({ requirePlayableNameByEmail: async () => null }))
vi.mock('../_lib/sweep-stale-matches', () => ({ sweepStaleMatchesForUser: async () => 0 }))
vi.mock('@/lib/team-match-live', () => ({ liveTeamMatchFor: async () => h.team }))
vi.mock('@/lib/rating/ladder-resolve-server', () => ({ resolveLadder: async () => ({ id: 'sat', label: 'SAT', tier: 4 }) }))
vi.mock('@/lib/rating/settle-server', () => ({ currentLadderRating: async () => 1000, practicePlayFor: async () => false }))
vi.mock('@/lib/ghosts/match-server', () => ({ startQueueFallback: async () => null }))
vi.mock('@/lib/bot-pacing-server', () => ({ paceMatchQuestions: async (questions: unknown) => ({ questions, pacing: {} }) }))
vi.mock('@/lib/competitive-utils', () => ({ generateMatchQuestions: async () => [{}], matchQuestionCount: () => 40 }))
vi.mock('@/lib/prisma', () => {
  const find = (where: { topicSlug?: string; gameMode?: string; userId?: { not: string } }) => h.rows.find((r) => !r.poolId && r.topicSlug === where.topicSlug && r.gameMode === where.gameMode && r.userId !== where.userId?.not) ?? null
  const tx = {
    matchmakingQueue: {
      findFirst: async ({ where }: { where: never }) => find(where),
      delete: async ({ where }: { where: { id: string } }) => { h.rows = h.rows.filter((r) => r.id !== where.id) },
      deleteMany: async ({ where }: { where: { id?: string; joinedAt?: unknown } }) => { if (where.id) h.rows = h.rows.filter((r) => r.id !== where.id) },
      create: async ({ data }: { data: Partial<Row> }) => { h.rows.push({ id: `q${h.rows.length}`, poolId: null, joinedAt: new Date(), ...data } as Row) },
      count: async () => h.rows.length,
    },
    competitiveMatch: { findFirst: async () => null, create: async ({ data }: { data: Record<string, unknown> }) => { h.matches.push(data); return { id: 'new' } } },
    $queryRaw: async (_s: TemplateStringsArray, ...ids: string[]) => {
      if (h.claimedMeanwhile) h.rows = h.rows.filter((r) => r.id !== h.claimedMeanwhile)
      return h.rows.filter((r) => ids.includes(r.id))
    },
  }
  return { prisma: { ...tx, $transaction: async (f: (t: typeof tx) => unknown) => f(tx), user: { findUnique: async () => ({ id: 'me', birthYear: null, competitiveProfile: {}, topicProgress: [], matchmakingEntry: h.rows.find((r) => r.userId === 'me') ?? null }) } } }
})
import { GET, POST } from '../queue/route'

const row = (id: string, userId: string, over: Partial<Row> = {}): Row => ({ id, userId, topicSlug: 'sat-agreement', gameMode: 'SPEED_RACE', poolId: null, mmr: 1000, tier: null, joinedAt: new Date(), ...over })
const join = async () => (await POST(new NextRequest('http://x', { method: 'POST', body: JSON.stringify({ topicSlug: 'sat-agreement', gameMode: 'SPEED_RACE' }) }))).json()
beforeEach(() => { h.rows = []; h.matches = []; h.claimedMeanwhile = null; h.team = null })

describe('a search left over from a 2v2', () => {
  it('is replaced when the player asks for a 1v1', async () => {
    h.rows = [row('mine', 'me', { gameMode: 'TEAM_BATTLE' })]
    expect((await join()).status).toBe('searching')
    expect(h.rows.map((r) => r.gameMode)).toEqual(['SPEED_RACE'])
  })
  it('is never paired as a 1v1', async () => {
    h.rows = [row('mine', 'me', { gameMode: 'TEAM_BATTLE' }), row('other', 'kim', { gameMode: 'TEAM_BATTLE' })]
    expect((await (await GET()).json()).status).toBe('not_in_queue')
    expect(h.matches).toHaveLength(0)
  })
})

describe('one match at a time', () => {
  it('a player someone has just claimed does not claim somebody else', async () => {
    h.rows = [row('mine', 'me'), row('other', 'kim')]
    h.claimedMeanwhile = 'mine'
    expect((await (await GET()).json()).status).not.toBe('matched')
    expect(h.matches).toHaveLength(0)
    expect(h.rows.map((r) => r.id)).toEqual(['other'])
  })
  it('pairs two waiting players otherwise', async () => {
    h.rows = [row('mine', 'me'), row('other', 'kim')]
    expect((await (await GET()).json()).status).toBe('matched')
    expect(h.rows).toHaveLength(0)
  })
  it('a 2v2 partner is sent back to the 2v2', async () => {
    h.team = { id: 't1' }
    expect(await join()).toMatchObject({ status: 'matched', matchId: 't1', isTeamMatch: true })
  })
})
