import type { Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { generateJoinCode } from '@/lib/teacher-auth'
import {
  DEMO_CLASS_DESCRIPTION,
  DEMO_CLASS_NAME,
  DEMO_CLASS_SUBJECT,
  DEMO_COURSE_SLUG,
  DEMO_EMAIL_DOMAIN,
  demoStudentEmail,
} from './constants'
import { DEMO_TOPICS, buildDemoClassPlan } from './plan'

/**
 * Writes and removes a teacher's demo class (server only). The data itself
 * comes from the pure generator in ./plan.ts.
 */

export interface DemoClassSummary {
  id: string
  name: string
  studentCount: number
}

/** The teacher's demo class, if they have one. */
export async function findDemoClass(teacherId: string): Promise<DemoClassSummary | null> {
  const c = await prisma.classroom.findFirst({
    where: { teacherId, isDemo: true, isActive: true },
    select: { id: true, name: true, _count: { select: { members: { where: { isActive: true } } } } },
    orderBy: { createdAt: 'desc' },
  })
  return c ? { id: c.id, name: c.name, studentCount: c._count.members } : null
}

/**
 * Does this teacher have any class with a real (non-demo) student? The
 * dashboard offers the demo class only until they do.
 */
export async function teacherHasRealStudents(teacherId: string): Promise<boolean> {
  const n = await prisma.classroomMember.count({
    where: {
      isActive: true,
      user: { isDemo: false },
      classroom: {
        isActive: true,
        isDemo: false,
        OR: [{ teacherId }, { coTeachers: { some: { userId: teacherId } } }],
      },
    },
  })
  return n > 0
}

async function uniqueJoinCode(): Promise<string> {
  for (let i = 0; i < 10; i++) {
    const code = generateJoinCode()
    const taken = await prisma.classroom.findUnique({ where: { joinCode: code }, select: { id: true } })
    if (!taken) return code
  }
  return generateJoinCode()
}

/**
 * Hide sample students from rankings when the column exists (the privacy
 * workstream adds User.hideFromRankings). Rankings should also filter
 * User.isDemo; this is belt and braces.
 */
async function hideFromRankings(userIds: string[]) {
  if (userIds.length === 0) return
  try {
    const rows = await prisma.$queryRaw<{ exists: boolean }[]>`
      SELECT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'User' AND column_name = 'hideFromRankings'
      ) AS "exists"`
    if (!rows[0]?.exists) return
    await prisma.$executeRawUnsafe(
      `UPDATE "User" SET "hideFromRankings" = true WHERE "isDemo" = true AND id = ANY($1::text[])`,
      userIds,
    )
  } catch (err) {
    console.error('[demo-class] could not set hideFromRankings', err)
  }
}

/**
 * Create the teacher's demo class with sample students, progress,
 * assignments, submissions and a scheduled class game. Idempotent: returns
 * the existing demo class when there is one.
 */
export async function createDemoClass(teacherId: string, now = new Date()): Promise<DemoClassSummary> {
  const existing = await findDemoClass(teacherId)
  if (existing) return existing

  const plan = buildDemoClassPlan({ now })
  const joinCode = await uniqueJoinCode()
  const topicRows = await prisma.topic.findMany({
    where: { slug: { in: DEMO_TOPICS.map((t) => t.slug) } },
    select: { id: true, slug: true },
  })
  const topicId = new Map(topicRows.map((t) => [t.slug, t.id]))

  const created = await prisma.$transaction(
    async (tx: Prisma.TransactionClient) => {
      const classroom = await tx.classroom.create({
        data: {
          name: DEMO_CLASS_NAME,
          description: DEMO_CLASS_DESCRIPTION,
          subject: DEMO_CLASS_SUBJECT,
          grade: '11th',
          teacherId,
          joinCode,
          isDemo: true,
        },
        select: { id: true, name: true },
      })
      await tx.classroomCourse.create({ data: { classroomId: classroom.id, courseSlug: DEMO_COURSE_SLUG } })

      // Sample students: no password, no OAuth account, reserved emails.
      const emails = plan.students.map((s) => demoStudentEmail(classroom.id, s.index))
      await tx.user.createMany({
        data: plan.students.map((s, i) => ({
          name: s.name,
          email: emails[i],
          isDemo: true,
          role: 'FREE' as const,
          createdAt: s.joinedAt,
        })),
      })
      const users = await tx.user.findMany({ where: { email: { in: emails } }, select: { id: true, email: true } })
      const idByEmail = new Map(users.map((u) => [u.email!, u.id]))
      const userIdOf = (index: number) => idByEmail.get(emails[index])!

      await tx.classroomMember.createMany({
        data: plan.students.map((s) => ({ classroomId: classroom.id, userId: userIdOf(s.index), joinedAt: s.joinedAt })),
      })

      // Assignments, then one submission row per student per assignment.
      const assignmentId = new Map<string, string>()
      for (const a of plan.assignments) {
        const row = await tx.assignment.create({
          data: {
            classroomId: classroom.id,
            createdById: teacherId,
            title: a.title,
            type: a.type,
            topicSlug: a.topicSlugs[0] ?? null,
            topicSlugs: a.topicSlugs.length > 1 ? a.topicSlugs : undefined,
            dueDate: a.dueDate,
            requiredScore: a.requiredScore,
            maxAttempts: a.maxAttempts,
            createdAt: a.createdAt,
          },
          select: { id: true },
        })
        assignmentId.set(a.key, row.id)
      }
      await tx.assignmentSubmission.createMany({
        data: plan.students.flatMap((s) =>
          s.submissions.map((sub) => ({
            assignmentId: assignmentId.get(sub.assignmentKey)!,
            studentId: userIdOf(s.index),
            status: sub.status,
            score: sub.score,
            attempts: sub.attempts,
            timeSpent: sub.timeSpent,
            startedAt: sub.startedAt,
            completedAt: sub.completedAt,
          })),
        ),
      })

      // Study history.
      await tx.topicProgress.createMany({
        data: plan.students.flatMap((s) =>
          s.topicProgress
            .filter((p) => topicId.has(p.topicSlug))
            .map((p) => ({
              userId: userIdOf(s.index),
              topicId: topicId.get(p.topicSlug)!,
              status: p.status,
              masteryLevel: p.masteryLevel,
              timeSpent: p.timeSpent,
              lastAccessed: p.lastAccessed,
              completedAt: p.completedAt,
            })),
        ),
      })
      await tx.exitQuizAttempt.createMany({
        data: plan.students.flatMap((s) =>
          s.exitQuizzes.map((q) => ({
            userId: userIdOf(s.index),
            topicSlug: q.topicSlug,
            score: q.score,
            totalQuestions: q.totalQuestions,
            passed: q.passed,
            mustRedoUnit: q.mustRedoUnit,
            answers: [],
            startedAt: q.startedAt,
            completedAt: q.completedAt,
            timeSpent: q.timeSpent,
          })),
        ),
      })
      await tx.flashcardDailyActivity.createMany({
        data: plan.students.flatMap((s) =>
          s.flashcardDays.map((f) => ({ userId: userIdOf(s.index), day: f.day, reviews: f.reviews, newCards: f.newCards })),
        ),
      })
      await tx.activeTimeDaily.createMany({
        data: plan.students.flatMap((s) =>
          s.activeTime.map((t) => ({
            userId: userIdOf(s.index),
            day: t.day,
            surface: t.surface,
            courseSlug: DEMO_COURSE_SLUG,
            classroomId: classroom.id,
            seconds: t.seconds,
          })),
        ),
        skipDuplicates: true,
      })
      await tx.dailyStreak.createMany({
        data: plan.students
          .filter((s) => s.streak)
          .map((s) => ({
            userId: userIdOf(s.index),
            currentStreak: s.streak!.current,
            longestStreak: s.streak!.longest,
            lastActiveDate: s.streak!.lastActiveDate,
          })),
      })

      for (const c of plan.competitions) {
        await tx.scheduledCompetition.create({
          data: {
            classroomId: classroom.id,
            title: c.title,
            topicSlug: c.topicSlug,
            scheduledAt: c.scheduledAt,
            endsAt: c.endsAt,
            duration: c.durationSec,
          },
        })
      }

      return { classroom, userIds: plan.students.map((s) => userIdOf(s.index)) }
    },
    { timeout: 30_000, maxWait: 10_000 },
  )

  await hideFromRankings(created.userIds)
  return { id: created.classroom.id, name: created.classroom.name, studentCount: created.userIds.length }
}

/**
 * Delete a demo class and its sample students (every row they own cascades).
 * Only users that are BOTH isDemo and on the reserved domain are removed, so a
 * real student can never be deleted through this path, even if one somehow
 * ended up in a demo class.
 */
export async function deleteDemoClass(teacherId: string, classroomId?: string): Promise<{ deleted: number }> {
  const classes = await prisma.classroom.findMany({
    where: { teacherId, isDemo: true, ...(classroomId ? { id: classroomId } : {}) },
    select: { id: true, members: { select: { userId: true } } },
  })
  if (classes.length === 0) return { deleted: 0 }
  const memberIds = classes.flatMap((c) => c.members.map((m) => m.userId))
  await prisma.$transaction([
    prisma.classroom.deleteMany({ where: { id: { in: classes.map((c) => c.id) }, isDemo: true } }),
    prisma.user.deleteMany({
      where: { id: { in: memberIds }, isDemo: true, email: { endsWith: `@${DEMO_EMAIL_DOMAIN}` } },
    }),
  ])
  return { deleted: classes.length }
}
