import { describe, it, expect } from 'vitest'
import {
  SQUAD_CHALLENGE_MAX_LIVE_PER_SQUAD,
  SQUAD_CHALLENGE_POSTS_PER_DAY,
  SQUAD_CHALLENGE_SUBMIT_GRACE_MS,
  activityRows,
  buildBoard,
  canPostChallenge,
  canStartPlay,
  canSubmitPlay,
  challengeBar,
  challengePhase,
  openExpiry,
  pendingExpiry,
  playStatus,
  remainingSeconds,
  squadChallengePostedCopy,
  type BoardPlayInput,
} from './core'

const NOW = new Date('2026-12-16T15:00:00Z')
const at = (offsetMs: number) => new Date(NOW.getTime() + offsetMs)
const MIN = 60_000
const DAY = 86_400_000
const THIS_YEAR = new Date().getFullYear()

const user = (name: string, extra: Record<string, unknown> = {}) => ({
  name, alias: null, aliasStatus: 'NONE', nameFlagged: false, birthYear: THIS_YEAR - 16, role: 'STUDENT', isBot: false, ...extra,
})

const open = { posterId: 'p', openedAt: at(-DAY), expiresAt: at(6 * DAY) }
const pending = { posterId: 'p', openedAt: null, expiresAt: at(MIN * 30) }
const closed = { posterId: 'p', openedAt: at(-8 * DAY), expiresAt: at(-DAY) }

describe('phase and expiry', () => {
  it('pending until the poster finishes, open for 7 days, then closed', () => {
    expect(challengePhase(pending, NOW)).toBe('pending')
    expect(challengePhase(open, NOW)).toBe('open')
    expect(challengePhase(closed, NOW)).toBe('closed')
    // A post the poster never finished lapses.
    expect(challengePhase({ openedAt: null, expiresAt: at(-1) }, NOW)).toBe('closed')
  })
  it('computes the windows', () => {
    expect(pendingExpiry(NOW).getTime() - NOW.getTime()).toBe(2 * 60 * MIN)
    expect(openExpiry(NOW).getTime() - NOW.getTime()).toBe(7 * DAY)
  })
})

describe('canPostChallenge', () => {
  const base = { isMember: true, liveInSquad: 0, posterLiveInSquad: 0, postsLastDay: 0 }
  it('allows a member with nothing running', () => {
    expect(canPostChallenge(base).ok).toBe(true)
  })
  it('refuses non-members, a second live post, a busy squad and the daily cap', () => {
    expect(canPostChallenge({ ...base, isMember: false })).toMatchObject({ ok: false, code: 'NOT_FOUND' })
    expect(canPostChallenge({ ...base, posterLiveInSquad: 1, liveInSquad: 1 })).toMatchObject({ ok: false, code: 'ALREADY_POSTED' })
    expect(canPostChallenge({ ...base, liveInSquad: SQUAD_CHALLENGE_MAX_LIVE_PER_SQUAD })).toMatchObject({ ok: false, code: 'SQUAD_BUSY' })
    expect(canPostChallenge({ ...base, postsLastDay: SQUAD_CHALLENGE_POSTS_PER_DAY })).toMatchObject({ ok: false, code: 'POST_LIMIT' })
  })
})

describe('canStartPlay: one play per member', () => {
  const base = { isMember: true, userId: 'm', challenge: open, timeLimitSec: 300, existing: null, now: NOW }
  it('lets a member start an open challenge', () => {
    expect(canStartPlay(base)).toEqual({ ok: true, resume: false })
  })
  it('refuses non-members', () => {
    expect(canStartPlay({ ...base, isMember: false })).toMatchObject({ ok: false, code: 'NOT_FOUND' })
  })
  it('pending: only the poster may play first', () => {
    expect(canStartPlay({ ...base, challenge: pending })).toMatchObject({ ok: false, code: 'NOT_OPEN' })
    expect(canStartPlay({ ...base, challenge: pending, userId: 'p' })).toEqual({ ok: true, resume: false })
  })
  it('refuses a second play once finished', () => {
    const existing = { startedAt: at(-10 * MIN), finishedAt: at(-5 * MIN) }
    expect(canStartPlay({ ...base, existing })).toMatchObject({ ok: false, code: 'ALREADY_PLAYED' })
  })
  it('resumes a play in progress (same clock), even if the challenge closed meanwhile', () => {
    const existing = { startedAt: at(-2 * MIN), finishedAt: null }
    expect(canStartPlay({ ...base, existing })).toEqual({ ok: true, resume: true })
    expect(canStartPlay({ ...base, challenge: closed, existing })).toEqual({ ok: true, resume: true })
  })
  it('refuses a play whose clock ran out, and a closed challenge', () => {
    const existing = { startedAt: at(-10 * MIN), finishedAt: null }
    expect(canStartPlay({ ...base, existing })).toMatchObject({ ok: false, code: 'TIMED_OUT' })
    expect(canStartPlay({ ...base, challenge: closed })).toMatchObject({ ok: false, code: 'EXPIRED' })
  })
})

describe('canSubmitPlay and the play clock', () => {
  const base = { isMember: true, timeLimitSec: 300, now: NOW }
  it('needs a started, unfinished play within the clock plus grace', () => {
    expect(canSubmitPlay({ ...base, play: null })).toMatchObject({ ok: false, code: 'NOT_STARTED' })
    expect(canSubmitPlay({ ...base, play: { startedAt: at(-MIN), finishedAt: at(-1) } })).toMatchObject({ ok: false, code: 'ALREADY_PLAYED' })
    const justInside = { startedAt: at(-300_000 - SQUAD_CHALLENGE_SUBMIT_GRACE_MS + 1000), finishedAt: null }
    expect(canSubmitPlay({ ...base, play: justInside }).ok).toBe(true)
    const late = { startedAt: at(-300_000 - SQUAD_CHALLENGE_SUBMIT_GRACE_MS - 1000), finishedAt: null }
    expect(canSubmitPlay({ ...base, play: late })).toMatchObject({ ok: false, code: 'TIMED_OUT' })
    expect(canSubmitPlay({ ...base, isMember: false, play: justInside })).toMatchObject({ ok: false, code: 'NOT_FOUND' })
  })
  it('reports status and remaining seconds', () => {
    expect(playStatus({ startedAt: at(-MIN), finishedAt: null }, 300, NOW)).toBe('playing')
    expect(remainingSeconds({ startedAt: at(-MIN) }, 300, NOW)).toBe(240)
    expect(remainingSeconds({ startedAt: at(-10 * MIN) }, 300, NOW)).toBe(0)
  })
})

describe('buildBoard', () => {
  const play = (userId: string, u: ReturnType<typeof user>, score: number | null, timeMs: number | null, finished = true, startedAgo = 20 * MIN): BoardPlayInput => ({
    userId, user: u, startedAt: at(-startedAgo), finishedAt: finished ? at(-startedAgo + MIN) : null, score: finished ? score : null, timeMs: finished ? timeMs : null,
  })
  const plays: BoardPlayInput[] = [
    play('p', user('Maya Lopez'), 7, 90_000, true, 60 * MIN), // the poster finished first
    play('a', user('Sam Chen'), 8, 120_000),
    play('b', user('Ana Ruiz'), 7, 80_000), // same score as Maya, faster: beats the bar
    play('c', user('Kid Young', { birthYear: THIS_YEAR - 11 }), 7, 90_000), // ties Maya exactly
    play('d', user('Lee Park'), null, null, false, 2 * MIN), // playing now
    play('e', user('Zed Ford'), null, null, false, 30 * MIN), // ran out of time
    play('gone', user('Former Kid'), 10, 1_000), // left the squad
  ]
  const memberIds = new Set(['p', 'a', 'b', 'c', 'd', 'e', 'v'])

  it('ranks score high to low, then faster time; ties share a rank', () => {
    const board = buildBoard({ plays, posterId: 'p', viewerId: 'v', memberIds, timeLimitSec: 300, now: NOW })
    expect(board.map((r) => [r.name, r.rank, r.status])).toEqual([
      ['Sam', 1, 'finished'],
      ['Ana', 2, 'finished'],
      ['Maya', 3, 'finished'],
      ['Student', 3, 'finished'],
      ['Lee', null, 'playing'],
      ['Zed', null, 'timed-out'],
    ])
  })
  it('drops players who are no longer members', () => {
    const board = buildBoard({ plays, posterId: 'p', viewerId: 'v', memberIds, timeLimitSec: 300, now: NOW })
    expect(board.some((r) => r.score === 10)).toBe(false)
  })
  it('marks who beat the bar (higher score, or same score and faster); a tie does not', () => {
    const board = buildBoard({ plays, posterId: 'p', viewerId: 'v', memberIds, timeLimitSec: 300, now: NOW })
    const byName = Object.fromEntries(board.map((r) => [r.name, r]))
    expect(byName.Sam.beatBar).toBe(true)
    expect(byName.Ana.beatBar).toBe(true)
    expect(byName.Student.beatBar).toBe(false)
    expect(byName.Maya.beatBar).toBe(false)
    expect(byName.Maya.isPoster).toBe(true)
  })
  it('never shows a last name, and shows an under-13 player as "Student" to everyone else', () => {
    const board = buildBoard({ plays, posterId: 'p', viewerId: 'v', memberIds, timeLimitSec: 300, now: NOW })
    const text = JSON.stringify(board)
    for (const last of ['Lopez', 'Chen', 'Ruiz', 'Young', 'Park', 'Ford']) expect(text).not.toContain(last)
    expect(text).not.toContain('Kid')
  })
  it("labels the viewer's own row as You (an under-13 viewer sees themselves, nobody else sees their name)", () => {
    const board = buildBoard({ plays, posterId: 'p', viewerId: 'c', memberIds, timeLimitSec: 300, now: NOW })
    const mine = board.find((r) => r.isYou)!
    expect(mine.name).toBe('You')
    expect(board.filter((r) => r.isYou)).toHaveLength(1)
  })
  it('shows an approved alias instead of the first name', () => {
    const withAlias = [play('a', user('Sam Chen', { alias: 'CalcFox', aliasStatus: 'APPROVED' }), 5, 1000)]
    const board = buildBoard({ plays: withAlias, posterId: 'p', viewerId: 'v', memberIds, timeLimitSec: 300, now: NOW })
    expect(board[0].name).toBe('CalcFox')
  })
  it('hides scores of unfinished plays', () => {
    const board = buildBoard({ plays, posterId: 'p', viewerId: 'v', memberIds, timeLimitSec: 300, now: NOW })
    for (const r of board.filter((x) => x.status !== 'finished')) {
      expect(r.score).toBeNull()
      expect(r.timeMs).toBeNull()
    }
  })
})

describe('challengeBar', () => {
  it("is the poster's finished result, with privacy-safe names", () => {
    const p: BoardPlayInput = { userId: 'p', user: user('Kid Young', { birthYear: THIS_YEAR - 11 }), startedAt: at(-MIN), finishedAt: at(-1), score: 6, timeMs: 5000 }
    expect(challengeBar('p', [p], 'v')).toEqual({ name: 'Student', score: 6, timeMs: 5000 })
    expect(challengeBar('p', [p], 'p')?.name).toBe('You')
    expect(challengeBar('p', [{ ...p, finishedAt: null, score: null }], 'v')).toBeNull()
  })
})

describe('activityRows', () => {
  it('writes one COMPETITIVE row per answer (counts toward the squad goal), no questionKey', () => {
    const rows = activityRows(
      [{ topicSlug: 'limits' }, {}],
      [
        { questionIndex: 0, answerIndex: 1, correct: true, timeMs: 4000 },
        { questionIndex: 1, answerIndex: 0, correct: false },
      ],
      'multi:derivatives,limits',
      'ap-calculus-ab',
    )
    expect(rows).toEqual([
      { source: 'COMPETITIVE', topicSlug: 'limits', courseSlug: 'ap-calculus-ab', answered: 1, correct: 1, durationMs: 4000 },
      { source: 'COMPETITIVE', topicSlug: '', courseSlug: 'ap-calculus-ab', answered: 1, correct: 0, durationMs: null },
    ])
    expect(rows.every((r) => !('questionKey' in r))).toBe(true)
  })
})

describe('notification copy', () => {
  it('uses the public name and no em dashes', () => {
    const c = squadChallengePostedCopy({ fromName: 'Maya', squadName: 'Calc Crew', subject: 'Limits', squadId: 's1', challengeId: 'c1', score: 7, total: 10 })
    expect(c.path).toBe('/squads/s1/challenges/c1')
    expect(`${c.subject} ${c.heading} ${c.body} ${c.cta}`).not.toMatch(/—/)
    expect(c.body).toContain('Maya scored 7 out of 10')
  })
})
