import { NextRequest } from 'next/server'
import { Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { canJoinSquad, normalizeSquadCode } from '@/lib/squads/logic'
import { requirePlayableName } from '@/lib/name-gate-server'
import { readJsonBody, squadError, squadJson, squadRateLimit, squadUserId } from '@/lib/squads/http'
import { SQUAD_MAX_MEMBERS } from '@/lib/squads/constants'

export const dynamic = 'force-dynamic'

const BAD_CODE = 'That squad code did not work. Check it and try again.'

/**
 * GET /api/squads/join?code=ABC234 : preview before joining (name and member
 * count only; no member names until you join).
 */
export async function GET(req: NextRequest) {
  const userId = await squadUserId()
  if (!userId) return squadError(401, 'Sign in to join a squad.')
  const code = normalizeSquadCode(req.nextUrl.searchParams.get('code'))
  if (!code) return squadError(404, BAD_CODE, 'NOT_FOUND')
  const squad = await prisma.squad.findUnique({
    where: { code },
    select: { id: true, name: true, archived: true, _count: { select: { members: true } }, members: { where: { userId }, select: { id: true } } },
  })
  if (!squad || squad.archived) return squadError(404, BAD_CODE, 'NOT_FOUND')
  return squadJson({
    squad: {
      id: squad.id,
      name: squad.name,
      memberCount: squad._count.members,
      maxMembers: SQUAD_MAX_MEMBERS,
      alreadyMember: squad.members.length > 0,
    },
  })
}

/** POST /api/squads/join { code } */
export async function POST(req: NextRequest) {
  const userId = await squadUserId()
  if (!userId) return squadError(401, 'Sign in to join a squad.')
  const limited = await squadRateLimit(userId)
  if (limited) return limited

  const nameGate = await requirePlayableName(userId)
  if (nameGate) return nameGate

  const body = await readJsonBody(req)
  const code = normalizeSquadCode(body.code)
  if (!code) return squadError(404, BAD_CODE, 'NOT_FOUND')

  try {
    const result = await prisma.$transaction(
      async (tx) => {
        const squad = await tx.squad.findUnique({
          where: { code },
          select: { id: true, archived: true, _count: { select: { members: true } } },
        })
        if (!squad) return { ok: false as const, status: 404, code: 'NOT_FOUND', reason: BAD_CODE }
        const [existing, activeSquads] = await Promise.all([
          tx.squadMember.findUnique({ where: { squadId_userId: { squadId: squad.id, userId } }, select: { id: true } }),
          tx.squadMember.count({ where: { userId, squad: { archived: false } } }),
        ])
        if (existing && !squad.archived) return { ok: true as const, squadId: squad.id }
        const allowed = canJoinSquad({
          archived: squad.archived,
          memberCount: squad._count.members,
          alreadyMember: !!existing,
          activeSquads,
        })
        if (!allowed.ok) {
          const status = allowed.code === 'NOT_FOUND' ? 404 : 409
          return { ok: false as const, status, code: allowed.code, reason: allowed.reason }
        }
        await tx.squadMember.create({ data: { squadId: squad.id, userId, role: 'MEMBER' } })
        return { ok: true as const, squadId: squad.id }
      },
      { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
    )
    if (!result.ok) return squadError(result.status, result.reason, result.code)
    return squadJson({ squadId: result.squadId })
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && (err.code === 'P2034' || err.code === 'P2002')) {
      return squadError(409, 'Lots of people joined at once. Please try again.', 'RETRY')
    }
    console.error('[squads] join failed', err)
    return squadError(500, 'Something went wrong. Please try again.')
  }
}
