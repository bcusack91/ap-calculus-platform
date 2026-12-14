/**
 * Teacher-to-teacher messages: send (find-or-create the thread), read, and
 * the thread view. Adults only: every caller passed requireDirectoryAccess.
 */
import { prisma } from '@/lib/prisma'
import { isBlockedBetween, otherTeacherId, teacherIsReachable } from './access'
import { checkMessageBody, orderedPair } from './logic'
import { notifyTeacherOfMessage } from './notify'
import { teacherNames } from './directory'
import { battlePhase } from './logic'
import { courseName } from './server'

export type SendResult =
  | { ok: true; threadId: string; messageId: string }
  | { ok: false; status: number; error: string; code?: string }

export async function sendTeacherMessage(params: {
  senderId: string
  recipientId: string
  rawBody: unknown
  now?: Date
}): Promise<SendResult> {
  const { senderId, recipientId } = params
  const now = params.now ?? new Date()
  if (senderId === recipientId) return { ok: false, status: 400, error: 'You cannot message yourself.' }
  const body = checkMessageBody(params.rawBody)
  if (!body.ok) return { ok: false, status: 400, error: body.reason, code: 'BAD_MESSAGE' }
  if (await isBlockedBetween(senderId, recipientId)) {
    return { ok: false, status: 403, error: 'You cannot message this teacher.', code: 'BLOCKED' }
  }
  if (!(await teacherIsReachable(recipientId))) {
    return { ok: false, status: 403, error: 'This teacher is not in the directory.', code: 'UNREACHABLE' }
  }
  const [a, b] = orderedPair(senderId, recipientId)
  const thread = await prisma.teacherThread.upsert({
    where: { teacherAId_teacherBId: { teacherAId: a, teacherBId: b } },
    create: { teacherAId: a, teacherBId: b, lastMessageAt: now },
    update: { lastMessageAt: now },
    select: { id: true },
  })
  const msg = await prisma.teacherMessage.create({
    data: { threadId: thread.id, senderId, body: body.value, createdAt: now },
    select: { id: true },
  })
  const names = await teacherNames([senderId])
  await notifyTeacherOfMessage({ threadId: thread.id, messageId: msg.id, recipientId, senderName: names.get(senderId) ?? 'A teacher' })
  return { ok: true, threadId: thread.id, messageId: msg.id }
}

export async function threadView(thread: { id: string; teacherAId: string; teacherBId: string }, me: string, now: Date = new Date()) {
  const other = otherTeacherId(thread, me)
  const [messages, names, blockedByMe, blockedByThem, battles] = await Promise.all([
    prisma.teacherMessage.findMany({
      where: { threadId: thread.id },
      orderBy: { createdAt: 'asc' },
      take: 500,
      select: { id: true, senderId: true, body: true, createdAt: true, readAt: true },
    }),
    teacherNames([other]),
    prisma.teacherBlock.count({ where: { blockerId: me, blockedId: other } }),
    prisma.teacherBlock.count({ where: { blockerId: other, blockedId: me } }),
    prisma.classBattle.findMany({
      where: { threadId: thread.id },
      orderBy: { createdAt: 'desc' },
      include: { sides: { orderBy: { position: 'asc' } } },
    }),
  ])
  // Mark the other teacher's messages read.
  await prisma.teacherMessage.updateMany({
    where: { threadId: thread.id, senderId: other, readAt: null },
    data: { readAt: now },
  })
  return {
    id: thread.id,
    otherTeacherId: other,
    otherName: names.get(other) ?? 'Teacher',
    blockedByMe: blockedByMe > 0,
    blockedByThem: blockedByThem > 0,
    messages: messages.map((m) => ({
      id: m.id,
      mine: m.senderId === me,
      body: m.body,
      createdAt: m.createdAt.toISOString(),
      readAt: m.readAt?.toISOString() ?? null,
    })),
    battles: battles.map((b) => {
      const mySide = b.sides.find((s) => s.teacherId === me)
      const theirSide = b.sides.find((s) => s.teacherId !== me)
      return {
        id: b.id,
        status: b.status,
        phase: battlePhase(b, now),
        courseName: courseName(b.courseSlug),
        questionCount: b.questionCount,
        format: b.format,
        myLabel: mySide?.label ?? '',
        theirLabel: theirSide?.label ?? '',
        waitingOnMe: b.status === 'PROPOSED' && !!mySide && (!mySide.agreedAt || !mySide.classroomId),
        opensAt: b.opensAt?.toISOString() ?? null,
        closesAt: b.closesAt?.toISOString() ?? null,
      }
    }),
  }
}
