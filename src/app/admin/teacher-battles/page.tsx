import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import AdminTeacherBattles from '@/components/battles/AdminTeacherBattles'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Teacher directory and battles | Admin' }

/**
 * /admin/teacher-battles: invite codes for the teacher directory (invite-only,
 * owner decision 8) and teacher reports. Middleware gates /admin to ADMIN;
 * re-checked here against the DB (the JWT role can be stale).
 */
export default async function AdminTeacherBattlesPage() {
  const session = await auth()
  if (!session?.user?.id) redirect('/auth/signin?callbackUrl=/admin/teacher-battles')
  const user = await prisma.user.findUnique({ where: { id: session.user.id }, select: { role: true } })
  if (user?.role !== 'ADMIN') redirect('/dashboard')
  return <AdminTeacherBattles />
}
