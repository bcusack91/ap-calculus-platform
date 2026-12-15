// @vitest-environment jsdom
/**
 * Owner, 2026-12-15: inside a lesson, a student may flip a flashcard back
 * over as often as they like. The spaced-repetition review must NOT offer
 * that: there the answer stays up until the card is rated.
 */
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import fs from 'fs'
import path from 'path'

vi.mock('@/components/MathText', () => ({ MathText: ({ text }: { text: string }) => <span>{text}</span> }))

import ReviewFlashcards from '@/components/video/ReviewFlashcards'

// jsdom has no scrollIntoView; the card run scrolls itself into view on mount.
Element.prototype.scrollIntoView = vi.fn()

afterEach(cleanup)

describe('in-lesson flashcards', () => {
  it('flip back to the question and over again, then still rate the card', () => {
    const onComplete = vi.fn()
    render(<ReviewFlashcards cards={[{ front: 'Q one', back: 'A one' }]} videoTitle={null} continueTo="the recap" startStudying onComplete={onComplete} onContinue={() => {}} />)
    fireEvent.click(screen.getByRole('button', { name: 'Show the answer' }))
    expect(screen.getByText('A one')).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: /Flip back/ }))
    expect(screen.queryByText('A one')).toBeNull()
    expect(screen.getByText('Q one')).toBeTruthy()
    // Rating waits for the answer again.
    expect(screen.queryByRole('button', { name: /Got it/ })).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: 'Show the answer' }))
    fireEvent.click(screen.getByRole('button', { name: /Got it/ }))
    expect(onComplete).toHaveBeenCalledOnce()
  })
})

describe('the spaced-repetition review', () => {
  it('has no flip-back control', () => {
    for (const file of ['src/app/flashcards/review/start/page.tsx', 'src/components/FlashcardStudySession.tsx', 'src/components/cloze-flashcard.tsx']) {
      const src = fs.readFileSync(path.join(process.cwd(), file), 'utf8')
      expect(src, file).not.toMatch(/flip back/i)
    }
  })
})
