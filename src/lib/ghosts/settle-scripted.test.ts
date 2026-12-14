import { beforeEach, describe, expect, it, vi } from 'vitest'

const settleVsGhost = vi.fn()
const applyRivalResult = vi.fn()
const getOrCreateRivalState = vi.fn()
const creditScriptedMatchRewards = vi.fn()

vi.mock('@/lib/rating/settle-server', () => ({ settleVsGhost: (...a: unknown[]) => settleVsGhost(...a) }))
vi.mock('@/lib/rival/server', () => ({
  applyRivalResult: (...a: unknown[]) => applyRivalResult(...a),
  getOrCreateRivalState: (...a: unknown[]) => getOrCreateRivalState(...a),
}))
vi.mock('@/lib/ghosts/rewards-server', () => ({ creditScriptedMatchRewards: (...a: unknown[]) => creditScriptedMatchRewards(...a) }))

import { settleScriptedMatch } from '@/lib/ghosts/settle-scripted-server'

/** A transaction client that records every model touched. */
const NOT_MODELS = new Set(['asymmetricMatch', 'then', 'constructor', 'toJSON', 'nodeType', '$$typeof', 'tagName', 'outerHTML'])

function recordingTx() {
  const touched: string[] = []
  const tx = new Proxy(
    {},
    {
      get(_t, model: string | symbol) {
        // Matchers probe objects for these; a model proxy here would make
        // `tx` look like an asymmetric matcher or a thenable.
        if (typeof model === 'symbol' || NOT_MODELS.has(model)) return undefined
        return new Proxy(
          {},
          {
            get(_m, method: string) {
              return async () => {
                touched.push(`${model}.${method}`)
                return null
              }
            },
          },
        )
      },
    },
  )
  return { tx: tx as never, touched }
}

const match = {
  id: 'm1',
  player1Id: 'student',
  player2Id: 'bot',
  topicSlug: 'sat-linear-equations',
  gameMode: 'SPEED_RACE' as const,
  poolId: null,
  player1MMRBefore: 1200,
  player2MMRBefore: 1150,
}
const sides = { p1Accuracy: 0.8, p2Accuracy: 0.7 }
const rivalState = {
  id: 'rs',
  userId: 'student',
  ladder: 'sat',
  name: 'Volt',
  personality: 'x',
  avatarSeed: 's',
  offset: 0,
  matches: 3,
  wins: 2,
  losses: 1,
  ties: 0,
  recent: ['W', 'L', 'W'],
  weekStart: null,
  weekWins: 0,
  weekLosses: 0,
}

beforeEach(() => {
  vi.clearAllMocks()
  getOrCreateRivalState.mockResolvedValue(rivalState)
  applyRivalResult.mockResolvedValue({ ...rivalState, matches: 4, wins: 3, weekStart: new Date(), weekWins: 1, weekLosses: 0 })
})

describe('AI Rival matches', () => {
  it('are never rated and never touch ratings, the ledger, history or leagues', async () => {
    const { tx, touched } = recordingTx()
    const gameData: Record<string, unknown> = {
      opponent: { kind: 'rival', label: 'AI Rival · Volt', rated: false, ladder: 'sat', ladderLabel: 'SAT®' },
      scripted: { kind: 'rival', slot: 'player2', answers: [{ c: true, ms: 5000 }] },
    }
    const out = await settleScriptedMatch(tx, match, gameData, 'student', sides)
    expect(settleVsGhost).not.toHaveBeenCalled()
    expect(out.player1MMRAfter).toBe(out.player1MMRBefore)
    expect(out.player2MMRAfter).toBe(out.player2MMRBefore)
    expect(out.unratedReason).toBe('unranked-mode')
    for (const t of touched) {
      expect(t).not.toMatch(/^(ladderRating|ladderResult|mMRHistory|weeklyLeague|weeklyLeagueMember|competitiveProfile)\./)
    }
    // The head-to-head moved and the student was rewarded (a win: streak too).
    expect(applyRivalResult).toHaveBeenCalledWith(tx, rivalState, 'W', expect.any(Date))
    expect(creditScriptedMatchRewards).toHaveBeenCalledWith(tx, 'student', expect.objectContaining({ won: true, rivalWinStreak: true }))
    expect((gameData.opponent as { record?: { wins: number } }).record?.wins).toBe(3)
  })

  it('a loss is recorded as L and does not claim a win', async () => {
    const { tx } = recordingTx()
    const gameData = {
      opponent: { kind: 'rival', label: 'AI Rival · Volt', rated: false, ladder: 'sat', ladderLabel: 'SAT®' },
      scripted: { kind: 'rival', slot: 'player2', answers: [] },
    }
    await settleScriptedMatch(tx, match, gameData, 'bot', sides)
    expect(applyRivalResult).toHaveBeenCalledWith(tx, rivalState, 'L', expect.any(Date))
    expect(creditScriptedMatchRewards).toHaveBeenCalledWith(tx, 'student', expect.objectContaining({ won: false }))
  })
})

describe('ghost matches', () => {
  it('rate the student through the rating service against the run’s rating, and leave the runner alone', async () => {
    settleVsGhost.mockResolvedValue({ userId: 'student', before: 1200, after: 1214, delta: 14, rated: true, weight: 1, reason: null, won: true, headline: 1210 })
    const { tx } = recordingTx()
    const gameData = {
      opponent: { kind: 'ghost', label: "Maya's run · Tuesday", rated: true, ladder: 'sat', ladderLabel: 'SAT®', ghostRating: 1165, ghostRunId: 'run1' },
      scripted: { kind: 'ghost', slot: 'player2', answers: [], runnerId: 'maya' },
    }
    const out = await settleScriptedMatch(tx, match, gameData, 'student', sides)
    expect(settleVsGhost).toHaveBeenCalledWith(
      tx,
      expect.objectContaining({ userId: 'student', runnerId: 'maya', ghostRating: 1165, won: true, matchId: 'm1' }),
    )
    expect(out.player1MMRBefore).toBe(1200)
    expect(out.player1MMRAfter).toBe(1214)
    expect(out.player2MMRBefore).toBe(1165)
    expect(out.player2MMRAfter).toBe(1165)
    expect(applyRivalResult).not.toHaveBeenCalled()
    expect(creditScriptedMatchRewards).toHaveBeenCalledWith(tx, 'student', expect.objectContaining({ rivalWinStreak: false }))
  })
})
