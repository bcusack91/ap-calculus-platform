import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { Prisma } from '@prisma/client'

const db = vi.hoisted(() => ({
  squadMember: { findUnique: vi.fn(), findMany: vi.fn() },
  squadChallenge: { count: vi.fn(), create: vi.fn(), findFirst: vi.fn(), findMany: vi.fn(), findUnique: vi.fn(), updateMany: vi.fn() },
  squadChallengePlay: { create: vi.fn(), findUnique: vi.fn(), updateMany: vi.fn() },
}))
const mocks = vi.hoisted(() => ({
  generateMatchQuestions: vi.fn(),
  paceAsyncChallenge: vi.fn(),
  challengeSubjectLabel: vi.fn(),
  recordQuestions: vi.fn(),
  recordInApp: vi.fn(),
  sendSocialEmail: vi.fn(),
}))
vi.mock('@/lib/prisma', () => ({ prisma: db }))
vi.mock('@/lib/competitive-utils', () => ({
  generateMatchQuestions: mocks.generateMatchQuestions,
  isMultiSlug: (s: string) => s.startsWith('multi:'),
}))
vi.mock('@/lib/bot-pacing-server', () => ({ paceAsyncChallenge: mocks.paceAsyncChallenge }))
vi.mock('@/lib/guest-challenge/topic-label-server', () => ({ challengeSubjectLabel: mocks.challengeSubjectLabel }))
vi.mock('@/lib/study-tracking', () => ({ recordQuestions: mocks.recordQuestions }))
vi.mock('@/lib/social-notify/server', () => ({ recordInApp: mocks.recordInApp, sendSocialEmail: mocks.sendSocialEmail }))
vi.mock('@/lib/competitive-catalog', () => ({ COMPETITIVE_COURSES: [{ slug: 'ap-calculus-ab', name: 'AP Calculus AB' }] }))

import {
  createSquadChallenge,
  listSquadChallenges,
  loadSquadChallengeView,
  notifySquadChallengePosted,
  startSquadChallengePlay,
  submitSquadChallengePlay,
} from './server'

const NOW = new Date('2026-12-16T15:00:00Z')
const MIN = 60_000
const THIS_YEAR = new Date().getFullYear()
const at = (ms: number) => new Date(NOW.getTime() + ms)
const user = (name: string, extra: Record<string, unknown> = {}) => ({
  name, alias: null, aliasStatus: 'NONE', nameFlagged: false, birthYear: THIS_YEAR - 16, role: 'STUDENT', isBot: false, ...extra,
})

const QUESTIONS = [
  { question: 'Q1', options: ['a', 'b'], answerIndex: 1, explanation: 'because' },
  { question: 'Q2', options: ['a', 'b'], answerIndex: 0 },
]

function challenge(over: Record<string, unknown> = {}) {
  return {
    id: 'c1', squadId: 's1', posterId: 'p', topicSlug: 'limits', courseSlug: 'ap-calculus-ab', subject: 'Limits',
    questionCount: 2, timeLimit: 300, createdAt: at(-2 * MIN * 60), openedAt: at(-MIN * 60), expiresAt: at(6 * 86_400_000),
    questions: QUESTIONS,
    poster: user('Maya Lopez'),
    plays: [
      { id: 'pp', userId: 'p', user: user('Maya Lopez'), startedAt: at(-70 * MIN), finishedAt: at(-65 * MIN), score: 1, timeMs: 30_000, answers: [] },
    ],
    squad: { name: 'Calc Crew', archived: false, members: [{ userId: 'p' }, { userId: 'm' }, { userId: 'k' }] },
    ...over,
  }
}

beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(NOW)
  db.squadChallenge.count.mockResolvedValue(0)
  db.squadChallenge.create.mockResolvedValue({ id: 'new1' })
  db.squadChallengePlay.updateMany.mockResolvedValue({ count: 1 })
  db.squadChallenge.updateMany.mockResolvedValue({ count: 1 })
  mocks.generateMatchQuestions.mockResolvedValue(Array.from({ length: 10 }, (_, i) => ({ id: i, question: `Q${i}`, options: ['a', 'b'], answerIndex: 0 })))
  mocks.paceAsyncChallenge.mockImplementation(async (qs: unknown[]) => ({ questions: qs, defaultTimeLimit: 420 }))
  mocks.challengeSubjectLabel.mockResolvedValue('Limits')
})
afterEach(() => {
  vi.useRealTimers()
  vi.clearAllMocks()
})

describe('createSquadChallenge', () => {
  it('refuses non-members before generating any questions', async () => {
    db.squadMember.findUnique.mockResolvedValue(null)
    const r = await createSquadChallenge('s1', 'x', { topicSlug: 'limits' }, NOW)
    expect(r).toMatchObject({ ok: false, status: 404 })
    expect(mocks.generateMatchQuestions).not.toHaveBeenCalled()
  })
  it('refuses members of an archived squad', async () => {
    db.squadMember.findUnique.mockResolvedValue({ squad: { archived: true } })
    expect(await createSquadChallenge('s1', 'm', { topicSlug: 'limits' }, NOW)).toMatchObject({ ok: false, status: 404 })
  })
  it('creates a pending challenge with the async pipeline and a 2-hour poster window', async () => {
    db.squadMember.findUnique.mockResolvedValue({ squad: { archived: false } })
    const r = await createSquadChallenge('s1', 'm', { topicSlug: 'limits', courseSlug: 'ap-calculus-ab' }, NOW)
    expect(r).toEqual({ ok: true, id: 'new1' })
    expect(mocks.generateMatchQuestions).toHaveBeenCalledWith(10, 'limits', [])
    const data = db.squadChallenge.create.mock.calls[0][0].data
    expect(data).toMatchObject({ squadId: 's1', posterId: 'm', courseSlug: 'ap-calculus-ab', subject: 'Limits', timeLimit: 420, questionCount: 10 })
    expect(data.expiresAt.getTime() - NOW.getTime()).toBe(2 * 60 * MIN)
    expect(data.openedAt).toBeUndefined()
  })
  it('names a mixed set after the course and ignores unknown courses', async () => {
    db.squadMember.findUnique.mockResolvedValue({ squad: { archived: false } })
    await createSquadChallenge('s1', 'm', { topicSlug: 'multi:a,b', courseSlug: 'ap-calculus-ab' }, NOW)
    expect(db.squadChallenge.create.mock.calls[0][0].data.subject).toBe('AP Calculus AB mix')
    await createSquadChallenge('s1', 'm', { topicSlug: 'limits', courseSlug: 'nope' }, NOW)
    expect(db.squadChallenge.create.mock.calls[1][0].data.courseSlug).toBe('')
  })
  it('refuses a second live post by the same member', async () => {
    db.squadMember.findUnique.mockResolvedValue({ squad: { archived: false } })
    db.squadChallenge.count.mockResolvedValueOnce(1).mockResolvedValueOnce(1).mockResolvedValueOnce(1)
    expect(await createSquadChallenge('s1', 'm', { topicSlug: 'limits' }, NOW)).toMatchObject({ ok: false, code: 'ALREADY_POSTED' })
  })
})

describe('loadSquadChallengeView: members only', () => {
  it('returns null for a non-member, an archived squad, or a pending post seen by someone else', async () => {
    db.squadChallenge.findFirst.mockResolvedValue(challenge())
    expect(await loadSquadChallengeView('s1', 'c1', 'stranger', NOW)).toBeNull()
    db.squadChallenge.findFirst.mockResolvedValue(challenge({ squad: { name: 'x', archived: true, members: [{ userId: 'm' }] } }))
    expect(await loadSquadChallengeView('s1', 'c1', 'm', NOW)).toBeNull()
    db.squadChallenge.findFirst.mockResolvedValue(challenge({ openedAt: null, expiresAt: at(MIN), plays: [] }))
    expect(await loadSquadChallengeView('s1', 'c1', 'm', NOW)).toBeNull()
    expect(await loadSquadChallengeView('s1', 'c1', 'p', NOW)).not.toBeNull()
  })
  it('scopes the lookup to the squad in the URL', async () => {
    db.squadChallenge.findFirst.mockResolvedValue(null)
    expect(await loadSquadChallengeView('other', 'c1', 'm', NOW)).toBeNull()
    expect(db.squadChallenge.findFirst.mock.calls[0][0].where).toEqual({ id: 'c1', squadId: 'other' })
  })
  it('shows the bar, the board and no review before playing', async () => {
    db.squadChallenge.findFirst.mockResolvedValue(challenge())
    const v = (await loadSquadChallengeView('s1', 'c1', 'm', NOW))!
    expect(v.bar).toEqual({ name: 'Maya', score: 1, timeMs: 30_000 })
    expect(v.canPlay).toBe(true)
    expect(v.review).toBeNull()
    expect(JSON.stringify(v)).not.toContain('Lopez')
  })
  it('shows your own answers after you finish', async () => {
    db.squadChallenge.findFirst.mockResolvedValue(
      challenge({
        plays: [
          ...challenge().plays,
          { id: 'pm', userId: 'm', user: user('Sam Chen'), startedAt: at(-10 * MIN), finishedAt: at(-8 * MIN), score: 2, timeMs: 20_000, answers: [{ questionIndex: 0, answerIndex: 1, correct: true }] },
        ],
      }),
    )
    const v = (await loadSquadChallengeView('s1', 'c1', 'm', NOW))!
    expect(v.canPlay).toBe(false)
    expect(v.review?.[0]).toMatchObject({ yourIndex: 1, correct: true, correctIndex: 1 })
    expect(v.review?.[1]).toMatchObject({ yourIndex: null, correct: false })
    expect(v.board[0]).toMatchObject({ name: 'You', rank: 1, beatBar: true })
  })
})

describe('listSquadChallenges', () => {
  it("hides other members' unfinished posts", async () => {
    db.squadChallenge.findMany.mockResolvedValue([
      challenge(),
      { ...challenge({ id: 'c2', posterId: 'k', openedAt: null, expiresAt: at(MIN), plays: [] }) },
    ])
    db.squadMember.findMany.mockResolvedValue([{ userId: 'p' }, { userId: 'm' }, { userId: 'k' }])
    expect((await listSquadChallenges('s1', 'm', NOW)).map((c) => c.id)).toEqual(['c1'])
    expect((await listSquadChallenges('s1', 'k', NOW)).map((c) => c.id)).toEqual(['c1', 'c2'])
  })
})

describe('startSquadChallengePlay', () => {
  it('starts one play for a member and returns the questions and full clock', async () => {
    db.squadChallenge.findFirst.mockResolvedValue(challenge())
    const r = await startSquadChallengePlay('s1', 'c1', 'm', NOW)
    expect(r).toMatchObject({ ok: true, timeLimit: 300, remaining: 300, resumed: false })
    expect(db.squadChallengePlay.create).toHaveBeenCalledWith({ data: { challengeId: 'c1', userId: 'm', startedAt: NOW } })
  })
  it('refuses non-members', async () => {
    db.squadChallenge.findFirst.mockResolvedValue(challenge())
    expect(await startSquadChallengePlay('s1', 'c1', 'stranger', NOW)).toMatchObject({ ok: false, status: 404 })
    expect(db.squadChallengePlay.create).not.toHaveBeenCalled()
  })
  it('refuses a second play after finishing', async () => {
    db.squadChallenge.findFirst.mockResolvedValue(challenge())
    expect(await startSquadChallengePlay('s1', 'c1', 'p', NOW)).toMatchObject({ ok: false, code: 'ALREADY_PLAYED' })
  })
  it('resumes on a double-click race (unique key) with the original clock', async () => {
    db.squadChallenge.findFirst.mockResolvedValue(challenge())
    db.squadChallengePlay.create.mockRejectedValue(new Prisma.PrismaClientKnownRequestError('dup', { code: 'P2002', clientVersion: 'x' }))
    db.squadChallengePlay.findUnique.mockResolvedValue({ startedAt: at(-MIN), finishedAt: null })
    expect(await startSquadChallengePlay('s1', 'c1', 'm', NOW)).toMatchObject({ ok: true, remaining: 240 })
  })
  it('refuses an expired challenge', async () => {
    db.squadChallenge.findFirst.mockResolvedValue(challenge({ expiresAt: at(-1) }))
    expect(await startSquadChallengePlay('s1', 'c1', 'm', NOW)).toMatchObject({ ok: false, code: 'EXPIRED' })
  })
})

describe('submitSquadChallengePlay', () => {
  const started = (startedAgo: number) =>
    challenge({ plays: [...challenge().plays, { id: 'pm', userId: 'm', user: user('Sam'), startedAt: at(-startedAgo), finishedAt: null, score: null, timeMs: null, answers: null }] })

  it('scores on the server, clamps the time, records QuestionActivity, and never rates', async () => {
    db.squadChallenge.findFirst.mockResolvedValue(started(MIN))
    const r = await submitSquadChallengePlay('s1', 'c1', 'm', { answers: [{ questionIndex: 0, answerIndex: 1 }, { questionIndex: 1, answerIndex: 1 }], totalTime: 999_999 }, NOW)
    expect(r).toMatchObject({ ok: true, score: 1, total: 2, isPoster: false, opened: false })
    expect((r as { timeMs: number }).timeMs).toBeLessThanOrEqual(MIN + 2000)
    expect(db.squadChallengePlay.updateMany.mock.calls[0][0].where).toEqual({ id: 'pm', finishedAt: null })
    expect(mocks.recordQuestions).toHaveBeenCalledWith('m', expect.arrayContaining([expect.objectContaining({ source: 'COMPETITIVE', correct: 1 })]))
  })
  it('counts only one finish per play (a second submit is refused)', async () => {
    db.squadChallenge.findFirst.mockResolvedValue(started(MIN))
    db.squadChallengePlay.updateMany.mockResolvedValue({ count: 0 })
    expect(await submitSquadChallengePlay('s1', 'c1', 'm', { answers: [] }, NOW)).toMatchObject({ ok: false, code: 'ALREADY_PLAYED' })
    expect(mocks.recordQuestions).not.toHaveBeenCalled()
  })
  it('refuses a submit after the clock plus grace', async () => {
    db.squadChallenge.findFirst.mockResolvedValue(started(10 * MIN))
    expect(await submitSquadChallengePlay('s1', 'c1', 'm', { answers: [] }, NOW)).toMatchObject({ ok: false, code: 'TIMED_OUT' })
  })
  it('refuses a member who never started, and a non-member', async () => {
    db.squadChallenge.findFirst.mockResolvedValue(challenge())
    expect(await submitSquadChallengePlay('s1', 'c1', 'm', { answers: [] }, NOW)).toMatchObject({ ok: false, code: 'NOT_STARTED' })
    expect(await submitSquadChallengePlay('s1', 'c1', 'stranger', { answers: [] }, NOW)).toMatchObject({ ok: false, status: 404 })
  })
  it("opens the challenge for 7 days when the poster finishes", async () => {
    db.squadChallenge.findFirst.mockResolvedValue(
      challenge({ openedAt: null, expiresAt: at(MIN * 30), plays: [{ id: 'pp', userId: 'p', user: user('Maya'), startedAt: at(-MIN), finishedAt: null, score: null, timeMs: null, answers: null }] }),
    )
    const r = await submitSquadChallengePlay('s1', 'c1', 'p', { answers: [{ questionIndex: 0, answerIndex: 1 }] }, NOW)
    expect(r).toMatchObject({ ok: true, isPoster: true, opened: true })
    const upd = db.squadChallenge.updateMany.mock.calls[0][0]
    expect(upd.where).toEqual({ id: 'c1', openedAt: null })
    expect(upd.data.expiresAt.getTime() - NOW.getTime()).toBe(7 * 86_400_000)
  })
})

describe('notifySquadChallengePosted', () => {
  it('tells every member but the poster, by public name only', async () => {
    db.squadChallenge.findUnique.mockResolvedValue({
      id: 'c1', squadId: 's1', posterId: 'p', subject: 'Limits', questionCount: 10,
      poster: user('Kid Young', { birthYear: THIS_YEAR - 11 }),
      plays: [{ userId: 'p', score: 7 }],
      squad: { name: 'Calc Crew', archived: false, members: [{ userId: 'p' }, { userId: 'm' }, { userId: 'k' }] },
    })
    await notifySquadChallengePosted('c1')
    expect(mocks.recordInApp.mock.calls.map((c) => c[0])).toEqual(['m', 'k'])
    expect(mocks.recordInApp.mock.calls[0][1]).toBe('squad-challenge')
    expect(mocks.recordInApp.mock.calls[0][3]).toMatchObject({ fromName: 'Student', score: 7, squadId: 's1' })
    expect(mocks.sendSocialEmail).toHaveBeenCalledTimes(2)
    expect(JSON.stringify(mocks.sendSocialEmail.mock.calls)).not.toContain('Young')
  })
  it('never throws', async () => {
    db.squadChallenge.findUnique.mockRejectedValue(new Error('db down'))
    await expect(notifySquadChallengePosted('c1')).resolves.toBeUndefined()
  })
})
