import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireDirectoryAccess } from '@/lib/battles/access'
import { listThreads } from '@/lib/battles/directory'
import { berror, bjson, limitMessage, limitNewThread, readJsonBody, sessionUserId } from '@/lib/battles/http'
import { orderedPair } from '@/lib/battles/logic'
import { sendTeacherMessage } from '@/lib/battles/messages'

export const dynamic = 'force-dynamic'

/** GET /api/teacher-messages : the teacher's threads. Teachers with directory access only. */
export async function GET() {
  const access = await requireDirectoryAccess(await sessionUserId())
  if (!access.ok) return access.response
  return bjson({ threads: await listThreads(access.user.id) })
}

/** POST /api/teacher-messages { toTeacherId, body } : message a teacher (opens the thread). */
export async function POST(req: NextRequest) {
  const access = await requireDirectoryAccess(await sessionUserId())
  if (!access.ok) return access.response
  const me = access.user.id
  const body = await readJsonBody(req)
  const to = typeof body.toTeacherId === 'string' ? body.toTeacherId : ''
  if (!to) return berror(400, 'Pick a teacher to message.')
  const limited = await limitMessage(me)
  if (limited) return limited
  const [a, b] = orderedPair(me, to)
  const existing = await prisma.teacherThread.findUnique({ where: { teacherAId_teacherBId: { teacherAId: a, teacherBId: b } }, select: { id: true } })
  if (!existing) {
    const newLimited = await limitNewThread(me)
    if (newLimited) return newLimited
  }
  const res = await sendTeacherMessage({ senderId: me, recipientId: to, rawBody: body.body })
  if (!res.ok) return berror(res.status, res.error, res.code)
  return bjson({ threadId: res.threadId, messageId: res.messageId }, 201)
}
