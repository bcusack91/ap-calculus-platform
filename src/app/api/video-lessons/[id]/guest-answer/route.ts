import { NextResponse } from 'next/server'
import { z } from 'zod'
import { loadPublishedLessonById } from '@/lib/video-lessons-server'
import { isNumericQuestion, shuffledQuestion, type StoredStep } from '@/lib/video-lesson-core'
import { gradeCheckpoint, guestFreeClipIds, questionAt } from '@/lib/video-lesson-guest-server'

/**
 * POST /api/video-lessons/[id]/guest-answer   (no account)
 *   { clipId, questionIndex, attempt, chosenIndex | values }
 *   → the same body as /answer, without completion or flashcards.
 *
 * Grades a checkpoint for a signed-out visitor on their free module
 * (src/lib/video-lesson-guest.ts). Nothing is saved: the page keeps the
 * result in the browser. Only the lesson's FIRST module is graded here, so
 * the keys of later modules are never given to someone without an account.
 * `attempt` is the page's count: as for a student, a first multiple-choice
 * miss is not revealed, the second is.
 */

const bodySchema = z.object({
  clipId: z.string().min(1).max(64),
  questionIndex: z.number().int().min(0).max(9),
  attempt: z.number().int().min(1).max(50),
  chosenIndex: z.number().int().min(0).max(3).optional(),
  values: z.array(z.string().max(60)).max(4).optional(),
})

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const parsed = bodySchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return NextResponse.json({ error: 'Invalid answer' }, { status: 400 })
  const { clipId, questionIndex, attempt, chosenIndex, values } = parsed.data

  const lesson = await loadPublishedLessonById(id)
  if (!lesson) return NextResponse.json({ error: 'Lesson not found' }, { status: 404 })
  if (!guestFreeClipIds(lesson.steps as StoredStep[]).has(clipId)) {
    return NextResponse.json({ error: 'Create a free account to answer this section' }, { status: 403 })
  }
  const q = questionAt(lesson.steps.find((s) => s.clipId === clipId), questionIndex)
  if (!q) return NextResponse.json({ error: 'Question not found' }, { status: 400 })
  const graded = gradeCheckpoint(q, { chosenIndex, values })
  if (!graded) return NextResponse.json({ error: isNumericQuestion(q) ? 'Type an answer for each part' : 'Choose an answer' }, { status: 400 })

  const common = { correct: graded.correct, attempts: attempt, complete: false, completedNow: false }
  if (isNumericQuestion(q)) {
    return NextResponse.json({
      kind: 'numeric',
      ...common,
      parts: q.parts.map((p, i) => ({ correct: graded.parts![i], expected: p.expected })),
      explanation: q.explanation,
    })
  }
  const reveal = graded.correct || attempt >= 2
  return NextResponse.json({
    kind: 'choice',
    ...common,
    reveal,
    ...(reveal ? { correctIndex: shuffledQuestion(q).correctIndex, explanation: q.explanation } : {}),
  })
}
