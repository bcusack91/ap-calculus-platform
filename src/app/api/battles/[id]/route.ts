import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { updateBattle } from '@/lib/battles/actions'
import { berror, bjson, limitMutation, readJsonBody, sessionUserId } from '@/lib/battles/http'
import { BATTLE_WITH_SIDES, battleViewer, buildBattleView, publicView } from '@/lib/battles/server'

export const dynamic = 'force-dynamic'

interface Ctx { params: Promise<{ id: string }> }

/**
 * GET /api/battles/[id] : the battle as the viewer may see it. A side's
 * teacher, a student in either class, or an admin. Anyone else (signed out
 * included) sees only a finished battle's aggregate result.
 */
export async function GET(_req: NextRequest, { params }: Ctx) {
  const { id } = await params
  const userId = await sessionUserId()
  const battle = await prisma.classBattle.findUnique({ where: { id }, include: BATTLE_WITH_SIDES })
  if (!battle) return berror(404, 'Battle not found.')
  const viewer = await battleViewer(battle, userId)
  if (viewer.kind === 'none' || viewer.kind === 'admin') {
    if (battle.status !== 'ACCEPTED') return berror(404, 'Battle not found.')
    const view = await buildBattleView(battle, { kind: 'none', userId: null })
    return bjson({ battle: publicView(view) })
  }
  return bjson({ battle: await buildBattleView(battle, viewer) })
}

/** PATCH /api/battles/[id] { action: accept | edit | decline | cancel, ... } : a side's teacher. */
export async function PATCH(req: NextRequest, { params }: Ctx) {
  const { id } = await params
  const userId = await sessionUserId()
  if (!userId) return berror(401, 'Please sign in.')
  const limited = await limitMutation(userId)
  if (limited) return limited
  const res = await updateBattle(userId, id, await readJsonBody(req))
  if (!res.ok) return res.response
  return bjson({ battleId: res.value.id, status: res.value.status })
}
