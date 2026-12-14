import { describe, expect, it } from 'vitest'
import { formatStat, visibleStats } from './LandingSocialProof'

describe('landing social proof', () => {
  it('shows nothing when the fetch failed or every count is below its floor', () => {
    expect(visibleStats(null)).toEqual([])
    expect(visibleStats({ students: 0, lessonsStudied: 0, flashcardsReviewed: 0, matchesPlayed: 0 })).toEqual([])
    expect(visibleStats({ students: 99, lessonsStudied: 499, flashcardsReviewed: 999, matchesPlayed: 16 })).toEqual([])
  })

  it('shows only the counts that clear their floor, rounded down', () => {
    expect(visibleStats({ students: 1234, matchesPlayed: 20, flashcardsReviewed: 45678 })).toEqual([
      { label: 'Students', value: '1.2K+' },
      { label: 'Flashcard reviews', value: '45K+' },
    ])
  })

  it('never rounds up', () => {
    expect(formatStat(129)).toBe('120+')
    expect(formatStat(1999)).toBe('1.9K+')
    expect(formatStat(2000)).toBe('2K+')
    expect(formatStat(1_250_000)).toBe('1.2M+')
  })
})
