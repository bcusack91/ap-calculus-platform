import { NextResponse } from 'next/server'
import { z } from 'zod'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { partPassageAttemptId } from '@/lib/part-passage'
import { PART_FRQ_COURSE, frqLines, ticksByPart } from '@/lib/part-frq'
import { loadPartFrq } from '@/lib/part-frq-server'
import { touchDailyStreak } from '@/lib/streak'
import { recordQuestions } from '@/lib/study-tracking'

const schema = z.object({
  topicSlug: z.string().min(1).max(200),
  frqId: z.string().min(1).max(80),
  /** One flag per scoring-guideline line, in order through the parts. */
  earned: z.array(z.boolean()).max(40),
  durationMs: z.number().int().min(0).max(6 * 3600 * 1000).optional(),
})

/**
 * POST /api/part-frq/submit
 * Saves the student's self-scored end-of-lesson free-response question: one
 * answer-log row per scoring-guideline line (a point earned or not), and one
 * FrqAttempt so the work shows with their other free-response practice. A
 * question is scored once: a second submission returns the stored score.
 */
export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const parsed = schema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  const { topicSlug, frqId, earned, durationMs } = parsed.data
  const userId = session.user.id

  const { choice, attempts } = await loadPartFrq(userId, topicSlug)
  if (choice.state === 'none') return NextResponse.json({ error: 'No question for this topic' }, { status: 404 })
  if (choice.state === 'locked') return NextResponse.json({ error: 'Pass the exit quiz first' }, { status: 403 })
  const frq = choice.passage

  if (choice.state === 'done' || frq.id !== frqId) {
    const stored = attempts.find((a) => a.passageId === frq.id)
    if (!stored || frq.id !== frqId) return NextResponse.json({ error: 'This question is not open' }, { status: 409 })
    return NextResponse.json({ ticks: ticksByPart(frq, stored.earned), stored: true })
  }

  const lines = frqLines(frq)
  if (earned.length !== lines.length) return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  const now = new Date()
  const attemptId = partPassageAttemptId(frq.id, now)
  const per = durationMs ? Math.round(durationMs / lines.length) : null
  await recordQuestions(
    userId,
    lines.map((l, i) => ({
      source: 'PRACTICE' as const,
      topicSlug,
      courseSlug: PART_FRQ_COURSE,
      discipline: 'physics',
      // One row per point. Not a content hash, so it stays out of the multiple-choice mistake re-quiz.
      questionKey: `pf:${frq.id}:${l.part}.${l.line}`,
      answered: 1,
      correct: earned[i] ? 1 : 0,
      durationMs: per,
      answeredAt: now,
      attemptKind: 'part-frq' as const,
      attemptId,
      itemIndex: i,
    })),
  )
  const points = earned.filter(Boolean).length
  await prisma.frqAttempt
    .create({ data: { userId, courseSlug: PART_FRQ_COURSE, mode: 'practice', pointsEarned: points, pointsPossible: lines.length, frqCount: 1, timeSpent: Math.round((durationMs ?? 0) / 1000) } })
    .catch(() => {})
  await prisma.$transaction((tx) => touchDailyStreak(tx, userId)).catch(() => {})
  return NextResponse.json({ ticks: ticksByPart(frq, earned), stored: false })
}
