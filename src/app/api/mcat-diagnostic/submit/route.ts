import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { Prisma } from '@prisma/client'
import { diagnosticQuestionRows } from '@/lib/question-activity-rows'
import { recordQuestions } from '@/lib/study-tracking'
import { touchDailyStreak } from '@/lib/streak'
import { studiedSplitFor } from '@/lib/mcat-studied-split-server'
import { isMcatDiagnosticCategory, reviewOf } from '@/lib/mcat-studied-split'
import { recommendedTopicsFromTags } from '@/lib/mcat-recommendations'
import { MCAT_PLAN_RULES_VERSION } from '@/lib/mcat-plan-evidence'
import type { MCATDiagnosticQuestion } from '@/data/mcat-practice/diagnostic-generator'

function parseMaybeJsonArray(value: unknown): string | number | boolean | object | undefined {
  if (value == null) return undefined

  if (Array.isArray(value) || typeof value === 'object') {
    return value
  }

  if (typeof value === 'string') {
    const trimmed = value.trim()
    if (!trimmed) return undefined

    if ((trimmed.startsWith('[') && trimmed.endsWith(']')) || (trimmed.startsWith('{') && trimmed.endsWith('}'))) {
      try {
        return JSON.parse(trimmed)
      } catch {
        return trimmed.split(',').map((item) => item.trim()).filter(Boolean)
      }
    }

    return trimmed.split(',').map((item) => item.trim()).filter(Boolean)
  }

  return value
}

export async function POST(req: Request) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { category, results, weakAreas, strengths, classDiagnosticId } = await req.json()

    if (!category || !results) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Guard JSON.parse so malformed client input returns a clean 400 instead of an unhandled 500 that loses the student's results
    let parsedResults: Prisma.InputJsonValue
    try {
      parsedResults = typeof results === 'string' ? JSON.parse(results) : results
    } catch {
      return NextResponse.json({ error: 'Invalid results format' }, { status: 400 })
    }

    // Recommended lessons: re-scored here with each question's exact topic
    // (the browser's keyword matcher places only about 2 in 3 questions) and
    // without topics the student had already cleared. The browser list stays
    // if this fails.
    let recommendedTopics: unknown = undefined
    const review = isMcatDiagnosticCategory(category) ? reviewOf(parsedResults) : null
    if (review && parsedResults && typeof parsedResults === 'object' && !Array.isArray(parsedResults)) {
      try {
        const scored = await recommendedTopicsFromTags(
          session.user.id,
          review.questions as unknown as MCATDiagnosticQuestion[],
          review.answers,
          new Date(),
        )
        recommendedTopics = scored.recommendedTopics
        // planRules 2: this diagnostic's plan backfills from the student's own
        // weak topics and keeps CARS lessons on cooldown (src/lib/mcat-plan-evidence.ts).
        parsedResults = {
          ...(parsedResults as Prisma.InputJsonObject),
          recommendedTopics: recommendedTopics as Prisma.InputJsonValue,
          planRules: MCAT_PLAN_RULES_VERSION,
          carsCooldown: scored.carsCooldown,
          // Optional review item: a cleared topic done poorly on again. Never blocks the gate.
          reviewTopic: scored.reviewTopic as Prisma.InputJsonValue | null,
        }
      } catch (e) {
        console.error('MCAT tag recommendations failed (browser list kept):', e)
        recommendedTopics = undefined
      }
    }

    // Link to an assigned class diagnostic when one is claimed — but only
    // after verifying the assignment exists and this student belongs to its
    // classroom (a spoofed id must not attach to another class's results).
    // Mirrors the SAT submit route; without this the teacher class-diagnostics
    // panel never sees MCAT attempts.
    let assignedId: string | null = null
    let assignedClassroomId: string | null = null
    if (typeof classDiagnosticId === 'string' && classDiagnosticId) {
      const assigned = await prisma.classDiagnostic.findUnique({
        where: { id: classDiagnosticId },
        select: { classroomId: true },
      })
      if (assigned) {
        const member = await prisma.classroomMember.findUnique({
          where: { classroomId_userId: { classroomId: assigned.classroomId, userId: session.user.id } },
          select: { isActive: true },
        })
        if (member?.isActive) {
          assignedId = classDiagnosticId
          assignedClassroomId = assigned.classroomId
        }
      }
    }

    // A diagnostic is a study day: the attempt and the daily streak commit
    // together (src/lib/streak.ts), as lesson and exit-quiz submits do. Until
    // Oct 2026 nothing here wrote DailyStreak, so the streak reminder could
    // never reach a student whose only activity was a diagnostic.
    const studentId = session.user.id
    const diagnostic = await prisma.$transaction(async (tx) => {
      const created = await tx.diagnosticTest.create({
        data: {
          userId: studentId,
          category,
          classDiagnosticId: assignedId,
          results: parsedResults,
          weakAreas: parseMaybeJsonArray(weakAreas),
          strengths: (() => {
            const parsedStrengths = parseMaybeJsonArray(strengths)
            if (parsedStrengths == null) return null
            return typeof parsedStrengths === 'string' ? parsedStrengths : JSON.stringify(parsedStrengths)
          })(),
        },
      })
      await touchDailyStreak(tx, studentId)
      return created
    })

    // Teacher report + answer log: per-question DIAGNOSTIC rows graded from the
    // stored key, tagged with this attempt (recorded after the row exists).
    await recordQuestions(
      session.user.id,
      diagnosticQuestionRows(parsedResults, { category, courseSlug: 'mcat-prep', attemptKind: 'diagnostic', attemptId: diagnostic.id }),
      { classroomId: assignedClassroomId },
    )

    // "On topics you've studied" line for the results screen. Best effort:
    // the attempt is saved either way.
    const studiedSplit = await studiedSplitFor({
      id: diagnostic.id,
      userId: studentId,
      results: diagnostic.results,
      createdAt: diagnostic.createdAt,
    }).catch((e) => {
      console.error('MCAT studied split error:', e)
      return null
    })

    return NextResponse.json({ success: true, id: diagnostic.id, studiedSplit, ...(recommendedTopics ? { recommendedTopics } : {}) })
  } catch (error) {
    console.error('MCAT Diagnostic submit error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
