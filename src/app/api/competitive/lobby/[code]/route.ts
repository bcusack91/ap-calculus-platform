import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { normalizeLobbyCode } from '@/lib/lobby-codes'
import { removedPlayers, removedResponse } from '@/lib/lobby-removal'
import { studentPublicName, PUBLIC_NAME_SELECT } from '@/lib/display-name'

// GET lobby state (poll endpoint) — both players + current match summary
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ code: string }> }
) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const userId = session.user.id

  const { code: rawCode } = await params
  const code = normalizeLobbyCode(rawCode)
  if (!code) return NextResponse.json({ error: 'Invalid code' }, { status: 400 })

  const lobby = await prisma.competitiveLobby.findUnique({
    where: { code },
    include: {
      host: { select: { id: true, ...PUBLIC_NAME_SELECT } },
      guest: { select: { id: true, ...PUBLIC_NAME_SELECT } },
    },
  })
  if (!lobby) return NextResponse.json({ error: 'Lobby not found' }, { status: 404 })

  if (lobby.hostId !== userId && lobby.guestId !== userId) {
    if (lobby.removedUserIds.includes(userId)) return removedResponse()
    return NextResponse.json({ error: 'Not a participant' }, { status: 403 })
  }

  // Heartbeat: the host's room page polls this endpoint, so "host is here" is
  // exactly "the host recently hit this route". The open-lobby sweep closes
  // public lobbies whose host hasn't been seen for 10 minutes. Throttled to
  // one write per 30s so the 2.5s poll doesn't write on every tick.
  if (
    lobby.hostId === userId &&
    lobby.status === 'WAITING' &&
    Date.now() - lobby.hostLastSeenAt.getTime() > 30_000
  ) {
    await prisma.competitiveLobby.update({
      where: { id: lobby.id },
      data: { hostLastSeenAt: new Date() },
    })
  }

  let currentMatch: {
    id: string
    status: string
    winnerId: string | null
    player1Id: string
    player2Id: string
    player1Score: number
    player2Score: number
    topicSlug: string
    gameMode: string
    completedAt: Date | null
  } | null = null
  if (lobby.currentMatchId) {
    const m = await prisma.competitiveMatch.findUnique({
      where: { id: lobby.currentMatchId },
      select: {
        id: true,
        status: true,
        winnerId: true,
        player1Id: true,
        player2Id: true,
        player1Score: true,
        player2Score: true,
        topicSlug: true,
        gameMode: true,
        completedAt: true,
      },
    })
    if (m) currentMatch = { ...m, status: String(m.status), gameMode: String(m.gameMode) }
  }

  return NextResponse.json({
    code: lobby.code,
    status: lobby.status,
    isPublic: lobby.isPublic,
    topicSlug: lobby.topicSlug,
    gameMode: lobby.gameMode,
    difficulty: lobby.difficulty,
    youAreHost: lobby.hostId === userId,
    // Alias or first name only, never a last name; no profile photos (W3).
    host: lobby.host ? { id: lobby.host.id, name: studentPublicName(lobby.host), image: null } : null,
    guest: lobby.guest ? { id: lobby.guest.id, name: studentPublicName(lobby.guest), image: null } : null,
    ...(lobby.hostId === userId ? { removed: await removedPlayers(lobby.removedUserIds) } : {}),
    currentMatch,
    lastMatchId: lobby.lastMatchId,
    closedAt: lobby.closedAt,
  })
}
