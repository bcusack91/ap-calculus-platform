import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { seasonStatusForUser } from '@/lib/seasons/server'

/**
 * GET /api/seasons/current
 * Live competitive seasons (plan E6), the next one, and for a signed-in
 * player their match count toward each season's reward.
 */
export async function GET() {
  const session = await auth()
  const userId = session?.user?.id ?? null
  try {
    const status = await seasonStatusForUser(userId)
    return NextResponse.json(status, {
      headers: { 'Cache-Control': userId ? 'private, no-store' : 'public, max-age=300' },
    })
  } catch (err) {
    console.error('[GET /api/seasons/current]', err)
    return NextResponse.json({ active: [], next: null, ownedRewards: [] })
  }
}
