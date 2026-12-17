// @vitest-environment jsdom
/**
 * The unit-test page from menu to the end of "Fix what you missed": new
 * version offered first, repeat scores labelled, missed questions explained,
 * new ones to try, then more practice or the full lessons and flashcards.
 */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'

vi.mock('@/components/ad-banner', () => ({ InArticleAd: () => null }))
vi.mock('@/components/ToolPageSeoBody', () => ({ ToolPageSeoBody: () => null }))
vi.mock('@/lib/analytics', () => ({ trackUnitTestComplete: vi.fn() }))

import UnitTestsClient from '@/components/UnitTestsClient'
import type { CourseUnitTestConfig } from '@/lib/unit-tests/engine'

const pool = ['alpha', 'beta'].flatMap((topicSlug) => Array.from({ length: 30 }, (_, i) => ({
  question: `${topicSlug} question ${i}`, options: [`right ${topicSlug} ${i}`, `wrong a ${i}`, `wrong b ${i}`, `wrong c ${i}`],
  correctAnswer: 0, explanation: `why ${topicSlug} ${i}`, domain: 'u1', topicSlug,
})))
const config: CourseUnitTestConfig = {
  courseSlug: 'geometry', courseHubHref: '/geometry', courseTitle: 'Geometry', unitTestRoute: '/geometry-unit-tests', pool,
  units: [{ id: 'u1', unitNumber: 1, name: 'Unit 1: Shapes', shortName: 'Shapes', description: '', topicSlugs: [], exam_weight: '10%', color: '', icon: '' }],
}
const recap = (name: string) => ({
  title: `${name} basics`, points: [`${name} rule`], example: { problem: `${name} problem`, solution: `${name} solution` }, watchOut: `${name} trap`,
  lessons: [{ title: `${name} lesson`, href: `/topics/${name}`, cards: 12, cardsHref: `/flashcards/${name}` }],
})

let taken: unknown[] = []
let recapsWork = true
let historyWorks = true
const posts: { url: string; body: Record<string, unknown> }[] = []
beforeEach(() => {
  taken = []; recapsWork = true; historyWorks = true; posts.length = 0; localStorage.clear()
  window.scrollTo = vi.fn() as never
  vi.stubGlobal('confirm', () => true); window.confirm = () => true
  vi.stubGlobal('fetch', vi.fn(async (url: string, init?: RequestInit) => {
    if (init?.method === 'POST') { posts.push({ url, body: JSON.parse(String(init.body)) }); return Response.json({ id: 'a1' }) }
    if (url.includes('/history')) return !historyWorks ? new Response('', { status: 429 }) : Response.json({ viewer: 'me', taken })
    return recapsWork ? Response.json({ recaps: { alpha: recap('alpha'), beta: recap('beta') } }) : new Response('', { status: 500 })
  }))
})
afterEach(() => { cleanup(); vi.unstubAllGlobals() })

const click = (name: string | RegExp) => act(async () => { fireEvent.click(screen.getAllByRole('button', { name })[0]) })
const open = () => act(async () => { render(<UnitTestsClient config={config} />) })
/** Answer every question on the test: right ones by topic, the rest wrong. */
async function take(rightTopics: string[]) {
  for (let i = 0; i < 12; i++) {
    const right = screen.getByRole('button', { name: /right (alpha|beta)/ })
    const isRight = rightTopics.some((t) => right.textContent!.includes(`right ${t}`))
    await act(async () => { fireEvent.click(isRight ? right : screen.getAllByRole('button', { name: /wrong a/ })[0]) })
    if (i < 11) await click(/^Next/)
  }
  await click(/^Submit/)
}

describe('unit test page', () => {
  it('reviews only the missed topic, then offers practice and the lessons', async () => {
    await open()
    await click(/^Start version 1, All new questions/)
    await take(['alpha'])
    expect(posts[0].body).toMatchObject({ variant: 1, layout: 2, correct: 6 })
    expect(screen.queryByText(/Repeat score/)).toBeNull()
    // The full lessons stay one click away, without doing the review.
    expect(screen.getByRole('link', { name: /Full lesson: beta lesson/ }).getAttribute('href')).toBe('/topics/beta')

    await click('Start the review')
    expect(screen.getByRole('heading', { name: 'beta basics' })).toBeTruthy()
    expect(screen.getByText('beta rule')).toBeTruthy()
    expect(screen.getAllByText(/^Your answer/)).toHaveLength(6)
    expect(screen.queryByText('beta solution')).toBeNull()
    await click('Show the solution')
    expect(screen.getByText('beta solution')).toBeTruthy()

    const practice = within(screen.getByRole('heading', { name: 'Now try these' }).closest('section')!)
    const rights = practice.getAllByRole('button', { name: /right beta/ })
    expect(rights).toHaveLength(4)
    await act(async () => { rights.slice(0, 3).forEach((b) => fireEvent.click(b)) })
    await act(async () => { fireEvent.click(practice.getAllByRole('button', { name: /wrong a/ })[3]) })
    expect(practice.getByText('Not quite.', { exact: false })).toBeTruthy()
    await click('Finish review')

    expect(screen.getByText(/3 of 4 practice questions right/)).toBeTruthy()
    expect((posts.at(-1)!.body.answers as { correct: boolean }[]).map((a) => a.correct)).toEqual([true, true, true, false])
    expect(screen.getByRole('button', { name: /Take version 2\s*All new questions/ })).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Pick another unit' })).toBeTruthy()
    expect(screen.getByRole('link', { name: /Full lesson: beta lesson/ })).toBeTruthy()
    expect(screen.getByRole('link', { name: /Flashcards: beta lesson/ }).getAttribute('href')).toBe('/flashcards/beta')
    await click('Go back to my results')
    expect(screen.getByText('You have reviewed every topic you missed.')).toBeTruthy()
  })

  it('offers the next new version first and labels a repeat score', async () => {
    taken = [{ unitId: 'u1', variant: 1, layout: 2, percentage: 50, completedAt: '2026-12-01T00:00:00Z' }]
    await open()
    expect(screen.getByRole('button', { name: /^Start version 2, All new questions/ })).toBeTruthy()
    await click(/^1: last score 50%, Repeat/)
    await take(['alpha', 'beta'])
    expect(screen.getByText(/Repeat score/).parentElement!.textContent).toContain('You had seen all of these questions before')
    expect(screen.getByText('You got every question right. Nothing to fix here.')).toBeTruthy()
    expect(screen.queryByText('Start the review')).toBeNull()
  })

  it('still reviews the missed questions when the recaps do not load', async () => {
    recapsWork = false
    await open()
    await click(/^Start version 1/)
    await take([])
    await click('Start the review')
    const first = screen.getByRole('heading', { name: /^(Alpha|Beta)$/ }).textContent
    expect(screen.queryByText(/Loading/)).toBeNull()
    expect(screen.getAllByText(/^Your answer/)).toHaveLength(6)
    await click(/Skip the rest and go on/)
    expect(screen.getByRole('heading', { name: first === 'Alpha' ? 'Beta' : 'Alpha' })).toBeTruthy()
  })

  it('counts the answers given when the clock runs out', async () => {
    vi.useFakeTimers()
    try {
      await open()
      await click(/^Start version 1/)
      await act(async () => { fireEvent.click(screen.getByRole('button', { name: /right (alpha|beta)/ })) })
      await act(async () => { await vi.advanceTimersByTimeAsync(18 * 60 * 1000 + 2000) })
      await act(async () => { await vi.advanceTimersByTimeAsync(10) })
      expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('1 of 12 correct')
      const sent = posts.filter((p) => p.url.includes('/attempt'))
      expect(sent).toHaveLength(1)
      expect(sent[0].body).toMatchObject({ correct: 1, timeSpent: 18 * 60 })
      expect((sent[0].body.stems as string[])).toHaveLength(12)
    } finally {
      vi.useRealTimers()
    }
  })

  it('saves nothing in this browser when it cannot tell who is here', async () => {
    historyWorks = false
    await open()
    await click(/^Start version 1/)
    await take([])
    expect(localStorage.length).toBe(0)
  })
})
