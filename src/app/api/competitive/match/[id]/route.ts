import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { isAIOpponent } from '@/lib/ai-opponent';
import { studentPublicName, PUBLIC_NAME_SELECT } from '@/lib/display-name';
import { isMatchAbandoned, sweepStaleMatchById } from '../../_lib/sweep-stale-matches';
import { advanceScriptedMatch } from '@/lib/ghosts/advance-server';
import { unratedReasonText } from '@/lib/rating/settle-server';
import type { UnratedReason } from '@/lib/rating/core';

/** The stored W2 rating stamp → the viewer's "why unrated" line (null when rated normally). */
function ratingNoteFor(gameData: Record<string, unknown>, viewerIsPlayer1: boolean): string | null {
  const r = gameData.rating as { player1Reason?: UnratedReason | null; player2Reason?: UnratedReason | null } | undefined;
  if (!r) return null;
  return unratedReasonText(viewerIsPlayer1 ? r.player1Reason : r.player2Reason);
}

interface MatchGameData {
  player1QuestionIndex?: number;
  player2QuestionIndex?: number;
  questions?: Array<Record<string, unknown>>;
  isPracticeMatch?: boolean;
  powerUps?: unknown;
  // Per-match disguise for the AI practice bot (see ai-opponent-identity.ts).
  aiName?: string;
  aiAvatar?: unknown;
  [key: string]: unknown;
}

// Fields on a question that reveal the answer. These must never be sent to the
// client for a real (ranked) match — the opponent polls the same endpoint and
// could read the key straight out of the JSON to auto-win. We only keep them
// for AI practice matches, where the "opponent" is a client-side bot that needs
// the answer to simulate moves and where no real MMR is at stake.
function stripAnswerFields(
  questions: Array<Record<string, unknown>>
): Array<Record<string, unknown>> {
  return questions.map((q) => {
    if (!q || typeof q !== 'object') return q;
    const { answerIndex: _ai, correctAnswer: _ca, explanation: _ex, ...safe } = q;
    void _ai;
    void _ca;
    void _ex;
    return safe;
  });
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id: matchId } = await params;

    const matchInclude = {
      player1: {
        select: {
          id: true,
          ...PUBLIC_NAME_SELECT,
          email: true,
          avatarData: true,
        },
      },
      player2: {
        select: {
          id: true,
          ...PUBLIC_NAME_SELECT,
          email: true,
          avatarData: true,
        },
      },
    } as const;

    // Fetch match with player details
    let match = await prisma.competitiveMatch.findUnique({
      where: { id: matchId },
      include: matchInclude,
    });

    if (!match) {
      return NextResponse.json({ error: 'Match not found' }, { status: 404 });
    }

    // Verify user is a participant
    if (match.player1Id !== session.user.id && match.player2Id !== session.user.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    // W10: a ghost / AI Rival answers on the server clock. Apply whatever is
    // due (the page polls every 500 ms); a no-op for every other match. This
    // runs before the sweep so a finished one settles with its real result.
    if (match.status === 'IN_PROGRESS' && (await advanceScriptedMatch(match))) {
      const refreshed = await prisma.competitiveMatch.findUnique({ where: { id: matchId }, include: matchInclude });
      if (refreshed) match = refreshed;
    }

    // Abandoned-match sweep: past its clock or long quiet, with nobody
    // answering (isMatchAbandoned), so it doesn't linger and block requeueing.
    // Race-safe (locked transaction + re-check); re-read when it changed.
    if (isMatchAbandoned(match) && (await sweepStaleMatchById(matchId))) {
      const refreshed = await prisma.competitiveMatch.findUnique({ where: { id: matchId }, include: matchInclude });
      if (refreshed) match = refreshed;
    }

    // Parse game data from JSON
    const gameData = (match.gameData && typeof match.gameData === 'object'
      ? match.gameData
      : {}) as MatchGameData;

    // For real (ranked) matches that are still IN_PROGRESS, scrub the
    // answer-revealing fields from every question before they leave the server.
    // The opponent hits this same GET endpoint, so anything we ship here is
    // readable by them. We keep the answers when:
    //   - the match is COMPLETED (review screen needs them; nothing left to cheat), or
    //   - it's an AI practice match (client-side bot needs them; no MMR at stake).
    const rawQuestions = Array.isArray(gameData?.questions) ? gameData.questions : [];
    const isPracticeMatch = gameData?.isPracticeMatch === true;
    const matchOver = match.status === 'COMPLETED';
    const safeQuestions = (isPracticeMatch || matchOver)
      ? rawQuestions
      : stripAnswerFields(rawQuestions);

    // Both players get the SAME questions in the same order, so the opponent's
    // answer list (which option, and whether it was right) is the key to every
    // question the viewer has not reached yet. While the match is live the
    // viewer gets only HOW MANY answers the opponent has given (and the score,
    // as always); the full list follows once the match is over. Practice bots
    // run in the browser, so their match keeps everything.
    // `gameData.questions` would re-expose the answers too: send the scrubbed copy.
    // Also drop the bot's stored avatar/name from the client copy: it's already
    // surfaced at the top level (player2Avatar/Name), and the SVG is several KB
    // that would otherwise ship on every 500ms poll for no reason.
    // W10: `scripted` is the ghost / Rival's whole match: server-only.
    const { aiAvatar: _aiAvatar, aiName: _aiName, scripted: _scripted, ...gameDataForClient } = gameData;
    void _aiAvatar; void _aiName; void _scripted;
    const viewerIsP1 = session.user.id === match.player1Id;
    const answerCount = (v: unknown) => (Array.isArray(v) ? v.length : 0);
    const player1AnswerCount = answerCount(gameData.player1Answers);
    const player2AnswerCount = answerCount(gameData.player2Answers);
    const safeGameData: typeof gameDataForClient = { ...gameDataForClient, questions: safeQuestions };
    if (!matchOver && !isPracticeMatch) {
      delete safeGameData[viewerIsP1 ? 'player2Answers' : 'player1Answers'];
    }

    // CHAOS: a player's 50/50 result (two eliminated WRONG indices) is answer
    // intel for a question the OTHER player may later see (both cycle the same
    // pool) — scrub it from the copy of powerUps sent to their opponent.
    // (Everything else in powerUps — inventories, effects, shields — is fair
    // for both sides to see.)
    if (!matchOver && safeGameData.powerUps && typeof safeGameData.powerUps === 'object') {
      const pu = safeGameData.powerUps as {
        player1?: { fiftyFifty?: unknown };
        player2?: { fiftyFifty?: unknown };
      };
      const viewerIsPlayer1 = viewerIsP1;
      safeGameData.powerUps = {
        ...pu,
        player1: pu.player1 && !viewerIsPlayer1 ? { ...pu.player1, fiftyFifty: undefined } : pu.player1,
        player2: pu.player2 && viewerIsPlayer1 ? { ...pu.player2, fiftyFifty: undefined } : pu.player2,
      } as typeof safeGameData.powerUps;
    }

    // The AI practice bot is a single shared user, so its stored name/avatar
    // are identical every match. Swap in this match's random disguise (from
    // gameData) for whichever slot is the bot, so it reads as a new opponent.
    const p1IsAI = isAIOpponent(match.player1Id, match.player1.email);
    const p2IsAI = isAIOpponent(match.player2Id, match.player2.email);
    const aiName = typeof gameData.aiName === 'string' ? gameData.aiName : null;
    const aiAvatar = gameData.aiAvatar ?? null;

    // Format response
    const response = {
      match: {
        id: match.id,
        player1Id: match.player1Id,
        player2Id: match.player2Id,
        // Stranger matchups: never expose a real last name to an opponent.
        // Alias or first name only (studentPublicName); emails never leak.
        player1Name: p1IsAI && aiName ? aiName : studentPublicName(match.player1, 'Player 1'),
        player2Name: p2IsAI && aiName ? aiName : studentPublicName(match.player2, 'Player 2'),
        // Booleans instead of raw emails (#6): the client only needs to know
        // whether each side is an AI bot (to drive the local bot simulation).
        // Leaking a stranger's email to their ranked opponent is not acceptable.
        player1IsAI: p1IsAI,
        player2IsAI: p2IsAI,
        player1Avatar: p1IsAI && aiAvatar ? aiAvatar : match.player1.avatarData,
        player2Avatar: p2IsAI && aiAvatar ? aiAvatar : match.player2.avatarData,
        player1AnswerCount,
        player2AnswerCount,
        player1QuestionIndex: gameData?.player1QuestionIndex ?? 0,
        player2QuestionIndex: gameData?.player2QuestionIndex ?? 0,
        questions: safeQuestions,
        player1Score: match.player1Score,
        player2Score: match.player2Score,
        gameData: safeGameData, // Include gameData (answers scrubbed for ranked) for AI difficulty + pacing
        gameMode: match.gameMode,
        // Lets the client fall back to the static course resolver (bot-pacing.ts)
        // for matches created before paceCourseKey was stored in gameData.
        topicSlug: match.topicSlug,
        status: match.status,
        winnerId: match.winnerId,
        startedAt: match.startedAt?.toISOString(),
        completedAt: match.completedAt?.toISOString(),
        player1MMRBefore: match.player1MMRBefore,
        player2MMRBefore: match.player2MMRBefore,
        player1MMRAfter: match.player1MMRAfter,
        player2MMRAfter: match.player2MMRAfter,
      },
      currentUserId: session.user.id,
      // Why this match did / will not move the viewer's rating (W2 stamp), for the result screen.
      ratingNote: matchOver ? ratingNoteFor(gameData, session.user.id === match.player1Id) : null,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error fetching match state:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
