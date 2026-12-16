import { describe, it, expect } from 'vitest'
import {
  addDays,
  canChangeGoal,
  canCreateSquad,
  canJoinSquad,
  canReact,
  canRemoveMember,
  checkSquadName,
  cleanReportNote,
  dayKeyOf,
  generateSquadCode,
  isSquadReportReason,
  nextSquadOwner,
  normalizeSquadCode,
  squadGoalProgress,
  squadGroupStreak,
  squadStreakThreshold,
  squadWeekStart,
  squadWeeklyLeaderboard,
  validateSquadGoal,
} from './logic'
import {
  SQUAD_CODE_ALPHABET,
  SQUAD_MAX_MEMBERS,
  SQUAD_MAX_PER_USER,
  SQUAD_REACTIONS_PER_DAY,
  SQUAD_REPORT_NOTE_MAX,
} from './constants'

const d = (s: string) => new Date(`${s}T00:00:00.000Z`)

describe('codes', () => {
  it('generates 6-character codes from the safe alphabet', () => {
    for (let i = 0; i < 200; i++) {
      const code = generateSquadCode()
      expect(code).toHaveLength(6)
      for (const ch of code) expect(SQUAD_CODE_ALPHABET).toContain(ch)
    }
  })
  it('never indexes past the alphabet even when rand returns ~1', () => {
    expect(generateSquadCode(() => 0.9999999999)).toBe('999999')
    expect(generateSquadCode(() => 0)).toBe('AAAAAA')
  })
  it('normalizes case, spaces and dashes', () => {
    expect(normalizeSquadCode(' abc-def ')).toBe('ABCDEF')
    expect(normalizeSquadCode('abc 234')).toBe('ABC234')
  })
  it('rejects look-alikes, wrong length and non-strings', () => {
    expect(normalizeSquadCode('ABCDE0')).toBeNull()
    expect(normalizeSquadCode('ABCDEI')).toBeNull()
    expect(normalizeSquadCode('ABCDE')).toBeNull()
    expect(normalizeSquadCode('ABCDEFG')).toBeNull()
    expect(normalizeSquadCode(123456)).toBeNull()
  })
})

describe('squad names', () => {
  it('accepts ordinary names and tidies spaces', () => {
    expect(checkSquadName('  Calc   Crew 2027 ')).toEqual({ ok: true, name: 'Calc Crew 2027' })
  })
  it('refuses empty, too long, contact details and profanity', () => {
    expect(checkSquadName('').ok).toBe(false)
    expect(checkSquadName(null).ok).toBe(false)
    expect(checkSquadName('A very long squad name indeed').ok).toBe(false)
    expect(checkSquadName('snap me at bob').ok).toBe(false)
    const bad = checkSquadName('shit squad')
    expect(bad.ok).toBe(false)
    if (!bad.ok) expect(bad.reason).toMatch(/squad name/i)
  })
})

describe('weeks and days', () => {
  it('weeks start on Monday', () => {
    expect(dayKeyOf(squadWeekStart(d('2026-12-14')))).toBe('2026-12-14') // Monday
    expect(dayKeyOf(squadWeekStart(d('2026-12-16')))).toBe('2026-12-14') // Wednesday
    expect(dayKeyOf(squadWeekStart(d('2026-12-20')))).toBe('2026-12-14') // Sunday
    expect(dayKeyOf(squadWeekStart(d('2027-01-01')))).toBe('2026-12-28') // across the year
  })
  it('adds days', () => {
    expect(dayKeyOf(addDays(d('2026-12-31'), 1))).toBe('2027-01-01')
  })
})

describe('weekly goal', () => {
  it('validates goal type and range', () => {
    expect(validateSquadGoal('MINUTES', 300).ok).toBe(true)
    expect(validateSquadGoal('QUESTIONS', '250').ok).toBe(true)
    expect(validateSquadGoal('MINUTES', 10).ok).toBe(false)
    expect(validateSquadGoal('MINUTES', 2.5).ok).toBe(false)
    expect(validateSquadGoal('XP', 100).ok).toBe(false)
  })
  it('measures minutes or questions and caps the percent', () => {
    expect(squadGoalProgress('MINUTES', 300, { minutes: 150.7, questions: 999 })).toEqual({
      type: 'MINUTES', current: 150, target: 300, percent: 50, done: false,
    })
    const q = squadGoalProgress('QUESTIONS', 100, { minutes: 0, questions: 140 })
    expect(q.percent).toBe(100)
    expect(q.done).toBe(true)
  })
})

describe('group streak', () => {
  it('threshold is half the squad, at least 2, and 1 when solo', () => {
    expect(squadStreakThreshold(1)).toBe(1)
    expect(squadStreakThreshold(2)).toBe(2)
    expect(squadStreakThreshold(3)).toBe(2)
    expect(squadStreakThreshold(4)).toBe(2)
    expect(squadStreakThreshold(5)).toBe(3)
    expect(squadStreakThreshold(8)).toBe(4)
  })
  it('counts consecutive qualifying days including today', () => {
    const counts = { '2026-12-14': 3, '2026-12-13': 2, '2026-12-12': 4, '2026-12-11': 1 }
    const s = squadGroupStreak(counts, 4, d('2026-12-14'))
    expect(s).toEqual({ current: 3, threshold: 2, todayCount: 3, todayQualified: true })
  })
  it('today not qualifying yet does not break the streak', () => {
    const counts = new Map([['2026-12-14', 1], ['2026-12-13', 2], ['2026-12-12', 2]])
    const s = squadGroupStreak(counts, 3, d('2026-12-14'))
    expect(s.current).toBe(2)
    expect(s.todayQualified).toBe(false)
    expect(s.todayCount).toBe(1)
  })
  it('a missed day breaks it', () => {
    const counts = { '2026-12-14': 2, '2026-12-12': 2 }
    expect(squadGroupStreak(counts, 2, d('2026-12-14')).current).toBe(1)
    expect(squadGroupStreak({}, 2, d('2026-12-14')).current).toBe(0)
  })
  it('a friend joining today does not wipe the streak (size on each day counts)', () => {
    const counts = new Map<string, number>()
    for (let i = 1; i <= 15; i++) counts.set(`2026-12-${String(i).padStart(2, '0')}`, 2)
    const today = d('2026-12-16')
    const sizeOn = (day: string) => (day >= '2026-12-16' ? 5 : 4)
    expect(squadGroupStreak(counts, sizeOn, today)).toMatchObject({ current: 15, threshold: 3, todayQualified: false })
    // From the day after, the bigger squad needs three.
    counts.set('2026-12-16', 2)
    expect(squadGroupStreak(counts, sizeOn, d('2026-12-17')).current).toBe(0)
  })
  it('stops at the lookback window', () => {
    const counts: Record<string, number> = {}
    for (let i = 0; i < 100; i++) counts[dayKeyOf(addDays(d('2026-12-14'), -i))] = 5
    expect(squadGroupStreak(counts, 5, d('2026-12-14'), 60).current).toBe(60)
  })
})

describe('weekly leaderboard', () => {
  const rows = [
    { userId: 'a', name: 'Sam', minutes: 40, questions: 10 },
    { userId: 'b', name: 'Ana', minutes: 90, questions: 10 },
    { userId: 'c', name: 'Leo', minutes: 40, questions: 50 },
  ]
  it('ranks by the goal metric, ties share a rank and sort by name', () => {
    const byMin = squadWeeklyLeaderboard(rows, 'MINUTES')
    expect(byMin.map((r) => [r.name, r.rank, r.value])).toEqual([
      ['Ana', 1, 90],
      ['Leo', 2, 40],
      ['Sam', 2, 40],
    ])
    const byQ = squadWeeklyLeaderboard(rows, 'QUESTIONS')
    expect(byQ.map((r) => [r.name, r.rank])).toEqual([
      ['Leo', 1],
      ['Ana', 2],
      ['Sam', 2],
    ])
  })
})

describe('permissions', () => {
  const now = new Date('2026-12-14T12:00:00Z')
  it('under-13 cannot create; others can until the squad limit', () => {
    expect(canCreateSquad({ birthYear: 2015, activeSquads: 0, now })).toMatchObject({ ok: false, code: 'UNDER_13' })
    expect(canCreateSquad({ birthYear: 2010, activeSquads: 0, now }).ok).toBe(true)
    expect(canCreateSquad({ birthYear: null, activeSquads: 0, now }).ok).toBe(true)
    expect(canCreateSquad({ birthYear: 2010, activeSquads: SQUAD_MAX_PER_USER, now })).toMatchObject({ code: 'SQUAD_LIMIT' })
  })
  it('join checks archived, duplicate, full and per-user limit', () => {
    const base = { archived: false, memberCount: 3, alreadyMember: false, activeSquads: 0 }
    expect(canJoinSquad(base).ok).toBe(true)
    expect(canJoinSquad({ ...base, archived: true })).toMatchObject({ code: 'NOT_FOUND' })
    expect(canJoinSquad({ ...base, alreadyMember: true })).toMatchObject({ code: 'ALREADY_MEMBER' })
    expect(canJoinSquad({ ...base, memberCount: SQUAD_MAX_MEMBERS })).toMatchObject({ code: 'SQUAD_FULL' })
    expect(canJoinSquad({ ...base, memberCount: SQUAD_MAX_MEMBERS - 1 }).ok).toBe(true)
    expect(canJoinSquad({ ...base, activeSquads: SQUAD_MAX_PER_USER })).toMatchObject({ code: 'SQUAD_LIMIT' })
  })
  it('only the owner removes, never themselves, only members', () => {
    const base = { actorRole: 'OWNER' as const, actorId: 'o', targetId: 'm', targetIsMember: true }
    expect(canRemoveMember(base).ok).toBe(true)
    expect(canRemoveMember({ ...base, actorRole: 'MEMBER' })).toMatchObject({ code: 'FORBIDDEN' })
    expect(canRemoveMember({ ...base, targetId: 'o' })).toMatchObject({ code: 'SELF' })
    expect(canRemoveMember({ ...base, targetIsMember: false })).toMatchObject({ code: 'NOT_MEMBER' })
  })
  it('only the owner changes the goal', () => {
    expect(canChangeGoal('OWNER').ok).toBe(true)
    expect(canChangeGoal('MEMBER').ok).toBe(false)
  })
  it('reactions: fixed kinds, members only, not self, daily cap', () => {
    const base = { kind: 'FIRE', fromUserId: 'a', toUserId: 'b', toIsMember: true, sentToday: 0 }
    expect(canReact(base).ok).toBe(true)
    expect(canReact({ ...base, toUserId: null, toIsMember: false }).ok).toBe(true)
    expect(canReact({ ...base, kind: 'hello there' })).toMatchObject({ code: 'BAD_KIND' })
    expect(canReact({ ...base, toUserId: 'a' })).toMatchObject({ code: 'SELF' })
    expect(canReact({ ...base, toIsMember: false })).toMatchObject({ code: 'NOT_MEMBER' })
    expect(canReact({ ...base, sentToday: SQUAD_REACTIONS_PER_DAY })).toMatchObject({ code: 'REACTION_LIMIT' })
  })
})

describe('reports and ownership', () => {
  it('accepts only the fixed report reasons', () => {
    expect(isSquadReportReason('HARASSMENT')).toBe(true)
    expect(isSquadReportReason('mean')).toBe(false)
  })
  it('trims and caps the private note', () => {
    expect(cleanReportNote('   ')).toBeNull()
    expect(cleanReportNote(5)).toBeNull()
    expect(cleanReportNote('x'.repeat(900))).toHaveLength(SQUAD_REPORT_NOTE_MAX)
  })
  it('hands ownership to the earliest-joined remaining member', () => {
    const t = (s: string) => new Date(s)
    expect(
      nextSquadOwner([
        { userId: 'z', joinedAt: t('2026-12-03') },
        { userId: 'y', joinedAt: t('2026-12-01') },
      ])?.userId,
    ).toBe('y')
    expect(nextSquadOwner([])).toBeNull()
  })
})
