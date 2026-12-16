// @vitest-environment jsdom
/**
 * Opening a lobby's link joins the lobby (owner, Dec 2026): friends who signed
 * in from the link used to be told they weren't a participant and had to type
 * the code instead.
 */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import type { ReactElement } from 'react'
import { render, screen, cleanup, act } from '@testing-library/react'

// The installed React has no use(); Next supplies it in the app.
vi.mock('react', async (orig) => ({ ...(await orig<typeof import('react')>()), use: (p: unknown) => p }))
vi.mock('next/navigation', () => { const r = { push: vi.fn(), replace: vi.fn() }; return { useRouter: () => r } })
const session = { data: { user: { id: 'guest' } }, status: 'authenticated' }
vi.mock('next-auth/react', () => ({ useSession: () => session }))
vi.mock('@/components/CompetitiveTopicPicker', () => ({ default: () => null, composeTopicSlug: () => '', decomposeTopicSlug: () => [] }))
vi.mock('@/components/NameChangeGate', () => ({ default: () => null, isNameChangeResponse: async () => false }))

import DuelLobby from '@/app/competitive/lobby/[code]/page'
import ClassLobby from '@/app/teacher/lobby/[id]/page'

let inLobby = false
let joins: unknown[] = []
let joinReply: { status: number; body: unknown } = { status: 200, body: {} }
const reply = (status: number, body: unknown) => new Response(JSON.stringify(body), { status })

const duel = { code: 'ABC234', status: 'WAITING', youAreHost: false, host: { id: 'host', name: 'Maya', image: null }, guest: { id: 'guest', name: 'Leo', image: null }, currentMatch: null, lastMatchId: null, closedAt: null }
const race = { lobby: { id: 'L1', name: 'Friday race', joinCode: 'ABC234', status: 'OPEN', numTeams: 2, participants: [], topicSlugs: [], classroom: null, teacher: { id: 't', name: 'T', email: null } }, isTeacher: false }

beforeEach(() => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  inLobby = false
  joins = []
  joinReply = { status: 200, body: {} }
  vi.stubGlobal('fetch', vi.fn(async (url: string, init?: RequestInit) => {
    if (init?.method === 'POST') {
      joins.push({ url, ...JSON.parse(String(init.body)) })
      if (joinReply.status === 200) inLobby = true
      return reply(joinReply.status, joinReply.body)
    }
    if (!inLobby) return reply(403, { error: 'Not a participant' })
    return reply(200, url.includes('/teacher/') ? race : duel)
  }))
})
afterEach(() => { cleanup(); vi.useRealTimers(); vi.unstubAllGlobals() })

const open = (ui: ReactElement) => act(async () => { render(ui) })
const poll = (ms: number) => act(async () => { await vi.advanceTimersByTimeAsync(ms) })

describe('1v1 lobby link', () => {
  const page = () => <DuelLobby params={{ code: 'ABC234' } as never} />

  it('joins the person who opens it', async () => {
    await open(page())
    expect(await screen.findByText('Maya')).toBeTruthy()
    expect(joins).toEqual([{ url: '/api/competitive/lobby', code: 'ABC234' }])
  })

  it('says why when the lobby is full, and does not keep asking', async () => {
    joinReply = { status: 409, body: { error: 'Lobby is full' } }
    await open(page())
    expect(await screen.findByText(/already has two players/)).toBeTruthy()
    await poll(6000)
    expect(joins).toHaveLength(1)
    expect(screen.getByText(/already has two players/)).toBeTruthy()
  })

  it('never pulls a player back in after they leave', async () => {
    await open(page())
    await screen.findByText('Maya')
    inLobby = false
    await poll(6000)
    expect(joins).toHaveLength(1)
  })

  it('tries again once a rejected display name is changed', async () => {
    joinReply = { status: 403, body: { error: 'Choose a new display name before playing.', code: 'NAME_CHANGE_REQUIRED' } }
    await open(page())
    await screen.findByText(/new display name/)
    joinReply = { status: 200, body: {} }
    await poll(3000)
    expect(await screen.findByText('Maya')).toBeTruthy()
  })
})

describe('class lobby link', () => {
  const page = () => <ClassLobby params={{ id: 'L1' } as never} />

  it('joins the person who opens it, once', async () => {
    await open(page())
    expect(await screen.findByText('Friday race')).toBeTruthy()
    inLobby = false
    await poll(4000)
    expect(joins).toEqual([{ url: '/api/teacher/lobby/join', lobbyId: 'L1' }])
  })

  it('shows the reason when the game has already started', async () => {
    joinReply = { status: 400, body: { error: 'Lobby is no longer accepting joiners' } }
    await open(page())
    await poll(4000)
    expect(screen.getByText(/no longer accepting joiners/)).toBeTruthy()
    expect(joins).toHaveLength(1)
  })
})
