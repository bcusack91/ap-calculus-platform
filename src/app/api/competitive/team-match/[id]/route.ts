import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { studentPublicName, PUBLIC_NAME_SELECT } from '@/lib/display-name'
import { isAIOpponent } from '@/lib/ai-opponent'
import { isMatchAbandoned, sweepStaleMatchById } from '../../_lib/sweep-stale-matches'

interface TeamData {
  players: string[]
  score: number
  questionIndices: Record<string, number>
  answers: Record<string, Array<{ questionIndex: number; answerIndex: number; correct: boolean }>>
}

interface TeamGameData {
  isTeamBattle: boolean
  questions: Array<{ answerIndex?: number; options?: string[]; [key: string]: unknown }>
  team1: TeamData
  team2: TeamData
  playerMMRs: Record<string, number>
  isPracticeMatch?: boolean
}

// Strip answer-revealing fields so a live opponent polling this endpoint can't
// read the correct answer out of the JSON. Kept for AI practice (client bot
// needs them) and once the match is COMPLETED (review screen needs them).
function stripTeamAnswerFields(
  questions: Array<Record<string, unknown>>
): Array<Record<string, unknown>> {
  return questions.map((q) => {
    if (!q || typeof q !== 'object') return q
    const { answerIndex: _ai, correctAnswer: _ca, explanation: _ex, ...safe } = q
    void _ai
    void _ca
    void _ex
    return safe
  })
}

/**
 * GET /api/competitive/team-match/[id]: the match page polls this.
 * ?light=1 leaves the question bank out while the match is live (the page asks
 * for that once it has the questions; they never change during a match).
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id: matchId } = await params

    const light = request.nextUrl.searchParams.get('light') === '1'

    let match = await prisma.competitiveMatch.findUnique({ where: { id: matchId } })

    if (!match) {
      return NextResponse.json({ error: 'Match not found' }, { status: 404 })
    }

    let gameData = match.gameData as unknown as TeamGameData | null
    if (!gameData?.isTeamBattle) {
      return NextResponse.json({ error: 'Not a team battle match' }, { status: 400 })
    }

    // Verify user is a participant
    const allPlayers = [...(gameData.team1?.players || []), ...(gameData.team2?.players || [])]
    if (!allPlayers.includes(session.user.id)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    // Everyone left: close it, so it stops counting as a live match for all
    // four players. Race-safe (locked re-check); re-read when it changed.
    if (isMatchAbandoned(match) && (await sweepStaleMatchById(matchId))) {
      match = (await prisma.competitiveMatch.findUnique({ where: { id: matchId } })) ?? match
      gameData = (match.gameData as unknown as TeamGameData | null) ?? gameData
    }

    // Fetch all 4 player names
    const playerRecords = await prisma.user.findMany({
      where: { id: { in: allPlayers } },
      select: { id: true, ...PUBLIC_NAME_SELECT, email: true, avatarData: true },
    })
    const playerMap = Object.fromEntries(playerRecords.map(p => [p.id, p]))

    const playerView = (id: string) => {
      const p = playerMap[id]
      return {
        id,
        // Alias or first name only (W3); bots keep their stored name.
        name: p ? studentPublicName(p, 'Player') : 'Player',
        avatar: p?.avatarData,
        // The page plays the practice bots' turns, so it must know which they are.
        ...(p && isAIOpponent(p.id, p.email, p.isBot) ? { isBot: true } : {}),
      }
    }

    // Determine which team the current user is on
    const isTeam1 = gameData.team1.players.includes(session.user.id)
    const myTeam = isTeam1 ? gameData.team1 : gameData.team2
    const myQuestionIndex = myTeam.questionIndices[session.user.id] ?? 0

    // Scrub answers for live ranked play; keep them for practice / completed.
    const isPracticeMatch = (gameData as unknown as Record<string, unknown>).isPracticeMatch === true
    const matchOver = match.status === 'COMPLETED'
    const safeQuestions = (isPracticeMatch || matchOver)
      ? gameData.questions
      : stripTeamAnswerFields(gameData.questions as Array<Record<string, unknown>>)

    return NextResponse.json({
      match: {
        id: match.id,
        status: match.status,
        topicSlug: match.topicSlug,
        winnerId: match.winnerId,
        startedAt: match.startedAt?.toISOString(),
        completedAt: match.completedAt?.toISOString(),
        team1: { players: gameData.team1.players.map(playerView), score: gameData.team1.score },
        team2: { players: gameData.team2.players.map(playerView), score: gameData.team2.score },
        ...(light && !matchOver ? {} : { questions: safeQuestions }),
        myQuestionIndex,
        // The current user's own answer history (chronological). Powers the
        // post-match review; it's only ever the requester's answers, so it
        // reveals nothing about opponents or upcoming questions.
        myAnswers: myTeam.answers?.[session.user.id] ?? [],
        myTeam: isTeam1 ? 1 : 2,
        player1MMRBefore: match.player1MMRBefore,
        player2MMRBefore: match.player2MMRBefore,
        player1MMRAfter: match.player1MMRAfter,
        player2MMRAfter: match.player2MMRAfter,
        // Expose AI practice data so client can simulate bot answers
        ...((gameData as unknown as Record<string, unknown>).isPracticeMatch ? {
          isPracticeMatch: true,
          aiDifficulty: (gameData as unknown as Record<string, unknown>).aiDifficulty || 'medium',
          // Pacing course stored at creation (bot-pacing-server.ts); the bots
          // time themselves off it and each question's expectedSeconds.
          paceCourseKey: (gameData as unknown as Record<string, unknown>).paceCourseKey,
          questionIndices: {
            ...gameData.team1.questionIndices,
            ...gameData.team2.questionIndices,
          },
        } : {}),
      },
      currentUserId: session.user.id,
    })
  } catch (error) {
    console.error('Error fetching team match:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
