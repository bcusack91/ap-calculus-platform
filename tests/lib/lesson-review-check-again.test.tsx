// @vitest-environment jsdom
/**
 * A check answered earlier in the same visit must be answerable again in the
 * review after a failed exit quiz (Fable review, Dec 2026): it used to reopen as
 * already done, with Next locked and no Try Again button.
 */
import { it, expect, vi, beforeEach, afterEach } from 'vitest'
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


const mk = (title: string) => ({ title, data: { topicSlug: 'moles-molar-mass', sections: [
  { id: title+'-read', type: 'text', title: title+' read', content: title+' reading' },
  { id: title+'-check', type: 'multiple-choice', title: title+' check', content: title+' lead-in', exercise: { questions: [{ question: title+' question?', options: ['RIGHT','w1','w2','w3'], correctAnswer: 0, explanation: 'because' }] } },
] } })
const PARTS = ['Alpha','Beta'].map(mk) as never
beforeEach(() => { search=''; quiz=null; sendProgress.mockClear(); window.history.replaceState({}, '', '/x'); window.scrollTo = vi.fn()
  vi.stubGlobal('fetch', vi.fn(async (url: string) => { const ok=(b: unknown)=>({ok:true,status:200,json:async()=>b})
    if (url.startsWith('/api/progress/load')) return ok({ exists: true, topicId: 't1', progress: { masteryLevel: 0, variant: 1, failedExitParts: null } })
    if (url.startsWith('/api/exit-quiz/status')) return ok({ totalAttempts: 0, hasPassed: false, lastScore: null, mustRedoUnit: false })
    return ok({}) })) })
afterEach(() => { cleanup(); vi.unstubAllGlobals(); window.localStorage.clear() })
const btn = (re: RegExp) => screen.getAllByRole('button').filter((b) => re.test(b.textContent ?? ''))
const press = async (b: HTMLElement) => { await act(async () => { fireEvent.click(b) }) }
const nav = () => btn(/→|Lesson Complete|Done!/).at(-1)! as HTMLButtonElement
it('a student can finish an earlier check again during the review', async () => {
  render(<InteractiveLessonRenderer topicSlug="moles-molar-mass" courseSlug="ap-chemistry" courseName="AP Chemistry" preloadedParts={PARTS} />)
  for (const p of ['Alpha','Beta']) {
    await screen.findByText(p+' reading')
    await press(nav())
    await press(screen.getByText('RIGHT').closest('button')!)
    await press(btn(/^Finish$/)[0])
    await press(nav())
  }
  await vi.waitFor(() => expect(quiz).not.toBeNull())
  await act(async () => quiz!.onNeedsReview!([1, 2]))
  await act(async () => quiz!.onComplete(5, 10, false, false, [], [1, 2]))
  await screen.findByText('Alpha reading')
  await press(nav())
  expect(btn(/RIGHT|w1|w2|w3/)).toHaveLength(4)
  await press(screen.getByText('RIGHT').closest('button')!)
  await press(btn(/^Finish$/)[0])
  expect(nav().disabled).toBe(false)
})
