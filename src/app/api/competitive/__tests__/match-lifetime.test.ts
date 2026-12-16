import { beforeEach, describe, expect, it, vi } from 'vitest'

/**
 * Match lifetime, through the real routes with a mocked database:
 *  - a long match that is still being played is never ended by the sweep;
 *  - an abandoned one still is, and a ghost's win is settled, not voided;
 *  - the opponent's answers are not sent until the match is over;
 *  - /complete keeps an answer that lands while it runs.
 */
const h = vi.hoisted(() => ({
  row: {} as Record<string, unknown>,
  onLock: null as null | (() => void),
  settle: vi.fn(),
  userId: 'leo',
}))

vi.mock('@/lib/prisma', () => {
  const competitiveMatch = {
    findUnique: async () => structuredClone(h.row),
    findMany: async () => [{ id: 'm' }],
    update: async ({ data }: { data: Record<string, unknown> }) => Object.assign(h.row, data),
  }
  const tx = {
    competitiveMatch,
    $queryRaw: async () => {
      h.onLock?.()
      h.onLock = null
      return []
    },
  }
  return { prisma: { competitiveMatch, $transaction: async (f: (t: unknown) => unknown) => f(tx) } }
})
vi.mock('@/lib/auth', () => ({ auth: async () => ({ user: { id: h.userId } }) }))
vi.mock('@/lib/assignment-autocomplete', () => ({ recordCompetitiveAssignment: async () => {} }))
vi.mock('@/lib/ghosts/record-server', () => ({ recordMatchRuns: async () => 0 }))
vi.mock('@/lib/rating/settle-server', () => ({ settleLiveMatch: h.settle, unratedReasonText: () => null }))

import { GET } from '@/app/api/competitive/match/[id]/route'
import { POST as COMPLETE } from '@/app/api/competitive/match/[id]/complete/route'
import { isMatchAbandoned, sweepStaleMatchesForUser } from '@/app/api/competitive/_lib/sweep-stale-matches'

const MIN = 60_000
const user = (id: string) => ({ id, name: `${id} Smith`, alias: null, aliasStatus: 'NONE', nameFlagged: false, birthYear: 2008, role: 'FREE', isBot: false, email: `${id}@x.test`, avatarData: null })
const questions = Array.from({ length: 20 }, () => ({ question: 'q', options: ['a', 'b', 'c', 'd'], answerIndex: 1 }))
const ans = (n: number, agoMs: number, correct = true) =>
  Array.from({ length: n }, (_, i) => ({ questionIndex: i, answerIndex: correct ? 1 : 0, correct, at: Date.now() - agoMs - (n - 1 - i) * 1000 }))

function match(over: Record<string, unknown>, gameData: Record<string, unknown> = {}) {
  h.row = {
    id: 'm', status: 'IN_PROGRESS', startedAt: new Date(Date.now() - 20 * MIN), completedAt: null,
    player1Id: 'leo', player2Id: 'maya', player1: user('leo'), player2: user('maya'),
    gameMode: 'ACCURACY_CHALLENGE', topicSlug: 'ap-calculus-ab', poolId: null,
    player1Score: 0, player2Score: 0, player1MMRBefore: 1000, player2MMRBefore: 1000, player1MMRAfter: 1000, player2MMRAfter: 1000,
    winnerId: null, gameData: { timeLimitSeconds: 2400, questions, ...gameData }, ...over,
  }
}
const ctx = { params: Promise.resolve({ id: 'm' }) }
const get = async () => (await (await GET(new Request('http://x') as never, ctx)).json()).match

beforeEach(() => {
  h.userId = 'leo'
  h.onLock = null
  h.settle.mockReset()
  h.settle.mockResolvedValue({ player1MMRBefore: 1000, player1MMRAfter: 988, player2MMRBefore: 1000, player2MMRAfter: 1012, ladder: null, p1Reason: null, p2Reason: null, unratedReason: null })
})

describe('a match that is still being played', () => {
  it('a 40-minute Accuracy match goes on past 15 minutes', async () => {
    match({ player1Score: 9, player2Score: 3 }, { player1Answers: ans(9, 2000), player2Answers: ans(5, 60_000) })
    expect((await get()).status).toBe('IN_PROGRESS')
    expect(await sweepStaleMatchesForUser('leo')).toBe(0)
    expect(h.row.status).toBe('IN_PROGRESS')
  })
  it('so does a Speed Race with a recent answer, however old', async () => {
    match({ gameMode: 'SPEED_RACE', startedAt: new Date(Date.now() - 50 * MIN) }, { player2Answers: ans(12, 9 * MIN) })
    expect((await get()).status).toBe('IN_PROGRESS')
  })
  it('and a 2v2, whose answers are kept per player', () => {
    match({ gameMode: 'TEAM_BATTLE', startedAt: new Date(Date.now() - 50 * MIN) }, { team2: { answers: { kim: ans(3, MIN) } } })
    expect(isMatchAbandoned(h.row as never)).toBe(false)
    match({ gameMode: 'TEAM_BATTLE', startedAt: new Date(Date.now() - 50 * MIN) }, { team2: { answers: { kim: ans(3, 11 * MIN) } } })
    expect(isMatchAbandoned(h.row as never)).toBe(true)
  })
  it('a player who finished every question keeps the match open until the clock ends', () => {
    match({ startedAt: new Date(Date.now() - 35 * MIN) }, { player1Answers: ans(20, 20 * MIN) })
    expect(isMatchAbandoned(h.row as never)).toBe(false)
  })
})

describe('an abandoned match is still cleaned up', () => {
  it.each([
    ['Speed Race', { gameMode: 'SPEED_RACE' }, { player1Answers: ans(4, 12 * MIN) }],
    ['Speed Race nobody answered', { gameMode: 'SPEED_RACE' }, {}],
    ['Accuracy match past its clock', { startedAt: new Date(Date.now() - 55 * MIN) }, { player1Answers: ans(4, 30 * MIN) }],
    ['Accuracy match both players left', {}, { player1Answers: ans(2, 16 * MIN) }],
  ])('%s', async (_n, over, gd) => {
    match(over, gd)
    expect(await sweepStaleMatchesForUser('leo')).toBe(1)
    expect(h.row).toMatchObject({ status: 'COMPLETED', winnerId: null })
    expect(h.settle).not.toHaveBeenCalled()
  })
})

describe('leaving a ghost match is not a way out of a loss', () => {
  const scripted = (n: number, ms: number) => ({ kind: 'ghost', slot: 'player2', runnerId: 'ana', answers: Array.from({ length: n }, () => ({ c: true, ms })) })
  it('the ghost reached 10 while the student was away: settled as a loss', async () => {
    match({ gameMode: 'SPEED_RACE', player1Score: 2 }, { player1Answers: ans(2, 18 * MIN), scripted: scripted(80, 30_000) })
    expect(await sweepStaleMatchesForUser('leo')).toBe(1)
    expect(h.row).toMatchObject({ status: 'COMPLETED', winnerId: 'maya', player2Score: 10 })
    expect(h.settle).toHaveBeenCalledTimes(1)
  })
  it('a slow ghost plays its run out now', async () => {
    match({ gameMode: 'SPEED_RACE', player1Score: 2 }, { player1Answers: ans(2, 18 * MIN), scripted: scripted(80, 4 * MIN) })
    expect(await sweepStaleMatchesForUser('leo')).toBe(1)
    expect(h.row).toMatchObject({ status: 'COMPLETED', winnerId: 'maya' })
  })
  it('a student who is still answering a slow ghost is left alone', async () => {
    match({ gameMode: 'SPEED_RACE', player1Score: 2 }, { player1Answers: ans(2, MIN), scripted: scripted(80, 4 * MIN) })
    await sweepStaleMatchesForUser('leo')
    expect(h.row.status).toBe('IN_PROGRESS')
    expect(h.settle).not.toHaveBeenCalled()
  })
})

describe('the opponent’s answers during play', () => {
  const gd = { player1Answers: ans(3, 5000), player2Answers: ans(5, 5000) }
  it.each([['leo', 'player1Answers', 'player2Answers'], ['maya', 'player2Answers', 'player1Answers']])('%s gets a count, not the answers', async (viewer, mine, theirs) => {
    h.userId = viewer
    match({ startedAt: new Date() }, gd)
    const m = await get()
    expect(m.gameData[mine]).toHaveLength(gd[mine as 'player1Answers'].length)
    expect(m.gameData[theirs]).toBeUndefined()
    expect([m.player1AnswerCount, m.player2AnswerCount]).toEqual([3, 5])
    expect(JSON.stringify(m.questions)).not.toContain('answerIndex')
  })
  it('both lists come with the result, and practice bots keep theirs', async () => {
    match({ status: 'COMPLETED' }, gd)
    expect((await get()).gameData.player2Answers).toHaveLength(5)
    match({ startedAt: new Date() }, { ...gd, isPracticeMatch: true })
    expect((await get()).gameData.player2Answers).toHaveLength(5)
  })
})

describe('/complete', () => {
  const complete = async () => (await COMPLETE(new Request('http://x') as never, ctx)).json()
  it('scores an answer that lands between its read and its lock', async () => {
    match({ startedAt: new Date(Date.now() - 41 * MIN) }, { player1Answers: ans(4, MIN, false), player2Answers: ans(4, MIN, false) })
    h.onLock = () => {
      const gd = h.row.gameData as { player1Answers: unknown[] }
      gd.player1Answers.push({ questionIndex: 4, answerIndex: 1, correct: true, at: Date.now() })
    }
    expect(await complete()).toEqual({ status: 'completed', winnerId: 'leo' })
    expect((h.row.gameData as { player1Answers: unknown[] }).player1Answers).toHaveLength(5)
    expect(h.row.player1Score).toBe(1)
  })
  it('waits for the real end when a browser calls a moment early, and refuses a much earlier call', async () => {
    const started = Date.now() - 40 * MIN + 150
    match({ startedAt: new Date(started) }, {})
    await complete()
    expect(h.row.status).toBe('COMPLETED')
    expect((h.row.completedAt as Date).getTime()).toBeGreaterThanOrEqual(started + 40 * MIN - 5)
    match({ startedAt: new Date(Date.now() - 39 * MIN) }, {})
    expect(await complete()).toEqual({ error: 'Timer has not expired' })
  })
})
