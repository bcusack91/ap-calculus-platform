import { NextResponse } from 'next/server'
import { z } from 'zod'
import { auth } from '@/lib/auth'
import { questionKey } from '@/lib/question-key'
import { recordQuestions, type QuestionRow } from '@/lib/study-tracking'
import { coursesWithUnitTests } from '@/lib/unit-tests/course-units'
import { loadApUnitTestCourse } from '@/lib/unit-tests/ap-unit-test-registry'

export const dynamic = 'force-dynamic'

const body = z.object({
  courseSlug: z.string().min(1).max(100),
  answers: z.array(z.object({
    topicSlug: z.string().min(1).max(200),
    /** diagnosticItemKey of the question's stem. */
    stem: z.string().min(1).max(40),
    chosenIndex: z.number().int().min(0).max(9),
    correct: z.boolean(),
  })).min(1).max(20),
})

/**
 * POST /api/unit-tests/review : practice questions answered in "Fix what you
 * missed", for the student's study record and the teacher's report. Graded in
 * the browser, like in-lesson questions. They carry no attempt to reopen, so a
 * miss here never starts a mistake-log entry, though a right answer counts
 * toward retiring one.
 */
export async function POST(req: Request) {
  const session = await auth()
  const userId = session?.user?.id
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const parsed = body.safeParse(await req.json().catch(() => null))
  if (!parsed.success || !coursesWithUnitTests().includes(parsed.data.courseSlug)) {
    return NextResponse.json({ error: 'Invalid answers' }, { status: 400 })
  }
  const { courseSlug, answers } = parsed.data
  const ap = await (loadApUnitTestCourse(courseSlug) ?? Promise.resolve(null)).catch(() => null)
  const rows: QuestionRow[] = answers.map((a) => {
    const item = ap?.byStem.get(a.stem)
    return {
      source: 'PRACTICE',
      courseSlug,
      topicSlug: item?.topicSlug ?? a.topicSlug,
      ...(item ? { discipline: item.unitLabel, questionKey: questionKey({ question: item.q.question, options: item.q.options, correctIndex: item.q.correctAnswer }) } : {}),
      answered: 1,
      correct: a.correct ? 1 : 0,
      chosenIndex: a.chosenIndex,
      attemptKind: 'unit-review',
    }
  })
  await recordQuestions(userId, rows)
  return NextResponse.json({ ok: true })
}
