// @vitest-environment jsdom
/**
 * Lesson markdown through the REAL react-markdown pipeline (the other renderer
 * tests mock it): ACT/MCAT <details> worked examples render try-first (the
 * question visible, the solution in a styled "Show solution" collapsible),
 * `solutionParts` give one toggle per part, and tables sit in a scroll wrapper.
 */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup, act } from '@testing-library/react'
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
const part = (sections: unknown[]): any => [{ title: 'Worked', data: { topicSlug: 'md', sections } }]

beforeEach(() => {
  window.scrollTo = vi.fn()
  vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false, status: 404, json: async () => ({}) })))
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  window.localStorage.clear()
})

async function open(parts: unknown, firstText: RegExp) {
  render(<InteractiveLessonRenderer topicSlug="md" preloadedParts={parts as never} />)
  const first = await screen.findByText(new RegExp(`${firstText.source}|Start from the Beginning`))
  if (/Start from the Beginning/.test(first.textContent ?? '')) await act(async () => { fireEvent.click(first) })
}

describe('lesson markdown v2', () => {
  it('shows a worked example question with its solution collapsed', async () => {
    const content = [
      '## Worked Examples',
      '',
      '<details>',
      '<summary><b>Example 1: The score needed for a target mean</b></summary>',
      '',
      "**Question:** Leah's first 3 test scores have a mean of 78. What must she score next?",
      '',
      '**Solution:**',
      '1. Current total: 234.',
      '</details>',
    ].join('\n')
    await open(part([{ id: 'w', type: 'text', content }]), /Worked Examples/)
    expect(screen.getByText(/Example 1: The score needed/)).toBeTruthy()
    const question = screen.getByText(/What must she score next/)
    expect(question.closest('details')).toBeNull()
    const summary = screen.getByText('Show solution')
    const details = summary.closest('details')!
    expect(details).toBeTruthy()
    expect(details.open).toBe(false)
    expect(details.textContent).toContain('Current total: 234')
  })

  it('gives each solution part its own toggle, and wraps tables for scrolling', async () => {
    await open(
      part([
        {
          id: 'p',
          type: 'text',
          content: 'Solve both parts.\n\n| a | b |\n|---|---|\n| 1 | 2 |',
          solutionParts: [
            { label: '(a)', content: 'x equals two.' },
            { label: '(b)', content: 'y equals three.' },
          ],
        },
      ]),
      /Solve both parts/,
    )
    expect(screen.queryByText('x equals two.')).toBeNull()
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: /Show solution for \(b\)/ })) })
    expect(screen.getByText('y equals three.')).toBeTruthy()
    expect(screen.queryByText('x equals two.')).toBeNull()
    const table = screen.getByRole('table')
    expect(table.parentElement?.className).toContain('overflow-x-auto')
  })
})
