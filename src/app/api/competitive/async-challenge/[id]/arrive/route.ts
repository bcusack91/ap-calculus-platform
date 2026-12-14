import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { unlockCompetitiveViaChallenge } from '@/lib/guest-challenge/server'

/**
 * POST /api/competitive/async-challenge/[id]/arrive   (signed in)
 * A player who opens someone else's challenge link skips the competitive
 * unlock gate (plan E1): their profile is marked unlocked, as accepting an
 * old-style challenge link always did. Idempotent.
 */
export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await params
  const c = await prisma.asyncChallenge.findUnique({ where: { id }, select: { challengerId: true } })
  if (!c) return NextResponse.json({ error: 'Challenge not found' }, { status: 404 })
  if (c.challengerId === session.user.id) return NextResponse.json({ unlocked: false })
  await unlockCompetitiveViaChallenge(session.user.id)
  return NextResponse.json({ unlocked: true })
}
