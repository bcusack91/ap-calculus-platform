/**
 * Finish an Accuracy Challenge between two players: decide the winner by the
 * one rule in accuracy-match.ts, settle ratings, and close the match row.
 * Runs INSIDE the caller's transaction, after the caller has locked the row
 * (FOR UPDATE) and re-read it. Shared by the clock-expiry route
 * (match/[id]/complete) and the passage submit route so the two cannot
 * disagree. Scripted (ghost / Rival) matches finish in ghosts/advance-server.
 */
import type { Prisma } from '@prisma/client'
import { accuracyMatchWinner, accuracySide } from '@/lib/accuracy-match'
import { passageIdOf } from '@/lib/mcat-passage-slug'
import { settleLiveMatch } from '@/lib/rating/settle-server'
import { ratingStamp } from '@/lib/rating/match-stamp'

export interface AccuracyGameData {
  questions?: Array<{ answerIndex?: number; [key: string]: unknown }>
  player1Answers?: Array<{ questionIndex: number; answerIndex: number; correct: boolean; at?: number }>
  player2Answers?: Array<{ questionIndex: number; answerIndex: number; correct: boolean; at?: number }>
  player1QuestionIndex?: number
  player2QuestionIndex?: number
  isPracticeMatch?: boolean
  [key: string]: unknown
}

type SettleMatch = Parameters<typeof settleLiveMatch>[1] & { id: string; player1Id: string; player2Id: string }

export async function finalizeAccuracyMatchInTx(
  tx: Prisma.TransactionClient,
  current: SettleMatch,
  gameData: AccuracyGameData,
): Promise<{ winnerId: string | null }> {
  const p1Answered = gameData.player1Answers?.length || 0
  const p2Answered = gameData.player2Answers?.length || 0
  const p1Correct = gameData.player1Answers?.filter((a) => a.correct).length || 0
  const p2Correct = gameData.player2Answers?.filter((a) => a.correct).length || 0
  const total = gameData.questions?.length ?? 0
  const p1Side = accuracySide(gameData.player1Answers, total)
  const p2Side = accuracySide(gameData.player2Answers, total)
  const p1Accuracy = p1Side.share
  const p2Accuracy = p2Side.share
  const winnerSlot = accuracyMatchWinner(p1Side, p2Side, { accuracyOnly: passageIdOf(gameData.questions) !== null })
  const winnerId = winnerSlot === 'player1' ? current.player1Id : winnerSlot === 'player2' ? current.player2Id : null

  // Ratings through the one rating service (src/lib/rating): ladder rating,
  // guards, profile totals, accuracy, history and league points. Practice
  // (vs-bot) matches write nothing.
  const settled = await settleLiveMatch(tx, current, gameData, winnerId, {
    p1Accuracy: p1Answered > 0 ? p1Accuracy : null,
    p2Accuracy: p2Answered > 0 ? p2Accuracy : null,
    p1Performance: { score: p1Correct, totalAnswered: p1Answered, accuracy: p1Accuracy },
    p2Performance: { score: p2Correct, totalAnswered: p2Answered, accuracy: p2Accuracy },
  })

  await tx.competitiveMatch.update({
    where: { id: current.id },
    data: {
      status: 'COMPLETED',
      winnerId,
      completedAt: new Date(),
      player1Score: p1Correct,
      player2Score: p2Correct,
      gameData: { ...gameData, ...ratingStamp(settled) } as unknown as Prisma.InputJsonValue,
      player1MMRBefore: settled.player1MMRBefore,
      player2MMRBefore: settled.player2MMRBefore,
      player1MMRAfter: settled.player1MMRAfter,
      player2MMRAfter: settled.player2MMRAfter,
    },
  })
  return { winnerId }
}
