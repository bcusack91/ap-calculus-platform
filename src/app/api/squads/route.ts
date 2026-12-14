import { NextRequest } from 'next/server'
import { Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { canCreateSquad, checkSquadName, generateSquadCode } from '@/lib/squads/logic'
import { countActiveSquads, listMySquads, parseTz } from '@/lib/squads/server'
import { requirePlayableName } from '@/lib/name-gate-server'
import { readJsonBody, squadError, squadJson, squadRateLimit, squadUserId } from '@/lib/squads/http'
import { openChallengesByUser } from '@/lib/squad-challenges/server'

export const dynamic = 'force-dynamic'

/** GET /api/squads?tz=<getTimezoneOffset> : the viewer's active squads with goal and streak. */
export async function GET(req: NextRequest) {
  const userId = await squadUserId()
  if (!userId) return squadError(401, 'Sign in to see your squads.')
  const [squads, openChallenges] = await Promise.all([
    listMySquads(userId, parseTz(req.nextUrl.searchParams.get('tz'))),
    // W19: open squad challenges per squad (the dashboard card's line). Never fails the list.
    openChallengesByUser(userId).catch((err) => {
      console.error('[squads] open challenges failed (ignored):', err)
      return {}
    }),
  ])
  return squadJson({ squads, openChallenges })
}

/** POST /api/squads { name } : start a squad (the creator becomes its owner). */
export async function POST(req: NextRequest) {
  const userId = await squadUserId()
  if (!userId) return squadError(401, 'Sign in to start a squad.')
  const limited = await squadRateLimit(userId)
  if (limited) return limited

  const nameGate = await requirePlayableName(userId)
  if (nameGate) return nameGate

  const body = await readJsonBody(req)
  const name = checkSquadName(body.name)
  if (!name.ok) return squadError(400, name.reason, 'BAD_NAME')

  const [user, activeSquads] = await Promise.all([
    prisma.user.findUnique({ where: { id: userId }, select: { birthYear: true, isBot: true } }),
    countActiveSquads(userId),
  ])
  if (!user || user.isBot) return squadError(403, 'This account cannot start a squad.')
  const allowed = canCreateSquad({ birthYear: user.birthYear, activeSquads })
  if (!allowed.ok) return squadError(403, allowed.reason, allowed.code)

  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      const squad = await prisma.squad.create({
        data: {
          name: name.name,
          code: generateSquadCode(),
          createdById: userId,
          members: { create: { userId, role: 'OWNER' } },
        },
        select: { id: true, name: true, code: true },
      })
      return squadJson({ squad }, 201)
    } catch (err) {
      // Code collision: try a fresh code.
      if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') continue
      console.error('[squads] create failed', err)
      return squadError(500, 'Something went wrong. Please try again.')
    }
  }
  return squadError(500, 'Something went wrong. Please try again.')
}
