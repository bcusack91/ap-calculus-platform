import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdmin } from '@/lib/auth-guard'
import { weeklySelfCheck } from '@/lib/rival/refit-server'

/**
 * GET /api/competitive/rival/self-check (admin only)
 *
 * The AI Rival's weekly self-check (plan E10): per course ladder, the active
 * model's predicted vs actual accuracy and speed per rating band over the
 * last 7 days, and how students are faring against their Rivals. `flags`
 * lists any band off by more than 5 accuracy points (or 25% on time) and
 * any ladder whose students' win rate misses 50–60%.
 */
export async function GET() {
  const guard = await requireAdmin()
  if ('error' in guard) return guard.error
  try {
    return NextResponse.json(await weeklySelfCheck(prisma))
  } catch (error) {
    console.error('[rival/self-check]', error)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
