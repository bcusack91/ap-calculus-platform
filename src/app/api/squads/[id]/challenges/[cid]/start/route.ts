import { NextRequest } from 'next/server'
import { squadError, squadJson, squadRateLimit, squadUserId } from '@/lib/squads/http'
import { requirePlayableName } from '@/lib/name-gate-server'
import { startSquadChallengePlay } from '@/lib/squad-challenges/server'

export const dynamic = 'force-dynamic'

type Ctx = { params: Promise<{ id: string; cid: string }> }

/**
 * POST /api/squads/[id]/challenges/[cid]/start : begin (or resume) the
 * member's one play. Starts the server clock and returns the question set.
 */
export async function POST(_req: NextRequest, { params }: Ctx) {
  const userId = await squadUserId()
  if (!userId) return squadError(401, 'Sign in first.')
  const limited = await squadRateLimit(userId)
  if (limited) return limited
  // W3: a flagged or inappropriate public name must be changed before playing.
  const nameGate = await requirePlayableName(userId)
  if (nameGate) return nameGate

  const { id, cid } = await params
  try {
    const r = await startSquadChallengePlay(id, cid, userId)
    if (!r.ok) return squadError(r.status, r.error, r.code)
    return squadJson({ questions: r.questions, timeLimit: r.timeLimit, remaining: r.remaining, resumed: r.resumed })
  } catch (err) {
    console.error('[squad-challenges] start failed', err)
    return squadError(500, 'Something went wrong. Please try again.')
  }
}
