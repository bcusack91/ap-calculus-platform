import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { canRemoveMember } from '@/lib/squads/logic'
import { getMembership } from '@/lib/squads/server'
import { squadError, squadJson, squadRateLimit, squadUserId } from '@/lib/squads/http'

export const dynamic = 'force-dynamic'

/** DELETE /api/squads/[id]/members/[userId] : the owner removes a member. */
export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string; userId: string }> },
) {
  const actorId = await squadUserId()
  if (!actorId) return squadError(401, 'Sign in first.')
  const limited = await squadRateLimit(actorId)
  if (limited) return limited
  const { id, userId: targetId } = await params

  const me = await getMembership(id, actorId)
  if (!me) return squadError(404, 'Squad not found.', 'NOT_FOUND')
  const target = await prisma.squadMember.findUnique({
    where: { squadId_userId: { squadId: id, userId: targetId } },
    select: { id: true },
  })
  const allowed = canRemoveMember({ actorRole: me.role, actorId, targetId, targetIsMember: !!target })
  if (!allowed.ok) return squadError(allowed.code === 'NOT_MEMBER' ? 404 : 403, allowed.reason, allowed.code)

  await prisma.squadMember.delete({ where: { id: target!.id } })
  return squadJson({ ok: true })
}
