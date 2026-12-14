import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { nameChangeRequired, studentPublicName, PUBLIC_NAME_SELECT, type NameChangeStatus } from '@/lib/display-name'

/**
 * Forced-rename gate (owner rule 2026-12-14): a student whose public name
 * (approved alias, else first name) fails the name filter, or whose name or
 * alias was flagged, must choose a new display name before playing any
 * competitive mode: queue, lobbies, async challenges, class pool, squads.
 *
 * Every competitive ENTRY route calls requirePlayableName(userId) and returns
 * the response when it is non-null. The client shows NameChangeGate on the
 * NAME_CHANGE_REQUIRED code.
 */
export const NAME_CHANGE_REQUIRED = 'NAME_CHANGE_REQUIRED' as const

export async function nameStatusForUser(userId: string): Promise<NameChangeStatus> {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: PUBLIC_NAME_SELECT })
  return nameChangeRequired(user)
}

/** null when the user may play; otherwise a 403 response to return as-is. */
export async function requirePlayableName(userId: string | null | undefined): Promise<NextResponse | null> {
  if (!userId) return null // guests play from challenge links (owner decision 6)
  const status = await nameStatusForUser(userId)
  if (!status.required) return null
  return NextResponse.json(
    {
      error: 'Choose a new display name before playing.',
      code: NAME_CHANGE_REQUIRED,
      reason: status.reason,
    },
    { status: 403 },
  )
}

/** Same gate for callers that only have the session email. */
export async function requirePlayableNameByEmail(email: string | null | undefined): Promise<NextResponse | null> {
  if (!email) return null
  const user = await prisma.user.findUnique({ where: { email }, select: { id: true } })
  return requirePlayableName(user?.id)
}

/** The peer-visible name for a user id (alias, else first name; "Student" for under-13). */
export async function publicNameForUser(userId: string, fallback = 'Student'): Promise<string> {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: PUBLIC_NAME_SELECT })
  return studentPublicName(user, fallback)
}
