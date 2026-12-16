import { describe, expect, it } from 'vitest'
import {
  buildRunAnswers,
  expectedWinVsGhost,
  ghostLabel,
  ghostScript,
  GHOST_RATING_GAP,
  MAX_SPEED_RACE_SCRIPT,
  pickGhost,
  seenShare,
  type GhostCandidate,
  type PickGhostInput,
  type RunAnswer,
} from '@/lib/ghosts/run'
import {
  catchUpScripted,
  cumulativeDue,
  scriptedOf,
  scriptedWorkDue,
  wrongAnswerIndex,
  type ScriptedMatchState,
  type ScriptedPlan,
} from '@/lib/ghosts/scripted'
import { SCRIPTED_BOT_ACCOUNTS } from '@/lib/ghosts/accounts-server'
import { isAIOpponent, isPubliclyRankable } from '@/lib/ai-opponent'

const NOW = new Date('2026-12-15T12:00:00Z') // a Tuesday

function cand(over: Partial<GhostCandidate>): GhostCandidate {
  return {
    id: over.id ?? Math.random().toString(36).slice(2),
    userId: 'runner',
    ladder: 'sat',
    gameMode: 'SPEED_RACE',
    topicSlug: 'sat-linear-equations',
    ladderRatingAtRun: 1165,
    under13: false,
    replayable: true,
    createdAt: NOW,
    ...over,
  }
}

const base: PickGhostInput = {
  studentId: 'me',
  studentRating: 1200,
  ladder: 'sat',
  gameMode: 'SPEED_RACE',
  faced: new Set(),
  topicSlug: 'sat-linear-equations',
  allowedTopics: null,
  rng: () => 0,
}

describe('ghost selection', () => {
  it('never picks the student’s own runs, runs already faced, or under-13 runners', () => {
    const own = cand({ id: 'own', userId: 'me' })
    const faced = cand({ id: 'faced' })
    const young = cand({ id: 'young', under13: true })
    const untimed = cand({ id: 'untimed', replayable: false })
    const otherLadder = cand({ id: 'other', ladder: 'act' })
    const otherMode = cand({ id: 'mode', gameMode: 'ACCURACY_CHALLENGE' })
    const ok = cand({ id: 'ok', ladderRatingAtRun: 1300 })
    const pool = [own, faced, young, untimed, otherLadder, otherMode, ok]
    const pick = pickGhost(pool, { ...base, faced: new Set(['faced']) })
    expect(pick?.id).toBe('ok')
    // With the good one gone, nothing qualifies.
    expect(pickGhost(pool.filter((c) => c.id !== 'ok'), { ...base, faced: new Set(['faced']) })).toBeNull()
  })

  it('targets about 35 below the student (≈55% expected win) and widens when needed', () => {
    const near = cand({ id: 'near', ladderRatingAtRun: 1200 - GHOST_RATING_GAP + 5 })
    const far = cand({ id: 'far', ladderRatingAtRun: 1400 })
    expect(pickGhost([far, near], base)?.id).toBe('near')
    expect(expectedWinVsGhost(1200, 1165)).toBeGreaterThan(0.54)
    expect(expectedWinVsGhost(1200, 1165)).toBeLessThan(0.56)
    // Only a run 200 above the target: found in the widest window.
    expect(pickGhost([cand({ id: 'wide', ladderRatingAtRun: 1365 })], base)?.id).toBe('wide')
    // Beyond every window: none.
    expect(pickGhost([cand({ id: 'x', ladderRatingAtRun: 1600 })], base)).toBeNull()
  })

  it('prefers the queued topic, and honours the allowed-topic list', () => {
    const same = cand({ id: 'same', ladderRatingAtRun: 1100 })
    const other = cand({ id: 'other', topicSlug: 'sat-geometry', ladderRatingAtRun: 1165 })
    expect(pickGhost([other, same], base)?.id).toBe('same')
    expect(pickGhost([other], { ...base, allowedTopics: new Set(['sat-linear-equations']) })).toBeNull()
    expect(pickGhost([other], { ...base, allowedTopics: new Set(['sat-geometry']) })?.id).toBe('other')
  })
})

describe('ghost runs', () => {
  it('builds timed answers from the server stamps', () => {
    const start = 1_000_000
    const built = buildRunAnswers(
      [
        { questionIndex: 0, answerIndex: 1, correct: true, at: start + 12_000 },
        { questionIndex: 1, answerIndex: 0, correct: false, at: start + 30_000 },
      ],
      [{ difficulty: 'easy', expectedSeconds: 30 }, { difficulty: 'hard', expectedSeconds: 90 }],
      start,
    )
    expect(built.replayable).toBe(true)
    expect(built.answers).toEqual([
      { q: 0, c: true, ms: 12_000, t: 'easy', e: 30 },
      { q: 1, c: false, ms: 18_000, t: 'hard', e: 90 },
    ])
    const old = buildRunAnswers([{ questionIndex: 0, answerIndex: 1, correct: true }], [{}], start)
    expect(old.replayable).toBe(false)
  })

  it('replays the recording, then keeps a Speed Race going in the same rhythm', () => {
    const run: RunAnswer[] = [
      { q: 0, c: true, ms: 9000, t: 'medium', e: 60 },
      { q: 1, c: false, ms: 7000, t: 'medium', e: 60 },
      { q: 2, c: true, ms: 8000, t: 'medium', e: 60 },
      { q: 3, c: true, ms: 6000, t: 'medium', e: 60 },
      { q: 4, c: false, ms: 9000, t: 'medium', e: 60 },
    ]
    const speed = ghostScript(run, 'SPEED_RACE')
    expect(speed.slice(0, 3)).toEqual([{ c: true, ms: 9000 }, { c: false, ms: 7000 }, { c: true, ms: 8000 }])
    expect(speed).toHaveLength(MAX_SPEED_RACE_SCRIPT)
    expect(ghostScript(run, 'ACCURACY_CHALLENGE')).toHaveLength(5)
  })

  it('does not turn a run of one or two answers into a ghost', () => {
    const one: RunAnswer[] = [{ q: 0, c: true, ms: 20_000, t: 'easy', e: 60 }]
    expect(ghostScript(one, 'SPEED_RACE')).toEqual([])
    expect(ghostScript(one, 'ACCURACY_CHALLENGE')).toEqual([])
  })

  it('measures how much of a run the student has just answered', () => {
    expect(seenShare(['a', 'b', 'c', 'd'], new Set(['a']))).toBe(0.25)
    expect(seenShare(['a', 'a', ''], new Set(['a']))).toBe(1)
    expect(seenShare([], new Set(['a']))).toBe(0)
  })

  it('labels a run with a public name and weekday only', () => {
    expect(ghostLabel('Maya', NOW)).toBe("Maya's run · Tuesday")
    expect(ghostLabel('Chris', NOW)).toBe("Chris' run · Tuesday")
    expect(ghostLabel('Student', NOW)).toBe("A student's run · Tuesday")
  })
})

function state(over: Partial<ScriptedMatchState> = {}): ScriptedMatchState {
  return {
    gameMode: 'SPEED_RACE',
    questions: Array.from({ length: 4 }, () => ({ answerIndex: 2, options: ['a', 'b', 'c', 'd'] })),
    startedAtMs: 0,
    timeLimitMs: 300_000,
    player1Score: 0,
    player2Score: 0,
    player1QuestionIndex: 0,
    player2QuestionIndex: 0,
    player1Answers: [],
    player2Answers: [],
    ...over,
  }
}

describe('server replay of a scripted opponent', () => {
  const plan: ScriptedPlan = { kind: 'ghost', slot: 'player2', answers: Array.from({ length: 12 }, () => ({ c: true, ms: 5000 })) }

  it('applies only answers that are due, on the server clock', () => {
    const s = state()
    expect(scriptedWorkDue(s, plan, 4000)).toBe(false)
    expect(catchUpScripted(s, plan, 4000).applied).toBe(0)
    const r = catchUpScripted(s, plan, 16_000)
    expect(r.applied).toBe(3)
    expect(s.player2Score).toBe(3)
    expect(s.player2QuestionIndex).toBe(3)
    expect(s.player2Answers.every((a) => a.correct && a.answerIndex === 2)).toBe(true)
    // Re-reading at the same time applies nothing new (idempotent).
    expect(catchUpScripted(s, plan, 16_000).applied).toBe(0)
  })

  it('finishes a Speed Race when the ghost reaches 10 first', () => {
    const s = state({ player1Score: 9 })
    const r = catchUpScripted(s, plan, 60_000)
    expect(r.complete).toBe(true)
    expect(r.winnerSlot).toBe('player2')
    expect(s.player2Score).toBe(10)
    expect(cumulativeDue(plan.answers)[9]).toBe(50_000)
  })

  it('drops answers due after the Accuracy clock and finishes on time', () => {
    const s = state({ gameMode: 'ACCURACY_CHALLENGE', timeLimitMs: 12_000, player1Answers: [{ questionIndex: 0, answerIndex: 2, correct: true }], player1Score: 1 })
    const r = catchUpScripted(s, plan, 20_000)
    expect(s.player2Answers).toHaveLength(2) // due at 5 s and 10 s; 15 s is past the clock
    expect(r.complete).toBe(true)
    expect(r.winnerSlot).toBe('player2') // 2/2 beats 1/1 on answered count
  })

  it('never records the key for a scripted wrong answer', () => {
    for (let salt = 0; salt < 20; salt++) {
      expect(wrongAnswerIndex({ answerIndex: 1, options: ['a', 'b', 'c', 'd'] }, salt)).not.toBe(1)
    }
  })

  it('reads only well-formed scripts', () => {
    expect(scriptedOf({ scripted: { kind: 'rival', slot: 'player2', answers: [{ c: true, ms: 1 }] } })?.kind).toBe('rival')
    expect(scriptedOf({ scripted: { kind: 'bot', slot: 'player2', answers: [] } })).toBeNull()
    expect(scriptedOf({ isPracticeMatch: true })).toBeNull()
  })
})

describe('ghost and Rival opponent accounts', () => {
  it('are bots, so no ranking, league or stat ever counts them', () => {
    for (const acc of Object.values(SCRIPTED_BOT_ACCOUNTS)) {
      expect(isAIOpponent('x', acc.email, false)).toBe(true)
      expect(isPubliclyRankable({ id: 'x', email: acc.email, isBot: true, hideFromRankings: true })).toBe(false)
    }
  })
})
