import { beforeEach, describe, expect, it, vi } from 'vitest'

/** A challenge result is rated and shown to others, so nothing the browser sends may inflate it. */
const h = vi.hoisted(() => ({ row: {} as Record<string, unknown>, userId: 'leo', settle: vi.fn() }))

vi.mock('next/server', async (o) => ({ ...(await o<typeof import('next/server')>()), after: () => {} }))
vi.mock('@/lib/prisma', () => {
  const asyncChallenge = {
    findUnique: async () => structuredClone(h.row),
    update: async ({ data }: { data: object }) => structuredClone(Object.assign(h.row, data)),
    updateMany: async ({ where, data }: { where: { status: string }; data: object }) => {
      if (h.row.status !== where.status) return { count: 0 }
      Object.assign(h.row, data)
      return { count: 1 }
    },
  }
  const profile = { findUnique: async () => ({}), create: async () => ({}) }
  const tx = { asyncChallenge, competitiveProfile: profile, $queryRaw: async () => [] }
  return {
    prisma: {
      asyncChallenge,
      topic: { findUnique: async () => null },
      course: { findUnique: async () => null },
      $transaction: async (f: (t: unknown) => unknown) => f(tx),
    },
  }
})
vi.mock('@/lib/auth', () => ({ auth: async () => ({ user: { id: h.userId } }) }))
vi.mock('@/lib/name-gate-server', () => ({ requirePlayableName: async () => null }))
vi.mock('@/lib/social-notify/server', () => ({ notifyChallengeReceived: () => {}, notifyChallengeCompleted: () => {} }))
vi.mock('@/lib/guest-challenge/server', () => ({ wasGuestClaim: async () => false }))
vi.mock('@/lib/rating/ladder-resolve-server', () => ({ resolveLadder: async () => ({ id: 'sat' }) }))
vi.mock('@/lib/rating/settle-server', () => ({ settleOneVsOne: h.settle }))

import { GET, POST } from '@/app/api/competitive/async-challenge/[id]/route'
import { POST as START } from '@/app/api/competitive/async-challenge/[id]/start/route'

const ctx = { params: Promise.resolve({ id: 'c' }) }
const submit = async (body: unknown) => POST(new Request('http://x', { method: 'POST', body: JSON.stringify(body) }) as never, ctx)
const start = async () => START(new Request('http://x', { method: 'POST' }), ctx)
const right = (n: number) => Array.from({ length: n }, (_, i) => ({ questionIndex: i, answerIndex: 2 }))
const user = (id: string) => ({ id, name: `${id} Smith`, birthYear: 2008 })

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-16T12:00:00Z'))
  h.userId = 'leo'
  h.settle.mockReset()
  h.row = {
    id: 'c', challengerId: 'leo', recipientId: null, status: 'CHALLENGER_PLAYING', topicSlug: 'sat-math',
    expiresAt: new Date('2026-12-20T00:00:00Z'), timeLimit: 300, questionCount: 10,
    questions: Array.from({ length: 10 }, () => ({ question: 'q', options: ['a', 'b', 'c'], answerIndex: 2 })),
    challengerScore: 0, challengerTime: null, challengerAnswers: null, recipientAnswers: null, recipientScore: null, recipientTime: null,
    winnerId: null, challenger: user('leo'), recipient: null,
  }
})
const wait = (s: number) => vi.setSystemTime(new Date(Date.now() + s * 1000))

describe('score', () => {
  it('counts one answer per question, in range only', async () => {
    const repeated = Array.from({ length: 90 }, () => ({ questionIndex: 0, answerIndex: 2 }))
    const junk = [{ questionIndex: 99, answerIndex: 2 }, { questionIndex: -1, answerIndex: 2 }, { questionIndex: 1.5, answerIndex: 2 }, null]
    const res = await (await submit({ answers: [...repeated, ...junk], totalTime: 1 })).json()
    expect(res.score).toBe(1)
    expect(h.row.challengerScore).toBe(1)
    expect(h.row.challengerAnswers).toHaveLength(1)
  })
  it('refuses an oversized list', async () => {
    expect((await submit({ answers: Array.from({ length: 1000 }, () => ({ questionIndex: 0, answerIndex: 2 })) })).status).toBe(400)
  })
  it('a second submission cannot replace the first', async () => {
    await submit({ answers: right(3) })
    expect((await submit({ answers: right(10) })).status).toBe(409)
    expect(h.row.challengerScore).toBe(3)
  })
})

describe('time', () => {
  it('is the server’s: a claimed 1 ms is not believed, and a refresh does not reset the clock', async () => {
    const first = await (await start()).json()
    expect(first.questions).toHaveLength(10)
    expect(first.remaining).toBe(300)
    wait(60)
    expect((await (await start()).json()).remaining).toBe(240)
    wait(60)
    await submit({ answers: right(10), totalTime: 1 })
    expect(h.row.challengerTime).toBe(117_000)
  })
  it('a submission that never started its clock is charged the whole of it', async () => {
    await submit({ answers: right(10), totalTime: 1 })
    expect(h.row.challengerTime).toBe(300_000)
  })
  it('each person who opens a link has their own clock, and a faster claim does not win the tie', async () => {
    Object.assign(h.row, { status: 'WAITING_FOR_OPPONENT', challengerScore: 10, challengerTime: 90_000 })
    h.userId = 'kim'
    await start()
    wait(30)
    h.userId = 'maya'
    await start()
    wait(100)
    expect(h.row.recipientAnswers).toEqual({ starts: { kim: expect.any(Number), maya: expect.any(Number) } })
    const res = await (await submit({ answers: right(10), totalTime: 1 })).json()
    expect(h.row.recipientTime).toBe(97_000)
    expect(res.winnerId).toBe('leo')
    expect(h.settle.mock.calls[0][1]).toMatchObject({ winnerId: 'leo' })
  })
})

describe('questions', () => {
  it('are not in the page data before the clock starts', async () => {
    const body = await (await GET(new Request('http://x') as never, ctx)).json()
    expect(body.canPlay).toBe(true)
    expect(body.questions).toBeUndefined()
    expect(JSON.stringify(body)).not.toContain('answerIndex')
  })
  it('only the player whose turn it is can start', async () => {
    h.userId = 'maya'
    expect((await start()).status).toBe(409)
    Object.assign(h.row, { status: 'WAITING_FOR_OPPONENT', recipientId: 'kim' })
    expect((await start()).status).toBe(403)
  })
})

describe('ratings', () => {
  const play = async (recipientId: string | null) => {
    Object.assign(h.row, { status: 'WAITING_FOR_OPPONENT', challengerScore: 4, challengerTime: 90_000, recipientId })
    h.userId = 'kim'
    await start()
    await submit({ answers: right(10) })
    return h.settle.mock.calls[0][1]
  }
  it('an open link moves none: anyone can see the answers signed out first', async () => {
    expect(await play(null)).toMatchObject({ winnerId: 'kim', forceUnrated: 'open-link' })
  })
  it('a rematch sent to one player still counts', async () => {
    expect(await play('kim')).toMatchObject({ winnerId: 'kim', forceUnrated: null })
  })
})
