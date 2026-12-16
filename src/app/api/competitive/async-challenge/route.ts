import { NextResponse, NextRequest } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { generateMatchQuestions, type MatchTier } from '@/lib/competitive-utils'
import { paceAsyncChallenge } from '@/lib/bot-pacing-server'
import { clampAsyncLimit } from '@/lib/bot-pacing'
import { requirePlayableName } from '@/lib/name-gate-server'
import { toPublicUser, PUBLIC_USER_SELECT } from '@/lib/display-name'

/**
 * POST — Create a new async challenge (challenger starts playing immediately)
 * GET  — List the user's async challenges (sent & received)
 */

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    // W3: a flagged/inappropriate public name must be changed before playing.
    const nameGate = await requirePlayableName(session.user.id)
    if (nameGate) return nameGate

    const body = await request.json()
    const { topicSlug, questionCount = 10, timeLimit, recipientId } = body

    if (!topicSlug || typeof topicSlug !== 'string') {
      return NextResponse.json({ error: 'topicSlug is required' }, { status: 400 })
    }

    // Optional question-difficulty tier. Both players replay the SAME stored
    // question set, so baking the tier into generation is all the persistence
    // this flow needs.
    const tier: MatchTier | undefined = ['easy', 'medium', 'hard'].includes(body.tier) ? body.tier : undefined

    // Optional pre-targeted recipient (used by Rematch). Must be a different user.
    let targetRecipientId: string | null = null
    if (recipientId && typeof recipientId === 'string' && recipientId !== session.user.id) {
      const exists = await prisma.user.findUnique({ where: { id: recipientId }, select: { id: true } })
      if (exists) targetRecipientId = exists.id
    }

    const safeQuestionCount = Math.min(Math.max(Number(questionCount) || 10, 5), 20)

    // Generate questions (same function used for live matches), then stamp
    // each with its expected solve time. The clock defaults to the sum of
    // those times (bot-pacing.ts) — a 10-question calculus challenge gets far
    // longer than a 10-question Algebra 1 one — unless the caller sent one.
    const drawn = await generateMatchQuestions(safeQuestionCount, topicSlug, [], tier)
    const { questions, defaultTimeLimit } = await paceAsyncChallenge(drawn, topicSlug)
    const requestedLimit = Number(timeLimit)
    const safeTimeLimit = Number.isFinite(requestedLimit) && requestedLimit > 0 ? clampAsyncLimit(requestedLimit) : defaultTimeLimit

    // Challenge expires in 7 days
    const expiresAt = new Date()
    expiresAt.setDate(expiresAt.getDate() + 7)

    const challenge = await prisma.asyncChallenge.create({
      data: {
        challengerId: session.user.id,
        recipientId: targetRecipientId,
        topicSlug,
        questionCount: safeQuestionCount,
        timeLimit: safeTimeLimit,
        questions: JSON.parse(JSON.stringify(questions)),
        expiresAt,
        status: 'CHALLENGER_PLAYING',
      },
    })

    // Not the questions: ./[id]/start sends them when the challenger's clock starts.
    return NextResponse.json({ challengeId: challenge.id, timeLimit: safeTimeLimit })
  } catch (error) {
    console.error('Error creating async challenge:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const [sent, received] = await Promise.all([
      prisma.asyncChallenge.findMany({
        where: { challengerId: session.user.id },
        include: {
          recipient: { select: PUBLIC_USER_SELECT },
        },
        orderBy: { createdAt: 'desc' },
        take: 20,
      }),
      prisma.asyncChallenge.findMany({
        where: { recipientId: session.user.id },
        include: {
          challenger: { select: PUBLIC_USER_SELECT },
        },
        orderBy: { createdAt: 'desc' },
        take: 20,
      }),
    ])

    // Don't leak questions/answers in the list view
    const sanitize = (c: Record<string, unknown>) => ({
      ...c,
      questions: undefined,
      challengerAnswers: undefined,
      recipientAnswers: undefined,
    })

    // Peer names: alias or first name only, no profile photos (W3).
    return NextResponse.json({
      sent: sent.map(c => sanitize({ ...c, recipient: toPublicUser(c.recipient) } as unknown as Record<string, unknown>)),
      received: received.map(c => sanitize({ ...c, challenger: toPublicUser(c.challenger) } as unknown as Record<string, unknown>)),
    })
  } catch (error) {
    console.error('Error fetching async challenges:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
