import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { settleTeamMatch } from '@/lib/rating/settle-server'
import { recordCompetitiveAssignment } from '@/lib/assignment-autocomplete'
import type { Prisma } from '@prisma/client'

interface TeamData {
  players: string[]
  score: number
  questionIndices: Record<string, number>
  answers: Record<string, Array<{ questionIndex: number; answerIndex: number; correct: boolean; at?: number }>>
}

interface TeamGameData {
  isTeamBattle: boolean
  questions: Array<{ answerIndex?: number; options?: string[]; [key: string]: unknown }>
  team1: TeamData
  team2: TeamData
  playerMMRs: Record<string, number>
  player1QuestionIndex?: number
  player2QuestionIndex?: number
  isPracticeMatch?: boolean
}

const WIN_SCORE = 15 // Team battles: first team to 15 wins

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id: matchId } = await params
    const body = (await request.json().catch(() => null)) ?? {}
    const questionIndex = Number.isInteger(body.questionIndex) ? (body.questionIndex as number) : -1
    const answerIndex = Number.isInteger(body.answerIndex) ? (body.answerIndex as number) : -1

    if (questionIndex < 0 || answerIndex < 0) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 })
    }

    // The entire read-modify-write of gameData runs inside one transaction with a
    // row-level lock (#4). Two teammates answering at the same moment would
    // otherwise each read the old gameData, mutate their copy, and the later
    // write would clobber the earlier one (lost-update → dropped points / wrong
    // question indices). FOR UPDATE serialises them.
    const result = await prisma.$transaction(async (tx) => {
      await tx.$queryRaw`SELECT id FROM "CompetitiveMatch" WHERE id = ${matchId} FOR UPDATE`

      const match = await tx.competitiveMatch.findUnique({
        where: { id: matchId },
      })

      if (!match) {
        return { error: 'Match not found', status: 404 }
      }

      if (match.status !== 'IN_PROGRESS') {
        return { error: 'Match is not in progress', status: 400 }
      }

      const gameData = match.gameData as unknown as TeamGameData | null
      if (!gameData?.isTeamBattle) {
        return { error: 'Not a team battle match', status: 400 }
      }

      const isPracticeMatch = (gameData as unknown as Record<string, unknown>).isPracticeMatch === true

      // Support playerId override for AI bot submissions (only allowed in AI practice matches)
      const userId = (body.playerId && isPracticeMatch)
        ? body.playerId
        : session.user.id
      const isTeam1 = gameData.team1.players.includes(userId)
      const isTeam2 = gameData.team2.players.includes(userId)

      if (!isTeam1 && !isTeam2) {
        return { error: 'Unauthorized', status: 403 }
      }

      const myTeam = isTeam1 ? gameData.team1 : gameData.team2
      const myQuestionIndex = myTeam.questionIndices[userId] ?? 0

      if (questionIndex !== myQuestionIndex) {
        return { error: 'Invalid question index', status: 400 }
      }

      // Check answer — null-guard the question so a bad/out-of-range index
      // returns 400 instead of throwing on `.answerIndex` of undefined (#4).
      const questions = gameData.questions
      const currentQuestion = questions[questionIndex]
      if (!currentQuestion) {
        return { error: 'Invalid question index', status: 400 }
      }
      const isCorrect = answerIndex === currentQuestion.answerIndex
      // Returned so the client can show right/wrong feedback without the GET
      // route shipping the answer up-front for ranked play (#1).
      const correctAnswerIndex = currentQuestion.answerIndex ?? null

      // Record answer (`at`, server time, tells the abandoned-match sweep someone is playing)
      if (!myTeam.answers[userId]) myTeam.answers[userId] = []
      myTeam.answers[userId].push({ questionIndex, answerIndex, correct: isCorrect, at: Date.now() })

      // Update team score
      if (isCorrect) {
        myTeam.score += 1
      } else {
        myTeam.score = Math.max(0, myTeam.score - 1)
      }

      // Advance player's question index (wrap around)
      myTeam.questionIndices[userId] = (myQuestionIndex + 1) % questions.length

      // Check win condition
      const matchComplete = gameData.team1.score >= WIN_SCORE || gameData.team2.score >= WIN_SCORE

      if (matchComplete) {
        const winningTeamNum = gameData.team1.score >= WIN_SCORE ? 1 : 2

        // winnerId = lead player of winning team (player1Id or player2Id)
        const winnerId = winningTeamNum === 1 ? match.player1Id : match.player2Id

        // ---- Practice matches: finalize the RECORD only, never touch ranked
        // stats / MMR history (#2). Otherwise a player could farm wins vs bots. ----
        if (isPracticeMatch) {
          await tx.competitiveMatch.update({
            where: { id: matchId },
            data: {
              status: 'COMPLETED',
              winnerId,
              completedAt: new Date(),
              player1Score: gameData.team1.score,
              player2Score: gameData.team2.score,
              gameData: gameData as unknown as Prisma.InputJsonValue,
            },
          })

          return {
            data: {
              correct: isCorrect,
              correctAnswerIndex,
              matchComplete: true,
              winningTeam: winningTeamNum,
              team1Score: gameData.team1.score,
              team2Score: gameData.team2.score,
            },
            status: 200,
          }
        }

        // Ratings through the one rating service (src/lib/rating): each
        // player is rated on this course's LADDER against the other team's
        // average ladder rating, with the anti-padding guards applied.
        const { resolveLadder } = await import('@/lib/rating/ladder-resolve-server')
        const ladder = await resolveLadder(match.topicSlug, typeof (gameData as unknown as Record<string, unknown>).paceCourseKey === 'string' ? (gameData as unknown as Record<string, string>).paceCourseKey : null)
        const outcomes = await settleTeamMatch(tx, {
          ladder,
          topicSlug: match.topicSlug,
          matchId,
          team1: gameData.team1.players,
          team2: gameData.team2.players,
          winningTeam: winningTeamNum,
          answered: Object.fromEntries([gameData.team1, gameData.team2].flatMap((t) => t.players.map((id) => [id, t.answers[id]?.length ?? 0]))),
        })
        const teamAvg = (ids: string[], key: 'before' | 'after') =>
          Math.round(ids.reduce((s, id) => s + (outcomes.get(id)?.[key] ?? gameData.playerMMRs[id] ?? 1000), 0) / Math.max(1, ids.length))
        const reasons = [...outcomes.values()].map((o) => o.reason)

        await tx.competitiveMatch.update({
          where: { id: matchId },
          data: {
            status: 'COMPLETED',
            winnerId,
            completedAt: new Date(),
            player1Score: gameData.team1.score,
            player2Score: gameData.team2.score,
            player1MMRBefore: teamAvg(gameData.team1.players, 'before'),
            player2MMRBefore: teamAvg(gameData.team2.players, 'before'),
            player1MMRAfter: teamAvg(gameData.team1.players, 'after'),
            player2MMRAfter: teamAvg(gameData.team2.players, 'after'),
            gameData: {
              ...gameData,
              rating: {
                ladder: ladder.id,
                ladderLabel: ladder.label,
                tier: ladder.tier,
                unratedReason: reasons.every((r) => r && r !== 'ceiling') ? reasons[0] : null,
                players: Object.fromEntries([...outcomes.entries()].map(([id, o]) => [id, { before: o.before, after: o.after, reason: o.reason }])),
              },
            } as unknown as Prisma.InputJsonValue,
          },
        })

        return {
          data: {
            correct: isCorrect,
            correctAnswerIndex,
            matchComplete: true,
            winningTeam: winningTeamNum,
            team1Score: gameData.team1.score,
            team2Score: gameData.team2.score,
          },
          status: 200,
        }
      }

      // Match continues
      await tx.competitiveMatch.update({
        where: { id: matchId },
        data: {
          player1Score: gameData.team1.score,
          player2Score: gameData.team2.score,
          gameData: gameData as unknown as Prisma.InputJsonValue,
        },
      })

      return {
        data: {
          correct: isCorrect,
          correctAnswerIndex,
          matchComplete: false,
          myTeamScore: myTeam.score,
          opponentTeamScore: isTeam1 ? gameData.team2.score : gameData.team1.score,
        },
        status: 200,
      }
    }, { timeout: 15000 })

    if ('error' in result) {
      return NextResponse.json({ error: result.error }, { status: result.status })
    }
    // Class homework set as game practice counts 2v2 games too (best-effort, never throws).
    if ('matchComplete' in result.data && result.data.matchComplete) await recordCompetitiveAssignment(matchId)
    return NextResponse.json(result.data, { status: result.status })
  } catch (error) {
    console.error('Error submitting team answer:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
