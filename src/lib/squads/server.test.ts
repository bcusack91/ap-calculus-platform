import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

const db = vi.hoisted(() => ({
  squad: { findUnique: vi.fn() },
  squadMember: { findMany: vi.fn(), count: vi.fn(), findUnique: vi.fn() },
  squadReaction: { findMany: vi.fn(), count: vi.fn() },
  activeTimeDaily: { groupBy: vi.fn() },
  questionActivity: { groupBy: vi.fn() },
}))
vi.mock('@/lib/prisma', () => ({ prisma: db }))

import { listMySquads, loadSquadView, parseTz } from './server'

const day = (s: string) => new Date(`${s}T00:00:00.000Z`)
const user = (name: string, extra: Record<string, unknown> = {}) => ({
  name, alias: null, aliasStatus: 'NONE', nameFlagged: false, birthYear: 2009, ...extra,
})

const members = [
  { userId: 'u1', role: 'OWNER', joinedAt: new Date('2026-12-01'), user: user('Maya Lopez') },
  { userId: 'u2', role: 'MEMBER', joinedAt: new Date('2026-12-02'), user: user('Sam Chen') },
  { userId: 'u3', role: 'MEMBER', joinedAt: new Date('2026-12-03'), user: user('Kid Young', { birthYear: 2016 }) },
]

beforeEach(() => {
  vi.useFakeTimers()
  // Wednesday 2026-12-16, 15:00 UTC = 10:00 in UTC-5 (tz offset 300).
  vi.setSystemTime(new Date('2026-12-16T15:00:00Z'))
  db.squad.findUnique.mockResolvedValue({
    id: 's1', name: 'Calc Crew', code: 'ABC234', archived: false, goalType: 'MINUTES', goalTarget: 300,
    createdAt: new Date('2026-12-01'), members,
  })
  db.activeTimeDaily.groupBy.mockResolvedValue([
    // today: u1 + u2 studied 5+ min -> qualifies (threshold 2 of 3)
    { userId: 'u1', day: day('2026-12-16'), _sum: { seconds: 600 } },
    { userId: 'u2', day: day('2026-12-16'), _sum: { seconds: 300 } },
    // yesterday: u1 + u3
    { userId: 'u1', day: day('2026-12-15'), _sum: { seconds: 1200 } },
    { userId: 'u3', day: day('2026-12-15'), _sum: { seconds: 900 } },
    // Monday: only u2 -> breaks the streak
    { userId: 'u2', day: day('2026-12-14'), _sum: { seconds: 3000 } },
    // last week: not in the weekly total
    { userId: 'u1', day: day('2026-12-13'), _sum: { seconds: 6000 } },
  ])
  db.questionActivity.groupBy.mockResolvedValue([{ userId: 'u2', _sum: { answered: 42 } }])
  db.squadReaction.findMany.mockResolvedValue([
    { id: 'r1', kind: 'FIRE', fromUserId: 'u2', toUserId: 'u1', createdAt: new Date('2026-12-16T14:00:00Z') },
    { id: 'r2', kind: 'CHEER', fromUserId: 'gone', toUserId: null, createdAt: new Date('2026-12-15T14:00:00Z') },
  ])
  db.squadReaction.count.mockResolvedValue(3)
})
afterEach(() => {
  vi.useRealTimers()
  vi.clearAllMocks()
})

describe('parseTz', () => {
  it('parses and clamps the offset', () => {
    expect(parseTz('300')).toBe(300)
    expect(parseTz('-9999')).toBe(-840)
    expect(parseTz('abc')).toBeNull()
    expect(parseTz(null)).toBeNull()
  })
})

describe('loadSquadView', () => {
  it('returns null for non-members and archived squads', async () => {
    expect(await loadSquadView('s1', 'stranger', 300)).toBeNull()
    db.squad.findUnique.mockResolvedValueOnce({ archived: true, members })
    expect(await loadSquadView('s1', 'u1', 300)).toBeNull()
  })

  it('aggregates the week, the group streak, names and reactions', async () => {
    const v = (await loadSquadView('s1', 'u2', 300))!
    expect(v.weekStart).toBe('2026-12-14')
    // Names: first name only; under-13 shows "Student".
    expect(v.members.map((m) => m.name)).toEqual(['Maya', 'Sam', 'Student'])
    expect(JSON.stringify(v)).not.toMatch(/Lopez|Chen|Young/)
    const byId = Object.fromEntries(v.members.map((m) => [m.userId, m]))
    expect(byId.u1.minutesThisWeek).toBe(30) // 600 + 1200 s, last week excluded
    expect(byId.u2.minutesThisWeek).toBe(55) // 300 + 3000 s
    expect(byId.u2.questionsThisWeek).toBe(42)
    expect(byId.u3.studiedToday).toBe(false)
    expect(v.goal).toMatchObject({ current: 100, target: 300, percent: 33 })
    expect(v.streak).toMatchObject({ current: 2, threshold: 2, todayCount: 2, todayQualified: true })
    expect(v.leaderboard[0]).toMatchObject({ userId: 'u2', rank: 1 })
    expect(v.reactions[0]).toMatchObject({ fromName: 'Sam', toName: 'Maya', toYou: false })
    expect(v.reactions[1]).toMatchObject({ fromName: 'A former member', toName: null })
    expect(v.reactionsLeftToday).toBe(27)
    expect(v.yourRole).toBe('MEMBER')

    // Questions are counted from the student-local Monday midnight (UTC-5 -> 05:00Z).
    const qWhere = db.questionActivity.groupBy.mock.calls[0][0].where
    expect(qWhere.answeredAt.gte.toISOString()).toBe('2026-12-14T05:00:00.000Z')
  })
})

describe('group streak', () => {
  it('survives new members, and does not credit study from before someone joined', async () => {
    const at = (s: string) => new Date(`${s}T18:00:00Z`)
    const join = (userId: string, joinedAt: Date) => ({ userId, role: 'MEMBER', joinedAt, user: user(userId) })
    const squad = { id: 's1', name: 'Calc Crew', code: 'ABC234', archived: false, goalType: 'MINUTES', goalTarget: 300, createdAt: at('2026-12-10') }
    const old = ['a', 'b', 'c', 'd'].map((u) => join(u, at('2026-12-10')))
    const studied = ['2026-12-10', '2026-12-11', '2026-12-12', '2026-12-13', '2026-12-14', '2026-12-15']
      .flatMap((x) => ['a', 'b'].map((u) => ({ userId: u, day: day(x), _sum: { seconds: 600 } })))
    db.activeTimeDaily.groupBy.mockResolvedValue([...studied, { userId: 'a', day: day('2026-12-09'), _sum: { seconds: 600 } }, { userId: 'b', day: day('2026-12-09'), _sum: { seconds: 600 } }])
    db.squad.findUnique.mockResolvedValue({ ...squad, members: old })
    expect((await loadSquadView('s1', 'a', 300))!.streak.current).toBe(6)
    db.squad.findUnique.mockResolvedValue({ ...squad, members: [...old, join('e', at('2026-12-16')), join('f', at('2026-12-16'))] })
    expect((await loadSquadView('s1', 'a', 300))!.streak).toMatchObject({ current: 6, threshold: 3 })
  })
})

describe('listMySquads', () => {
  it('summarizes each active squad with one activity query', async () => {
    db.squadMember.findMany.mockResolvedValue([
      { role: 'OWNER', squad: { id: 's1', name: 'Calc Crew', goalType: 'QUESTIONS', goalTarget: 100, members } },
    ])
    const [s] = await listMySquads('u1', 300)
    expect(s).toMatchObject({ id: 's1', memberCount: 3, studiedToday: 2, yourRole: 'OWNER' })
    expect(s.goal).toMatchObject({ type: 'QUESTIONS', current: 42 })
    expect(s.yourRank).toBe(2)
    expect(db.activeTimeDaily.groupBy).toHaveBeenCalledTimes(1)
  })
})
