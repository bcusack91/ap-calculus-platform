import { NextRequest } from 'next/server'
import { getMembership } from '@/lib/squads/server'
import { readJsonBody, squadError, squadJson, squadRateLimit, squadUserId } from '@/lib/squads/http'
import { requirePlayableName } from '@/lib/name-gate-server'
import { createSquadChallenge, listSquadChallenges } from '@/lib/squad-challenges/server'

export const dynamic = 'force-dynamic'

type Ctx = { params: Promise<{ id: string }> }

/** GET /api/squads/[id]/challenges : live and recent squad challenges (members only). */
export async function GET(_req: NextRequest, { params }: Ctx) {
  const userId = await squadUserId()
  if (!userId) return squadError(401, 'Sign in to see this squad.')
  const { id } = await params
  const me = await getMembership(id, userId)
  if (!me) return squadError(404, 'Squad not found.', 'NOT_FOUND')
  const challenges = await listSquadChallenges(id, userId)
  return squadJson({ challenges })
}

/**
 * POST /api/squads/[id]/challenges { topicSlug, courseSlug } : post a squad
 * challenge. The poster plays first (start + submit); the squad is notified
 * when they finish. Unrated.
 */
export async function POST(req: NextRequest, { params }: Ctx) {
  const userId = await squadUserId()
  if (!userId) return squadError(401, 'Sign in first.')
  const limited = await squadRateLimit(userId)
  if (limited) return limited
  const nameGate = await requirePlayableName(userId)
  if (nameGate) return nameGate

  const { id } = await params
  const body = await readJsonBody(req)
  try {
    const r = await createSquadChallenge(id, userId, body)
    if (!r.ok) return squadError(r.status, r.error, r.code)
    return squadJson({ challengeId: r.id }, 201)
  } catch (err) {
    console.error('[squad-challenges] create failed', err)
    return squadError(500, 'Something went wrong. Please try again.')
  }
}
