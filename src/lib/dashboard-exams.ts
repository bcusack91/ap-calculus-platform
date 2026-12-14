/**
 * One row per study plan in the dashboard's "Your exams" card (Plan F). It
 * replaced a readiness bar plus a goal card per course, stacked above the
 * fold: the row keeps the three facts a student acts on (predicted score,
 * days to the exam, the next readiness step) and links to the details.
 *
 * Pure, so the copy and the step logic are tested without a browser.
 */

/** The slice of a FullLengthReadiness the row needs (see full-length-progress.ts). */
export interface ExamRowReadiness {
  ready: boolean
  level: number
  levels: number
  label: string
  fullLengthHref: string
  fullLengthLabel: string
  cyclesRequired: number
  cyclesComplete: number
  currentCycle: {
    topicsCleared: number
    topicsTotal: number
    unitTestRequired: boolean
    unitTestPassed: boolean
  } | null
}

/** The slice of a plan from /api/study-plan/plan-status the row needs. */
export interface ExamRowPlan {
  label: string
  diagnosticRoute: string
  summary: { total: number; completed: number; pending: number }
  unitTest?: { available: boolean; passed: boolean; path: string } | null
  estimatedScore?: number | null
  scoreRange?: { low: number; high: number } | null
  examDaysLeft?: number | null
}

export interface ExamRowStep {
  text: string
  href: string
  cta: string
}

/** The next thing that moves this exam's readiness forward. */
export function examNextStep(plan: ExamRowPlan, readiness: ExamRowReadiness | null): ExamRowStep {
  if (readiness?.ready) {
    return { text: `Ready for your ${readiness.fullLengthLabel}`, href: readiness.fullLengthHref, cta: 'Take it' }
  }
  const c = readiness?.currentCycle ?? null
  if (readiness && !c) {
    return readiness.cyclesComplete === 0
      ? { text: `Take the ${readiness.label} diagnostic to start your plan`, href: plan.diagnosticRoute, cta: 'Start' }
      : { text: `Cycle ${readiness.cyclesComplete} of ${readiness.cyclesRequired} done: take the next diagnostic`, href: plan.diagnosticRoute, cta: 'Retake' }
  }
  const cleared = c ? c.topicsCleared : plan.summary.completed
  const total = c ? c.topicsTotal : plan.summary.total
  const allCleared = total === 0 || cleared >= total
  const unitTestPending = c ? c.unitTestRequired && !c.unitTestPassed : !!plan.unitTest && !plan.unitTest.passed
  if (allCleared && unitTestPending) {
    return {
      text: 'Every plan topic cleared: unit test next',
      href: plan.unitTest?.available ? plan.unitTest.path : plan.diagnosticRoute,
      cta: 'Unit test',
    }
  }
  if (allCleared) {
    return { text: 'Plan cleared: retake the diagnostic to see your growth', href: plan.diagnosticRoute, cta: 'Retake' }
  }
  return { text: `${cleared} of ${total} plan topics cleared`, href: plan.diagnosticRoute, cta: 'View plan' }
}

/**
 * The predicted score to show, or null. An AP plan carries the latest
 * diagnostic's estimate (and band); SAT/ACT/MCAT use the latest full-length
 * or outside score from the goal endpoint.
 */
export function examPredictedScore(plan: ExamRowPlan, goalScore: number | null): string | null {
  if (plan.scoreRange && plan.scoreRange.low !== plan.scoreRange.high) {
    return `${plan.scoreRange.low}–${plan.scoreRange.high}`
  }
  if (typeof plan.estimatedScore === 'number' && Number.isFinite(plan.estimatedScore)) return String(plan.estimatedScore)
  if (typeof goalScore === 'number' && Number.isFinite(goalScore)) return String(goalScore)
  return null
}

/** "12 days to the exam", or null when unknown or past. */
export function examDaysLabel(days: number | null | undefined): string | null {
  if (typeof days !== 'number' || !Number.isFinite(days) || days <= 0) return null
  return `${days} day${days === 1 ? '' : 's'} to the exam`
}
