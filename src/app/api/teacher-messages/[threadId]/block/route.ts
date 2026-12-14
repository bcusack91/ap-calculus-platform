import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { otherTeacherId, requireDirectoryAccess, threadForParticipant } from '@/lib/battles/access'
import { berror, bjson, limitMutation, sessionUserId } from '@/lib/battles/http'

export const dynamic = 'force-dynamic'

interface Ctx { params: Promise<{ threadId: string }> }

async function ctx(threadId: string) {
  const access = await requireDirectoryAccess(await sessionUserId())
  if (!access.ok) return { response: access.response } as const
  const thread = await threadForParticipant(threadId, access.user.id)
  if (!thread) return { response: berror(404, 'Conversation not found.') } as const
  const limited = await limitMutation(access.user.id)
  if (limited) return { response: limited } as const
  return { me: access.user.id, other: otherTeacherId(thread, access.user.id) } as const
}

/** POST : block the other teacher (no more messages or battles either way; open proposals are declined). */
export async function POST(_req: NextRequest, { params }: Ctx) {
  const c = await ctx((await params).threadId)
  if ('response' in c) return c.response
  await prisma.teacherBlock.upsert({
    where: { blockerId_blockedId: { blockerId: c.me, blockedId: c.other } },
    create: { blockerId: c.me, blockedId: c.other },
    update: {},
  })
  await prisma.classBattle.updateMany({
    where: { status: 'PROPOSED', AND: [{ sides: { some: { teacherId: c.me } } }, { sides: { some: { teacherId: c.other } } }] },
    data: { status: 'DECLINED', lastEditedById: c.me },
  })
  return bjson({ blocked: true })
}

/** DELETE : unblock. */
export async function DELETE(_req: NextRequest, { params }: Ctx) {
  const c = await ctx((await params).threadId)
  if ('response' in c) return c.response
  await prisma.teacherBlock.deleteMany({ where: { blockerId: c.me, blockedId: c.other } })
  return bjson({ blocked: false })
}
