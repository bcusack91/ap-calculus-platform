import { unitsForCourse } from '@/lib/unit-tests/course-units'

export interface UnitTestRecord {
  id: string
  courseSlug: string
  unitId: string
  variant: number
  layout: number
  stems: string[]
  completedAt: Date
}

/**
 * For the teacher's report: which version a unit test was, and how many of its
 * questions the student had already been given. Attempts saved before stems
 * were kept can only be matched as "the same version again". Plan tests share
 * the table but have no versions: each one is a fresh draw.
 */
export function unitTestVersion(
  t: { id: string; courseSlug: string; unitId: string; variant: number },
  history: readonly UnitTestRecord[],
): { version: number | null; repeats: number | 'all' } {
  if (!unitsForCourse(t.courseSlug).some((u) => u.id === t.unitId)) return { version: null, repeats: 0 }
  const self = history.find((h) => h.id === t.id)
  if (!self) return { version: t.variant, repeats: 0 }
  const before = history.filter((h) => h.courseSlug === self.courseSlug && h.completedAt < self.completedAt)
  const sameVersion = before.some((h) => h.unitId === self.unitId && h.variant === self.variant && h.layout === self.layout && !(h.stems.length && self.stems.length))
  if (sameVersion) return { version: t.variant, repeats: 'all' }
  const given = new Set(before.flatMap((h) => h.stems))
  const repeats = self.stems.filter((s) => given.has(s)).length
  return { version: t.variant, repeats: repeats > 0 && repeats === self.stems.length ? 'all' : repeats }
}
