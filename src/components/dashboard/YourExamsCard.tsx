'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { CalendarClock, ChevronDown, ClipboardList, Gauge, Target, X } from 'lucide-react'
import HelpLink, { HELP_ARTICLES } from '@/components/HelpLink'
import { isFullLengthCourse } from '@/lib/full-length-progress'
import { isGoalCourse } from '@/lib/exam-goals'
import { studyPlanTopicHref } from '@/lib/dashboard-next-step'
import {
  examDaysLabel,
  examNextStep,
  examPredictedScore,
  type ExamRowPlan,
  type ExamRowReadiness,
} from '@/lib/dashboard-exams'
import { visiblePlans } from '@/lib/hidden-plans'

export interface YourExamsPlan extends ExamRowPlan {
  courseKey: string
  /** The student took this course off the dashboard (src/lib/hidden-plans.ts). */
  hidden?: boolean
  topics: {
    slug: string
    name: string
    priority: 'high' | 'medium' | 'low'
    topicPath: string
    isSatisfied: boolean
  }[]
}

function ExamRow({ plan, onRemove }: { plan: YourExamsPlan; onRemove?: () => void }) {
  const [readiness, setReadiness] = useState<ExamRowReadiness | null>(null)
  const [goalScore, setGoalScore] = useState<number | null>(null)
  const [goalTarget, setGoalTarget] = useState<number | null>(null)
  const [open, setOpen] = useState(false)
  const fullLength = isFullLengthCourse(plan.courseKey)
  const hasGoal = isGoalCourse(plan.courseKey)

  useEffect(() => {
    if (!fullLength) return
    let active = true
    fetch(`/api/full-length/readiness?course=${plan.courseKey}`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (active && d?.readiness) setReadiness(d.readiness as ExamRowReadiness) })
      .catch(() => {})
    return () => { active = false }
  }, [fullLength, plan.courseKey])

  useEffect(() => {
    if (!hasGoal) return
    let active = true
    fetch(`/api/exam-goals?course=${plan.courseKey}`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { goal?: { targetScore?: number } | null; current?: { score?: number | null } } | null) => {
        if (!active || !d) return
        if (typeof d.current?.score === 'number') setGoalScore(d.current.score)
        if (typeof d.goal?.targetScore === 'number') setGoalTarget(d.goal.targetScore)
      })
      .catch(() => {})
    return () => { active = false }
  }, [hasGoal, plan.courseKey])

  const step = examNextStep(plan, readiness)
  const predicted = examPredictedScore(plan, goalScore)
  const days = examDaysLabel(plan.examDaysLeft)
  const panelId = `exam-topics-${plan.courseKey}`

  return (
    <li className="py-3 first:pt-0 last:pb-0">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <div className="min-w-0 flex-1 basis-full sm:basis-0">
          <p className="font-semibold text-gray-900 dark:text-white">{plan.label}</p>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-600 dark:text-gray-400">
            {predicted && (
              <span className="inline-flex items-center gap-1">
                <Gauge className="h-3.5 w-3.5 text-accent dark:text-accent-muted" aria-hidden />
                Predicted <span className="font-semibold text-gray-900 dark:text-white">{predicted}</span>
                {goalTarget !== null && <span>(goal {goalTarget})</span>}
              </span>
            )}
            {!predicted && goalTarget !== null && (
              <span className="inline-flex items-center gap-1">
                <Target className="h-3.5 w-3.5 text-accent dark:text-accent-muted" aria-hidden /> Goal {goalTarget}
              </span>
            )}
            {days && (
              <span className="inline-flex items-center gap-1">
                <CalendarClock className="h-3.5 w-3.5 text-accent dark:text-accent-muted" aria-hidden /> {days}
              </span>
            )}
            {readiness && !readiness.ready && (
              <span>Readiness level {readiness.level} of {readiness.levels}</span>
            )}
          </p>
          <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">{step.text}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {plan.topics.length > 0 && (
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls={panelId}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
            >
              Topics <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
            </button>
          )}
          <Link
            href={step.href}
            className="inline-flex items-center rounded-lg border border-accent-muted px-3 py-1.5 text-sm font-semibold text-accent-hover hover:bg-accent-subtle dark:border-accent dark:text-accent-muted dark:hover:bg-accent-light/20"
          >
            {step.cta} →
          </Link>
          {onRemove && (
            <button
              type="button"
              onClick={onRemove}
              aria-label={`Remove ${plan.label} from your dashboard`}
              title="Remove from dashboard"
              className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          )}
        </div>
      </div>
      {open && (
        <ol id={panelId} className="mt-3 space-y-1">
          {plan.topics.map((t, i) => (
            <li key={t.slug}>
              <Link
                href={studyPlanTopicHref(t, plan.courseKey)}
                className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-accent-subtle dark:hover:bg-accent-light/20 ${t.isSatisfied ? 'text-gray-500 line-through decoration-gray-400 dark:text-gray-500' : 'text-gray-800 dark:text-gray-200'}`}
              >
                <span className="w-5 text-right text-xs tabular-nums text-gray-500 dark:text-gray-400">{i + 1}.</span>
                <span className="flex-1">{t.name}</span>
                {t.isSatisfied
                  ? <span className="text-xs font-medium text-green-700 no-underline dark:text-green-400">Cleared</span>
                  : t.priority === 'high' && <span className="text-xs font-medium text-red-700 dark:text-red-400">High priority</span>}
              </Link>
            </li>
          ))}
        </ol>
      )}
    </li>
  )
}

/**
 * "Your exams": one row per course with a study plan (predicted score, days
 * to the exam, the next readiness step). The full readiness bar and the
 * score-goal editor live on /progress. A course can be taken off the list;
 * nothing about it is deleted, and "Show hidden" puts it back.
 */
export default function YourExamsCard({ plans, onHiddenChange }: {
  plans: YourExamsPlan[]
  onHiddenChange?: (courseKey: string, hidden: boolean) => Promise<boolean>
}) {
  const [showHidden, setShowHidden] = useState(false)
  const [notice, setNotice] = useState<{ text: string; undo?: YourExamsPlan } | null>(null)
  // The row a keyboard user was on is gone after "Remove": move them to the message.
  const noticeRef = useRef<HTMLParagraphElement>(null)
  useEffect(() => { if (notice) noticeRef.current?.focus() }, [notice])

  if (plans.length === 0) return null
  const shown = visiblePlans(plans)
  const hidden = plans.filter((p) => p.hidden)

  const change = async (plan: YourExamsPlan, hide: boolean) => {
    if (!onHiddenChange) return
    setNotice(hide ? { text: `${plan.label} removed from your dashboard. Your scores and progress are saved.`, undo: plan } : { text: `${plan.label} is back on your dashboard.` })
    const ok = await onHiddenChange(plan.courseKey, hide)
    if (!ok) setNotice({ text: `Couldn't save that change for ${plan.label}. Check your connection and try again.` })
  }
  return (
    <section
      data-tour="study-plans"
      aria-labelledby="your-exams-heading"
      className="mb-6 rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800 sm:p-5"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 id="your-exams-heading" className="flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-white">
          <ClipboardList className="h-5 w-5 text-accent dark:text-accent-muted" aria-hidden />
          Your exams
          <HelpLink article={HELP_ARTICLES.diagnosticsAndStudyPlans} label="How study plans work" />
        </h2>
        <Link href="/progress#exams" className="text-sm font-semibold text-accent-hover hover:underline dark:text-accent-muted">
          Goals and readiness →
        </Link>
      </div>
      <ul className="divide-y divide-gray-100 dark:divide-gray-700">
        {shown.map((p) => <ExamRow key={p.courseKey} plan={p} onRemove={onHiddenChange ? () => void change(p, true) : undefined} />)}
      </ul>
      {notice && (
        <p ref={noticeRef} tabIndex={-1} role="status" className="mt-3 rounded-lg bg-gray-50 px-3 py-2 text-sm text-gray-700 focus:outline-none dark:bg-gray-900/40 dark:text-gray-300">
          {notice.text}
          {notice.undo && (
            <button type="button" onClick={() => void change(notice.undo!, false)} className="ml-2 font-semibold text-accent-hover hover:underline dark:text-accent-muted">
              Undo
            </button>
          )}
        </p>
      )}
      {hidden.length > 0 && onHiddenChange && (
        <div className="mt-3 border-t border-gray-100 pt-3 dark:border-gray-700">
          <button
            type="button"
            onClick={() => setShowHidden((v) => !v)}
            aria-expanded={showHidden}
            aria-controls="hidden-exams"
            className="text-sm font-medium text-gray-600 hover:text-gray-900 hover:underline dark:text-gray-400 dark:hover:text-white"
          >
            {showHidden ? 'Hide' : 'Show'} hidden ({hidden.length})
          </button>
          {showHidden && (
            <ul id="hidden-exams" className="mt-2 space-y-1">
              {hidden.map((p) => (
                <li key={p.courseKey} className="flex items-center justify-between gap-3 text-sm text-gray-700 dark:text-gray-300">
                  {p.label}
                  <button
                    type="button"
                    onClick={() => void change(p, false)}
                    aria-label={`Put ${p.label} back on your dashboard`}
                    className="rounded-lg px-2 py-1 font-semibold text-accent-hover hover:underline dark:text-accent-muted"
                  >
                    Put back
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  )
}
