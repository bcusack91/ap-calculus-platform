import { NextResponse } from 'next/server'
import { requireCronSecret } from '@/lib/cron-auth'
import { runFriendNudges } from '@/lib/social-notify/server'

/**
 * Weekly "a friend passed your score" nudge (plan E7). Fridays 22:00 UTC, so
 * there is a weekend left to win the week back. In-app for everyone; email
 * only when allowed (never under-13, master opt-out respected, 3 social
 * emails a day at most). See src/lib/social-notify.
 *
 * vercel.json: { "path": "/api/cron/friend-nudges", "schedule": "0 22 * * 5" }
 */
export const maxDuration = 300

export async function GET(request: Request) {
  const unauthorized = requireCronSecret(request)
  if (unauthorized) return unauthorized
  try {
    const result = await runFriendNudges()
    return NextResponse.json({ ok: true, ...result })
  } catch (error) {
    console.error('[cron friend-nudges] failed:', error)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
