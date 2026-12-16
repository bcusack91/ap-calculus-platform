import { beforeEach, describe, expect, it, vi } from 'vitest'

const h = vi.hoisted(() => ({ userId: null as string | null, match: null as unknown, challenge: null as unknown, user: {} as unknown }))
vi.mock('@/lib/auth', () => ({ auth: async () => (h.userId ? { user: { id: h.userId } } : null) }))
vi.mock('@/lib/prisma', () => ({
  prisma: {
    user: { findUnique: async () => h.user },
    competitiveMatch: { findUnique: async () => h.match },
    asyncChallenge: { findUnique: async () => h.challenge },
    topic: { findUnique: async ({ where }: { where: { slug: string } }) => (where.slug === 'limits-intro' ? { title: 'Introduction to Limits' } : null) },
    course: { findUnique: async () => null },
  },
}))
process.env.AUTH_SECRET = 'test-secret'

import { POST } from './route'
import { readShareToken } from '@/lib/share/token'
import { shareCardCopy } from '@/lib/share/core'

const ABUSE = 'Mr. Jones is a bad man'
async function share(body: unknown) {
  const res = await POST(new Request('http://localhost/api/share/result', { method: 'POST', body: JSON.stringify(body) }))
  const json = await res.json()
  const p = json.url ? readShareToken(json.url.split('/share/')[1]) : null
  return { status: res.status, p, card: p ? JSON.stringify(shareCardCopy(p)) + json.text : '' }
}

beforeEach(() => {
  h.userId = null
  h.user = { name: 'Maya Johnson', birthYear: 2008 }
  h.match = { status: 'COMPLETED', player1Id: 'maya', player2Id: 'leo', player1Score: 10, player2Score: 4, winnerId: 'maya', topicSlug: 'ap-biology', player1MMRBefore: 1390, player1MMRAfter: 1405, player2MMRBefore: 1000, player2MMRAfter: 990 }
  h.challenge = null
})

describe('no request can put its own words on a card', () => {
  it.each([
    { kind: 'match', subject: ABUSE, score: 10, other: 0, outcome: 'win' },
    { kind: 'rank-up', subject: ABUSE, extra: ABUSE },
  ])('signed out, $kind: refused', async (body) => expect((await share(body)).status).toBe(401))

  it.each([
    { kind: 'diagnostic', subject: ABUSE, score: 1, other: 2, extra: ABUSE },
    { kind: 'diagnostic', category: 'mr-jones-is-a-bad-man-diagnostic', subject: ABUSE, score: 1, other: 2 },
    { kind: 'diagnostic', category: 'ap-bio-diagnostic-3', subject: ABUSE, score: 1, other: 2 },
    { kind: 'exit-quiz', subject: ABUSE, score: 9, other: 10, path: '/topics/mr-jones-is-a-bad-man/interactive', courseSlug: 'jones-bad' },
  ])('signed out, $kind: our label only', async (body) => {
    const r = await share(body)
    expect(r.status).toBe(200)
    expect(r.card).not.toMatch(/jones/i)
    expect(r.p!.n).toBeNull()
  })

  it('a match whose topic slug was made up by the challenger shows a plain label', async () => {
    h.userId = 'maya'
    h.match = { ...(h.match as object), topicSlug: 'mr-jones-is-a-bad-man' }
    expect((await share({ kind: 'match', matchId: 'm' })).p).toMatchObject({ t: 'Competitive' })
  })
})

describe('a real result', () => {
  it('is read from the match, not the request', async () => {
    h.userId = 'leo'
    h.user = { name: 'Leo Park', birthYear: 2008 }
    const r = await share({ kind: 'match', matchId: 'm', score: 10, other: 0, outcome: 'win', subject: ABUSE })
    expect(r.p).toMatchObject({ n: 'Leo', s: 4, o: 10, r: 'loss', t: 'AP® Biology' })
    expect((await share({ kind: 'rank-up', matchId: 'm' })).status).toBe(400)
  })
  it('rank-up and async challenges work the same way', async () => {
    h.userId = 'maya'
    expect((await share({ kind: 'rank-up', matchId: 'm' })).p).toMatchObject({ n: 'Maya', x: 'Gold' })
    h.challenge = { status: 'COMPLETED', challengerId: 'maya', recipientId: 'leo', challengerScore: 7, recipientScore: 8, winnerId: 'leo', topicSlug: 'sat-math' }
    expect((await share({ kind: 'match', challengeId: 'c' })).p).toMatchObject({ s: 7, o: 8, r: 'loss', t: 'SAT® Math' })
  })
  it('only by someone who played it, once it is over', async () => {
    h.userId = 'stranger'
    expect((await share({ kind: 'match', matchId: 'm' })).status).toBe(404)
    h.userId = 'maya'
    h.match = { ...(h.match as object), status: 'IN_PROGRESS' }
    expect((await share({ kind: 'match', matchId: 'm' })).status).toBe(404)
  })
  it('quizzes, diagnostics and practice exams keep their names', async () => {
    expect((await share({ kind: 'exit-quiz', path: '/topics/limits-intro/interactive', score: 9, other: 10 })).p).toMatchObject({ t: 'Introduction to Limits', p: '/topics/limits-intro/interactive' })
    expect((await share({ kind: 'diagnostic', category: 'ap-bio-diagnostic-v2', score: 30, other: 50 })).p).toMatchObject({ t: 'AP Biology', p: '/ap-bio-diagnostic' })
    expect((await share({ kind: 'diagnostic', subject: 'AP U.S. History practice exam', score: 30, other: 50 })).p).toMatchObject({ t: 'AP US History practice exam' })
    expect((await share({ kind: 'diagnostic', subject: 'PSAT/NMSQT Module 1 practice exam', score: 30, other: 50 })).p).toMatchObject({ t: 'PSAT/NMSQT practice exam' })
  })
})
