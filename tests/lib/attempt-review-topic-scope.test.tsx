// @vitest-environment jsdom
/**
 * MCAT diagnostic review: the "Topics" filter (All / studied / not yet
 * studied) narrows every tab, and the "On topics you've studied" line shows
 * under the score (src/lib/mcat-studied-split.ts).
 */
import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, cleanup, fireEvent } from '@testing-library/react'

vi.mock('@/lib/katex-lazy', () => ({ preloadKatex: () => Promise.resolve(), renderKatexSync: (s: string) => s }))

import AttemptReview, { type AttemptReviewData, type AttemptReviewItem } from '@/components/AttemptReview'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function item(over: Partial<AttemptReviewItem>): AttemptReviewItem {
  return {
    index: 0,
    questionKey: `q:${over.index ?? 0}`,
    question: 'Q?',
    options: ['Alpha', 'Bravo', 'Charlie', 'Delta'],
    correctIndex: 1,
    explanation: 'Because Bravo.',
    passage: null,
    chosenIndex: 1,
    chosenText: null,
    flagged: false,
    durationMs: null,
    ...over,
  }
}

const attempt: AttemptReviewData = {
  kind: 'diagnostic',
  id: 'd1',
  title: 'MCAT diagnostic',
  course: 'mcat',
  takenAt: '2026-12-05T03:15:00.000Z',
  score: { correct: 2, total: 4, label: '487' },
  backHref: '/mcat-diagnostic',
  items: [
    item({ index: 0, question: 'Studied miss', chosenIndex: 0, studied: true }),
    item({ index: 1, question: 'Studied right', studied: true }),
    item({ index: 2, question: 'Unstudied miss', chosenIndex: 3, studied: false }),
    item({ index: 3, question: 'CARS miss', chosenIndex: 2, studied: null }),
  ],
  studiedSplit: { studied: { correct: 1, total: 2 }, notStudied: { correct: 0, total: 1 }, notCounted: 1, topicsCleared: 15 },
}

describe('AttemptReview topic filter', () => {
  it('shows the split line and narrows the tabs to studied topics', () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.resolve(new Response(JSON.stringify({ stats: [] }), { status: 200 }))))
    render(<AttemptReview attempt={attempt} />)
    expect(screen.getByText(/On topics you've studied/)).toBeTruthy()
    // Missed tab by default: all three misses.
    expect(screen.getByText('Studied miss')).toBeTruthy()
    expect(screen.getByText('Unstudied miss')).toBeTruthy()
    expect(screen.getByText('CARS miss')).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: "Topics you've studied (2)" }))
    expect(screen.getByText('Studied miss')).toBeTruthy()
    expect(screen.queryByText('Unstudied miss')).toBeNull()
    expect(screen.queryByText('CARS miss')).toBeNull()
    expect(screen.getByRole('button', { name: 'Missed (1)' })).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: 'Not yet studied (1)' }))
    expect(screen.getByText('Unstudied miss')).toBeTruthy()
    expect(screen.queryByText('Studied miss')).toBeNull()
  })

  it('uses teacher wording and hides the filter for attempts without studied flags', () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.resolve(new Response(JSON.stringify({ stats: [] }), { status: 200 }))))
    render(<AttemptReview attempt={attempt} studentName="Jaslyn" />)
    expect(screen.getByRole('button', { name: 'Studied topics (2)' })).toBeTruthy()
    cleanup()
    render(<AttemptReview attempt={{ ...attempt, studiedSplit: null, items: attempt.items.map((i) => (i ? { ...i, studied: undefined } : i)) }} />)
    expect(screen.queryByRole('group', { name: 'Filter by topic' })).toBeNull()
  })
})
