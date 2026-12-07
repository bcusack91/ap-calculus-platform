/**
 * Owner, 2026-12-07: a deck's polls must not be exit-quiz questions. A lesson
 * with enough practice questions of its own polls from those instead.
 */
import { describe, it, expect } from 'vitest'
import { MIN_OWN_POLLS, ownPolls } from '@/lib/slide-deck'

const q = (question: string) => ({ question })

describe('ownPolls', () => {
  it('drops lesson questions that are also exit-quiz items, whatever the spacing or case', () => {
    const stems = new Set(['what is the vertex of y = x^2?'])
    const own = ownPolls([q('What is the  vertex of y = x^2?'), q('Solve x^2 = 9.')], stems)
    expect(own.map((p) => p.question)).toEqual(['Solve x^2 = 9.'])
  })

  it('keeps one copy of a question the lesson asks twice', () => {
    expect(ownPolls([q('Solve x^2 = 9.'), q('solve x^2 = 9.')], new Set())).toHaveLength(1)
  })

  it('a lesson whose exit quiz is built from its own questions has none of its own', () => {
    const lesson = Array.from({ length: 12 }, (_, i) => q(`Question ${i}`))
    const stems = new Set(lesson.map((l) => l.question.toLowerCase()))
    expect(ownPolls(lesson, stems).length).toBeLessThan(MIN_OWN_POLLS)
  })
})
