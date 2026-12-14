import { NextResponse } from 'next/server'
import { cached } from '@/lib/redis'
import { allTimeLeaderboard } from '@/lib/rating/leaderboard-server'

export const revalidate = 3600 // 1 hour

// The all-time leaderboard is identical for every visitor, so cache the
// computed result in Redis for 60s: a viral spike then hits the DB at most
// once per minute instead of per view. Falls through to a direct query when
// Redis isn't configured. Real, public players only (no bots, hidden, demo or
// under-13 accounts); names are alias or first name only.
export async function GET() {
  try {
    const leaderboard = await cached('leaderboard:overall:top100:v2', 60, () => allTimeLeaderboard(100))
    return NextResponse.json(leaderboard)
  } catch (error) {
    console.error('[GET /api/leaderboard]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
