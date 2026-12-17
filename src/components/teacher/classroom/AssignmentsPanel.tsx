'use client'

import { useState } from 'react'
import { ClipboardCheck, ClipboardList, Users } from 'lucide-react'
import AssignmentResults from '@/components/teacher/AssignmentResults'
import { ASSIGNMENT_TYPES } from '@/components/teacher/AssignmentModal'
import ClassDiagnosticsPanel from '@/components/ClassDiagnosticsPanel'
import VocabReleasePanel from '@/components/teacher/VocabReleasePanel'
import HelpLink, { HELP_ARTICLES } from '@/components/HelpLink'
import { TOPIC_CLEAR_PERCENT } from '@/lib/mastery'
import type { Assignment, AssignmentDetail, PanelContext } from './types'

const TYPE_CHIP: Record<string, string> = {
  INTERACTIVE_LESSON: 'bg-accent-subtle text-accent-dark dark:bg-accent-light/20 dark:text-accent-muted',
  FLASHCARD_REVIEW: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
  QUIZ: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
  COMPETITIVE_PRACTICE: 'bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400',
  UNIT_TEST: 'bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-400',
  FRQ_PRACTICE: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-400',
}

export const assignmentTypeLabel = (type: string) =>
  ASSIGNMENT_TYPES.find((t) => t.value === type)?.label ?? type.replace(/_/g, ' ').toLowerCase()

/** Work › Assignments: the class's assignments, its diagnostics and (SAT) vocabulary. */
export default function AssignmentsPanel({
  ctx,
  assignments,
  details,
  topicTitle,
  diagnosticSignal,
  onAssignDiagnostic,
  onNew,
  onEdit,
  onChanged,
  onDetailsChanged,
}: {
  ctx: PanelContext
  assignments: Assignment[]
  details: Record<string, AssignmentDetail> | null
  topicTitle: (slug: string) => string
  diagnosticSignal: number
  onAssignDiagnostic: () => void
  onNew: () => void
  onEdit: (a: Assignment) => void
  /** Reload the classroom (an assignment was removed or a diagnostic assigned). */
  onChanged: () => void
  /** Reload per-assignment progress only. */
  onDetailsChanged: () => void
}) {
  const { classroomId, confirm, reportError } = ctx
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const unassign = (a: Assignment) => {
    confirm({
      title: 'Unassign assignment',
      message: `Unassign "${a.title}"? Students will no longer see it. Any submitted grades are kept.`,
      confirmLabel: 'Unassign',
      danger: true,
      onConfirm: async () => {
        setDeletingId(a.id)
        try {
          const res = await fetch(`/api/teacher/classrooms/${classroomId}/assignments/${a.id}`, { method: 'DELETE' })
          if (res.ok) {
            onChanged()
            onDetailsChanged()
          } else {
            reportError('Could not unassign the assignment. Please try again.')
          }
        } finally {
          setDeletingId(null)
        }
      },
    })
  }

  // Upcoming/undated first (soonest due first), then past-due work someone
  // still owes, then past assignments everyone has finished.
  const nowMs = Date.now()
  const isPastDue = (a: Assignment) => !!a.dueDate && new Date(a.dueDate).getTime() < nowMs
  const upcoming = assignments
    .filter((a) => !isPastDue(a))
    .sort((a, b) => {
      if (a.dueDate && b.dueDate) return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
      if (a.dueDate) return -1
      if (b.dueDate) return 1
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })
  const everyoneDone = (a: Assignment) => {
    const s = details?.[a.id]?.stats
    return !!s && s.completed > 0 && s.notStarted + s.inProgress === 0
  }
  const past = assignments
    .filter(isPastDue)
    .sort((a, b) => new Date(b.dueDate!).getTime() - new Date(a.dueDate!).getTime())
  const pastDue = past.filter((a) => !everyoneDone(a))
  const finished = past.filter(everyoneDone)

  const card = (a: Assignment, late: boolean, done = false) => {
    const detail = details?.[a.id] ?? null
    return (
      <div
        key={a.id}
        className={`p-4 rounded-xl border bg-gray-50 dark:bg-gray-700/30 ${
          late ? 'border-amber-200 dark:border-amber-900' : 'border-gray-100 dark:border-gray-700'
        }`}
      >
        <div className="flex flex-wrap justify-between items-start gap-2">
          <div className="min-w-0">
            <h4 className="font-semibold text-gray-900 dark:text-white">{a.title}</h4>
            <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-gray-600 dark:text-gray-400">
              <span className={`px-2 py-0.5 rounded font-medium ${TYPE_CHIP[a.type] ?? 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'}`}>
                {assignmentTypeLabel(a.type)}
              </span>
              {a.topicSlugs && a.topicSlugs.length > 1 ? (
                <span title={a.topicSlugs.map(topicTitle).join(', ')}>{a.topicSlugs.length} topics</span>
              ) : (
                a.topicSlug && <span>Topic: {topicTitle(a.topicSlug)}</span>
              )}
              {a.group && (
                <span
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded font-medium bg-accent-subtle dark:bg-accent-light/20 text-accent-dark dark:text-accent-muted"
                  title="Only this group's students see and get this assignment"
                >
                  <Users className="w-3 h-3" aria-hidden="true" />
                  Group: {a.group.name}
                </span>
              )}
              {a.requiredScore != null && <span>Required: {Math.round(a.requiredScore * 100)}%</span>}
              {a.maxAttempts != null && a.maxAttempts < 9999 && <span>Max attempts: {a.maxAttempts}</span>}
            </div>
          </div>
          {a.dueDate && (
            <p className={`text-xs shrink-0 ${late ? 'font-semibold text-amber-700 dark:text-amber-400' : 'text-gray-600 dark:text-gray-400'}`}>
              {late || done ? 'Was due' : 'Due'}: {new Date(a.dueDate).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
            </p>
          )}
        </div>

        {/* Real progress: distribution + per-student results with feedback */}
        <AssignmentResults
          assignmentTitle={a.title}
          stats={detail?.stats ?? null}
          submissions={detail?.submissions ?? null}
          onChanged={onDetailsChanged}
        />

        <div className="flex gap-2 mt-3">
          <button
            onClick={() => onEdit(a)}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
          >
            Edit
          </button>
          <button
            onClick={() => unassign(a)}
            disabled={deletingId === a.id}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all disabled:opacity-50"
          >
            {deletingId === a.id ? 'Removing…' : 'Unassign'}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
        <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Assignments ({assignments.length})</h2>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={onAssignDiagnostic}
              className="inline-flex items-center gap-1.5 px-4 py-2 border-2 border-accent text-accent dark:text-accent-muted font-semibold rounded-xl hover:bg-accent-subtle dark:hover:bg-accent-light/20 transition-all text-sm"
            >
              <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
              Assign a diagnostic
            </button>
            <HelpLink article={HELP_ARTICLES.classDiagnostics} label="How class diagnostics work" />
            <button
              onClick={onNew}
              className="px-4 py-2 bg-accent text-white font-semibold rounded-xl hover:bg-accent-hover transition-all text-sm"
            >
              + New assignment
            </button>
          </div>
        </div>
        {assignments.length === 0 ? (
          <div className="text-center py-12">
            <ClipboardList className="w-12 h-12 mx-auto mb-4 text-gray-300 dark:text-gray-600" aria-hidden="true" />
            <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">No assignments yet</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Start with a diagnostic so each student gets a study plan, then assign a first lesson. Students clear a
              lesson by scoring {TOPIC_CLEAR_PERCENT}% or higher on its exit quiz.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {upcoming.map((a) => card(a, false))}
            {pastDue.length > 0 && (
              <div className="pt-4 mt-4 border-t border-gray-200 dark:border-gray-700">
                <h3 className="text-sm font-bold text-gray-600 dark:text-gray-400 mb-3">Past due ({pastDue.length})</h3>
                <div className="space-y-3">{pastDue.map((a) => card(a, true))}</div>
              </div>
            )}
            {finished.length > 0 && (
              <div className="pt-4 mt-4 border-t border-gray-200 dark:border-gray-700">
                <h3 className="text-sm font-bold text-gray-600 dark:text-gray-400 mb-3">Finished by everyone ({finished.length})</h3>
                <div className="space-y-3">{finished.map((a) => card(a, false, true))}</div>
              </div>
            )}
          </div>
        )}
      </div>
      {/* Class diagnostics live here too: assigning one is assigning work. */}
      <ClassDiagnosticsPanel classroomId={classroomId} openSignal={diagnosticSignal} onAssigned={onChanged} />
      {/* SAT and ASVAB classes: the teacher releases vocabulary words (renders nothing otherwise). */}
      <VocabReleasePanel classroomId={classroomId} />
    </div>
  )
}
