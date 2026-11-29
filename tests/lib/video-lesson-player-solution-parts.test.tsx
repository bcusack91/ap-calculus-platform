// @vitest-environment jsdom
/**
 * A worked example's solution cut one section per lettered part
 * (`03-ex1-solution-a`, `-b`, `-c`). Owner, 2026-11-28 (Electrostatics Part 1,
 * example 1): a student who misses only one part may watch only that part's
 * solution and is excused from the others; they can still watch the whole
 * solution, or pick any part from the section list.
 */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup, within, act } from '@testing-library/react'
import type { ReactNode } from 'react'

let player: { onProgress?: (from: number, to: number) => void; onEnded?: () => void; title?: string } = {}

vi.mock('next/link', () => ({
  default: ({ href, children }: { href: string; children: ReactNode }) => <a href={href}>{children}</a>,
}))
vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }) }))
vi.mock('@/hooks/useActivitySurface', () => ({ useActivitySurface: () => undefined }))
vi.mock('@/components/MathText', () => ({ MathText: ({ text }: { text: string }) => <span>{text}</span> }))
vi.mock('@/components/video/PreferVideoToggle', () => ({ PreferVideoToggle: () => null }))
vi.mock('@/components/video/InstructorAvatar', () => ({ InstructorAvatar: () => null }))
vi.mock('@/components/video/VideoPlayer', () => ({
  default: (props: typeof player) => {
    player = props
    return <div data-testid="stub-player">{props.title}</div>
  },
}))

import VideoLessonPlayer from '@/components/video/VideoLessonPlayer'
import type { StudentStep } from '@/lib/video-lesson-core'

const base = { provider: 'FILE', providerId: '/x.mp4', durationSec: 30, lowYield: false, video: 2, videoTitle: 'Worked Examples', questions: [] }
const problem: StudentStep = {
  ...base,
  clipId: 'p',
  title: 'Example 1: the problem',
  role: 'problem',
  questions: [
    { index: 0, kind: 'numeric', question: 'Example 1. A comb picks up electrons.', lowYield: false, parts: [
      { label: 'a', prompt: 'The comb’s charge', unit: 'C' },
      { label: 'b', prompt: 'The hair’s charge', unit: 'μC' },
      { label: 'c', prompt: 'The mass gained', unit: 'kg' },
    ] },
  ],
}
const sol = (l: string): StudentStep => ({ ...base, clipId: `s${l}`, title: `Example 1: the solution, part (${l})`, role: 'solution', solutionPart: l })
const next: StudentStep = { ...base, clipId: 'n', title: 'Example 2: the problem', role: 'teach' }
const steps = [problem, sol('a'), sol('b'), sol('c'), next]

let fetchMock: ReturnType<typeof vi.fn>
beforeEach(() => {
  Element.prototype.scrollIntoView = vi.fn()
  const key = ['1', '2', '3']
  fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
    const json = (body: unknown, status = 200) => ({ ok: status < 400, status, json: async () => body })
    if (url.endsWith('/answer')) {
      const { values, chosenIndex } = JSON.parse(String(init?.body)) as { values?: string[]; chosenIndex?: number }
      if (values === undefined) return json({ correct: chosenIndex === 0, attempts: 1, reveal: true, correctIndex: 0, explanation: 'Quantized.' })
      const parts = key.map((k, i) => ({ correct: values[i] === k, expected: k }))
      return json({ correct: parts.every((p) => p.correct), attempts: 1, parts, explanation: 'Because physics.' })
    }
    if (url.endsWith('/progress')) return json({ ok: true, watchedRanges: [] })
    return json({}, 404)
  })
  vi.stubGlobal('fetch', fetchMock)
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function mount(lessonSteps: StudentStep[] = steps) {
  render(
    <VideoLessonPlayer
      lessonId="lesson-1"
      topicSlug="mcat-physics-electricity-electrostatics-mcat"
      topicTitle="Electrostatics Part 1"
      title="Electrostatics Part 1"
      instructor={{ name: 'Brendan', headline: 'Tutor', photoUrl: null }}
      steps={lessonSteps}
      initialProgress={{ p: { ranges: [[0, 30]] } }}
      initialIndex={0}
      initiallyComplete={false}
      pickerHref={null}
      readHref="/topics/x"
      exitQuizHref="/topics/x/interactive?exitQuiz=1"
    />,
  )
}

async function answer(...values: string[]) {
  fireEvent.click(screen.getByRole('button', { name: /Enter my answers/ }))
  for (const [k, value] of values.entries()) {
    const label = 'abcd'[k]
    fireEvent.change(screen.getByLabelText(new RegExp(`\\(${label}\\)`)), { target: { value } })
  }
  fireEvent.click(screen.getByRole('button', { name: /Check my answers/ }))
  await screen.findByText(/All correct|Not quite/)
}

/** Plays the current clip through, in one-second steps (seeking doesn't count), then ends it. */
function watchToEnd() {
  act(() => {
    for (let t = 0; t < 30; t++) player.onProgress?.(t, t + 1)
  })
  act(() => player.onEnded?.())
}

const sectionList = () => within(screen.getByRole('navigation', { name: 'Sections' }))
const current = () => sectionList().getByRole('button', { current: 'step' })

describe('a solution cut per part', () => {
  it('missing only part (b) offers only part (b), excuses (a) and (c), and runs on past them', async () => {
    mount()
    await answer('1', '9', '3')
    expect(screen.getByText(/only need the solution for part \(b\)/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Watch the whole solution/ })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Watch only part \(b\)/ }))

    expect(current()).toHaveTextContent('part (b)')
    // The parts answered right count as done; the rest of the lesson is open.
    expect(sectionList().getByRole('button', { name: /part \(a\).*skipped, solved/ })).toBeInTheDocument()
    expect(sectionList().getByRole('button', { name: /part \(c\).*skipped, solved/ })).toBeInTheDocument()

    // Part (b) watched to the end: playback runs on past part (c) to the next example.
    watchToEnd()
    expect(current()).toHaveTextContent('Example 2')
  })

  it('"Watch the whole solution" plays every part, the right ones included', async () => {
    mount()
    await answer('1', '9', '3')
    fireEvent.click(screen.getByRole('button', { name: /Watch the whole solution/ }))
    expect(current()).toHaveTextContent('part (a)')
    watchToEnd()
    expect(current()).toHaveTextContent('part (b)')
    watchToEnd()
    expect(current()).toHaveTextContent('part (c)')
  })

  it('names every missed part, and offers the plain choice when all or none were right', async () => {
    mount()
    await answer('9', '9', '3')
    expect(screen.getByRole('button', { name: /Watch only parts \(a\) and \(b\)/ })).toBeInTheDocument()
    cleanup()

    mount()
    await answer('9', '9', '9')
    expect(screen.getByRole('button', { name: /^Watch the solution$/ })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Watch only/ })).toBeNull()
    cleanup()

    mount()
    await answer('1', '2', '3')
    fireEvent.click(screen.getByRole('button', { name: /Skip the solution/ }))
    // Skipping passes every part section, not just part (a).
    expect(current()).toHaveTextContent('Example 2')
  })

  it('a multiple-choice part (c) after typed parts (a)–(b) counts for its own section', async () => {
    // es1 Example 2: (a) and (b) typed, (c) a multiple-choice question naming its part.
    const twoParts: StudentStep = {
      ...problem,
      questions: [
        { index: 0, kind: 'numeric', question: 'Example 2. A sphere loses electrons.', lowYield: false, parts: [
          { label: 'a', prompt: 'The excess', unit: null },
          { label: 'b', prompt: 'The new charge', unit: 'nC' },
        ] },
        { index: 1, kind: 'choice', question: 'Example 2, part (c). Could that reading be right?', lowYield: false, options: ['No: 3.5e', 'Yes', 'Maybe', 'Any'] },
      ],
    }
    mount([twoParts, sol('a'), sol('b'), sol('c'), next])
    await answer('1', '2')
    fireEvent.click(screen.getByRole('button', { name: /^Continue/ }))
    fireEvent.click(await screen.findByLabelText(/Yes/))
    fireEvent.click(screen.getByRole('button', { name: /Submit/ }))
    // Typed parts right, part (c) missed: only (c) is left to watch.
    fireEvent.click(await screen.findByRole('button', { name: /Watch only part \(c\)/ }))
    expect(current()).toHaveTextContent('part (c)')
  })
})
