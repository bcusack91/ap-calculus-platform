// @vitest-environment jsdom
/** A failed study-plan request says so; it never tells the student to take a diagnostic. */
import { beforeEach, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'

const nav = vi.hoisted(() => ({ router: { push: vi.fn(), replace: vi.fn() }, params: { get: () => null } }))
vi.mock('next/navigation', () => ({ useRouter: () => nav.router, useSearchParams: () => nav.params }))
vi.mock('next-auth/react', () => ({ useSession: () => ({ status: 'authenticated', data: { user: { id: 'u', name: 'Ann' } } }) }))
vi.mock('next/link', () => ({ default: ({ children, href }: { children: React.ReactNode; href: string }) => <a href={href}>{children}</a> }))
vi.mock('@/components/dashboard/NextStepCard', () => ({ default: ({ step }: { step: { kind: string } }) => <div data-testid="step">{step.kind}</div> }))
for (const path of ['@/components/AchievementToast', '@/components/DashboardTutorial', '@/components/competitive/ClassMatchBanner', '@/components/dashboard/DashboardAlertStrip', '@/components/dashboard/YourExamsCard', '@/components/dashboard/TodayStrip', '@/components/dashboard/AvatarPrompt', '@/components/SeasonBanner', '@/components/battles/ClassBattlesCard']) vi.doMock(path, () => ({ default: () => null }))
vi.doMock('@/components/squads/SquadSummaryCard', () => ({ SquadSummaryCard: () => null }))
vi.doMock('@/components/dashboard/NewUserPreview', () => ({ default: () => <div>new user preview</div> }))

let planOk: boolean
beforeEach(() => {
  planOk = false
  const bodies: Record<string, unknown> = {
    '/api/dashboard': { overview: {}, recentActivity: [], primaryCourse: { slug: 'act-prep', name: 'ACT Prep' } },
    '/api/onboarding': { hasCompletedOnboarding: true },
    '/api/study-plan/plan-status': { plans: [{ courseKey: 'act', label: 'ACT', diagnosticRoute: '/act-diagnostic', topics: [{ slug: 'act-functions-act', name: 'Functions', isSatisfied: false }] }] },
  }
  vi.stubGlobal('fetch', vi.fn(async (url: string) => {
    const path = url.split('?')[0]
    return { ok: path === '/api/study-plan/plan-status' ? planOk : true, json: async () => bodies[path] ?? {} }
  }))
})

it('offers a retry, then shows the plan', async () => {
  const { default: DashboardPage } = await import('@/app/dashboard/page')
  render(<DashboardPage />)
  await waitFor(() => expect(screen.getByRole('alert').textContent).toMatch(/Couldn.t load your study plan/))
  expect(screen.queryByText('take-diagnostic')).toBeNull()
  expect(screen.queryByText('new user preview')).toBeNull()
  planOk = true
  fireEvent.click(screen.getByText('Retry'))
  await waitFor(() => expect(screen.getByTestId('step').textContent).toBe('plan-topic'))
  expect(screen.queryByRole('alert')).toBeNull()
})
