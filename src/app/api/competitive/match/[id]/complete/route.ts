import { finalizeAccuracyMatchInTx } from '@/lib/accuracy-finalize-server';
import { NextRequest, NextResponse } from 'next/server';
import { recordCompetitiveAssignment } from '@/lib/assignment-autocomplete';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { matchTimeLimitSeconds } from '@/lib/bot-pacing';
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

/** How far ahead of the server a browser's clock may be when it calls. */
const EARLY_CALL_MS = 5000;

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

    // Verify the match clock has expired. The clock is
    // gameData.timeLimitSeconds, set from the questions' pacing at creation;
    // matches created before pacing keep the legacy 5 minutes. A browser whose
    // own clock runs a little fast calls this early, and it calls only once:
    // wait out the last seconds here rather than end the match before time.
    const ACCURACY_TIME_LIMIT_MS = matchTimeLimitSeconds(
      (match.gameData && typeof match.gameData === 'object' ? match.gameData : {}) as MatchGameData
    ) * 1000;
    const elapsed = match.startedAt ? Date.now() - new Date(match.startedAt).getTime() : 0;
    const early = ACCURACY_TIME_LIMIT_MS - elapsed;
    if (early > EARLY_CALL_MS) {
      return NextResponse.json({ error: 'Timer has not expired' }, { status: 400 });
    }
    if (early > 0) await new Promise((resolve) => setTimeout(resolve, early));

    // Everything below happens inside ONE transaction with a row lock (#3).
    // The match is re-read UNDER the lock and scored from that copy: an answer
    // that landed after the read above counts, and is never overwritten by a
    // stale gameData. Two clients can both fire /complete when the timer
    // expires; FOR UPDATE serialises them and the status check makes the
    // second one a no-op. Mirrors async-challenge/[id] and match/[id]/answer.
    const result = await prisma.$transaction(async (tx) => {
      await tx.$queryRaw`SELECT id FROM "CompetitiveMatch" WHERE id = ${matchId} FOR UPDATE`;

      const current = await tx.competitiveMatch.findUnique({ where: { id: matchId } });
      if (!current || current.status === 'COMPLETED') return null;

      const gameData = (current.gameData && typeof current.gameData === 'object'
        ? current.gameData
        : {}) as MatchGameData;
      return finalizeAccuracyMatchInTx(tx, current, gameData);
    }, { timeout: 15000 });

    // Lost the race: another request already completed this match.
    if (!result) return NextResponse.json({ status: 'already_completed' });

    // Auto-record COMPETITIVE_PRACTICE assignment submissions (best-effort).
    await recordCompetitiveAssignment(matchId);
    await recordMatchRuns(matchId); // W10: ghost runs + AI Rival training data (best-effort)

    return NextResponse.json({ status: 'completed', winnerId: result.winnerId });
  } catch (error) {
    console.error('Error completing match:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
