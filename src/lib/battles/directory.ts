/**
 * Teacher directory and teacher-to-teacher threads (Plan E11.1-2).
 * Listings show only what the teacher chose to list: display name, optional
 * school, state, courses, level, time zone and class size band. Never an email
 * address and never student data.
 */
import { prisma } from '@/lib/prisma'
import { PUBLIC_NAME_SELECT, teacherDisplayName } from '@/lib/display-name'
import { listSupportedCourses } from '@/lib/teacher-lobby-courses'

export interface ListingView {
  teacherId: string
  displayName: string
  schoolName: string | null
  state: string
  timeZone: string
  level: string
  classSizeBand: string
  courses: { slug: string; name: string }[]
  note: string | null
  visible: boolean
}

const courseNames = (): Map<string, string> => new Map(listSupportedCourses().map((c) => [c.slug, c.name]))

export function knownBattleCourse(slug: string): boolean {
  return courseNames().has(slug)
}

type ListingRow = {
  teacherId: string
  displayName: string
  schoolName: string | null
  state: string
  timeZone: string
  level: string
  classSizeBand: string
  courses: string[]
  note: string | null
  visible: boolean
}

export function toListingView(l: ListingRow): ListingView {
  const names = courseNames()
  return {
    teacherId: l.teacherId,
    displayName: l.displayName,
    schoolName: l.schoolName,
    state: l.state,
    timeZone: l.timeZone,
    level: l.level,
    classSizeBand: l.classSizeBand,
    courses: l.courses.map((slug) => ({ slug, name: names.get(slug) ?? slug })),
    note: l.note,
    visible: l.visible,
  }
}

const LISTING_SELECT = {
  teacherId: true, displayName: true, schoolName: true, state: true, timeZone: true,
  level: true, classSizeBand: true, courses: true, note: true, visible: true,
} as const

export interface BrowseFilters {
  course?: string | null
  level?: string | null
  state?: string | null
  timeZone?: string | null
  classSizeBand?: string | null
}

/**
 * Visible listings from teachers who still have directory access, excluding
 * the viewer and anyone either side has blocked.
 */
export async function browseListings(viewerId: string, f: BrowseFilters): Promise<ListingView[]> {
  const blocks = await prisma.teacherBlock.findMany({
    where: { OR: [{ blockerId: viewerId }, { blockedId: viewerId }] },
    select: { blockerId: true, blockedId: true },
  })
  const hidden = new Set<string>([viewerId])
  for (const b of blocks) hidden.add(b.blockerId === viewerId ? b.blockedId : b.blockerId)
  const rows = await prisma.teacherDirectoryListing.findMany({
    where: {
      visible: true,
      teacherId: { notIn: [...hidden] },
      ...(f.course ? { courses: { has: f.course } } : {}),
      ...(f.level ? { level: f.level } : {}),
      ...(f.state ? { state: f.state } : {}),
      ...(f.timeZone ? { timeZone: f.timeZone } : {}),
      ...(f.classSizeBand ? { classSizeBand: f.classSizeBand } : {}),
      // Invite-only: an active (unrevoked) invite, or an admin account.
      teacher: {
        OR: [
          { role: 'ADMIN' },
          { role: 'TEACHER', teacherBattleInviteUsed: { is: { revokedAt: null } } },
        ],
      },
    },
    select: LISTING_SELECT,
    orderBy: { updatedAt: 'desc' },
    take: 200,
  })
  return rows.map(toListingView)
}

export async function myListing(teacherId: string): Promise<ListingView | null> {
  const row = await prisma.teacherDirectoryListing.findUnique({ where: { teacherId }, select: LISTING_SELECT })
  return row ? toListingView(row) : null
}

/** How a teacher is named to another teacher: their listing name, else their account name. */
export async function teacherNames(ids: string[]): Promise<Map<string, string>> {
  if (ids.length === 0) return new Map()
  const [listings, users] = await Promise.all([
    prisma.teacherDirectoryListing.findMany({ where: { teacherId: { in: ids } }, select: { teacherId: true, displayName: true, schoolName: true } }),
    prisma.user.findMany({ where: { id: { in: ids } }, select: { id: true, ...PUBLIC_NAME_SELECT } }),
  ])
  const out = new Map<string, string>()
  for (const u of users) out.set(u.id, teacherDisplayName(u, 'Teacher'))
  for (const l of listings) out.set(l.teacherId, l.schoolName ? `${l.displayName} (${l.schoolName})` : l.displayName)
  return out
}

export interface ThreadSummary {
  id: string
  otherTeacherId: string
  otherName: string
  lastMessageAt: string
  lastSnippet: string | null
  unread: number
  blocked: boolean
  openBattles: number
}

export async function listThreads(userId: string): Promise<ThreadSummary[]> {
  const threads = await prisma.teacherThread.findMany({
    where: { OR: [{ teacherAId: userId }, { teacherBId: userId }] },
    orderBy: { lastMessageAt: 'desc' },
    take: 100,
    select: {
      id: true, teacherAId: true, teacherBId: true, lastMessageAt: true,
      messages: { orderBy: { createdAt: 'desc' }, take: 1, select: { body: true } },
      battles: { where: { status: { in: ['PROPOSED', 'ACCEPTED'] } }, select: { id: true } },
    },
  })
  const otherIds = threads.map((t) => (t.teacherAId === userId ? t.teacherBId : t.teacherAId))
  const [names, unread, blocks] = await Promise.all([
    teacherNames(otherIds),
    prisma.teacherMessage.groupBy({
      by: ['threadId'],
      where: { threadId: { in: threads.map((t) => t.id) }, senderId: { not: userId }, readAt: null },
      _count: { _all: true },
    }),
    prisma.teacherBlock.findMany({
      where: { OR: [{ blockerId: userId, blockedId: { in: otherIds } }, { blockedId: userId, blockerId: { in: otherIds } }] },
      select: { blockerId: true, blockedId: true },
    }),
  ])
  const unreadBy = new Map(unread.map((u) => [u.threadId, u._count._all]))
  const blockedIds = new Set(blocks.map((b) => (b.blockerId === userId ? b.blockedId : b.blockerId)))
  return threads.map((t, i) => {
    const other = otherIds[i]
    const last = t.messages[0]?.body ?? null
    return {
      id: t.id,
      otherTeacherId: other,
      otherName: names.get(other) ?? 'Teacher',
      lastMessageAt: t.lastMessageAt.toISOString(),
      lastSnippet: last ? (last.length > 120 ? `${last.slice(0, 119)}…` : last) : null,
      unread: unreadBy.get(t.id) ?? 0,
      blocked: blockedIds.has(other),
      openBattles: t.battles.length,
    }
  })
}

/** Unread teacher messages, for a nav badge. */
export async function unreadMessageCount(userId: string): Promise<number> {
  return prisma.teacherMessage.count({
    where: {
      readAt: null,
      senderId: { not: userId },
      thread: { OR: [{ teacherAId: userId }, { teacherBId: userId }] },
    },
  })
}
