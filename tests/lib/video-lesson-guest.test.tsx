// @vitest-environment jsdom
/**
 * One free module without an account (owner, 2026-12-04): a signed-out
 * visitor works through Module 1 of one video lesson; Module 2 or another
 * lesson asks for a free account, and their progress is imported on sign-up.
 */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, cleanup, fireEvent, waitFor } from '@testing-library/react'
import type { ReactNode } from 'react'

vi.mock('next/link', () => ({
  default: ({ href, children, ...rest }: { href: string; children: ReactNode }) => <a href={href} {...rest}>{children}</a>,
}))
vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }) }))
vi.mock('@/hooks/useActivitySurface', () => ({ useActivitySurface: () => undefined }))
vi.mock('@/components/MathText', () => ({ MathText: ({ text }: { text: string }) => <span>{text}</span> }))
vi.mock('@/components/video/PreferVideoToggle', () => ({ PreferVideoToggle: () => <div data-testid="prefer-video" /> }))
vi.mock('@/components/video/InstructorAvatar', () => ({ InstructorAvatar: () => null }))
vi.mock('@/components/video/VideoPlayer', () => ({ default: () => <div data-testid="stub-player" /> }))

import GuestVideoLesson from '@/components/video/GuestVideoLesson'
import {
  isLessonComplete,
  resumeIndex,
  stepDone,
  studentResumeIndex,
  studentStepDone,
  studentSteps,
  studentStepsComplete,
  visibleSteps,
  type ProgressSteps,
  type StoredStep,
  type StudentStep,
} from '@/lib/video-lesson-core'
import { GUEST_LESSON_COOKIE, guestStorageKey, readGuestLesson, saveGuestAnswer, saveGuestWatch } from '@/lib/video-lesson-guest'
import { gradeCheckpoint, guestFreeClipIds } from '@/lib/video-lesson-guest-server'

const choice = (question: string) => ({ question, options: ['A', 'B', 'C', 'D'], correctAnswer: 1, explanation: 'because' })
const numeric = { kind: 'numeric' as const, question: 'Example 1.', parts: [{ label: 'a', prompt: 'x', answer: 2, expected: '2' }, { label: 'b', prompt: 'y', answer: 6, expected: '6' }], explanation: 'e' }
const stored = (order: number, clipId: string, video: number, section: string, role: string, questions: unknown[] = []): StoredStep => ({
  order,
  clipId,
  yield: null,
  questions,
  clip: { title: clipId, provider: 'FILE', providerId: `/${clipId}.mp4`, durationSec: 30, tags: ['lesson-x', `video-${video}`, `section-${section}`, `role-${role}`] },
})
// Module 1 = videos 1–2, Module 2 = videos 3–4.
const LESSON: StoredStep[] = [
  stored(0, 'c1', 1, '01-idea', 'teach', [choice('Q1')]),
  stored(1, 'c2', 2, '02-ex1-problem', 'problem', [numeric]),
  stored(2, 'c3', 2, '03-ex1-solution-a', 'solution'),
  stored(3, 'c4', 2, '03-ex1-solution-b', 'solution'),
  stored(4, 'c5', 3, '01-next', 'teach', [choice('Q5')]),
  stored(5, 'c6', 4, '02-more', 'teach'),
]

beforeEach(() => {
  window.localStorage.clear()
  document.cookie = `${GUEST_LESSON_COOKIE}=; path=/; max-age=0`
  Element.prototype.scrollIntoView = vi.fn()
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe('what a guest may be graded on', () => {
  it('is the first module only', () => {
    expect([...guestFreeClipIds(LESSON)]).toEqual(['c1', 'c2', 'c3', 'c4'])
  })

  it('grades a choice by the shown option order and a numeric by its parts', () => {
    const q = choice('Q1')
    const right = [0, 1, 2, 3].filter((i) => gradeCheckpoint(q, { chosenIndex: i })?.correct)
    expect(right).toHaveLength(1)
    expect(gradeCheckpoint(numeric, { values: ['2', '9'] })).toEqual({ correct: false, parts: [true, false] })
    expect(gradeCheckpoint(numeric, { chosenIndex: 0 })).toBeNull()
    expect(gradeCheckpoint(q, { values: ['1'] })).toBeNull()
  })
})

describe('the page works out "done" the same way the server does', () => {
  const visible = visibleSteps(LESSON, false)
  const student = studentSteps(visible)
  const cases: Record<string, ProgressSteps> = {
    nothing: {},
    'first clip watched, question missed once': { c1: { ranges: [[0, 30]], answered: { '0': { correct: false, at: 'x', attempts: 1 } } } },
    'first clip watched, question revealed': { c1: { ranges: [[0, 30]], answered: { '0': { correct: false, at: 'x', attempts: 2 } } } },
    'problem: only (b) missed': {
      c1: { ranges: [[0, 30]], answered: { '0': { correct: true, at: 'x', attempts: 1 } } },
      c2: { ranges: [[0, 30]], answered: { '0': { correct: false, at: 'x', attempts: 1, parts: [true, false] } } },
    },
    'module 1 finished': {
      c1: { ranges: [[0, 30]], answered: { '0': { correct: true, at: 'x', attempts: 1 } } },
      c2: { ranges: [[0, 30]], answered: { '0': { correct: true, at: 'x', attempts: 1, parts: [true, true] } } },
    },
  }
  it.each(Object.entries(cases))('%s', (_, progress) => {
    visible.forEach((_s, i) => {
      const d = stepDone(visible, i, progress)
      expect(studentStepDone(student, i, progress), `step ${i}`).toBe(d.watched && d.answered)
    })
    expect(studentResumeIndex(student, progress)).toBe(resumeIndex(visible, progress))
    expect(studentStepsComplete(student, progress)).toBe(isLessonComplete(visible, progress))
  })

  it('a module whose solutions are all excused is finished without watching them', () => {
    const m1 = student.slice(0, 4)
    expect(studentStepsComplete(m1, cases['module 1 finished'])).toBe(true)
    expect(studentStepsComplete(m1, cases['problem: only (b) missed'])).toBe(false)
  })
})

describe('a guest\'s progress in the browser', () => {
  it('keeps watch time, and the first try when a question is answered again', () => {
    saveGuestWatch('L1', { c1: [[0, 12]] }, new Set(['c9']))
    saveGuestAnswer('L1', 'c2', 0, { correct: false, parts: [true, false] }, { values: ['2', '9'] })
    const again = saveGuestAnswer('L1', 'c2', 0, { correct: true, parts: [true, true] }, { values: ['2', '6'] })
    expect(again).toMatchObject({ correct: true, attempts: 2, parts: [true, true], firstParts: [true, false], first: { values: ['2', '9'] }, last: { values: ['2', '6'] } })
    const all = readGuestLesson('L1')
    expect(all.c1.ranges).toEqual([[0, 12]])
    expect(all.c9.cardsDone).toBeTruthy()
    expect(window.localStorage.getItem(guestStorageKey('L1'))).toContain('"firstParts"')
  })
})

describe('the guest player', () => {
  const visible = visibleSteps(LESSON, false)
  const m1: StudentStep[] = studentSteps(visible).slice(0, 4)
  const parts = [
    { title: 'Current', videoTitles: ['A', 'B'], sections: 4, minutes: 2, done: false, href: '/topics/t/video/i?part=1' },
    { title: 'Voltage', videoTitles: ['C', 'D'], sections: 2, minutes: 1, done: false, href: '/topics/t/video/i?part=2' },
  ]
  const mount = () =>
    render(
      <GuestVideoLesson
        lessonId="L1"
        topicSlug="t"
        topicTitle="Circuits"
        title="Circuits Part 1"
        instructor={{ name: 'B', headline: 'Tutor', photoUrl: null }}
        steps={m1}
        parts={parts}
        partIndex={0}
        focusIndex={null}
        pickerHref={null}
        readHref="/topics/t"
        exitQuizHref="/topics/t/interactive?exitQuiz=1"
        guest={{ signupHref: '/auth/signup?callbackUrl=%2Ftopics%2Ft%2Fvideo%2Fi', signinHref: '/auth/signin?callbackUrl=%2Ftopics%2Ft%2Fvideo%2Fi' }}
      />,
    )

  it('plays Module 1 with a banner, remembers the lesson, and never calls the account routes', async () => {
    const fetchMock = vi.fn(async (url: string) => ({ ok: true, status: 200, json: async () => (String(url).endsWith('/guest-answer') ? { kind: 'choice', correct: true, attempts: 1, reveal: true, correctIndex: 0, explanation: 'e' } : {}) }))
    vi.stubGlobal('fetch', fetchMock)
    mount()
    expect(await screen.findByTestId('guest-banner')).toHaveTextContent('You can watch Module 1 without an account')
    expect(document.cookie).toContain(`${GUEST_LESSON_COOKIE}=L1`)
    expect(screen.queryByTestId('prefer-video')).toBeNull()
    // Module 2 is offered through a free account, not as "locked".
    expect(screen.getByRole('button', { name: /Module 2[\s\S]*free account/ })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /Answer the checkpoint|Enter my answers|checkpoint/i }))
    fireEvent.click(await screen.findByLabelText('A'))
    fireEvent.click(screen.getByRole('button', { name: 'Submit' }))
    await screen.findByText('Correct!')
    const calls = fetchMock.mock.calls.map(([u]) => String(u))
    expect(calls).toEqual(['/api/video-lessons/L1/guest-answer'])
    expect(JSON.parse(String((fetchMock.mock.calls[0] as unknown as [string, RequestInit])[1].body))).toMatchObject({ clipId: 'c1', questionIndex: 0, attempt: 1 })
    await waitFor(() => expect(readGuestLesson('L1').c1?.answered?.['0']).toMatchObject({ correct: true, attempts: 1 }))
  })

  it('a finished Module 1 ends on "create a free account", returning to Module 2', async () => {
    window.localStorage.setItem(
      guestStorageKey('L1'),
      JSON.stringify({
        c1: { ranges: [[0, 30]], answered: { '0': { correct: true, at: 'x', attempts: 1, first: { chosenIndex: 0 }, last: { chosenIndex: 0 } } } },
        c2: { ranges: [[0, 30]], answered: { '0': { correct: true, at: 'x', attempts: 1, parts: [true, true], first: { values: ['2', '6'] }, last: { values: ['2', '6'] } } } },
      }),
    )
    vi.stubGlobal('fetch', vi.fn())
    mount()
    const cta = await screen.findByTestId('guest-continue')
    expect(cta).toHaveTextContent('Create a free account for Module 2')
    expect(decodeURIComponent(cta.getAttribute('href') ?? '')).toBe('/auth/signup?callbackUrl=/topics/t/video/i?part=2')
    expect(screen.queryByRole('link', { name: /Take the exit quiz/ })).toBeNull()
  })
})
