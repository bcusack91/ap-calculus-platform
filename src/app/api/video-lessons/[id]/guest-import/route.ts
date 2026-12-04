import { NextResponse } from 'next/server'
import { z } from 'zod'
import type { Prisma } from '@prisma/client'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { loadPublishedLessonById } from '@/lib/video-lessons-server'
import { isLessonComplete, isNumericQuestion, mergeClipRanges, parseProgressSteps, shuffledQuestion, visibleSteps, type AnsweredRecord, type StoredStep } from '@/lib/video-lesson-core'
import { gradeCheckpoint, guestFreeClipIds, questionAt } from '@/lib/video-lesson-guest-server'
import { questionKey, optionKey } from '@/lib/question-key'
import { recordQuestions } from '@/lib/study-tracking'
import { applyLessonProgress } from '@/lib/lesson-progress'
import { newlyFinishedVideos, unlockVideoModuleCards } from '@/lib/video-lesson-cards'

/**
 * POST /api/video-lessons/[id]/guest-import   (signed in)
 *   { clips: { [clipId]: { ranges?, cardsDone?, answers?: { [questionIndex]: { attempts, first, last } } } } }
 *   → { imported: boolean, complete }
 *
 * A visitor worked through their free module before creating an account
 * (src/lib/video-lesson-guest.ts); the lesson page sends what their browser
 * kept, once, so the next module opens. Only the lesson's FIRST module is
 * accepted. Answers are re-graded here from what was typed or chosen (the
 * browser's "correct" is never trusted), and a section or question the
 * account already has progress on is left as it is. Watch time is taken as
 * sent: it only ever covers the free module.
 */

const rawAnswer = z.object({ chosenIndex: z.number().int().min(0).max(3).optional(), values: z.array(z.string().max(60)).max(4).optional() })
const bodySchema = z.object({
  clips: z.record(
    z.string().min(1).max(64),
    z.object({
      ranges: z.array(z.tuple([z.number().finite(), z.number().finite()])).max(400).optional(),
      cardsDone: z.boolean().optional(),
      answers: z.record(z.string().regex(/^\d$/), z.object({ attempts: z.number().int().min(1).max(50), first: rawAnswer, last: rawAnswer })).optional(),
    }),
  ),
})

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const userId = session.user.id
  const { id } = await params
  const parsed = bodySchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return NextResponse.json({ error: 'Invalid progress' }, { status: 400 })

  const lesson = await loadPublishedLessonById(id)
  if (!lesson) return NextResponse.json({ error: 'Lesson not found' }, { status: 404 })
  const free = guestFreeClipIds(lesson.steps as StoredStep[])
  const topic = await prisma.topic.findUnique({ where: { slug: lesson.topicSlug }, select: { id: true, slug: true, title: true } })

  type Recorded = Parameters<typeof recordQuestions>[1][number]
  const result = await prisma.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM "VideoLessonProgress" WHERE "userId" = ${userId} AND "lessonId" = ${lesson.id} FOR UPDATE`
    const row = await tx.videoLessonProgress.findUnique({
      where: { userId_lessonId: { userId, lessonId: lesson.id } },
      select: { steps: true, completedAt: true },
    })
    const steps = parseProgressSteps(row?.steps)
    const before = { ...steps }
    const now = new Date().toISOString()
    const recorded: Recorded[] = []
    let touched = false
    let lastClipId: string | null = null

    for (const [clipId, sent] of Object.entries(parsed.data.clips)) {
      if (!free.has(clipId)) continue
      const step = lesson.steps.find((s) => s.clipId === clipId)
      if (!step) continue
      const prev = steps[clipId] ?? {}
      const next = { ...prev }
      if (sent.ranges?.length) next.ranges = mergeClipRanges(prev, sent.ranges, step.clip.durationSec)
      if (sent.cardsDone && !prev.cardsDone) next.cardsDone = now
      for (const [key, a] of Object.entries(sent.answers ?? {})) {
        if (prev.answered?.[key]) continue
        const questionIndex = Number(key)
        const q = questionAt(step, questionIndex)
        const first = q ? gradeCheckpoint(q, a.first) : null
        const last = q ? gradeCheckpoint(q, a.last) : null
        if (!q || !first || !last) continue
        const attempts = a.attempts
        const record: AnsweredRecord = {
          correct: first.correct || last.correct,
          at: now,
          attempts,
          ...(last.parts ? { parts: last.parts } : {}),
          ...(attempts > 1 && first.parts ? { firstParts: first.parts } : {}),
        }
        next.answered = { ...next.answered, [key]: record }
        const numeric = isNumericQuestion(q)
        recorded.push({
          source: 'VIDEO_CHECK',
          topicSlug: lesson.topicSlug,
          courseSlug: lesson.courseSlug,
          questionKey: numeric
            ? questionKey({ question: q.question, options: q.parts.map((p) => String(p.answer)), correctIndex: 0 })
            : questionKey({ question: q.question, options: q.options, correctIndex: q.correctAnswer }),
          answered: 1,
          // The checkpoint score counts the first try.
          correct: first.correct ? 1 : 0,
          durationMs: null,
          attemptKind: 'video-check',
          attemptId: lesson.id,
          itemIndex: questionIndex,
          ...(numeric
            ? { chosenText: (a.first.values ?? []).join(' | '), chosenKey: optionKey((a.first.values ?? []).join('|')) }
            : { chosenIndex: a.first.chosenIndex, chosenKey: optionKey(shuffledQuestion(q).options[a.first.chosenIndex ?? 0] ?? '') }),
        })
      }
      steps[clipId] = next
      touched = true
      lastClipId = clipId
    }
    if (!touched) return { imported: false, complete: !!row?.completedAt, completedNow: false, modulesDone: [], recorded }

    const user = await tx.user.findUnique({ where: { id: userId }, select: { lessonIncludeLowYield: true } })
    const visible = visibleSteps(lesson.steps as StoredStep[], !!user?.lessonIncludeLowYield)
    const complete = isLessonComplete(visible, steps)
    const completedNow = complete && !row?.completedAt
    await tx.videoLessonProgress.upsert({
      where: { userId_lessonId: { userId, lessonId: lesson.id } },
      update: { steps: steps as Prisma.InputJsonValue, lessonVersion: lesson.version, ...(completedNow ? { completedAt: new Date() } : {}) },
      create: { userId, lessonId: lesson.id, steps: steps as Prisma.InputJsonValue, lastClipId, lessonVersion: lesson.version, ...(completedNow ? { completedAt: new Date() } : {}) },
    })
    return { imported: true, complete, completedNow, modulesDone: newlyFinishedVideos(visible, before, steps), recorded }
  })

  if (result.imported) {
    if (result.recorded.length > 0) await recordQuestions(userId, result.recorded).catch((err) => console.error('[guest-import] recordQuestions failed (ignored):', err))
    if (topic) {
      // The topic shows as started (or finished, for a one-module lesson) on the dashboard.
      await applyLessonProgress({ userId, topic, masteryLevel: 0, status: result.completedNow ? 'COMPLETED' : 'IN_PROGRESS', timeSpent: 0, isPartCompletion: result.completedNow }).catch(
        (err) => console.error('[guest-import] applyLessonProgress failed (ignored):', err),
      )
      if (result.modulesDone.length > 0) await unlockVideoModuleCards(userId, topic, lesson.courseSlug, result.modulesDone).catch(() => null)
    }
  }
  return NextResponse.json({ imported: result.imported, complete: result.complete })
}
