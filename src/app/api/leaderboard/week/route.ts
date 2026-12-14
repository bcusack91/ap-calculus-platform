import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { weekViewFor } from '@/lib/rating/leaderboard-server'

// The viewer's weekly league groups (or, for under-13 and hidden accounts, a
// private personal-progress view). Depends on the session: always dynamic.
export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const session = await auth()
    return NextResponse.json(await weekViewFor(session?.user?.id ?? null))
  } catch (error) {
    console.error('[GET /api/leaderboard/week]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
