/**
 * Course ladders and tiers (plan E12).
 *
 * Every competitive topic belongs to exactly one LADDER (a course, or a small
 * course group). Ratings, matchmaking, leaderboards and weekly leagues are all
 * per ladder, so a Calc BC student cannot climb by beating 8th graders on a
 * ratios ladder. Each ladder has a level TIER with a rating CEILING:
 *
 *   1  Grades 4–8                         1300
 *   2  Pre-algebra, Algebra 1, Geometry   1500
 *   3  Algebra 2, PSAT, ASVAB             1700
 *   4  SAT, ACT, most APs                 2100
 *   5  Calc BC, Physics C, Organic Chem   2400
 *   6  MCAT                               2600
 *
 * Tune ceilings and weights HERE (TIER_CEILINGS / TIER_WEIGHTS); nothing else
 * carries a number. Pure and client-safe: topic → course resolution reuses
 * bot-pacing's static tables (the same resolver the match pacing uses). The
 * server can pass the stored gameData.paceCourseKey for an exact answer.
 */
import { courseKeyForTopic, isPaceCourseKey, type PaceCourseKey } from '@/lib/bot-pacing'
import { isMultiSlug, parseMultiSlug } from '@/lib/competitive-utils'

export type LadderTier = 1 | 2 | 3 | 4 | 5 | 6

export interface LadderDef {
  id: string
  label: string
  tier: LadderTier
}

/** Rating ceiling per tier: gains shrink above it (src/lib/rating/elo.ts). */
export const TIER_CEILINGS: Record<LadderTier, number> = {
  1: 1300,
  2: 1500,
  3: 1700,
  4: 2100,
  5: 2400,
  6: 2600,
}

/** Weight of a ladder's rating in the headline (tier-weighted mean). */
export const TIER_WEIGHTS: Record<LadderTier, number> = {
  1: 0.25,
  2: 0.5,
  3: 0.75,
  4: 1,
  5: 1.25,
  6: 1.5,
}

export const TIER_LABELS: Record<LadderTier, string> = {
  1: 'Grades 4–8',
  2: 'Pre-algebra, Algebra 1, Geometry',
  3: 'Algebra 2, PSAT, ASVAB',
  4: 'SAT, ACT, AP',
  5: 'Calc BC, Physics C, Organic Chemistry',
  6: 'MCAT',
}

const L = (id: string, label: string, tier: LadderTier): LadderDef => ({ id, label, tier })

/** Every ladder. Ids are stored in LadderRating.ladder: never rename one. */
export const LADDERS: Record<string, LadderDef> = Object.fromEntries(
  [
    L('grades-4-8', 'Grades 4–8 math', 1),
    L('pre-algebra', 'Pre-algebra', 2),
    L('algebra-1', 'Algebra 1', 2),
    L('geometry', 'Geometry', 2),
    L('algebra-2', 'Algebra 2', 3),
    L('psat', 'PSAT/NMSQT®', 3),
    L('asvab', 'ASVAB', 3),
    L('unit-circle', 'Unit circle', 3),
    L('general', 'Mixed topics', 3),
    L('sat', 'SAT®', 4),
    L('act', 'ACT®', 4),
    L('ap-calculus-ab', 'AP® Calculus AB', 4),
    L('ap-precalculus', 'AP® Precalculus', 4),
    L('ap-physics-1', 'AP® Physics 1', 4),
    L('ap-physics-2', 'AP® Physics 2', 4),
    L('ap-chemistry', 'AP® Chemistry', 4),
    L('ap-biology', 'AP® Biology', 4),
    L('ap-statistics', 'AP® Statistics', 4),
    L('ap-psychology', 'AP® Psychology', 4),
    L('ap-macroeconomics', 'AP® Macroeconomics', 4),
    L('ap-microeconomics', 'AP® Microeconomics', 4),
    L('ap-us-history', 'AP® US History', 4),
    L('ap-world-history', 'AP® World History', 4),
    L('ap-us-government', 'AP® US Government', 4),
    L('ap-human-geography', 'AP® Human Geography', 4),
    L('ap-african-american-studies', 'AP® African American Studies', 4),
    L('ap-english-language', 'AP® English Language', 4),
    L('ap-english-literature', 'AP® English Literature', 4),
    L('ap-environmental-science', 'AP® Environmental Science', 4),
    L('ap-computer-science-a', 'AP® Computer Science A', 4),
    L('ap-computer-science-principles', 'AP® Computer Science Principles', 4),
    L('ap-calculus-bc', 'AP® Calculus BC', 5),
    L('ap-physics-c', 'AP® Physics C', 5),
    L('organic-chemistry', 'Organic chemistry', 5),
    L('mcat', 'MCAT®', 6),
  ].map((d) => [d.id, d]),
)

/** Pacing course key → ladder id. */
const COURSE_KEY_LADDER: Record<PaceCourseKey, string> = {
  'ap-calculus-ab': 'ap-calculus-ab',
  'ap-calculus-bc': 'ap-calculus-bc',
  'ap-physics1': 'ap-physics-1',
  'ap-physics2': 'ap-physics-2',
  'ap-physics-c-mech': 'ap-physics-c',
  'ap-physics-c-em': 'ap-physics-c',
  'ap-chemistry': 'ap-chemistry',
  'ap-biology': 'ap-biology',
  'ap-statistics': 'ap-statistics',
  'ap-precalculus': 'ap-precalculus',
  'ap-macro': 'ap-macroeconomics',
  'ap-micro': 'ap-microeconomics',
  'ap-psychology': 'ap-psychology',
  'ap-us-history': 'ap-us-history',
  'ap-world-history': 'ap-world-history',
  'ap-us-gov': 'ap-us-government',
  'ap-human-geo': 'ap-human-geography',
  'ap-african-american-studies': 'ap-african-american-studies',
  'ap-english-lang': 'ap-english-language',
  'ap-english-lit': 'ap-english-literature',
  'ap-enviro': 'ap-environmental-science',
  'ap-csa': 'ap-computer-science-a',
  'ap-csp': 'ap-computer-science-principles',
  'sat-math': 'sat',
  'sat-rw': 'sat',
  sat: 'sat',
  'act-math': 'act',
  'act-science': 'act',
  'act-english': 'act',
  'act-reading': 'act',
  act: 'act',
  mcat: 'mcat',
  asvab: 'asvab',
  'algebra-2': 'algebra-2',
  geometry: 'geometry',
  'algebra-1': 'algebra-1',
  'pre-algebra': 'grades-4-8',
  'unit-circle': 'unit-circle',
  unknown: 'general',
}

/** Slug rules checked BEFORE the course key (cases the pacing key lumps together). */
const SLUG_LADDER_RULES: Array<[RegExp, string]> = [
  [/^psat(-|$)/, 'psat'],
  [/^ochem(-|$)|organic-chem|^orgo(-|$)/, 'organic-chemistry'],
  [/^pre-?algebra/, 'pre-algebra'],
]

export function getLadder(id: string | null | undefined): LadderDef {
  return (id && LADDERS[id]) || LADDERS.general
}

export function ceilingForTier(tier: LadderTier): number {
  return TIER_CEILINGS[tier]
}

/** Ladder for a pacing course key, with the raw slug for the special cases. */
export function ladderForCourseKey(key: PaceCourseKey | string | null | undefined, slug?: string | null): LadderDef {
  const s = (slug ?? '').trim().toLowerCase()
  if (s) for (const [re, id] of SLUG_LADDER_RULES) if (re.test(s)) return LADDERS[id]
  const k = isPaceCourseKey(key) ? key : 'unknown'
  return getLadder(COURSE_KEY_LADDER[k])
}

/**
 * Pick one ladder for a composite topic: the ladder most parts belong to;
 * ties go to the LOWER tier (a mix padded with easy topics is capped by the
 * easy ceiling, never lifted by one hard topic).
 */
export function pickCompositeLadder(parts: LadderDef[]): LadderDef {
  if (parts.length === 0) return LADDERS.general
  const counts = new Map<string, number>()
  for (const p of parts) counts.set(p.id, (counts.get(p.id) ?? 0) + 1)
  return [...counts.entries()]
    .map(([id, n]) => ({ def: LADDERS[id], n }))
    .sort((a, b) => b.n - a.n || a.def.tier - b.def.tier || a.def.id.localeCompare(b.def.id))[0].def
}

/**
 * Ladder for a match topic slug from the static tables only. Pass the match's
 * stored `paceCourseKey` (gameData) when available: it was resolved on the
 * server with the bank scan, so it is exact.
 */
export function ladderForTopic(topicSlug: string | null | undefined, paceCourseKey?: string | null): LadderDef {
  const slug = (topicSlug ?? '').trim()
  if (slug && isMultiSlug(slug)) {
    return pickCompositeLadder(parseMultiSlug(slug).map((p) => ladderForTopic(p)))
  }
  if (paceCourseKey && isPaceCourseKey(paceCourseKey) && paceCourseKey !== 'unknown') {
    return ladderForCourseKey(paceCourseKey, slug)
  }
  return ladderForCourseKey(courseKeyForTopic(slug), slug)
}

/** All ladders, hardest tier first then by label (for pickers). */
export function laddersForPicker(): LadderDef[] {
  return Object.values(LADDERS).sort((a, b) => b.tier - a.tier || a.label.localeCompare(b.label))
}
