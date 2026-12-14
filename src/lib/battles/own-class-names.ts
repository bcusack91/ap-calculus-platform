/**
 * Full student names for a teacher's OWN class in a battle (the allowed
 * exception in owner rule 9: a student's own teacher sees real names in
 * private class views). The only battle file that reads a raw user name.
 *
 * Callers must pass only user ids from a side whose teacherId is the viewer
 * (server.ts buildBattleView checks this). Never used for students, the other
 * teacher, guests or share cards.
 */
import { prisma } from '@/lib/prisma'

export async function ownClassFullNames(userIds: string[]): Promise<Map<string, string>> {
  if (userIds.length === 0) return new Map()
  const rows = await prisma.user.findMany({
    where: { id: { in: userIds } },
    select: { id: true, name: true, email: true },
  })
  return new Map(rows.map((u) => [u.id, u.name?.trim() || u.email?.split('@')[0] || 'Student']))
}
