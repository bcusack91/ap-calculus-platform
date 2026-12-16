// @vitest-environment jsdom
/**
 * Lessons v2 in the renderer (site review Dec 2026, Plan A1/A12/B):
 *  - AP Physics C `type: 'mcq'` renders as a check and must be finished;
 *  - the check loop: a first miss offers "Reread this section" and a second
 *    try with no answer shown; the answer shows after the second miss;
 *  - the teacher report gets the FIRST-TRY result;
 *  - one-box typed exercises show hint 1, then hint 2 (A12), and Format D
 *    shows its per-question hint;
 *  - the duplicated "# Topic / Part N of M" opener and "Exit Quiz" block
 *    titles are fixed at render time; the module navigator and warm-up show.
 * Mocks copied from tests/lib/lesson-renderer-alt-answers.test.tsx.
 */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup, act, within } from '@testing-library/react'
import type { ReactNode } from 'react'

const { Null, postActivity, sessionState } = vi.hoisted(() => ({
  Null: () => null,
  postActivity: vi.fn(),
  sessionState: { data: null as null | { user: { id: string } } },
}))
vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(''),
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  usePathname: () => '/topics/v2/interactive',
}))
vi.mock('next-auth/react', () => ({ useSession: () => ({ data: sessionState.data, status: sessionState.data ? 'authenticated' : 'unauthenticated' }) }))
vi.mock('next/link', () => ({
  default: ({ href, children, ...rest }: { href: string; children: ReactNode } & Record<string, unknown>) => (
    <a href={href} {...rest}>{children}</a>
  ),
}))
// eslint-disable-next-line @next/next/no-img-element
vi.mock('next/image', () => ({ default: (p: Record<string, unknown>) => <img alt="" {...(p as object)} /> }))
vi.mock('next/dynamic', () => ({ default: () => { const Lazy = () => null; return Lazy } }))
vi.mock('react-markdown', () => ({ default: ({ children }: { children: ReactNode }) => <div>{children}</div> }))
vi.mock('remark-math', () => ({ default: () => undefined }))
vi.mock('remark-gfm', () => ({ default: () => undefined }))
vi.mock('rehype-katex', () => ({ default: () => undefined }))
vi.mock('rehype-raw', () => ({ default: () => undefined }))
vi.mock('@/lib/katex-lazy', () => ({ preloadKatex: () => Promise.resolve(), renderKatexSync: (t: string) => t }))
vi.mock('@/lib/render-rich-text', () => ({ renderRichText: (t: string) => t }))
vi.mock('@/lib/question-activity-client', () => ({ postQuestionActivity: postActivity }))
vi.mock('@/lib/sat-math-topics', () => ({ isSatMathTopic: () => false }))
vi.mock('@/lib/competitive-course-map', () => ({ competitiveHrefForCourse: () => '/competitive' }))
vi.mock('@/data/ap-reference-sheets', () => ({ hasReferenceSheet: () => false }))
vi.mock('@/data/interactive-lessons/beyond-exam', () => ({ isBeyondExam: () => false }))
vi.mock('@/data/exit-quizzes', () => ({ hasExitQuiz: () => false, generateExitQuiz: async () => [], isTrackMix: () => false }))
vi.mock('@/data/entrance-quizzes', () => ({ hasEntranceQuiz: () => false, loadEntranceQuiz: async () => null }))
vi.mock('@/hooks/useLessonProgressSaver', () => ({ useLessonProgressSaver: () => ({ sendProgress: vi.fn() }) }))
vi.mock('@/hooks/useActivitySurface', () => ({ useActivitySurface: () => undefined }))
vi.mock('@/hooks/useLessonKeyboard', () => ({ useLessonKeyboard: () => undefined }))
vi.mock('@/components/DesmosCalculatorLink', () => ({ default: Null }))
vi.mock('@/components/flashcard-notification', () => ({ FlashcardNotification: Null }))
vi.mock('@/components/CorrectAnswerCelebration', () => ({ default: Null }))
vi.mock('@/components/BookmarkButton', () => ({ default: Null }))
vi.mock('@/components/StudyNotes', () => ({ default: Null }))
vi.mock('@/components/StudyPlanNextUp', () => ({ default: Null, studyPlanTopicHref: (t: { slug: string }) => `/topics/${t.slug}/interactive` }))
vi.mock('@/components/LessonProgressBar', () => ({ default: Null }))
vi.mock('@/components/KeyboardShortcutHint', () => ({ default: Null }))
vi.mock('@/components/TextToSpeech', () => ({ default: Null }))
vi.mock('@/components/PrintButton', () => ({ default: Null }))
vi.mock('@/components/FontSizeAdjuster', () => ({ default: Null }))
vi.mock('@/components/ReadingProgressBar', () => ({ default: Null }))
vi.mock('@/components/MarkForReview', () => ({ default: Null }))
vi.mock('@/components/ScratchPad', () => ({ default: Null }))

import InteractiveLessonRenderer from '@/components/InteractiveLessonRenderer'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const part = (title: string, sections: unknown[]): any => ({ title, data: { topicSlug: 'v2', sections } })

const MCQ_LESSON = [
  part('Kinematics', [
    { id: 'read', type: 'text', content: '# 1D Kinematics\n\n**Part 1 of 2 — Velocity**\n\nVelocity is the derivative of position.' },
    { id: 'q1', type: 'mcq', question: 'If $x = 3t^2$, what is $v$?', options: ['6t', '3t', '6', 't^2'], correctAnswer: 0, explanation: 'Differentiate: v = 6t.' },
    { id: 'after', type: 'text', content: 'Next idea.' },
  ]),
  part('Acceleration', [
    { id: 'p2', type: 'text', content: '**Exit Quiz** ✅\n\nAcceleration is the derivative of velocity.' },
  ]),
]

// The lesson's own Next button (not the navigator, part tabs or a check's "Next Question").
const nextButton = () =>
  screen.getAllByRole('button').find((b) =>
    /^(Next ?→|→|Next Part →|Continue to Next Part →|.*Lesson Complete!|.*Done!|.*Quiz →)/.test((b.textContent ?? '').trim()) &&
    !b.hasAttribute('aria-expanded') && !/Previous/.test(b.getAttribute('aria-label') ?? ''))!

async function open(parts: unknown, firstText: RegExp) {
  render(<InteractiveLessonRenderer topicSlug="v2" courseSlug="ap-physics-c-mechanics" preloadedParts={parts as never} />)
  const first = await screen.findByText(new RegExp(`${firstText.source}|Start from the Beginning`))
  if (/Start from the Beginning/.test(first.textContent ?? '')) await act(async () => { fireEvent.click(first) })
}

const optionButton = (label: string) =>
  screen.getAllByRole('button').find((b) => (b.textContent ?? '').trim().startsWith(label) && !b.getAttribute('aria-label'))!

beforeEach(() => {
  window.scrollTo = vi.fn()
  sessionState.data = null
  postActivity.mockClear()
  vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false, status: 404, json: async () => ({}) })))
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  window.localStorage.clear()
})

describe('InteractiveLessonRenderer: lessons v2', () => {
  it('strips the duplicated opener and shows a compact part heading', async () => {
    await open(MCQ_LESSON, /Velocity is the derivative/)
    expect(screen.queryByText(/1D Kinematics/)).toBeNull()
    expect(screen.queryByText(/Part 1 of 2 —/)).toBeNull()
    expect(screen.getByRole('heading', { name: 'Velocity' })).toBeTruthy()
    // Module navigator lists the part's sections.
    fireEvent.click(screen.getByRole('button', { name: /3 sections/ }))
    const nav = screen.getByRole('navigation', { name: 'Lesson sections' })
    expect(within(nav).getByText(/Check: If x = 3t\^2/)).toBeTruthy()
  })

  it("renders Physics C 'mcq' as a check with the reread-then-reveal loop", async () => {
    sessionState.data = { user: { id: 'student-1' } }
    await open(MCQ_LESSON, /Velocity is the derivative/)
    await act(async () => { fireEvent.click(nextButton()) })
    expect(screen.queryByText('Unknown section type')).toBeNull()
    await screen.findByText(/what is/)
    // A check must be finished before Next.
    expect((nextButton() as HTMLButtonElement).disabled).toBe(true)

    // First miss: no answer, no explanation; reread + one more try.
    await act(async () => { fireEvent.click(optionButton('3t')) })
    expect(screen.getByText(/one more try/)).toBeTruthy()
    expect(screen.queryByText(/Differentiate/)).toBeNull()
    expect((nextButton() as HTMLButtonElement).disabled).toBe(true)

    // Reread goes back to the reading; "Back to the question" keeps the attempt.
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Reread this section' })) })
    expect(screen.getByText(/Velocity is the derivative/)).toBeTruthy()
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Back to the question' })) })
    expect(screen.getByText(/one more try/)).toBeTruthy()

    // Second miss: the answer and explanation are revealed.
    await act(async () => { fireEvent.click(optionButton('6')) })
    expect(screen.getByText(/Differentiate/)).toBeTruthy()
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Finish' })) })
    expect(screen.getByText(/0 of 1 right on the first try/)).toBeTruthy()
    expect((nextButton() as HTMLButtonElement).disabled).toBe(false)
    // The teacher report records the first-try result.
    expect(postActivity).toHaveBeenCalledWith([expect.objectContaining({ source: 'LESSON', answered: 1, correct: 0 })])
  })

  it('a right first pick shows the explanation at once and counts as first-try', async () => {
    sessionState.data = { user: { id: 'student-1' } }
    await open(MCQ_LESSON, /Velocity is the derivative/)
    await act(async () => { fireEvent.click(nextButton()) })
    await act(async () => { fireEvent.click(optionButton('6t')) })
    expect(screen.getByText(/Differentiate/)).toBeTruthy()
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Finish' })) })
    expect(postActivity).toHaveBeenCalledWith([expect.objectContaining({ answered: 1, correct: 1 })])
  })

  it('renames in-part "Exit Quiz" blocks and offers a warm-up from the previous part', async () => {
    render(<InteractiveLessonRenderer topicSlug="v2" preloadedParts={MCQ_LESSON as never} />)
    // jump to part 2 through the URL-free path: finish part 1
    const first = await screen.findByText(/Velocity is the derivative|Start from the Beginning/)
    if (/Start from the Beginning/.test(first.textContent ?? '')) await act(async () => { fireEvent.click(first) })
    await act(async () => { fireEvent.click(nextButton()) })
    await act(async () => { fireEvent.click(optionButton('6t')) })
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Finish' })) })
    await act(async () => { fireEvent.click(nextButton()) })
    await act(async () => { fireEvent.click(nextButton()) })
    expect(await screen.findByText(/Acceleration is the derivative/)).toBeTruthy()
    expect(screen.getByText(/Part check/)).toBeTruthy()
    expect(screen.queryByText(/Exit Quiz/)).toBeNull()
    const warmup = screen.getByRole('region', { name: 'Warm-up' })
    expect(within(warmup).getByText(/what is/)).toBeTruthy()
    await act(async () => { fireEvent.click(within(warmup).getByRole('button', { name: 'Skip warm-up' })) })
    expect(screen.queryByRole('region', { name: 'Warm-up' })).toBeNull()
  })
})

describe('InteractiveLessonRenderer: typed-answer hints (A12)', () => {
  it('blank boxes are not a try, so pressing the button cannot reveal the answer', async () => {
    await open([part('Blank', [
      { id: 'b', type: 'input-boxes', content: 'Compute: **1)** $2 + 3$', exercise: { boxes: 1, correctAnswers: ['5'], explanation: '2 + 3 = 5' } },
    ])], /Compute/)
    const button = (await screen.findByText('Type an answer to check')) as HTMLButtonElement
    expect(button.disabled).toBe(true)
    for (let i = 0; i < 5; i++) fireEvent.click(button)
    expect((screen.getByRole('textbox') as HTMLInputElement).disabled).toBe(false)
  })

  it('a one-box exercise shows hint 1, then hint 2, on further misses', async () => {
    await open([part('Hints', [
      { id: 'h', type: 'input-boxes', content: 'Compute: **1)** $2 + 3$', exercise: { boxes: 1, correctAnswers: ['5'], hint1: 'Count up from 2.', hint2: 'Two plus three.', hint3: 'It is five.', explanation: '2 + 3 = 5' } },
    ])], /Compute/)
    const box = (await screen.findAllByRole('textbox'))[0]
    fireEvent.change(box, { target: { value: '4' } })
    fireEvent.click(screen.getByText('Check Answer'))
    expect(screen.getByText(/Count up from 2/)).toBeTruthy()
    expect(screen.queryByText(/Two plus three/)).toBeNull()
    fireEvent.click(screen.getByText('Check Answer'))
    expect(screen.getByText(/Two plus three/)).toBeTruthy()
    fireEvent.click(screen.getByText('Check Answer'))
    expect(screen.getByText(/It is five/)).toBeTruthy()
  })

  it("Format D shows each question's own hint after a miss", async () => {
    await open([part('Gov', [
      { id: 'd', type: 'input-boxes', content: 'Name them.', exercise: { questions: [{ prompt: 'Chief Justice in Marbury', answer: 'Marshall', acceptableAnswers: ['John Marshall'], hint: 'Served 1801 to 1835.' }] } },
    ])], /Name them/)
    const box = (await screen.findAllByRole('textbox'))[0]
    fireEvent.change(box, { target: { value: 'Jay' } })
    fireEvent.click(screen.getByText('Check Answer'))
    expect(screen.getByText(/Served 1801 to 1835/)).toBeTruthy()
    fireEvent.change(box, { target: { value: 'john marshall' } })
    fireEvent.click(screen.getByText('Check Answer'))
    expect(screen.getAllByText('✅').length).toBeGreaterThan(0)
  })
})
