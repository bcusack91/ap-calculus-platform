// @vitest-environment jsdom
/** A past assignment every student finished is not listed as past due. */
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'

vi.mock('@/components/ClassDiagnosticsPanel', () => ({ default: () => null }))
vi.mock('@/components/teacher/VocabReleasePanel', () => ({ default: () => null }))
vi.mock('@/components/teacher/AssignmentResults', () => ({ default: () => null }))

import AssignmentsPanel from '@/components/teacher/classroom/AssignmentsPanel'

const a = (id: string, days: number) => ({ id, title: id, type: 'QUIZ', topicSlug: null, topicSlugs: [], dueDate: new Date(Date.now() + days * 86_400_000).toISOString(), createdAt: new Date().toISOString(), group: null })
const stats = (completed: number, notStarted: number) => ({ stats: { completed, notStarted, inProgress: 0, avgScore: null }, submissions: [] })

describe('AssignmentsPanel', () => {
  it('splits past work into owed and finished', () => {
    render(<AssignmentsPanel
      ctx={{ classroomId: 'c', confirm: vi.fn(), reportError: vi.fn() }}
      assignments={[a('Finished one', -1), a('Owed one', -1), a('Next one', 2)] as never}
      details={{ 'Finished one': stats(1, 0), 'Owed one': stats(1, 1), 'Next one': stats(0, 2) } as never}
      topicTitle={(s) => s} diagnosticSignal={0} onAssignDiagnostic={vi.fn()} onNew={vi.fn()} onEdit={vi.fn()} onChanged={vi.fn()} onDetailsChanged={vi.fn()}
    />)
    expect(screen.getByRole('heading', { name: 'Past due (1)' }).parentElement!.textContent).toContain('Owed one')
    const done = screen.getByRole('heading', { name: 'Finished by everyone (1)' }).parentElement!
    expect(done.textContent).toContain('Finished one')
    expect(done.textContent).toContain('Was due')
  })
})
