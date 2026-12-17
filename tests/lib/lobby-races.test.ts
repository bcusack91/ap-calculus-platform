/**
 * Lobbies when two things happen at once (a double click on Start, two people
 * taking the last seat), and what players can see or send. Real routes; the
 * database is a few in-memory rows. `onLock` runs just before a row lock is
 * granted, i.e. it is the other request finishing first.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { NextRequest } from 'next/server'

type Row = Record<string, unknown>
const h = vi.hoisted(() => ({
  lobby: {} as Record<string, unknown>,
  seats: [] as Record<string, unknown>[],
  duel: {} as Record<string, unknown>,
  duelMatch: null as Record<string, unknown> | null,
  created: 0,
  me: 'host',
  onLock: null as null | (() => void),
  omits: [] as unknown[],
}))

vi.mock('@/lib/auth', () => ({ auth: async () => ({ user: { id: h.me, role: 'FREE' } }) }))
vi.mock('@/lib/name-gate-server', () => ({ requirePlayableName: async () => null }))
vi.mock('@/app/api/competitive/_lib/sweep-stale-matches', () => ({ sweepStaleMatchById: async () => false }))
vi.mock('@/lib/teacher-lobby-courses', () => ({
  getCourseEntry: () => ({ name: 'SAT' }),
  buildQuestionPool: async () => [{ id: 'fresh', question: 'q', options: ['a', 'b', 'c', 'd'], correctAnswer: 0 }],
}))
vi.mock('@/lib/competitive-utils', () => ({ generateMatchQuestions: async () => [{ answerIndex: 0 }], matchQuestionCount: () => 1 }))
vi.mock('@/lib/bot-pacing-server', () => ({ paceMatchQuestions: async (questions: unknown[]) => ({ questions, pacing: {} }) }))
vi.mock('@/lib/prisma', () => {
  const person = (id: unknown) => ({ id, name: `${id} Smith`, email: `${id}@x.test`, role: 'FREE', competitiveProfile: { overallMMR: 1000 } })
  const full = () => ({ ...structuredClone(h.lobby), teacher: person(h.lobby.teacherId), classroom: null, participants: h.seats.map((s) => ({ ...structuredClone(s), user: person(s.userId) })) })
  const bump = (row: Row, data: Row) => {
    for (const [k, v] of Object.entries(data)) if (v !== undefined) row[k] = v && typeof v === 'object' && 'increment' in v ? (row[k] as number) + (v.increment as number) : v
    return row
  }
  const db = {
    teacherLobby: {
      findUnique: async (a: Row) => {
        h.omits.push(a.omit)
        const row: Row = full()
        if ((a.omit as Row | undefined)?.questionPool) delete row.questionPool
        return row
      },
      update: async ({ data }: { data: Row }) => bump(h.lobby, data),
      updateMany: async ({ data }: { data: Row }) => bump(h.lobby, data),
    },
    teacherLobbyParticipant: {
      findUnique: async ({ where }: { where: { id?: string; lobbyId_userId?: { userId: string } } }) =>
        structuredClone(h.seats.find((s) => s.id === where.id || s.userId === where.lobbyId_userId?.userId) ?? null),
      findMany: async () => h.seats,
      create: async ({ data }: { data: Row }) => h.seats.push({ id: `s-${data.userId}`, team: null, ...data }),
      update: async ({ where, data }: { where: Row; data: Row }) => bump(h.seats.find((s) => s.id === where.id)!, data),
      updateMany: async ({ data }: { data: Row }) => h.seats.forEach((s) => bump(s, data)),
      deleteMany: async ({ where }: { where: Row }) => { h.seats = h.seats.filter((s) => s.userId !== where.userId) },
    },
    competitiveProfile: { findUnique: async () => ({ overallMMR: 1000 }), findMany: async () => [], upsert: async () => ({}) },
    competitiveLobby: {
      findUnique: async () => ({ ...structuredClone(h.duel), host: person(h.duel.hostId), guest: h.duel.guestId ? person(h.duel.guestId) : null }),
      update: async ({ data }: { data: Row }) => bump(h.duel, data),
      updateMany: async ({ data }: { data: Row }) => {
        h.onLock?.(); h.onLock = null
        if (h.duel.guestId && h.duel.guestId !== data.guestId) return { count: 0 }
        if ((h.duel.removedUserIds as unknown[]).includes(data.guestId)) return { count: 0 }
        bump(h.duel, data)
        return { count: 1 }
      },
    },
    user: { findMany: async ({ where }: { where: { id: { in: string[] } } }) => where.id.in.map(person) },
    competitiveMatch: { findUnique: async () => h.duelMatch, create: async () => ({ id: `match${++h.created}` }) },
    $queryRaw: async () => { h.onLock?.(); h.onLock = null; return [] },
  }
  return { prisma: { ...db, $transaction: async (f: (t: unknown) => unknown) => f(db) } }
})

import { POST as join } from '@/app/api/teacher/lobby/join/route'
import { POST as start } from '@/app/api/teacher/lobby/[id]/start/route'
import { POST as balance } from '@/app/api/teacher/lobby/[id]/balance/route'
import { GET as room, PATCH as patch } from '@/app/api/teacher/lobby/[id]/route'
import { GET as play } from '@/app/api/teacher/lobby/[id]/play/route'
import { POST as answer } from '@/app/api/teacher/lobby/[id]/answer/route'
import { POST as powerup } from '@/app/api/teacher/lobby/[id]/powerup/route'
import { POST as remove } from '@/app/api/teacher/lobby/[id]/remove/route'
import { POST as duelRemove } from '@/app/api/competitive/lobby/[code]/remove/route'
import { GET as duelRoom } from '@/app/api/competitive/lobby/[code]/route'
import { POST as duelJoin } from '@/app/api/competitive/lobby/route'
import { POST as duelStart } from '@/app/api/competitive/lobby/[code]/start/route'

const req = (body: unknown = {}, url = 'http://x/api') => new NextRequest(url, { method: 'POST', body: JSON.stringify(body) })
const ctx = { params: Promise.resolve({ id: 'L' }) }
const seat = (userId: string, over: Row = {}): Row => ({ id: `s-${userId}`, lobbyId: 'L', userId, team: null, mmrAtJoin: 1000, score: 0, questionsAnswered: 0, questionsCorrect: 0, lastQuestionIndex: 0, powerUps: null, ...over })
const Q = { question: 'q', options: ['a', 'b', 'c', 'd'], correctAnswer: 0 }

beforeEach(() => {
  h.me = 'host'; h.onLock = null; h.created = 0; h.duelMatch = null; h.omits = []
  h.lobby = { id: 'L', joinCode: 'ABC234', teacherId: 'host', name: 'Race', status: 'OPEN', format: 'TEAM_2V2', studentHosted: true, isPublic: true, maxPlayers: 4, numTeams: 2, courseSlug: 'sat', topicSlugs: [], durationSec: 300, difficulty: null, gameMode: 'competitive', chaosIntensity: 'gentle', hostLastSeenAt: new Date(), endsAt: null, questionPool: null, removedUserIds: [] }
  h.seats = ['host', 'a', 'b'].map((u) => seat(u))
  h.duel = { id: 'D', code: 'ABC234', hostId: 'host', guestId: 'kim', status: 'WAITING', isPublic: false, currentMatchId: null, hostLastSeenAt: new Date(), removedUserIds: [] }
})

describe('2v2 and race lobbies', () => {
  it('two people taking the last seat: one sits, one is told it is full', async () => {
    h.me = 'late'
    h.onLock = () => h.seats.push(seat('c'))
    const res = await join(req({ lobbyId: 'L' }))
    expect(await res.json()).toEqual({ error: 'Lobby is full' })
    expect(h.seats).toHaveLength(4) // five could never start
  })
  it('joining while the host presses Start does not leave a player without a team', async () => {
    h.me = 'late'
    h.onLock = () => { h.lobby.status = 'IN_PROGRESS' }
    expect((await join(req({ lobbyId: 'L' }))).status).toBe(400)
    expect(h.seats).toHaveLength(3)
  })
  it('a second Start click leaves the running match alone', async () => {
    h.seats.push(seat('c'))
    h.onLock = () => {
      Object.assign(h.lobby, { status: 'IN_PROGRESS', questionPool: [{ id: 'first' }] })
      h.seats[0].score = 100
    }
    expect((await start(req(), ctx))?.status).toBe(400)
    expect(h.lobby.questionPool).toEqual([{ id: 'first' }])
    expect(h.seats[0].score).toBe(100)
  })
  it('2v2 starts with two on each side, and not if one leaves at that moment', async () => {
    h.seats.push(seat('c'))
    h.onLock = () => { h.seats.pop() }
    expect((await start(req(), ctx))?.status).toBe(400)
    expect(h.lobby.status).toBe('OPEN')
    h.seats.push(seat('c'))
    expect((await start(req(), ctx))?.status).toBe(200)
    expect(h.seats.map((s) => s.team).sort()).toEqual([0, 0, 1, 1])
  })
  it('teams cannot be reshuffled during the match', async () => {
    h.lobby.status = 'IN_PROGRESS'
    expect((await balance(req(), ctx))?.status).toBe(400)
  })
  it('renaming a public lobby goes through the same name filter as creating it', async () => {
    const rename = (name: string) => patch(new NextRequest('http://x', { method: 'PATCH', body: JSON.stringify({ name }) }), ctx)
    expect((await rename('fuck this'))?.status).toBe(400)
    expect(h.lobby.name).toBe('Race')
    expect((await rename('Friday race'))?.status).toBe(200)
  })
})

describe('what players see and send during a lobby match', () => {
  beforeEach(() => {
    Object.assign(h.lobby, { status: 'IN_PROGRESS', gameMode: 'CHAOS', questionPool: [Q, Q, Q], endsAt: new Date(Date.now() + 60_000) })
    h.seats = [seat('host', { team: 0 }), seat('a', { team: 1, lastQuestionIndex: 1, powerUps: { inventory: [{ id: 'fifty-fifty', scope: 'single' }], effects: [] } })]
  })
  it('the room never sends another player’s items, the answer key or a last name', async () => {
    const text = JSON.stringify(await (await room(req() as never, ctx)).json())
    for (const bad of ['powerUps', 'fifty-fifty', 'correctAnswer', 'a Smith', '@x.test']) expect(text).not.toContain(bad)
  })
  it('the room and the light play poll do not read the question bank', async () => {
    await room(req() as never, ctx)
    await play(new NextRequest('http://x/api?light=1'), ctx)
    expect(h.omits).toEqual([{ questionPool: true }, { questionPool: true }])
  })
  it('answers count in order: no skipping ahead, no counting twice', async () => {
    h.me = 'a'
    expect((await answer(req({ questionIndex: 2, selectedIndex: 0 }), ctx)).status).toBe(409)
    expect(h.seats[1].score).toBe(0)
    expect(await (await answer(req({ questionIndex: 1, selectedIndex: 0 }), ctx)).json()).toMatchObject({ correct: true, score: 100 })
    expect(await (await answer(req({ questionIndex: 1, selectedIndex: 0 }), ctx)).json()).toMatchObject({ duplicate: true, correct: true, scoreDelta: 0, score: 100 })
  })
  it('50/50 works on the current question only, and is kept when refused', async () => {
    h.me = 'a'
    expect((await powerup(req({ powerUpId: 'fifty-fifty', questionIndex: 2 }), ctx)).status).toBe(400)
    expect((h.seats[1].powerUps as { inventory: unknown[] }).inventory).toHaveLength(1)
    const ok = await (await powerup(req({ powerUpId: 'fifty-fifty', questionIndex: 1 }), ctx)).json()
    expect(ok.powerUps.fiftyFifty.eliminated).toHaveLength(2)
    expect(ok.powerUps.fiftyFifty.eliminated).not.toContain(0)
  })
})

describe('friend (1v1) lobbies', () => {
  const code = { params: Promise.resolve({ code: 'ABC234' }) }
  it('two friends opening one link: the second is told, the first keeps the seat', async () => {
    h.me = 'leo'
    h.duel.guestId = null
    h.onLock = () => { h.duel.guestId = 'kim' }
    expect((await duelJoin(req({ code: 'ABC234' }))).status).toBe(409)
    expect(h.duel.guestId).toBe('kim')
  })
  it('a double click on Start makes one match', async () => {
    h.onLock = () => Object.assign(h.duel, { status: 'IN_MATCH', currentMatchId: 'first' })
    expect(await (await duelStart(req({ topicSlug: 'sat-math' }), code)).json()).toEqual({ matchId: 'first', status: 'already_in_match' })
    expect(h.created).toBe(0)
  })
  it('a guest who just left is not pulled into a match', async () => {
    h.onLock = () => { h.duel.guestId = null }
    expect((await duelStart(req({ topicSlug: 'sat-math' }), code)).status).toBe(400)
    expect(h.created).toBe(0)
  })
  it('nobody new is seated while the last match is still being played', async () => {
    h.me = 'leo'
    Object.assign(h.duel, { guestId: null, status: 'IN_MATCH', currentMatchId: 'm' })
    h.duelMatch = { status: 'IN_PROGRESS' }
    expect((await duelJoin(req({ code: 'ABC234' }))).status).toBe(423)
    h.duelMatch = { status: 'COMPLETED' }
    expect((await duelJoin(req({ code: 'ABC234' }))).status).toBe(200)
  })
})

describe('a host removing a player', () => {
  const code = { params: Promise.resolve({ code: 'ABC234' }) }
  const REMOVED = { error: 'The host removed you from this lobby.', code: 'REMOVED' }

  it('race or 2v2: out, and kept out, until the host lets them back in', async () => {
    expect((await remove(req({ userId: 'a' }), ctx))?.status).toBe(200)
    expect(h.seats.map((s) => s.userId)).toEqual(['host', 'b'])
    expect((await (await room(req() as never, ctx)).json()).lobby.removed).toEqual([{ id: 'a', name: 'a' }])
    h.me = 'a'
    expect(await (await room(req() as never, ctx)).json()).toEqual(REMOVED)
    expect(await (await join(req({ lobbyId: 'L' }))).json()).toEqual(REMOVED)
    expect(await (await join(req({ code: 'ABC234' }))).json()).toEqual(REMOVED)
    h.me = 'host'
    expect((await remove(req({ userId: 'a', letBackIn: true }), ctx))?.status).toBe(200)
    h.me = 'a'
    expect((await join(req({ lobbyId: 'L' }))).status).toBe(200)
  })
  it('other players cannot remove anyone, or see who was removed', async () => {
    h.me = 'a'
    h.lobby.removedUserIds = ['zed']
    expect((await remove(req({ userId: 'b' }), ctx))?.status).toBe(403)
    expect(JSON.stringify(await (await room(req() as never, ctx)).json())).not.toContain('zed')
    h.duel.guestId = 'a'
    expect((await duelRemove(req({ userId: 'host' }), code)).status).toBe(403)
  })
  it('a teacher hosts a class lobby the same way; a student id on one cannot', async () => {
    h.lobby.studentHosted = false
    expect((await remove(req({ userId: 'a' }), ctx))?.status).toBe(403) // role FREE
    expect(h.seats).toHaveLength(3)
  })
  it('not themselves, and not once the match has started', async () => {
    expect((await remove(req({ userId: 'host' }), ctx))?.status).toBe(400)
    h.onLock = () => { h.lobby.status = 'IN_PROGRESS' }
    expect((await remove(req({ userId: 'a' }), ctx))?.status).toBe(409)
    expect(h.seats).toHaveLength(3)
  })
  it('1v1: the seat opens for someone else and the removed player stays out', async () => {
    expect((await duelRemove(req({ userId: 'kim' }), code)).status).toBe(200)
    expect(h.duel.guestId).toBeNull()
    h.me = 'kim'
    expect(await (await duelRoom(req(), code)).json()).toEqual(REMOVED)
    expect(await (await duelJoin(req({ code: 'ABC234' }))).json()).toEqual(REMOVED)
    h.me = 'leo'
    expect((await duelJoin(req({ code: 'ABC234' }))).status).toBe(200)
  })
  it('1v1: not while the match is being played, but yes after it', async () => {
    Object.assign(h.duel, { status: 'IN_MATCH', currentMatchId: 'm' })
    h.duelMatch = { status: 'IN_PROGRESS' }
    expect((await duelRemove(req({ userId: 'kim' }), code)).status).toBe(409)
    expect(h.duel.guestId).toBe('kim')
    h.duelMatch = { status: 'COMPLETED' }
    expect((await duelRemove(req({ userId: 'kim' }), code)).status).toBe(200)
  })
})
