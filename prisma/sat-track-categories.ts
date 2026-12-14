/**
 * The SAT 700-800 and Core Skills tracks are filed by exam domain, the same eight domains as the
 * regular topics (owner, 2026-12-14): "700–800 Track: Algebra", "Core Skills Track: Craft and
 * Structure", and so on. Before that, each track was one 26-topic category.
 *
 * A track topic is `<base>-advanced` or `<base>-core-skills`; its domain is the domain of its
 * base topic. Used by prisma/add-sat-advanced-track.ts, prisma/add-sat-core-skills-track.ts and
 * prisma/split-sat-track-categories.ts so re-seeding never puts the old single categories back.
 */

export type SatDomainKey =
  | 'algebra'
  | 'problem-solving-data'
  | 'advanced-math'
  | 'geometry-trigonometry'
  | 'information-ideas'
  | 'craft-structure'
  | 'expression-ideas'
  | 'english-conventions'

/** The eight domains in the order the regular SAT categories list them (Math, then R&W). */
export const SAT_DOMAINS: readonly { key: SatDomainKey; name: string; regularCategorySlug: string; covers: string }[] = [
  { key: 'algebra', name: 'Algebra', regularCategorySlug: 'sat-heart-of-algebra', covers: 'linear equations, inequalities, systems, and functions' },
  { key: 'problem-solving-data', name: 'Problem-Solving and Data Analysis', regularCategorySlug: 'sat-problem-solving-data', covers: 'ratios, percents, statistics, probability, and data' },
  { key: 'advanced-math', name: 'Advanced Math', regularCategorySlug: 'sat-passport-advanced-math', covers: 'quadratics, polynomials, exponents, radicals, and nonlinear functions' },
  { key: 'geometry-trigonometry', name: 'Geometry and Trigonometry', regularCategorySlug: 'sat-additional-topics', covers: 'geometry, trigonometry, and circles' },
  { key: 'information-ideas', name: 'Information and Ideas', regularCategorySlug: 'sat-reading-info-ideas', covers: 'central ideas, evidence, and reading comprehension' },
  { key: 'craft-structure', name: 'Craft and Structure', regularCategorySlug: 'sat-craft-structure', covers: 'words in context' },
  { key: 'expression-ideas', name: 'Expression of Ideas', regularCategorySlug: 'sat-expression-ideas', covers: 'transitions and rhetorical synthesis' },
  { key: 'english-conventions', name: 'Standard English Conventions', regularCategorySlug: 'sat-english-conventions', covers: 'punctuation and sentence structure' },
]

/** Domain of each base slug that has a track twin (26 bases, the same for both tracks). */
export const SAT_TRACK_BASE_DOMAIN: Readonly<Record<string, SatDomainKey>> = {
  'sat-linear-equations-inequalities': 'algebra',
  'sat-systems-linear-equations': 'algebra',
  'sat-linear-inequalities-graphs': 'algebra',
  'sat-functions': 'algebra',
  'sat-ratios-proportions-percents': 'problem-solving-data',
  'sat-statistics-data-interpretation': 'problem-solving-data',
  'sat-data-statistics': 'problem-solving-data',
  'sat-scatterplots-line-fit': 'problem-solving-data',
  'sat-probability-two-way-tables': 'problem-solving-data',
  'sat-nonlinear-equations-functions': 'advanced-math',
  'sat-quadratic-equations': 'advanced-math',
  'sat-exponential-functions': 'advanced-math',
  'sat-polynomials-factoring': 'advanced-math',
  'sat-polynomial-rational-expressions': 'advanced-math',
  'sat-exponents-radicals': 'advanced-math',
  'sat-geometry-basics': 'geometry-trigonometry',
  'sat-geometry-trigonometry': 'geometry-trigonometry',
  'sat-circles': 'geometry-trigonometry',
  'sat-central-ideas-details': 'information-ideas',
  'sat-command-evidence': 'information-ideas',
  'sat-reading-comprehension': 'information-ideas',
  'sat-vocabulary-context': 'craft-structure',
  'sat-transitions-organization': 'expression-ideas',
  'sat-effective-language-use': 'expression-ideas',
  'sat-punctuation': 'english-conventions',
  'sat-sentence-structure': 'english-conventions',
}

export type SatTrack = 'advanced' | 'core-skills'

export const SAT_TRACKS: Readonly<Record<SatTrack, {
  suffix: string
  /** The single category the track used before the split; emptied and removed by the split script. */
  legacyCategorySlug: string
  label: string
  slugPrefix: string
  icon: string
  /** First category order; the eight domains take this and the next seven. */
  firstOrder: number
  describe: (covers: string) => string
}>> = {
  advanced: {
    suffix: '-advanced',
    legacyCategorySlug: 'sat-700-800-track',
    label: '700–800 Track',
    slugPrefix: 'sat-700-800',
    icon: '🏔️',
    firstOrder: 10,
    describe: (covers) => `Hard-question patterns, traps, and speed techniques for ${covers}.`,
  },
  'core-skills': {
    suffix: '-core-skills',
    legacyCategorySlug: 'sat-core-skills-track',
    label: 'Core Skills Track',
    slugPrefix: 'sat-core-skills',
    icon: '🧱',
    firstOrder: 18,
    describe: (covers) => `Short, step-by-step lessons on the fundamentals of ${covers}.`,
  },
}

export interface SatTrackCategory {
  slug: string
  name: string
  description: string
  icon: string
  order: number
}

/** The eight categories of one track, in domain order. */
export function satTrackCategories(track: SatTrack): (SatTrackCategory & { domain: SatDomainKey })[] {
  const t = SAT_TRACKS[track]
  return SAT_DOMAINS.map((d, i) => ({
    domain: d.key,
    slug: `${t.slugPrefix}-${d.key}`,
    name: `${t.label}: ${d.name}`,
    description: t.describe(d.covers),
    icon: t.icon,
    order: t.firstOrder + i,
  }))
}

/** The category a track topic belongs in, or null when its slug isn't a known track topic. */
export function satTrackCategoryFor(topicSlug: string): (SatTrackCategory & { domain: SatDomainKey; track: SatTrack }) | null {
  for (const track of Object.keys(SAT_TRACKS) as SatTrack[]) {
    const { suffix } = SAT_TRACKS[track]
    if (!topicSlug.endsWith(suffix)) continue
    const domain = SAT_TRACK_BASE_DOMAIN[topicSlug.slice(0, -suffix.length)]
    if (!domain) return null
    const cat = satTrackCategories(track).find((c) => c.domain === domain)!
    return { ...cat, track }
  }
  return null
}
