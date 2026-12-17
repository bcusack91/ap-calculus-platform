import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { normalizeTeacherLobbyCode } from '@/lib/teacher-lobby'
import { removedResponse } from '@/lib/lobby-removal'
import { requirePlayableName } from '@/lib/name-gate-server'

// POST /api/teacher/lobby/join — student joins via 6-char code, or by opening
// the lobby's own link ({ lobbyId }, an unguessable id).
export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const userId = session.user.id
  // W3: a flagged/inappropriate public name must be changed before playing.
  const nameGate = await requirePlayableName(userId)
  if (nameGate) return nameGate

  const body = await req.json().catch(() => ({}))
  const linkId = typeof body?.lobbyId === 'string' ? body.lobbyId : ''
  const code = normalizeTeacherLobbyCode(typeof body?.code === 'string' ? body.code : '')
  if (!linkId && !code) return NextResponse.json({ error: 'Invalid code' }, { status: 400 })

  const lobby = await prisma.teacherLobby.findUnique({
    where: linkId ? { id: linkId } : { joinCode: code },
    include: { participants: { select: { userId: true } } },
  })
  if (!lobby) return NextResponse.json({ error: 'Lobby not found' }, { status: 404 })
  if (lobby.status === 'CLOSED') {
    return NextResponse.json({ error: 'Lobby is closed' }, { status: 400 })
  }

  // Already in lobby? idempotent
  if (lobby.participants.some(p => p.userId === userId)) {
    return NextResponse.json({ lobbyId: lobby.id, alreadyJoined: true })
  }

  if (lobby.removedUserIds.includes(userId)) return removedResponse()

  // Don't allow joining once teams are running
  if (lobby.status !== 'OPEN') {
    return NextResponse.json({ error: 'Lobby is no longer accepting joiners' }, { status: 400 })
  }

  // Student-hosted open lobbies die with their host: 10 quiet minutes closes
  // the lobby at the door. Teacher lobbies are exempt — a teacher may prep a
  // lobby well before class without keeping the tab open.
  if (
    lobby.studentHosted &&
    lobby.isPublic &&
    Date.now() - lobby.hostLastSeenAt.getTime() > 10 * 60 * 1000
  ) {
    await prisma.teacherLobby.update({
      where: { id: lobby.id },
      data: { status: 'CLOSED', closedAt: new Date() },
    })
    return NextResponse.json({ error: 'That lobby has closed — its host left' }, { status: 410 })
  }

  // Snapshot the student's overall MMR at join time
  const profile = await prisma.competitiveProfile.findUnique({
    where: { userId },
    select: { overallMMR: true },
  })
  const mmr = profile?.overallMMR ?? 1000

  // Seat the player under the lobby's row lock (the start route takes it too).
  // Two people joining at once could both see the last free seat, and a 2v2
  // with five players can never start; a join during Start landed a player in
  // a running match with no team.
  const seat = await prisma.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM "TeacherLobby" WHERE id = ${lobby.id} FOR UPDATE`
    const now = await tx.teacherLobby.findUnique({
      where: { id: lobby.id },
      select: { status: true, maxPlayers: true, removedUserIds: true, participants: { select: { userId: true } } },
    })
    if (!now) return 'gone' as const
    if (now.participants.some((p) => p.userId === userId)) return 'already' as const
    if (now.removedUserIds.includes(userId)) return 'removed' as const
    if (now.status !== 'OPEN') return 'started' as const
    // Open lobbies advertise a capacity (2v2 = 4, FFA = up to 8). Teacher
    // lobbies set no maxPlayers and are unaffected.
    if (now.maxPlayers && now.participants.length >= now.maxPlayers) return 'full' as const
    await tx.teacherLobbyParticipant.create({ data: { lobbyId: lobby.id, userId, mmrAtJoin: mmr } })
    return 'seated' as const
  })
  if (seat === 'gone') return NextResponse.json({ error: 'Lobby not found' }, { status: 404 })
  if (seat === 'removed') return removedResponse()
  if (seat === 'started') return NextResponse.json({ error: 'Lobby is no longer accepting joiners' }, { status: 400 })
  if (seat === 'full') return NextResponse.json({ error: 'Lobby is full' }, { status: 400 })
  return NextResponse.json({ lobbyId: lobby.id, ...(seat === 'already' ? { alreadyJoined: true } : {}) })
}

// DELETE — student leaves the lobby (only while OPEN)
export async function DELETE(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const url = new URL(req.url)
  const lobbyId = url.searchParams.get('lobbyId')
  if (!lobbyId) return NextResponse.json({ error: 'lobbyId required' }, { status: 400 })

  const userId = session.user.id
  const left = await prisma.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM "TeacherLobby" WHERE id = ${lobbyId} FOR UPDATE`
    const lobby = await tx.teacherLobby.findUnique({ where: { id: lobbyId }, select: { status: true } })
    if (!lobby) return 'gone' as const
    if (lobby.status !== 'OPEN') return 'started' as const
    await tx.teacherLobbyParticipant.deleteMany({ where: { lobbyId, userId } })
    return 'left' as const
  })
  if (left === 'gone') return NextResponse.json({ error: 'Not found' }, { status: 404 })
  if (left === 'started') return NextResponse.json({ error: 'Cannot leave once started' }, { status: 400 })
  return NextResponse.json({ ok: true })
}
