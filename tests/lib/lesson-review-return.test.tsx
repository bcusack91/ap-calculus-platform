// @vitest-environment jsdom
/**
 * After a failed exit quiz the student reviews the parts their missed
 * questions came from, then the quiz comes back. Leaving, refreshing or
 * closing the results screen must not lose that list (owner, Dec 2026).
 */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup, act } from '@testing-library/react'
import type { ReactNode } from 'react'

// Hoisted with the vi.mock factories that reference them directly.
const { Null, sendProgress } = vi.hoisted(() => ({
  Null: () => null,
  sendProgress: vi.fn(async (_payload: Record<string, unknown>) => ({ json: async () => ({}) })),
}))
let search = ''
let quiz: { onComplete: (...a: unknown[]) => void; onNeedsReview?: (parts: number[]) => void } | null = null
vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(search),
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  usePathname: () => '/topics/moles-molar-mass/interactive',
}))
const mockSession = { data: { user: { id: 'u1' } }, status: 'authenticated' }
vi.mock('next-auth/react', () => ({ useSession: () => mockSession }))
vi.mock('next/link', () => ({
  default: ({ href, children, ...rest }: { href: string; children: ReactNode } & Record<string, unknown>) => (
    <a href={href} {...rest}>{children}</a>
  ),
}))
// eslint-disable-next-line @next/next/no-img-element
vi.mock('next/image', () => ({ default: (p: Record<string, unknown>) => <img alt="" {...(p as object)} /> }))
vi.mock('next/dynamic', () => ({ default: () => { const Lazy = (p: Record<string, unknown>) => { if ('reviewParts' in p) quiz = p as never; return null }; return Lazy } }))
vi.mock('react-markdown', () => ({ default: ({ children }: { children: ReactNode }) => <div>{children}</div> }))
vi.mock('remark-math', () => ({ default: () => undefined }))
vi.mock('remark-gfm', () => ({ default: () => undefined }))
vi.mock('rehype-katex', () => ({ default: () => undefined }))
vi.mock('rehype-raw', () => ({ default: () => undefined }))
vi.mock('@/lib/katex-lazy', () => ({ preloadKatex: () => Promise.resolve(), renderKatexSync: (t: string) => t }))
vi.mock('@/lib/render-rich-text', () => ({ renderRichText: (t: string) => t }))
vi.mock('@/lib/question-activity-client', () => ({ postQuestionActivity: () => undefined }))
vi.mock('@/lib/sat-math-topics', () => ({ isSatMathTopic: () => false }))
vi.mock('@/lib/competitive-course-map', () => ({ competitiveHrefForCourse: () => '/competitive' }))
vi.mock('@/data/ap-reference-sheets', () => ({ hasReferenceSheet: () => false }))
vi.mock('@/data/interactive-lessons/beyond-exam', () => ({ isBeyondExam: () => false }))
vi.mock('@/data/exit-quizzes', () => ({ hasExitQuiz: () => true, generateExitQuiz: async () => [{ id: 'q1', question: 'Q', options: ['a', 'b', 'c', 'd'], correctAnswer: 0, explanation: '' }], isTrackMix: () => false }))
vi.mock('@/data/entrance-quizzes', () => ({ hasEntranceQuiz: () => true, loadEntranceQuiz: async () => null }))
vi.mock('@/hooks/useLessonProgressSaver', () => ({ useLessonProgressSaver: () => ({ sendProgress }) }))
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
import { nextPartToStudy } from '@/lib/lesson-place'

const textPart = (title: string) => ({
  title,
  data: { topicSlug: 'moles-molar-mass', sections: [1, 2].map((n) => ({ type: 'text', title: `${title} ${n}`, content: `${title} section ${n}` })) },
})
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const PARTS = ['Alpha', 'Beta', 'Gamma', 'Delta'].map(textPart) as any

let saved: Record<string, unknown> | null = null
beforeEach(() => {
  search = ''
  quiz = null
  saved = null
  sendProgress.mockClear()
  window.history.replaceState({}, '', '/topics/moles-molar-mass/interactive')
  window.scrollTo = vi.fn()
  vi.stubGlobal('fetch', vi.fn(async (url: string) => {
    const ok = (body: unknown) => ({ ok: true, status: 200, json: async () => body })
    if (url.startsWith('/api/progress/load')) return ok(saved ? { exists: true, topicId: 't1', progress: saved } : { exists: false, topicId: 't1' })
    if (url.startsWith('/api/exit-quiz/status')) return ok({ totalAttempts: 1, hasPassed: false, lastScore: 5, mustRedoUnit: false })
    return ok({})
  }))
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  window.localStorage.clear()
})

const open = () => render(<InteractiveLessonRenderer topicSlug="moles-molar-mass" courseSlug="ap-chemistry" courseName="AP Chemistry" preloadedParts={PARTS} />)
const next = () => screen.getAllByRole('button').find((b) => /Next|Quiz|Done|Complete/.test(b.textContent ?? ''))!
const click = async () => { await act(async () => { fireEvent.click(next()) }) }
/** The last review list written to the server. */
const list = () => sendProgress.mock.calls.map(([p]) => p.failedExitParts).filter(Boolean).at(-1)

describe('coming back to a review', () => {
  // A finished lesson (mastery 1) whose quiz missed questions from parts 1 and 3.
  const REVIEW = { masteryLevel: 1, variant: 1, failedExitParts: [1, 3] }

  it('opens on the first part left to review, then the next, then the quiz', async () => {
    saved = REVIEW
    open()
    await screen.findByText('Alpha section 1')
    await click(); await click()
    await screen.findByText('Gamma section 1')
    expect(list()).toEqual([3]) // part 1 is done with, wherever they come back
    await click()
    expect(next().textContent).toContain('Quiz')
    await click()
    expect(quiz).not.toBeNull()
  })

  it('a refresh whose address still names another part goes to the review', async () => {
    saved = REVIEW
    search = 'part=4'
    open()
    await screen.findByText('Alpha section 1')
  })

  it('keeps the part in the address when it is one to review', async () => {
    saved = REVIEW
    search = 'part=3'
    open()
    await screen.findByText('Gamma section 1')
  })

  it('opens the lesson normally when nothing is left to review', async () => {
    saved = { masteryLevel: 0.5, variant: 1, failedExitParts: null }
    open()
    await screen.findByText('Gamma section 1')
  })
})

describe('rereading another part during a review', () => {
  it('every part opens, the ones to review are marked, and the review carries on after', async () => {
    saved = { masteryLevel: 1, variant: 1, failedExitParts: [3] }
    open()
    await screen.findByText('Gamma section 1')
    const tabs = screen.getAllByRole('button').filter((b) => /^Part \d:/.test(b.textContent ?? ''))
    expect(tabs.map((b) => b.textContent)).toEqual(['Part 1: Alpha', 'Part 2: Beta', 'Part 3: GammaReview', 'Part 4: Delta'])
    await act(async () => { fireEvent.click(tabs[1]) })
    await screen.findByText('Beta section 1')
    await click(); await click()
    await screen.findByText('Gamma section 1')
    expect(list()).toEqual([3]) // still to review
  })
})

describe('a shared computer', () => {
  it("does not open one student's lesson where another left it", async () => {
    window.localStorage.setItem('lessonSections:u2:moles-molar-mass:p1:v1', JSON.stringify(['#0', '#1']))
    window.localStorage.setItem('lessonSections:moles-molar-mass:p1:v1', JSON.stringify(['#0', '#1']))
    saved = { masteryLevel: 0, variant: 1, failedExitParts: null }
    open()
    await screen.findByText('Alpha section 1')
    expect(document.body.textContent).not.toContain('100% Complete')
  })
})

describe('failing the quiz', () => {
  it('saves the list when the results appear, before any button is pressed', async () => {
    search = 'exitQuiz=1'
    window.history.replaceState({}, '', '/topics/moles-molar-mass/interactive?exitQuiz=1')
    saved = { masteryLevel: 1, variant: 1, failedExitParts: null }
    open()
    await vi.waitFor(() => expect(quiz).not.toBeNull())
    await act(async () => quiz!.onNeedsReview!([2, 4]))
    expect(list()).toEqual([2, 4])
    await act(async () => quiz!.onComplete(5, 10, false, false, [], [2, 4]))
    await screen.findByText('Beta section 1')
    expect(window.location.search).toBe('?part=2') // a refresh neither reopens the quiz nor leaves the review
  })
})

describe('nextPartToStudy', () => {
  it('walks a review list in order, whichever part was opened first', () => {
    const review = { totalParts: 5, review: [1, 3, 4], testedOut: new Set<number>() }
    expect(nextPartToStudy(4, { ...review, reviewed: new Set<number>() })).toBe(1)
    expect(nextPartToStudy(1, { ...review, reviewed: new Set([4]) })).toBe(3)
    expect(nextPartToStudy(3, { ...review, reviewed: new Set([1, 4]) })).toBeNull()
  })
  it('skips tested-out parts in a normal run', () => {
    const run = { totalParts: 4, review: null, reviewed: new Set<number>(), testedOut: new Set([2]) }
    expect(nextPartToStudy(1, run)).toBe(3)
    expect(nextPartToStudy(4, run)).toBeNull()
  })
})
