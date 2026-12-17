import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { studentPublicName, PUBLIC_NAME_SELECT } from '@/lib/display-name'

/**
 * A lobby host removing a player. Someone removed cannot come back through the
 * link, the code or the open-lobby list until the host lets them back in.
 */
export const REMOVED_CODE = 'REMOVED'

/** What a removed player gets from the room and from every way of joining it. */
export function removedResponse() {
  return NextResponse.json({ error: 'The host removed you from this lobby.', code: REMOVED_CODE }, { status: 403 })
}

/** The host's "Removed" list: alias or first name only, like the rest of the room. */
export async function removedPlayers(ids: string[]): Promise<Array<{ id: string; name: string }>> {
  if (ids.length === 0) return []
  const users = await prisma.user.findMany({ where: { id: { in: ids } }, select: { id: true, ...PUBLIC_NAME_SELECT } })
  return users.map((u) => ({ id: u.id, name: studentPublicName(u) }))
}

/** Body of both remove routes: { userId } removes, { userId, letBackIn: true } undoes it. */
export async function readRemoval(req: Request): Promise<{ userId: string; letBackIn: boolean } | null> {
  const body = await req.json().catch(() => null)
  const userId = typeof body?.userId === 'string' ? body.userId : ''
  return userId ? { userId, letBackIn: body.letBackIn === true } : null
}
