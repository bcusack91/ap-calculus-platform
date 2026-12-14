import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { studentLocalDay } from '@/lib/study-tracking'
import { canReact } from '@/lib/squads/logic'
import { getMembership, parseTz } from '@/lib/squads/server'
import { readJsonBody, squadError, squadJson, squadRateLimit, squadUserId } from '@/lib/squads/http'
import type { SquadReactionKindValue } from '@/lib/squads/constants'

export const dynamic = 'force-dynamic'

/**
 * POST /api/squads/[id]/reactions { kind, toUserId?, tz? } : send one of the
 * fixed reactions (no free text, by design: most members are minors).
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
  const toUserId = typeof body.toUserId === 'string' && body.toUserId ? body.toUserId : null
  const tz = parseTz(body.tz == null ? null : String(body.tz))
  const today = studentLocalDay(new Date(), tz)
  const todayStart = new Date(today.getTime() + (tz ?? 0) * 60_000)

  const [toMember, sentToday] = await Promise.all([
    toUserId
      ? prisma.squadMember.findUnique({ where: { squadId_userId: { squadId: id, userId: toUserId } }, select: { id: true } })
      : Promise.resolve(null),
    prisma.squadReaction.count({ where: { squadId: id, fromUserId: userId, createdAt: { gte: todayStart } } }),
  ])
  const allowed = canReact({ kind: body.kind, fromUserId: userId, toUserId, toIsMember: !!toMember, sentToday })
  if (!allowed.ok) return squadError(allowed.code === 'REACTION_LIMIT' ? 429 : 400, allowed.reason, allowed.code)

  await prisma.squadReaction.create({
    data: { squadId: id, fromUserId: userId, toUserId, kind: body.kind as SquadReactionKindValue },
  })
  return squadJson({ ok: true }, 201)
}
