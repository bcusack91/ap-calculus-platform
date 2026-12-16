import { beforeEach, describe, expect, it, vi } from 'vitest'
import { NextRequest } from 'next/server'

/**
 * 2v2 through the real routes with a small in-memory database: who gets
 * paired, what each player's browser is sent, and how a deserted match ends.
 */
type Row = Record<string, unknown>
const h = vi.hoisted(() => ({
  queue: [] as Record<string, unknown>[],
  matches: [] as Record<string, unknown>[],
  users: [] as Record<string, unknown>[],
  pool: null as Record<string, unknown> | null,
  onRowLock: null as null | (() => void),
  me: 'ana',
  seq: 0,
}))

/** The Prisma filters these routes use. */
function hit(row: Row, where: Row = {}): boolean {
  return Object.entries(where).every(([k, c]) => {
    if (k === 'OR') return (c as Row[]).some((w) => hit(row, w))
    const v = row[k]
    if (c === null || typeof c !== 'object' || c instanceof Date) return (v ?? null) === c
    const f = c as Row
    if ('path' in f) {
      const at = (f.path as string[]).reduce<unknown>((o, p) => (o as Row | undefined)?.[p], v)
      return Array.isArray(at) && (f.array_contains as unknown[]).every((x) => at.includes(x))
    }
    if (k === 'player1' || k === 'player2') return hit(h.users.find((u) => u.id === row[`${k}Id`]) ?? {}, f)
    if (k === 'user') return true // age filter, covered by the rating tests
    return ('in' in f ? (f.in as unknown[]).includes(v) : true)
      && ('not' in f ? v !== f.not : true)
      && ('lt' in f ? (v as number) < (f.lt as number) : true)
      && ('lte' in f ? (v as number) <= (f.lte as number) : true)
      && ('gte' in f ? (v as number) >= (f.gte as number) : true)
  })
}

vi.mock('@/lib/prisma', () => {
  const table = (name: 'queue' | 'matches' | 'users') => ({
    findUnique: async ({ where }: { where: Row }) => {
      const r = h[name].find((x) => hit(x, where))
      if (!r) return null
      return name === 'users' ? { ...r, matchmakingEntry: h.queue.find((q) => q.userId === r.id) ?? null } : structuredClone(r)
    },
    findFirst: async ({ where }: { where: Row }) => h[name].filter((x) => hit(x, where)).sort((a, b) => Number(b.startedAt) - Number(a.startedAt))[0] ?? null,
    findMany: async ({ where, take }: { where: Row; take?: number }) => h[name].filter((x) => hit(x, where)).slice(0, take),
    count: async ({ where }: { where: Row }) => h[name].filter((x) => hit(x, where)).length,
    create: async ({ data }: { data: Row }) => {
      const r = { id: `${name}${++h.seq}`, joinedAt: new Date(), poolId: null, ...data }
      if (name === 'queue' && h.queue.some((q) => q.userId === data.userId)) throw Object.assign(new Error('unique'), { code: 'P2002' })
      h[name].push(r)
      return r
    },
    update: async ({ where, data }: { where: Row; data: Row }) => Object.assign(h[name].find((x) => hit(x, where))!, data),
    deleteMany: async ({ where }: { where: Row }) => {
      const before = h[name].length
      h[name] = h[name].filter((x) => !hit(x, where))
      return { count: before - h[name].length }
    },
  })
  const db = {
    matchmakingQueue: table('queue'),
    competitiveMatch: table('matches'),
    user: table('users'),
    classMatchPool: { findUnique: async () => h.pool },
    classroom: { findUnique: async () => ({ teacherId: 'teacher' }) },
    classroomCoTeacher: { findUnique: async () => null },
    classroomMember: { findUnique: async () => ({ isActive: true }) },
    ladderRating: { findUnique: async () => null },
    competitiveProfile: { findUnique: async () => ({ overallMMR: 1000 }) },
    $queryRaw: async (sql: TemplateStringsArray, ...v: unknown[]) => {
      if (!sql.join('').includes('"MatchmakingQueue"')) return []
      h.onRowLock?.()
      h.onRowLock = null
      const ids = (v[0] as { values: string[] }).values
      return h.queue.filter((q) => ids.includes(q.id as string)).map((q) => ({ ...q }))
    },
  }
  return { prisma: { ...db, $transaction: async (f: (t: unknown) => unknown) => f(db) } }
})
vi.mock('@/lib/auth', () => ({ auth: async () => ({ user: { id: h.me, email: `${h.me}@x.test`, role: 'FREE' } }) }))
vi.mock('@/lib/name-gate-server', () => ({ requirePlayableNameByEmail: async () => null }))
vi.mock('@/lib/assignment-autocomplete', () => ({ recordCompetitiveAssignment: async () => {} }))
vi.mock('@/lib/rating/ladder-resolve-server', () => ({ resolveLadder: async () => ({ id: 'sat', label: 'SAT', tier: 1 }) }))
vi.mock('@/lib/bot-pacing-server', () => ({ paceMatchQuestions: async (questions: unknown[]) => ({ questions, pacing: {} }) }))
vi.mock('@/lib/competitive-utils', async (orig) => ({
  ...(await orig<typeof import('@/lib/competitive-utils')>()),
  generateMatchQuestions: async () => Array.from({ length: 5 }, (_, id) => ({ id, question: 'q', options: ['a', 'b', 'c', 'd'], answerIndex: 1, correctAnswer: 'b', explanation: 'because' })),
}))

import { GET as queueGet, POST as queuePost } from '@/app/api/competitive/team-queue/route'
import { GET as matchGet } from '@/app/api/competitive/team-match/[id]/route'
import { POST as answerPost } from '@/app/api/competitive/team-match/[id]/answer/route'
import { POST as practicePost } from '@/app/api/competitive/practice-ai/route'
import { sweepStaleMatchesForUser } from '@/app/api/competitive/_lib/sweep-stale-matches'

const MIN = 60_000
const user = (id: string, over: Row = {}) => ({ id, email: `${id}@x.test`, name: `${id} Smith`, aliasStatus: 'NONE', birthYear: 2008, role: 'FREE', isBot: false, competitiveProfile: { overallMMR: 1000 }, topicProgress: [], ...over })
const wait = (userId: string, over: Row = {}) => ({ id: `q-${userId}`, userId, topicSlug: 'sat-math', mmr: 1000, gameMode: 'TEAM_BATTLE', poolId: null, joinedAt: new Date(), ...over })
const team = (players: string[], answers: Row = {}) => ({ players, score: 3, questionIndices: Object.fromEntries(players.map((p) => [p, 0])), answers })
const battle = (over: Row = {}, gd: Row = {}) => ({
  id: 'm1', status: 'IN_PROGRESS', gameMode: 'TEAM_BATTLE', topicSlug: 'sat-math', poolId: null, winnerId: null,
  player1Id: 'ana', player2Id: 'cy', startedAt: new Date(),
  gameData: { isTeamBattle: true, questions: [{ question: 'q', options: ['a', 'b'], answerIndex: 1, correctAnswer: 'b', explanation: 'x' }], team1: team(['ana', 'ben']), team2: team(['cy', 'dee']), playerMMRs: {}, ...gd },
  ...over,
})
const post = (body: unknown) => new NextRequest('http://x/api', { method: 'POST', body: JSON.stringify(body) })
const ctx = { params: Promise.resolve({ id: 'm1' }) }
const json = async (r: Response) => r.json()
const as = (id: string) => { h.me = id }

beforeEach(() => {
  h.queue = []; h.matches = []; h.pool = null; h.onRowLock = null; h.seq = 0; as('ana')
  h.users = ['ana', 'ben', 'cy', 'dee', 'eli', 'teacher'].map((id) => user(id))
})

describe('the 2v2 queue', () => {
  it('four strangers make one match with four different players', async () => {
    for (const id of ['ana', 'ben', 'cy']) { as(id); expect((await json(await queuePost(post({ topicSlug: 'sat-math' })))).status).toBe('searching') }
    as('dee')
    expect(await json(await queuePost(post({ topicSlug: 'sat-math' })))).toMatchObject({ status: 'matched', isTeamMatch: true })
    expect(h.matches).toHaveLength(1)
    const gd = h.matches[0].gameData as { team1: { players: string[] }; team2: { players: string[] } }
    expect([...gd.team1.players, ...gd.team2.players].sort()).toEqual(['ana', 'ben', 'cy', 'dee'])
    expect(h.queue).toHaveLength(0)
  })
  it('a waiting player who is claimed while they poll is not put in a second match', async () => {
    h.queue = ['ana', 'ben', 'cy', 'dee'].map((id) => wait(id))
    h.onRowLock = () => { h.queue = h.queue.filter((q) => q.userId !== 'ana') } // someone else took Ana
    expect((await json(await queueGet())).status).toBe('in_queue')
    expect(h.matches).toHaveLength(0)
    expect(h.queue).toHaveLength(3)
  })
  it('a partner already in a live 2v2 is sent back to it, not queued again', async () => {
    h.matches = [battle()]
    as('ben') // listed only in gameData
    expect(await json(await queuePost(post({ topicSlug: 'sat-math' })))).toMatchObject({ status: 'matched', matchId: 'm1' })
    expect(await json(await queueGet())).toMatchObject({ status: 'matched', matchId: 'm1' })
    expect(h.queue).toHaveLength(0)
  })
  it('a live 1v1 is named as a 1v1, and a bot game does not block', async () => {
    h.matches = [{ id: 'duel', status: 'IN_PROGRESS', gameMode: 'SPEED_RACE', player1Id: 'ana', player2Id: 'cy', startedAt: new Date(), gameData: {} }]
    expect(await json(await queuePost(post({ topicSlug: 'sat-math' })))).toMatchObject({ matchId: 'duel', isTeamMatch: false })
    h.users.find((u) => u.id === 'cy')!.isBot = true
    expect((await json(await queuePost(post({ topicSlug: 'sat-math' })))).status).toBe('searching')
  })
  it('a row left from another mode or topic is replaced, never paired as a 2v2', async () => {
    h.queue = [wait('ana', { gameMode: 'SPEED_RACE', topicSlug: 'biology' }), ...['ben', 'cy', 'dee'].map((id) => wait(id, { topicSlug: 'biology' }))]
    expect((await json(await queueGet())).status).toBe('not_in_queue')
    expect(h.matches).toHaveLength(0)
    expect((await json(await queuePost(post({ topicSlug: 'sat-math' })))).status).toBe('searching')
    expect(h.queue.filter((q) => q.userId === 'ana')).toMatchObject([{ topicSlug: 'sat-math', gameMode: 'TEAM_BATTLE' }])
  })
})

describe('a 2v2 everyone left', () => {
  const old = () => battle({ startedAt: new Date(Date.now() - 30 * MIN) }, { team1: team(['ana', 'ben'], { ben: [{ at: Date.now() - 12 * MIN }] }) })
  it('is closed with no winner when any of the four looks at it', async () => {
    h.matches = [old()]
    as('dee')
    expect((await json(await matchGet(post(null) as never, ctx))).match).toMatchObject({ status: 'COMPLETED', winnerId: null })
  })
  it('is found for a partner too, so it cannot lock them out', async () => {
    h.matches = [old()]
    expect(await sweepStaleMatchesForUser('ben')).toBe(1)
  })
  it('is left alone while one player is still answering', async () => {
    h.matches = [battle({ startedAt: new Date(Date.now() - 30 * MIN) }, { team2: team(['cy', 'dee'], { dee: [{ at: Date.now() - MIN }] }) })]
    expect((await json(await matchGet(post(null) as never, ctx))).match.status).toBe('IN_PROGRESS')
  })
})

describe('what a player’s browser is sent', () => {
  const get = async (q = '') => matchGet(new NextRequest(`http://x/api${q}`), ctx)
  it('no key, no one else’s answers and no last names during play; outsiders get nothing', async () => {
    h.matches = [battle({}, { team2: team(['cy', 'dee'], { cy: [{ questionIndex: 0, answerIndex: 1, correct: true }] }) })]
    const text = JSON.stringify(await json(await get()))
    for (const bad of ['answerIndex', 'correctAnswer', 'explanation', 'Smith']) expect(text).not.toContain(bad)
    as('eli')
    expect((await get()).status).toBe(403)
  })
  it('the light poll leaves the questions out until the match is over', async () => {
    h.matches = [battle()]
    expect((await json(await get('?light=1'))).match.questions).toBeUndefined()
    h.matches[0].status = 'COMPLETED'
    expect((await json(await get('?light=1'))).match.questions[0].answerIndex).toBe(1)
  })
  it('practice bots are marked as bots, whatever they are called', async () => {
    h.users.push(user('bot', { isBot: true, name: 'Practice bot · Sam', email: 'ai-teammate@studyai.com' }))
    h.matches = [battle({}, { isPracticeMatch: true, team1: team(['ana', 'bot']) })]
    const players = (await json(await get())).match.team1.players
    expect(players.map((p: Row) => !!p.isBot)).toEqual([false, true])
  })
})

describe('answering', () => {
  it('a double click counts once, and nobody can answer for a teammate', async () => {
    h.matches = [battle({}, { questions: Array.from({ length: 3 }, () => ({ options: ['a', 'b'], answerIndex: 1 })) })]
    const go = (b: Row) => answerPost(post(b), ctx)
    expect((await go({ questionIndex: 0, answerIndex: 1, playerId: 'ben' })).status).toBe(200)
    expect((await go({ questionIndex: 0, answerIndex: 1 })).status).toBe(400)
    const t1 = (h.matches[0].gameData as { team1: { score: number; answers: Record<string, unknown[]> } }).team1
    expect(t1.score).toBe(4)
    expect(t1.answers.ana).toHaveLength(1)
    expect(t1.answers.ben).toBeUndefined()
  })
})

describe('practice bots', () => {
  it('starting a bot game leaves the public queue', async () => {
    h.queue = [wait('ana')]
    expect((await practicePost(post({ topicSlug: 'sat-math', gameMode: 'TEAM_BATTLE' }))).status).toBe(200)
    expect(h.queue).toHaveLength(0)
  })
  it('a class match that just paired the player wins over the bot game', async () => {
    h.pool = { id: 'p1', status: 'OPEN', classroomId: 'c', matchTopicSlug: 'sat-math', gameMode: 'TEAM_BATTLE' }
    h.matches = [battle({ poolId: 'p1' })]
    as('ben')
    expect(await json(await practicePost(post({ poolId: 'p1' })))).toEqual({ status: 'matched', matchId: 'm1', isTeamMatch: true })
    expect(h.matches).toHaveLength(1)
  })
  it('refuses a made-up mode', async () => {
    expect((await practicePost(post({ topicSlug: 'sat-math', gameMode: 'NOPE' }))).status).toBe(400)
  })
})
