/** Battle lists for the teacher page and the student card. Aggregates only. */
import { prisma } from '@/lib/prisma'
import { battlePhase, type BattlePhase } from './logic'
import { courseName } from './server'

export interface BattleSummary {
  id: string
  status: string
  phase: BattlePhase
  format: string
  courseName: string
  questionCount: number
  opensAt: string | null
  closesAt: string | null
  ownClasses: boolean
  myLabel: string
  otherLabel: string
  /** Stored final class scores (mine, theirs) once the battle closed and was viewed. */
  myScore: number | null
  otherScore: number | null
  waitingOnMe: boolean
  threadId: string | null
}

const RECENT_DAYS = 21

export async function teacherBattles(teacherId: string, now: Date = new Date()): Promise<BattleSummary[]> {
  const rows = await prisma.classBattle.findMany({
    where: { sides: { some: { teacherId } } },
    include: { sides: { orderBy: { position: 'asc' } } },
    orderBy: { createdAt: 'desc' },
    take: 100,
  })
  return rows.map((b) => {
    const own = b.sides.every((s) => s.teacherId === teacherId)
    const mine = b.sides.find((s) => s.teacherId === teacherId)!
    const other = own ? b.sides.find((s) => s.id !== mine.id) : b.sides.find((s) => s.teacherId !== teacherId)
    return {
      id: b.id,
      status: b.status,
      phase: battlePhase(b, now),
      format: b.format,
      courseName: courseName(b.courseSlug),
      questionCount: b.questionCount,
      opensAt: b.opensAt?.toISOString() ?? null,
      closesAt: b.closesAt?.toISOString() ?? null,
      ownClasses: own,
      myLabel: mine.label,
      otherLabel: other?.label ?? '',
      myScore: mine.finalScore ?? null,
      otherScore: other?.finalScore ?? null,
      waitingOnMe: b.status === 'PROPOSED' && b.sides.some((s) => s.teacherId === teacherId && (!s.agreedAt || !s.classroomId)),
      threadId: b.threadId,
    }
  })
}

/** Battles open, upcoming or recently finished for the student's classes. */
export async function studentBattles(userId: string, now: Date = new Date()): Promise<BattleSummary[]> {
  const memberships = await prisma.classroomMember.findMany({
    where: { userId, isActive: true },
    select: { classroomId: true },
  })
  const classIds = memberships.map((m) => m.classroomId)
  if (classIds.length === 0) return []
  const since = new Date(now.getTime() - RECENT_DAYS * 24 * 60 * 60 * 1000)
  const rows = await prisma.classBattle.findMany({
    where: { status: 'ACCEPTED', closesAt: { gt: since }, sides: { some: { classroomId: { in: classIds } } } },
    include: { sides: { orderBy: { position: 'asc' } } },
    orderBy: { opensAt: 'desc' },
    take: 20,
  })
  const mineSet = new Set(classIds)
  return rows.map((b) => {
    const mine = b.sides.find((s) => s.classroomId && mineSet.has(s.classroomId))!
    const other = b.sides.find((s) => s.id !== mine.id)
    return {
      id: b.id,
      status: b.status,
      phase: battlePhase(b, now),
      format: b.format,
      courseName: courseName(b.courseSlug),
      questionCount: b.questionCount,
      opensAt: b.opensAt?.toISOString() ?? null,
      closesAt: b.closesAt?.toISOString() ?? null,
      ownClasses: b.sides.every((s) => s.teacherId === b.sides[0].teacherId),
      myLabel: mine.label,
      otherLabel: other?.label ?? '',
      myScore: mine.finalScore ?? null,
      otherScore: other?.finalScore ?? null,
      waitingOnMe: false,
      threadId: null,
    }
  })
}
