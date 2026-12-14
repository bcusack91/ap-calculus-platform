import { describe, expect, it, vi } from 'vitest'

vi.mock('@/lib/prisma', () => ({ prisma: {} }))

import { knownLadder, matchSkipReason, planMatch, type BackfillMatch, type BackfillUser } from '../../scripts/overhaul/lib/ghost-backfill'
import { ghostRunRowsFor, matchQuestionKey } from '@/lib/ghosts/record-server'
import type { RunAnswer } from '@/lib/ghosts/run'

const START = new Date('2026-11-03T15:00:00Z') // a Tuesday
const T = START.getTime()

function user(id: string, over: Partial<BackfillUser> = {}): BackfillUser {
  return { id, email: `${id}@school.org`, isBot: false, isDemo: false, birthYear: 2009, hideFromRankings: false, ...over }
}

const questions = [
  { question: 'Q0', options: ['a', 'b', 'c', 'd'], answerIndex: 1, difficulty: 'easy', expectedSeconds: 20 },
  { question: 'Q1', options: ['a', 'b', 'c', 'd'], answerIndex: 2, difficulty: 'hard', expectedSeconds: 40 },
  { question: 'Q2', options: ['a', 'b', 'c', 'd'], answerIndex: 0 },
]

function match(over: Partial<BackfillMatch> & { gd?: Record<string, unknown> } = {}): BackfillMatch {
  const { gd, ...rest } = over
  return {
    id: 'm1',
    status: 'COMPLETED',
    gameMode: 'SPEED_RACE',
    topicSlug: 'sat-linear-equations',
    startedAt: START,
    completedAt: new Date(T + 120_000),
    poolId: null,
    player1MMRBefore: 1100,
    player2MMRBefore: 980,
    player1: user('alice'),
    player2: user('bob'),
    gameData: {
      questions,
      player1Answers: [
        { questionIndex: 0, answerIndex: 1, correct: true, at: T + 9_000 },
        { questionIndex: 1, answerIndex: 0, correct: false, at: T + 30_500 },
      ],
      player2Answers: [
        { questionIndex: 0, answerIndex: 1, correct: true, at: T + 12_000 },
        { questionIndex: 1, answerIndex: 2, correct: true, at: T + 40_000 },
        { questionIndex: 2, answerIndex: 0, correct: true, at: T + 55_000 },
      ],
      ...gd,
    },
    ...rest,
  }
}

const base = { ladder: 'sat', ladderResults: {}, existingSlots: new Set<'player1' | 'player2'>(), includeUntimed: false }

describe('ghost backfill: conversion', () => {
  it('builds both sides with W10 format, real gaps, question keys and the match date', () => {
    const plan = planMatch({ ...base, match: match() })
    expect(plan.matchSkip).toBeNull()
    expect(plan.slotSkips).toEqual([])
    expect(plan.runs).toHaveLength(2)
    const [a, b] = plan.runs
    expect(a.row).toMatchObject({
      userId: 'alice', slot: 'player1', ladder: 'sat', matchId: 'm1', gameMode: 'SPEED_RACE', topicSlug: 'sat-linear-equations',
      answered: 2, correct: 1, replayable: true, under13: false, source: 'live', ladderRatingAtRun: 1100,
    })
    expect(a.row.answers as unknown as RunAnswer[]).toEqual([
      { q: 0, c: true, ms: 9000, t: 'easy', e: 20 },
      { q: 1, c: false, ms: 21500, t: 'hard', e: 40 },
    ])
    expect(a.row.questionKeys).toEqual([matchQuestionKey(questions[0]), matchQuestionKey(questions[1])])
    expect(a.row.createdAt).toEqual(new Date(T + 120_000))
    expect(a.ratingSource).toBe('match-mmr')
    expect(b.row).toMatchObject({ userId: 'bob', answered: 3, correct: 3, ladderRatingAtRun: 980 })
    expect((b.row.answers as unknown as RunAnswer[])[2]).toEqual({ q: 2, c: true, ms: 15000, t: 'medium', e: null })
  })

  it('matches what live recording builds (same converter)', () => {
    const m = match()
    const live = ghostRunRowsFor(m, m.gameData as never, 'sat', START)
    const plan = planMatch({ ...base, match: m })
    expect(plan.runs.map((r) => { const { createdAt: _c, ...row } = r.row; return row })).toEqual(live)
  })

  it('uses the LadderResult rating at the time when W2 wrote one', () => {
    const plan = planMatch({ ...base, match: match(), ladderResults: { player2: { ladder: 'sat', ratingBefore: 1234 } } })
    expect(plan.runs[0]).toMatchObject({ ratingSource: 'match-mmr', row: { ladderRatingAtRun: 1100 } })
    expect(plan.runs[1]).toMatchObject({ ratingSource: 'ladder-result', row: { ladderRatingAtRun: 1234 } })
  })

  it('class pool matches are sourced "class"; completedAt falls back to startedAt', () => {
    const plan = planMatch({ ...base, match: match({ poolId: 'pool1', completedAt: null }) })
    expect(plan.runs[0].row.source).toBe('class')
    expect(plan.runs[0].row.createdAt).toEqual(START)
  })
})

describe('ghost backfill: never invents timing', () => {
  const untimed = {
    player1Answers: [{ questionIndex: 0, answerIndex: 1, correct: true }],
    player2Answers: [
      { questionIndex: 0, answerIndex: 1, correct: true, at: T + 5000 },
      { questionIndex: 1, answerIndex: 2, correct: true },
    ],
  }

  it('skips sides missing an `at` stamp by default', () => {
    const plan = planMatch({ ...base, match: match({ gd: untimed }) })
    expect(plan.runs).toEqual([])
    expect(plan.slotSkips).toEqual([{ slot: 'player1', reason: 'untimed' }, { slot: 'player2', reason: 'untimed' }])
  })

  it('INCLUDE_UNTIMED writes them non-replayable with ms null', () => {
    const plan = planMatch({ ...base, includeUntimed: true, match: match({ gd: untimed }) })
    expect(plan.runs).toHaveLength(2)
    for (const r of plan.runs) expect(r.row.replayable).toBe(false)
    expect((plan.runs[0].row.answers as unknown as RunAnswer[])[0].ms).toBeNull()
    expect((plan.runs[1].row.answers as unknown as RunAnswer[]).map((a) => a.ms)).toEqual([5000, null])
  })

  it('skips sides without boolean correctness', () => {
    const plan = planMatch({ ...base, match: match({ gd: { player1Answers: [{ questionIndex: 0, answerIndex: 1, at: T + 1000 }] } }) })
    expect(plan.slotSkips).toEqual([{ slot: 'player1', reason: 'no-correctness' }])
    expect(plan.runs.map((r) => r.row.slot)).toEqual(['player2'])
  })
})

describe('ghost backfill: who and which matches', () => {
  it('skips whole matches that live recording would never record, and bot opponents', () => {
    expect(matchSkipReason(match({ status: 'ABANDONED' }))).toBe('not-completed')
    expect(matchSkipReason(match({ gameMode: 'CHAOS' }))).toBe('mode')
    expect(matchSkipReason(match({ gd: { isPracticeMatch: true } }))).toBe('practice')
    expect(matchSkipReason(match({ gd: { isTeamBattle: true } }))).toBe('team')
    expect(matchSkipReason(match({ gd: { opponent: { kind: 'ghost', label: "Ana's run · Monday" } } }))).toBe('scripted')
    expect(matchSkipReason(match({ gd: { questions: [] } }))).toBe('no-questions')
    expect(matchSkipReason(match({ player2: user('bot', { isBot: true }) }))).toBe('bot-opponent')
    expect(matchSkipReason(match({ player2: user('b2', { email: 'maya@studyai.com' }) }))).toBe('bot-opponent')
    expect(matchSkipReason(match({ player2: null }))).toBe('bot-opponent')
  })

  it('skips hidden, demo and under-13 runners (age at the match date)', () => {
    const hidden = planMatch({ ...base, match: match({ player1: user('alice', { hideFromRankings: true }) }) })
    expect(hidden.slotSkips).toEqual([{ slot: 'player1', reason: 'hidden' }])
    const demo = planMatch({ ...base, match: match({ player2: user('bob', { isDemo: true }) }) })
    expect(demo.slotSkips).toEqual([{ slot: 'player2', reason: 'demo' }])
    // Born 2014: 12 in 2026 → under 13.
    const young = planMatch({ ...base, match: match({ player1: user('alice', { birthYear: 2014 }) }) })
    expect(young.slotSkips).toEqual([{ slot: 'player1', reason: 'under-13' }])
    expect(young.runs.map((r) => r.row.userId)).toEqual(['bob'])
    // Born 2013: 13 in 2026 → kept.
    expect(planMatch({ ...base, match: match({ player1: user('alice', { birthYear: 2013 }) }) }).runs).toHaveLength(2)
  })

  it('is idempotent per slot', () => {
    const plan = planMatch({ ...base, existingSlots: new Set(['player1']), match: match() })
    expect(plan.slotSkips).toEqual([{ slot: 'player1', reason: 'already-backfilled' }])
    expect(plan.runs.map((r) => r.row.slot)).toEqual(['player2'])
  })

  it('ladder: rating stamp, then LadderResult, else null (resolver)', () => {
    expect(knownLadder({ rating: { ladder: 'ap-physics-1' } }, [{ ladder: 'sat', ratingBefore: 1 }])).toBe('ap-physics-1')
    expect(knownLadder({}, [undefined, { ladder: 'sat', ratingBefore: 1 }])).toBe('sat')
    expect(knownLadder({}, [undefined, undefined])).toBeNull()
  })
})
