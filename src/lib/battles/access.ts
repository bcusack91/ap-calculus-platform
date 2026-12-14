/**
 * Who may use the teacher directory, teacher messaging and class battles.
 *
 *  - Own-class battles (both sides one teacher): any TEACHER or ADMIN.
 *  - Directory, messaging and cross-school battles: an ADMIN, or a TEACHER who
 *    redeemed an invite code that was not revoked (owner decision 8,
 *    invite-only at first).
 *  - Students never reach any of these: every route checks the DB role.
 */
import { prisma } from '@/lib/prisma'
import { berror } from './http'
import type { NextResponse } from 'next/server'

export interface TeacherUser {
  id: string
  role: 'TEACHER' | 'ADMIN'
  email: string | null
}

export type AccessResult = { ok: true; user: TeacherUser } | { ok: false; response: NextResponse }

/** The user, if their DB role is TEACHER or ADMIN (the JWT role can be stale). */
export async function requireTeacherUser(userId: string | null): Promise<AccessResult> {
  if (!userId) return { ok: false, response: berror(401, 'Please sign in.') }
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { id: true, role: true, email: true } })
  if (!user || (user.role !== 'TEACHER' && user.role !== 'ADMIN')) {
    return { ok: false, response: berror(403, 'Teacher access required.', 'NOT_TEACHER') }
  }
  return { ok: true, user: { id: user.id, role: user.role, email: user.email } }
}

export type DirectoryStatus = 'admin' | 'invited' | 'revoked' | 'none'

export async function directoryStatus(user: Pick<TeacherUser, 'id' | 'role'>): Promise<DirectoryStatus> {
  if (user.role === 'ADMIN') return 'admin'
  const invite = await prisma.teacherBattleInvite.findUnique({
    where: { usedById: user.id },
    select: { revokedAt: true },
  })
  if (!invite) return 'none'
  return invite.revokedAt ? 'revoked' : 'invited'
}

export function hasDirectoryAccess(status: DirectoryStatus): boolean {
  return status === 'admin' || status === 'invited'
}

/** A teacher with directory access (invited and not revoked, or an admin). */
export async function requireDirectoryAccess(userId: string | null): Promise<AccessResult> {
  const base = await requireTeacherUser(userId)
  if (!base.ok) return base
  const status = await directoryStatus(base.user)
  if (status === 'revoked') {
    return { ok: false, response: berror(403, 'Your access to the teacher directory was turned off. Contact support if this is a mistake.', 'ACCESS_REVOKED') }
  }
  if (!hasDirectoryAccess(status)) {
    return { ok: false, response: berror(403, 'The teacher directory is invite-only for now. Enter your invite code to join.', 'INVITE_REQUIRED') }
  }
  return base
}

/** Whether either teacher has blocked the other. */
export async function isBlockedBetween(a: string, b: string): Promise<boolean> {
  const n = await prisma.teacherBlock.count({
    where: { OR: [{ blockerId: a, blockedId: b }, { blockerId: b, blockedId: a }] },
  })
  return n > 0
}

/** The thread when `userId` is one of its two teachers; null otherwise (admins included). */
export async function threadForParticipant(threadId: string, userId: string) {
  const thread = await prisma.teacherThread.findUnique({
    where: { id: threadId },
    select: { id: true, teacherAId: true, teacherBId: true, createdAt: true, lastMessageAt: true },
  })
  if (!thread) return null
  if (thread.teacherAId !== userId && thread.teacherBId !== userId) return null
  return thread
}

export function otherTeacherId(thread: { teacherAId: string; teacherBId: string }, me: string): string {
  return thread.teacherAId === me ? thread.teacherBId : thread.teacherAId
}

/** Whether a teacher still has directory access (for messaging them or battling them). */
export async function teacherIsReachable(teacherId: string): Promise<boolean> {
  const u = await prisma.user.findUnique({ where: { id: teacherId }, select: { id: true, role: true } })
  if (!u || (u.role !== 'TEACHER' && u.role !== 'ADMIN')) return false
  return hasDirectoryAccess(await directoryStatus({ id: u.id, role: u.role }))
}
