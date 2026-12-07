// @vitest-environment jsdom
/**
 * The per-class flashcard scheduler lock: the teacher's route and setting,
 * and what a locked student sees under Flashcards › Advanced.
 */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup, waitFor } from '@testing-library/react'
import { NextRequest, NextResponse } from 'next/server'
import type { ReactNode } from 'react'

const mockAccess = vi.fn()
const mockClassFind = vi.fn()
const mockClassUpdate = vi.fn()

vi.mock('next/link', () => ({ default: ({ href, children }: { href: string; children: ReactNode }) => <a href={href}>{children}</a> }))
vi.mock('@/lib/teacher-auth', () => ({ requireClassroomAccess: (...a: unknown[]) => mockAccess(...a) }))
vi.mock('@/lib/prisma', () => ({
  prisma: { classroom: { findUnique: (...a: unknown[]) => mockClassFind(...a), update: (...a: unknown[]) => mockClassUpdate(...a) } },
}))

import { GET, PATCH } from '@/app/api/teacher/classrooms/[id]/flashcard-scheduler/route'
import ClassFlashcardSchedulerSetting, { lockSummary } from '@/components/teacher/ClassFlashcardSchedulerSetting'
import FlashcardDailyLimits, { fitDateLabel, fitResultMessage } from '@/components/FlashcardDailyLimits'

let classroom: { flashcardSchedulerLock: string | null; flashcardLockRetention: number | null }
const ctx = { params: Promise.resolve({ id: 'class-1' }) }
const patch = (body: unknown) =>
  PATCH(new NextRequest('http://localhost/api/teacher/classrooms/class-1/flashcard-scheduler', { method: 'PATCH', body: JSON.stringify(body) }), ctx)

beforeEach(() => {
  vi.clearAllMocks()
  classroom = { flashcardSchedulerLock: null, flashcardLockRetention: null }
  mockAccess.mockResolvedValue({ userId: 'teacher-1' })
  mockClassFind.mockImplementation(async () => classroom)
  mockClassUpdate.mockImplementation(async ({ data }: { data: Partial<typeof classroom> }) => Object.assign(classroom, data))
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe('teacher route', () => {
  it('defaults to "students choose" with a 90% target', async () => {
    const json = await (await GET(new NextRequest('http://localhost/x'), ctx)).json()
    expect(json).toEqual({ lock: null, desiredRetention: 0.9, bounds: { min: 0.7, max: 0.97, default: 0.9 } })
  })

  it('only the class’s teachers may read or change it', async () => {
    mockAccess.mockResolvedValue({ error: NextResponse.json({ error: 'Forbidden' }, { status: 403 }) })
    expect((await GET(new NextRequest('http://localhost/x'), ctx)).status).toBe(403)
    expect((await patch({ lock: 'fsrs' })).status).toBe(403)
    expect(mockClassUpdate).not.toHaveBeenCalled()
  })

  it('sets Standard, FSRS with a target, and back to students choose (the target is kept)', async () => {
    expect((await (await patch({ lock: 'standard' })).json()).lock).toBe('standard')
    const fsrs = await (await patch({ lock: 'fsrs', desiredRetention: 0.95 })).json()
    expect(fsrs).toMatchObject({ lock: 'fsrs', desiredRetention: 0.95 })
    const open = await (await patch({ lock: null })).json()
    expect(open).toMatchObject({ lock: null, desiredRetention: 0.95 })
    expect(mockClassUpdate).toHaveBeenLastCalledWith({ where: { id: 'class-1' }, data: { flashcardSchedulerLock: null } })
  })

  it('refuses an unknown lock, a missing lock, or a target outside 70–97%', async () => {
    for (const body of [{ lock: 'sm2' }, {}, { lock: true }, { lock: 'fsrs', desiredRetention: 0.99 }, { lock: 'fsrs', desiredRetention: '0.9' }, { lock: 'fsrs', desiredRetention: 90 }]) {
      expect((await patch(body)).status).toBe(400)
    }
    expect(mockClassUpdate).not.toHaveBeenCalled()
  })
})

describe('teacher setting', () => {
  function serve() {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (_url: string, init?: RequestInit) => {
        const res = init?.method === 'PATCH' ? await patch(JSON.parse(String(init.body))) : await GET(new NextRequest('http://localhost/x'), ctx)
        return { ok: res.status < 400, status: res.status, json: async () => res.json() }
      }),
    )
  }

  it('says what the class is set to', () => {
    expect(lockSummary(null, 0.9)).toBe('Each student chooses their own schedule.')
    expect(lockSummary('standard', 0.9)).toBe('Every student in this class is on the Standard schedule.')
    expect(lockSummary('fsrs', 0.95)).toBe('Every student in this class is on FSRS with a target of 95%.')
  })

  it('a teacher sets FSRS at 95% for the class; Save is off until something changes', async () => {
    serve()
    render(<ClassFlashcardSchedulerSetting classroomId="class-1" />)
    const students = (await screen.findByLabelText(/Students choose/)) as HTMLInputElement
    expect(students.checked).toBe(true)
    const save = screen.getByRole('button', { name: /Save/ }) as HTMLButtonElement
    expect(save.disabled).toBe(true)
    expect(screen.queryByLabelText(/Target retention/)).toBeNull()

    fireEvent.click(screen.getByLabelText(/FSRS for everyone/))
    const target = screen.getByLabelText(/Target retention/) as HTMLInputElement
    expect(target.value).toBe('90')
    fireEvent.change(target, { target: { value: '99' } })
    expect(save.disabled).toBe(true) // out of range
    fireEvent.change(target, { target: { value: '95' } })
    expect(save.disabled).toBe(false)
    fireEvent.click(save)

    expect(await screen.findByRole('status')).toHaveTextContent('Saved. Every student in this class is on FSRS with a target of 95%.')
    expect(classroom).toEqual({ flashcardSchedulerLock: 'fsrs', flashcardLockRetention: 0.95 })
    await waitFor(() => expect(save.disabled).toBe(true))
  })
})

describe('student settings', () => {
  const base = { newPerDay: null, maxReviewsPerDay: null, includeMediumYield: true, includeLowYield: false, hasYieldCards: false }

  function serve(settings: Record<string, unknown>, optimize: (init?: RequestInit) => unknown = () => ({})) {
    const calls: { url: string; method: string }[] = []
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init?: RequestInit) => {
        calls.push({ url, method: init?.method ?? 'GET' })
        const body = url.endsWith('/optimize') ? optimize(init) : { ...base, ...settings }
        return { ok: true, status: 200, json: async () => body }
      }),
    )
    return calls
  }

  it('a class lock opens Advanced, names the class and disables the choice', async () => {
    serve({ scheduler: 'fsrs', desiredRetention: 0.95, classLock: { mode: 'fsrs', desiredRetention: 0.95, className: 'Period 3' }, fsrsParams: null })
    render(<FlashcardDailyLimits />)
    expect(await screen.findByText(/Your teacher set this for/)).toHaveTextContent('Your teacher set this for Period 3: FSRS with a target of 95%.')
    expect((screen.getByRole('radio', { name: /^Standard/ }) as HTMLInputElement).disabled).toBe(true)
    expect((screen.getByRole('radio', { name: /^FSRS/ }) as HTMLInputElement).disabled).toBe(true)
    expect((screen.getByLabelText(/Target retention/) as HTMLInputElement).disabled).toBe(true)
    // Fitting to their own reviews is still theirs to do.
    expect(screen.getByRole('button', { name: 'Fit to my reviews' })).toBeInTheDocument()
  })

  it('a Standard lock shows no FSRS controls', async () => {
    serve({ scheduler: 'standard', desiredRetention: 0.9, classLock: { mode: 'standard', desiredRetention: 0.9, className: 'Period 3' }, fsrsParams: null })
    render(<FlashcardDailyLimits />)
    expect(await screen.findByText(/Your teacher set this for/)).toHaveTextContent('the Standard schedule')
    expect(screen.queryByRole('button', { name: /Fit/ })).toBeNull()
  })

  it('no lock: Advanced stays closed for a Standard student and links to the help article once opened', async () => {
    serve({ scheduler: 'standard', desiredRetention: 0.9, classLock: null, fsrsParams: null })
    render(<FlashcardDailyLimits />)
    const advanced = await screen.findByRole('button', { name: 'Advanced' })
    await waitFor(() => expect(advanced).toHaveAttribute('aria-expanded', 'false'))
    fireEvent.click(advanced)
    expect(screen.getByRole('link', { name: 'How the two schedules work' })).toHaveAttribute('href', '/help/flashcard-scheduling')
    expect(screen.queryByText(/Your teacher set this/)).toBeNull()
    expect((screen.getByRole('radio', { name: /^FSRS/ }) as HTMLInputElement).disabled).toBe(false)
  })

  it('fitting: runs, reports the result, then offers to fit again or go back to the defaults', async () => {
    const calls = serve({ scheduler: 'fsrs', desiredRetention: 0.9, classLock: null, fsrsParams: null }, (init) =>
      init?.method === 'DELETE' ? { status: 'default' } : { status: 'fitted', reviews: 1414, fittedAt: '2026-12-05T18:00:00.000Z' },
    )
    render(<FlashcardDailyLimits />)
    expect(await screen.findByText('Using the default parameters.')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Fit to my reviews' }))
    expect(await screen.findByText(/FSRS is now fitted to 1,414 of your reviews/)).toBeInTheDocument()
    expect(screen.getByText(/Using your own parameters, fitted on Dec 5, 2026 from 1,414 reviews\./)).toBeInTheDocument()
    expect(calls.find((c) => c.url.endsWith('/optimize'))).toEqual({ url: '/api/flashcards/settings/optimize', method: 'POST' })

    fireEvent.click(screen.getByRole('button', { name: 'Use the default parameters' }))
    expect(await screen.findByText('You are back on the default parameters.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Fit to my reviews' })).toBeInTheDocument()
    expect(calls.at(-1)).toEqual({ url: '/api/flashcards/settings/optimize', method: 'DELETE' })
  })

  it('fit messages: too few reviews, no gain, and an unknown reply', () => {
    expect(fitResultMessage({ status: 'too_few', reviews: 120, needed: 400 })).toBe(
      'Not enough reviews yet. A fit needs 400 reviews that came a day or more after the card’s last one. You have 120.',
    )
    expect(fitResultMessage({ status: 'no_gain', reviews: 900 })).toMatch(/already describe your reviews/)
    expect(fitResultMessage(null)).toBe('The fit did not finish. Please try again.')
    expect(fitDateLabel('')).toBe('')
    expect(fitDateLabel('not a date')).toBe('')
  })
})
