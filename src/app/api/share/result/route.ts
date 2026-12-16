import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { getPublicAppUrl } from '@/lib/public-url'
import { PUBLIC_NAME_SELECT } from '@/lib/display-name'
import { buildPayload, shareDisplayName, shareText } from '@/lib/share/core'
import { makeShareToken } from '@/lib/share/token'
import { resolveShareInput } from '@/lib/share/server'
import { getClientIp, rateLimit } from '@/lib/rate-limit-v2'

/** A signed-out school shares one address, so the limit is per hour and generous. */
const shareLimiter = rateLimit({ maxRequests: 60, windowMs: 60 * 60 * 1000, prefix: 'share_result' })

/**
 * POST /api/share/result
 *   { kind: 'match' | 'rank-up', matchId | challengeId }   signed in, their own finished match
 *   { kind: 'diagnostic', category | subject, score, other }
 *   { kind: 'exit-quiz', path, courseSlug, score, other }
 * → { url, text }
 *
 * Mints a signed share link whose preview card names the SHARER only, by
 * public name (alias, else first name) and never under 13 (src/lib/share/core.ts).
 * The name comes from the session and every word on the card from our own
 * catalog or the match row (src/lib/share/server.ts), never from the request.
 */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  if (!body) return NextResponse.json({ error: 'Invalid request' }, { status: 400 })

  const session = await auth()
  const { success } = await shareLimiter.check(session?.user?.id ? `u:${session.user.id}` : getClientIp(request))
  if (!success) return NextResponse.json({ error: 'Too many share links. Please try again later.' }, { status: 429 })
  let name: string | null = null
  if (session?.user?.id) {
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { ...PUBLIC_NAME_SELECT, isDemo: true },
    })
    name = shareDisplayName(user)
  }

  const resolved = await resolveShareInput(body, session?.user?.id ?? null)
  if (!resolved.ok) return NextResponse.json({ error: resolved.error }, { status: resolved.status })
  const payload = buildPayload(resolved.input, name)
  if (!payload) return NextResponse.json({ error: 'Invalid share payload' }, { status: 400 })
  const token = makeShareToken(payload)
  if (!token) return NextResponse.json({ error: 'Sharing is not configured' }, { status: 503 })

  const origin = process.env.NODE_ENV === 'production' ? getPublicAppUrl() : new URL(request.url).origin
  return NextResponse.json({ url: `${origin}/share/${token}`, text: shareText(payload) })
}
