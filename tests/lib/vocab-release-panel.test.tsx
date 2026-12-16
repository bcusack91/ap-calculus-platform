// @vitest-environment jsdom
/** The teacher's word-release box: one per deck the class teaches, each releasing its own deck. */
import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, cleanup, fireEvent, waitFor } from '@testing-library/react'
import VocabReleasePanel from '@/components/teacher/VocabReleasePanel'

const deck = (key: string, label: string) => ({
  key, label, orderNote: 'most common first', totalWords: 369, suggested: 15, max: 100,
  students: [{ id: 's1', name: 'Ana', held: 0, attended: null }, { id: 's2', name: 'Ben', held: 15, attended: null }],
})
const posts: Record<string, unknown>[] = []
const serve = (decks: unknown[]) =>
  vi.stubGlobal('fetch', vi.fn(async (_u: string, init?: RequestInit) => {
    if (init?.method === 'POST') {
      posts.push(JSON.parse(String(init.body)))
      return new Response(JSON.stringify({ results: [{ released: 15 }] }))
    }
    return new Response(JSON.stringify({ decks }))
  }))
afterEach(() => { cleanup(); vi.unstubAllGlobals(); posts.length = 0 })

describe('VocabReleasePanel', () => {
  it('an ASVAB class releases ASVAB words to the ticked students', async () => {
    serve([deck('asvab', 'ASVAB')])
    render(<VocabReleasePanel classroomId="c1" />)
    expect(await screen.findByText('ASVAB vocabulary')).toBeTruthy()
    expect(screen.queryByText('SAT vocabulary')).toBeNull()
    fireEvent.click(screen.getByLabelText('Ben'))
    fireEvent.click(screen.getByRole('button', { name: /Give 15 words to 1 selected student/ }))
    expect(await screen.findByText(/Released 15 words to 1 student/)).toBeTruthy()
    expect(posts).toEqual([{ deck: 'asvab', count: 15, studentIds: ['s1'] }])
  })

  it('shows a box for each deck, and nothing for other classes', async () => {
    serve([deck('sat', 'SAT'), deck('asvab', 'ASVAB')])
    const { unmount } = render(<VocabReleasePanel classroomId="c1" />)
    expect(await screen.findByText('SAT vocabulary')).toBeTruthy()
    expect(screen.getByText('ASVAB vocabulary')).toBeTruthy()
    unmount()
    serve([])
    const { container } = render(<VocabReleasePanel classroomId="c2" />)
    await waitFor(() => expect(fetch).toHaveBeenCalled())
    expect(container.textContent).toBe('')
  })
})
