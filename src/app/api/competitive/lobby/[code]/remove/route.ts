import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { normalizeLobbyCode } from '@/lib/lobby-codes'
import { readRemoval } from '@/lib/lobby-removal'
import { sweepStaleMatchById } from '../../../_lib/sweep-stale-matches'

// The host removes the other player from a 1v1 lobby, between matches.
export async function POST(req: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const code = normalizeLobbyCode((await params).code)
  if (!code) return NextResponse.json({ error: 'Invalid code' }, { status: 400 })
  const removal = await readRemoval(req)
  if (!removal) return NextResponse.json({ error: 'Choose a player to remove.' }, { status: 400 })
  const { userId, letBackIn } = removal

  const lobby = await prisma.competitiveLobby.findUnique({ where: { code } })
  if (!lobby) return NextResponse.json({ error: 'Lobby not found' }, { status: 404 })
  if (lobby.hostId !== session.user.id) {
    return NextResponse.json({ error: 'Only the host can remove a player' }, { status: 403 })
  }
  // An abandoned match must not keep the player in the room.
  if (lobby.status === 'IN_MATCH' && lobby.currentMatchId) await sweepStaleMatchById(lobby.currentMatchId)

  // Same row lock as starting a match.
  const error = await prisma.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM "CompetitiveLobby" WHERE id = ${lobby.id} FOR UPDATE`
    const now = await tx.competitiveLobby.findUnique({
      where: { id: lobby.id },
      select: { status: true, guestId: true, currentMatchId: true, removedUserIds: true },
    })
    if (!now || now.status === 'CLOSED') return 'This lobby has closed.'
    const others = now.removedUserIds.filter((u) => u !== userId)
    if (letBackIn) {
      await tx.competitiveLobby.update({ where: { id: lobby.id }, data: { removedUserIds: others } })
      return null
    }
    if (now.guestId !== userId) return 'That player has already left.'
    if (now.status === 'IN_MATCH' && now.currentMatchId) {
      const match = await tx.competitiveMatch.findUnique({ where: { id: now.currentMatchId }, select: { status: true } })
      if (match?.status === 'IN_PROGRESS') return 'You can remove a player once this match ends.'
    }
    await tx.competitiveLobby.update({
      where: { id: lobby.id },
      data: { guestId: null, removedUserIds: [...others, userId] },
    })
    return null
  })
  if (error) return NextResponse.json({ error }, { status: 409 })
  return NextResponse.json({ ok: true })
}
