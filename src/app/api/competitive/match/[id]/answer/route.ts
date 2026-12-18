import { accuracyMatchWinner, accuracySide } from '@/lib/accuracy-match';
import { passageIdOf } from '@/lib/mcat-passage-slug';
import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { settleLiveMatch, unratedReasonText } from '@/lib/rating/settle-server';
import { ratingStamp } from '@/lib/rating/match-stamp';
import { answerSubmissionSchema, parseBody } from '@/lib/validations';
import { recordCompetitiveAssignment } from '@/lib/assignment-autocomplete';
import { emptyPlayerPowerUps, rollPowerUpDrop, MAX_INVENTORY, type PowerUpsState, type PowerUpId } from '@/lib/chaos-powerups';
import { matchTimeLimitSeconds } from '@/lib/bot-pacing';
import type { Prisma } from '@prisma/client';
import { catchUpScriptedInTx } from '@/lib/ghosts/advance-server';
import { recordMatchRuns } from '@/lib/ghosts/record-server';

interface MatchGameData {
  questions?: Array<{ answerIndex?: number; options?: string[]; [key: string]: unknown }>;
  player1QuestionIndex?: number;
  player2QuestionIndex?: number;
  player1Answers?: Array<{ questionIndex: number; answerIndex: number; correct: boolean }>;
  player2Answers?: Array<{ questionIndex: number; answerIndex: number; correct: boolean }>;
  aiDifficulty?: 'easy' | 'medium' | 'hard';
  isPracticeMatch?: boolean;
  lobbyCode?: string;
  powerUps?: PowerUpsState;
  /** Accuracy Challenge clock set at creation from the questions' pacing (bot-pacing.ts). */
  timeLimitSeconds?: number;
  /** Course key stamped at creation (bot-pacing-server); also picks the rating ladder. */
  paceCourseKey?: string;
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: matchId } = await params;
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const parsed = parseBody(answerSubmissionSchema, body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error }, { status: 400 });
    }
    const { questionIndex, answerIndex, isSecondAttempt: _isSecondAttempt, playerId } = parsed.data;
    void _isSecondAttempt;

    // Use a transaction with row-level lock to prevent concurrent answer
    // submissions (user + AI) from overwriting each other's gameData changes
    const result = await prisma.$transaction(async (tx) => {
      // Lock the match row to prevent concurrent modifications
      await tx.$queryRaw`SELECT id FROM "CompetitiveMatch" WHERE id = ${matchId} FOR UPDATE`;

      // Fetch match within transaction
      const match = await tx.competitiveMatch.findUnique({
        where: { id: matchId },
        include: {
          player1: {
            include: {
              competitiveProfile: true,
            },
          },
          player2: {
            include: {
              competitiveProfile: true,
            },
          },
        },
      });

      if (!match) {
        return { error: 'Match not found', status: 404 };
      }

      // Resolve which player this submission is for. A client-supplied
      // `playerId` is ONLY honored in AI practice matches (so the client can
      // submit the bot's moves). In real matches we always bind to the
      // authenticated user — otherwise anyone with a match ID could submit
      // answers as their opponent.
      const matchGameData = (match.gameData && typeof match.gameData === 'object'
        ? match.gameData
        : {}) as MatchGameData;
      const actualPlayerId = (playerId && matchGameData.isPracticeMatch)
        ? playerId
        : session.user.id;

      // Verify user is a participant
      const isPlayer1 = match.player1Id === actualPlayerId;
      const isPlayer2 = match.player2Id === actualPlayerId;
      
      if (!isPlayer1 && !isPlayer2) {
        return { error: 'Unauthorized', status: 403 };
      }

    // Verify match is still in progress
    if (match.status !== 'IN_PROGRESS') {
      return { error: 'Match is not in progress', status: 400 };
    }

    // Passage mode: a student hands in the whole answer sheet once
    // (match/[id]/submit-passage). Only the practice bot answers one at a time.
    if (passageIdOf(matchGameData.questions) !== null && actualPlayerId === session.user.id) {
      return { error: 'In passage mode, hand in all your answers together.', status: 400 };
    }

    // Parse current game data (already validated above as matchGameData)
    const gameData = matchGameData;
    const questions = gameData?.questions || [];

    // W10: a ghost / AI Rival opponent is replayed by the server on its own
    // clock. Apply its answers that were due before this one (they may end
    // the match: then this late answer is not counted).
    const scriptedOutcome = await catchUpScriptedInTx(tx, match, gameData as Record<string, unknown>, {
      nowMs: Date.now(), sessionUserId: session.user.id, submittedPlayerId: playerId, questionIndex, answerIndex,
    });
    if (scriptedOutcome) return scriptedOutcome;

    // ---- Server-side deadline enforcement (ACCURACY_CHALLENGE) ----
    // The match has a hard wall clock enforced on the server, not trusted to
    // the client: gameData.timeLimitSeconds (set from the questions' pacing at
    // creation), or the legacy 5 minutes for matches created before that. An
    // answer that arrives after the deadline is NOT counted toward the score —
    // but we still fall through to the completion logic below so the match
    // gets finalized rather than left hanging.
    const ACCURACY_TIME_LIMIT_MS = matchTimeLimitSeconds(gameData) * 1000;
    const deadlinePassed =
      match.gameMode === 'ACCURACY_CHALLENGE' &&
      !!match.startedAt &&
      Date.now() - new Date(match.startedAt).getTime() >= ACCURACY_TIME_LIMIT_MS;
    let player1QuestionIndex = gameData?.player1QuestionIndex ?? 0;
    let player2QuestionIndex = gameData?.player2QuestionIndex ?? 0;
    let player1Score = match.player1Score;
    let player2Score = match.player2Score;

    // Get the current question index for this player
    const playerQuestionIndex = isPlayer1 ? player1QuestionIndex : player2QuestionIndex;

    // Check if question index matches this player's current question.
    // (Once the deadline has passed we no longer validate the index — the
    // answer won't be counted anyway, and we want the request to fall through
    // and finalize the match.)
    if (!deadlinePassed && questionIndex !== playerQuestionIndex) {
      return { error: 'Invalid question index', status: 400 };
    }

    // Check answer (currentQuestion may be undefined if the index check was
    // bypassed after the deadline — treat that as an uncounted, incorrect answer)
    const currentQuestion = questions[questionIndex];
    const isCorrect = !!currentQuestion && answerIndex === currentQuestion.answerIndex;
    // The correct index for the JUST-answered question is returned to the client
    // so it can render right/wrong feedback. The GET route no longer ships the
    // answer up-front for ranked matches (#1), so this is the only channel the
    // client has — and it's only ever revealed AFTER an answer is submitted.
    const correctAnswerIndex = currentQuestion?.answerIndex ?? null;

    // Track this answer in the player's answer history. A submission that
    // arrives after the server-side deadline is dropped (not recorded and not
    // scored); execution still falls through to the completion logic so the
    // match is finalized from the state captured before the deadline.
    if (!deadlinePassed) {
      // `at` (server time) lets a finished run be replayed as a ghost with its real timing (W10).
      const answerRecord = { questionIndex, answerIndex, correct: isCorrect, at: Date.now() };
      if (isPlayer1) {
        if (!gameData.player1Answers) gameData.player1Answers = [];
        gameData.player1Answers.push(answerRecord);
      } else {
        if (!gameData.player2Answers) gameData.player2Answers = [];
        gameData.player2Answers.push(answerRecord);
      }
    }

    // ---- ACCURACY_CHALLENGE mode: scored out of every question, paced timer ----
    // (ACCURACY_TIME_LIMIT_MS is declared above for deadline enforcement.)
    const isAccuracyMode = match.gameMode === 'ACCURACY_CHALLENGE';
    const ACCURACY_TOTAL_QUESTIONS = questions.length;

    if (isAccuracyMode) {
      // Skip scoring/advancing when the deadline has passed — the late answer
      // was already dropped above; we only proceed to finalize the match.
      if (!deadlinePassed) {
        if (isCorrect) {
          if (isPlayer1) player1Score += 1;
          else player2Score += 1;
        }

        if (isPlayer1) {
          player1QuestionIndex = player1QuestionIndex + 1;
        } else {
          player2QuestionIndex = player2QuestionIndex + 1;
        }
      }

      const p1Answered = gameData.player1Answers?.length || 0;
      const p2Answered = gameData.player2Answers?.length || 0;
      const bothDone = p1Answered >= ACCURACY_TOTAL_QUESTIONS && p2Answered >= ACCURACY_TOTAL_QUESTIONS;

      const matchComplete = bothDone || deadlinePassed;

      if (matchComplete) {
        const p1Side = accuracySide(gameData.player1Answers, ACCURACY_TOTAL_QUESTIONS);
        const p2Side = accuracySide(gameData.player2Answers, ACCURACY_TOTAL_QUESTIONS);
        const p1Accuracy = p1Side.share;
        const p2Accuracy = p2Side.share;
        const winnerSlot = accuracyMatchWinner(p1Side, p2Side, { accuracyOnly: passageIdOf(gameData.questions) !== null });
        const winnerId = winnerSlot === 'player1' ? match.player1Id : winnerSlot === 'player2' ? match.player2Id : null;

        // Ratings: one service for every human result (src/lib/rating). It
        // moves only this course's LADDER rating, applies the anti-padding
        // guards, updates the profile and weekly league, and returns the
        // before/after values the result screen shows. Practice (vs-bot)
        // matches write nothing, so they can't be farmed (#2).
        const settled = await settleLiveMatch(tx, match, gameData, winnerId, {
          p1Accuracy, p2Accuracy,
          p1Performance: { score: player1Score, totalAnswered: p1Answered, accuracy: p1Accuracy },
          p2Performance: { score: player2Score, totalAnswered: p2Answered, accuracy: p2Accuracy },
        });
        const player1MMRChange = settled.player1MMRAfter - settled.player1MMRBefore;
        const player2MMRChange = settled.player2MMRAfter - settled.player2MMRBefore;
        const player1MMRAfter = settled.player1MMRAfter;
        const player2MMRAfter = settled.player2MMRAfter;

        await tx.competitiveMatch.update({
          where: { id: matchId },
          data: {
            status: 'COMPLETED',
            winnerId,
            completedAt: new Date(),
            player1Score,
            player2Score,
            gameData: {
              ...gameData,
              questions,
              player1QuestionIndex,
              player2QuestionIndex,
              ...ratingStamp(settled),
            } as unknown as Prisma.InputJsonValue,
            player1MMRBefore: settled.player1MMRBefore,
            player2MMRBefore: settled.player2MMRBefore,
            player1MMRAfter,
            player2MMRAfter,
          },
        });

        return {
          data: {
            correct: isCorrect,
            correctAnswerIndex,
            matchComplete: true,
            winnerId,
            finalScores: { player1: player1Score, player2: player2Score },
            mmrChange: isPlayer1 ? player1MMRChange : player2MMRChange,
            newMMR: isPlayer1 ? player1MMRAfter : player2MMRAfter,
            ratingNote: unratedReasonText(isPlayer1 ? settled.p1Reason : settled.p2Reason),
            accuracy: {
              player1: { correct: player1Score, total: ACCURACY_TOTAL_QUESTIONS, pct: Math.round(p1Accuracy * 100) },
              player2: { correct: player2Score, total: ACCURACY_TOTAL_QUESTIONS, pct: Math.round(p2Accuracy * 100) },
            },
          },
          status: 200,
        };
      }

      // Match continues
      await tx.competitiveMatch.update({
        where: { id: matchId },
        data: {
          player1Score,
          player2Score,
          gameData: {
            ...gameData,
            questions,
            player1QuestionIndex,
            player2QuestionIndex,
          } as unknown as Prisma.InputJsonValue,
        },
      });

      const myAnswered = isPlayer1 ? (gameData.player1Answers?.length || 0) : (gameData.player2Answers?.length || 0);
      return {
        data: {
          correct: isCorrect,
          correctAnswerIndex,
          matchComplete: false,
          currentScore: isPlayer1 ? player1Score : player2Score,
          opponentScore: isPlayer1 ? player2Score : player1Score,
          questionsAnswered: myAnswered,
          totalQuestions: ACCURACY_TOTAL_QUESTIONS,
        },
        status: 200,
      };
    }

    // ---- Standard SPEED_RACE / CHAOS mode (first to 10) ----
    // CHAOS plays by Speed Race rules plus power-ups: a consumed Double Points
    // makes the next correct answer worth 2, and every answered question rolls
    // for an item drop with Mario Kart-style rubber-banding (the trailing
    // player draws more often and from a stronger table).
    const isChaos = match.gameMode === 'CHAOS';
    if (isChaos && !gameData.powerUps) {
      gameData.powerUps = { player1: emptyPlayerPowerUps(), player2: emptyPlayerPowerUps() };
    }
    const myPowerUps = isChaos
      ? (isPlayer1 ? gameData.powerUps!.player1 : gameData.powerUps!.player2)
      : null;

    if (isCorrect) {
      // Double Points (one-shot) OR an active Time Warp super (a 5-second window,
      // stored as a self-effect) → score 2 instead of 1.
      const nowMs = Date.now();
      const timeWarpActive = !!myPowerUps?.effects?.some(
        (e) => e.type === 'time-warp' && e.startedAt + e.durationMs > nowMs
      );
      const points = (myPowerUps?.doubleNext || timeWarpActive) ? 2 : 1;
      if (myPowerUps?.doubleNext) myPowerUps.doubleNext = false;
      if (isPlayer1) {
        player1Score += points;
      } else {
        player2Score += points;
      }
    } else {
      if (isPlayer1) {
        player1Score = Math.max(0, player1Score - 1);
      } else {
        player2Score = Math.max(0, player2Score - 1);
      }
    }

    const matchComplete = player1Score >= 10 || player2Score >= 10;

    // CHAOS item drop (only while the match continues): roll from the
    // rubber-banded table using the post-answer standings.
    let droppedPowerUp: PowerUpId | null = null;
    if (isChaos && myPowerUps && !matchComplete && !deadlinePassed) {
      const deficit = isPlayer1 ? player2Score - player1Score : player1Score - player2Score;
      if (myPowerUps.inventory.length < MAX_INVENTORY) {
        droppedPowerUp = rollPowerUpDrop(deficit);
        if (droppedPowerUp) myPowerUps.inventory.push(droppedPowerUp);
      }
    }
    let winnerId = match.winnerId;
    let completedAt = match.completedAt;

    // Advance this player to the next question
    if (isPlayer1) {
      player1QuestionIndex = (player1QuestionIndex + 1) % questions.length;
    } else {
      player2QuestionIndex = (player2QuestionIndex + 1) % questions.length;
    }

    if (matchComplete) {
      const newStatus = 'COMPLETED' as const;
      completedAt = new Date();
      
      if (player1Score >= 10) {
        winnerId = match.player1Id;
      } else if (player2Score >= 10) {
        winnerId = match.player2Id;
      }

      // Ratings via the rating service (see the Accuracy branch above).
      // CHAOS and practice (vs-bot) matches are unranked and write nothing.
      const answered1 = gameData.player1Answers ?? [];
      const answered2 = gameData.player2Answers ?? [];
      const acc = (a: Array<{ correct: boolean }>) => (a.length > 0 ? a.filter((x) => x.correct).length / a.length : null);
      const settled = await settleLiveMatch(tx, match, gameData, winnerId ?? null, {
        p1Accuracy: acc(answered1),
        p2Accuracy: acc(answered2),
        p1Performance: { score: player1Score, totalQuestions: questions.length, answered: answered1.length, accuracy: acc(answered1) },
        p2Performance: { score: player2Score, totalQuestions: questions.length, answered: answered2.length, accuracy: acc(answered2) },
      });
      const player1MMRChange = settled.player1MMRAfter - settled.player1MMRBefore;
      const player2MMRChange = settled.player2MMRAfter - settled.player2MMRBefore;
      const player1MMRAfter = settled.player1MMRAfter;
      const player2MMRAfter = settled.player2MMRAfter;

      await tx.competitiveMatch.update({
        where: { id: matchId },
        data: {
          status: newStatus,
          winnerId,
          completedAt,
          player1Score,
          player2Score,
          // Spread the full gameData so mode-specific keys (powerUps,
          // lobbyCode, ...) survive the write.
          gameData: {
            ...gameData,
            questions,
            player1QuestionIndex,
            player2QuestionIndex,
            player1Answers: gameData.player1Answers || [],
            player2Answers: gameData.player2Answers || [],
            ...ratingStamp(settled),
          } as unknown as Prisma.InputJsonValue,
          player1MMRBefore: settled.player1MMRBefore,
          player2MMRBefore: settled.player2MMRBefore,
          player1MMRAfter,
          player2MMRAfter,
        },
      });

      return {
        data: {
          correct: isCorrect,
          correctAnswerIndex,
          matchComplete: true,
          winnerId,
          finalScores: { player1: player1Score, player2: player2Score },
          mmrChange: isPlayer1 ? player1MMRChange : player2MMRChange,
          newMMR: isPlayer1 ? player1MMRAfter : player2MMRAfter,
            ratingNote: unratedReasonText(isPlayer1 ? settled.p1Reason : settled.p2Reason),
        },
        status: 200,
      };
    } else {
      // Match continues - just update scores and player's question index
      await tx.competitiveMatch.update({
        where: { id: matchId },
        data: {
          player1Score,
          player2Score,
          // Spread the full gameData so mode-specific keys (powerUps,
          // lobbyCode, ...) survive the write.
          gameData: {
            ...gameData,
            questions,
            player1QuestionIndex,
            player2QuestionIndex,
            player1Answers: gameData.player1Answers || [],
            player2Answers: gameData.player2Answers || [],
          } as unknown as Prisma.InputJsonValue,
        },
      });

      return {
        data: {
          correct: isCorrect,
          correctAnswerIndex,
          matchComplete: false,
          currentScore: isPlayer1 ? player1Score : player2Score,
          opponentScore: isPlayer1 ? player2Score : player1Score,
          // CHAOS: the item this answer earned (null if none) — lets the
          // client toast the drop immediately instead of waiting for a poll.
          ...(isChaos ? { drop: droppedPowerUp } : {}),
        },
        status: 200,
      };
    }
    }, { timeout: 15000 }); // end transaction

    // Convert transaction result to HTTP response
    if ('error' in result) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    // Match just finished → auto-record COMPETITIVE_PRACTICE assignment
    // submissions for both players from server-written answer history.
    // Outside the transaction (best-effort; must not fail the answer).
    if (result.data.matchComplete) {
      await recordCompetitiveAssignment(matchId);
      await recordMatchRuns(matchId); // W10: ghost runs + AI Rival training data (best-effort)
    }

    return NextResponse.json(result.data, { status: result.status });

  } catch (error) {
    // Include the matchId + error detail so recurrences are diagnosable in one
    // look (this path previously swallowed everything into a generic 500, which
    // the client rendered as a silently-stuck question).
    console.error(`Error submitting answer (match ${matchId}):`, error);
    return NextResponse.json(
      { error: 'Could not record answer, please retry' },
      { status: 500 }
    );
  }
}