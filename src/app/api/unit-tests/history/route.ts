import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

/**
 * GET /api/unit-tests/history?courseSlug= : the versions this student has
 * taken in a course, so the page can offer a new one first and label repeats.
 * Signed out: an empty list (the page then keeps its own record in the browser).
 */
export async function GET(req: NextRequest) {
  const session = await auth()
  const viewer = session?.user?.id
  if (!viewer) return NextResponse.json({ viewer: null, taken: [] })
  const courseSlug = (req.nextUrl.searchParams.get('courseSlug') ?? '').slice(0, 100)
  if (!courseSlug) return NextResponse.json({ error: 'courseSlug is required' }, { status: 400 })
  const rows = await prisma.unitTestAttempt.findMany({
    where: { userId: viewer, courseSlug },
    select: { unitId: true, variant: true, layout: true, stems: true, percentage: true, completedAt: true },
    orderBy: { completedAt: 'desc' },
    take: 500,
  })
  return NextResponse.json({ viewer, taken: rows.map((r) => ({ ...r, completedAt: r.completedAt.toISOString() })) })
}
