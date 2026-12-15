import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { endOf, getSessionForUser, studentSessionWhere } from '@/lib/scheduled-sessions/server'

export const dynamic = 'force-dynamic'

type Ctx = { params: Promise<{ id: string }> }

/** GET: one session, for its teacher or a student who is on it. */
export async function GET(_req: NextRequest, { params }: Ctx) {
  const session = await auth()
  const userId = session?.user?.id
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await params
  const detail = await getSessionForUser(id, userId)
  if (!detail) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json({ session: detail }, { headers: { 'Cache-Control': 'private, no-store' } })
}

const replySchema = z.object({ reply: z.enum(['YES', 'NO']), all: z.boolean().optional() }).strict()

/** POST: "I'll be there" / "I can't make it", for this session or it and every later one. */
export async function POST(req: NextRequest, { params }: Ctx) {
  const session = await auth()
  const userId = session?.user?.id
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const parsed = replySchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return NextResponse.json({ error: 'Choose yes or no.' }, { status: 400 })
  const { id } = await params
  const row = await prisma.scheduledSession.findFirst({ where: { id, status: 'SCHEDULED', ...studentSessionWhere(userId) } })
  if (!row) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  if (endOf(row) <= new Date()) return NextResponse.json({ error: 'This session is over.' }, { status: 400 })
  await prisma.scheduledSessionInvite.updateMany({
    where: {
      userId,
      removedAt: null,
      session: parsed.data.all ? { seriesId: row.seriesId, status: 'SCHEDULED', startsAt: { gte: row.startsAt } } : { id: row.id },
    },
    data: { reply: parsed.data.reply, repliedAt: new Date() },
  })
  return NextResponse.json({ ok: true, reply: parsed.data.reply })
}
