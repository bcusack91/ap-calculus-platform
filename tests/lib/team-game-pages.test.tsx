// @vitest-environment jsdom
/**
 * The 2v2 match page and the lobby play page must never strand a player:
 * dropped polls, refused answers, practice bots that stop, a wrong device
 * clock, and feedback landing on the wrong question.
 */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, cleanup, act, fireEvent } from '@testing-library/react'

vi.mock('react', async (orig) => ({ ...(await orig<typeof import('react')>()), use: (p: unknown) => p }))
vi.mock('next/navigation', () => { const r = { push: vi.fn(), replace: vi.fn() }; const q = new URLSearchParams(); return { useRouter: () => r, useSearchParams: () => q } })
vi.mock('next-auth/react', () => { const s = { data: { user: { id: 'me' } }, status: 'authenticated' }; return { useSession: () => s } })
vi.mock('@/lib/katex-lazy', () => ({ preloadKatex: async () => {} }))
vi.mock('@/lib/render-rich-text', () => ({ renderRichText: (t: string) => t }))
vi.mock('@/lib/analytics', () => ({ trackCompetitiveMatchComplete: vi.fn() }))
vi.mock('@/components/competitive/MatchFigure', () => ({ MatchFigure: () => null, prefetchMatchFigures: () => {} }))
vi.mock('@/components/ChaosMode', () => {
  const none = () => null
  return {
    useChaosNow: () => 0, PowerUpBar: none, InkSplatOverlay: none, DarkOverlay: none, StormOverlay: none, FrostOverlay: none, TimeWarpOverlay: none,
    ChaosToasts: ({ toasts }: { toasts: Array<{ id: string; text: string }> }) => <>{toasts.map((t) => <p key={t.id}>{t.text}</p>)}</>,
  }
})

import TeamMatchPage from '@/app/competitive/team-match/[id]/page'
import PlayPage from '@/app/teacher/lobby/[id]/play/page'

type Reply = { status?: number; body: unknown } | 'down'
let onGet: (url: string) => Reply
let onPost: (url: string, body: Record<string, unknown>) => Reply
let gets: string[] = []
let posts: Array<Record<string, unknown>> = []
const send = (r: Reply) => { if (r === 'down') throw new TypeError('network'); return new Response(JSON.stringify(r.body), { status: r.status ?? 200 }) }

beforeEach(() => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  gets = []; posts = []
  onPost = () => ({ body: { correct: true } })
  vi.stubGlobal('fetch', vi.fn(async (url: string, init?: RequestInit) => {
    if (init?.method === 'POST') { const b = JSON.parse(String(init.body)); posts.push(b); return send(onPost(url, b)) }
    gets.push(url)
    return send(onGet(url))
  }))
})
afterEach(() => { cleanup(); vi.useRealTimers(); vi.unstubAllGlobals() })
const pass = (ms: number) => act(async () => { await vi.advanceTimersByTimeAsync(ms) })
const open = (ui: React.ReactElement) => act(async () => { render(ui) })

const questions = [0, 1, 2].map((i) => ({ id: i, question: `Stem ${i}`, options: ['one', 'two', 'three', 'four'], answerIndex: 0, expectedSeconds: 5 }))
const match = (over: Record<string, unknown> = {}) => ({
  currentUserId: 'me',
  match: {
    id: 'm', status: 'IN_PROGRESS', topicSlug: 'sat-math', winnerId: null, questions, myQuestionIndex: 0, myTeam: 1, myAnswers: [],
    team1: { players: [{ id: 'me', name: 'Ana' }, { id: 'mate', name: 'Ben' }], score: 0 },
    team2: { players: [{ id: 'x', name: 'Cy' }, { id: 'y', name: 'Dee' }], score: 0 },
    ...over,
  },
})

describe('2v2 match page', () => {
  const page = () => <TeamMatchPage params={{ id: 'm' } as never} />

  it('keeps the board through dropped polls, says so, and recovers', async () => {
    let reply: Reply = { body: match() }
    onGet = () => reply
    await open(page())
    reply = 'down'
    await pass(1000)
    expect(screen.getByText('Stem 0')).toBeTruthy()
    await pass(4000)
    expect(screen.getByRole('alert').textContent).toMatch(/Connection lost/)
    reply = { body: match() }
    await pass(1000)
    expect(screen.queryByRole('alert')).toBeNull()
  })
  it('someone else’s match shows a way out, not an endless loading screen', async () => {
    onGet = () => ({ status: 403, body: { error: 'Unauthorized' } })
    await open(page())
    expect(screen.getByText('Back to Lobby')).toBeTruthy()
    await pass(5000)
    expect(gets).toHaveLength(1)
  })
  it('feedback stays on the question it is about, then moves on', async () => {
    let index = 0
    onGet = () => ({ body: match({ myQuestionIndex: index }) })
    onPost = () => { index = 1; return { body: { correct: true } } }
    await open(page())
    await act(async () => { fireEvent.click(screen.getByText('one')) })
    await pass(900) // a poll has already delivered question 1
    expect(screen.getByText('Stem 0')).toBeTruthy()
    expect(screen.getByText('Correct!')).toBeTruthy()
    await pass(1500)
    expect(screen.getByText('Stem 1')).toBeTruthy()
    expect(screen.queryByText('Correct!')).toBeNull()
  })
  it('an answer the server did not take is never shown as wrong', async () => {
    onGet = () => ({ body: match() })
    onPost = () => ({ status: 500, body: { error: 'x' } })
    await open(page())
    await act(async () => { fireEvent.click(screen.getByText('one')) })
    expect(screen.queryByText('Incorrect')).toBeNull()
    expect(screen.getByRole('alert').textContent).toMatch(/did not go through/)
    expect((screen.getByText('one').closest('button') as HTMLButtonElement).disabled).toBe(false)
  })
  it('a match that was closed because everyone left is not a defeat', async () => {
    onGet = () => ({ body: match({ status: 'COMPLETED' }) })
    await open(page())
    expect(screen.getByText('No result')).toBeTruthy()
    expect(screen.queryByText('Defeat')).toBeNull()
  })
  it('asks for the questions once, then polls without them', async () => {
    onGet = (u) => ({ body: match(u.includes('light=1') ? { questions: undefined } : {}) })
    await open(page())
    await pass(2000)
    expect(gets.filter((u) => !u.includes('light=1'))).toHaveLength(1)
    expect(screen.getByText('Stem 0')).toBeTruthy()
  })
  it('practice bots keep answering: after a wrong answer at 0, and while the score keeps changing', async () => {
    const idx: Record<string, number> = { bot: 0 }
    let score = 0
    onGet = () => ({ body: match({
      isPracticeMatch: true, aiDifficulty: 'medium', questionIndices: { me: 0, ...idx },
      team1: { players: [{ id: 'me', name: 'Ana' }], score },
      team2: { players: [{ id: 'bot', name: 'Practice bot · Alex', isBot: true }], score: 0 },
    }) })
    onPost = (_u, b) => { if (b.playerId === 'bot' && b.questionIndex === idx.bot) idx.bot = (idx.bot + 1) % 3; return { body: {} } }
    await open(page())
    for (let i = 0; i < 60; i++) { score = i % 14; await pass(1000) }
    const turns = posts.filter((p) => p.playerId === 'bot').map((p) => p.questionIndex)
    expect(turns.length).toBeGreaterThanOrEqual(3)
    expect(turns.slice(0, 3)).toEqual([0, 1, 2])
  })
})

describe('lobby play page', () => {
  const page = () => <PlayPage params={{ id: 'L' } as never} />
  let last = 0
  const play = (skewMs = 0) => ({
    status: 'IN_PROGRESS', serverNow: Date.now() - skewMs, endsAt: new Date(Date.now() - skewMs + 300_000).toISOString(), gameMode: 'CHAOS', format: 'TEAM_2V2', numTeams: 2,
    questions, myProgress: { team: 0, score: 0, questionsAnswered: last, questionsCorrect: 0, lastQuestionIndex: last }, standings: [], teamTotals: [], chaos: null,
  })
  beforeEach(() => { last = 0; onGet = () => ({ body: play() }) })

  it('does not skip question 2 when a poll lands during question 1’s feedback', async () => {
    onPost = () => { last = 1; return { body: { correct: true, correctAnswer: 0, score: 100, questionsAnswered: 1, questionsCorrect: 1 } } }
    await open(page())
    await pass(1500)
    await act(async () => { fireEvent.click(screen.getByText('one')) })
    await pass(700) // the 2 s poll lands here
    expect(screen.getByText('Stem 0')).toBeTruthy()
    await pass(600)
    expect(screen.getByText('Stem 1')).toBeTruthy()
  })
  it('resumes at the right question after a refresh', async () => {
    last = 2
    await open(page())
    expect(screen.getByText('Stem 2')).toBeTruthy()
  })
  it('a device clock ten minutes fast does not end a running match', async () => {
    onGet = () => ({ body: play(10 * 60_000) })
    await open(page())
    await pass(1000)
    expect(screen.getByText('Stem 0')).toBeTruthy()
  })
  it('a failed answer is reported and can be tried again', async () => {
    onPost = () => 'down'
    await open(page())
    await act(async () => { fireEvent.click(screen.getByText('one')) })
    expect(screen.getByText(/did not go through/)).toBeTruthy()
  })
})
