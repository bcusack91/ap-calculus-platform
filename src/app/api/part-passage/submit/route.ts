import { NextResponse } from 'next/server'
import { z } from 'zod'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { gradePartPassage, partPassageAttemptId } from '@/lib/part-passage'
import { loadPartPassage } from '@/lib/part-passage-server'
import { optionKey } from '@/lib/question-key'
import { touchDailyStreak } from '@/lib/streak'
import { recordQuestions } from '@/lib/study-tracking'

const schema = z.object({
  topicSlug: z.string().min(1).max(200),
  passageId: z.string().min(1).max(80),
  answers: z.array(z.number().int().min(0).max(3).nullable()).max(10),
  durationMs: z.number().int().min(0).max(6 * 3600 * 1000).optional(),
})

/**
 * POST /api/part-passage/submit
 * Grades the student's one sitting of their end-of-part passage and logs each
 * answer. Returns the key and explanations. A passage is graded once: a second
 * submission returns the stored sitting.
 */
export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const parsed = schema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  const { topicSlug, passageId, answers, durationMs } = parsed.data
  const userId = session.user.id

  const { choice, attempts } = await loadPartPassage(userId, topicSlug)
  if (choice.state === 'none') return NextResponse.json({ error: 'No passage for this topic' }, { status: 404 })
  if (choice.state === 'locked') return NextResponse.json({ error: 'Pass the exit quiz first' }, { status: 403 })

  if (choice.state === 'done' || choice.passage.id !== passageId) {
    // Already answered (a double submit, or a second tab): show what was stored.
    const stored = attempts.find((a) => a.passageId === passageId) ?? (choice.state === 'done' ? attempts.find((a) => a.attemptId === choice.attemptId) : undefined)
    if (!stored || stored.passageId !== choice.passage.id) return NextResponse.json({ error: 'This passage is not open' }, { status: 409 })
    return NextResponse.json({ review: gradePartPassage(choice.passage, stored.answers), stored: true })
  }

  const passage = choice.passage
  const review = gradePartPassage(passage, answers)
  const now = new Date()
  const attemptId = partPassageAttemptId(passage.id, now)
  const per = durationMs && review.total ? Math.round(durationMs / review.total) : null
  await recordQuestions(
    userId,
    review.questions.map((q, i) => ({
      source: 'PRACTICE' as const,
      topicSlug,
      discipline: 'physics',
      // Not a content hash on purpose: passage questions need their passage,
      // so they stay out of the single-question mistake re-quiz.
      questionKey: `pp:${passage.id}:${i}`,
      answered: 1,
      correct: q.chosenIndex === q.correctIndex ? 1 : 0,
      durationMs: per,
      answeredAt: now,
      attemptKind: 'part-passage' as const,
      attemptId,
      itemIndex: i,
      chosenIndex: q.chosenIndex,
      chosenKey: q.chosenIndex == null ? null : optionKey(q.options[q.chosenIndex]),
    })),
  )
  await prisma.$transaction((tx) => touchDailyStreak(tx, userId)).catch(() => {})
  return NextResponse.json({ review, stored: false })
}
