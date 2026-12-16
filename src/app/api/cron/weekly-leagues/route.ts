import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireCronSecret } from '@/lib/cron-auth'
import { closeFinishedWeeks } from '@/lib/rating/leagues-server'

/**
 * Weekly league reset (plan E3): every Monday just after 00:00 UTC, close
 * last week's league groups, recording each member's final rank and outcome
 * (top 20% promoted, bottom 20% relegated, in groups of five or more). Next week's groups are created
 * lazily as players earn points, using those outcomes for their division.
 * Idempotent: already-closed groups are skipped, so a retry is harmless.
 *
 * Vercel Cron config in vercel.json:
 *   { "path": "/api/cron/weekly-leagues", "schedule": "5 0 * * 1" }
 */
export const maxDuration = 300

export async function GET(request: Request) {
  const unauthorized = requireCronSecret(request)
  if (unauthorized) return unauthorized

  try {
    const result = await closeFinishedWeeks(prisma)
    return NextResponse.json({ ok: true, ...result })
  } catch (error) {
    console.error('[cron/weekly-leagues]', error)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
