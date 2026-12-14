import { describe, it, expect } from 'vitest'
import { anonymousStudentLabel, bestScores, mvpOf, participationFactor, sideScore, studentNumbers, winningSide } from './scoring'

const t = (m: number) => new Date(Date.UTC(2026, 11, 14, 15, m))
const att = (userId: string, score: number, startMin: number, doneMin: number | null = startMin + 5, answered = 10) => ({
  userId, score, answered, startedAt: t(startMin), completedAt: doneMin == null ? null : t(doneMin),
})

describe('bestScores', () => {
  it('keeps each student best attempt and ignores empty attempts', () => {
    const best = bestScores([att('a', 6, 0), att('a', 9, 10), att('a', 7, 20), att('b', 4, 1), att('c', 0, 2, null, 0)])
    const byId = Object.fromEntries(best.map((b) => [b.userId, b]))
    expect(best).toHaveLength(2) // c answered nothing: not a participant
    expect(byId.a.score).toBe(9)
    expect(byId.a.attempts).toBe(3)
    expect(byId.a.firstStartedAt).toEqual(t(0))
    expect(byId.b.score).toBe(4)
  })

  it('on equal scores keeps the earliest time reached', () => {
    const [a] = bestScores([att('a', 8, 30, 35), att('a', 8, 0, 4)])
    expect(a.achievedAt).toEqual(t(4))
  })
})

describe('participation and class score', () => {
  it('caps participation at 1 and is 0 for empty rosters', () => {
    expect(participationFactor(5, 4)).toBe(1)
    expect(participationFactor(0, 10)).toBe(0)
    expect(participationFactor(3, 0)).toBe(0)
    expect(participationFactor(3, 12)).toBe(0.25)
  })

  it('class score = mean best percent x participation', () => {
    // 3 of 4 played: 8, 6, 10 out of 10 -> mean 80% x 0.75 = 60
    const s = sideScore(bestScores([att('a', 8, 0), att('b', 6, 1), att('c', 10, 2)]), 4, 10)
    expect(s).toEqual({ roster: 4, participants: 3, participation: 0.75, meanPercent: 80, classScore: 60 })
  })

  it('a small full class beats a big class with a few stars (size does not decide it)', () => {
    const small = sideScore(bestScores([att('a', 7, 0), att('b', 7, 0), att('c', 7, 0), att('d', 7, 0), att('e', 7, 0)]), 5, 10)
    const bigStars = sideScore(bestScores([att('x', 10, 0), att('y', 10, 0), att('z', 10, 0)]), 30, 10)
    expect(small.classScore).toBe(70)
    expect(bigStars.classScore).toBe(10)
    expect(winningSide([small.classScore, bigStars.classScore])).toBe(0)
  })

  it('two classes of different sizes with the same performance and turnout tie', () => {
    const s10 = sideScore(bestScores(Array.from({ length: 8 }, (_, i) => att(`a${i}`, 7, i))), 10, 10)
    const s30 = sideScore(bestScores(Array.from({ length: 24 }, (_, i) => att(`b${i}`, 7, i))), 30, 10)
    expect(s10.classScore).toBe(s30.classScore)
    expect(winningSide([s10.classScore, s30.classScore])).toBeNull()
  })

  it('no participants scores 0', () => {
    expect(sideScore([], 20, 10).classScore).toBe(0)
  })
})

describe('MVP and anonymous numbering', () => {
  it('MVP is the top best score, ties to whoever reached it first', () => {
    const best = bestScores([att('a', 9, 10, 20), att('b', 9, 0, 12), att('c', 5, 0)])
    expect(mvpOf(best)?.userId).toBe('b')
    expect(mvpOf([])).toBeNull()
  })

  it('numbers students by first start, never by name or roster order', () => {
    const best = bestScores([att('zed', 5, 3), att('amy', 5, 7), att('kim', 5, 1)])
    const n = studentNumbers(best)
    expect([n.get('kim'), n.get('zed'), n.get('amy')]).toEqual([1, 2, 3])
    expect(anonymousStudentLabel('Westfield HS', 14)).toBe('Westfield HS · Student 14')
  })
})
