import { NextRequest } from 'next/server'
import { berror, bjson, limitPlay, sessionUserId } from '@/lib/battles/http'
import { startAttempt } from '@/lib/battles/play'

export const dynamic = 'force-dynamic'

interface Ctx { params: Promise<{ id: string }> }

/** POST /api/battles/[id]/attempt : start (or resume) the student's attempt. Questions come without answers. */
export async function POST(_req: NextRequest, { params }: Ctx) {
  const userId = await sessionUserId()
  if (!userId) return berror(401, 'Please sign in to play.')
  const limited = await limitPlay(userId)
  if (limited) return limited
  const res = await startAttempt((await params).id, userId)
  if (!res.ok) return res.response
  return bjson({ attempt: res.value })
}
