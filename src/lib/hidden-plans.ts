/**
 * Courses a student removed from their dashboard (owner, 2026-12-17). Every
 * diagnostic ever taken made a row in "Your exams" that could never go away.
 *
 * Hiding is only about the list: scores, progress, cards and the course's own
 * page are untouched, and a teacher sees no difference. Taking the course's
 * diagnostic again brings the row back by itself.
 */
export interface HiddenPlanRow { courseKey: string; hiddenAt: Date }

/** Is this plan hidden? Not when its latest diagnostic was taken after the student hid it. */
export function isPlanHidden(plan: { courseKey: string; takenAt: string }, rows: readonly HiddenPlanRow[]): boolean {
  const row = rows.find((r) => r.courseKey === plan.courseKey)
  return !!row && new Date(plan.takenAt).getTime() <= row.hiddenAt.getTime()
}

/** The plans a student still wants on their dashboard. */
export const visiblePlans = <P extends { hidden?: boolean }>(plans: readonly P[]): P[] => plans.filter((p) => !p.hidden)
