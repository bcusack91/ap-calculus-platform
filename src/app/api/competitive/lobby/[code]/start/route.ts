import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { generateMatchQuestions, matchQuestionCount, type MatchTier } from '@/lib/competitive-utils'
import { normalizeLobbyCode } from '@/lib/lobby-codes'
import { paceMatchQuestions } from '@/lib/bot-pacing-server'
import type { Prisma, CompetitiveMode } from '@prisma/client'

// Host starts a new match in the lobby with a chosen topic + game mode
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ code: string }> }
) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const userId = session.user.id

  const { code: rawCode } = await params
  const code = normalizeLobbyCode(rawCode)
  if (!code) return NextResponse.json({ error: 'Invalid code' }, { status: 400 })

  const body = await req.json().catch(() => ({}))
  const topicSlug: string = typeof body?.topicSlug === 'string' ? body.topicSlug : ''
  const gameModeRaw: string = typeof body?.gameMode === 'string' ? body.gameMode : 'SPEED_RACE'
  // CHAOS is allowed here because the match engine already treats it as
  // unranked — the answer/complete routes skip MMR and profile stats for CHAOS,
  // so a chaos lobby duel is power-ups-on, rating-off by construction.
  const allowedModes: CompetitiveMode[] = ['SPEED_RACE', 'ACCURACY_CHALLENGE', 'CHAOS']
  const gameMode = (allowedModes as string[]).includes(gameModeRaw)
    ? (gameModeRaw as CompetitiveMode)
    : 'SPEED_RACE'

  if (!topicSlug) {
    return NextResponse.json({ error: 'topicSlug is required' }, { status: 400 })
  }

  const lobby = await prisma.competitiveLobby.findUnique({
    where: { code },
    include: {
      host: { include: { competitiveProfile: true } },
      guest: { include: { competitiveProfile: true } },
    },
  })
  if (!lobby) return NextResponse.json({ error: 'Lobby not found' }, { status: 404 })
  if (lobby.hostId !== userId) {
    return NextResponse.json({ error: 'Only the host can start a match' }, { status: 403 })
  }
  if (!lobby.guestId || !lobby.guest) {
    return NextResponse.json({ error: 'Waiting for an opponent to join' }, { status: 400 })
  }
  if (lobby.status === 'IN_MATCH') {
    return NextResponse.json({ matchId: lobby.currentMatchId, status: 'already_in_match' })
  }
  if (lobby.status === 'CLOSED') {
    return NextResponse.json({ error: 'Lobby closed' }, { status: 400 })
  }

  const hostMMR = lobby.host.competitiveProfile?.overallMMR ?? 1000
  const guestMMR = lobby.guest.competitiveProfile?.overallMMR ?? 1000

  // Private-lobby matches run through the standard match/answer route, which
  // cycles questions with a modulo index — a shallow buffer repeated the same
  // 10 as soon as a player passed question 10. See matchQuestionCount.
  const questionCount = matchQuestionCount(gameMode)
  // Host-chosen difficulty tier (falls back to the lobby's advertised setting).
  // TIER_MIX semantics: easy = all easy; medium = a few easy then medium;
  // hard = a couple easy, a few medium, the rest hard.
  const diffRaw = typeof body?.difficulty === 'string' ? body.difficulty : ''
  const tier: MatchTier | undefined = (['easy', 'medium', 'hard'].includes(diffRaw)
    ? diffRaw
    : lobby.difficulty && ['easy', 'medium', 'hard'].includes(lobby.difficulty)
      ? lobby.difficulty
      : undefined) as MatchTier | undefined

  const drawn = await generateMatchQuestions(questionCount, topicSlug, [], tier)
  if (drawn.length === 0) return NextResponse.json({ error: 'No questions found for that topic.' }, { status: 400 })
  const { questions, pacing } = await paceMatchQuestions(drawn, topicSlug, gameMode)

  // Create the match under the lobby's row lock, on a fresh read: a double
  // click made two matches and split the players between them, and a guest who
  // had just left was pulled into a match they never saw.
  const result = await prisma.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM "CompetitiveLobby" WHERE id = ${lobby.id} FOR UPDATE`
    const now = await tx.competitiveLobby.findUnique({
      where: { id: lobby.id },
      select: { status: true, guestId: true, currentMatchId: true },
    })
    if (now?.status === 'IN_MATCH') return { matchId: now.currentMatchId, status: 'already_in_match' }
    if (!now || now.status === 'CLOSED') return { error: 'Lobby closed' }
    if (!now.guestId || now.guestId !== lobby.guestId) return { error: 'Your opponent just left. Wait for someone to join.' }

    const match = await tx.competitiveMatch.create({
      data: {
        player1Id: lobby.hostId,
        player2Id: now.guestId,
        gameMode,
        topicSlug,
        player1MMRBefore: hostMMR,
        player2MMRBefore: guestMMR,
        player1MMRAfter: hostMMR,
        player2MMRAfter: guestMMR,
        status: 'IN_PROGRESS',
        startedAt: new Date(),
        gameData: {
          questions,
          player1QuestionIndex: 0,
          player2QuestionIndex: 0,
          lobbyCode: code,
          ...pacing,
        } as unknown as Prisma.InputJsonValue,
      },
    })

    await tx.competitiveLobby.update({
      where: { id: lobby.id },
      // Persist what was actually played so a public listing (and the next
      // rematch's prefill) reflect the host's real settings, not stale ones.
      data: {
        status: 'IN_MATCH',
        currentMatchId: match.id,
        topicSlug,
        gameMode,
        difficulty: tier ?? null,
      },
    })

    return { matchId: match.id, status: 'started' }
  }, { timeout: 15000 })

  if ('error' in result) return NextResponse.json({ error: result.error }, { status: 400 })
  return NextResponse.json(result)
}
