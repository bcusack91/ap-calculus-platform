import { NextRequest } from 'next/server'
import { berror, bjson, limitPlay, readJsonBody, sessionUserId } from '@/lib/battles/http'
import { answerQuestion } from '@/lib/battles/play'

export const dynamic = 'force-dynamic'

interface Ctx { params: Promise<{ id: string }> }

/** POST { attemptId, questionIndex, answerIndex } : record one answer and reveal it. */
export async function POST(req: NextRequest, { params }: Ctx) {
  const userId = await sessionUserId()
  if (!userId) return berror(401, 'Please sign in to play.')
  const limited = await limitPlay(userId)
  if (limited) return limited
  const res = await answerQuestion((await params).id, userId, await readJsonBody(req))
  if (!res.ok) return res.response
  return bjson(res.value)
}
