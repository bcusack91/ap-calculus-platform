import { coursesIn } from '@/lib/course-includes'
import { coursesWithUnitTests } from '@/lib/unit-tests/course-units'
import type { TopicRecap } from '@/lib/unit-tests/review'

/**
 * The short recaps behind "Fix what you missed", one JSON file per course,
 * keyed by review topic (engine.reviewTopic). A course that contains another
 * (AP Calculus BC) also uses that course's file.
 */
export async function loadRecaps(courseSlug: string): Promise<Record<string, TopicRecap>> {
  const known = new Set(coursesWithUnitTests())
  const files = [...coursesIn(courseSlug)].filter((c) => known.has(c))
  const loaded = await Promise.all(
    files.map((c) => import(`@/data/unit-tests/recaps/${c}.json`).then((m) => m.default as Record<string, TopicRecap>).catch(() => ({}))),
  )
  return Object.assign({}, ...loaded)
}
