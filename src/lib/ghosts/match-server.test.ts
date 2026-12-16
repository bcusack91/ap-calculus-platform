import { beforeEach, describe, expect, it, vi } from 'vitest'

/** Which recorded run a student may be given, and under what name (mocked database). */
type Run = { id: string; userId: string; matchId: string; questionKeys: string[]; answers: unknown[] } & Record<string, unknown>
const h = vi.hoisted(() => ({
  runs: [] as unknown[], mine: [] as Array<{ questionKeys: string[] }>, playedIn: [] as string[],
  runner: {} as Record<string, unknown>, created: null as null | { gameData: Record<string, unknown> }, where: null as null | Record<string, unknown>,
}))
vi.mock('@/lib/prisma', () => ({
  prisma: {
    ghostRun: {
      findMany: async ({ where }: { where: Record<string, unknown> }) => {
        if (typeof where.userId === 'string') return h.mine
        h.where = where
        return h.runs
      },
    },
    competitiveMatch: {
      findMany: async () => h.playedIn.map((id) => ({ id })),
      findUnique: async () => ({ gameData: { questions: [{ question: 'q', options: ['a', 'b'], answerIndex: 1 }] } }),
    },
    user: { findUnique: async () => h.runner },
    $transaction: async (f: (t: unknown) => unknown) =>
      f({
        competitiveMatch: { create: async ({ data }: { data: typeof h.created }) => { h.created = data; return { id: 'new' } } },
        ghostFaced: { create: async () => ({}) },
      }),
  },
}))
vi.mock('@/lib/rating/settle-server', () => ({ practicePlayFor: async () => false, currentLadderRating: async () => 1035 }))
vi.mock('@/lib/ghosts/accounts-server', () => ({ scriptedBotUserId: async () => 'ghostbot' }))

import { createGhostMatch } from '@/lib/ghosts/match-server'

const run = (over: Partial<Run> = {}): Run => ({
  id: 'r1', userId: 'maya', matchId: 'M1', ladder: 'sat', gameMode: 'SPEED_RACE', topicSlug: 'sat-math', ladderRatingAtRun: 1000,
  under13: false, replayable: true, createdAt: new Date('2026-12-15T12:00:00Z'), questionKeys: ['k1', 'k2', 'k3', 'k4', 'k5'],
  answers: Array.from({ length: 5 }, (_, q) => ({ q, c: true, ms: 20_000, t: 'easy', e: 60 })), ...over,
})
const play = () =>
  createGhostMatch({ userId: 'leo', birthYear: 2008, topicSlug: 'sat-math', gameMode: 'SPEED_RACE', ladder: { id: 'sat', label: 'SAT®', tier: 4 } as never, completedTopicSlugs: [], via: 'direct' })

beforeEach(() => {
  Object.assign(h, { runs: [run()], mine: [], playedIn: [], created: null, where: null })
  h.runner = { name: 'Maya Johnson', birthYear: 2008, hideFromRankings: false, avatarData: { seed: 'maya' } }
})

describe('createGhostMatch', () => {
  it('uses a run the student has not seen', async () => {
    expect((await play())?.label).toBe("Maya's run · Tuesday")
    expect(h.where).toMatchObject({ answered: { gte: 5 } })
  })
  it('never a run from a match the student was in', async () => {
    h.playedIn = ['M1']
    expect(await play()).toBeNull()
  })
  it('never the same questions through another student’s run of them', async () => {
    h.mine = [{ questionKeys: ['k1', 'k2', 'zz'] }]
    h.runs = [run({ id: 'r2', userId: 'ana', matchId: 'M2' })]
    expect(await play()).toBeNull()
    // One repeat out of five is ordinary bank overlap.
    h.mine = [{ questionKeys: ['k1', 'zz'] }]
    expect(await play()).not.toBeNull()
  })
  it('never a one-answer run', async () => {
    h.runs = [run({ answers: [{ q: 0, c: true, ms: 20_000, t: 'easy', e: 60 }] })]
    expect(await play()).toBeNull()
  })
  it('does not name or picture a runner who hid from rankings', async () => {
    h.runner = { ...h.runner, hideFromRankings: true }
    expect((await play())?.label).toBe("A student's run · Tuesday")
    expect(h.created!.gameData.aiAvatar).toBeNull()
    expect(JSON.stringify(h.created!.gameData)).not.toContain('Maya')
  })
  it('shows a teacher account by the same rules as anyone', async () => {
    h.runner = { name: 'Jordan Rivera', role: 'TEACHER', birthYear: 2008 }
    expect((await play())?.label).toBe("Jordan's run · Tuesday")
  })
})
