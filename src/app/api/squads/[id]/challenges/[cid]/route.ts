import { NextRequest } from 'next/server'
import { squadError, squadJson, squadUserId } from '@/lib/squads/http'
import { loadSquadChallengeView } from '@/lib/squad-challenges/server'

export const dynamic = 'force-dynamic'

type Ctx = { params: Promise<{ id: string; cid: string }> }

/** GET /api/squads/[id]/challenges/[cid] : the challenge board (members only; 404 for everyone else). */
export async function GET(_req: NextRequest, { params }: Ctx) {
  const userId = await squadUserId()
  if (!userId) return squadError(401, 'Sign in to see this challenge.')
  const { id, cid } = await params
  const challenge = await loadSquadChallengeView(id, cid, userId)
  if (!challenge) return squadError(404, 'Challenge not found.', 'NOT_FOUND')
  return squadJson({ challenge })
}
