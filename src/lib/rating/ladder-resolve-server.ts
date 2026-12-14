/**
 * Server-side ladder resolution: like ladders.ts `ladderForTopic`, but with
 * the question-bank scan (resolvePaceCourseKey) for bank topic slugs that
 * carry no course in their name. Prefer passing the match's stored
 * gameData.paceCourseKey, which skips the scan.
 */
import { resolvePaceCourseKey } from '@/lib/bot-pacing-server'
import { isPaceCourseKey } from '@/lib/bot-pacing'
import { isMultiSlug, parseMultiSlug } from '@/lib/competitive-utils'
import { ladderForCourseKey, pickCompositeLadder, type LadderDef } from '@/lib/ladders'

export async function resolveLadder(topicSlug: string | null | undefined, paceCourseKey?: string | null): Promise<LadderDef> {
  const slug = (topicSlug ?? '').trim()
  if (slug && isMultiSlug(slug)) {
    return pickCompositeLadder(await Promise.all(parseMultiSlug(slug).map((p) => resolveLadder(p))))
  }
  if (paceCourseKey && isPaceCourseKey(paceCourseKey) && paceCourseKey !== 'unknown') {
    return ladderForCourseKey(paceCourseKey, slug)
  }
  return ladderForCourseKey(await resolvePaceCourseKey(slug), slug)
}
