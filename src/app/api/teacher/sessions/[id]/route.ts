import { NextRequest, NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/auth-guard'
import { prisma } from '@/lib/prisma'
import { firstIssue, updateSchema } from '@/lib/scheduled-sessions/validate'
import { localParts, zonedToUtc } from '@/lib/scheduled-sessions/time'
import { endOf, sendSeriesEmails } from '@/lib/scheduled-sessions/server'

export const maxDuration = 60

type Ctx = { params: Promise<{ id: string }> }

/** The sessions a change applies to: this one, or it and every later one. */
async function loadTargets(id: string, teacherId: string, scope: 'one' | 'upcoming') {
  const row = await prisma.scheduledSession.findFirst({ where: { id, teacherId, status: 'SCHEDULED' } })
  if (!row) return { error: NextResponse.json({ error: 'That session was not found.' }, { status: 404 }) }
  if (endOf(row) <= new Date()) return { error: NextResponse.json({ error: 'That session is already over.' }, { status: 400 }) }
  const later = scope === 'upcoming'
    ? await prisma.scheduledSession.findMany({
        where: { seriesId: row.seriesId, status: 'SCHEDULED', startsAt: { gt: row.startsAt } },
        orderBy: { startsAt: 'asc' },
      })
    : []
  return { row, targets: [row, ...later] }
}

/** PATCH: move or edit, then send the change to everyone on it. */
export async function PATCH(req: NextRequest, { params }: Ctx) {
  const gate = await requireAdmin()
  if ('error' in gate) return gate.error
  const { id } = await params
  const parsed = updateSchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return NextResponse.json({ error: firstIssue(parsed.error) }, { status: 400 })
  const input = parsed.data
  const found = await loadTargets(id, gate.user.id, input.scope)
  if (found.error) return found.error
  const { row, targets } = found

  // The series keeps the zone its invites were built in; the times typed in
  // the form are read in the zone the form showed.
  const changes = targets.map((t) => {
    const date = targets.length === 1 || input.scope === 'one' ? input.date : localParts(t.startsAt, input.timeZone).date
    return { old: t, startsAt: zonedToUtc(date, input.time, input.timeZone) }
  })
  const moved = changes.filter((c) => c.startsAt.getTime() !== c.old.startsAt.getTime())
  if (moved.some((c) => c.startsAt <= new Date())) return NextResponse.json({ error: 'That time has already passed.' }, { status: 400 })
  const changed = changes.filter(
    (c) =>
      c.startsAt.getTime() !== c.old.startsAt.getTime() ||
      c.old.title !== input.title || c.old.note !== input.note ||
      c.old.durationMin !== input.durationMin || c.old.meetingUrl !== input.meetingUrl,
  )
  if (changed.length === 0) return NextResponse.json({ error: 'Nothing was changed.' }, { status: 400 })
  // The meeting link lives on the session page, not in the invite, so a new
  // link alone needs no email.
  const calendarChanged = changed.some(
    (c) =>
      c.startsAt.getTime() !== c.old.startsAt.getTime() ||
      c.old.title !== input.title || c.old.note !== input.note || c.old.durationMin !== input.durationMin,
  )

  await prisma.$transaction([
    ...changed.map((c) =>
      prisma.scheduledSession.update({
        where: { id: c.old.id },
        data: { startsAt: c.startsAt, title: input.title, note: input.note, durationMin: input.durationMin, meetingUrl: input.meetingUrl },
      }),
    ),
    // A yes to the old time says nothing about the new one.
    prisma.scheduledSessionInvite.updateMany({ where: { sessionId: { in: moved.map((c) => c.old.id) } }, data: { reply: null, repliedAt: null } }),
    ...(calendarChanged ? [prisma.scheduledSession.updateMany({ where: { seriesId: row.seriesId }, data: { sequence: { increment: 1 } } })] : []),
  ])
  if (!calendarChanged) return NextResponse.json({ ok: true, count: changed.length, email: null })
  const email = await sendSeriesEmails({
    seriesId: row.seriesId,
    kind: 'update',
    affectedIds: changed.map((c) => c.old.id),
    one: changed.length === 1,
    hostCopy: true,
  })
  return NextResponse.json({ ok: true, count: changed.length, email })
}

/** DELETE ?scope=one|upcoming: cancel, and take it off everyone's calendar. */
export async function DELETE(req: NextRequest, { params }: Ctx) {
  const gate = await requireAdmin()
  if ('error' in gate) return gate.error
  const { id } = await params
  const scope = req.nextUrl.searchParams.get('scope') === 'upcoming' ? 'upcoming' : 'one'
  const found = await loadTargets(id, gate.user.id, scope)
  if (found.error) return found.error
  const ids = found.targets.map((t) => t.id)
  // Students already taken off a session were told then; don't tell them again.
  const onIt = await prisma.scheduledSessionInvite.findMany({ where: { sessionId: { in: ids }, removedAt: null }, distinct: ['userId'], select: { userId: true } })
  await prisma.$transaction([
    prisma.scheduledSession.updateMany({ where: { id: { in: ids } }, data: { status: 'CANCELLED' } }),
    prisma.scheduledSession.updateMany({ where: { seriesId: found.row.seriesId }, data: { sequence: { increment: 1 } } }),
  ])
  const email = await sendSeriesEmails({
    seriesId: found.row.seriesId,
    kind: 'cancel',
    affectedIds: ids,
    one: ids.length === 1,
    userIds: onIt.map((i) => i.userId),
    hostCopy: true,
  })
  return NextResponse.json({ ok: true, count: ids.length, email })
}
