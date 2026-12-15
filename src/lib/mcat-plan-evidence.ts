/**
 * MCAT plan rules v2 (Dec 2026, owner request). Pure: no database access.
 *
 * 1. CARS cooldown. A CARS lesson recommended by one diagnostic is not
 *    recommended again for the next two. Recommended after test 1 means
 *    eligible again at test 4. Without this, CARS took two of the five slots
 *    on diagnostic after diagnostic and crowded out science topics the
 *    student kept missing.
 *
 * 2. Backfill from the student's own answers. A recommended topic the student
 *    had already cleared is swapped for new work (selectPlanTopics). v1 filled
 *    that slot with the next subtopic in the same domain, whatever the
 *    student's answers said. Example: a student who went 2/2 on Spectroscopy
 *    was given Spectroscopy, while Immunology (0/3) and Transcription (0/2)
 *    were never recommended. v2 fills from topics the student has missed more
 *    often than answered correctly across their diagnostics, and never uses a
 *    topic they answered correctly every time (2+ questions) as a substitute.
 *
 * 3. A cleared topic the student did poorly on again becomes an optional
 *    review item, never required work (see pickReviewTopic).
 *
 * v2 applies only to diagnostics saved with `planRules: 2` (the submit route
 * stamps it). Plans from earlier diagnostics are left exactly as they were.
 */
import { diagnosticQuestionTopic, reviewOf } from '@/lib/mcat-studied-split'

export const MCAT_PLAN_RULES_VERSION = 2

/** Diagnostics that must pass after a CARS recommendation before it can come back. */
export const CARS_COOLDOWN_DIAGNOSTICS = 2

export function isCarsTopicSlug(slug: string): boolean {
  return slug.startsWith('mcat-cars-')
}

/** Recommended slugs stored on a diagnostic's results JSON. */
export function storedRecommendationSlugs(results: unknown): string[] {
  const raw = results && typeof results === 'object' ? (results as { recommendedTopics?: unknown }).recommendedTopics : null
  if (!Array.isArray(raw)) return []
  return raw.flatMap((t) => {
    const slug = typeof t === 'string' ? t : t && typeof t === 'object' ? (t as { slug?: unknown }).slug : null
    return typeof slug === 'string' && slug ? [slug] : []
  })
}

/**
 * CARS lessons the next diagnostic must not recommend: every CARS slug
 * recommended by the student's last two diagnostics, as a plan topic or as
 * the optional review topic. `previous` is newest first (extra entries are
 * ignored).
 */
export function carsCooldownSlugs(previous: unknown[]): string[] {
  const slugs = previous
    .slice(0, CARS_COOLDOWN_DIAGNOSTICS)
    .flatMap((r) => [...storedRecommendationSlugs(r), storedReviewTopic(r)?.slug ?? ''])
    .filter(isCarsTopicSlug)
  return [...new Set(slugs)]
}

/**
 * 3. Optional review topic (owner ruling 2026-12-15). A topic the student had
 *    already cleared but did poorly on in this diagnostic is NOT required work
 *    again. It is offered as an optional sixth item, labelled Review, that
 *    never blocks the unit test or the next diagnostic.
 */
export type ReviewTopic = { slug: string; name: string; correct: number; total: number }

/**
 * The cleared topic the student did worst on in this diagnostic: more misses
 * than right answers, most misses first, then lowest accuracy, then first
 * seen. `items` gives each question's lesson (null = not tied to one).
 */
export function pickReviewTopic(
  items: { slug: string | null; correct: boolean }[],
  cleared: Set<string>,
  blocked: (slug: string) => boolean = () => false,
): { slug: string; correct: number; total: number } | null {
  const tally = new Map<string, { correct: number; total: number }>()
  for (const it of items) {
    if (!it.slug || !cleared.has(it.slug) || blocked(it.slug)) continue
    const t = tally.get(it.slug) ?? { correct: 0, total: 0 }
    t.total++
    if (it.correct) t.correct++
    tally.set(it.slug, t)
  }
  let best: { slug: string; correct: number; total: number } | null = null
  for (const [slug, t] of tally) {
    const missed = t.total - t.correct
    if (missed <= t.correct) continue
    if (
      !best ||
      missed > best.total - best.correct ||
      (missed === best.total - best.correct && t.correct / t.total < best.correct / best.total)
    ) best = { slug, ...t }
  }
  return best
}

/** The review topic stored on a v2 diagnostic, if any. */
export function storedReviewTopic(results: unknown): ReviewTopic | null {
  const raw = results && typeof results === 'object' ? (results as { reviewTopic?: unknown }).reviewTopic : null
  if (!raw || typeof raw !== 'object') return null
  const r = raw as Partial<ReviewTopic>
  if (typeof r.slug !== 'string' || !r.slug) return null
  return {
    slug: r.slug,
    name: typeof r.name === 'string' && r.name ? r.name : r.slug,
    correct: typeof r.correct === 'number' ? r.correct : 0,
    total: typeof r.total === 'number' ? r.total : 0,
  }
}

/** True when the diagnostic was saved under plan rules v2 or later. */
export function usesPlanRulesV2(results: unknown): boolean {
  const v = results && typeof results === 'object' ? (results as { planRules?: unknown }).planRules : null
  return typeof v === 'number' && v >= MCAT_PLAN_RULES_VERSION
}

/** CARS slugs stored on a v2 diagnostic as off-limits for its plan. */
export function storedCooldownSlugs(results: unknown): string[] {
  const raw = results && typeof results === 'object' ? (results as { carsCooldown?: unknown }).carsCooldown : null
  return Array.isArray(raw) ? raw.filter((s): s is string => typeof s === 'string') : []
}

export type TopicRecord = { correct: number; missed: number; missedInLatest: number; lastMissedAt: number }

/**
 * Per-topic right/wrong counts over a student's MCAT diagnostics (any order).
 * Only science questions with an exact topic tag count; CARS, figure-reading
 * and untagged items are skipped (see diagnosticQuestionTopic).
 */
export function topicRecords(diagnostics: { createdAt: Date; results: unknown }[]): Map<string, TopicRecord> {
  const latest = Math.max(...diagnostics.map((d) => d.createdAt.getTime()))
  const out = new Map<string, TopicRecord>()
  for (const d of diagnostics) {
    const review = reviewOf(d.results)
    if (!review) continue
    const at = d.createdAt.getTime()
    review.questions.forEach((q, i) => {
      const slug = diagnosticQuestionTopic(q)
      if (!slug) return
      const r = out.get(slug) ?? { correct: 0, missed: 0, missedInLatest: 0, lastMissedAt: 0 }
      const a = review.answers[i]
      if (typeof a === 'number' && a === q.correctAnswer) r.correct++
      else {
        r.missed++
        if (at === latest) r.missedInLatest++
        r.lastMissedAt = Math.max(r.lastMissedAt, at)
      }
      out.set(slug, r)
    })
  }
  return out
}

/**
 * Topics the student has missed more often than answered correctly, most
 * clearly weak first: largest (missed - correct), then missed on the latest
 * diagnostic, then the most recent miss.
 */
export function weakTopicSlugs(records: Map<string, TopicRecord>): string[] {
  return [...records.entries()]
    .filter(([, r]) => r.missed > r.correct)
    .sort(([, a], [, b]) =>
      (b.missed - b.correct) - (a.missed - a.correct) ||
      b.missedInLatest - a.missedInLatest ||
      b.lastMissedAt - a.lastMissedAt)
    .map(([slug]) => slug)
}

/** Answered correctly every time, on at least two questions: not worth a lesson slot. */
export function isShownCompetent(record: TopicRecord | undefined): boolean {
  return !!record && record.missed === 0 && record.correct >= 2
}
