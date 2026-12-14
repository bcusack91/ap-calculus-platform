import { NextRequest } from 'next/server'
import { Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { canChangeGoal, generateSquadCode, validateSquadGoal } from '@/lib/squads/logic'
import { getMembership, loadSquadView, parseTz } from '@/lib/squads/server'
import { readJsonBody, squadError, squadJson, squadRateLimit, squadUserId } from '@/lib/squads/http'
import type { SquadGoalTypeValue } from '@/lib/squads/constants'

export const dynamic = 'force-dynamic'

type Ctx = { params: Promise<{ id: string }> }

const NOT_FOUND = 'Squad not found.'

/** GET /api/squads/[id]?tz= : the squad page (members only; 404 for everyone else). */
export async function GET(req: NextRequest, { params }: Ctx) {
  const userId = await squadUserId()
  if (!userId) return squadError(401, 'Sign in to see this squad.')
  const { id } = await params
  const squad = await loadSquadView(id, userId, parseTz(req.nextUrl.searchParams.get('tz')))
  if (!squad) return squadError(404, NOT_FOUND, 'NOT_FOUND')
  return squadJson({ squad })
}

/** PATCH /api/squads/[id] { goalType, goalTarget } : owner sets the weekly goal. */
export async function PATCH(req: NextRequest, { params }: Ctx) {
  const userId = await squadUserId()
  if (!userId) return squadError(401, 'Sign in first.')
  const limited = await squadRateLimit(userId)
  if (limited) return limited
  const { id } = await params
  const me = await getMembership(id, userId)
  if (!me) return squadError(404, NOT_FOUND, 'NOT_FOUND')
  const allowed = canChangeGoal(me.role)
  if (!allowed.ok) return squadError(403, allowed.reason, allowed.code)

  const body = await readJsonBody(req)

  // { resetCode: true }: a new invite code (the old one stops working), e.g.
  // after removing someone who shouldn't rejoin.
  if (body.resetCode === true) {
    for (let attempt = 0; attempt < 5; attempt++) {
      try {
        const updated = await prisma.squad.update({ where: { id }, data: { code: generateSquadCode() }, select: { code: true } })
        return squadJson({ code: updated.code })
      } catch (err) {
        if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') continue
        throw err
      }
    }
    return squadError(500, 'Something went wrong. Please try again.')
  }

  const valid = validateSquadGoal(body.goalType, body.goalTarget)
  if (!valid.ok) return squadError(400, valid.reason, valid.code)
  await prisma.squad.update({
    where: { id },
    data: { goalType: body.goalType as SquadGoalTypeValue, goalTarget: Number(body.goalTarget) },
  })
  return squadJson({ ok: true })
}

/** DELETE /api/squads/[id] : owner closes the squad (archived, kept for reports). */
export async function DELETE(_req: NextRequest, { params }: Ctx) {
  const userId = await squadUserId()
  if (!userId) return squadError(401, 'Sign in first.')
  const limited = await squadRateLimit(userId)
  if (limited) return limited
  const { id } = await params
  const me = await getMembership(id, userId)
  if (!me) return squadError(404, NOT_FOUND, 'NOT_FOUND')
  if (me.role !== 'OWNER') return squadError(403, 'Only the squad owner can close the squad.', 'FORBIDDEN')
  await prisma.squad.update({ where: { id }, data: { archived: true } })
  return squadJson({ ok: true })
}
