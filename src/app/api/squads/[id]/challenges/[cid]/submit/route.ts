import { NextRequest, after } from 'next/server'
import { readJsonBody, squadError, squadJson, squadRateLimit, squadUserId } from '@/lib/squads/http'
import { requirePlayableName } from '@/lib/name-gate-server'
import {
  notifySquadChallengePosted,
  notifySquadChallengeResult,
  submitSquadChallengePlay,
} from '@/lib/squad-challenges/server'

export const dynamic = 'force-dynamic'

type Ctx = { params: Promise<{ id: string; cid: string }> }

/**
 * POST /api/squads/[id]/challenges/[cid]/submit { answers, totalTime } :
 * finish the member's one play. UNRATED: no ladder rating moves.
 */
export async function POST(req: NextRequest, { params }: Ctx) {
  const userId = await squadUserId()
  if (!userId) return squadError(401, 'Sign in first.')
  const limited = await squadRateLimit(userId)
  if (limited) return limited
  const nameGate = await requirePlayableName(userId)
  if (nameGate) return nameGate

  const { id, cid } = await params
  const body = await readJsonBody(req)
  try {
    const r = await submitSquadChallengePlay(id, cid, userId, body)
    if (!r.ok) return squadError(r.status, r.error, r.code)
    // Notifications never throw and run after the response.
    if (r.opened) after(() => notifySquadChallengePosted(cid))
    else if (!r.isPoster) after(() => notifySquadChallengeResult(cid, userId))
    return squadJson({ score: r.score, total: r.total, timeMs: r.timeMs, opened: r.opened })
  } catch (err) {
    console.error('[squad-challenges] submit failed', err)
    return squadError(500, 'Something went wrong. Please try again.')
  }
}
