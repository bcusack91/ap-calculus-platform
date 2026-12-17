// @vitest-environment jsdom
/** "Remove from dashboard" (owner, 2026-12-17): hides a course row, never its data; a new diagnostic brings it back. */
import { useState } from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { isPlanHidden } from '@/lib/hidden-plans'
import YourExamsCard, { type YourExamsPlan } from '@/components/dashboard/YourExamsCard'

const db = vi.hoisted(() => ({ hiddenStudyPlan: { upsert: vi.fn(), deleteMany: vi.fn() } }))
const session = vi.hoisted(() => ({ value: { user: { id: 'me' } } as unknown }))
vi.mock('@/lib/prisma', () => ({ prisma: db }))
vi.mock('@/lib/auth', () => ({ auth: async () => session.value }))

const plan = (courseKey: string, label: string): YourExamsPlan => ({
  courseKey, label, diagnosticRoute: `/${courseKey}-diagnostic`, summary: { total: 2, completed: 0, pending: 2 }, topics: [],
})

beforeEach(() => {
  vi.clearAllMocks()
  session.value = { user: { id: 'me' } }
  vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false, json: async () => null })))
})

describe('isPlanHidden', () => {
  const rows = [{ courseKey: 'sat', hiddenAt: new Date('2026-12-10T00:00:00Z') }]
  it('hides only that course, until its diagnostic is taken again', () => {
    expect(isPlanHidden({ courseKey: 'sat', takenAt: '2026-12-01T00:00:00Z' }, rows)).toBe(true)
    expect(isPlanHidden({ courseKey: 'sat', takenAt: '2026-12-11T00:00:00Z' }, rows)).toBe(false)
    expect(isPlanHidden({ courseKey: 'act', takenAt: '2026-12-01T00:00:00Z' }, rows)).toBe(false)
  })
})

describe('Your exams card', () => {
  function Host({ save }: { save: (key: string, hidden: boolean) => boolean }) {
    const [plans, setPlans] = useState([plan('sat', 'SAT'), plan('calcab', 'AP Calculus AB')])
    return <YourExamsCard plans={plans} onHiddenChange={async (key, hidden) => {
      const ok = save(key, hidden)
      if (ok) setPlans((all) => all.map((p) => (p.courseKey === key ? { ...p, hidden } : p)))
      return ok
    }} />
  }

  it('removes a course, offers Undo, and can put it back from the hidden list', async () => {
    const save = vi.fn(() => true)
    render(<Host save={save} />)
    fireEvent.click(screen.getByRole('button', { name: 'Remove SAT from your dashboard' }))
    await waitFor(() => expect(screen.queryByRole('button', { name: 'Remove SAT from your dashboard' })).toBeNull())
    expect(screen.getByRole('status').textContent).toContain('SAT removed from your dashboard. Your scores and progress are saved.')
    expect(screen.getByRole('button', { name: 'Remove AP Calculus AB from your dashboard' })).toBeTruthy()

    fireEvent.click(screen.getByText('Undo'))
    await waitFor(() => expect(screen.getByRole('button', { name: 'Remove SAT from your dashboard' })).toBeTruthy())

    fireEvent.click(screen.getByRole('button', { name: 'Remove SAT from your dashboard' }))
    fireEvent.click(await screen.findByText('Show hidden (1)'))
    fireEvent.click(screen.getByRole('button', { name: 'Put SAT back on your dashboard' }))
    await waitFor(() => expect(screen.queryByText(/hidden \(/)).toBeNull())
    expect(save.mock.calls).toEqual([['sat', true], ['sat', false], ['sat', true], ['sat', false]])
  })

  it('says so when the change could not be saved, and keeps the row', async () => {
    render(<Host save={() => false} />)
    fireEvent.click(screen.getByRole('button', { name: 'Remove SAT from your dashboard' }))
    await waitFor(() => expect(screen.getByRole('status').textContent).toContain("Couldn't save that change for SAT"))
    expect(screen.getByRole('button', { name: 'Remove SAT from your dashboard' })).toBeTruthy()
  })
})

describe('POST /api/study-plan/hidden', () => {
  const post = async (body: unknown) => {
    const { POST } = await import('@/app/api/study-plan/hidden/route')
    return POST(new Request('http://x/api/study-plan/hidden', { method: 'POST', body: JSON.stringify(body) }) as never)
  }
  it('writes only the signed-in student, and only for a real course', async () => {
    expect((await post({ courseKey: 'sat', hidden: true, userId: 'someone-else' })).status).toBe(200)
    expect(db.hiddenStudyPlan.upsert.mock.calls[0][0].where).toEqual({ userId_courseKey: { userId: 'me', courseKey: 'sat' } })
    expect((await post({ courseKey: 'sat', hidden: false })).status).toBe(200)
    expect(db.hiddenStudyPlan.deleteMany).toHaveBeenCalledWith({ where: { userId: 'me', courseKey: 'sat' } })
    expect((await post({ courseKey: 'nope', hidden: true })).status).toBe(400)
    session.value = null
    expect((await post({ courseKey: 'sat', hidden: true })).status).toBe(401)
    expect(db.hiddenStudyPlan.upsert).toHaveBeenCalledTimes(1)
  })
})
