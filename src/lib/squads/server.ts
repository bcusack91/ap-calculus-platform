/**
 * Squad data loading (Prisma). Pure rules live in logic.ts.
 *
 * Activity comes from the same tables as the student's own study-time page:
 * ActiveTimeDaily (minutes, per student-local day) and QuestionActivity
 * (questions answered). Only per-member weekly totals and a "studied today"
 * flag leave the server; never names beyond studentPublicName.
 */
import { prisma } from '@/lib/prisma'
import { studentLocalDay } from '@/lib/study-tracking'
import {
  SQUAD_MAX_MEMBERS,
  SQUAD_REACTIONS_PER_DAY,
  SQUAD_STREAK_LOOKBACK_DAYS,
  SQUAD_STUDIED_DAY_MIN_SECONDS,
  type SquadGoalTypeValue,
  type SquadRoleValue,
} from './constants'
import {
  addDays,
  dayKeyOf,
  squadGoalProgress,
  squadGroupStreak,
  squadWeekStart,
  squadWeeklyLeaderboard,
} from './logic'
import { SQUAD_NAME_SELECT, squadMemberName } from './names'
import type { SquadMemberView, SquadSummary, SquadView } from './types'

/** Clamp the client's getTimezoneOffset() value; null when absent or invalid. */
export function parseTz(raw: string | null | undefined): number | null {
  if (raw == null || raw === '') return null
  const n = Number(raw)
  if (!Number.isFinite(n)) return null
  return Math.max(-14 * 60, Math.min(14 * 60, Math.round(n)))
}

/** The real instant a student-local midnight (UTC-encoded day) begins. */
function localMidnightInstant(day: Date, tz: number | null): Date {
  return new Date(day.getTime() + (tz ?? 0) * 60_000)
}

interface ActivitySnapshot {
  today: Date
  weekStart: Date
  /** userId -> dayKey -> seconds */
  secondsByUserDay: Map<string, Map<string, number>>
  /** userId -> seconds since weekStart */
  weekSecondsByUser: Map<string, number>
  /** userId -> questions answered since weekStart */
  weekQuestionsByUser: Map<string, number>
}

async function loadActivity(userIds: string[], tz: number | null, now = new Date()): Promise<ActivitySnapshot> {
  const today = studentLocalDay(now, tz)
  const weekStart = squadWeekStart(today)
  const lookbackFrom = addDays(today, -(SQUAD_STREAK_LOOKBACK_DAYS + 1))
  const from = lookbackFrom < weekStart ? lookbackFrom : weekStart
  const secondsByUserDay = new Map<string, Map<string, number>>()
  const weekSecondsByUser = new Map<string, number>()
  const weekQuestionsByUser = new Map<string, number>()
  if (userIds.length === 0) return { today, weekStart, secondsByUserDay, weekSecondsByUser, weekQuestionsByUser }

  const [timeRows, questionRows] = await Promise.all([
    prisma.activeTimeDaily.groupBy({
      by: ['userId', 'day'],
      where: { userId: { in: userIds }, day: { gte: from } },
      _sum: { seconds: true },
    }),
    prisma.questionActivity.groupBy({
      by: ['userId'],
      where: { userId: { in: userIds }, answeredAt: { gte: localMidnightInstant(weekStart, tz) } },
      _sum: { answered: true },
    }),
  ])

  for (const r of timeRows) {
    const secs = r._sum.seconds ?? 0
    const key = dayKeyOf(r.day)
    let m = secondsByUserDay.get(r.userId)
    if (!m) secondsByUserDay.set(r.userId, (m = new Map()))
    m.set(key, (m.get(key) ?? 0) + secs)
    if (r.day >= weekStart) weekSecondsByUser.set(r.userId, (weekSecondsByUser.get(r.userId) ?? 0) + secs)
  }
  for (const r of questionRows) weekQuestionsByUser.set(r.userId, r._sum.answered ?? 0)
  return { today, weekStart, secondsByUserDay, weekSecondsByUser, weekQuestionsByUser }
}

interface MemberRow {
  userId: string
  role: SquadRoleValue
  name: string
  /** Student-local day they joined ("YYYY-MM-DD"). */
  joinedDay: string
}

function squadStats(
  squad: { goalType: SquadGoalTypeValue; goalTarget: number },
  members: MemberRow[],
  viewerId: string,
  act: ActivitySnapshot,
) {
  const todayKey = dayKeyOf(act.today)
  const memberViews: SquadMemberView[] = members.map((m) => ({
    userId: m.userId,
    name: m.name,
    role: m.role,
    isYou: m.userId === viewerId,
    minutesThisWeek: Math.floor((act.weekSecondsByUser.get(m.userId) ?? 0) / 60),
    questionsThisWeek: act.weekQuestionsByUser.get(m.userId) ?? 0,
    studiedToday: (act.secondsByUserDay.get(m.userId)?.get(todayKey) ?? 0) >= SQUAD_STUDIED_DAY_MIN_SECONDS,
  }))

  const studiedCountByDay = new Map<string, number>()
  for (const m of members) {
    const days = act.secondsByUserDay.get(m.userId)
    if (!days) continue
    for (const [key, secs] of days) {
      // Only days they were in the squad: their earlier study is not the squad's.
      if (key >= m.joinedDay && secs >= SQUAD_STUDIED_DAY_MIN_SECONDS) studiedCountByDay.set(key, (studiedCountByDay.get(key) ?? 0) + 1)
    }
  }

  const totals = memberViews.reduce(
    (acc, m) => ({ minutes: acc.minutes + m.minutesThisWeek, questions: acc.questions + m.questionsThisWeek }),
    { minutes: 0, questions: 0 },
  )
  const leaderboard = squadWeeklyLeaderboard(
    memberViews.map((m) => ({ userId: m.userId, name: m.name, minutes: m.minutesThisWeek, questions: m.questionsThisWeek })),
    squad.goalType,
  )
  return {
    members: memberViews,
    goal: squadGoalProgress(squad.goalType, squad.goalTarget, totals),
    // Judged by who was in the squad on each day, so inviting a friend never wipes it.
    streak: squadGroupStreak(studiedCountByDay, (day) => members.filter((m) => m.joinedDay <= day).length, act.today),
    leaderboard,
  }
}

const MEMBER_INCLUDE = {
  orderBy: { joinedAt: 'asc' as const },
  select: { userId: true, role: true, joinedAt: true, user: { select: SQUAD_NAME_SELECT } },
}

function memberRow(
  m: { userId: string; role: SquadRoleValue; joinedAt: Date; user: Parameters<typeof squadMemberName>[0] },
  tz: number | null,
): MemberRow {
  return { userId: m.userId, role: m.role, name: squadMemberName(m.user), joinedDay: dayKeyOf(studentLocalDay(m.joinedAt, tz)) }
}

/** The full squad page, or null when it doesn't exist, is archived, or the viewer isn't a member. */
export async function loadSquadView(squadId: string, viewerId: string, tz: number | null): Promise<SquadView | null> {
  const squad = await prisma.squad.findUnique({
    where: { id: squadId },
    include: { members: MEMBER_INCLUDE },
  })
  if (!squad || squad.archived) return null
  const me = squad.members.find((m) => m.userId === viewerId)
  if (!me) return null

  const members = squad.members.map((m) => memberRow(m, tz))
  const now = new Date()
  const act = await loadActivity(members.map((m) => m.userId), tz, now)
  const stats = squadStats(squad, members, viewerId, act)

  const nameById = new Map(members.map((m) => [m.userId, m.name]))
  const [reactions, sentToday] = await Promise.all([
    prisma.squadReaction.findMany({
      where: { squadId, createdAt: { gte: addDays(now, -7) } },
      orderBy: { createdAt: 'desc' },
      take: 20,
      select: { id: true, kind: true, fromUserId: true, toUserId: true, createdAt: true },
    }),
    prisma.squadReaction.count({
      where: { squadId, fromUserId: viewerId, createdAt: { gte: localMidnightInstant(act.today, tz) } },
    }),
  ])

  return {
    id: squad.id,
    name: squad.name,
    code: squad.code,
    yourRole: me.role,
    createdAt: squad.createdAt.toISOString(),
    weekStart: dayKeyOf(act.weekStart),
    goal: stats.goal,
    streak: stats.streak,
    members: stats.members,
    leaderboard: stats.leaderboard,
    reactions: reactions.map((r) => ({
      id: r.id,
      kind: r.kind,
      fromName: nameById.get(r.fromUserId) ?? 'A former member',
      toName: r.toUserId ? (nameById.get(r.toUserId) ?? 'a former member') : null,
      toYou: r.toUserId === viewerId,
      createdAt: r.createdAt.toISOString(),
    })),
    reactionsLeftToday: Math.max(0, SQUAD_REACTIONS_PER_DAY - sentToday),
    maxMembers: SQUAD_MAX_MEMBERS,
  }
}

/** The viewer's active squads with goal and streak (for /squads and the dashboard card). */
export async function listMySquads(viewerId: string, tz: number | null): Promise<SquadSummary[]> {
  const memberships = await prisma.squadMember.findMany({
    where: { userId: viewerId, squad: { archived: false } },
    orderBy: { joinedAt: 'asc' },
    select: {
      role: true,
      squad: {
        select: { id: true, name: true, goalType: true, goalTarget: true, members: MEMBER_INCLUDE },
      },
    },
  })
  const allIds = [...new Set(memberships.flatMap((m) => m.squad.members.map((x) => x.userId)))]
  const act = await loadActivity(allIds, tz)
  return memberships.map(({ role, squad }) => {
    const members = squad.members.map((m) => memberRow(m, tz))
    const stats = squadStats(squad, members, viewerId, act)
    return {
      id: squad.id,
      name: squad.name,
      yourRole: role,
      memberCount: members.length,
      goal: stats.goal,
      streak: stats.streak,
      studiedToday: stats.members.filter((m) => m.studiedToday).length,
      yourRank: stats.leaderboard.find((r) => r.userId === viewerId)?.rank ?? members.length,
    }
  })
}

/** Active (non-archived) squads the user belongs to. */
export function countActiveSquads(userId: string): Promise<number> {
  return prisma.squadMember.count({ where: { userId, squad: { archived: false } } })
}

/** The viewer's membership row, or null (archived squads count as missing). */
export async function getMembership(squadId: string, userId: string) {
  const m = await prisma.squadMember.findUnique({
    where: { squadId_userId: { squadId, userId } },
    select: { role: true, squad: { select: { archived: true } } },
  })
  if (!m || m.squad.archived) return null
  return { role: m.role }
}
