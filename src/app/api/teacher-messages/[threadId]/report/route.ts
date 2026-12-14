import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { otherTeacherId, requireDirectoryAccess, threadForParticipant } from '@/lib/battles/access'
import { berror, bjson, limitMutation, readJsonBody, sessionUserId } from '@/lib/battles/http'
import { parseReport } from '@/lib/battles/logic'

export const dynamic = 'force-dynamic'

interface Ctx { params: Promise<{ threadId: string }> }

/** POST { reason, note?, messageId? } : report the other teacher to the admins. */
export async function POST(req: NextRequest, { params }: Ctx) {
  const access = await requireDirectoryAccess(await sessionUserId())
  if (!access.ok) return access.response
  const { threadId } = await params
  const thread = await threadForParticipant(threadId, access.user.id)
  if (!thread) return berror(404, 'Conversation not found.')
  const limited = await limitMutation(access.user.id)
  if (limited) return limited
  const body = await readJsonBody(req)
  const parsed = parseReport(body)
  if (!parsed.ok) return berror(400, parsed.reason)
  let messageId: string | null = null
  if (typeof body.messageId === 'string') {
    const m = await prisma.teacherMessage.findFirst({ where: { id: body.messageId, threadId: thread.id }, select: { id: true } })
    messageId = m?.id ?? null
  }
  await prisma.teacherReport.create({
    data: {
      reporterId: access.user.id,
      reportedId: otherTeacherId(thread, access.user.id),
      threadId: thread.id,
      messageId,
      reason: parsed.value.reason,
      note: parsed.value.note,
    },
  })
  return bjson({ reported: true }, 201)
}
