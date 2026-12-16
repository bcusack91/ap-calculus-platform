import { NextResponse } from 'next/server'
import type { Prisma } from '@prisma/client'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { requirePlayableName } from '@/lib/name-gate-server'
import { challengerStart, recipientStart, secondsLeft, withRecipientStart } from '@/lib/guest-challenge/turn-clock'

/**
 * POST /api/competitive/async-challenge/[id]/start   (signed in)
 * Starts (or resumes) the caller's turn and returns the question set. The
 * questions are sent only here, so nobody sees them before their clock runs,
 * and the clock is the server's: a refresh does not reset it.
 */
export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  const userId = session?.user?.id
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const nameGate = await requirePlayableName(userId)
  if (nameGate) return nameGate
  const { id } = await params

  try {
    const result = await prisma.$transaction(async (tx) => {
      // Two people can open the same link at once: both start times must be kept.
      await tx.$queryRaw`SELECT id FROM "AsyncChallenge" WHERE id = ${id} FOR UPDATE`
      const c = await tx.asyncChallenge.findUnique({
        where: { id },
        select: {
          status: true, expiresAt: true, challengerId: true, recipientId: true,
          questions: true, timeLimit: true, challengerAnswers: true, recipientAnswers: true,
        },
      })
      if (!c) return { error: 'Challenge not found', status: 404 }
      if (c.status === 'EXPIRED' || (c.status !== 'COMPLETED' && new Date() > c.expiresAt)) {
        return { error: 'This challenge has expired.', status: 410 }
      }
      const isChallenger = c.challengerId === userId
      const open = isChallenger
        ? c.status === 'CHALLENGER_PLAYING'
        : c.status === 'WAITING_FOR_OPPONENT' || c.status === 'RECIPIENT_PLAYING'
      if (!open) return { error: 'This challenge is not waiting for you.', status: 409 }
      if (!isChallenger && c.recipientId && c.recipientId !== userId) {
        return { error: 'This challenge is reserved for another player', status: 403 }
      }

      const now = Date.now()
      let startedAt = isChallenger ? challengerStart(c.challengerAnswers) : recipientStart(c.recipientAnswers, userId)
      if (startedAt === null) {
        startedAt = now
        await tx.asyncChallenge.update({
          where: { id },
          data: isChallenger
            ? { challengerAnswers: { startedAt: now } as Prisma.InputJsonValue }
            : { recipientAnswers: withRecipientStart(c.recipientAnswers, userId, now) as Prisma.InputJsonValue },
        })
      }
      return { data: { questions: c.questions, timeLimit: c.timeLimit, remaining: secondsLeft(startedAt, now, c.timeLimit) } }
    })
    if ('error' in result) return NextResponse.json({ error: result.error }, { status: result.status })
    return NextResponse.json(result.data, { headers: { 'Cache-Control': 'private, no-store' } })
  } catch (error) {
    console.error('Error starting async challenge turn:', error)
    return NextResponse.json({ error: 'Could not start the challenge. Please try again.' }, { status: 500 })
  }
}
