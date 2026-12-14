import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { nextSquadOwner } from '@/lib/squads/logic'
import { squadError, squadJson, squadRateLimit, squadUserId } from '@/lib/squads/http'

export const dynamic = 'force-dynamic'

/**
 * POST /api/squads/[id]/leave : leave the squad. An owner who leaves hands
 * ownership to the earliest-joined member; the last one out archives it.
 */
export async function POST(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const userId = await squadUserId()
  if (!userId) return squadError(401, 'Sign in first.')
  const limited = await squadRateLimit(userId)
  if (limited) return limited
  const { id } = await params

  const left = await prisma.$transaction(async (tx) => {
    const me = await tx.squadMember.findUnique({
      where: { squadId_userId: { squadId: id, userId } },
      select: { id: true, role: true },
    })
    if (!me) return false
    await tx.squadMember.delete({ where: { id: me.id } })
    const remaining = await tx.squadMember.findMany({
      where: { squadId: id },
      select: { id: true, userId: true, role: true, joinedAt: true },
    })
    if (remaining.length === 0) {
      await tx.squad.update({ where: { id }, data: { archived: true } })
    } else if (me.role === 'OWNER' && !remaining.some((m) => m.role === 'OWNER')) {
      const heir = nextSquadOwner(remaining)
      if (heir) await tx.squadMember.update({ where: { id: heir.id }, data: { role: 'OWNER' } })
    }
    return true
  })
  if (!left) return squadError(404, 'Squad not found.', 'NOT_FOUND')
  return squadJson({ ok: true })
}
