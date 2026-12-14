/**
 * Permission checks for the teacher directory, teacher messaging and battles:
 *  - students never read or send teacher threads;
 *  - a teacher without a redeemed (unrevoked) invite is blocked from the
 *    directory, messaging and cross-school proposals (owner decision 8);
 *  - only a thread's two teachers can open it;
 *  - only students in either class can play; teachers and strangers cannot;
 *  - outsiders see only a finished battle's totals, never a proposal.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { NextRequest } from 'next/server'

const session = vi.hoisted(() => ({ current: null as null | { user: { id: string } } }))
vi.mock('@/lib/auth', () => ({ auth: async () => session.current }))
vi.mock('@/lib/rate-limit', () => {
  const ok = { check: async () => ({ success: true, remaining: 99, resetTime: 0 }) }
  return { rateLimit: () => ok, apiMutationLimiter: ok }
})
vi.mock('@/lib/teacher-lobby-courses', () => ({
  getCourseEntry: () => ({ name: 'AP Chemistry' }),
  getCourseTopics: async () => [{ slug: 'kinetics', title: 'Kinetics', count: 50 }],
  listSupportedCourses: () => [{ slug: 'ap-chemistry', name: 'AP Chemistry' }],
  buildQuestionPool: async () => [],
}))
vi.mock('@/lib/name-gate-server', () => ({ requirePlayableName: async () => null }))

const USERS: Record<string, { id: string; role: string; email: string; birthYear?: number }> = {
  student: { id: 'student', role: 'FREE', email: 's@x.org', birthYear: 2009 },
  stranger: { id: 'stranger', role: 'FREE', email: 'z@x.org', birthYear: 2009 },
  invited: { id: 'invited', role: 'TEACHER', email: 'i@school.org' },
  other: { id: 'other', role: 'TEACHER', email: 'o@school.org' },
  plain: { id: 'plain', role: 'TEACHER', email: 'p@school.org' },
  revoked: { id: 'revoked', role: 'TEACHER', email: 'r@school.org' },
}
const INVITES: Record<string, { revokedAt: Date | null }> = {
  invited: { revokedAt: null },
  other: { revokedAt: null },
  revoked: { revokedAt: new Date('2026-12-01') },
}
const THREAD = { id: 't1', teacherAId: 'invited', teacherBId: 'other', createdAt: new Date(), lastMessageAt: new Date() }

const db = vi.hoisted(() => ({
  user: { findUnique: vi.fn(), findMany: vi.fn() },
  teacherBattleInvite: { findUnique: vi.fn() },
  teacherThread: { findUnique: vi.fn(), findMany: vi.fn() },
  teacherMessage: { groupBy: vi.fn(), findMany: vi.fn(), updateMany: vi.fn() },
  teacherBlock: { findMany: vi.fn(), count: vi.fn() },
  teacherDirectoryListing: { findMany: vi.fn(), findUnique: vi.fn() },
  classBattle: { findUnique: vi.fn(), findMany: vi.fn() },
  classBattleAttempt: { findMany: vi.fn() },
  classroomMember: { findMany: vi.fn(), count: vi.fn() },
}))
vi.mock('@/lib/prisma', () => ({ prisma: db }))

import { GET as listThreadsRoute } from '@/app/api/teacher-messages/route'
import { GET as threadRoute } from '@/app/api/teacher-messages/[threadId]/route'
import { GET as directoryRoute } from '@/app/api/teacher-directory/route'
import { POST as proposeRoute } from '@/app/api/battles/route'
import { GET as battleRoute } from '@/app/api/battles/[id]/route'
import { POST as attemptRoute } from '@/app/api/battles/[id]/attempt/route'

const as = (id: string | null) => {
  session.current = id ? { user: { id } } : null
}
const req = (url: string, init?: { method?: string; body?: unknown }) =>
  new NextRequest(`http://localhost${url}`, init?.body ? { method: init.method ?? 'POST', body: JSON.stringify(init.body), headers: { 'content-type': 'application/json' } } : { method: init?.method ?? 'GET' })
const ctx = <T extends Record<string, string>>(p: T) => ({ params: Promise.resolve(p) })

const battleRow = (over: Record<string, unknown> = {}) => ({
  id: 'b1', threadId: 't1', createdById: 'invited', lastEditedById: 'invited', courseSlug: 'ap-chemistry', topicSlugs: [],
  questionCount: 10, format: 'ASYNC', windowDays: 3, startsAt: null, liveMinutes: 30, status: 'ACCEPTED', under13Present: false,
  questions: [{ id: 1, question: 'Q', options: ['a', 'b'], correctAnswer: 0 }],
  opensAt: new Date(Date.now() - 3600_000), closesAt: new Date(Date.now() + 86400_000), acceptedAt: new Date(), finalizedAt: null,
  createdAt: new Date(), updatedAt: new Date(),
  sides: [
    { id: 's0', battleId: 'b1', position: 0, teacherId: 'invited', classroomId: 'C1', label: 'Period 3', agreedAt: new Date(), under13Consent: false, finalRoster: null, finalParticipants: null, finalScore: null, createdAt: new Date() },
    { id: 's1', battleId: 'b1', position: 1, teacherId: 'other', classroomId: 'C2', label: 'Westfield HS', agreedAt: new Date(), under13Consent: false, finalRoster: null, finalParticipants: null, finalScore: null, createdAt: new Date() },
  ],
  ...over,
})

beforeEach(() => {
  vi.clearAllMocks()
  db.user.findUnique.mockImplementation(async (a: { where: { id: string } }) => USERS[a.where.id] ?? null)
  db.user.findMany.mockResolvedValue([])
  db.teacherBattleInvite.findUnique.mockImplementation(async (a: { where: { usedById: string } }) => INVITES[a.where.usedById] ?? null)
  db.teacherThread.findUnique.mockImplementation(async (a: { where: { id: string } }) => (a.where.id === 't1' ? THREAD : null))
  db.teacherThread.findMany.mockResolvedValue([])
  db.teacherMessage.groupBy.mockResolvedValue([])
  db.teacherMessage.findMany.mockResolvedValue([])
  db.teacherMessage.updateMany.mockResolvedValue({ count: 0 })
  db.teacherBlock.findMany.mockResolvedValue([])
  db.teacherBlock.count.mockResolvedValue(0)
  db.teacherDirectoryListing.findMany.mockResolvedValue([])
  db.teacherDirectoryListing.findUnique.mockResolvedValue(null)
  db.classBattle.findMany.mockResolvedValue([])
  db.classBattleAttempt.findMany.mockResolvedValue([])
  db.classroomMember.count.mockResolvedValue(0)
  db.classroomMember.findMany.mockImplementation(async (a: { where: { userId?: string; classroomId?: unknown } }) => {
    if (a.where.userId === 'student') return [{ classroomId: 'C1' }]
    if (a.where.userId) return []
    return a.where.classroomId === 'C1' ? [{ userId: 'student' }] : []
  })
})

describe('teacher threads: students never see them', () => {
  it('a student gets 403 from the thread list and from a thread', async () => {
    as('student')
    const list = await listThreadsRoute()
    expect(list.status).toBe(403)
    expect((await list.json()).code).toBe('NOT_TEACHER')
    expect((await threadRoute(req('/api/teacher-messages/t1'), ctx({ threadId: 't1' }))).status).toBe(403)
  })

  it('signed-out callers get 401', async () => {
    as(null)
    expect((await listThreadsRoute()).status).toBe(401)
  })
})

describe('invite-only access', () => {
  it('a teacher without an invite is blocked from messages, the directory and cross-school proposals', async () => {
    as('plain')
    const r = await listThreadsRoute()
    expect(r.status).toBe(403)
    expect((await r.json()).code).toBe('INVITE_REQUIRED')
    expect((await directoryRoute(req('/api/teacher-directory'))).status).toBe(403)
    const p = await proposeRoute(req('/api/battles', { body: { threadId: 't1', courseSlug: 'ap-chemistry', classroomId: 'C1' } }))
    expect(p.status).toBe(403)
    expect((await p.json()).code).toBe('INVITE_REQUIRED')
  })

  it('a revoked invite loses access', async () => {
    as('revoked')
    const r = await listThreadsRoute()
    expect(r.status).toBe(403)
    expect((await r.json()).code).toBe('ACCESS_REVOKED')
  })

  it('an invited teacher can list threads and browse', async () => {
    as('invited')
    expect((await listThreadsRoute()).status).toBe(200)
    expect((await directoryRoute(req('/api/teacher-directory'))).status).toBe(200)
  })
})

describe('thread membership', () => {
  it('an invited teacher outside the thread cannot open it', async () => {
    INVITES.plain = { revokedAt: null }
    try {
      as('plain')
      expect((await threadRoute(req('/api/teacher-messages/t1'), ctx({ threadId: 't1' }))).status).toBe(404)
    } finally {
      delete INVITES.plain
    }
  })

  it('a thread teacher can open it', async () => {
    as('other')
    const r = await threadRoute(req('/api/teacher-messages/t1'), ctx({ threadId: 't1' }))
    expect(r.status).toBe(200)
    const j = await r.json()
    expect(JSON.stringify(j)).not.toMatch(/@school\.org/) // emails stay hidden
  })
})

describe('battle play and visibility', () => {
  it('only students in either class may start an attempt', async () => {
    db.classBattle.findUnique.mockResolvedValue(battleRow())
    as('invited') // a side's teacher
    const t = await attemptRoute(req('/api/battles/b1/attempt', { method: 'POST' }), ctx({ id: 'b1' }))
    expect(t.status).toBe(403)
    expect((await t.json()).code).toBe('NOT_IN_BATTLE')
    as('stranger')
    expect((await attemptRoute(req('/api/battles/b1/attempt', { method: 'POST' }), ctx({ id: 'b1' }))).status).toBe(403)
  })

  it('a student in the class can start, and never receives answers', async () => {
    db.classBattle.findUnique.mockResolvedValue(battleRow())
    const created = { id: 'att1', startedAt: new Date(), answers: [], score: 0, completedAt: null }
    ;(db as unknown as { classBattleAttempt: Record<string, unknown> }).classBattleAttempt.create = vi.fn().mockResolvedValue(created)
    as('student')
    const r = await attemptRoute(req('/api/battles/b1/attempt', { method: 'POST' }), ctx({ id: 'b1' }))
    expect(r.status).toBe(200)
    const j = await r.json()
    expect(j.attempt.questions[0]).not.toHaveProperty('correctAnswer')
    expect(j.attempt.questions[0]).not.toHaveProperty('explanation')
  })

  it('outsiders cannot see a proposal, and see a battle only as public totals', async () => {
    as('stranger')
    db.classBattle.findUnique.mockResolvedValue(battleRow({ status: 'PROPOSED' }))
    expect((await battleRoute(req('/api/battles/b1'), ctx({ id: 'b1' }))).status).toBe(404)
    db.classBattle.findUnique.mockResolvedValue(battleRow())
    const r = await battleRoute(req('/api/battles/b1'), ctx({ id: 'b1' }))
    expect(r.status).toBe(200)
    const { battle } = await r.json()
    expect(battle.viewer).toBe('none')
    expect(battle.teacher).toBeUndefined()
    expect(battle.sides.every((s: { mvp: unknown }) => s.mvp === null)).toBe(true)
  })
})
