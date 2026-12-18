import { describe, expect, it } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { LAG_DAYS, pacedTopicCount, pacedTopics } from '@/lib/daily-question-pacing'
import { TOPIC_SLUGS as CALC_AB } from '@/data/ap-calcab-daily-question'

const on = (iso: string) => new Date(`${iso}T12:00:00Z`)

describe('daily question pacing', () => {
  it('stays three to four weeks behind', () => {
    expect(LAG_DAYS).toBeGreaterThanOrEqual(21)
    expect(LAG_DAYS).toBeLessThanOrEqual(28)
  })

  it('opens the course up through the school year and never goes backwards', () => {
    let last = 0
    for (let d = on('2026-08-15').getTime(); d <= on('2027-08-14').getTime(); d += 86_400_000) {
      const n = pacedTopicCount(20, 'ap', new Date(d))
      expect(n).toBeGreaterThanOrEqual(last)
      expect(n).toBeGreaterThanOrEqual(2)
      expect(n).toBeLessThanOrEqual(20)
      last = n
    }
    expect(last).toBe(20)
  })

  it('shows only early material in the fall and everything by exam season', () => {
    expect(pacedTopicCount(20, 'ap', on('2026-09-10'))).toBe(2)
    expect(pacedTopicCount(20, 'ap', on('2026-12-17'))).toBe(6)
    expect(pacedTopicCount(20, 'ap', on('2027-02-15'))).toBeLessThan(14)
    expect(pacedTopicCount(20, 'ap', on('2027-05-26'))).toBe(20)
    expect(pacedTopicCount(20, 'ap', on('2027-07-04'))).toBe(20)
  })

  it('starts over when a new school year begins', () => {
    expect(pacedTopicCount(20, 'ap', on('2027-08-14'))).toBe(20)
    expect(pacedTopicCount(20, 'ap', on('2027-08-15'))).toBe(2)
  })

  it('runs a non-AP course to June', () => {
    expect(pacedTopicCount(20, 'school', on('2027-05-10'))).toBeLessThan(20)
    expect(pacedTopicCount(20, 'school', on('2027-06-27'))).toBe(20)
  })

  it('in mid-December, AP Calculus AB has no integration yet', () => {
    const topics = pacedTopics(CALC_AB, 'ap', on('2026-12-17'))
    expect(topics[0]).toBe('limits-continuity-calcab')
    expect(topics.some((t) => /integral|integration|substitution/.test(t))).toBe(false)
  })

  it('is used by every class-paced course', () => {
    const dir = path.join(process.cwd(), 'src/data')
    // Not paced on purpose: test prep and college courses follow no school
    // calendar, the English courses have no fixed order, and three math
    // courses draw from one untagged pool.
    const unpaced = new Set(['act', 'sat', 'mcat', 'asvab', 'ochem', 'ap-english-lang', 'ap-english-lit', 'algebra1', 'algebra2', 'geometry'])
    for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('-daily-question.ts'))) {
      const name = f.replace('-daily-question.ts', '')
      const src = fs.readFileSync(path.join(dir, f), 'utf8')
      expect(src.includes('pacedTopics('), name).toBe(!unpaced.has(name))
    }
  })
})
