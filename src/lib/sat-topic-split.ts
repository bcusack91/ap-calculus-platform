/**
 * SAT Advanced Math, cut into one topic per one-hour lesson (owner,
 * 2026-12-07: decks of about 40 slides, no topic repeating another).
 *
 * Six topics became thirteen. Five base slugs are RETIRED as topic pages
 * (they 308 to their first successor, src/lib/legacy-topic-redirects.ts) but
 * stay everything else they were: the question-bank and diagnostic taxonomy,
 * the exit-quiz pools the practice tests draw from, and the base of the
 * `-core-skills` and `-advanced` (700-800) track lessons, which are unchanged.
 * `sat-polynomial-rational-expressions` keeps its slug and its own pool; only
 * its lesson changed (it used to borrow the whole polynomials lesson).
 *
 * A successor's lesson is a pick of the old lesson's parts
 * (src/data/interactive-lessons/registry-sat-split.ts), its exit quiz a pick
 * of the old pools' items (src/data/exit-quizzes/sat-split.ts), and its cards
 * are the old topics' cards, moved (prisma/split-sat-advanced-math.ts).
 *
 * Pure data and helpers: imported by client components.
 */

export interface SatSplitTopic {
  slug: string
  title: string
  description: string
}

/** The Advanced Math topics, in course order. */
export const SAT_ADVANCED_MATH_TOPICS: readonly SatSplitTopic[] = [
  { slug: 'sat-polynomial-operations-factoring', title: 'Polynomials: Operations & Factoring', description: 'Add, subtract and multiply polynomials, then factor them: common factors, special patterns, trinomials, grouping and disguised quadratics.' },
  { slug: 'sat-polynomial-division-zeros-graphs', title: 'Polynomials: Division, Zeros & Graphs', description: 'Polynomial division and the remainder theorem, zeros and multiplicity, end behavior, and reading polynomial graphs.' },
  { slug: 'sat-polynomial-rational-expressions', title: 'Rational Expressions & Equations', description: 'Simplify, multiply, divide, add and subtract rational expressions; holes and asymptotes; rational equations and the word problems built on them.' },
  { slug: 'sat-quadratics-solving', title: 'Quadratics: Factoring, the Formula & the Discriminant', description: 'Solve quadratic equations by factoring, with square roots and with the quadratic formula, and use the discriminant to count solutions.' },
  { slug: 'sat-quadratics-graphs', title: 'Quadratics: Vertex Form, Graphs & Systems', description: 'Vertex form and completing the square, the features of a parabola, quadratic inequalities, and where lines and parabolas meet.' },
  { slug: 'sat-quadratics-word-problems', title: 'Quadratics: Word Problems & Roots', description: 'Projectiles, area and geometry set-ups, revenue and other maximum or minimum problems, then the sum and product of the roots and the hard patterns built on them.' },
  { slug: 'sat-exponent-rules-scientific-notation', title: 'Exponents: Rules & Scientific Notation', description: 'The laws of exponents, negative and zero exponents, and calculating in scientific notation.' },
  { slug: 'sat-radicals-rational-exponents', title: 'Radicals & Rational Exponents', description: 'Convert between radicals and fractional exponents, simplify and rationalize, and add, subtract and multiply radical expressions.' },
  { slug: 'sat-exponential-radical-equations', title: 'Exponential & Radical Equations', description: 'Solve exponential equations by matching bases, solve radical equations and reject extraneous solutions, and avoid the classic exponent traps.' },
  { slug: 'sat-exponential-growth-decay', title: 'Exponential Functions: Growth, Decay & Interest', description: 'Build and read growth and decay models, compound interest, half-life and doubling time, and rewrite a model for a different time unit.' },
  { slug: 'sat-exponential-graphs-models', title: 'Exponential Functions: Graphs & Comparing Models', description: 'Graphs of exponential functions, linear versus exponential change, and finding or interpreting an exponential equation.' },
  { slug: 'sat-functions-notation-composition', title: 'Functions: Notation & Composition', description: 'Function notation, domain and range, composition and combining functions, and the hard function patterns.' },
  { slug: 'sat-function-transformations-graphs', title: 'Functions: Transformations, Piecewise & Graph Features', description: 'Shifts, stretches and reflections, piecewise and absolute value functions, and reading rate of change and extremes from a graph.' },
]

/** Retired base slug → its successors, in course order. */
export const SAT_SPLIT_TOPICS: Record<string, readonly string[]> = {
  'sat-polynomials-factoring': ['sat-polynomial-operations-factoring', 'sat-polynomial-division-zeros-graphs'],
  'sat-quadratic-equations': ['sat-quadratics-solving', 'sat-quadratics-graphs', 'sat-quadratics-word-problems'],
  'sat-exponents-radicals': ['sat-exponent-rules-scientific-notation', 'sat-radicals-rational-exponents', 'sat-exponential-radical-equations'],
  'sat-exponential-functions': ['sat-exponential-growth-decay', 'sat-exponential-graphs-models'],
  'sat-nonlinear-equations-functions': ['sat-functions-notation-composition', 'sat-function-transformations-graphs'],
}

const TITLES = new Map(SAT_ADVANCED_MATH_TOPICS.map((t) => [t.slug, t.title]))
const BASE_OF = new Map(Object.entries(SAT_SPLIT_TOPICS).flatMap(([base, list]) => list.map((s) => [s, base] as const)))

/** True for a retired base slug. */
export function isSplitSatTopic(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(SAT_SPLIT_TOPICS, slug)
}

/** The topics that replace a retired base slug; the slug itself otherwise. */
export function satSuccessors(slug: string): readonly string[] {
  return SAT_SPLIT_TOPICS[slug] ?? [slug]
}

/** The retired base slug a successor was cut from, or null. */
export function satSplitBase(slug: string): string | null {
  return BASE_OF.get(slug) ?? null
}

/** `slug` plus the retired slug whose exit-quiz passes count toward it. */
export function satCreditSlugs(slug: string): string[] {
  const base = BASE_OF.get(slug)
  return base ? [slug, base] : [slug]
}

/** A successor's title (null for any other slug). */
export function satSplitTitle(slug: string): string | null {
  return TITLES.get(slug) ?? null
}

/** True for one of the thirteen Advanced Math topics. */
export function isSatAdvancedMathTopic(slug: string): boolean {
  return TITLES.has(slug)
}
