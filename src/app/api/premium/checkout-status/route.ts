import { NextResponse } from 'next/server'
import { checkoutIsConfigured } from '@/lib/premium'

/**
 * Is Premium checkout switched on? Client surfaces (navbar Pricing link,
 * upgrade banners, analytics locks) hide every upsell while it is off, since
 * "Upgrade" would only end at a 503 (Plan A13). Stripe keys only change with a
 * redeploy, so the answer is static per build and safe to cache at the edge.
 */
export const dynamic = 'force-static'
export const revalidate = 3600

export function GET() {
  return NextResponse.json({ live: checkoutIsConfigured() })
}
