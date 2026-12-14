'use client'

import { useState } from 'react'
import { BarChart3, Download, Target } from 'lucide-react'
import QuizResultsSections from '@/components/teacher/QuizResultsSections'
import { TOPIC_CLEAR_PERCENT } from '@/lib/mastery'
import { topicReviewAssignment } from '@/lib/topic-review-assignment'
import { isDemoEmail } from '@/lib/demo-class/constants'
import type { Assignment, ClassroomPerformanceData, PanelContext } from './types'

export interface RemediationSuggestion {
  topicSlug: string
  topicTitle: string
  count: number
  mustRedoCount: number
}

/**
 * Topics where students haven't cleared the exit quiz, grouped by topic,
 * skipping topics the class already has an assignment for.
 */
export function remediationSuggestions(
  perf: ClassroomPerformanceData | null,
  assignments: Pick<Assignment, 'topicSlug' | 'topicSlugs'>[],
  topicTitle: (slug: string) => string,
): RemediationSuggestion[] {
  if (!perf) return []
  const assigned = new Set<string>()
  for (const a of assignments) {
    if (a.topicSlug) assigned.add(a.topicSlug)
    if (a.topicSlugs) for (const s of a.topicSlugs) assigned.add(s)
  }
  const byTopic = new Map<string, { count: number; mustRedoCount: number }>()
  for (const s of perf.students) {
    for (const eq of s.exitQuizzes || []) {
      if (eq.passed || assigned.has(eq.topicSlug)) continue
      const entry = byTopic.get(eq.topicSlug) || { count: 0, mustRedoCount: 0 }
      entry.count++
      if (eq.mustRedoUnit) entry.mustRedoCount++
      byTopic.set(eq.topicSlug, entry)
    }
  }
  return Array.from(byTopic.entries())
    .map(([topicSlug, v]) => ({ topicSlug, topicTitle: topicTitle(topicSlug), count: v.count, mustRedoCount: v.mustRedoCount }))
    .sort((a, b) => b.count - a.count)
}

const scoreTone = (v: number) =>
  v >= 80 ? 'text-green-700 dark:text-green-500' : v >= 60 ? 'text-amber-700 dark:text-amber-500' : 'text-red-700 dark:text-red-400'

/** Insights › Performance. The mastery figures here are scoped to this class. */
export default function PerformancePanel({
  ctx,
  perf,
  loading,
  assignments,
  topicTitle,
  onAssigned,
}: {
  ctx: PanelContext
  perf: ClassroomPerformanceData | null
  loading: boolean
  assignments: Assignment[]
  topicTitle: (slug: string) => string
  /** A review assignment was created: reload the class. */
  onAssigned: () => Promise<void> | void
}) {
  const { classroomId, reportError } = ctx
  const [creating, setCreating] = useState<string | null>(null)

  // Same assignment the Class plan's "Assign review" creates (one recommender
  // vocabulary: src/lib/topic-review-assignment.ts).
  const assignReview = async (topicSlug: string, title: string) => {
    setCreating(topicSlug)
    try {
      const res = await fetch(`/api/teacher/classrooms/${classroomId}/assignments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(topicReviewAssignment({ topicSlug, topicTitle: title, source: 'your exit-quiz results' })),
      })
      if (res.ok) await onAssigned()
      else reportError('Could not assign the review. Please try again.')
    } finally {
      setCreating(null)
    }
  }

  const suggestions = remediationSuggestions(perf, assignments, topicTitle)

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Student performance</h2>
        {perf && perf.students.length > 0 && (
          <a
            href={`/api/teacher/classrooms/${classroomId}/export?format=csv`}
            download
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-green-50 dark:bg-green-900/30 text-green-800 dark:text-green-400 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/50 transition-colors"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            Export CSV
          </a>
        )}
      </div>
      {loading ? (
        <div className="text-center py-12 text-gray-600 dark:text-gray-400">Loading performance data…</div>
      ) : !perf ? (
        <div className="text-center py-12 text-gray-600 dark:text-gray-400">Unable to load performance data</div>
      ) : perf.students.length === 0 ? (
        <div className="text-center py-12">
          <BarChart3 className="w-12 h-12 mx-auto mb-4 text-gray-300 dark:text-gray-600" aria-hidden="true" />
          <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">No performance data yet</h3>
          <p className="text-gray-600 dark:text-gray-400">Students need to start working on topics first</p>
        </div>
      ) : (
        <>
          {/* Class summary (mastery scoped to this class's topics) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            <div className="p-4 rounded-xl bg-accent-subtle dark:bg-accent-light/10 text-center">
              <div className="text-2xl font-bold text-accent">{perf.classSummary.avgMastery}%</div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Class mastery</div>
            </div>
            <div className="p-4 rounded-xl bg-green-50 dark:bg-green-900/10 text-center">
              <div className="text-2xl font-bold text-green-700 dark:text-green-500">{perf.classSummary.totalTopicsCompleted}</div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Topics completed</div>
            </div>
            <div className="p-4 rounded-xl bg-accent-subtle dark:bg-accent-light/10 text-center">
              <div className="text-2xl font-bold text-accent">
                {perf.classSummary.avgAssignmentScore == null ? '–' : `${perf.classSummary.avgAssignmentScore}%`}
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Average assignment score</div>
            </div>
            <div className="p-4 rounded-xl bg-orange-50 dark:bg-orange-900/10 text-center">
              <div className="text-2xl font-bold text-orange-700 dark:text-orange-500">{perf.classSummary.avgStreak}</div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Average streak (days)</div>
            </div>
          </div>

          {/* Suggested review (from exit-quiz results) */}
          {suggestions.length > 0 && (
            <div className="mb-6 rounded-2xl border border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-900/10 p-5">
              <div className="flex items-center gap-2 mb-1">
                <Target className="w-5 h-5 text-orange-700 dark:text-orange-400" aria-hidden="true" />
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Suggested review</h3>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-4">
                Topics where students haven’t cleared the exit quiz yet. <strong>Assign review</strong> gives the class
                the topic’s lesson; a student clears it by scoring {TOPIC_CLEAR_PERCENT}% or higher on its exit quiz.
              </p>
              <div className="space-y-2">
                {suggestions.map((sug) => (
                  <div key={sug.topicSlug} className="flex items-center justify-between gap-3 bg-white dark:bg-gray-800 rounded-xl p-3">
                    <div className="min-w-0">
                      <p className="font-medium text-gray-900 dark:text-white truncate">{sug.topicTitle}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {sug.count} student{sug.count !== 1 ? 's' : ''} struggling
                        {sug.mustRedoCount > 0 && (
                          <span className="text-red-700 dark:text-red-400"> · {sug.mustRedoCount} must redo unit</span>
                        )}
                      </p>
                    </div>
                    <button
                      onClick={() => assignReview(sug.topicSlug, sug.topicTitle)}
                      disabled={creating === sug.topicSlug}
                      className="shrink-0 px-3 py-1.5 text-xs font-semibold rounded-lg bg-accent text-white hover:bg-accent-hover disabled:opacity-50 transition-all"
                    >
                      {creating === sug.topicSlug ? 'Assigning…' : 'Assign review'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Per-student table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  {['Student', 'Topics', 'Mastery', 'Assignments', 'Average score', 'Streak', 'Last active'].map((h, i) => (
                    <th
                      key={h}
                      className={`${i === 0 ? 'text-left' : 'text-center'} py-3 px-4 font-semibold text-gray-700 dark:text-gray-300`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {perf.students.map((s) => (
                  <tr key={s.userId} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700/30">
                    <td className="py-3 px-4">
                      <p className="font-medium text-gray-900 dark:text-white">{s.name}</p>
                      {s.email && !isDemoEmail(s.email) && (
                        <p className="text-xs text-gray-600 dark:text-gray-400">{s.email}</p>
                      )}
                    </td>
                    <td className="text-center py-3 px-4">
                      <span className="text-green-700 dark:text-green-500 font-bold">{s.topicStats.completed}</span>
                      <span className="text-gray-600 dark:text-gray-400">/{s.topicStats.started}</span>
                    </td>
                    <td className="text-center py-3 px-4">
                      <span className={`font-bold ${scoreTone(s.topicStats.avgMastery)}`}>{s.topicStats.avgMastery}%</span>
                    </td>
                    <td className="text-center py-3 px-4 text-gray-900 dark:text-gray-100">
                      {s.assignmentStats.completed}/{s.assignmentStats.total}
                    </td>
                    <td className="text-center py-3 px-4">
                      {s.assignmentStats.avgScore == null ? (
                        <span className="text-gray-600 dark:text-gray-400" title="No scored assignments yet">–</span>
                      ) : (
                        <span className={`font-bold ${scoreTone(s.assignmentStats.avgScore)}`}>{s.assignmentStats.avgScore}%</span>
                      )}
                    </td>
                    <td className="text-center py-3 px-4">
                      <span className="text-orange-700 dark:text-orange-500 font-bold">{s.streak.current}</span>
                      <span className="text-gray-600 dark:text-gray-400 text-xs"> (best: {s.streak.longest})</span>
                    </td>
                    <td className="text-center py-3 px-4 text-xs text-gray-600 dark:text-gray-400">
                      {s.streak.lastActive ? new Date(s.streak.lastActive).toLocaleDateString() : 'Never'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <QuizResultsSections students={perf.students} className="mt-8" />
        </>
      )}
    </div>
  )
}
