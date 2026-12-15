// @vitest-environment jsdom
/**
 * The optional review item on an MCAT plan must say it is a review, that it is
 * optional, and that skipping it does not hold up the unit test or the next
 * diagnostic (owner ruling 2026-12-15).
 */
import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import ReviewTopicRow from '@/components/mcat/ReviewTopicRow'

const topic = {
  slug: 'mcat-organic-chemistry-carbonyls-mcat',
  name: 'Carbonyl Chemistry',
  correct: 1,
  total: 3,
  lessonPath: '/topics/mcat-organic-chemistry-carbonyls-mcat/interactive',
  flashcardCount: 12,
  flashcardsPath: '/flashcards/review/start?topic=x',
  exitQuizPath: '/topics/mcat-organic-chemistry-carbonyls-mcat/interactive?exitQuiz=1',
  bestExitSincePercent: null,
  isSatisfied: false,
}

describe('ReviewTopicRow', () => {
  it('labels the item Review and Optional and says skipping does not block anything', () => {
    render(<ReviewTopicRow topic={topic} number={6} />)
    expect(screen.getByText('Review')).toBeTruthy()
    expect(screen.getByText('Optional')).toBeTruthy()
    expect(screen.getByText('6')).toBeTruthy()
    const text = screen.getByTestId('plan-review-topic').textContent ?? ''
    expect(text).toMatch(/missed 2 of 3 questions/)
    expect(text).toMatch(/skipping it does not hold up your unit test or your next diagnostic/)
    expect(text).not.toMatch(/—/) // no em dashes in student-facing text
    expect(screen.getByRole('link', { name: 'Review the lesson' })).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Retake the exit quiz' })).toBeTruthy()
  })

  it('shows Reviewed once the exit quiz is passed again', () => {
    render(<ReviewTopicRow topic={{ ...topic, isSatisfied: true, bestExitSincePercent: 90 }} />)
    expect(screen.getByText('Reviewed')).toBeTruthy()
    expect(screen.queryByRole('link', { name: 'Review the lesson' })).toBeNull()
  })
})
