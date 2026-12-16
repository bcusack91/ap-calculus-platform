import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { assignmentTopics, assignmentTopicStatus, clearedTopics, settleClearedAssignments } from '@/lib/assignment-autocomplete'

export const dynamic = 'force-dynamic'

/**
 * GET /api/student/assignments — list all assignments for the logged-in student
 * across all classrooms they belong to.
 */
export async function GET() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const userId = session.user.id

    // Get all classrooms this student belongs to
    const memberships = await prisma.classroomMember.findMany({
      where: { userId, isActive: true },
      select: {
        id: true,
        classroom: {
          select: {
            id: true,
            name: true,
            teacher: { select: { name: true } },
          },
        },
      },
    })

    if (memberships.length === 0) {
      return NextResponse.json({ assignments: [], classrooms: [], upcomingCompetitions: [] })
    }

    const classroomIds = memberships.map((m) => m.classroom.id)

    // The student's classroom-group memberships, used twice: to FILTER OUT
    // group-targeted assignments whose group the student isn't in, and to show
    // group names ("Blue Table") under each class header / on assignment cards.
    // ADDITIVE + P2021-safe: the ClassroomGroup tables may not exist yet in an
    // environment (migrations are applied manually) — then groups are just [].
    const myGroupIds = new Set<string>()
    const groupsByMemberId = new Map<string, string[]>()
    try {
      const groupRows = await prisma.classroomGroupMember.findMany({
        where: { memberId: { in: memberships.map((m) => m.id) } },
        select: { memberId: true, groupId: true, group: { select: { name: true } } },
        orderBy: { group: { name: 'asc' } },
      })
      for (const row of groupRows) {
        myGroupIds.add(row.groupId)
        const list = groupsByMemberId.get(row.memberId) ?? []
        list.push(row.group.name)
        groupsByMemberId.set(row.memberId, list)
      }
    } catch (e) {
      const code = (e as { code?: string } | null)?.code
      if (code !== 'P2021' && code !== 'P2022') throw e
    }

    // Anything whose topics were all cleared already is done: settle it before
    // reading, so this list, the ticks and the teacher's page agree.
    await settleClearedAssignments({ classroomIds, studentId: userId })

    // Get all active assignments for those classrooms, with this student's submission
    const allAssignments = await prisma.assignment.findMany({
      where: {
        classroomId: { in: classroomIds },
        isActive: true,
      },
      include: {
        classroom: {
          select: { id: true, name: true, teacher: { select: { name: true } } },
        },
        group: { select: { name: true } },
        submissions: {
          where: { studentId: userId },
          take: 1,
        },
      },
      orderBy: [{ dueDate: 'asc' }, { createdAt: 'desc' }],
    })

    // GROUP TARGETING: an assignment with a groupId is only for that group's
    // members — a classmate outside the group must not see it at all.
    const assignments = allAssignments.filter((a) => !a.groupId || myGroupIds.has(a.groupId))

    // Per-topic progress for assignments that ask for several topics, so the
    // student can see which are done and jump to the next one. A retired topic
    // is listed as the lessons that replaced it. (Competitive practice keeps
    // its own topics: those slugs also name question banks.)
    const isLessonWork = (a: { type: string }) => a.type === 'INTERACTIVE_LESSON' || a.type === 'QUIZ'
    const topicStatus = await assignmentTopicStatus(userId, assignments.filter(isLessonWork))
    const others = assignments.filter((a) => !isLessonWork(a) && assignmentTopics(a).length > 1)
    const otherCleared = await clearedTopics(userId, [...new Set(others.flatMap(assignmentTopics))], 0.8)
    for (const a of others) topicStatus.set(a.id, assignmentTopics(a).map((slug) => ({ slug, done: otherCleared.has(slug) })))
    const severalTopics = (id: string) => {
      const list = topicStatus.get(id) ?? []
      return list.length > 1 ? list : null
    }
    const shownSlugs = [...new Set(assignments.flatMap((a) => (severalTopics(a.id) ?? []).map((t) => t.slug)))]
    const topicTitles = shownSlugs.length > 0
      ? await prisma.topic.findMany({ where: { slug: { in: shownSlugs } }, select: { slug: true, title: true } })
      : []
    const titleOf = new Map(topicTitles.map((t) => [t.slug, t.title]))

    // Shape the response
    const shaped = assignments.map((a) => {
      const submission = a.submissions[0] || null
      const isOverdue = a.dueDate && new Date(a.dueDate) < new Date() && submission?.status !== 'COMPLETED'

      return {
        id: a.id,
        title: a.title,
        description: a.description,
        type: a.type,
        // The live topic to open, when the assigned one was retired.
        topicSlug: topicStatus.get(a.id)?.[0]?.slug ?? a.topicSlug,
        topicSlugs: a.topicSlugs,
        topics: severalTopics(a.id)?.map((t) => ({
          slug: t.slug,
          title: titleOf.get(t.slug) ?? t.slug.replace(/-/g, ' '),
          done: t.done,
        })) ?? null,
        flashcardSetId: a.flashcardSetId,
        // UNIT_TEST / FRQ_PRACTICE are course-scoped, so the student page needs
        // these to route to the right unit-tests or free-response page.
        courseSlug: a.courseSlug,
        unitId: a.unitId,
        // Non-null only for group-targeted assignments (which this student is
        // in, or it was filtered out above) — the card shows a group chip.
        groupName: a.group?.name ?? null,
        dueDate: a.dueDate,
        maxAttempts: a.maxAttempts,
        requiredScore: a.requiredScore,
        createdAt: a.createdAt,
        classroom: {
          id: a.classroom.id,
          name: a.classroom.name,
          teacher: a.classroom.teacher?.name || 'Teacher',
        },
        submission: submission
          ? {
              id: submission.id,
              status: isOverdue ? 'OVERDUE' : submission.status,
              score: submission.score,
              attempts: submission.attempts,
              completedAt: submission.completedAt,
            }
          : {
              id: null,
              status: isOverdue ? 'OVERDUE' : 'NOT_STARTED',
              score: null,
              attempts: 0,
              completedAt: null,
            },
      }
    })

    const classrooms = memberships.map((m) => ({
      id: m.classroom.id,
      name: m.classroom.name,
      teacher: m.classroom.teacher?.name || 'Teacher',
      groups: groupsByMemberId.get(m.id) ?? [],
    }))

    // Upcoming scheduled live games for the student's classrooms — a read-only
    // heads-up ("be in class Friday"). The teacher launches the actual live
    // lobby at game time; no answer/question data is exposed here.
    const upcomingCompetitions = await prisma.scheduledCompetition.findMany({
      where: {
        classroomId: { in: classroomIds },
        status: 'SCHEDULED',
        endsAt: { gte: new Date() },
      },
      select: {
        id: true,
        title: true,
        scheduledAt: true,
        endsAt: true,
        duration: true,
        classroom: { select: { id: true, name: true } },
      },
      orderBy: { scheduledAt: 'asc' },
      take: 10,
    })

    return NextResponse.json({ assignments: shaped, classrooms, upcomingCompetitions })
  } catch (error) {
    console.error('[GET /api/student/assignments]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
