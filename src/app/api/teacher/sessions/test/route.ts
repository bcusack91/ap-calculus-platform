import { NextRequest, NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/auth-guard'
import { prisma } from '@/lib/prisma'
import { createSchema, firstIssue, planStarts } from '@/lib/scheduled-sessions/validate'
import { sendTestInvite } from '@/lib/scheduled-sessions/server'

/** POST: email the invite for an unsaved session to the admin only. Saves nothing. */
export async function POST(req: NextRequest) {
  const gate = await requireAdmin()
  if ('error' in gate) return gate.error
  const parsed = createSchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return NextResponse.json({ error: firstIssue(parsed.error) }, { status: 400 })
  const plan = planStarts(parsed.data)
  if ('error' in plan) return NextResponse.json({ error: plan.error }, { status: 400 })
  const [me, classroom] = await Promise.all([
    prisma.user.findUnique({ where: { id: gate.user.id }, select: { name: true, email: true } }),
    prisma.classroom.findFirst({ where: { id: parsed.data.classroomId, teacherId: gate.user.id }, select: { name: true } }),
  ])
  if (!me?.email || !classroom) return NextResponse.json({ error: 'That class was not found.' }, { status: 404 })
  if (!process.env.RESEND_API_KEY) return NextResponse.json({ error: 'Email is not set up on this server, so the test was not sent.' }, { status: 503 })
  try {
    await sendTestInvite({
      teacher: { name: me.name, email: me.email },
      className: classroom.name,
      title: parsed.data.title,
      note: parsed.data.note,
      starts: plan.starts,
      durationMin: parsed.data.durationMin,
      timeZone: parsed.data.timeZone,
    })
  } catch {
    return NextResponse.json({ error: 'The test email could not be sent. Please try again.' }, { status: 502 })
  }
  return NextResponse.json({ ok: true, to: me.email })
}
