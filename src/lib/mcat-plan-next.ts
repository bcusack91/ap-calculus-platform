import { pickNextPendingTopic, studyPlanTopicHref, type PlanTopic } from '@/components/StudyPlanNextUp'
import { unitTestIsNextStep } from '@/lib/unit-test-courses'
import { MCAT_DIAGNOSTIC_HREF } from '@/lib/mcat-nav'

/** What the strip needs from /api/mcat-diagnostic/plan-status. */
export interface McatPlanSnapshot {
  hasDiagnostic?: boolean
  canRetakeDiagnostic?: boolean
  recommendedTopics?: PlanTopic[]
  unitTest?: { available?: boolean; passed: boolean; path: string; locksDiagnostic?: boolean } | null
}

export interface McatPlanNext {
  kind: 'take-diagnostic' | 'topic' | 'unit-test' | 'next-diagnostic'
  /** Short, for the strip: a topic's name, "Unit test", … */
  label: string
  href: string
}

/**
 * The next step IN THE STUDY PLAN (the strip's "Next in your plan"): the first
 * topic still to clear, then the unit test, then the next diagnostic; with no
 * plan yet, the diagnostic that builds one. Unlike the dashboard's next step
 * this ignores due flashcards and class work: it answers "where was I in my
 * plan?", from any MCAT page.
 */
export function mcatPlanNext(plan: McatPlanSnapshot | null | undefined): McatPlanNext {
  const topics = plan?.recommendedTopics ?? []
  if (!plan?.hasDiagnostic || topics.length === 0) {
    return { kind: 'take-diagnostic', label: 'Take the diagnostic', href: MCAT_DIAGNOSTIC_HREF }
  }
  const next = pickNextPendingTopic(topics)
  if (next) return { kind: 'topic', label: next.name, href: studyPlanTopicHref(next, 'mcat') }
  if (plan.unitTest && unitTestIsNextStep(plan.unitTest, plan.canRetakeDiagnostic, { requireAvailable: false })) {
    return { kind: 'unit-test', label: 'Unit test', href: plan.unitTest.path }
  }
  return { kind: 'next-diagnostic', label: 'Next diagnostic', href: MCAT_DIAGNOSTIC_HREF }
}
