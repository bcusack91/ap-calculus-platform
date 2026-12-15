import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { endOf, studentSessionWhere } from '@/lib/scheduled-sessions/server'

export const dynamic = 'force-dynamic'

/** GET: the user's next session within a week, for the dashboard strip. */
export async function GET() {
  const session = await auth()
  const userId = session?.user?.id
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const now = new Date()
  const rows = await prisma.scheduledSession.findMany({
    where: {
      status: 'SCHEDULED',
      // Sessions last up to 8 hours, so one that is running now still counts.
      startsAt: { gt: new Date(now.getTime() - 8 * 3_600_000), lt: new Date(now.getTime() + 7 * 86_400_000) },
      OR: [{ teacherId: userId }, studentSessionWhere(userId)],
    },
    orderBy: { startsAt: 'asc' },
    take: 20,
    select: { id: true, title: true, startsAt: true, durationMin: true, invites: { where: { userId }, select: { reply: true } } },
  })
  const next = rows.find((r) => endOf(r) > now)
  return NextResponse.json(
    { session: next ? { id: next.id, title: next.title, startsAt: next.startsAt.toISOString(), needsReply: next.invites.length > 0 && !next.invites[0].reply } : null },
    { headers: { 'Cache-Control': 'private, no-store' } },
  )
}
