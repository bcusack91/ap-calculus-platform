import { NextResponse } from 'next/server'
import { requireCronSecret } from '@/lib/cron-auth'
import { runSeasonsCron } from '@/lib/seasons/server'
import { pruneGuestAndSocialData } from '@/lib/guest-challenge/server'

/**
 * Daily seasons job (plan E6): grants each finished season's cosmetic reward,
 * and (only with SEASON_SOFT_RESET=1) soft-resets the ladders of a season
 * that just started. Idempotent (SeasonRun / SeasonReward). Also prunes old
 * unclaimed guest challenge plays and social notifications (W11).
 *
 * vercel.json: { "path": "/api/cron/seasons", "schedule": "30 5 * * *" }
 */
export const maxDuration = 300

export async function GET(request: Request) {
  const unauthorized = requireCronSecret(request)
  if (unauthorized) return unauthorized
  try {
    const seasons = await runSeasonsCron()
    const pruned = await pruneGuestAndSocialData()
    return NextResponse.json({ ok: true, ...seasons, pruned })
  } catch (error) {
    console.error('[cron seasons] failed:', error)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
