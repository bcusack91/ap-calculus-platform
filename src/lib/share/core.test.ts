import { describe, it, expect } from 'vitest'
import { buildPayload, cleanPath, shareCardCopy, shareDisplayName, shareText, NO_NAME_LABEL, type SharePayload } from './core'
import { makeShareToken, readShareToken } from './token'

const NOW = new Date('2026-12-14T12:00:00Z')

describe('shareDisplayName (no last names, none under 13)', () => {
  it('uses the first name only', () => {
    expect(shareDisplayName({ name: 'Maya Johnson', birthYear: 2009 }, NOW)).toBe('Maya')
  })
  it('shows no name at all for under-13', () => {
    expect(shareDisplayName({ name: 'Maya Johnson', birthYear: 2015 }, NOW)).toBeNull()
    expect(shareDisplayName({ name: 'Sam', alias: 'MathWiz', aliasStatus: 'APPROVED', birthYear: 2016 }, NOW)).toBeNull()
  })
  it('prefers an approved alias', () => {
    expect(shareDisplayName({ name: 'Maya Johnson', alias: 'MathWiz', aliasStatus: 'APPROVED', birthYear: 2008 }, NOW)).toBe('MathWiz')
  })
  it('never names bots, demo accounts, flagged names or emails', () => {
    expect(shareDisplayName({ name: 'Alex', isBot: true }, NOW)).toBeNull()
    expect(shareDisplayName({ name: 'Alex Smith', isDemo: true }, NOW)).toBeNull()
    expect(shareDisplayName({ name: 'Alex Smith', nameFlagged: true }, NOW)).toBeNull()
    expect(shareDisplayName({ name: 'alex@school.org' }, NOW)).toBeNull()
  })
  it('gives staff their first word only on a public card', () => {
    expect(shareDisplayName({ name: 'Jordan Rivera', role: 'TEACHER' }, NOW)).toBe('Jordan')
  })
})

describe('buildPayload', () => {
  it('never takes a name from the request', () => {
    const p = buildPayload({ kind: 'match', subject: 'AP® Biology', score: 8, other: 6, outcome: 'win', name: 'Maya Johnson', n: 'Maya Johnson' }, null, NOW)
    expect(p?.n).toBeNull()
  })
  it('keeps only the first word of the server name', () => {
    const p = buildPayload({ kind: 'match', subject: 'AP® Biology', score: 8, other: 6, outcome: 'win' }, 'Maya Johnson', NOW)
    expect(p?.n).toBe('Maya')
  })
  it('validates each kind', () => {
    expect(buildPayload({ kind: 'nope', subject: 'x' }, null, NOW)).toBeNull()
    expect(buildPayload({ kind: 'diagnostic', subject: 'AP® Biology', score: 9, other: 5 }, null, NOW)).toBeNull()
    expect(buildPayload({ kind: 'match', subject: 'AP® Biology', score: 8 }, null, NOW)).toBeNull()
    expect(buildPayload({ kind: 'rank-up', subject: 'SAT®' }, null, NOW)).toBeNull()
    expect(buildPayload({ kind: 'exit-quiz', subject: 'Limits', score: 9, other: 10 }, null, NOW)).not.toBeNull()
  })
  it('accepts only same-site paths', () => {
    expect(cleanPath('/ap-bio-diagnostic')).toBe('/ap-bio-diagnostic')
    expect(cleanPath('//evil.com')).toBeUndefined()
    expect(cleanPath('https://evil.com')).toBeUndefined()
    expect(cleanPath('/a?b=c')).toBeUndefined()
  })
})

describe('share text and card', () => {
  const match: SharePayload = { k: 'match', n: 'Maya', t: 'AP® Biology', s: 8, o: 6, r: 'win' }
  it('share text is first person and carries no name', () => {
    for (const p of [
      match,
      { ...match, n: null },
      { k: 'diagnostic', n: 'Maya', t: 'AP® Biology', s: 40, o: 50 } as SharePayload,
      { k: 'exit-quiz', n: 'Maya', t: 'Limits', s: 9, o: 10 } as SharePayload,
      { k: 'rank-up', n: 'Maya', t: 'SAT®', x: 'Gold' } as SharePayload,
    ]) {
      const text = shareText(p)
      expect(text).not.toContain('Maya')
      expect(text).not.toContain('—')
    }
    expect(shareText(match)).toBe('I won 8–6 in AP® Biology on Study Mondo. Think you can beat me?')
    expect(shareText({ k: 'diagnostic', n: null, t: 'AP® Biology', s: 40, o: 50 })).toContain('80% on the AP® Biology diagnostic')
    expect(shareText({ k: 'diagnostic', n: null, t: 'SAT® practice exam', s: 40, o: 50 })).toContain('on the SAT® practice exam on')
  })
  it('card shows the sharer only, or no name for under-13', () => {
    expect(shareCardCopy(match).title).toBe('Maya won 8–6')
    expect(shareCardCopy({ ...match, n: null }).title).toBe(`${NO_NAME_LABEL} won 8–6`)
  })
})

describe('share tokens', () => {
  const key = 'test-secret'
  it('round-trips and rejects tampering', () => {
    const p: SharePayload = { k: 'rank-up', n: 'Maya', t: 'SAT®', x: 'Gold', i: 1 }
    const token = makeShareToken(p, key)!
    expect(readShareToken(token, key)).toEqual(p)
    const [body, sig] = token.split('.')
    const forged = Buffer.from(JSON.stringify({ ...p, n: 'Someone Else' })).toString('base64url')
    expect(readShareToken(`${forged}.${sig}`, key)).toBeNull()
    expect(readShareToken(`${body}.${sig}x`, key)).toBeNull()
    expect(readShareToken(token, 'other-secret')).toBeNull()
    expect(makeShareToken(p, null)).toBeNull()
  })
})
