import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { generateMatchQuestions, matchQuestionCount, SPEED_RACE_POOL_SIZE, type MatchTier } from '@/lib/competitive-utils'
import { paceMatchQuestions } from '@/lib/bot-pacing-server'
import { passageGameMode } from '@/lib/mcat-passage-slug'
import { passageMetaFor } from '@/lib/mcat-passage-match-server'
import type { CompetitiveMode, Prisma } from '@prisma/client'
import { activeMatchFor, classroomRole, drawPoolQuestions } from '@/lib/class-pool-server'
import { isClassVocabSlug } from '@/lib/class-vocab-slug'
import { PRACTICE_BOT_ACCOUNTS } from '@/lib/ai-opponent'
import { requirePlayableNameByEmail } from '@/lib/name-gate-server'

const PRACTICE_MODES: CompetitiveMode[] = ['SPEED_RACE', 'ACCURACY_CHALLENGE', 'SURVIVAL', 'MIXED', 'TEAM_BATTLE', 'CHAOS']

/**
 * Create a practice match against an AI opponent
 * POST /api/competitive/practice-ai
 * 
 * This is for testing and practice - creates an instant match with a simulated AI opponent
 */
export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    // W3: a flagged/inappropriate public name must be changed before playing.
    const nameGate = await requirePlayableNameByEmail(session.user.email)
    if (nameGate) return nameGate

    const body = (await req.json().catch(() => null)) ?? {}
    let topicSlug: string | undefined = typeof body.topicSlug === 'string' && body.topicSlug.length <= 200 ? body.topicSlug : undefined
    let gameMode = passageGameMode(topicSlug, (body.gameMode || 'SPEED_RACE') as CompetitiveMode) as CompetitiveMode
    if (!PRACTICE_MODES.includes(gameMode)) return NextResponse.json({ error: 'Unknown game mode' }, { status: 400 })
    // A class's word list is playable only through that class's own pool (below).
    if (isClassVocabSlug(topicSlug)) return NextResponse.json({ error: 'Open this from your class match.' }, { status: 400 })
    const aiDifficulty: 'easy' | 'medium' | 'hard' = ['easy', 'medium', 'hard'].includes(body.aiDifficulty) ? body.aiDifficulty : 'medium'
    // Optional question-difficulty tier (distinct from aiDifficulty = bot strength)
    const tier: MatchTier | undefined = ['easy', 'medium', 'hard'].includes(body.tier) ? body.tier : undefined

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: {
        competitiveProfile: true,
        topicProgress: {
          where: {
            status: { in: ['COMPLETED', 'MASTERED'] },
            masteryLevel: { gte: 0.8 }
          },
          include: { topic: { select: { slug: true } } }
        }
      }
    })

    if (!user?.competitiveProfile) {
      return NextResponse.json({ error: 'Competitive mode not unlocked' }, { status: 403 })
    }

    // Class match pool "odd one out": the bot plays the pool's topic and mode,
    // the player leaves the pool's waiting list, and the match is tagged with
    // the pool so the class roster shows it and "Play again" requeues there.
    // It stays an ordinary practice match (no MMR), like every bot game.
    let poolId: string | undefined
    if (typeof body.poolId === 'string' && body.poolId) {
      const pool = await prisma.classMatchPool.findUnique({ where: { id: body.poolId } })
      if (!pool || pool.status !== 'OPEN') {
        return NextResponse.json({ error: 'This class match has ended.' }, { status: 410 })
      }
      const role = await classroomRole(pool.classroomId, user.id, session.user.role)
      if (!role) return NextResponse.json({ error: 'You are not in this class.' }, { status: 403 })
      await prisma.matchmakingQueue.deleteMany({ where: { userId: user.id, poolId: pool.id } })
      // Classmates may have been paired with this player a moment before the
      // click. That match is real and rated, so it wins over the bot game.
      const paired = await activeMatchFor(user.id)
      if (paired?.poolId === pool.id) {
        return NextResponse.json({ status: 'matched', matchId: paired.id, isTeamMatch: paired.isTeam })
      }
      poolId = pool.id
      topicSlug = pool.matchTopicSlug
      gameMode = pool.gameMode
    } else {
      // Starting a bot game takes the player out of the public queue, so nobody
      // is matched with someone who is already playing.
      await prisma.matchmakingQueue.deleteMany({ where: { userId: user.id, poolId: null } })
    }

    // Get or create a practice-bot account. Bots are flagged at the data level
    // (isBot + hideFromRankings) so no ranking, league or stat ever counts
    // them, and their stored names are labelled ("Practice bot · Sam") so the
    // 2v2 screens never show a bot as a student. Older rows self-heal here.
    async function getOrCreateAIBot(account: { email: string; name: string }) {
      const existing = await prisma.user.findUnique({
        where: { email: account.email },
        include: { competitiveProfile: true },
      })
      if (existing) {
        if (!existing.isBot || !existing.hideFromRankings || existing.name !== account.name) {
          await prisma.user.update({
            where: { id: existing.id },
            data: { isBot: true, hideFromRankings: true, name: account.name },
          })
        }
        return existing
      }
      return prisma.user.create({
        data: {
          email: account.email,
          name: account.name,
          role: 'FREE',
          isBot: true,
          hideFromRankings: true,
          competitiveProfile: {
            create: {
              competitiveModeUnlocked: true,
              overallMMR: 1000,
            },
          },
        },
        include: { competitiveProfile: true },
      })
    }

    // Calculate AI MMR based on difficulty
    const playerMMR = user.competitiveProfile.overallMMR || 1000
    let aiMMR = playerMMR
    switch (aiDifficulty) {
      case 'easy':
        aiMMR = Math.max(800, playerMMR - 200)
        break
      case 'medium':
        aiMMR = playerMMR
        break
      case 'hard':
        aiMMR = playerMMR + 200
        break
    }

    // Generate questions for the match based on selected topic
    const completedTopicSlugs = user.topicProgress.map(tp => tp.topic.slug)

    // ---- TEAM BATTLE: create 3 AI bots + team match ----
    if (gameMode === 'TEAM_BATTLE') {
      const [aiTeammate, aiOpp1, aiOpp2] = await Promise.all([
        getOrCreateAIBot(PRACTICE_BOT_ACCOUNTS.teammate),
        getOrCreateAIBot(PRACTICE_BOT_ACCOUNTS.opponent),
        getOrCreateAIBot(PRACTICE_BOT_ACCOUNTS.opponent2),
      ])

      // AI team battle uses the same team-match route (modulo cycling, first-to-15),
      // so it gets the same deep buffer as live team battles.
      const drawn = isClassVocabSlug(topicSlug)
        ? await drawPoolQuestions(SPEED_RACE_POOL_SIZE, topicSlug as string)
        : await generateMatchQuestions(SPEED_RACE_POOL_SIZE, topicSlug, completedTopicSlugs, tier)
      const { questions, pacing } = await paceMatchQuestions(drawn, topicSlug || 'the-unit-circle', 'TEAM_BATTLE')

      const team1Players = [user.id, aiTeammate.id]
      const team2Players = [aiOpp1.id, aiOpp2.id]

      const competitiveMatch = await prisma.competitiveMatch.create({
        data: {
          player1Id: user.id,
          player2Id: aiOpp1.id,
          gameMode: 'TEAM_BATTLE',
          topicSlug: topicSlug || 'the-unit-circle',
          player1MMRBefore: playerMMR,
          player2MMRBefore: aiMMR,
          player1MMRAfter: playerMMR,
          player2MMRAfter: aiMMR,
          player1Score: 0,
          player2Score: 0,
          status: 'IN_PROGRESS',
          startedAt: new Date(),
          ...(poolId ? { poolId } : {}),
          gameData: {
            isTeamBattle: true,
            questions,
            team1: {
              players: team1Players,
              score: 0,
              questionIndices: { [user.id]: 0, [aiTeammate.id]: 0 },
              answers: { [user.id]: [], [aiTeammate.id]: [] },
            },
            team2: {
              players: team2Players,
              score: 0,
              questionIndices: { [aiOpp1.id]: 0, [aiOpp2.id]: 0 },
              answers: { [aiOpp1.id]: [], [aiOpp2.id]: [] },
            },
            playerMMRs: {
              [user.id]: playerMMR,
              [aiTeammate.id]: aiMMR,
              [aiOpp1.id]: aiMMR,
              [aiOpp2.id]: aiMMR,
            },
            player1QuestionIndex: 0,
            player2QuestionIndex: 0,
            aiDifficulty,
            isPracticeMatch: true,
            ...(tier ? { tier } : {}),
            ...pacing,
          } as unknown as Prisma.InputJsonValue,
        }
      })

      return NextResponse.json({
        status: 'matched',
        matchId: competitiveMatch.id,
        isTeamMatch: true,
      })
    }

    // ---- Standard 1v1 match ----
    const aiOpponent = await getOrCreateAIBot(PRACTICE_BOT_ACCOUNTS.opponent)
    const questionCount = matchQuestionCount(gameMode)
    const drawn = isClassVocabSlug(topicSlug)
      ? await drawPoolQuestions(questionCount, topicSlug as string)
      : await generateMatchQuestions(questionCount, topicSlug, completedTopicSlugs, tier, await passageMetaFor([user.id], topicSlug))
    // The bot paces itself off these numbers (bot-pacing.ts): the course's
    // exam pacing × item difficulty × item length, stored once here.
    const { questions, pacing } = await paceMatchQuestions(drawn, topicSlug || 'the-unit-circle', gameMode || 'SPEED_RACE')

    // Give the bot a fresh labelled name ("Practice bot · Alex") + avatar for
    // THIS match. Stored in gameData (not on the shared bot user) and swapped
    // in by the match GET for the bot's slot.
    const { makeRandomAIIdentity } = await import('@/lib/ai-opponent-identity')
    const aiIdentity = await makeRandomAIIdentity()

    const competitiveMatch = await prisma.competitiveMatch.create({
      data: {
        player1Id: user.id,
        player2Id: aiOpponent.id,
        gameMode: gameMode || 'SPEED_RACE',
        topicSlug: topicSlug || 'the-unit-circle',
        player1MMRBefore: playerMMR,
        player2MMRBefore: aiMMR,
        player1MMRAfter: playerMMR,
        player2MMRAfter: aiMMR,
        player1Score: 0,
        player2Score: 0,
        status: 'IN_PROGRESS',
        startedAt: new Date(),
        ...(poolId ? { poolId } : {}),
        gameData: {
          questions,
          player1QuestionIndex: 0,
          player2QuestionIndex: 0,
          aiDifficulty,
          isPracticeMatch: true,
          aiName: aiIdentity.name,
          aiAvatar: aiIdentity.avatar,
          ...(tier ? { tier } : {}),
          ...pacing,
        } as unknown as Prisma.InputJsonValue,
      }
    })

    return NextResponse.json({
      status: 'matched',
      matchId: competitiveMatch.id,
      isTeamMatch: false,
      opponent: {
        id: aiOpponent.id,
        name: aiIdentity.name,
        isAI: true,
        difficulty: aiDifficulty
      }
    })

  } catch (error) {
    console.error('Error creating AI practice match:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
