import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { nameChangeRequired, studentPublicName, PUBLIC_NAME_SELECT } from '@/lib/display-name'

/**
 * GET /api/user/name-status: whether the signed-in student must choose a new
 * display name before playing (drives NameChangeGate). Guests: not required.
 */
export async function GET() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ required: false, signedIn: false })
  const user = await prisma.user.findUnique({ where: { id: session.user.id }, select: PUBLIC_NAME_SELECT })
  const status = nameChangeRequired(user)
  return NextResponse.json({
    signedIn: true,
    required: status.required,
    reason: status.required ? status.reason : null,
    publicName: studentPublicName(user),
    alias: user?.alias ?? null,
  })
}
