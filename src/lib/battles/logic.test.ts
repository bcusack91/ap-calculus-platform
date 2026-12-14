import { describe, it, expect } from 'vitest'
import {
  agreementState,
  attemptDeadline,
  battlePhase,
  battleWindow,
  checkMessageBody,
  checkSideLabel,
  generateInviteCode,
  normalizeInviteCode,
  orderedPair,
  parseBattleTerms,
  parseListing,
  termsChanged,
} from './logic'

const now = new Date('2026-12-14T15:00:00Z')

describe('battle terms', () => {
  it('defaults to a 10-question async battle over 3 days', () => {
    const r = parseBattleTerms({ courseSlug: 'ap-chemistry' }, now)
    expect(r.ok && r.value).toMatchObject({ questionCount: 10, format: 'ASYNC', windowDays: 3, startsAt: null })
  })

  it('enforces 10-20 questions and 1-7 days', () => {
    expect(parseBattleTerms({ courseSlug: 'x', questionCount: 9 }, now).ok).toBe(false)
    expect(parseBattleTerms({ courseSlug: 'x', questionCount: 21 }, now).ok).toBe(false)
    expect(parseBattleTerms({ courseSlug: 'x', questionCount: 20, windowDays: 7 }, now).ok).toBe(true)
    expect(parseBattleTerms({ courseSlug: 'x', windowDays: 0 }, now).ok).toBe(false)
    expect(parseBattleTerms({ courseSlug: 'x', windowDays: 8 }, now).ok).toBe(false)
  })

  it('a live battle needs a future start', () => {
    expect(parseBattleTerms({ courseSlug: 'x', format: 'LIVE' }, now).ok).toBe(false)
    expect(parseBattleTerms({ courseSlug: 'x', format: 'LIVE', startsAt: '2026-12-01T10:00:00Z' }, now).ok).toBe(false)
    const r = parseBattleTerms({ courseSlug: 'x', format: 'LIVE', startsAt: '2026-12-16T14:00:00Z', liveMinutes: 45 }, now)
    expect(r.ok).toBe(true)
  })

  it('windows: async from acceptance (or a later start), live for its minutes', () => {
    const a = battleWindow({ format: 'ASYNC', windowDays: 2, startsAt: null, liveMinutes: 30 }, now)
    expect(a.opensAt).toEqual(now)
    expect(a.closesAt.toISOString()).toBe('2026-12-16T15:00:00.000Z')
    const start = new Date('2026-12-16T14:00:00Z')
    const l = battleWindow({ format: 'LIVE', windowDays: 3, startsAt: start, liveMinutes: 45 }, now)
    expect(l.opensAt).toEqual(start)
    expect(l.closesAt.toISOString()).toBe('2026-12-16T14:45:00.000Z')
  })

  it('detects changed terms', () => {
    const base = { courseSlug: 'c', topicSlugs: ['a', 'b'], questionCount: 10, format: 'ASYNC' as const, windowDays: 3, startsAt: null, liveMinutes: 30 }
    expect(termsChanged(base, { ...base, topicSlugs: ['b', 'a'] })).toBe(false)
    expect(termsChanged(base, { ...base, questionCount: 12 })).toBe(true)
    expect(termsChanged(base, { ...base, liveMinutes: 60 })).toBe(false) // irrelevant to async
  })

  it('phases', () => {
    const b = { status: 'ACCEPTED', opensAt: new Date('2026-12-14T16:00:00Z'), closesAt: new Date('2026-12-15T16:00:00Z') }
    expect(battlePhase(b, now)).toBe('scheduled')
    expect(battlePhase(b, new Date('2026-12-15T00:00:00Z'))).toBe('open')
    expect(battlePhase(b, new Date('2026-12-15T16:00:00Z'))).toBe('closed')
    expect(battlePhase({ status: 'PROPOSED', opensAt: null, closesAt: null }, now)).toBe('proposed')
    expect(battlePhase({ ...b, status: 'CANCELLED' }, now)).toBe('cancelled')
  })

  it('an attempt never runs past the battle close', () => {
    const closes = new Date('2026-12-14T15:05:00Z')
    expect(attemptDeadline(now, 10, closes, 60)).toEqual(closes)
    expect(attemptDeadline(now, 10, null, 60).toISOString()).toBe('2026-12-14T15:10:00.000Z')
  })
})

describe('agreement and under-13 consent', () => {
  const side = (position: number, o: Partial<{ classroomId: string | null; agreedAt: Date | null; under13Consent: boolean }> = {}) => ({
    position, classroomId: `c${position}`, agreedAt: now, under13Consent: false, ...o,
  })

  it('ready when both sides picked a class and agreed', () => {
    expect(agreementState([side(0), side(1)], false).ready).toBe(true)
    expect(agreementState([side(0), side(1, { classroomId: null })], false)).toMatchObject({ ready: false, waitingOn: [1] })
    expect(agreementState([side(0), side(1, { agreedAt: null })], false).waitingOn).toEqual([1])
  })

  it('with an under-13 student, BOTH teachers must consent', () => {
    expect(agreementState([side(0, { under13Consent: true }), side(1)], true)).toMatchObject({ ready: false, consentMissing: [1] })
    expect(agreementState([side(0, { under13Consent: true }), side(1, { under13Consent: true })], true).ready).toBe(true)
  })
})

describe('text checks', () => {
  it('messages: non-empty, at most 2,000 characters', () => {
    expect(checkMessageBody('  ').ok).toBe(false)
    expect(checkMessageBody('x'.repeat(2001)).ok).toBe(false)
    expect(checkMessageBody(' hello ')).toEqual({ ok: true, value: 'hello' })
  })

  it('side labels: short, no contact details', () => {
    expect(checkSideLabel('Westfield HS · Period 3').ok).toBe(true)
    expect(checkSideLabel('x').ok).toBe(false)
    expect(checkSideLabel('a'.repeat(41)).ok).toBe(false)
    expect(checkSideLabel('mail me at a@b.com').ok).toBe(false)
    expect(checkSideLabel('www.example.com').ok).toBe(false)
  })

  it('listings validate every field and drop unknown courses', () => {
    const ok = parseListing(
      { displayName: 'Ms. Rivera', courses: ['ap-chemistry', 'bogus'], level: 'AP', state: 'md', timeZone: 'America/New_York', classSizeBand: '16-25' },
      (s) => s === 'ap-chemistry',
    )
    expect(ok.ok && ok.value.courses).toEqual(['ap-chemistry'])
    expect(ok.ok && ok.value.state).toBe('MD')
    expect(parseListing({ displayName: 'Ms. R', courses: ['ap-chemistry'], level: 'AP', state: 'MD', timeZone: 'Mars/Base', classSizeBand: '16-25' }, () => true).ok).toBe(false)
  })
})

describe('invites and threads', () => {
  it('codes normalize from any spacing or case', () => {
    const code = generateInviteCode()
    expect(code).toMatch(/^BTL-[A-Z2-9]{4}-[A-Z2-9]{4}$/)
    expect(normalizeInviteCode(code.toLowerCase().replace(/-/g, ' '))).toBe(code)
    expect(normalizeInviteCode('nope')).toBe('')
  })

  it('one thread per pair regardless of who starts it', () => {
    expect(orderedPair('b', 'a')).toEqual(['a', 'b'])
    expect(orderedPair('a', 'b')).toEqual(['a', 'b'])
  })
})
