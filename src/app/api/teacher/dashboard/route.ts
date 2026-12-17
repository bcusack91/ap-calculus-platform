import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireTeacher } from '@/lib/teacher-auth'
import { applyDismissals, membershipAttention, scoredBelowTarget, type AttentionEntry } from '@/lib/attention-dismissals'
import { studentActivity } from '@/lib/student-activity'
import { gettingStartedStatus } from '@/lib/teacher-getting-started'
import { topicLabel } from '@/lib/teacher-labels'
import { settleClearedAssignments } from '@/lib/assignment-autocomplete'

/**
 * GET /api/teacher/dashboard — teacher dashboard overview
 * Returns summary stats across all classrooms
 */

export async function GET() {
  try {
    const result = await requireTeacher()
    if ('error' in result && result.error) return result.error

    const teacherId = result.user!.id

  // Get all classrooms with counts — owned OR co-taught.
  const classrooms = await prisma.classroom.findMany({
    where: {
      isActive: true,
      OR: [{ teacherId }, { coTeachers: { some: { userId: teacherId } } }],
    },
    include: {
      // A student who left keeps an inactive membership row, so count only
      // the active ones — the section page lists active members and the
      // two must agree.
      _count: { select: { members: { where: { isActive: true } }, assignments: true, competitions: true } },
    },
    orderBy: { createdAt: 'desc' },
  })

  // Get all student IDs across classrooms
  const classroomIds = classrooms.map((c) => c.id)
  // The teacher's demo class (sample data, src/lib/demo-class) shows like any
  // other class, but every row from it is flagged so the page can label it,
  // and it never counts toward the getting-started checklist.
  const demoClassIds = new Set(classrooms.filter((c) => c.isDemo).map((c) => c.id))
  const realClassroomIds = classroomIds.filter((id) => !demoClassIds.has(id))
  const allMembers = await prisma.classroomMember.findMany({
    where: { classroomId: { in: classroomIds }, isActive: true },
    select: { userId: true, classroomId: true, joinedAt: true },
    orderBy: { joinedAt: 'asc' },
  })
  const uniqueStudentIds = [...new Set(allMembers.map((m) => m.userId))]
  const realMembers = allMembers.filter((m) => !demoClassIds.has(m.classroomId))
  const realStudentIds = [...new Set(realMembers.map((m) => m.userId))]

  // Aggregate stats
  const totalStudents = uniqueStudentIds.length
  const sampleStudents = uniqueStudentIds.length - realStudentIds.length

  // Recent assignment submissions
  const recentSubmissions = await prisma.assignmentSubmission.findMany({
    where: {
      assignment: { classroomId: { in: classroomIds } },
      completedAt: { not: null },
    },
    include: {
      student: { select: { id: true, name: true, email: true } },
      assignment: { select: { id: true, title: true, type: true, classroomId: true } },
    },
    orderBy: { completedAt: 'desc' },
    take: 20,
  })

  // Pending assignments (due soon or overdue)
  const now = new Date()
  const upcomingAssignments = await prisma.assignment.findMany({
    where: {
      classroomId: { in: classroomIds },
      isActive: true,
      dueDate: { gte: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000) }, // last 7 days or future
    },
    include: {
      _count: { select: { submissions: true } },
      submissions: { where: { status: 'COMPLETED' }, select: { id: true } },
      classroom: { select: { id: true, name: true } },
    },
    orderBy: { dueDate: 'asc' },
    take: 50, // cut to 10 below, once finished ones are out
  })

  // Upcoming competitions — scheduled live games that haven't been launched
  // yet (launching converts them to a TeacherLobby and marks them COMPLETED).
  // The endsAt filter keeps never-launched past games from lingering here.
  const upcomingCompetitions = await prisma.scheduledCompetition.findMany({
    where: {
      classroomId: { in: classroomIds },
      status: { in: ['SCHEDULED', 'ACTIVE'] },
      endsAt: { gte: now },
    },
    include: {
      classroom: { select: { name: true } },
      _count: { select: { participants: true } },
    },
    orderBy: { scheduledAt: 'asc' },
    take: 5,
  })

  // (A cross-class "Avg Mastery" used to sit here. It averaged unrelated
  // courses together and told a teacher nothing to act on, so it is gone:
  // each class's Insights tab has its own scoped mastery.)

  // Topic titles for the scheduled games, so the page never shows a slug.
  const competitionTopicTitles = new Map(
    (upcomingCompetitions.length === 0
      ? []
      : await prisma.topic.findMany({
          where: { slug: { in: [...new Set(upcomingCompetitions.map((c) => c.topicSlug))] } },
          select: { slug: true, title: true },
        })
    ).map((t) => [t.slug, t.title]),
  )

  /**
   * Students needing attention.
   *
   * A class average answers "how are we doing" — which is not a question a
   * teacher can act on, and it actively hides the students who need help. This
   * names them instead, with the reason, so the dashboard points at work.
   *
   * Signals, deliberately conservative so the list stays short enough to
   * actually be worked through:
   *   failing      — a graded submission below the assignment's required score
   *   overdue      — an assignment past due with nothing submitted, for the
   *                  students it was assigned to (its group, or the class) who
   *                  had joined by the due date. The 50 most recently due.
   *   account      — never signed in, signed in but never started, or no
   *                  study activity in 14 days (membershipAttention). The first
   *                  two wait a few days after the student was added, so a
   *                  roster imported today does not fill the list.
   */
  const [failingSubs, overdueAssignments, activity] = await Promise.all([
    prisma.assignmentSubmission.findMany({
      where: {
        assignment: { classroomId: { in: classroomIds } },
        status: 'COMPLETED',
        score: { not: null },
      },
      select: {
        score: true,
        student: { select: { id: true, name: true, email: true } },
        assignment: { select: { title: true, requiredScore: true, classroomId: true } },
      },
      orderBy: { completedAt: 'desc' },
      take: 200,
    }),
    prisma.assignment.findMany({
      where: { classroomId: { in: classroomIds }, isActive: true, dueDate: { lt: now } },
      select: {
        id: true,
        title: true,
        classroomId: true,
        groupId: true,
        dueDate: true,
        submissions: { select: { studentId: true, status: true } },
      },
      orderBy: { dueDate: 'desc' },
      take: 50,
    }),
    studentActivity(uniqueStudentIds),
  ])

  const attention = new Map<string, AttentionEntry>()
  const noteAttention = (
    studentId: string, studentName: string, classroomId: string, reason: string, weight: number
  ) => {
    const prev = attention.get(studentId)
    if (prev) {
      if (!prev.items.some((i) => i.reason === reason)) prev.items.push({ reason, weight })
    } else {
      attention.set(studentId, { studentId, studentName, classroomId, items: [{ reason, weight }] })
    }
  }

  for (const sub of failingSubs) {
    if (scoredBelowTarget(sub.score, sub.assignment.requiredScore)) {
      noteAttention(
        sub.student.id, sub.student.name || sub.student.email || 'Student',
        sub.assignment.classroomId, `scored below target on "${sub.assignment.title}"`, 3
      )
    }
  }

  const membersByClassroom = new Map<string, { userId: string; joinedAt: Date }[]>()
  for (const m of allMembers) {
    const list = membersByClassroom.get(m.classroomId) ?? []
    list.push(m)
    membersByClassroom.set(m.classroomId, list)
  }
  const studentNameById = new Map(
    (await prisma.user.findMany({
      where: { id: { in: uniqueStudentIds } },
      select: { id: true, name: true, email: true },
    })).map((u) => [u.id, u.name || u.email || 'Student'])
  )

  // Group assignments are owed only by that group's members.
  const overdueGroupIds = [...new Set(overdueAssignments.map((a) => a.groupId).filter((g): g is string => !!g))]
  const [groupRows, settled] = await Promise.all([
    overdueGroupIds.length === 0 ? [] : prisma.classroomGroupMember.findMany({
      where: { groupId: { in: overdueGroupIds } },
      select: { groupId: true, member: { select: { userId: true } } },
    }),
    // Topics cleared before they were assigned are done, not overdue.
    settleClearedAssignments({ classroomIds: realClassroomIds, assignmentIds: overdueAssignments.map((a) => a.id) }),
  ])
  const inGroup = new Set(groupRows.map((r) => `${r.groupId}|${r.member.userId}`))
  const justSettled = new Set(settled.map((s) => `${s.assignmentId}|${s.studentId}`))

  // Past its date AND someone still owes it. A date alone is not overdue:
  // work everyone had finished was showing as overdue (owner, 2026-12-17).
  const stillOwed = new Map<string, number>()
  for (const a of overdueAssignments) {
    const submitted = new Set(a.submissions.filter((s) => s.status === 'COMPLETED').map((s) => s.studentId))
    for (const { userId: studentId, joinedAt } of membersByClassroom.get(a.classroomId) ?? []) {
      if (a.groupId && !inGroup.has(`${a.groupId}|${studentId}`)) continue
      if (a.dueDate && joinedAt > a.dueDate) continue
      if (!submitted.has(studentId) && !justSettled.has(`${a.id}|${studentId}`)) {
        stillOwed.set(a.id, (stillOwed.get(a.id) ?? 0) + 1)
        noteAttention(studentId, studentNameById.get(studentId) ?? 'Student', a.classroomId, `has not submitted "${a.title}"`, 2)
      }
    }
  }

  for (const r of membershipAttention(allMembers, activity, now)) {
    noteAttention(r.userId, studentNameById.get(r.userId) ?? 'Student', r.classroomId, r.reason, r.weight)
  }

  // Drop what this teacher has already marked as seen (see
  // src/lib/attention-dismissals.ts). Filter BEFORE the cap, or cleared rows
  // would still use up slots and hide students behind them.
  const dismissals = await prisma.attentionDismissal.findMany({
    where: { teacherId, studentId: { in: [...attention.keys()] } },
    select: { studentId: true, reason: true, dismissedAt: true },
  })
  const lastActivityByStudent = new Map<string, Date>()
  for (const [id, a] of activity) if (a.lastActiveAt) lastActivityByStudent.set(id, a.lastActiveAt)
  // Real students first: sample students never push a real one off the list.
  const demoRank = (classroomId: string) => (demoClassIds.has(classroomId) ? 1 : 0)
  const needsAttention = applyDismissals([...attention.values()], dismissals, lastActivityByStudent)
    .sort((a, b) => demoRank(a.classroomId) - demoRank(b.classroomId) || b.severity - a.severity)
    .slice(0, 12)

  // "Getting started" checklist signals (see src/lib/teacher-getting-started.ts).
  // Counted across every class this teacher can see, plus the games and live
  // lessons they ran themselves.
  // The demo class is left out: its sample work must not tick real steps.
  const [diagnosticCount, lessonAssignmentCount, classGameCount, liveLessonCount] = realClassroomIds.length === 0
    ? [0, 0, 0, 0]
    : await Promise.all([
        prisma.classDiagnostic.count({ where: { classroomId: { in: realClassroomIds } } }),
        prisma.assignment.count({
          where: { classroomId: { in: realClassroomIds }, type: { in: ['INTERACTIVE_LESSON', 'QUIZ'] } },
        }),
        prisma.teacherLobby.count({ where: { teacherId, studentHosted: false } }),
        prisma.liveSession.count({ where: { teacherId } }),
      ])
  const signedInMemberCount = realStudentIds.filter((id) => activity.get(id)?.signedIn).length
  const realClassrooms = classrooms.filter((c) => !c.isDemo)
  const gettingStarted = {
    // The newest real class the teacher OWNS is where the checklist deep-links.
    classroomId: realClassrooms.find((c) => c.teacherId === teacherId)?.id ?? realClassrooms[0]?.id ?? null,
    steps: gettingStartedStatus({
      classroomCount: realClassrooms.length,
      memberCount: realMembers.length,
      signedInMemberCount,
      diagnosticCount,
      lessonAssignmentCount,
      classGameCount,
      liveLessonCount,
    }),
  }

  return NextResponse.json({
    // coTaught flag lets the UI badge classes the teacher co-teaches (vs owns).
    classrooms: classrooms.map((c) => ({ ...c, coTaught: c.teacherId !== teacherId })),
    stats: {
      totalClassrooms: classrooms.length,
      totalStudents,
      /** How many of totalStudents are demo-class sample students. */
      sampleStudents,
      needsAttentionCount: needsAttention.length,
    },
    demoClassId: [...demoClassIds][0] ?? null,
    // IDs are included so the dashboard can link each row straight to the place
    // a teacher acts on it, rather than making them navigate back down the tree.
    recentSubmissions: recentSubmissions.map((s) => ({
      submissionId: s.id,
      isDemo: demoClassIds.has(s.assignment.classroomId),
      studentId: s.student.id,
      studentName: s.student.name || s.student.email,
      classroomId: s.assignment.classroomId,
      assignmentId: s.assignment.id,
      assignmentTitle: s.assignment.title,
      type: s.assignment.type,
      score: s.score !== null ? Math.round((s.score || 0) * 100) : null,
      feedback: s.feedback,
      completedAt: s.completedAt,
    })),
    // Past ones stay only while a student still owes them.
    upcomingAssignments: upcomingAssignments.filter((a) => !a.dueDate || a.dueDate >= now || stillOwed.has(a.id)).slice(0, 10).map((a) => ({
      id: a.id,
      title: a.title,
      isDemo: demoClassIds.has(a.classroom.id),
      classroomId: a.classroom.id,
      classroom: a.classroom.name,
      dueDate: a.dueDate,
      totalStudents: a._count.submissions,
      completedCount: a.submissions.length,
      isOverdue: stillOwed.has(a.id),
    })),
    upcomingCompetitions: upcomingCompetitions.map((c) => ({
      ...c,
      isDemo: demoClassIds.has(c.classroomId),
      topicTitle: topicLabel(c.topicSlug, competitionTopicTitles),
    })),
    needsAttention: needsAttention.map((n) => ({ ...n, isDemo: demoClassIds.has(n.classroomId) })),
    gettingStarted,
  })
  } catch (error) {
    console.error('[GET /api/teacher/dashboard]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
