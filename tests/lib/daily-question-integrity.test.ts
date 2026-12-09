/**
 * Question of the Day integrity (student report, 2026-12-08).
 *
 * Regressions guarded:
 *  - the SAT Question of the Day served exit-quiz questions whose key is
 *    `correctIndex`, but the page reads `correctAnswer`, so every answer was
 *    marked incorrect and no option showed as correct;
 *  - its pool was an unseeded random draw, so each request got a different
 *    "question of the day";
 *  - AP Biology and AP Physics 2 rotated through retired topic slugs with no
 *    exit quiz, so their page errored on those days;
 *  - the dashboard daily question graded a set loaded before 00:00 UTC against
 *    the next day's questions.
 */
import { readFileSync, readdirSync } from 'fs'
import { describe, expect, it } from 'vitest'
import { getDailyQuestions } from '@/data/sat-daily-question'
import { generateExitQuiz } from '@/data/exit-quizzes'
import { gradingDay } from '@/lib/daily-challenge'

describe('SAT Question of the Day', () => {
  it('serves each question with its key as correctAnswer', async () => {
    for (const dq of await getDailyQuestions()) {
      const q = dq.question
      expect(Number.isInteger(q.correctAnswer)).toBe(true)
      expect(q.correctAnswer).toBe(q.correctIndex)
      expect(q.correctAnswer).toBeGreaterThanOrEqual(0)
      expect(q.correctAnswer).toBeLessThan(q.options.length)
    }
  })

  it('is the same question on every request that day', async () => {
    const a = await getDailyQuestions()
    const b = await getDailyQuestions()
    expect(b.map((d) => [d.question.question, d.question.options])).toEqual(a.map((d) => [d.question.question, d.question.options]))
  })
})

describe('daily-question topic lists', () => {
  const modules = readdirSync('src/data').filter((f) => f.endsWith('-daily-question.ts'))
  it.each(modules.filter((f) => readFileSync(`src/data/${f}`, 'utf8').includes('generateExitQuiz')))('%s only names topics that have an exit quiz', async (f) => {
    const src = readFileSync(`src/data/${f}`, 'utf8')
    const slugs = [...src.matchAll(/^\s*'([a-z0-9-]+)',/gm)].map((m) => m[1])
    expect(slugs.length).toBeGreaterThan(0)
    const missing: string[] = []
    for (const s of slugs) await generateExitQuiz(s, 1).catch(() => missing.push(s))
    expect(missing).toEqual([])
  }, 60_000)
})

describe('dashboard daily question grading day', () => {
  const now = new Date('2026-12-09T00:05:00Z')
  it('grades against the day that was served, today or yesterday', () => {
    expect(gradingDay('2026-12-08', now)).toBe('2026-12-08')
    expect(gradingDay('2026-12-09', now)).toBe('2026-12-09')
  })
  it('falls back to today for a missing or stale day', () => {
    expect(gradingDay(undefined, now)).toBe('2026-12-09')
    expect(gradingDay('2026-12-01', now)).toBe('2026-12-09')
    expect(gradingDay('2026-12-10', now)).toBe('2026-12-09')
  })
})
