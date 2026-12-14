import { NextResponse } from 'next/server'
import { isPubliclyRankable, publicRankedProfileWhere } from '@/lib/ai-opponent'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'

// Viewer-specific rank card for /leaderboard. The main table stays ISR; this
// route is always dynamic (it depends on the session) and is fetched
// client-side by the YourRank component.
export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      // Signed out → the client renders nothing. 200 keeps the client trivial.
      return NextResponse.json({ ranked: false })
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        id: true,
        email: true,
        isBot: true,
        hideFromRankings: true,
        isDemo: true,
        birthYear: true,
        competitiveProfile: { select: { overallMMR: true, rank: true, totalMatches: true } },
      },
    })
    const profile = user?.competitiveProfile

    // Mirror the leaderboard query: only public players with >= 1 match are
    // ranked, ordered by overallMMR desc. Hidden and under-13 accounts are
    // never on the public list, so they get no position (the page shows
    // them their own progress privately instead).
    if (!user || !profile || profile.totalMatches < 1) {
      return NextResponse.json({ ranked: false })
    }
    if (!isPubliclyRankable(user)) {
      return NextResponse.json({ ranked: false, private: true, mmr: profile.overallMMR, rank: profile.rank })
    }

    // Position = players strictly above this MMR + 1 (ties share a position,
    // which is the friendliest reading for the viewer).
    const higher = await prisma.competitiveProfile.count({
      where: { totalMatches: { gte: 1 }, overallMMR: { gt: profile.overallMMR }, ...publicRankedProfileWhere() },
    })

    return NextResponse.json({
      ranked: true,
      position: higher + 1,
      mmr: profile.overallMMR,
      rank: profile.rank,
    })
  } catch (error) {
    console.error('[GET /api/leaderboard/me]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
