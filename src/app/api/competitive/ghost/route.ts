import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { createGhostMatch } from '@/lib/ghosts/match-server'
import { prepareScriptedEntry } from '@/lib/ghosts/entry-server'

/**
 * POST /api/competitive/ghost  { topicSlug, gameMode?, tier? }
 *
 * Play a recorded run by another student on this course ladder (plan E10),
 * on its exact questions and timing. Rated against the run's rating at the
 * time. { status: 'no_ghost' } when no suitable run exists (the client can
 * offer the AI Rival). The queue starts one of these on its own after ~20 s.
 */
export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const body = await req.json().catch(() => ({}))
    const entry = await prepareScriptedEntry(session.user.id, body)
    if ('response' in entry) return entry.response
    if ('existingMatchId' in entry) return NextResponse.json({ status: 'matched', matchId: entry.existingMatchId, alreadyInMatch: true })

    const created = await createGhostMatch(entry.input)
    if (!created) return NextResponse.json({ status: 'no_ghost' })
    return NextResponse.json({ status: 'matched', matchId: created.matchId, opponentKind: 'ghost', opponentLabel: created.label, rating: created.rating })
  } catch (error) {
    console.error('Error starting ghost match:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
