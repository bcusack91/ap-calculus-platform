/**
 * Plan A2 check: every ranking / public-stat query uses the real-player
 * filter, so practice bots, hidden (owner/test) accounts, demo students and
 * (for public lists) under-13 students never appear.
 */
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  REAL_USER,
  isAIOpponent,
  isPubliclyRankable,
  isUnder13,
  practiceBotLabel,
  publicRankedUserWhere,
} from '@/lib/ai-opponent'

const root = join(__dirname, '..', '..', '..')
const read = (p: string) => readFileSync(join(root, p), 'utf8')

describe('real-player filters', () => {
  it('REAL_USER excludes bots, hidden and demo accounts', () => {
    expect(REAL_USER).toMatchObject({ isBot: false, hideFromRankings: false, isDemo: false })
    expect(JSON.stringify(REAL_USER)).toContain('@studyai.com')
  })

  it('public rankings also exclude under-13 (unknown birth year allowed)', () => {
    const w = publicRankedUserWhere(new Date('2026-06-01T00:00:00Z'))
    expect(w.OR).toEqual([{ birthYear: null }, { birthYear: { lte: 2013 } }])
    expect(isUnder13(2014, new Date('2026-06-01T00:00:00Z'))).toBe(true)
    expect(isUnder13(2013, new Date('2026-06-01T00:00:00Z'))).toBe(false)
  })

  it('isPubliclyRankable mirrors the where clause', () => {
    const now = new Date('2026-06-01T00:00:00Z')
    expect(isPubliclyRankable({ id: 'u', email: 'kid@x.com', birthYear: 2008 }, now)).toBe(true)
    expect(isPubliclyRankable({ id: 'u', email: 'kid@x.com', birthYear: 2015 }, now)).toBe(false)
    expect(isPubliclyRankable({ id: 'u', email: 'a@x.com', hideFromRankings: true }, now)).toBe(false)
    expect(isPubliclyRankable({ id: 'u', email: 'a@x.com', isDemo: true }, now)).toBe(false)
    expect(isPubliclyRankable({ id: 'u', email: 'ai-teammate@studyai.com' }, now)).toBe(false)
  })
})

describe('bots', () => {
  it('isAIOpponent matches the whole @studyai.com domain, ai-bot and isBot', () => {
    expect(isAIOpponent('x', 'ai-opponent@studyai.com')).toBe(true)
    expect(isAIOpponent('x', 'ai-teammate@studyai.com')).toBe(true)
    expect(isAIOpponent('x', 'AI-Opponent-2@StudyAI.com')).toBe(true)
    expect(isAIOpponent('ai-bot', null)).toBe(true)
    expect(isAIOpponent('x', 'someone@else.com', true)).toBe(true)
    expect(isAIOpponent('x', 'student@school.org')).toBe(false)
  })

  it('bots keep a human first name but are always labelled', () => {
    expect(practiceBotLabel('Alex')).toBe('Practice bot · Alex')
    expect(practiceBotLabel('Alex K.')).toBe('Practice bot · Alex')
    expect(practiceBotLabel('Practice bot · Sam')).toBe('Practice bot · Sam')
    expect(practiceBotLabel('AI Teammate')).toBe('Practice bot')
    expect(practiceBotLabel(null)).toBe('Practice bot')
  })
})

describe('every ranking query uses the filter', () => {
  const sources: Array<[string, RegExp]> = [
    ['src/lib/rating/leaderboard-server.ts', /publicRankedProfileWhere\(\)/],
    ['src/lib/rating/leaderboard-server.ts', /user: publicRankedUserWhere\(\)/],
    ['src/app/api/leaderboard/me/route.ts', /publicRankedProfileWhere\(\)/],
    ['src/app/api/stats/route.ts', /prisma\.user\.count\(\{ where: \{ \.\.\.REAL_USER/],
    ['src/app/api/stats/route.ts', /player1: REAL_USER, player2: REAL_USER/],
    ['src/app/api/dashboard/progress-comparison/route.ts', /"isBot" = false AND u\."hideFromRankings" = false AND u\."isDemo" = false/],
    ['src/app/api/dashboard/progress-comparison/route.ts', /user: REAL_USER/],
  ]
  for (const [file, re] of sources) {
    it(`${file} filters with ${re.source.slice(0, 40)}`, () => {
      expect(read(file)).toMatch(re)
    })
  }

  it('the leaderboard page and API read through the shared filtered query', () => {
    expect(read('src/app/leaderboard/page.tsx')).toMatch(/allTimeLeaderboard\(/)
    expect(read('src/app/api/leaderboard/route.ts')).toMatch(/allTimeLeaderboard\(/)
    expect(read('src/app/leaderboard/page.tsx')).not.toMatch(/competitiveProfile\.findMany/)
  })

  it('no ranking query orders profiles or ladders without the filter', () => {
    const src = read('src/lib/rating/leaderboard-server.ts')
    const finds = src.match(/\.(competitiveProfile|ladderRating)\.(findMany|groupBy|count)\(\{[\s\S]*?where:[^\n]*/g) ?? []
    expect(finds.length).toBeGreaterThan(0)
    for (const f of finds) {
      if (/where: \{ userId \}/.test(f)) continue // the viewer's own private rows
      expect(f).toMatch(/publicRanked(User|Profile)Where/)
    }
  })

  it('league placement only happens for publicly rankable players', () => {
    expect(read('src/lib/rating/settle-server.ts')).toMatch(/if \(rated && player\.rankable\)/)
  })
})
