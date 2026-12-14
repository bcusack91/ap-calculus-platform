/**
 * The ACT course rebuilt as one-hour topics (Dec 2026; lesson-yield-pipeline/act-rebuild).
 * The old topics (18 broad legacy topics and the 20 `act-*-act` lessons under
 * them) are RETIRED AS PAGES ONLY, like the SAT base slugs
 * (src/lib/sat-topic-split.ts): their rows, cards and students' progress stay,
 * their pages redirect to their first successor once ACT_REBUILD_LIVE is on,
 * and a pass on an old topic counts for each of its successors.
 *
 * Kept as they are: the optional essay (act-essay-writing-strategy), and
 * the test-day material (act-timing-test-strategies, act-test-day-strategy-act).
 *
 * Pure data and helpers: safe to import anywhere.
 */
import { ACT_REBUILD_LIVE } from './act-rebuild-topics'

const t = (name: string) => `act-${name}-act`

/** Old slug → the rebuilt topics that now teach its content, in course order. */
export const ACT_SPLIT_TOPICS: Record<string, string[]> = {
  // ── Math ──
  'act-pre-algebra-elementary': ['numbers-fractions-percents', 'ratios-rates-proportions', 'exponents-roots'].map(t),
  'act-pre-algebra-basics-act': ['numbers-fractions-percents', 'ratios-rates-proportions', 'exponents-roots'].map(t),
  'act-algebra-functions': ['linear-equations-inequalities', 'systems-word-problems', 'functions'].map(t),
  'act-algebra-equations-act': ['linear-equations-inequalities', 'systems-word-problems'].map(t),
  'act-intermediate-algebra': ['quadratics-polynomials', 'functions', 'rational-radical-expressions', 'exponentials-logarithms', 'sequences-matrices-complex', 'lines-coordinate-plane'].map(t),
  'act-intermediate-algebra-act': ['quadratics-polynomials', 'functions', 'rational-radical-expressions', 'exponentials-logarithms', 'sequences-matrices-complex'].map(t),
  'act-coordinate-geometry-act': ['lines-coordinate-plane', 'circles-area-volume'].map(t),
  'act-plane-geometry-trig': ['angles-triangles-polygons', 'circles-area-volume', 'right-triangle-trig'].map(t),
  'act-plane-geometry-act': ['angles-triangles-polygons', 'circles-area-volume'].map(t),
  'act-geometry-trigonometry': ['right-triangle-trig', 'unit-circle-trig-graphs'].map(t),
  'act-trigonometry-act': ['right-triangle-trig', 'unit-circle-trig-graphs'].map(t),
  'act-statistics-probability': ['statistics-data', 'counting-probability'].map(t),
  'act-statistics-probability-act': ['statistics-data', 'counting-probability'].map(t),
  'act-math-strategy-act': ['math-pacing-strategy'].map(t),
  // ── English ──
  'act-usage-mechanics': ['english-sentence-structure', 'english-commas', 'english-punctuation-marks', 'english-agreement', 'english-verbs-modifiers'].map(t),
  'act-english-grammar-act': ['english-sentence-structure', 'english-agreement', 'english-verbs-modifiers', 'english-word-choice-concision'].map(t),
  'act-english-punctuation-act': ['english-commas', 'english-punctuation-marks'].map(t),
  'act-rhetorical-skills': ['english-word-choice-concision', 'english-transitions-organization', 'english-adding-deleting-purpose'].map(t),
  'act-english-rhetorical-act': ['english-word-choice-concision', 'english-transitions-organization', 'english-adding-deleting-purpose'].map(t),
  'act-english-strategy-act': ['english-pacing-strategy'].map(t),
  // ── Reading ──
  'act-main-ideas-details': ['reading-main-idea-summary', 'reading-details-relationships'].map(t),
  'act-reading-main-ideas-act': ['reading-main-idea-summary', 'reading-details-relationships', 'reading-inferences', 'reading-words-in-context', 'reading-purpose-tone-view'].map(t),
  'act-making-inferences': ['reading-inferences'].map(t),
  'act-comparative-relationships': ['reading-details-relationships', 'reading-paired-arguments'].map(t),
  'act-authors-craft': ['reading-words-in-context', 'reading-purpose-tone-view', 'reading-structure-function'].map(t),
  'act-reading-strategies': ['reading-passage-genres', 'reading-pacing-strategy'].map(t),
  'act-reading-passage-types-act': ['reading-passage-genres', 'reading-paired-arguments'].map(t),
  'act-reading-strategy-act': ['reading-structure-function', 'reading-pacing-strategy'].map(t),
  'act-reading-science-tips-act': ['reading-pacing-strategy', 'science-pacing-strategy'].map(t),
  // ── Science ──
  'act-data-representation': ['science-tables-graphs', 'science-trends-predictions', 'science-combining-figures', 'science-math-units'].map(t),
  'act-science-data-act': ['science-tables-graphs', 'science-trends-predictions', 'science-combining-figures', 'science-math-units', 'science-experimental-design'].map(t),
  'act-research-summaries': ['science-experimental-design', 'science-research-summaries', 'science-conflicting-viewpoints'].map(t),
  'act-science-experiments-act': ['science-experimental-design', 'science-research-summaries', 'science-evaluating-hypotheses'].map(t),
  'act-conflicting-viewpoints': ['science-conflicting-viewpoints'].map(t),
  'act-science-reasoning-act': ['science-evaluating-hypotheses', 'science-conflicting-viewpoints', 'science-background-knowledge', 'science-pacing-strategy'].map(t),
}

const BASES_OF: Record<string, string[]> = {}
for (const [base, succ] of Object.entries(ACT_SPLIT_TOPICS)) for (const s of succ) (BASES_OF[s] ??= []).push(base)

/** Is this an old ACT topic replaced by the rebuild? */
export function isSplitActTopic(slug: string): boolean {
  return slug in ACT_SPLIT_TOPICS
}

/** The rebuilt topics that replace an old one ([] for anything else). */
export function actSuccessors(slug: string): string[] {
  return ACT_SPLIT_TOPICS[slug] ?? []
}

/**
 * `slug` plus the old topics a pass on which counts for it. Applies only once
 * the rebuilt course is live; until then old and new topics stand apart.
 */
export function actCreditSlugs(slug: string): string[] {
  if (!ACT_REBUILD_LIVE || !BASES_OF[slug]) return [slug]
  return [slug, ...BASES_OF[slug]]
}

// ── Difficulty tracks (Foundations / regular / 30+), like SAT Core Skills / 700-800 ──

export type ActTrack = 'foundations' | 'regular' | 'thirty-plus'
const TWIN_RE = /^(act-.+)-(foundations|thirty-plus)-act$/

/** A twin slug's base topic and track, or null for a regular slug. */
export function actTrackOf(slug: string): { base: string; track: 'foundations' | 'thirty-plus' } | null {
  const m = slug.match(TWIN_RE)
  return m ? { base: `${m[1]}-act`, track: m[2] as 'foundations' | 'thirty-plus' } : null
}

/** The twin of a regular rebuilt topic on a track (the slug itself on 'regular'). */
export function actTwinSlug(baseSlug: string, track: ActTrack): string {
  return track === 'regular' ? baseSlug : baseSlug.replace(/-act$/, `-${track}-act`)
}

/** The exit-quiz difficulty a twin draws from its base pool. */
export function actTwinDifficulty(slug: string): 'easy' | 'hard' | null {
  const tr = actTrackOf(slug)
  return tr ? (tr.track === 'foundations' ? 'easy' : 'hard') : null
}
