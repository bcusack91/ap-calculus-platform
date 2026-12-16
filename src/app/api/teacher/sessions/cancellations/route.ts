import { NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/auth-guard'
import { sendOwedCancellations } from '@/lib/scheduled-sessions/server'

export const maxDuration = 60

/** POST: send the cancellation emails that failed or were not reached in time. */
export async function POST() {
  const gate = await requireAdmin()
  if ('error' in gate) return gate.error
  return NextResponse.json({ ok: true, email: await sendOwedCancellations(gate.user.id) })
}
