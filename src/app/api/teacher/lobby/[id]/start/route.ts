import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireLobbyHost } from '@/lib/teacher-auth'
import { buildQuestionPool, getCourseEntry } from '@/lib/teacher-lobby-courses'
import { snakeDraftTeams } from '@/lib/teacher-lobby'
import type { Prisma } from '@prisma/client'
import type { MatchTier } from '@/lib/competitive-utils'

interface Ctx { params: Promise<{ id: string }> }

interface LobbyRules { format: string | null; studentHosted: boolean }
interface Seat { id: string; userId: string; team: number | null; mmrAtJoin: number }

/** Why this group cannot start, or null when it can. */
function cannotStart(lobby: LobbyRules, participants: Seat[]): string | null {
  if (participants.length === 0) return 'No participants in lobby.'
  if (lobby.format === 'RACE_FFA') {
    return lobby.studentHosted && participants.length < 2 ? 'Need at least 2 players to start a race.' : null
  }
  if (lobby.studentHosted && lobby.format === 'TEAM_2V2') {
    return participants.length === 4 ? null : `2v2 starts with exactly 4 players (currently ${participants.length}).`
  }
  return participants.some((p) => p.team === null) ? 'Balance teams before starting (some participants have no team).' : null
}

/**
 * Sides are assigned automatically at start for every format but the
 * teacher's classic team game — there is no separate "balance" step for a
 * host to forget.
 *   RACE_FFA  — every player is their own team (an individual leaderboard),
 *               so numTeams becomes the player count. Teacher-hosted or
 *               student-hosted alike; a student race needs 2+ players.
 *   TEAM_2V2  — exactly 4 players, split 2v2 by the same MMR snake-draft the
 *               teacher flow uses, so the ranked ladder still makes casual
 *               teams fair.
 * Returns participant id -> team, or null to keep the teams already set.
 */
async function assignSides(tx: Prisma.TransactionClient, lobby: LobbyRules, participants: Seat[]): Promise<Record<string, number> | null> {
  if (lobby.format === 'RACE_FFA') {
    return Object.fromEntries(participants.map((p, i) => [p.id, i]))
  }
  if (!lobby.studentHosted || lobby.format !== 'TEAM_2V2') return null
  const profiles = await tx.competitiveProfile.findMany({
    where: { userId: { in: participants.map((p) => p.userId) } },
    select: { userId: true, overallMMR: true },
  })
  const mmrByUser = new Map(profiles.map((pr) => [pr.userId, pr.overallMMR]))
  return snakeDraftTeams(participants.map((p) => ({ ...p, mmrAtJoin: mmrByUser.get(p.userId) ?? p.mmrAtJoin })), 2)
}

// POST /api/teacher/lobby/[id]/start — build question pool, set endsAt, mark IN_PROGRESS
export async function POST(_req: NextRequest, { params }: Ctx) {
  const { id } = await params
  // Host-based guard: teachers for teacher lobbies, the student host for
  // student-hosted open lobbies. See requireLobbyHost.
  const result = await requireLobbyHost(id)
  if ('error' in result) return result.error
  const lobby = result.lobby
  if (lobby.status !== 'OPEN') {
    return NextResponse.json({ error: 'Lobby already started' }, { status: 400 })
  }
  if (!lobby.courseSlug) {
    return NextResponse.json(
      { error: 'Choose a course before starting the match.' },
      { status: 400 },
    )
  }
  if (!getCourseEntry(lobby.courseSlug)) {
    return NextResponse.json({ error: `Unsupported course: ${lobby.courseSlug}` }, { status: 400 })
  }
  const problem = cannotStart(lobby, lobby.participants)
  if (problem) return NextResponse.json({ error: problem }, { status: 400 })

  const topicSlugs = Array.isArray(lobby.topicSlugs) ? (lobby.topicSlugs as string[]) : []
  const tier = (['easy', 'medium', 'hard'].includes(lobby.difficulty ?? '')
    ? lobby.difficulty
    : undefined) as MatchTier | undefined
  const pool = await buildQuestionPool(lobby.courseSlug, topicSlugs, 200, tier)
  if (pool.length === 0) {
    return NextResponse.json(
      { error: 'No questions found for the chosen course/topics.' },
      { status: 400 },
    )
  }

  // Everything that starts the match happens under the lobby's row lock, on a
  // fresh read: a second click used to swap the question bank and reset the
  // scores of a match already being played, and a player who joined or left
  // during the question draw ended up on no team (or a missing one).
  const started = await prisma.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM "TeacherLobby" WHERE id = ${id} FOR UPDATE`
    const now = await tx.teacherLobby.findUnique({
      where: { id },
      select: { status: true, participants: { orderBy: { joinedAt: 'asc' }, select: { id: true, userId: true, team: true, mmrAtJoin: true } } },
    })
    if (!now || now.status !== 'OPEN') return { error: 'Lobby already started' }
    const blocked = cannotStart(lobby, now.participants)
    if (blocked) return { error: blocked }

    const sides = await assignSides(tx, lobby, now.participants)
    for (const p of now.participants) {
      await tx.teacherLobbyParticipant.update({
        where: { id: p.id },
        data: { score: 0, questionsAnswered: 0, questionsCorrect: 0, lastQuestionIndex: 0, ...(sides ? { team: sides[p.id] } : {}) },
      })
    }

    const startedAt = new Date()
    const updated = await tx.teacherLobby.update({
      where: { id },
      data: {
        status: 'IN_PROGRESS',
        startedAt,
        endsAt: new Date(startedAt.getTime() + lobby.durationSec * 1000),
        questionPool: pool as object,
        ...(lobby.format === 'RACE_FFA' ? { numTeams: now.participants.length } : {}),
      },
      select: { id: true, status: true, endsAt: true },
    })
    return { lobby: updated }
  }, { timeout: 15000 })

  if ('error' in started) return NextResponse.json({ error: started.error }, { status: 400 })
  return NextResponse.json({ lobby: started.lobby })
}
