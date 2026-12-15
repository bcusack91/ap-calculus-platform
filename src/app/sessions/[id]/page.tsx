import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { getSessionForUser } from '@/lib/scheduled-sessions/server'
import SessionView from '@/components/sessions/SessionView'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Your session', robots: { index: false, follow: false } }

/**
 * /sessions/[id]: where a calendar invite leads. Shows the time, the way in,
 * and Yes/No. Only the teacher and students on the session can open it.
 */
export default async function SessionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const session = await auth()
  if (!session?.user?.id) redirect(`/auth/signin?callbackUrl=${encodeURIComponent(`/sessions/${id}`)}`)
  const detail = await getSessionForUser(id, session.user.id)
  return <SessionView initial={detail} />
}
