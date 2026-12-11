import { describe, expect, it } from 'vitest'
import { choosePartPassage, gradePartPassage, publicPartPassage } from '@/lib/part-passage'
import type { PartPassage } from '@/data/mcat/part-passages'

const q = (correctAnswer: number) => ({
  question: 'Q', options: ['a', 'b', 'c', 'd'] as [string, string, string, string], correctAnswer, explanation: 'because',
  optionExplanations: ['1', '2', '3', '4'] as [string, string, string, string], kind: 'passage' as const, module: 1 as const, sirs: 2 as const,
})
const mk = (id: string, slot: 1 | 2): PartPassage => ({ id, lessonKey: 'mcat-es1', slot, title: id, blocks: [{ text: 'p' }], questions: [q(0), q(2)] })
const A = mk('pp-a', 1), B = mk('pp-b', 2)
const d = (n: number) => new Date(2026, 11, n)
const sat = (p: PartPassage, n: number) => ({ passageId: p.id, attemptId: `${p.id}@${n}`, at: d(n) })

describe('choosePartPassage', () => {
  it('has nothing for a topic without passages', () => {
    expect(choosePartPassage([], [d(1)], []).state).toBe('none')
  })
  it('stays locked until the exit quiz is passed', () => {
    expect(choosePartPassage([A, B], [], [])).toMatchObject({ state: 'locked' })
  })
  it('gives the first passage the first time through', () => {
    expect(choosePartPassage([A, B], [d(1)], [])).toMatchObject({ state: 'ready', passage: A, repeat: false })
  })
  it('shows the finished first passage as a review until the part is cleared again', () => {
    expect(choosePartPassage([A, B], [d(1)], [sat(A, 2)])).toMatchObject({ state: 'done', passage: A })
  })
  it('gives the second passage after a later exit-quiz pass', () => {
    expect(choosePartPassage([A, B], [d(1), d(5)], [sat(A, 2)])).toMatchObject({ state: 'ready', passage: B, repeat: true })
  })
  it('does not count a second pass made before the first passage was finished', () => {
    expect(choosePartPassage([A, B], [d(1), d(2)], [sat(A, 3)])).toMatchObject({ state: 'done', passage: A })
  })
  it('ends on a review of the last passage once both are done', () => {
    expect(choosePartPassage([A, B], [d(1), d(5), d(9)], [sat(A, 2), sat(B, 6)])).toMatchObject({ state: 'done', passage: B })
  })
  it('with one passage only, a repeat shows the review', () => {
    expect(choosePartPassage([A], [d(1), d(5)], [sat(A, 2)])).toMatchObject({ state: 'done', passage: A })
  })
})

describe('publicPartPassage / gradePartPassage', () => {
  it('sends no key or explanation before the passage is answered', () => {
    const text = JSON.stringify(publicPartPassage(A))
    expect(text).not.toContain('correctAnswer')
    expect(text).not.toContain('because')
    expect(text).not.toContain('optionExplanations')
  })
  it('grades picks, treating a missing or out-of-range answer as skipped', () => {
    const r = gradePartPassage(A, [0, 7])
    expect(r).toMatchObject({ score: 1, total: 2 })
    expect(r.questions[1].chosenIndex).toBeNull()
  })
})
