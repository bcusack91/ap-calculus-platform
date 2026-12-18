import { NextRequest, NextResponse } from 'next/server'
import type { Prisma } from '@prisma/client'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { finalizeAccuracyMatchInTx, type AccuracyGameData } from '@/lib/accuracy-finalize-server'
import { recordCompetitiveAssignment } from '@/lib/assignment-autocomplete'
import { matchTimeLimitSeconds } from '@/lib/bot-pacing'
import { advanceScriptedMatch, submitPassageScriptedInTx } from '@/lib/ghosts/advance-server'
import { recordMatchRuns } from '@/lib/ghosts/record-server'
import { scriptedOf } from '@/lib/ghosts/scripted'
import { passageIdOf } from '@/lib/mcat-passage-slug'
import { botRemainingAnswers, gradeAnswerSheet, parseAnswerSheet, SUBMIT_GRACE_MS } from '@/lib/passage-submit'

/**
 * POST /api/competitive/match/[id]/submit-passage  { answers: (number | null)[] }
 *
 * Passage mode only. The student hands in the whole answer sheet once; a blank
 * is null. Nothing was marked while they worked, and the sheet cannot be
 * changed afterward. The match ends when both players have handed in, or when
 * the clock runs out (match/[id]/complete).
 */
export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth()
    if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const userId = session.user.id
    const { id: matchId } = await params
    const body = (await request.json().catch(() => null)) as { answers?: unknown } | null

    const found = await prisma.competitiveMatch.findUnique({ where: { id: matchId } })
    if (!found) return NextResponse.json({ error: 'Match not found' }, { status: 404 })
    if (found.player1Id !== userId && found.player2Id !== userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    const foundData = (found.gameData && typeof found.gameData === 'object' ? found.gameData : {}) as AccuracyGameData
    if (passageIdOf(foundData.questions) === null) return NextResponse.json({ error: 'Not a passage match' }, { status: 400 })
    if (parseAnswerSheet(body?.answers, foundData.questions ?? []) === null) {
      return NextResponse.json({ error: 'Send one answer per question.' }, { status: 400 })
    }
    // A ghost / Rival whose clock has already run out finishes the match itself.
    if (found.status === 'IN_PROGRESS') await advanceScriptedMatch(found)

    const result = await prisma.$transaction(async (tx) => {
      await tx.$queryRaw`SELECT id FROM "CompetitiveMatch" WHERE id = ${matchId} FOR UPDATE`
      const current = await tx.competitiveMatch.findUnique({ where: { id: matchId } })
      if (!current) return { status: 'missing' as const }
      if (current.status !== 'IN_PROGRESS') return { status: 'already_completed' as const }

      const gameData = { ...((current.gameData && typeof current.gameData === 'object' ? current.gameData : {}) as AccuracyGameData) }
      const questions = gameData.questions ?? []
      const me = current.player1Id === userId ? 'player1' : 'player2'
      const opp = me === 'player1' ? 'player2' : 'player1'
      if (gameData[`${me}Submitted`] === true) return { status: 'already_submitted' as const }

      const now = Date.now()
      const startedMs = (current.startedAt ?? new Date()).getTime()
      const limitMs = matchTimeLimitSeconds(gameData) * 1000
      const elapsed = now - startedMs
      // A sheet that arrives well after the clock is not counted (it is blank).
      const sheet = elapsed > limitMs + SUBMIT_GRACE_MS ? questions.map(() => null) : parseAnswerSheet(body?.answers, questions)!
      const mine = gradeAnswerSheet(sheet, questions, Math.min(now, startedMs + limitMs))

      // Ghost / Rival: it plays out the rest of its recorded answers and the match ends now.
      if (scriptedOf(gameData)) {
        const done = await submitPassageScriptedInTx(tx, current, gameData as Record<string, unknown>, mine)
        if (done) return { status: 'completed' as const, winnerId: done.winnerId }
      }

      gameData[`${me}Answers`] = mine
      gameData[`${me}QuestionIndex`] = questions.length
      gameData[`${me}Submitted`] = true

      // Practice bot (driven from the browser): give it its remaining answers now.
      const oppAnswers = (gameData[`${opp}Answers`] as NonNullable<AccuracyGameData['player1Answers']> | undefined) ?? []
      if (gameData.isPracticeMatch === true) {
        const rest = botRemainingAnswers(questions, oppAnswers, gameData.paceCourseKey as string | undefined, gameData.aiDifficulty, Math.min(now, startedMs + limitMs))
        gameData[`${opp}Answers`] = [...oppAnswers, ...rest]
        gameData[`${opp}QuestionIndex`] = questions.length
        gameData[`${opp}Submitted`] = true
      }

      const oppDone = gameData[`${opp}Submitted`] === true || elapsed >= limitMs
      if (oppDone) {
        const done = await finalizeAccuracyMatchInTx(tx, current, gameData)
        return { status: 'completed' as const, winnerId: done.winnerId }
      }

      const correct = mine.filter((a) => a.correct).length
      await tx.competitiveMatch.update({
        where: { id: matchId },
        data: {
          ...(me === 'player1' ? { player1Score: correct } : { player2Score: correct }),
          gameData: gameData as unknown as Prisma.InputJsonValue,
        },
      })
      return { status: 'submitted' as const }
    }, { timeout: 15000 })

    if (result.status === 'missing') return NextResponse.json({ error: 'Match not found' }, { status: 404 })
    if (result.status === 'completed') {
      await recordCompetitiveAssignment(matchId)
      await recordMatchRuns(matchId)
    }
    return NextResponse.json(result)
  } catch (error) {
    console.error('Error submitting passage answers:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
