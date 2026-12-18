import { AP_CALCULUS_AB_UNIT_TESTS_CONFIG } from '@/data/unit-tests/ap-calculus-ab'

/**
 * Unit id → unit name for the courses whose cram plans link unit tests
 * (server only: the unit-test configs are large). Add a course here when its
 * plan gets tasks in src/data/cram-plan-tasks.ts.
 */
const CONFIGS: Record<string, { units: { id: string; name: string }[] }> = {
  'ap-calculus-ab': AP_CALCULUS_AB_UNIT_TESTS_CONFIG,
}

export function unitTestUnitNames(courseSlug: string): Record<string, string> {
  return Object.fromEntries((CONFIGS[courseSlug]?.units ?? []).map((u) => [u.id, u.name]))
}
