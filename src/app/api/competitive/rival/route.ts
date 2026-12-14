import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { createRivalMatch } from '@/lib/ghosts/match-server'
import { prepareScriptedEntry } from '@/lib/ghosts/entry-server'
import { resolveLadder } from '@/lib/rating/ladder-resolve-server'
import { getLadder, LADDERS } from '@/lib/ladders'
import { rivalCharacterFor, rivalLabel, rivalRecordLine, weekRecord, parseRecent } from '@/lib/rival/identity'

/**
 * GET /api/competitive/rival?topicSlug=… (or ?ladder=…)
 *   The student's AI Rival on that course ladder: name, personality and the
 *   head-to-head record ("You vs Volt: 7–5 this week"). A student who has
 *   not met it yet gets the character they will meet, at 0–0.
 *
 * POST /api/competitive/rival  { topicSlug, gameMode?, tier? }
 *   Play the AI Rival now. Unrated, never on leaderboards; wins count for
 *   streaks, XP and quests.
 */
export async function GET(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const url = new URL(req.url)
    const ladderParam = url.searchParams.get('ladder')
    const topicSlug = url.searchParams.get('topicSlug')
    const ladder = ladderParam && LADDERS[ladderParam] ? getLadder(ladderParam) : topicSlug ? await resolveLadder(topicSlug) : null
    if (!ladder) return NextResponse.json({ error: 'Pass a topicSlug or ladder.' }, { status: 400 })

    const now = new Date()
    const state = await prisma.rivalState.findUnique({ where: { userId_ladder: { userId: session.user.id, ladder: ladder.id } } })
    const character = state ?? rivalCharacterFor(session.user.id, ladder.id)
    const week = state ? weekRecord(state, now) : { wins: 0, losses: 0 }
    return NextResponse.json({
      rival: {
        ladder: ladder.id,
        ladderLabel: ladder.label,
        name: character.name,
        label: rivalLabel(character.name),
        personality: character.personality,
        week,
        recordLine: rivalRecordLine(character.name, week),
        total: { wins: state?.wins ?? 0, losses: state?.losses ?? 0, ties: state?.ties ?? 0 },
        recent: state ? parseRecent(state.recent) : [],
        rated: false,
      },
    })
  } catch (error) {
    console.error('Error loading rival:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const body = await req.json().catch(() => ({}))
    const entry = await prepareScriptedEntry(session.user.id, body)
    if ('response' in entry) return entry.response
    if ('existingMatchId' in entry) return NextResponse.json({ status: 'matched', matchId: entry.existingMatchId, alreadyInMatch: true })

    const created = await createRivalMatch(entry.input)
    return NextResponse.json({ status: 'matched', matchId: created.matchId, opponentKind: 'rival', opponentLabel: created.label, rating: created.rating })
  } catch (error) {
    console.error('Error starting rival match:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
