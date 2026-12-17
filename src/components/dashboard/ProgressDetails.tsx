'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Clock, Trophy } from 'lucide-react'
import FullLengthProgress from '@/components/FullLengthProgress'
import ExamGoalCard from '@/components/ExamGoalCard'
import ProgressCharts from '@/components/ProgressCharts'
import WeakTopicsDashboard from '@/components/WeakTopicsDashboard'
import ProgressComparison from '@/components/ProgressComparison'
import { StudyHeatmap } from '@/components/StudyHeatmap'
import { PaidAnalyticsGate } from '@/components/PaidAnalyticsGate'
import { isFullLengthCourse, type FullLengthCourse } from '@/lib/full-length-progress'
import { isGoalCourse, type GoalCourse } from '@/lib/exam-goals'
import { visiblePlans } from '@/lib/hidden-plans'

interface AchievementData {
  id: string
  name: string
  description: string
  icon: string
  unlocked: boolean
}

/** Exam readiness bars and score goals, one pair per course with a plan. */
export function ExamDetails() {
  const [courses, setCourses] = useState<{ key: string; label: string }[]>([])

  useEffect(() => {
    let active = true
    fetch('/api/study-plan/plan-status')
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { plans?: { courseKey: string; label: string; hidden?: boolean }[] } | null) => {
        if (active && Array.isArray(d?.plans)) setCourses(visiblePlans(d.plans).map((p) => ({ key: p.courseKey, label: p.label })))
      })
      .catch(() => {})
    return () => { active = false }
  }, [])

  const exams = courses.filter((c) => isFullLengthCourse(c.key) || isGoalCourse(c.key))
  if (exams.length === 0) return null

  return (
    <section id="exams" aria-labelledby="exams-heading" className="mb-8 scroll-mt-20">
      <h2 id="exams-heading" className="mb-3 text-xs font-bold uppercase tracking-wide text-gray-600 dark:text-gray-400">Your exams</h2>
      <div className="space-y-4">
        {exams.map((c) => (
          <div key={c.key} className="space-y-3">
            {isFullLengthCourse(c.key) && <FullLengthProgress course={c.key as FullLengthCourse} />}
            {isGoalCourse(c.key) && <ExamGoalCard course={c.key as GoalCourse} />}
          </div>
        ))}
      </div>
    </section>
  )
}

/** Charts, weak topics, achievements and the deeper analytics (moved off the dashboard). */
export function ProgressInsights() {
  const [achievements, setAchievements] = useState<AchievementData[]>([])
  const [unlocked, setUnlocked] = useState({ n: 0, total: 0 })

  useEffect(() => {
    let active = true
    fetch('/api/achievements')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!active || !d) return
        setAchievements(Array.isArray(d.achievements) ? d.achievements : [])
        setUnlocked({ n: d.totalUnlocked ?? 0, total: d.totalAchievements ?? 0 })
      })
      .catch(() => {})
    return () => { active = false }
  }, [])

  return (
    <>
      <section className="mb-8 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ProgressCharts />
        </div>
        <div className="space-y-4">
          <WeakTopicsDashboard />
          <Link
            href="/study-time"
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-800 hover:border-accent-muted hover:text-accent-hover dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:text-accent-muted"
          >
            <Clock className="h-4 w-4 text-accent dark:text-accent-muted" aria-hidden /> Your study time →
          </Link>
        </div>
      </section>

      {achievements.length > 0 && (
        <section aria-labelledby="achievements-heading" className="mb-8 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 id="achievements-heading" className="flex items-center gap-2 font-bold text-gray-900 dark:text-white">
              <Trophy className="h-5 w-5 text-amber-600" aria-hidden /> Achievements
            </h2>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-gray-600 dark:text-gray-400">{unlocked.n}/{unlocked.total} unlocked</span>
              <Link href="/achievements" className="font-semibold text-accent-hover hover:underline dark:text-accent-muted">View all →</Link>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
            {achievements.slice(0, 12).map((a) => (
              <div
                key={a.id}
                title={`${a.name}: ${a.description}${a.unlocked ? '' : ' (locked)'}`}
                className={`flex flex-col items-center rounded-lg p-2 ${a.unlocked ? 'border border-accent-light bg-accent-subtle dark:border-accent-hover dark:bg-accent-light/20' : 'opacity-50 grayscale'}`}
              >
                <span className="text-2xl" aria-hidden>{a.icon}</span>
                <span className="mt-1 text-center text-xs leading-tight text-gray-700 dark:text-gray-300">{a.name}</span>
                {!a.unlocked && <span className="sr-only">(locked)</span>}
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="mb-8 grid gap-6 sm:grid-cols-2">
        <PaidAnalyticsGate label="Peer comparison">
          <ProgressComparison />
        </PaidAnalyticsGate>
        <PaidAnalyticsGate label="Study heatmap">
          <StudyHeatmap />
        </PaidAnalyticsGate>
      </section>
    </>
  )
}
