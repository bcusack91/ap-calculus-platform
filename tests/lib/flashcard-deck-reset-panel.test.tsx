// @vitest-environment jsdom
/** The "Reset deck" box: nothing happens until a subject, a kind of reset and the typed word are all given. */
import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, cleanup, fireEvent } from '@testing-library/react'
import FlashcardDeckReset from '@/components/FlashcardDeckReset'

const posts: Record<string, unknown>[] = []
const serve = (defaultSubject: string | null) =>
  vi.stubGlobal('fetch', vi.fn(async (_u: string, init?: RequestInit) => {
    if (init?.method === 'POST') {
      posts.push(JSON.parse(String(init.body)))
      return new Response(JSON.stringify({ mode: 'empty', courseSlug: 'mcat-prep', cards: 98 }))
    }
    return new Response(JSON.stringify({ subjects: [{ courseSlug: 'mcat-prep', name: 'MCAT Prep', cards: 98 }, { courseSlug: 'sat-prep', name: 'SAT Prep', cards: 12 }], defaultSubject }))
  }))
afterEach(() => { cleanup(); vi.unstubAllGlobals(); posts.length = 0 })

describe('FlashcardDeckReset', () => {
  it('stays closed until asked, then needs a kind of reset and the typed word', async () => {
    serve('mcat-prep')
    const onChanged = vi.fn()
    render(<FlashcardDeckReset onChanged={onChanged} />)
    expect(screen.queryByLabelText(/Type/)).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Reset deck…' }))
    expect(await screen.findByText('2. How do you want to reset it?')).toBeTruthy()
    // Neither kind is chosen for the student.
    const radios = screen.getAllByRole('radio') as HTMLInputElement[]
    expect(radios.every((r) => !r.checked)).toBe(true)
    const confirm = () => screen.getAllByRole('button').find((b) => b.textContent !== 'Cancel' && b.textContent !== 'Reset deck…') as HTMLButtonElement
    expect(confirm().disabled).toBe(true)

    fireEvent.click(screen.getByLabelText(/Empty the deck/))
    expect(confirm().textContent).toBe('Empty my MCAT Prep cards')
    expect(confirm().disabled).toBe(true)
    fireEvent.change(screen.getByLabelText(/to confirm/), { target: { value: 'rese' } })
    expect(confirm().disabled).toBe(true)
    fireEvent.change(screen.getByLabelText(/to confirm/), { target: { value: 'Reset' } })
    expect(confirm().disabled).toBe(false)
    fireEvent.click(confirm())
    expect(await screen.findByText('Done. 98 cards in MCAT Prep left your decks.')).toBeTruthy()
    expect(posts).toEqual([{ courseSlug: 'mcat-prep', mode: 'empty', confirm: 'Reset' }])
    expect(onChanged).toHaveBeenCalled()
  })

  it('on Personal no subject is pre-chosen, so the button stays off until one is picked', async () => {
    serve(null)
    render(<FlashcardDeckReset />)
    fireEvent.click(screen.getByRole('button', { name: 'Reset deck…' }))
    const select = (await screen.findByLabelText('1. Which subject?')) as HTMLSelectElement
    expect(select.value).toBe('none')
    fireEvent.click(screen.getByLabelText(/Keep the cards, start them over/))
    fireEvent.change(screen.getByLabelText(/to confirm/), { target: { value: 'reset' } })
    const confirm = screen.getAllByRole('button').find((b) => b.textContent === 'Reset') as HTMLButtonElement
    expect(confirm.disabled).toBe(true)
    fireEvent.change(select, { target: { value: '' } }) // All subjects
    expect(screen.getByRole('button', { name: 'Start all my cards over' })).toBeTruthy()
  })
})
