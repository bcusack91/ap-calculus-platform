import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { autoCloseIfSessionEnded, poolTitles } from '@/lib/class-pool-server'

/**
 * GET /api/competitive/class-pool/open: the class matches open right now in any
 * class the signed-in student is in. Feeds the banner on the dashboard,
 * Assignments and Flashcards pages, so a class that meets in person (no live
 * session on the site) can still join.
 */
export async function GET() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const open = await prisma.classMatchPool.findMany({
    where: {
      status: 'OPEN',
      classroom: { isActive: true, members: { some: { userId: session.user.id, isActive: true } } },
    },
    include: { classroom: { select: { name: true } } },
    orderBy: { createdAt: 'desc' },
    take: 5,
  })
  const pools = []
  for (const { classroom, ...pool } of open) {
    if ((await autoCloseIfSessionEnded(pool)).status !== 'OPEN') continue
    pools.push({ id: pool.id, className: classroom.name, topicTitle: (await poolTitles(pool)).topicTitle, gameMode: pool.gameMode })
  }
  return NextResponse.json({ pools }, { headers: { 'Cache-Control': 'private, no-store' } })
}
