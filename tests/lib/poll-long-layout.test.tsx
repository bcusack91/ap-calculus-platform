// @vitest-environment jsdom
/** Long polls (a passage, two tables) use two columns; short ones are untouched. */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'

vi.mock('@/components/MathText', async () => {
  const React = await import('react')
  return { MathText: ({ text, inline }: { text: string; inline?: boolean }) => React.createElement(inline ? 'span' : 'div', null, text) }
})
vi.mock('@excalidraw/excalidraw', () => ({ Excalidraw: () => null, CaptureUpdateAction: {} }))
vi.mock('@excalidraw/excalidraw/index.css', () => ({}))

import SlideDeckSection from '@/components/SlideDeckSection'
import { deckPalette, PollSlideView, splitLongPoll } from '@/components/SlideVisuals'

const options = ['1.08%', '20%', '10%', '30%']
const table = (h: string) => `| ${h} | Value |\n|---|---|\n| 1 | 2 |\n| 2 | 3 |\n| 3 | 4 |\n| 4 | 5 |`
const twoTables = `Two tables are shown.\n\nTable 1\n\n${table('A')}\n\nTable 2\n\n${table('B')}\n\nWhat was the concentration?`

describe('splitLongPoll', () => {
  it('leaves a poll that fits alone', () => {
    expect(splitLongPoll('What is $2 + 2$?', ['3', '4', '5', '6'])).toBeNull()
    expect(splitLongPoll('The ferry runs twice a [day, most islanders] plan ahead.\n\nWhich choice is correct?', options)).toBeNull()
    expect(splitLongPoll('A study.\n\n| Cup | Mass |\n|---|---|\n| A | 2 |\n| B | 3 |\n\nWhich is greatest?', options)).toBeNull()
  })
  it('separates what is read from what is asked', () => {
    expect(splitLongPoll(twoTables, options)?.ask).toBe('What was the concentration?')
    const passage = 'A sentence of the passage that runs on for a while. '.repeat(16).trim()
    expect(splitLongPoll(`${passage}\n\nThe main idea is that:`, options)).toEqual({ context: passage, ask: 'The main idea is that:' })
  })
})

describe('PollSlideView in two columns', () => {
  afterEach(cleanup)
  it('keeps tallies, the correct mark, the explanation and tapping', () => {
    const pick = vi.fn()
    render(
      <PollSlideView question={twoTables} options={options} palette={deckPalette('T')} chipText="Poll" showTallies explanation="Work backward."
        states={[{ count: 1, pct: 25, mine: true }, { count: 3, pct: 75, correct: true }, {}, {}]} onPick={pick} />,
    )
    expect(document.querySelector('[data-poll-columns]')).toBeTruthy()
    for (const t of ['3 · 75%', '✓ correct', 'your answer', 'Work backward.', 'Table 1', 'Table 2']) expect(screen.getByText(t)).toBeTruthy()
    fireEvent.click(screen.getByText('20%'))
    expect(pick).toHaveBeenCalledWith(1)
  })
})

describe('a student on a phone', () => {
  beforeEach(() => {
    vi.stubGlobal('ResizeObserver', class { observe() {} unobserve() {} disconnect() {} })
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ width: 358, height: 0, x: 0, y: 0, top: 0, left: 0, right: 358, bottom: 0, toJSON: () => ({}) } as DOMRect)
  })
  afterEach(() => { cleanup(); vi.unstubAllGlobals(); vi.restoreAllMocks() })

  it('sees the two-column frame with the answer buttons under it', async () => {
    const posts: Record<string, unknown>[] = []
    vi.stubGlobal('fetch', vi.fn(async (url: string, init?: RequestInit) => {
      if (init?.method === 'POST') { posts.push(JSON.parse(String(init.body))); return { ok: true, json: async () => ({}) } }
      return { ok: true, json: async () => ({ deck: {
        id: 'd', title: 'T', topicSlug: 't', currentSlide: 0, slideCount: 1, revealed: [], status: 'ACTIVE', youAreTeacher: false, annotation: { rev: 0 },
        poll: { myAnswer: null, answered: 0 },
        ...(url.includes('full=1') ? { slides: [{ kind: 'poll', question: twoTables, options }] } : { currentReveal: null }),
      } }) }
    }))
    render(<SlideDeckSection sessionId="s" youAreTeacher={false} classroomId="c" />)
    const strip = await screen.findByRole('group', { name: 'Answer' })
    const columns = document.querySelector('[data-slide-stage] [data-poll-columns]')!
    expect(columns).toBeTruthy()
    expect(columns.compareDocumentPosition(strip) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    const buttons = [...strip.querySelectorAll('button')]
    expect(buttons.map((b) => b.textContent)).toEqual(['A', 'B', 'C', 'D'])
    fireEvent.click(buttons[1])
    await waitFor(() => expect(posts.some((p) => Object.values(p).includes(1))).toBe(true))
  })
})
