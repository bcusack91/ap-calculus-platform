import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import SessionsManager from '@/components/sessions/SessionsManager'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Sessions | Teacher', robots: { index: false } }

/**
 * /teacher/sessions: schedule sessions and send calendar invites. Admin
 * account only for now (owner decision 2026-12-15); the APIs check it too.
 * ?new=1 opens the form, ?class=<id> picks the class.
 */
export default async function TeacherSessionsPage({ searchParams }: { searchParams: Promise<{ new?: string; class?: string }> }) {
  const session = await auth()
  if (!session?.user?.id) redirect('/auth/signin?callbackUrl=/teacher/sessions')
  const user = await prisma.user.findUnique({ where: { id: session.user.id }, select: { role: true } })
  if (user?.role !== 'ADMIN') redirect('/teacher')
  const sp = await searchParams
  return <SessionsManager openNew={sp.new === '1'} initialClassId={sp.class ?? null} />
}
