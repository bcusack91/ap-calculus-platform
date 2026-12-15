import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { requireAdmin } from '@/lib/auth-guard'
import { prisma } from '@/lib/prisma'
import { sendSeriesEmails } from '@/lib/scheduled-sessions/server'

export const maxDuration = 60

const bodySchema = z
  .object({
    action: z.enum(['add', 'remove', 'resend']),
    userIds: z.array(z.string().min(1).max(64)).min(1).max(200),
  })
  .strict()

/**
 * POST: add students, take them off, or send their invite again. Applies to
 * this session and every later one in its series, so each student's calendar
 * holds one consistent run of sessions.
 */
export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const gate = await requireAdmin()
  if ('error' in gate) return gate.error
  const { id } = await params
  const parsed = bodySchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return NextResponse.json({ error: 'Choose at least one student.' }, { status: 400 })
  const { action } = parsed.data
  const userIds = [...new Set(parsed.data.userIds)]

  const row = await prisma.scheduledSession.findFirst({ where: { id, teacherId: gate.user.id, status: 'SCHEDULED' } })
  if (!row) return NextResponse.json({ error: 'That session was not found.' }, { status: 404 })
  const targets = await prisma.scheduledSession.findMany({
    where: { seriesId: row.seriesId, status: 'SCHEDULED', startsAt: { gte: row.startsAt, gt: new Date() } },
    select: { id: true },
  })
  const ids = targets.map((t) => t.id)
  if (ids.length === 0) return NextResponse.json({ error: 'That session has already started.' }, { status: 400 })
  const bump = prisma.scheduledSession.updateMany({ where: { seriesId: row.seriesId }, data: { sequence: { increment: 1 } } })

  if (action === 'add') {
    const members = await prisma.classroomMember.count({ where: { classroomId: row.classroomId, isActive: true, userId: { in: userIds }, user: { isDemo: false } } })
    if (members !== userIds.length) return NextResponse.json({ error: 'Someone you picked is not in this class.' }, { status: 400 })
    await prisma.$transaction([
      prisma.scheduledSessionInvite.updateMany({
        where: { sessionId: { in: ids }, userId: { in: userIds }, removedAt: { not: null } },
        data: { removedAt: null, reply: null, repliedAt: null, emailStatus: 'PENDING' },
      }),
      prisma.scheduledSessionInvite.createMany({
        data: ids.flatMap((sessionId) => userIds.map((userId) => ({ sessionId, userId }))),
        skipDuplicates: true,
      }),
      bump,
    ])
    const email = await sendSeriesEmails({ seriesId: row.seriesId, kind: 'invite', affectedIds: ids, userIds, hostCopy: false })
    return NextResponse.json({ ok: true, email })
  }

  if (action === 'remove') {
    const invited = await prisma.scheduledSessionInvite.findMany({
      where: { sessionId: { in: ids }, userId: { in: userIds }, removedAt: null },
      distinct: ['userId'],
      select: { userId: true },
    })
    if (invited.length === 0) return NextResponse.json({ error: 'They are not on this session.' }, { status: 400 })
    await prisma.$transaction([
      prisma.scheduledSessionInvite.updateMany({ where: { sessionId: { in: ids }, userId: { in: userIds } }, data: { removedAt: new Date(), reply: null, repliedAt: null } }),
      bump,
    ])
    const email = await sendSeriesEmails({ seriesId: row.seriesId, kind: 'cancel', affectedIds: ids, userIds: invited.map((i) => i.userId), hostCopy: false })
    return NextResponse.json({ ok: true, email })
  }

  const invited = await prisma.scheduledSessionInvite.findMany({
    where: { sessionId: { in: ids }, userId: { in: userIds }, removedAt: null },
    distinct: ['userId'],
    select: { userId: true },
  })
  if (invited.length === 0) return NextResponse.json({ error: 'They are not on this session.' }, { status: 400 })
  const email = await sendSeriesEmails({ seriesId: row.seriesId, kind: 'invite', affectedIds: ids, userIds: invited.map((i) => i.userId), hostCopy: false })
  return NextResponse.json({ ok: true, email })
}
