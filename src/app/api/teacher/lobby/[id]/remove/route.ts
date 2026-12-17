import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireLobbyHost } from '@/lib/teacher-auth'
import { readRemoval } from '@/lib/lobby-removal'

interface Ctx { params: Promise<{ id: string }> }

// POST /api/teacher/lobby/[id]/remove — the host (a teacher, or the student
// hosting an open lobby) removes a player before the match starts.
export async function POST(req: NextRequest, { params }: Ctx) {
  const { id } = await params
  const result = await requireLobbyHost(id)
  if ('error' in result) return result.error
  const removal = await readRemoval(req)
  if (!removal) return NextResponse.json({ error: 'Choose a player to remove.' }, { status: 400 })
  const { userId, letBackIn } = removal
  if (userId === result.lobby.teacherId) {
    return NextResponse.json({ error: 'You are the host. Close the lobby instead.' }, { status: 400 })
  }

  // Same row lock as joining and starting, so a player is never pulled out of
  // a match that began a moment ago.
  const error = await prisma.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM "TeacherLobby" WHERE id = ${id} FOR UPDATE`
    const now = await tx.teacherLobby.findUnique({
      where: { id },
      select: { status: true, removedUserIds: true, participants: { select: { userId: true } } },
    })
    if (!now || now.status !== 'OPEN') return 'Players can only be removed before the match starts.'
    const others = now.removedUserIds.filter((u) => u !== userId)
    if (letBackIn) {
      await tx.teacherLobby.update({ where: { id }, data: { removedUserIds: others } })
      return null
    }
    if (!now.participants.some((p) => p.userId === userId)) return 'That player has already left.'
    await tx.teacherLobbyParticipant.deleteMany({ where: { lobbyId: id, userId } })
    await tx.teacherLobby.update({ where: { id }, data: { removedUserIds: [...others, userId] } })
    return null
  })
  if (error) return NextResponse.json({ error }, { status: 409 })
  return NextResponse.json({ ok: true })
}
