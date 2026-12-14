import { NextRequest } from 'next/server'
import { otherTeacherId, requireDirectoryAccess, threadForParticipant } from '@/lib/battles/access'
import { berror, bjson, limitMessage, readJsonBody, sessionUserId } from '@/lib/battles/http'
import { sendTeacherMessage, threadView } from '@/lib/battles/messages'

export const dynamic = 'force-dynamic'

interface Ctx { params: Promise<{ threadId: string }> }

/** GET : messages (marks the other teacher's read) and battles in the thread. Its two teachers only. */
export async function GET(_req: NextRequest, { params }: Ctx) {
  const access = await requireDirectoryAccess(await sessionUserId())
  if (!access.ok) return access.response
  const { threadId } = await params
  const thread = await threadForParticipant(threadId, access.user.id)
  if (!thread) return berror(404, 'Conversation not found.')
  return bjson({ thread: await threadView(thread, access.user.id) })
}

/** POST { body } : reply in the thread. */
export async function POST(req: NextRequest, { params }: Ctx) {
  const access = await requireDirectoryAccess(await sessionUserId())
  if (!access.ok) return access.response
  const { threadId } = await params
  const thread = await threadForParticipant(threadId, access.user.id)
  if (!thread) return berror(404, 'Conversation not found.')
  const limited = await limitMessage(access.user.id)
  if (limited) return limited
  const body = await readJsonBody(req)
  const res = await sendTeacherMessage({ senderId: access.user.id, recipientId: otherTeacherId(thread, access.user.id), rawBody: body.body })
  if (!res.ok) return berror(res.status, res.error, res.code)
  return bjson({ messageId: res.messageId }, 201)
}
