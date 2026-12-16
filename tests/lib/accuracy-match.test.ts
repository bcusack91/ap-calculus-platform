/** Owner, 2026-12-16: in an Accuracy Challenge, 1 right out of 1 must not beat 19 out of 20. */
import { describe, expect, it } from 'vitest'
import { accuracyMatchWinner, accuracySide } from '@/lib/accuracy-match'

const run = (right: number, wrong: number, lastAt?: number) =>
  accuracySide([...Array(right).fill(true), ...Array(wrong).fill(false)].map((correct, i, all) => ({ correct, ...(lastAt && i === all.length - 1 ? { at: lastAt } : {}) })), 20)

describe('Accuracy Challenge winner', () => {
  it('19 of 20 beats 1 of 1, either way round', () => {
    expect(accuracyMatchWinner(run(1, 0), run(19, 1))).toBe('player2')
    expect(accuracyMatchWinner(run(19, 1), run(1, 0))).toBe('player1')
  })
  it('an unanswered question is a wrong one', () => {
    expect(run(1, 0).share).toBe(0.05)
    expect(run(10, 0).share).toBe(run(10, 10).share)
  })
  it('equal scores: more answered, then the sooner finish, then a tie', () => {
    expect(accuracyMatchWinner(run(10, 0, 100), run(10, 10, 900))).toBe('player2')
    expect(accuracyMatchWinner(run(15, 5, 800), run(15, 5, 900))).toBe('player1')
    expect(accuracyMatchWinner(run(15, 5, 900), run(15, 5, 900))).toBeNull()
    expect(accuracyMatchWinner(run(15, 5), run(15, 5, 900))).toBeNull()
    expect(accuracyMatchWinner(run(0, 0), run(0, 0))).toBeNull()
  })
})
