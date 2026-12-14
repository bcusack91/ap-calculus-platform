/** Small helpers shared by the /api/squads routes. */
import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { apiMutationLimiter } from '@/lib/rate-limit'

const NO_STORE = { 'Cache-Control': 'private, no-store' }

export function squadJson(body: unknown, status = 200): NextResponse {
  return NextResponse.json(body, { status, headers: NO_STORE })
}

export function squadError(status: number, error: string, code?: string): NextResponse {
  return squadJson(code ? { error, code } : { error }, status)
}

/** The signed-in user's id, or null. */
export async function squadUserId(): Promise<string | null> {
  const session = await auth()
  return session?.user?.id ?? null
}

/** Null when allowed; a 429 response when the user is over the mutation budget. */
export async function squadRateLimit(userId: string): Promise<NextResponse | null> {
  const r = await apiMutationLimiter.check(`squads:${userId}`)
  if (r.success) return null
  return squadError(429, 'Slow down a little and try again in a minute.', 'RATE_LIMITED')
}

export async function readJsonBody(req: Request): Promise<Record<string, unknown>> {
  try {
    const body = await req.json()
    return body && typeof body === 'object' && !Array.isArray(body) ? (body as Record<string, unknown>) : {}
  } catch {
    return {}
  }
}
