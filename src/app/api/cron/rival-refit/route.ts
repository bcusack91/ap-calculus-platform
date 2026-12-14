import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireCronSecret } from '@/lib/cron-auth'
import { refitAllLadders, weeklySelfCheck } from '@/lib/rival/refit-server'

/**
 * Nightly AI Rival refit (plan E10): for every course ladder with recorded
 * match answers in the last 180 days, fit a new versioned RivalModel (made
 * active; older versions kept for rollback) and refresh the learned
 * ItemDifficulty rows. On Mondays it also runs the weekly self-check and
 * logs any flags.
 *
 * Vercel Cron config in vercel.json:
 *   { "path": "/api/cron/rival-refit", "schedule": "15 6 * * *" }
 */
export const maxDuration = 300

export async function GET(request: Request) {
  const unauthorized = requireCronSecret(request)
  if (unauthorized) return unauthorized

  try {
    const now = new Date()
    const results = await refitAllLadders(prisma, now)
    const weekly = now.getUTCDay() === 1 ? await weeklySelfCheck(prisma, now) : null
    if (weekly && weekly.flags.length > 0) console.warn('[cron/rival-refit] self-check flags:', weekly.flags)
    return NextResponse.json({
      ok: true,
      ladders: results.map((r) => ({ ladder: r.ladder, version: r.version, n: r.n, items: r.items, heldOutFlags: r.heldOut?.flags ?? [] })),
      ...(weekly ? { selfCheckFlags: weekly.flags } : {}),
    })
  } catch (error) {
    console.error('[cron/rival-refit]', error)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
