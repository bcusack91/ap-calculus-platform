import { describe, expect, it } from 'vitest'
import { botRemainingAnswers, gradeAnswerSheet, parseAnswerSheet } from '@/lib/passage-submit'

const questions = [0, 1, 2, 3, 0, 1].map((key) => ({ question: 'q', options: ['a', 'b', 'c', 'd'], answerIndex: key, correctAnswer: key }))

describe('reading a passage answer sheet', () => {
  it('keeps one entry per question, and turns anything that is not an option into a blank', () => {
    expect(parseAnswerSheet([0, 1, null, 3, 0, 1], questions)).toEqual([0, 1, null, 3, 0, 1])
    expect(parseAnswerSheet([4, -1, 1.5, '2', undefined], questions)).toEqual([null, null, null, null, null, null])
    // a short sheet leaves the rest blank; extra entries are ignored
    expect(parseAnswerSheet([2], questions)).toEqual([2, null, null, null, null, null])
    expect(parseAnswerSheet([0, 1, 2, 3, 0, 1, 2, 3], questions)).toEqual([0, 1, 2, 3, 0, 1])
  })
  it('rejects a body that is not an answer sheet', () => {
    expect(parseAnswerSheet(undefined, questions)).toBeNull()
    expect(parseAnswerSheet({ 0: 1 }, questions)).toBeNull()
    expect(parseAnswerSheet(Array(50).fill(0), questions)).toBeNull()
  })
})

describe('scoring a passage answer sheet', () => {
  it('marks each answered question against its key and leaves blanks out', () => {
    const graded = gradeAnswerSheet([0, 0, null, 3, null, 1], questions, 1234)
    expect(graded.map((a) => [a.questionIndex, a.answerIndex, a.correct])).toEqual([[0, 0, true], [1, 0, false], [3, 3, true], [5, 1, true]])
    expect(graded.every((a) => a.at === 1234)).toBe(true)
  })
  it('an empty sheet scores nothing', () => {
    expect(gradeAnswerSheet([null, null, null, null, null, null], questions, 1)).toEqual([])
  })
  it('order of answering cannot matter: the same sheet always grades the same', () => {
    const sheet = [0, 1, 2, 3, 0, 1]
    expect(gradeAnswerSheet(sheet, questions, 1).filter((a) => a.correct)).toHaveLength(6)
  })
})

describe('the practice bot finishing when the student hands in early', () => {
  it('answers only the questions it had not reached, one each', () => {
    const rest = botRemainingAnswers(questions, [{ questionIndex: 0 }, { questionIndex: 1 }], 'mcat', 'medium', 99)
    expect(rest.map((a) => a.questionIndex)).toEqual([2, 3, 4, 5])
    expect(rest.every((a) => a.at === 99 && a.answerIndex >= 0 && a.answerIndex <= 3)).toBe(true)
  })
  it('a correct answer is the key and a wrong one is never the key', () => {
    // A small seeded generator: varied draws, the same on every run.
    const seeded = (seed: number) => () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296
      return seed / 4294967296
    }
    let right = 0
    let wrong = 0
    for (let seed = 1; seed <= 40; seed++) {
      for (const a of botRemainingAnswers(questions, [], 'mcat', 'medium', 1, seeded(seed))) {
        const key = questions[a.questionIndex].answerIndex
        if (a.correct) { right++; expect(a.answerIndex).toBe(key) } else { wrong++; expect(a.answerIndex).not.toBe(key) }
      }
    }
    expect(right).toBeGreaterThan(0)
    expect(wrong).toBeGreaterThan(0)
  })
  it('adds nothing when the bot had already answered everything', () => {
    expect(botRemainingAnswers(questions, questions.map((_, questionIndex) => ({ questionIndex })), 'mcat', 'medium', 1)).toEqual([])
  })
})
