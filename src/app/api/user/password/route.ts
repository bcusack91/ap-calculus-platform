import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { rateLimit } from '@/lib/rate-limit-v2'

/**
 * POST /api/user/password { currentPassword, newPassword }
 * Change the signed-in user's password. Only for accounts that have one
 * (Google-only accounts sign in with Google and have nothing to change).
 * Same 8-character minimum as signup and reset-password.
 */
const passwordLimiter = rateLimit({ maxRequests: 5, windowMs: 15 * 60 * 1000, prefix: 'pw_change' })

export async function POST(req: NextRequest) {
  const session = await auth()
  const userId = session?.user?.id
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { success } = await passwordLimiter.check(userId)
  if (!success) {
    return NextResponse.json({ error: 'Too many attempts. Please try again later.' }, { status: 429 })
  }

  const body = (await req.json().catch(() => null)) as { currentPassword?: unknown; newPassword?: unknown } | null
  const currentPassword = typeof body?.currentPassword === 'string' ? body.currentPassword : ''
  const newPassword = typeof body?.newPassword === 'string' ? body.newPassword : ''

  const user = await prisma.user.findUnique({ where: { id: userId }, select: { password: true } })
  if (!user?.password) {
    return NextResponse.json(
      { error: 'This account signs in with Google, so it has no password to change.' },
      { status: 400 },
    )
  }
  if (newPassword.length < 8) {
    return NextResponse.json({ error: 'New password must be at least 8 characters.' }, { status: 400 })
  }
  if (newPassword.length > 200) {
    return NextResponse.json({ error: 'New password is too long.' }, { status: 400 })
  }
  const matches = await bcrypt.compare(currentPassword, user.password)
  if (!matches) return NextResponse.json({ error: 'Your current password is not correct.' }, { status: 400 })

  await prisma.user.update({ where: { id: userId }, data: { password: await bcrypt.hash(newPassword, 12) } })
  return NextResponse.json({ ok: true })
}
