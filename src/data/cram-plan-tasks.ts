/**
 * The work a cram plan asks a student to do ON the site, day by day.
 *
 * A cram plan used to be an article: it said "do 20 mixed questions on
 * derivatives" and left the student to find them. A day listed here gets a
 * "Do these on Study Mondo" block (CramDayTasks): linked unit tests that tick
 * themselves once the student passes, plus lessons to open if a topic is shaky.
 *
 * PILOT (Dec 2026): AP Calculus AB, 3-day plan only. The plan file places each
 * block with `<CramTasks day="1" />`. Before adding a course, match its days to
 * its units by hand; history plans mix periods and essay skills.
 *
 * Completion reuses the unit-test record every other page uses
 * (UnitTestAttempt via /api/unit-tests/history), so a test passed anywhere on
 * the site ticks the box here. Nothing new is stored.
 */

/** The site's one pass mark. */
export const CRAM_PASS_PERCENT = 80

export interface CramDayTaskSpec {
  /** Unit ids from the course's unit-test config, in the order to take them. */
  unitTests: string[]
  /** Topic slugs to review first if the unit test goes badly. */
  lessons: { slug: string; label: string }[]
}

export const CRAM_PLAN_TASKS: Record<string, Record<string, Record<string, CramDayTaskSpec>>> = {
  'ap-calculus-ab': {
    '3-day': {
      '1': {
        unitTests: ['limits', 'differentiation', 'differentiation-composite'],
        lessons: [
          { slug: 'limits-continuity-calcab', label: 'Limits and continuity' },
          { slug: 'basic-differentiation-rules-calcab', label: 'Differentiation rules' },
          { slug: 'chain-rule-calcab', label: 'Chain rule' },
        ],
      },
      '2': {
        unitTests: ['applications-derivatives', 'analytical-applications'],
        lessons: [
          { slug: 'optimization-calcab', label: 'Optimization' },
          { slug: 'theorem-applications-calcab', label: 'Mean Value Theorem' },
          { slug: 'u-substitution-calcab', label: 'u-substitution' },
        ],
      },
      '3': {
        unitTests: ['integration', 'applications-integration'],
        lessons: [
          { slug: 'definite-integrals-calcab', label: 'Definite integrals' },
          { slug: 'accumulation-functions-calcab', label: 'Accumulation functions' },
          { slug: 'area-between-curves-calcab', label: 'Area between curves' },
          { slug: 'particle-motion-calcab', label: 'Particle motion' },
        ],
      },
    },
  },
}

export function cramDayTasks(course: string, plan: string, day: string): CramDayTaskSpec | null {
  return CRAM_PLAN_TASKS[course]?.[plan]?.[day] ?? null
}
