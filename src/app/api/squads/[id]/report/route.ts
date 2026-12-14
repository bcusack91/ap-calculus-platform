import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { cleanReportNote, isSquadReportReason } from '@/lib/squads/logic'
import { getMembership } from '@/lib/squads/server'
import { readJsonBody, squadError, squadJson, squadRateLimit, squadUserId } from '@/lib/squads/http'

export const dynamic = 'force-dynamic'

/**
 * POST /api/squads/[id]/report { reason, targetUserId?, note? } : report a
 * member (or the squad itself, e.g. its name). Reports and notes go to admins
 * only; they are never shown to squad members.
 */
export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const userId = await squadUserId()
  if (!userId) return squadError(401, 'Sign in first.')
  const limited = await squadRateLimit(userId)
  if (limited) return limited
  const { id } = await params

  const me = await getMembership(id, userId)
  if (!me) return squadError(404, 'Squad not found.', 'NOT_FOUND')

  const body = await readJsonBody(req)
  if (!isSquadReportReason(body.reason)) return squadError(400, 'Pick a reason.', 'BAD_REASON')
  const targetUserId = typeof body.targetUserId === 'string' && body.targetUserId ? body.targetUserId : null
  if (targetUserId) {
    if (targetUserId === userId) return squadError(400, 'You cannot report yourself.', 'SELF')
    const target = await prisma.squadMember.findUnique({
      where: { squadId_userId: { squadId: id, userId: targetUserId } },
      select: { id: true },
    })
    if (!target) return squadError(404, 'That student is not in this squad.', 'NOT_MEMBER')
  }

  await prisma.squadReport.create({
    data: { squadId: id, reporterId: userId, targetUserId, reason: body.reason, note: cleanReportNote(body.note) },
  })
  return squadJson({ ok: true }, 201)
}
