// @vitest-environment jsdom
/** The ACT page lists the same study plan as the dashboard: topics, names, links, count. */
import { beforeEach, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn(), replace: vi.fn() }), useSearchParams: () => ({ get: () => null }) }))
vi.mock('next-auth/react', () => ({ useSession: () => ({ status: 'authenticated', data: { user: { id: 'u' } } }) }))
vi.mock('next/link', () => ({ default: ({ children, href }: { children: React.ReactNode; href: string }) => <a href={href}>{children}</a> }))
vi.mock('@/lib/analytics', () => ({ trackCustomEvent: vi.fn(), reportDiagnosticSubmit: vi.fn() }))
vi.mock('@/components/DiagnosticPlanLock', () => ({ useDiagnosticPlanAccess: () => ({ loading: false, canAccess: true }), DiagnosticPlanPaywall: () => null }))

import ACTDiagnosticPage from '@/app/act-diagnostic/page'
import { actPlanTopicsFor } from '@/lib/act-plan-rebuild'

const results = { form: 1, mathScore: 22, englishScore: 22, readingScore: 22, scienceScore: 22, recommendedTopics: [{ slug: 'act-algebra-equations-act', name: 'Old broad algebra', priority: 'high' }] }
let plan: { ok: boolean; body: unknown }
beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn(async (url: string) => {
    const r = url.includes('plan-status') ? plan : { ok: true, body: { attempts: [{ id: 'd', category: 'act-diagnostic-1', results, weakAreas: [], strengths: '', createdAt: new Date().toISOString() }] } }
    return { ok: r.ok, json: async () => r.body }
  }))
})
const links = () => screen.getAllByRole('link').map((a) => a.getAttribute('href')).filter((h) => h?.endsWith('/interactive'))

it('shows the saved plan, with cleared topics marked', async () => {
  const recommendedTopics = actPlanTopicsFor(results, 'thirty-plus').map((t, i) => ({ ...t, isSatisfied: i === 0 }))
  plan = { ok: true, body: { recommendedTopics, unitTest: null } }
  render(<ACTDiagnosticPage />)
  await waitFor(() => expect(links()).toEqual(recommendedTopics.map((t) => `/topics/${t.slug}/interactive`)))
  expect(links()[0]).toContain('thirty-plus')
  expect(screen.getAllByText('Cleared')).toHaveLength(1)
  expect(screen.getByText(/Study these 2 topics/)).toBeTruthy()
  expect(screen.queryByText('Old broad algebra')).toBeNull()
})

it('lists live topics even when the plan request fails', async () => {
  plan = { ok: false, body: {} }
  render(<ACTDiagnosticPage />)
  await waitFor(() => expect(links()).toEqual(['/topics/act-linear-equations-inequalities-act/interactive', '/topics/act-systems-word-problems-act/interactive']))
})
