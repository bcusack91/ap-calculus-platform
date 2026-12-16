import { NextRequest, NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/auth-guard'
import { prisma } from '@/lib/prisma'
import { createSchema, firstIssue, planStarts } from '@/lib/scheduled-sessions/validate'
import { listHostClasses, listHostSessions, listOwedCancellations, sendSeriesEmails } from '@/lib/scheduled-sessions/server'

export const dynamic = 'force-dynamic'
// Invites go out one at a time inside the request.
export const maxDuration = 60

/** GET: the admin's sessions and the classes they can invite from. */
export async function GET() {
  const gate = await requireAdmin()
  if ('error' in gate) return gate.error
  const [sessions, classes, owed] = await Promise.all([listHostSessions(gate.user.id), listHostClasses(gate.user.id), listOwedCancellations(gate.user.id)])
  return NextResponse.json({ sessions, classes, owed, emailOn: !!process.env.RESEND_API_KEY }, { headers: { 'Cache-Control': 'private, no-store' } })
}

/** POST: save a session (or weekly series) and send its invites. */
export async function POST(req: NextRequest) {
  const gate = await requireAdmin()
  if ('error' in gate) return gate.error
  const parsed = createSchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return NextResponse.json({ error: firstIssue(parsed.error) }, { status: 400 })
  const input = parsed.data
  const plan = planStarts(input)
  if ('error' in plan) return NextResponse.json({ error: plan.error }, { status: 400 })

  const userIds = [...new Set(input.userIds)]
  const [classroom, members] = await Promise.all([
    prisma.classroom.findFirst({ where: { id: input.classroomId, teacherId: gate.user.id, isActive: true, isDemo: false }, select: { id: true } }),
    prisma.classroomMember.count({ where: { classroomId: input.classroomId, isActive: true, userId: { in: userIds }, user: { isDemo: false } } }),
  ])
  if (!classroom) return NextResponse.json({ error: 'That class was not found.' }, { status: 404 })
  if (members !== userIds.length) return NextResponse.json({ error: 'Someone you picked is no longer in this class. Reload and try again.' }, { status: 400 })

  const seriesId = crypto.randomUUID()
  const rows = plan.starts.map((startsAt) => ({
    id: crypto.randomUUID(),
    seriesId,
    classroomId: classroom.id,
    teacherId: gate.user.id,
    title: input.title,
    note: input.note,
    startsAt,
    originalStartsAt: startsAt,
    durationMin: input.durationMin,
    timeZone: input.timeZone,
    meetingUrl: input.meetingUrl,
  }))
  await prisma.$transaction([
    prisma.scheduledSession.createMany({ data: rows }),
    prisma.scheduledSessionInvite.createMany({ data: rows.flatMap((r) => userIds.map((userId) => ({ sessionId: r.id, userId }))) }),
  ])
  const email = await sendSeriesEmails({ seriesId, kind: 'invite', affectedIds: rows.map((r) => r.id), hostCopy: true })
  return NextResponse.json({ ok: true, count: rows.length, email }, { status: 201 })
}
