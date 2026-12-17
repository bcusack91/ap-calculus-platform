import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { generateLobbyCode } from '@/lib/lobby-codes'
import { generateTeacherLobbyCode } from '@/lib/teacher-lobby'
import { getCourseEntry } from '@/lib/teacher-lobby-courses'
import { studentPublicName, PUBLIC_NAME_SELECT } from '@/lib/display-name'
import { requirePlayableName } from '@/lib/name-gate-server'
import { isImpersonation, isInappropriate } from '@/lib/name-moderation'

/**
 * Open-lobby matchmaking — the browsable alternative to the MMR queue.
 *
 * The ranked queue only pairs students who picked the same topic at the same
 * moment, which needs liquidity the site does not have yet. Open lobbies invert
 * it: a host advertises a game and it stays visible until someone joins, so two
 * students online in the same hour can find each other. The queue is untouched;
 * this sits beside it.
 *
 * Formats and the engine each one runs on:
 *   DUEL_1V1  — CompetitiveLobby (the friend-challenge engine). Creates a real
 *               CompetitiveMatch on start, so duels are RANKED like any lobby
 *               match today.
 *   TEAM_2V2  — TeacherLobby engine, studentHosted, capped at 4. Teams are
 *               MMR-snake-drafted at start, so the ladder keeps casual games
 *               fair without putting rating on the line.
 *   RACE_FFA  — TeacherLobby engine, studentHosted, 2–8 players, everyone
 *               their own team. Casual.
 *
 * GET  — list public joinable lobbies (both kinds), pruning stale ones.
 * POST — create one: { format, topicSlug?, gameMode?, chaosIntensity?, courseSlug?,
 *        topicSlugs?, durationSec?, name?, maxPlayers? }
 */

const STALE_MS = 2 * 60 * 60 * 1000 // absolute backstop: lobbies this old are pruned regardless
const HOST_IDLE_MS = 10 * 60 * 1000 // host unseen this long -> lobby is abandoned

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const cutoff = new Date(Date.now() - STALE_MS)
  // Hosts' room pages heartbeat hostLastSeenAt while open; ten quiet minutes
  // means the host left (tab closed, crashed, walked away) and the lobby is
  // dead — close it rather than let joiners walk into an empty room.
  const heartbeatCutoff = new Date(Date.now() - HOST_IDLE_MS)

  // Prune-on-read keeps abandoned lobbies from accumulating as OPEN rows.
  await prisma.competitiveLobby.updateMany({
    where: {
      isPublic: true,
      status: 'WAITING',
      OR: [{ createdAt: { lt: cutoff } }, { hostLastSeenAt: { lt: heartbeatCutoff } }],
    },
    data: { status: 'CLOSED', closedAt: new Date() },
  })
  await prisma.teacherLobby.updateMany({
    where: {
      isPublic: true,
      studentHosted: true,
      status: 'OPEN',
      OR: [{ createdAt: { lt: cutoff } }, { hostLastSeenAt: { lt: heartbeatCutoff } }],
    },
    data: { status: 'CLOSED', closedAt: new Date() },
  })

  const [duels, races] = await Promise.all([
    prisma.competitiveLobby.findMany({
      where: { isPublic: true, status: 'WAITING', guestId: null, createdAt: { gte: cutoff }, NOT: { removedUserIds: { has: session.user.id } } },
      include: { host: { select: { id: true, ...PUBLIC_NAME_SELECT } } },
      orderBy: { createdAt: 'desc' },
      take: 50,
    }),
    prisma.teacherLobby.findMany({
      where: { isPublic: true, studentHosted: true, status: 'OPEN', createdAt: { gte: cutoff }, NOT: { removedUserIds: { has: session.user.id } } },
      include: {
        teacher: { select: { id: true, ...PUBLIC_NAME_SELECT } },
        participants: { select: { userId: true } },
      },
      orderBy: { createdAt: 'desc' },
      take: 50,
    }),
  ])

  // Host MMR on duel listings lets joiners self-select an even opponent —
  // discovery replaces the queue's pairing, so surface what the queue would
  // have used.
  const hostIds = duels.map((d) => d.hostId)
  const profiles = hostIds.length
    ? await prisma.competitiveProfile.findMany({
        where: { userId: { in: hostIds } },
        select: { userId: true, overallMMR: true },
      })
    : []
  const mmrByUser = new Map(profiles.map((p) => [p.userId, p.overallMMR]))

  return NextResponse.json({
    lobbies: [
      ...duels.map((d) => ({
        kind: 'duel' as const,
        format: 'DUEL_1V1' as const,
        id: d.id,
        code: d.code,
        // Strangers browse this list: alias or first name only (owner rule 2026-12-14).
        hostName: studentPublicName(d.host),
        hostMMR: mmrByUser.get(d.hostId) ?? 1000,
        isMine: d.hostId === session.user!.id,
        topicSlug: d.topicSlug,
        gameMode: d.gameMode || 'SPEED_RACE',
        difficulty: d.difficulty,
        players: 1,
        maxPlayers: 2,
        createdAt: d.createdAt.toISOString(),
        joinHref: `/competitive/lobby/${d.code}`,
      })),
      ...races.map((r) => ({
        kind: 'race' as const,
        format: (r.format || 'RACE_FFA') as 'TEAM_2V2' | 'RACE_FFA',
        id: r.id,
        code: r.joinCode,
        hostName: studentPublicName(r.teacher),
        isMine: r.teacherId === session.user!.id,
        courseSlug: r.courseSlug,
        courseName: r.courseSlug ? (getCourseEntry(r.courseSlug)?.name ?? r.courseSlug) : null,
        topicSlugs: Array.isArray(r.topicSlugs) ? (r.topicSlugs as string[]) : [],
        difficulty: r.difficulty,
        gameMode: r.gameMode,
        durationSec: r.durationSec,
        players: r.participants.length,
        maxPlayers: r.maxPlayers ?? 8,
        createdAt: r.createdAt.toISOString(),
        joinHref: `/teacher/lobby/${r.id}`,
      })),
    ].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
  })
}

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const userId = session.user.id
  // W3: a flagged/inappropriate public name must be changed before playing.
  const nameGate = await requirePlayableName(userId)
  if (nameGate) return nameGate
  const body = await req.json().catch(() => ({}))
  const format = typeof body?.format === 'string' ? body.format : ''

  const difficultyRaw = typeof body?.difficulty === 'string' ? body.difficulty : ''
  const difficulty = ['easy', 'medium', 'hard'].includes(difficultyRaw) ? difficultyRaw : null

  if (format === 'DUEL_1V1') {
    const topicSlug = typeof body?.topicSlug === 'string' && body.topicSlug ? body.topicSlug : null
    // CHAOS is a first-class lobby mode: power-ups on, and the match engine
    // already treats CHAOS as unranked (no MMR, no profile stats).
    const gameModeRaw = typeof body?.gameMode === 'string' && body.gameMode ? body.gameMode : 'SPEED_RACE'
    const gameMode = ['SPEED_RACE', 'ACCURACY_CHALLENGE', 'CHAOS'].includes(gameModeRaw) ? gameModeRaw : 'SPEED_RACE'
    if (!topicSlug) {
      return NextResponse.json({ error: 'Pick a subject for your duel' }, { status: 400 })
    }

    // Hosting a public lobby is an invited-play surface, like the private
    // lobby and async challenges — auto-unlock mirrors those flows.
    await prisma.competitiveProfile.upsert({
      where: { userId },
      update: { competitiveModeUnlocked: true },
      create: { userId, competitiveModeUnlocked: true },
    })

    let code = generateLobbyCode()
    for (let i = 0; i < 5; i++) {
      const exists = await prisma.competitiveLobby.findUnique({ where: { code } })
      if (!exists) break
      code = generateLobbyCode()
    }
    const lobby = await prisma.competitiveLobby.create({
      data: { code, hostId: userId, isPublic: true, topicSlug, gameMode, difficulty, status: 'WAITING' },
    })
    return NextResponse.json({ kind: 'duel', code: lobby.code, href: `/competitive/lobby/${lobby.code}` })
  }

  if (format === 'TEAM_2V2' || format === 'RACE_FFA') {
    const courseSlug = typeof body?.courseSlug === 'string' && body.courseSlug ? body.courseSlug : null
    if (!courseSlug || !getCourseEntry(courseSlug)) {
      return NextResponse.json({ error: 'Pick a course for your race' }, { status: 400 })
    }
    const topicSlugs = Array.isArray(body?.topicSlugs)
      ? (body.topicSlugs as unknown[]).filter((x): x is string => typeof x === 'string' && x.length > 0)
      : []
    const durationSec = Math.max(120, Math.min(30 * 60, Math.floor(Number(body?.durationSec) || 300)))
    const requestedMax = Math.floor(Number(body?.maxPlayers) || 0)
    const maxPlayers = format === 'TEAM_2V2' ? 4 : Math.max(2, Math.min(8, requestedMax || 8))
    const name =
      (typeof body?.name === 'string' && body.name.trim().slice(0, 60)) ||
      (format === 'TEAM_2V2' ? '2v2 Team Battle' : 'Free-for-All Race')
    // Players from other schools see a student-hosted lobby's title (W3).
    if (isInappropriate(name) || isImpersonation(name)) {
      return NextResponse.json({ error: 'Please choose a different lobby name.' }, { status: 400 })
    }
    // Chaos runs on the same lobby engine for races and 2v2s as it does for
    // class lobbies. Gentle by default for the same reason the teacher route
    // defaults to it: the shake/flash/blackout effects are an opt-in.
    const gameMode = body?.gameMode === 'CHAOS' ? 'CHAOS' : 'competitive'
    const chaosIntensity = body?.chaosIntensity === 'full' ? 'full' : 'gentle'

    let joinCode = generateTeacherLobbyCode()
    for (let i = 0; i < 5; i++) {
      const exists = await prisma.teacherLobby.findUnique({ where: { joinCode } })
      if (!exists) break
      joinCode = generateTeacherLobbyCode()
    }

    // The host plays too — created as the first participant, unlike teacher
    // lobbies where the host only referees.
    const profile = await prisma.competitiveProfile.upsert({
      where: { userId },
      update: { competitiveModeUnlocked: true },
      create: { userId, competitiveModeUnlocked: true },
    })

    const lobby = await prisma.teacherLobby.create({
      data: {
        joinCode,
        teacherId: userId,
        name,
        courseSlug,
        topicSlugs,
        durationSec,
        gameMode,
        chaosIntensity,
        numTeams: 2,
        studentHosted: true,
        isPublic: true,
        maxPlayers,
        format,
        difficulty,
        status: 'OPEN',
        participants: {
          create: { userId, mmrAtJoin: profile.overallMMR },
        },
      },
    })
    return NextResponse.json({ kind: 'race', id: lobby.id, href: `/teacher/lobby/${lobby.id}` })
  }

  return NextResponse.json({ error: 'Unknown format' }, { status: 400 })
}
