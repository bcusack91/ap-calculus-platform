import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { requireTeacher, requireLobbyHost } from '@/lib/teacher-auth'
import { closeIfTimeIsUp } from '@/lib/lobby-expiry'
import { removedPlayers, removedResponse } from '@/lib/lobby-removal'
import { isImpersonation, isInappropriate } from '@/lib/name-moderation'
import { isStaffRole, studentPublicName, teacherDisplayName, PUBLIC_NAME_SELECT } from '@/lib/display-name'

interface Ctx { params: Promise<{ id: string }> }

// GET — anyone in the lobby (teacher or participant) can read it
export async function GET(_req: NextRequest, { params }: Ctx) {
  const { id } = await params
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const stored = await prisma.teacherLobby.findUnique({
    where: { id },
    // Every player polls this; the ~200-question bank must not be read each time.
    omit: { questionPool: true },
    include: {
      teacher: { select: { id: true, email: true, ...PUBLIC_NAME_SELECT } },
      classroom: { select: { id: true, name: true } },
      participants: {
        orderBy: { joinedAt: 'asc' },
        include: { user: { select: { id: true, email: true, image: true, ...PUBLIC_NAME_SELECT } } },
      },
    },
  })
  if (!stored) return NextResponse.json({ error: 'Lobby not found' }, { status: 404 })
  // A match whose timer has run out is over, whether or not the host clicked End.
  const lobby = await closeIfTimeIsUp(stored)

  const isTeacher = lobby.teacherId === session.user.id
  const isParticipant = lobby.participants.some(p => p.userId === session.user.id)
  if (!isTeacher && !isParticipant) {
    if (lobby.removedUserIds.includes(session.user.id)) return removedResponse()
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  // Heartbeat for student-hosted open lobbies (the 10-minute abandoned-lobby
  // sweep keys off this). Teacher lobbies aren't swept, so no writes for them.
  if (
    isTeacher &&
    lobby.studentHosted &&
    lobby.status === 'OPEN' &&
    Date.now() - lobby.hostLastSeenAt.getTime() > 30_000
  ) {
    await prisma.teacherLobby.update({
      where: { id: lobby.id },
      data: { hostLastSeenAt: new Date() },
    })
  }

  // questionPool (it holds the correct answers) is never read above; students
  // fetch the safe version from /play.
  // Names (W3, owner rule 2026-12-14): the class's own adult teacher sees full
  // names and emails; everyone else (classmates, and student hosts of open
  // lobbies) sees alias / first names only, with no emails or photos.
  const fullView = isTeacher && !lobby.studentHosted && isStaffRole(lobby.teacher.role)
  const userView = (u: typeof lobby.teacher & { image?: string | null }) =>
    fullView
      ? { id: u.id, name: u.name, email: u.email, image: u.image ?? null }
      : { id: u.id, name: studentPublicName(u), email: null, image: null }
  // Only the host sees who was removed.
  const { removedUserIds, ...shared } = lobby
  const safeLobby = {
    ...shared,
    ...(isTeacher ? { removed: await removedPlayers(removedUserIds) } : {}),
    // Strangers can open a public or student-hosted lobby: any role can host one,
    // so the host is named like any player. A class lobby shows its teacher.
    teacher: lobby.teacher.id === session.user.id
      ? { id: lobby.teacher.id, name: lobby.teacher.name, email: fullView ? lobby.teacher.email : null }
      : { id: lobby.teacher.id, name: lobby.isPublic || lobby.studentHosted ? studentPublicName(lobby.teacher) : teacherDisplayName(lobby.teacher), email: null },
    // powerUps is each player's private Chaos inventory (only /play sends it, to its owner).
    participants: lobby.participants.map(({ powerUps: _private, ...p }) => {
      void _private
      return { ...p, user: userView(p.user) }
    }),
  }
  return NextResponse.json({ lobby: safeLobby, isTeacher, serverNow: Date.now() })
}

// PATCH — teacher updates name/topic/numTeams (while OPEN)
export async function PATCH(req: NextRequest, { params }: Ctx) {
  const { id } = await params
  // Host-based guard: teachers for teacher lobbies, the student host for
  // student-hosted open lobbies. See requireLobbyHost.
  const result = await requireLobbyHost(id)
  if ('error' in result) return result.error
  const lobby = result.lobby
  if (lobby.status !== 'OPEN') {
    return NextResponse.json({ error: 'Lobby is not editable' }, { status: 400 })
  }

  const body = await req.json().catch(() => ({}))
  const data: Record<string, unknown> = {}
  if (typeof body.name === 'string') {
    const name = body.name.trim().slice(0, 60)
    // Strangers see a student-hosted lobby's title: same filter as creating one.
    if (lobby.studentHosted && name && (isInappropriate(name) || isImpersonation(name))) {
      return NextResponse.json({ error: 'Please choose a different lobby name.' }, { status: 400 })
    }
    data.name = name || lobby.name
  }
  if (typeof body.gameMode === 'string') data.gameMode = body.gameMode === 'CHAOS' ? 'CHAOS' : 'competitive'
  if (body.chaosIntensity === 'full' || body.chaosIntensity === 'gentle') {
    data.chaosIntensity = body.chaosIntensity
  }
  // A student-hosted lobby was listed as a 2v2 or a race, and its size follows that.
  if (!lobby.studentHosted && typeof body.numTeams === 'number') {
    data.numTeams = Math.max(2, Math.min(8, Math.floor(body.numTeams)))
  }
  if (!lobby.studentHosted && (body.format === 'RACE_FFA' || body.format === null)) {
    data.format = body.format
  }
  if (typeof body.courseSlug === 'string' || body.courseSlug === null) {
    data.courseSlug = body.courseSlug || null
  }
  if (Array.isArray(body.topicSlugs)) {
    data.topicSlugs = (body.topicSlugs as unknown[]).filter(
      (x): x is string => typeof x === 'string' && x.length > 0,
    )
  }
  if (typeof body.durationSec === 'number') {
    data.durationSec = Math.max(60, Math.min(60 * 60, Math.floor(body.durationSec)))
  }

  const updated = await prisma.teacherLobby.update({ where: { id }, data })
  return NextResponse.json({ lobby: updated })
}

// DELETE — teacher deletes lobby (cascades participants)
export async function DELETE(_req: NextRequest, { params }: Ctx) {
  const { id } = await params
  const result = await requireTeacher()
  if ('error' in result && result.error) return result.error

  const lobby = await prisma.teacherLobby.findUnique({ where: { id } })
  if (!lobby) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  if (lobby.teacherId !== result.user!.id) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  await prisma.teacherLobby.delete({ where: { id } })
  return NextResponse.json({ ok: true })
}
