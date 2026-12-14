import { describe, it, expect } from 'vitest'
import {
  addFriendPair,
  challengeCompletedCopy,
  challengeReceivedCopy,
  emailBlockReason,
  friendPassedCopy,
  friendPassedNudges,
  isoWeekKey,
  MAX_SOCIAL_EMAILS_PER_DAY,
} from './core'

const NOW = new Date('2026-12-14T12:00:00Z')

describe('emailBlockReason', () => {
  const ok = { email: 'a@b.org', birthYear: 2009, unsubscribed: false }
  it('allows an adult-or-teen address that opted in', () => {
    expect(emailBlockReason(ok, 0, NOW)).toBeNull()
  })
  it('never emails under-13, opted-out, demo, bot, or address-less users', () => {
    expect(emailBlockReason({ ...ok, birthYear: 2015 }, 0, NOW)).toBe('under-13')
    expect(emailBlockReason({ ...ok, unsubscribed: true }, 0, NOW)).toBe('unsubscribed')
    expect(emailBlockReason({ ...ok, isDemo: true }, 0, NOW)).toBe('demo-or-bot')
    expect(emailBlockReason({ ...ok, isBot: true }, 0, NOW)).toBe('demo-or-bot')
    expect(emailBlockReason({ ...ok, email: null }, 0, NOW)).toBe('no-email')
  })
  it('rate limits per day', () => {
    expect(emailBlockReason(ok, MAX_SOCIAL_EMAILS_PER_DAY, NOW)).toBe('rate-limited')
    expect(emailBlockReason(ok, MAX_SOCIAL_EMAILS_PER_DAY - 1, NOW)).toBeNull()
  })
})

describe('friendPassedNudges', () => {
  it('nudges each user about the top friend strictly above them', () => {
    const scores = new Map([['a', 30], ['b', 50], ['c', 40], ['d', 30], ['e', 0]])
    const friends = new Map<string, Set<string>>()
    addFriendPair(friends, 'a', 'b')
    addFriendPair(friends, 'a', 'c')
    addFriendPair(friends, 'a', 'd')
    addFriendPair(friends, 'e', 'b')
    const n = friendPassedNudges(scores, friends)
    expect(n).toContainEqual({ userId: 'a', friendId: 'b', mine: 30, theirs: 50 })
    expect(n.find((x) => x.userId === 'b')).toBeUndefined() // nobody above b
    expect(n.find((x) => x.userId === 'd')).toBeUndefined() // a ties d: not "passed"
    expect(n.find((x) => x.userId === 'e')).toBeUndefined() // no points this week
  })
})

describe('copy', () => {
  it('has no em dashes and uses the names given', () => {
    const all = [
      challengeReceivedCopy('Maya', 'AP® Biology', 'c1'),
      challengeCompletedCopy('Sam', 'AP® Biology', 'c1', 'loss', 5, 7),
      friendPassedCopy('Sam', 20, 30),
    ]
    for (const c of all) for (const v of Object.values(c)) expect(v).not.toContain('—')
    expect(all[1].body).toBe('Sam won 7–5. Want a rematch?')
  })
  it('makes ISO week keys', () => {
    expect(isoWeekKey(new Date('2026-12-14T00:00:00Z'))).toBe('2026-W51')
    expect(isoWeekKey(new Date('2027-01-01T00:00:00Z'))).toBe('2026-W53')
  })
})
