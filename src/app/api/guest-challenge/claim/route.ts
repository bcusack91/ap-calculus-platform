import { NextResponse, after } from 'next/server'
import { notifyChallengeCompleted } from '@/lib/social-notify/server'
import { auth } from '@/lib/auth'
import { claimGuestPlays, currentGuestKeyHash } from '@/lib/guest-challenge/server'

/**
 * POST /api/guest-challenge/claim   (signed in)
 * Moves this browser's finished guest challenge plays into the account that
 * just signed up (or in), like video lessons import guest progress. Each
 * result becomes the user's attempt at that challenge, UNRATED because they
 * had no account when they played. Returns where each result now lives.
 */
export async function POST() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const keyHash = await currentGuestKeyHash()
  if (!keyHash) return NextResponse.json({ claimed: [] })
  const claimed = await claimGuestPlays(session.user.id, keyHash)
  after(async () => {
    for (const r of claimed) if (r.challengeId && r.target !== 'discard') await notifyChallengeCompleted(r.challengeId)
  })
  return NextResponse.json({ claimed })
}
