/**
 * Creating empty-queue matches (plan E10): a ghost first, then the AI Rival.
 *
 *  1. Ghost: a real recorded run on the same ladder and mode, whose rating
 *     puts the student's expected win near 55% (about 35 below them),
 *     widening the window when nothing fits. Never the student's own runs,
 *     runs they already faced, runs from a match they were in or on questions
 *     they have just answered, under-13 runners, bots or demo students.
 *     Replayed on the SAME questions
 *     with its real timing, labelled "Maya's run · Tuesday" (public name:
 *     alias or first name only), and rated against the run's rating then.
 *  2. AI Rival: the student's persistent, openly-AI character for the ladder,
 *     playing from the learned model at (student − 35 + their offset).
 *     Unrated.
 *
 * Both are "scripted": the whole opponent is decided here and replayed by
 * the server (advance-server.ts); the answer keys never reach the browser.
 */
import type { Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { AI_BOT_EMAIL_DOMAIN } from '@/lib/ai-opponent'
import { generateMatchQuestions, matchQuestionCount, type MatchTier } from '@/lib/competitive-utils'
import { paceMatchQuestions } from '@/lib/bot-pacing-server'
import { passageMetaFor } from '@/lib/mcat-passage-match-server'
import { isMcatPassageSlug, MCAT_PASSAGE_SLUG_PREFIX } from '@/lib/mcat-passage-slug'
import { questionExpectedSeconds } from '@/lib/bot-pacing'
import { studentPublicName, PUBLIC_NAME_SELECT } from '@/lib/display-name'
import type { LadderDef } from '@/lib/ladders'
import { currentLadderRating, practicePlayFor } from '@/lib/rating/settle-server'
import { ratingPreview } from '@/lib/rating/queue-guards'
import { scriptedBotUserId } from '@/lib/ghosts/accounts-server'
import { matchQuestionKey } from '@/lib/ghosts/record-server'
import {
  GHOST_RATING_GAP,
  GHOST_WINDOWS,
  ghostLabel,
  ghostScript,
  isGhostMode,
  MAX_SEEN_SHARE,
  MIN_GHOST_ANSWERS,
  pickGhost,
  seenShare,
  SEEN_QUESTIONS_DAYS,
  type GhostCandidate,
  type RunAnswer,
} from '@/lib/ghosts/run'
import type { OpponentInfo } from '@/lib/ghosts/scripted'
import { itemDifficulty, rivalTargetRating, simulateRivalScript, tierOf, type ScriptItem } from '@/lib/rival/model'
import { rivalLabel, weekRecord } from '@/lib/rival/identity'
import { getOrCreateRivalState, loadItemDifficulties, loadRivalParams, rivalAvatar } from '@/lib/rival/server'

export type ScriptedMode = 'SPEED_RACE' | 'ACCURACY_CHALLENGE'

export interface ScriptedMatchInput {
  userId: string
  topicSlug: string
  gameMode: ScriptedMode
  ladder: LadderDef
  /** The student's ladder rating (the queue entry has it); looked up when omitted. */
  studentRating?: number
  completedTopicSlugs: string[]
  tier?: MatchTier
  via: 'queue-fallback' | 'direct'
}

export interface CreatedScriptedMatch {
  matchId: string
  kind: 'ghost' | 'rival'
  label: string
  rating: Record<string, unknown>
}

export const RIVAL_RATING_NOTE = 'AI Rival matches never change ratings or leaderboards. Wins still count for streaks, XP and quests.'

interface SourceGameData {
  questions?: unknown[]
  paceCourseKey?: string
  timeLimitSeconds?: number
  tier?: string
}

/** A ghost match, or null when no suitable run exists. */
export async function createGhostMatch(input: ScriptedMatchInput): Promise<CreatedScriptedMatch | null> {
  if (!isGhostMode(input.gameMode)) return null
  const { userId, ladder } = input
  const now = new Date()
  const studentRating = input.studentRating ?? (await currentLadderRating(prisma, userId, ladder))
  const target = studentRating - GHOST_RATING_GAP
  const widest = GHOST_WINDOWS[GHOST_WINDOWS.length - 1]
  const youngestAllowed = now.getUTCFullYear() - 13

  const rows = await prisma.ghostRun.findMany({
    where: {
      ladder: ladder.id,
      gameMode: input.gameMode,
      // Passage mode: the opponent must have played a passage in this section
      // (the new match copies their passage). Discrete play never draws one.
      ...(isMcatPassageSlug(input.topicSlug) ? { topicSlug: input.topicSlug } : { NOT: { topicSlug: { startsWith: MCAT_PASSAGE_SLUG_PREFIX } } }),
      replayable: true,
      under13: false,
      userId: { not: userId },
      answered: { gte: MIN_GHOST_ANSWERS },
      ladderRatingAtRun: { gte: target - widest, lte: target + widest },
      facedBy: { none: { userId } },
      user: {
        isBot: false,
        isDemo: false,
        NOT: { email: { endsWith: AI_BOT_EMAIL_DOMAIN } },
        OR: [{ birthYear: null }, { birthYear: { lte: youngestAllowed } }],
      },
    },
    orderBy: { createdAt: 'desc' },
    take: 300,
    select: {
      id: true,
      userId: true,
      ladder: true,
      gameMode: true,
      topicSlug: true,
      ladderRatingAtRun: true,
      under13: true,
      replayable: true,
      createdAt: true,
      matchId: true,
      questionKeys: true,
      answers: true,
    },
  })
  if (rows.length === 0) return null

  // The student must not have seen the answers: not a match they played in
  // (the result screen shows every key), nor the same questions again through
  // another student's run of them.
  const [playedIn, myRuns] = await Promise.all([
    prisma.competitiveMatch.findMany({
      where: { id: { in: [...new Set(rows.map((r) => r.matchId))] }, OR: [{ player1Id: userId }, { player2Id: userId }] },
      select: { id: true },
    }),
    prisma.ghostRun.findMany({
      where: { userId, createdAt: { gte: new Date(now.getTime() - SEEN_QUESTIONS_DAYS * 86_400_000) } },
      orderBy: { createdAt: 'desc' },
      take: 100,
      select: { questionKeys: true },
    }),
  ])
  const played = new Set(playedIn.map((m) => m.id))
  const seen = new Set(myRuns.flatMap((r) => r.questionKeys))

  const allowed = new Set([input.topicSlug, ...input.completedTopicSlugs])
  let pool: GhostCandidate[] = rows.filter((r) => !played.has(r.matchId) && seenShare(r.questionKeys, seen) < MAX_SEEN_SHARE)
  for (let attempt = 0; attempt < 4 && pool.length > 0; attempt++) {
    const pick = pickGhost(pool, {
      studentId: userId,
      studentRating,
      ladder: ladder.id,
      gameMode: input.gameMode,
      faced: new Set(),
      topicSlug: input.topicSlug,
      allowedTopics: allowed,
    })
    if (!pick) return null
    pool = pool.filter((c) => c.id !== pick.id)
    const run = rows.find((r) => r.id === pick.id)!
    const source = await prisma.competitiveMatch.findUnique({ where: { id: run.matchId }, select: { gameData: true } })
    const src = (source?.gameData && typeof source.gameData === 'object' ? source.gameData : {}) as SourceGameData
    const questions = Array.isArray(src.questions) ? src.questions : []
    const script = ghostScript((Array.isArray(run.answers) ? run.answers : []) as unknown as RunAnswer[], input.gameMode)
    if (questions.length === 0 || script.length === 0) continue

    const runner = await prisma.user.findUnique({ where: { id: run.userId }, select: { ...PUBLIC_NAME_SELECT, avatarData: true, hideFromRankings: true } })
    if (!runner) continue
    // Opted out of rankings: the run may still be played, but not under their name or avatar.
    const label = ghostLabel(runner.hideFromRankings ? 'Student' : studentPublicName(runner), run.createdAt)
    const practicePlay = await practicePlayFor(prisma, [userId], ladder)
    const ghostBotId = await scriptedBotUserId(prisma, 'ghost')
    const opponent: OpponentInfo = {
      kind: 'ghost',
      label,
      rated: !practicePlay,
      ladder: ladder.id,
      ladderLabel: ladder.label,
      ghostRating: run.ladderRatingAtRun,
      ghostRunId: run.id,
      recordedAt: run.createdAt.toISOString(),
      via: input.via,
    }
    const preview = { ...ratingPreview(ladder, practicePlay), opponent: 'ghost' }
    try {
      const matchId = await prisma.$transaction(async (tx) => {
        const m = await tx.competitiveMatch.create({
          data: {
            player1Id: userId,
            player2Id: ghostBotId,
            gameMode: input.gameMode,
            topicSlug: run.topicSlug,
            player1MMRBefore: studentRating,
            player2MMRBefore: run.ladderRatingAtRun,
            player1MMRAfter: studentRating,
            player2MMRAfter: run.ladderRatingAtRun,
            player1Score: 0,
            player2Score: 0,
            status: 'IN_PROGRESS',
            startedAt: new Date(),
            gameData: {
              questions,
              player1QuestionIndex: 0,
              player2QuestionIndex: 0,
              ...(src.tier ? { tier: src.tier } : {}),
              ...(src.paceCourseKey ? { paceCourseKey: src.paceCourseKey } : {}),
              ...(input.gameMode === 'ACCURACY_CHALLENGE' && typeof src.timeLimitSeconds === 'number' ? { timeLimitSeconds: src.timeLimitSeconds } : {}),
              aiName: label,
              aiAvatar: runner.hideFromRankings ? null : (runner.avatarData ?? null),
              opponent,
              scripted: { kind: 'ghost', slot: 'player2', answers: script, runnerId: run.userId },
              ratingPreview: preview,
            } as unknown as Prisma.InputJsonValue,
          },
          select: { id: true },
        })
        await tx.ghostFaced.create({ data: { userId, ghostRunId: run.id, matchId: m.id } })
        return m.id
      })
      return { matchId, kind: 'ghost', label, rating: preview }
    } catch (error) {
      // A parallel request faced the same run first: try another.
      console.error('[ghosts] createGhostMatch failed, trying another run:', error)
    }
  }
  return null
}

/** An AI Rival match (always possible). */
export async function createRivalMatch(input: ScriptedMatchInput): Promise<CreatedScriptedMatch> {
  const { userId, ladder } = input
  const now = new Date()
  const studentRating = input.studentRating ?? (await currentLadderRating(prisma, userId, ladder))
  const [state, params] = await Promise.all([getOrCreateRivalState(prisma, userId, ladder.id), loadRivalParams(prisma, ladder.id)])

  const drawn = await generateMatchQuestions(matchQuestionCount(input.gameMode), input.topicSlug, input.completedTopicSlugs, input.tier, await passageMetaFor([userId], input.topicSlug))
  const { questions, pacing } = await paceMatchQuestions(drawn, input.topicSlug, input.gameMode)
  const keys = questions.map((q) => matchQuestionKey(q as Record<string, unknown>))
  const learned = await loadItemDifficulties(prisma, keys)
  const items: ScriptItem[] = questions.map((q, i) => {
    const tier = tierOf(q.difficulty)
    return {
      tier,
      difficulty: itemDifficulty(params, tier, learned.get(keys[i])),
      expectedSeconds: questionExpectedSeconds(q, pacing.paceCourseKey),
    }
  })
  const rating = rivalTargetRating(studentRating, state)
  const script = simulateRivalScript({ params, rating, items, gameMode: input.gameMode, rng: Math.random })
  const [avatar, rivalBotId] = await Promise.all([rivalAvatar(state.avatarSeed), scriptedBotUserId(prisma, 'rival')])
  const label = rivalLabel(state.name)
  const week = weekRecord(state, now)
  const opponent: OpponentInfo = {
    kind: 'rival',
    label,
    rated: false,
    ladder: ladder.id,
    ladderLabel: ladder.label,
    personality: state.personality,
    record: { weekWins: week.wins, weekLosses: week.losses, wins: state.wins, losses: state.losses },
    via: input.via,
  }
  const preview = { ...ratingPreview(ladder, false), opponent: 'rival', rated: false, note: RIVAL_RATING_NOTE }
  const m = await prisma.competitiveMatch.create({
    data: {
      player1Id: userId,
      player2Id: rivalBotId,
      gameMode: input.gameMode,
      topicSlug: input.topicSlug,
      player1MMRBefore: studentRating,
      player2MMRBefore: rating,
      player1MMRAfter: studentRating,
      player2MMRAfter: rating,
      player1Score: 0,
      player2Score: 0,
      status: 'IN_PROGRESS',
      startedAt: new Date(),
      gameData: {
        questions,
        player1QuestionIndex: 0,
        player2QuestionIndex: 0,
        ...(input.tier ? { tier: input.tier } : {}),
        ...pacing,
        aiName: label,
        aiAvatar: avatar,
        opponent,
        scripted: { kind: 'rival', slot: 'player2', answers: script, modelVersion: params.version, targetRating: rating },
        ratingPreview: preview,
      } as unknown as Prisma.InputJsonValue,
    },
    select: { id: true },
  })
  return { matchId: m.id, kind: 'rival', label, rating: preview }
}

/** Ghost first, then the Rival. */
export async function createScriptedMatch(input: ScriptedMatchInput): Promise<CreatedScriptedMatch> {
  return (await createGhostMatch(input)) ?? createRivalMatch(input)
}

/**
 * The queue's empty-queue fallback: claim (delete) the student's own public
 * queue row first so a live joiner can't pair them at the same moment, then
 * start a ghost or Rival match. Null = someone already claimed them (the
 * next poll finds that live match) or creation failed (the row is restored).
 */
export async function startQueueFallback(input: {
  userId: string
  entry: { id: string; topicSlug: string; gameMode: string; tier: string | null; mmr: number }
  completedTopicSlugs: string[]
  ladder: LadderDef
}): Promise<CreatedScriptedMatch | null> {
  // (A failed start re-queues them with a fresh 20 s wait rather than retrying every poll.)
  const { entry } = input
  if (!isGhostMode(entry.gameMode)) return null
  const claimed = await prisma.matchmakingQueue.deleteMany({ where: { id: entry.id, poolId: null } })
  if (claimed.count === 0) return null
  const tier = entry.tier === 'easy' || entry.tier === 'medium' || entry.tier === 'hard' ? entry.tier : undefined
  try {
    return await createScriptedMatch({
      userId: input.userId,
      topicSlug: entry.topicSlug,
      gameMode: entry.gameMode as ScriptedMode,
      ladder: input.ladder,
      studentRating: entry.mmr,
      completedTopicSlugs: input.completedTopicSlugs,
      tier,
      via: 'queue-fallback',
    })
  } catch (error) {
    console.error('[ghosts] queue fallback failed:', error)
    await prisma.matchmakingQueue
      .create({ data: { userId: input.userId, topicSlug: entry.topicSlug, mmr: entry.mmr, gameMode: entry.gameMode, tier: entry.tier } })
      .catch(() => undefined)
    return null
  }
}
