import { NextRequest, NextResponse } from 'next/server'
import { cached } from '@/lib/redis'
import { LADDERS } from '@/lib/ladders'
import { ladderLeaderboard, laddersWithPlayers } from '@/lib/rating/leaderboard-server'

/**
 * GET /api/leaderboard/ladder            → the ladders that have players
 * GET /api/leaderboard/ladder?ladder=sat → that course ladder's top 100
 * Public and identical for everyone, so cached for 60 s.
 */
export async function GET(req: NextRequest) {
  try {
    const id = req.nextUrl.searchParams.get('ladder')
    if (!id) {
      const ladders = await cached('leaderboard:ladders:v1', 60, laddersWithPlayers)
      return NextResponse.json({ ladders })
    }
    if (!LADDERS[id]) return NextResponse.json({ error: 'Unknown ladder' }, { status: 400 })
    const board = await cached(`leaderboard:ladder:${id}:v1`, 60, () => ladderLeaderboard(id, 100))
    return NextResponse.json(board)
  } catch (error) {
    console.error('[GET /api/leaderboard/ladder]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
