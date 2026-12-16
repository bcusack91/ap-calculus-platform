/**
 * What an assigned topic asks a student to clear, and whose passes count.
 *
 * Topics get retired: the ACT, SAT and MCAT courses were cut into one-hour
 * lessons and some AP rows were merged. A retired topic's page redirects, so
 * its own exit quiz can't be taken again. An assignment on one is therefore
 * judged by the lessons that replaced it, by the same rule as the student's
 * own study plan:
 *   - ACT and SAT: every one-hour topic that replaced it
 *     (expandActRecommendations, buildSatPlan)
 *   - MCAT: the first lesson it was split into (mcatSuccessorSlug in mcat-plan)
 *   - any other retired row: the topic its page redirects to
 *
 * Pure: no database access.
 */
import { ACT_REBUILD_LIVE } from '@/lib/act-rebuild-topics'
import { actPlanCreditSlugs } from '@/lib/act-plan-rebuild'
import { actSuccessors } from '@/lib/act-topic-split'
import { LEGACY_TOPIC_REDIRECTS, isLegacyTopicSlug } from '@/lib/legacy-topic-redirects'
import { isSplitMcatTopic, mcatCreditSlugs, mcatSuccessorSlug } from '@/lib/mcat-topic-split'
import { isSplitSatTopic, satCreditSlugs, satSuccessors } from '@/lib/sat-topic-split'

/** The live topics that stand in for a retired one; [] for a topic that isn't retired. */
export function retiredTopicSuccessors(slug: string): string[] {
  if (ACT_REBUILD_LIVE && actSuccessors(slug).length > 0) return [...actSuccessors(slug)]
  if (isSplitSatTopic(slug)) return [...satSuccessors(slug)]
  if (isSplitMcatTopic(slug)) return [mcatSuccessorSlug(slug)]
  return isLegacyTopicSlug(slug) ? [LEGACY_TOPIC_REDIRECTS[slug]] : []
}

/** A topic list with every retired topic replaced by its live ones, in order, no repeats. */
export function liveTopicSlugs(slugs: readonly string[]): string[] {
  return [...new Set(slugs.flatMap((s) => {
    const live = retiredTopicSuccessors(s)
    return live.length > 0 ? live : [s]
  }))]
}

/** One thing to clear: a live topic, and the slugs whose passes and test-outs clear it. */
export interface TopicUnit {
  slug: string
  /** Exit-quiz passes on any of these count. */
  exit: string[]
  /** Entrance-quiz test-outs of any of these count. */
  entrance: string[]
}

/** What the given assigned topics ask for, in order. Shared lessons are listed once. */
export function topicUnits(slugs: readonly string[]): TopicUnit[] {
  const units = new Map<string, TopicUnit>()
  for (const assigned of slugs) {
    for (const slug of liveTopicSlugs([assigned])) {
      const act = ACT_REBUILD_LIVE ? actPlanCreditSlugs(slug) : []
      const prev = units.get(slug)
      units.set(slug, {
        slug,
        exit: [...new Set([...(prev?.exit ?? []), slug, assigned, ...act, ...satCreditSlugs(slug), ...mcatCreditSlugs(slug)])],
        // The SAT and MCAT plans read test-outs on the topic itself only.
        entrance: [...new Set([...(prev?.entrance ?? []), slug, assigned, ...act])],
      })
    }
  }
  return [...units.values()]
}
