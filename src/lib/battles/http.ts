/** Small helpers shared by the /api/battles, /api/teacher-directory and /api/teacher-messages routes. */
import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { apiMutationLimiter, rateLimit } from '@/lib/rate-limit'
import { MESSAGES_PER_HOUR, NEW_THREADS_PER_DAY } from './constants'

const NO_STORE = { 'Cache-Control': 'private, no-store' }

export function bjson(body: unknown, status = 200): NextResponse {
  return NextResponse.json(body, { status, headers: NO_STORE })
}

export function berror(status: number, error: string, code?: string): NextResponse {
  return bjson(code ? { error, code } : { error }, status)
}

export async function sessionUserId(): Promise<string | null> {
  const session = await auth()
  return session?.user?.id ?? null
}

export async function readJsonBody(req: Request): Promise<Record<string, unknown>> {
  try {
    const body = await req.json()
    return body && typeof body === 'object' && !Array.isArray(body) ? (body as Record<string, unknown>) : {}
  } catch {
    return {}
  }
}

const messageLimiter = rateLimit({ maxRequests: MESSAGES_PER_HOUR, windowMs: 60 * 60_000, prefix: 'teacher_msg' })
const threadLimiter = rateLimit({ maxRequests: NEW_THREADS_PER_DAY, windowMs: 24 * 60 * 60_000, prefix: 'teacher_thread' })
/** Answer submissions: one per question, so a generous per-minute budget. */
const playLimiter = rateLimit({ maxRequests: 90, windowMs: 60_000, prefix: 'battle_play' })

const SLOW_DOWN = 'Slow down a little and try again in a minute.'

export async function limitMutation(userId: string): Promise<NextResponse | null> {
  const r = await apiMutationLimiter.check(`battles:${userId}`)
  return r.success ? null : berror(429, SLOW_DOWN, 'RATE_LIMITED')
}

export async function limitMessage(userId: string): Promise<NextResponse | null> {
  const r = await messageLimiter.check(userId)
  return r.success ? null : berror(429, 'You have sent a lot of messages this hour. Please try again later.', 'RATE_LIMITED')
}

export async function limitNewThread(userId: string): Promise<NextResponse | null> {
  const r = await threadLimiter.check(userId)
  return r.success ? null : berror(429, 'You have started a lot of new conversations today. Please try again tomorrow.', 'RATE_LIMITED')
}

export async function limitPlay(userId: string): Promise<NextResponse | null> {
  const r = await playLimiter.check(userId)
  return r.success ? null : berror(429, SLOW_DOWN, 'RATE_LIMITED')
}
