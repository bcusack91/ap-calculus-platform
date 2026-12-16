/**
 * ACT study plans for the rebuilt course (src/lib/act-topic-split.ts), once
 * ACT_REBUILD_LIVE is on:
 *
 *   - Recommendations are still CHOSEN by the diagnostic's old topics (the
 *     diagnostic is unchanged) and LISTED as the one-hour topics that replaced
 *     them, the same way the SAT split works (sat-plan.ts).
 *   - Each listed topic is placed on the student's track for that section,
 *     like SAT Core Skills / 700-800: below 18 the Foundations twin, 28 and up
 *     the 30+ twin, otherwise the regular lesson. A teacher's override (the
 *     ApTrackOverride row for course 'act-prep') wins for every section.
 *   - A topic is cleared by a pass on itself, on any old topic it replaced,
 *     on its 30+ twin, or (for a twin) on its regular lesson. Foundations
 *     passes never count for a harder version.
 *
 * Pure: no database access.
 */
import { ACT_REBUILD_LIVE, ACT_REBUILD_TOPICS, ACT_TWIN_SLUGS } from '@/lib/act-rebuild-topics'
import { actCreditSlugs, actSuccessors, actTrackOf, actTwinSlug, type ActTrack } from '@/lib/act-topic-split'
import { actTopicSection } from '@/lib/act-topic-sections'

export type ActLane = ActTrack
export const ACT_LANE_LABEL: Record<ActLane, string> = {
  foundations: 'Foundations',
  regular: 'Regular',
  'thirty-plus': '30+',
}
/** Section score below this: Foundations. */
export const ACT_FOUNDATIONS_BELOW = 18
/** Section score at or above this: 30+. */
export const ACT_THIRTY_PLUS_FROM = 28

type Section = 'english' | 'math' | 'reading' | 'science'
const TITLE = new Map(ACT_REBUILD_TOPICS.map((t) => [t.slug, t.title]))

export function parseActLane(v: unknown): ActLane | null {
  return v === 'foundations' || v === 'regular' || v === 'thirty-plus' ? v : null
}

/** The lane for one section from its diagnostic score (1-36), or regular when unknown. */
export function actLaneForScore(score: unknown): ActLane {
  if (typeof score !== 'number' || !Number.isFinite(score)) return 'regular'
  if (score < ACT_FOUNDATIONS_BELOW) return 'foundations'
  if (score >= ACT_THIRTY_PLUS_FROM) return 'thirty-plus'
  return 'regular'
}

/** Each section's lane: the teacher override for all, else the diagnostic's section scores. */
export function actLanes(results: unknown, override: ActLane | null): Record<Section, ActLane> {
  const r = (results ?? {}) as Partial<Record<'englishScore' | 'mathScore' | 'readingScore' | 'scienceScore', unknown>>
  const lane = (s: unknown) => override ?? actLaneForScore(s)
  return { english: lane(r.englishScore), math: lane(r.mathScore), reading: lane(r.readingScore), science: lane(r.scienceScore) }
}

export type PlanTopic = { slug: string; name: string; priority: 'high' | 'medium'; domainId?: string }

/**
 * The diagnostic's recommended (old) topics, listed as the rebuilt topics on
 * the student's lanes. Order follows the recommendations; a topic reached
 * from two recommendations keeps its first place and the higher priority.
 */
export function expandActRecommendations(recommended: PlanTopic[], lanes: Record<Section, ActLane>): PlanTopic[] {
  const out = new Map<string, PlanTopic>()
  for (const rec of recommended) {
    const successors = actSuccessors(rec.slug)
    const list = successors.length > 0 ? successors : [rec.slug]
    for (const base of list) {
      const section = actTopicSection(base)
      const lane = section && section !== 'mixed' ? lanes[section] : 'regular'
      const twin = actTwinSlug(base, lane)
      const slug = ACT_TWIN_SLUGS.has(twin) ? twin : base
      const name = TITLE.get(base) ?? rec.name
      const label = slug === base ? name : `${name} (${lane === 'foundations' ? 'Foundations' : '30+'})`
      const prev = out.get(slug)
      if (!prev) out.set(slug, { slug, name: label, priority: rec.priority, domainId: rec.domainId })
      else if (rec.priority === 'high') prev.priority = 'high'
    }
  }
  return [...out.values()]
}

/**
 * Every slug whose exit-quiz pass or entrance test-out clears this plan topic:
 * the topic, its regular version, the old topics that one replaced, and the
 * 30+ version (the hardest items), so moving a student to an easier track never
 * asks for work they already passed. Foundations counts only for itself.
 */
export function actPlanCreditSlugs(slug: string): string[] {
  const base = actTrackOf(slug)?.base ?? slug
  const harder = actTwinSlug(base, 'thirty-plus')
  return [...new Set([slug, base, ...actCreditSlugs(base), ...(ACT_TWIN_SLUGS.has(harder) ? [harder] : [])])]
}

const isTopicObject = (t: unknown): t is Record<string, unknown> => !!t && typeof t === 'object'

/** A diagnostic's stored recommendations: one row per topic at its best priority, high first. */
export function storedActRecommendations(results: unknown): PlanTopic[] {
  const raw = isTopicObject(results) ? results.recommendedTopics : null
  const out = new Map<string, PlanTopic>()
  for (const t of Array.isArray(raw) ? raw.filter(isTopicObject) : []) {
    if (typeof t.slug !== 'string' || !t.slug) continue
    const priority = t.priority === 'high' ? 'high' : 'medium'
    const prev = out.get(t.slug)
    if (prev && (prev.priority === 'high' || priority === 'medium')) continue
    out.set(t.slug, {
      slug: t.slug,
      name: typeof t.name === 'string' ? t.name : t.slug,
      priority,
      domainId: typeof t.domainId === 'string' ? t.domainId : undefined,
    })
  }
  return [...out.values()].sort((a, b) => Number(b.priority === 'high') - Number(a.priority === 'high'))
}

/**
 * The topics a diagnostic's study plan lists: what buildActPlanStatus shows,
 * without the done marks. The results screen uses it until the plan loads.
 */
export function actPlanTopicsFor(results: unknown, override: ActLane | null = null): PlanTopic[] {
  const stored = storedActRecommendations(results)
  return ACT_REBUILD_LIVE ? expandActRecommendations(stored, actLanes(results, override)) : stored
}
