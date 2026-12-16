import { describe, it, expect } from 'vitest'
import {
  claimTarget,
  clampGuestTime,
  guestResultHeadline,
  isClaimable,
  isWellFormedGuestKey,
  recipientOutcome,
  scoreAnswers,
  winnerIdFor,
  GUEST_CLAIM_WINDOW_MS,
} from './core'
import { hashGuestKey, newGuestKey } from './keys'

describe('guest keys', () => {
  it('makes well-formed, unique keys and stores only a hash', () => {
    const a = newGuestKey()
    const b = newGuestKey()
    expect(isWellFormedGuestKey(a)).toBe(true)
    expect(a).not.toBe(b)
    const h = hashGuestKey(a)
    expect(h).toMatch(/^[0-9a-f]{64}$/)
    expect(h).not.toContain(a)
    expect(hashGuestKey(a)).toBe(h)
    expect(hashGuestKey(b)).not.toBe(h)
  })
  it('rejects malformed cookie values', () => {
    expect(isWellFormedGuestKey(undefined)).toBe(false)
    expect(isWellFormedGuestKey('short')).toBe(false)
    expect(isWellFormedGuestKey('x'.repeat(43) + ';')).toBe(false)
  })
})

describe('scoreAnswers', () => {
  const qs = [{ answerIndex: 1 }, { correctAnswer: 2 }, { answerIndex: 0 }]
  it('scores against the stored set, first answer per question counts', () => {
    const { score, scored } = scoreAnswers(qs, [
      { questionIndex: 0, answerIndex: 1, timeMs: 900 },
      { questionIndex: 0, answerIndex: 1 },
      { questionIndex: 1, answerIndex: 2 },
      { questionIndex: 2, answerIndex: 3 },
      { questionIndex: 9, answerIndex: 0 },
      { questionIndex: -1, answerIndex: 0 },
      'junk',
    ])
    expect(score).toBe(2)
    expect(scored).toHaveLength(3)
    expect(scored[0]).toEqual({ questionIndex: 0, answerIndex: 1, timeMs: 900, correct: true })
    expect(scored[2].correct).toBe(false)
  })
  it('handles non-arrays', () => {
    expect(scoreAnswers(qs, null)).toEqual({ score: 0, scored: [] })
  })
})

describe('clampGuestTime', () => {
  const start = new Date('2026-12-14T10:00:00Z')
  it('never exceeds server elapsed time (+2 s) or the clock', () => {
    const now = new Date('2026-12-14T10:01:00Z') // 60 s later
    expect(clampGuestTime(58_000, start, now, 300)).toBe(58_000)
    expect(clampGuestTime(500_000, start, now, 300)).toBe(62_000)
    expect(clampGuestTime(500_000, start, new Date('2026-12-14T11:00:00Z'), 300)).toBe(300_000)
  })
  it('does not believe a claim to have finished faster than the server saw', () => {
    const now = new Date('2026-12-14T10:01:00Z')
    expect(clampGuestTime(1, start, now, 300)).toBe(57_000)
    expect(clampGuestTime(30_000, start, now, 300)).toBe(57_000)
    expect(clampGuestTime(1, start, new Date('2026-12-14T11:00:00Z'), 300)).toBe(300_000)
  })
  it('uses elapsed time when the report is missing or bogus', () => {
    const now = new Date('2026-12-14T10:00:10Z')
    expect(clampGuestTime(undefined, start, now, 300)).toBe(12_000)
    expect(clampGuestTime(-5, start, now, 300)).toBe(12_000)
  })
})

describe('recipientOutcome / winnerIdFor', () => {
  it('higher score wins, then faster time, else tie', () => {
    expect(recipientOutcome({ score: 8, timeMs: 90_000 }, { score: 6, timeMs: 10_000 })).toBe('win')
    expect(recipientOutcome({ score: 5, timeMs: 1 }, { score: 6, timeMs: 99 })).toBe('loss')
    expect(recipientOutcome({ score: 6, timeMs: 50 }, { score: 6, timeMs: 60 })).toBe('win')
    expect(recipientOutcome({ score: 6, timeMs: 70 }, { score: 6, timeMs: 60 })).toBe('loss')
    expect(recipientOutcome({ score: 6, timeMs: 60 }, { score: 6, timeMs: 60 })).toBe('tie')
    expect(recipientOutcome({ score: 6, timeMs: 60 }, { score: 6, timeMs: null })).toBe('win')
  })
  it('maps to the stored winnerId', () => {
    expect(winnerIdFor('win', 'r', 'c')).toBe('r')
    expect(winnerIdFor('loss', 'r', 'c')).toBe('c')
    expect(winnerIdFor('tie', 'r', 'c')).toBeNull()
  })
})

describe('guestResultHeadline', () => {
  it('reads "You beat Maya 8–6" and its loss and tie forms', () => {
    expect(guestResultHeadline('win', 'Maya', 8, 6)).toBe('You beat Maya 8–6')
    expect(guestResultHeadline('loss', 'Maya', 5, 7)).toBe('Maya beat you 7–5')
    expect(guestResultHeadline('tie', 'Maya', 6, 6)).toBe('You tied Maya 6–6')
  })
})

describe('claim rules', () => {
  const now = new Date('2026-12-14T12:00:00Z')
  it('only finished, unclaimed plays inside the window are claimable', () => {
    const finishedAt = new Date(now.getTime() - 1000)
    expect(isClaimable({ finishedAt, claimedAt: null, score: 5 }, now)).toBe(true)
    expect(isClaimable({ finishedAt: null, claimedAt: null, score: null }, now)).toBe(false)
    expect(isClaimable({ finishedAt, claimedAt: now, score: 5 }, now)).toBe(false)
    expect(isClaimable({ finishedAt: new Date(now.getTime() - GUEST_CLAIM_WINDOW_MS - 1), claimedAt: null, score: 5 }, now)).toBe(false)
  })
  it('completes the original while it waits, copies otherwise, discards your own', () => {
    expect(claimTarget({ challengerId: 'me', recipientId: null, status: 'WAITING_FOR_OPPONENT' }, 'me')).toBe('discard')
    expect(claimTarget({ challengerId: 'c', recipientId: null, status: 'WAITING_FOR_OPPONENT' }, 'me')).toBe('complete-original')
    expect(claimTarget({ challengerId: 'c', recipientId: 'me', status: 'WAITING_FOR_OPPONENT' }, 'me')).toBe('complete-original')
    expect(claimTarget({ challengerId: 'c', recipientId: 'other', status: 'WAITING_FOR_OPPONENT' }, 'me')).toBe('copy')
    expect(claimTarget({ challengerId: 'c', recipientId: 'other', status: 'COMPLETED' }, 'me')).toBe('copy')
    expect(claimTarget({ challengerId: 'c', recipientId: null, status: 'EXPIRED' }, 'me')).toBe('copy')
  })
})
