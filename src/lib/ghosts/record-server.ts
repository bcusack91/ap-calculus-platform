/**
 * Recording ghost runs (plan E10). After a live, class, ghost or Rival match
 * completes, each HUMAN side's answers (correct, server-timed gap, question
 * key, difficulty label, expected seconds) are stored as a GhostRun. That is
 * both the replay source for ghosts and the AI Rival's training data.
 *
 * Never recorded: bots, demo-class students, practice-bot matches (their
 * answer keys reach the browser), CHAOS (power-ups) and team battles.
 * Under-13 runs are recorded (flagged) for the model but never replayed.
 *
 * Best-effort and idempotent (unique per match × slot): it runs after the
 * finalize transaction and never throws.
 */
import { prisma } from '@/lib/prisma'
import { isAIOpponent, isUnder13 } from '@/lib/ai-opponent'
import { questionKey } from '@/lib/question-key'
import { isClassVocabSlug } from '@/lib/class-vocab-slug'
import { buildRunAnswers, isGhostMode } from '@/lib/ghosts/run'
import { opponentInfoOf, type StoredAnswer } from '@/lib/ghosts/scripted'

/** A match question's questionKey (unit-circle click items key on their prompt + target). */
export function matchQuestionKey(q: Record<string, unknown> | undefined | null): string {
  if (!q) return ''
  const stem = typeof q.question === 'string' ? q.question : typeof q.prompt === 'string' ? q.prompt : ''
  const idx = typeof q.answerIndex === 'number' ? q.answerIndex : typeof q.correctAnswer === 'number' ? q.correctAnswer : 0
  const options = Array.isArray(q.options) ? q.options.filter((o): o is string => typeof o === 'string') : []
  if (options.length > 0) return questionKey({ question: stem, options, correctIndex: idx })
  return questionKey({ question: `${typeof q.type === 'string' ? q.type : ''}|${stem}`, options: [String(idx)], correctIndex: 0 })
}

export interface RecordGameData {
  questions?: Array<Record<string, unknown>>
  player1Answers?: StoredAnswer[]
  player2Answers?: StoredAnswer[]
  isPracticeMatch?: boolean
  isTeamBattle?: boolean
  paceCourseKey?: string
  rating?: { ladder?: string }
  [key: string]: unknown
}

export interface RunSourceUser { id: string; email: string | null; isBot: boolean; isDemo: boolean; birthYear: number | null }
export interface RunSourceMatch {
  id: string
  gameMode: string
  topicSlug: string
  startedAt: Date
  poolId: string | null
  player1MMRBefore: number
  player2MMRBefore: number
  player1: RunSourceUser | null
  player2: RunSourceUser | null
}

/**
 * PURE: the GhostRun rows for a finished match's human sides (bots, demo
 * students and empty sides skipped). Shared by live recording and the
 * history backfill (scripts/overhaul/backfill-ghost-runs.ts). `now` dates
 * the under-13 check.
 */
export function ghostRunRowsFor(match: RunSourceMatch, gd: RecordGameData, ladder: string, now: Date) {
  const questions = Array.isArray(gd.questions) ? gd.questions : []
  const opponent = opponentInfoOf(gd)
  const source = opponent ? opponent.kind : match.poolId ? 'class' : 'live'
  const startedAtMs = match.startedAt.getTime()
  const rows = []
  for (const slot of ['player1', 'player2'] as const) {
    const user = slot === 'player1' ? match.player1 : match.player2
    if (!user || isAIOpponent(user.id, user.email, user.isBot) || user.isDemo) continue
    const stored = (slot === 'player1' ? gd.player1Answers : gd.player2Answers) ?? []
    if (stored.length === 0) continue
    const built = buildRunAnswers(stored, questions, startedAtMs)
    rows.push({
      userId: user.id,
      ladder,
      topicSlug: match.topicSlug,
      gameMode: match.gameMode,
      matchId: match.id,
      slot,
      ladderRatingAtRun: slot === 'player1' ? match.player1MMRBefore : match.player2MMRBefore,
      questionKeys: built.answers.map((a) => matchQuestionKey(questions[a.q])),
      answers: built.answers as unknown as object,
      answered: built.answers.length,
      correct: built.answers.filter((a) => a.c).length,
      under13: isUnder13(user.birthYear, now),
      replayable: built.replayable,
      source,
    })
  }
  return rows
}
export type GhostRunRow = ReturnType<typeof ghostRunRowsFor>[number]

export async function recordMatchRuns(matchId: string): Promise<number> {
  try {
    const userSel = { id: true, email: true, isBot: true, isDemo: true, birthYear: true } as const
    const match = await prisma.competitiveMatch.findUnique({
      where: { id: matchId },
      select: {
        id: true,
        status: true,
        gameMode: true,
        topicSlug: true,
        startedAt: true,
        poolId: true,
        player1MMRBefore: true,
        player2MMRBefore: true,
        gameData: true,
        player1: { select: userSel },
        player2: { select: userSel },
      },
    })
    if (!match || match.status !== 'COMPLETED' || !isGhostMode(match.gameMode)) return 0
    // A class's word list is its own: nobody outside it can be offered this run.
    if (isClassVocabSlug(match.topicSlug)) return 0
    const gd = (match.gameData && typeof match.gameData === 'object' ? match.gameData : {}) as RecordGameData
    if (gd.isPracticeMatch || gd.isTeamBattle) return 0
    const questions = Array.isArray(gd.questions) ? gd.questions : []
    if (questions.length === 0) return 0

    let ladder = typeof gd.rating?.ladder === 'string' ? gd.rating.ladder : null
    if (!ladder) {
      const { resolveLadder } = await import('@/lib/rating/ladder-resolve-server')
      ladder = (await resolveLadder(match.topicSlug, gd.paceCourseKey ?? null)).id
    }
    const rows = ghostRunRowsFor(match, gd, ladder, new Date())
    if (rows.length === 0) return 0
    const res = await prisma.ghostRun.createMany({ data: rows, skipDuplicates: true })
    return res.count
  } catch (error) {
    console.error('[ghosts] recordMatchRuns failed:', error)
    return 0
  }
}
