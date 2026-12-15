// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import AssignmentModal, { type AssignmentEditTarget } from '@/components/teacher/AssignmentModal'

const COURSES = [{ courseSlug: 'sat-prep', courseTitle: 'SAT', topics: [{ slug: 'sat-circles', title: 'Circles', category: 'Geometry' }] }]
let sent: { method: string; body: Record<string, unknown> }[] = []

function open(editing: AssignmentEditTarget | null = null) {
  render(
    <AssignmentModal
      open onClose={() => {}} classroomId="c1" courses={COURSES} classCourses={null} editing={editing} onSaved={() => {}}
      preset={editing ? null : { title: 'Circles', topicSlugs: ['sat-circles'] }}
    />,
  )
}

describe('assignment deadline in the form', () => {
  const tz = process.env.TZ
  beforeEach(() => {
    process.env.TZ = 'America/New_York'
    sent = []
    vi.stubGlobal('fetch', vi.fn(async (_url: string, init?: RequestInit) => {
      if (init?.method) sent.push({ method: init.method, body: JSON.parse(String(init.body)) })
      return new Response(JSON.stringify({ groups: [] }), { status: 200 })
    }))
  })
  afterEach(() => { cleanup(); vi.unstubAllGlobals(); process.env.TZ = tz })

  it('needs only a day: the time is already 11:59 PM, sent as the teacher’s local moment', async () => {
    open()
    expect((screen.getByLabelText('Due Time') as HTMLInputElement).value).toBe('23:59')
    fireEvent.change(screen.getByLabelText('Due Date'), { target: { value: '2026-12-18' } })
    fireEvent.click(screen.getByRole('button', { name: 'Create Assignment' }))
    await waitFor(() => expect(sent).toHaveLength(1))
    expect(sent[0]).toMatchObject({ method: 'POST', body: { dueDate: '2026-12-19T04:59:00.000Z' } })
  })

  it('saving an edit does not move the deadline, and clearing the day removes it', async () => {
    const editing: AssignmentEditTarget = { id: 'a1', title: 'Circles', type: 'QUIZ', topicSlug: 'sat-circles', topicSlugs: ['sat-circles'], dueDate: '2026-12-18T20:30:00.000Z', requiredScore: 0.8, maxAttempts: 9999 }
    open(editing)
    await waitFor(() => expect((screen.getByLabelText('Due Time') as HTMLInputElement).value).toBe('15:30'))
    fireEvent.click(screen.getByRole('button', { name: 'Save Changes' }))
    await waitFor(() => expect(sent).toHaveLength(1))
    expect(sent[0].body.dueDate).toBe('2026-12-18T20:30:00.000Z')
    cleanup()
    open(editing)
    fireEvent.change(screen.getByLabelText('Due Date'), { target: { value: '' } })
    fireEvent.click(screen.getByRole('button', { name: 'Save Changes' }))
    await waitFor(() => expect(sent).toHaveLength(2))
    expect(sent[1].body.dueDate).toBeNull()
  })
})
