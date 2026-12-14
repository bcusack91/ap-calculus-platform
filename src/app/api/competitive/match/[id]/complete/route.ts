import { NextRequest, NextResponse } from 'next/server';
import { recordCompetitiveAssignment } from '@/lib/assignment-autocomplete';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { settleLiveMatch } from '@/lib/rating/settle-server';
import { ratingStamp } from '@/lib/rating/match-stamp';
import { matchTimeLimitSeconds } from '@/lib/bot-pacing';
import type { Prisma } from '@prisma/client';
import { advanceScriptedMatch } from '@/lib/ghosts/advance-server';
import { recordMatchRuns } from '@/lib/ghosts/record-server';

interface MatchGameData {
  questions?: Array<{ answerIndex?: number; [key: string]: unknown }>;
  player1Answers?: Array<{ questionIndex: number; answerIndex: number; correct: boolean }>;
  player2Answers?: Array<{ questionIndex: number; answerIndex: number; correct: boolean }>;
  player1QuestionIndex?: number;
  player2QuestionIndex?: number;
  isPracticeMatch?: boolean;
  [key: string]: unknown;
}

// Force-complete an accuracy challenge match when timer expires
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id: matchId } = await params;

    const found = await prisma.competitiveMatch.findUnique({ where: { id: matchId } });
    // W10: a ghost / AI Rival replays on the server clock; bring it up to
    // date first (it finishes the match itself once the clock has run out).
    const match = found && found.status === 'IN_PROGRESS' && (await advanceScriptedMatch(found))
      ? await prisma.competitiveMatch.findUnique({ where: { id: matchId } })
      : found;

    if (!match) {
      return NextResponse.json({ error: 'Match not found' }, { status: 404 });
    }

    // Only participants can complete
    if (match.player1Id !== session.user.id && match.player2Id !== session.user.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    // Already completed
    if (match.status === 'COMPLETED') {
      return NextResponse.json({ status: 'already_completed' });
    }

    // Only for accuracy challenge
    if (match.gameMode !== 'ACCURACY_CHALLENGE') {
      return NextResponse.json({ error: 'Not an accuracy match' }, { status: 400 });
    }

    const gameData = (match.gameData && typeof match.gameData === 'object'
      ? match.gameData
      : {}) as MatchGameData;

    // Verify the match clock actually expired (with 5s grace period). The
    // clock is gameData.timeLimitSeconds, set from the questions' pacing at
    // creation; matches created before pacing keep the legacy 5 minutes.
    const ACCURACY_TIME_LIMIT_MS = matchTimeLimitSeconds(gameData) * 1000;
    const elapsed = match.startedAt ? Date.now() - new Date(match.startedAt).getTime() : 0;
    if (elapsed < ACCURACY_TIME_LIMIT_MS - 5000) {
      return NextResponse.json({ error: 'Timer has not expired' }, { status: 400 });
    }

    const p1Answered = gameData.player1Answers?.length || 0;
    const p2Answered = gameData.player2Answers?.length || 0;
    const p1Correct = gameData.player1Answers?.filter(a => a.correct).length || 0;
    const p2Correct = gameData.player2Answers?.filter(a => a.correct).length || 0;
    const p1Accuracy = p1Answered > 0 ? p1Correct / p1Answered : 0;
    const p2Accuracy = p2Answered > 0 ? p2Correct / p2Answered : 0;

    let winnerId: string | null = null;
    if (p1Accuracy > p2Accuracy) winnerId = match.player1Id;
    else if (p2Accuracy > p1Accuracy) winnerId = match.player2Id;
    else if (p1Answered > p2Answered) winnerId = match.player1Id;
    else if (p2Answered > p1Answered) winnerId = match.player2Id;

    // All writes happen inside ONE transaction with a row lock + an in-tx
    // status re-check (#3). Two clients can both fire /complete when the timer
    // expires; without this each would read status='IN_PROGRESS', then both
    // would increment wins/losses and create duplicate MMRHistory rows (double
    // counting). FOR UPDATE serialises them and the re-check makes the second
    // one a no-op. Mirrors async-challenge/[id] and match/[id]/answer.
    try {
      await prisma.$transaction(async (tx) => {
        await tx.$queryRaw`SELECT id FROM "CompetitiveMatch" WHERE id = ${matchId} FOR UPDATE`;

        const current = await tx.competitiveMatch.findUnique({
          where: { id: matchId },
          select: { status: true },
        });
        if (!current || current.status === 'COMPLETED') {
          throw Object.assign(new Error('Match already completed'), { code: 'ALREADY_COMPLETED' });
        }

        // Ratings through the one rating service (src/lib/rating): ladder
        // rating, guards, profile totals, accuracy, history and league points.
        // Practice (vs-bot) matches write nothing (#2/#3).
        const settled = await settleLiveMatch(tx, match, gameData, winnerId, {
          p1Accuracy: p1Answered > 0 ? p1Accuracy : null,
          p2Accuracy: p2Answered > 0 ? p2Accuracy : null,
          p1Performance: { score: p1Correct, totalAnswered: p1Answered, accuracy: p1Accuracy },
          p2Performance: { score: p2Correct, totalAnswered: p2Answered, accuracy: p2Accuracy },
        });

        await tx.competitiveMatch.update({
          where: { id: matchId },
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
        });
      }, { timeout: 15000 });
    } catch (txError) {
      // Lost the race — another request already completed this match. Report it
      // as already-completed rather than 500 (idempotent from the caller's view).
      if (txError && typeof txError === 'object' && 'code' in txError && txError.code === 'ALREADY_COMPLETED') {
        return NextResponse.json({ status: 'already_completed' });
      }
      throw txError;
    }

    // Auto-record COMPETITIVE_PRACTICE assignment submissions (best-effort).
    await recordCompetitiveAssignment(matchId);
    await recordMatchRuns(matchId); // W10: ghost runs + AI Rival training data (best-effort)

    return NextResponse.json({ status: 'completed', winnerId });
  } catch (error) {
    console.error('Error completing match:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
