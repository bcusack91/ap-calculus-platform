// @vitest-environment jsdom
/**
 * The MCAT home (/mcat) and the MCAT strip (owner, 2026-12-04: students found
 * the MCAT part of the site overwhelming). A visitor keeps the pitch; a
 * signed-in student gets their plan first and no marketing; every MCAT page
 * carries the strip with the four groups and the next step in the plan.
 */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, cleanup, waitFor, within } from '@testing-library/react'
import type { ReactNode } from 'react'

let sessionStatus: 'authenticated' | 'unauthenticated' | 'loading' = 'unauthenticated'
let pathname = '/mcat'

vi.mock('next/link', () => ({
  default: ({ href, children, onClick: _onClick, ...rest }: { href: string; children: ReactNode; onClick?: unknown }) => <a href={href} {...rest}>{children}</a>,
}))
vi.mock('next/navigation', () => ({ usePathname: () => pathname }))
vi.mock('next-auth/react', () => ({ useSession: () => ({ status: sessionStatus, data: sessionStatus === 'authenticated' ? { user: { id: 'u1' } } : null }) }))
// The real strip, loaded eagerly: the gate's code splitting is not under test.
vi.mock('next/dynamic', async () => {
  const strip = await import('@/components/mcat/McatCourseStrip')
  return { default: () => strip.default }
})
vi.mock('@/lib/analytics', () => ({ trackCustomEvent: vi.fn() }))
vi.mock('@/components/CourseStudyPlan', () => ({ default: ({ courseKey }: { courseKey: string }) => <div data-testid="study-plan">{courseKey} plan</div> }))

import { McatHubTop, SignedOutOnly } from '@/components/mcat/McatAudience'
import McatToolGroups from '@/components/mcat/McatToolGroups'
import McatCourseStripGate from '@/components/mcat/McatCourseStripGate'
import { MCAT_STUDENT_HINT_KEY, SIGNED_IN_HINT_KEY } from '@/lib/mcat-nav'

const plan = {
  hasDiagnostic: true,
  canRetakeDiagnostic: false,
  recommendedTopics: [
    { slug: 'mcat-a', name: 'Circuits Part 1', isSatisfied: true, topicPath: '/topics/mcat-a', hasLesson: true, lessonPath: '/topics/mcat-a/interactive' },
    { slug: 'mcat-b', name: 'Circuits Part 2', isSatisfied: false, topicPath: '/topics/mcat-b', hasLesson: true, lessonPath: '/topics/mcat-b/interactive' },
  ],
  unitTest: { available: false, passed: false, path: '/mcat-unit-test', locksDiagnostic: true },
}
let fetchMock: ReturnType<typeof vi.fn>

beforeEach(() => {
  sessionStatus = 'unauthenticated'
  pathname = '/mcat'
  window.localStorage.clear()
  window.sessionStorage.clear()
  fetchMock = vi.fn(async () => ({ ok: true, json: async () => plan }))
  vi.stubGlobal('fetch', fetchMock)
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const page = () => (
  <>
    <McatHubTop visitor={<h1>Conquer the MCAT</h1>} />
    <McatToolGroups />
    <SignedOutOnly><h2>About the MCAT</h2></SignedOutOnly>
  </>
)

describe('MCAT home', () => {
  it('a visitor gets the pitch, the four groups and the exam facts', () => {
    render(page())
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Conquer the MCAT')
    expect(screen.getByText('About the MCAT')).toBeInTheDocument()
    expect(screen.queryByTestId('study-plan')).toBeNull()
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(['1. Learn', '2. Practice', '3. Test', '4. Track'])
  })

  it('a signed-in student gets their plan first and no marketing', () => {
    sessionStatus = 'authenticated'
    render(page())
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Your MCAT home')
    expect(screen.getByTestId('study-plan')).toHaveTextContent('mcat plan')
    expect(screen.queryByText('Conquer the MCAT')).toBeNull()
    expect(screen.queryByText('About the MCAT')).toBeNull()
    // The plan comes before the tool groups.
    const plan = screen.getByTestId('study-plan')
    const groups = screen.getByRole('heading', { name: 'Everything for the MCAT' })
    expect(plan.compareDocumentPosition(groups) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(window.localStorage.getItem(SIGNED_IN_HINT_KEY)).toBe('1')
  })

  it('a returning student sees the student view while the session check runs; signing out clears it', () => {
    window.localStorage.setItem(SIGNED_IN_HINT_KEY, '1')
    sessionStatus = 'loading'
    const view = render(page())
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Your MCAT home')
    sessionStatus = 'unauthenticated'
    view.rerender(page())
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Conquer the MCAT')
    expect(window.localStorage.getItem(SIGNED_IN_HINT_KEY)).toBeNull()
  })

  it('each group anchors the strip\'s link and passages are one row with four sections', () => {
    render(<McatToolGroups />)
    for (const id of ['learn', 'practice', 'test', 'track']) expect(document.getElementById(id)).not.toBeNull()
    const practice = within(document.getElementById('practice')!)
    expect(practice.getByText('Passages by section')).toBeInTheDocument()
    expect(['Chem/Phys', 'CARS', 'Bio/Biochem', 'Psych/Soc'].map((l) => practice.getByRole('link', { name: l }).getAttribute('href'))).toEqual(['/mcat-chem-phys', '/mcat-cars', '/mcat-bio-biochem', '/mcat-psych-soc'])
  })
})

describe('MCAT strip', () => {
  it('shows the four groups on an MCAT lesson, marks Learn, and offers the next plan step', async () => {
    sessionStatus = 'authenticated'
    pathname = '/topics/mcat-a/interactive'
    render(<McatCourseStripGate />)
    const strip = within(screen.getByTestId('mcat-strip'))
    expect(strip.getByRole('link', { name: 'MCAT' })).toHaveAttribute('href', '/mcat')
    expect(strip.getByRole('link', { name: 'Practice' })).toHaveAttribute('href', '/mcat#practice')
    expect(strip.getByRole('link', { name: 'Learn' })).toHaveAttribute('aria-current', 'true')
    const next = await screen.findByTestId('mcat-strip-next')
    expect(next).toHaveTextContent('Circuits Part 2')
    expect(next).toHaveAttribute('href', '/topics/mcat-b/interactive')
    expect(window.localStorage.getItem(MCAT_STUDENT_HINT_KEY)).toBe('1')
  })

  it('does not point at the page the student is already on, and reads the plan once per 30 s', async () => {
    sessionStatus = 'authenticated'
    pathname = '/topics/mcat-b/interactive'
    const view = render(<McatCourseStripGate />)
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1))
    expect(screen.queryByTestId('mcat-strip-next')).toBeNull()
    pathname = '/mcat-cars'
    view.rerender(<McatCourseStripGate />)
    expect(await screen.findByTestId('mcat-strip-next')).toHaveTextContent('Circuits Part 2')
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('a visitor gets the groups without a plan link, and no request', () => {
    pathname = '/mcat-cars'
    render(<McatCourseStripGate />)
    expect(within(screen.getByTestId('mcat-strip')).getByRole('link', { name: 'Practice' })).toHaveAttribute('aria-current', 'true')
    expect(screen.queryByTestId('mcat-strip-next')).toBeNull()
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('stays off timed tests and non-MCAT pages; on flashcards only for an MCAT student', () => {
    sessionStatus = 'authenticated'
    for (const p of ['/mcat-diagnostic', '/mcat-full-length', '/dashboard', '/flashcards/review']) {
      pathname = p
      const view = render(<McatCourseStripGate />)
      expect(screen.queryByTestId('mcat-strip'), p).toBeNull()
      view.unmount()
    }
    window.localStorage.setItem(MCAT_STUDENT_HINT_KEY, '1')
    pathname = '/flashcards/review'
    render(<McatCourseStripGate />)
    expect(within(screen.getByTestId('mcat-strip')).getByRole('link', { name: 'Learn' })).toHaveAttribute('aria-current', 'true')
  })
})
