/**
 * Name exposure (owner rule 9, Plan E11.7): no student name crosses classes.
 * The other class's students appear only as "<label> · Student N"; a student
 * sees their own class's MVP by first name; a side's teacher sees their own
 * students' real names and nobody else's.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'

const db = vi.hoisted(() => ({
  classBattleAttempt: { findMany: vi.fn() },
  classroomMember: { findMany: vi.fn(), count: vi.fn() },
  user: { findMany: vi.fn(), findUnique: vi.fn() },
  classBattleSide: { update: vi.fn() },
  classBattle: { update: vi.fn() },
  $transaction: vi.fn(),
}))
vi.mock('@/lib/prisma', () => ({ prisma: db }))
vi.mock('@/lib/teacher-lobby-courses', () => ({ getCourseEntry: () => ({ name: 'AP Chemistry' }) }))

import { buildBattleView, buildScoreboard, battleViewer, type BattleWithSides } from './server'

const NOW = new Date('2026-12-16T15:00:00Z')
const side = (position: number, teacherId: string, classroomId: string, label: string) => ({
  id: `s${position}`, battleId: 'b1', position, teacherId, classroomId, label, agreedAt: NOW,
  under13Consent: false, finalRoster: null, finalParticipants: null, finalScore: null, createdAt: NOW,
})
const battle = (over: Partial<BattleWithSides> = {}): BattleWithSides => ({
  id: 'b1', threadId: 't1', createdById: 'T1', lastEditedById: 'T1', courseSlug: 'ap-chemistry', topicSlugs: [],
  questionCount: 10, format: 'ASYNC', windowDays: 3, startsAt: null, liveMinutes: 30, status: 'ACCEPTED',
  under13Present: false, questions: [], opensAt: new Date('2026-12-15T00:00:00Z'), closesAt: new Date('2026-12-18T00:00:00Z'),
  acceptedAt: NOW, finalizedAt: null, createdAt: NOW, updatedAt: NOW,
  sides: [side(0, 'T1', 'C1', 'Period 3'), side(1, 'T2', 'C2', 'Westfield HS')],
  ...over,
}) as BattleWithSides

const ROSTER: Record<string, string[]> = { C1: ['u1', 'u2', 'u3'], C2: ['v1', 'v2'] }
const FULL: Record<string, string> = { u1: 'Maya Lopez', u2: 'Sam Chen', u3: 'Ari Stone', v1: 'Vera Quinn', v2: 'Wes Park' }
const at = (m: number) => new Date(Date.UTC(2026, 11, 15, 12, m))
const ATTEMPTS = [
  { id: 'a1', sideId: 's0', userId: 'u1', score: 8, answered: 10, answers: [], startedAt: at(0), completedAt: at(5) },
  { id: 'a2', sideId: 's0', userId: 'u2', score: 6, answered: 10, answers: [], startedAt: at(1), completedAt: at(6) },
  { id: 'a3', sideId: 's1', userId: 'v1', score: 9, answered: 10, answers: [], startedAt: at(2), completedAt: at(7) },
  { id: 'a4', sideId: 's1', userId: 'v1', score: 7, answered: 10, answers: [], startedAt: at(20), completedAt: at(25) },
  { id: 'a5', sideId: 's1', userId: 'v2', score: 5, answered: 10, answers: [], startedAt: at(3), completedAt: at(8) },
  // A bot (not on the eligible roster) never counts.
  { id: 'a6', sideId: 's1', userId: 'bot1', score: 10, answered: 10, answers: [], startedAt: at(0), completedAt: at(1) },
]

beforeEach(() => {
  vi.clearAllMocks()
  db.classBattleAttempt.findMany.mockImplementation(async (args: { where: { userId?: string } }) =>
    args.where.userId ? ATTEMPTS.filter((a) => a.userId === args.where.userId) : ATTEMPTS,
  )
  db.classroomMember.findMany.mockImplementation(async (args: { where: { classroomId?: string | { in: string[] }; userId?: string } }) => {
    if (args.where.userId) {
      const ids = (args.where.classroomId as { in: string[] }).in
      return ids.filter((c) => ROSTER[c]?.includes(args.where.userId!)).map((classroomId) => ({ classroomId }))
    }
    return (ROSTER[args.where.classroomId as string] ?? []).map((userId) => ({ userId }))
  })
  db.user.findMany.mockImplementation(async (args: { where: { id: { in: string[] } }; select: Record<string, unknown> }) =>
    args.where.id.in.map((id) =>
      'email' in args.select
        ? { id, name: FULL[id], email: `${id}@school.org` }
        : { id, name: FULL[id], alias: null, aliasStatus: 'NONE', nameFlagged: false, birthYear: 2009, role: 'FREE', isBot: false },
    ),
  )
  db.user.findUnique.mockResolvedValue({ birthYear: 2009, role: 'FREE' })
  db.$transaction.mockResolvedValue([])
})

describe('buildScoreboard', () => {
  it('scores each side from its eligible roster only', () => {
    const rosters = new Map([['s0', ROSTER.C1], ['s1', ROSTER.C2]])
    const board = buildScoreboard(battle(), rosters, ATTEMPTS)
    const [a, b] = board.sides
    expect([a.participants, a.roster, a.meanPercent, a.classScore]).toEqual([2, 3, 70, 46.7])
    expect([b.participants, b.roster, b.meanPercent, b.classScore]).toEqual([2, 2, 70, 70]) // bot's 10/10 ignored
    expect(board.winner).toBe(1)
  })
})

describe('battleViewer', () => {
  it('recognises teachers, students of either class, and strangers', async () => {
    expect((await battleViewer(battle(), 'T2')).kind).toBe('teacher')
    expect(await battleViewer(battle(), 'v2')).toMatchObject({ kind: 'student', position: 1 })
    expect((await battleViewer(battle(), 'stranger')).kind).toBe('none')
    expect((await battleViewer(battle(), null)).kind).toBe('none')
  })
})

describe('buildBattleView name exposure', () => {
  const otherSideNames = /\b(Vera|Quinn|Wes|Park)\b/
  const mySideNames = /\b(Maya|Lopez|Sam|Chen|Ari|Stone)\b/

  it('a student sees their own MVP by first name and the other MVP anonymously', async () => {
    const v = await buildBattleView(battle(), { kind: 'student', userId: 'u2', position: 0, sideId: 's0' }, NOW)
    expect(v.sides[0].mvp).toEqual({ name: 'Maya', score: 8 })
    expect(v.sides[1].mvp).toEqual({ name: 'Westfield HS · Student 1', score: 9 })
    const json = JSON.stringify(v)
    expect(json).not.toMatch(otherSideNames)
    expect(json).not.toMatch(/Lopez|Chen|Stone/) // no last names at all
    expect(v.teacher).toBeUndefined()
    expect(v.me).toMatchObject({ bestScore: 6, attemptsUsed: 1, canPlay: true })
  })

  it("a teacher sees their own students' real names, never the other class's", async () => {
    const v = await buildBattleView(battle(), { kind: 'teacher', userId: 'T1', positions: [0] }, NOW)
    expect(v.sides[0].mvp?.name).toBe('Maya Lopez')
    expect(v.sides[1].mvp?.name).toBe('Westfield HS · Student 1')
    expect(v.teacher!.mySides[0].students.map((s) => s.name)).toEqual(['Maya Lopez', 'Sam Chen', 'Ari Stone'])
    expect(JSON.stringify(v)).not.toMatch(otherSideNames)
    // Only own-class ids were looked up for real names.
    const fullLookups = db.user.findMany.mock.calls.filter(([a]) => 'email' in a.select).flatMap(([a]) => a.where.id.in)
    expect(fullLookups.every((id: string) => ROSTER.C1.includes(id))).toBe(true)
  })

  it('the other teacher sees the mirror image', async () => {
    const v = await buildBattleView(battle(), { kind: 'teacher', userId: 'T2', positions: [1] }, NOW)
    expect(v.sides[1].mvp?.name).toBe('Vera Quinn')
    expect(v.sides[0].mvp?.name).toBe('Period 3 · Student 1')
    expect(JSON.stringify(v)).not.toMatch(mySideNames)
  })

  it('outsiders get no names at all', async () => {
    const v = await buildBattleView(battle(), { kind: 'none', userId: null }, NOW)
    const json = JSON.stringify(v)
    expect(json).not.toMatch(otherSideNames)
    expect(json).not.toMatch(mySideNames)
  })

  it('questions with answers reach a teacher only after the battle closes', async () => {
    const qs = [{ id: 1, question: 'Q?', options: ['a', 'b'], correctAnswer: 1 }]
    const open = await buildBattleView(battle({ questions: qs }), { kind: 'teacher', userId: 'T1', positions: [0] }, NOW)
    expect(open.teacher!.questions).toBeUndefined()
    const closed = await buildBattleView(
      battle({ questions: qs }),
      { kind: 'teacher', userId: 'T1', positions: [0] },
      new Date('2026-12-19T00:00:00Z'),
    )
    expect(closed.teacher!.questions).toHaveLength(1)
    expect(closed.winner).toBe(1)
  })
})
