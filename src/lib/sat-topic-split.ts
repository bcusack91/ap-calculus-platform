/**
 * SAT math, cut into one topic per one-hour lesson (owner, 2026-12-07: decks
 * of about 40 slides, no topic repeating another).
 *
 * Advanced Math went first (six topics became thirteen), then Algebra,
 * Problem-Solving and Data Analysis, and Geometry. The old base slugs are RETIRED as topic pages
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
 * are the old topics' cards, moved (prisma/split-sat-math.ts).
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

/** The other math sections, cut the same way (owner, 2026-12-07, the same day). */
export const SAT_ALGEBRA_TOPICS: readonly SatSplitTopic[] = [
  { slug: 'sat-linear-equations-solving', title: 'Linear Equations: Solving & Rearranging', description: 'Solve linear equations in one variable, including fractions, no solution and infinitely many solutions, and rearrange formulas for a chosen variable.' },
  { slug: 'sat-lines-slope-forms', title: 'Lines: Slope, Equations & Parallel/Perpendicular', description: 'Slope, the forms of a line, writing the equation of a line, parallel and perpendicular lines, midpoint and distance.' },
  { slug: 'sat-linear-models-word-problems', title: 'Linear Models & Word Problems', description: 'Build a linear model from a situation or a table, interpret its slope and intercept, and solve the hard mixed linear problems.' },
  { slug: 'sat-systems-of-equations', title: 'Systems of Linear Equations', description: 'Substitution and elimination, how many solutions a system has, and systems written from word problems.' },
  { slug: 'sat-linear-inequalities', title: 'Linear & Absolute Value Inequalities', description: 'Solve and graph linear inequalities and systems of inequalities, and solve absolute value equations and inequalities.' },
]

export const SAT_DATA_TOPICS: readonly SatSplitTopic[] = [
  { slug: 'sat-ratios-rates-conversions', title: 'Ratios, Rates & Unit Conversions', description: 'Ratios and rates, proportions, unit conversions, and scale factors for length, area and volume.' },
  { slug: 'sat-percents-variation-mixtures', title: 'Percents, Variation & Mixtures', description: 'Percent of, percent change and successive changes, direct and inverse variation, and mixture and work problems.' },
  { slug: 'sat-center-spread', title: 'Mean, Median & Spread', description: 'Mean, median, mode and range, standard deviation, and what happens to them when data change.' },
  { slug: 'sat-scatterplots-best-fit', title: 'Scatterplots & Lines of Best Fit', description: 'Read a scatterplot, describe an association, use and interpret a line of best fit, residuals and predictions.' },
  { slug: 'sat-tables-probability', title: 'Two-Way Tables & Probability', description: 'Read two-way tables, find probabilities and conditional probabilities, and predict a count.' },
  { slug: 'sat-sampling-study-design', title: 'Sampling, Study Design & Margin of Error', description: 'Random samples, bias, what a study lets you conclude, and margin of error.' },
]

export const SAT_GEOMETRY_TOPICS: readonly SatSplitTopic[] = [
  { slug: 'sat-angles-triangles', title: 'Lines, Angles & Triangles', description: 'Angle relationships, parallel lines, triangle rules, special right triangles, similarity and congruence.' },
  { slug: 'sat-area-volume', title: 'Area, Polygons & Volume', description: 'Area and perimeter of polygons, shaded regions, volume and surface area, and how scaling changes them.' },
  { slug: 'sat-circles-coordinate-geometry', title: 'Circles & Coordinate Geometry', description: 'Arcs, sectors, inscribed angles and tangents, the equation of a circle, and distance and midpoint in the plane.' },
  { slug: 'sat-trigonometry', title: 'Right-Triangle Trigonometry & Radians', description: 'Sine, cosine and tangent in right triangles, radians, the unit circle, and the identities the test uses.' },
]

/** Every section cut into one-hour topics: the category each list belongs to, in course order. */
export const SAT_SPLIT_SECTIONS: readonly { category: string; topics: readonly SatSplitTopic[] }[] = [
  { category: 'sat-heart-of-algebra', topics: SAT_ALGEBRA_TOPICS },
  { category: 'sat-passport-advanced-math', topics: SAT_ADVANCED_MATH_TOPICS },
  { category: 'sat-problem-solving-data', topics: SAT_DATA_TOPICS },
  { category: 'sat-additional-topics', topics: SAT_GEOMETRY_TOPICS },
]

/** Every one-hour topic, all sections. */
export const SAT_SPLIT_TOPIC_LIST: readonly SatSplitTopic[] = SAT_SPLIT_SECTIONS.flatMap((s) => s.topics)

/**
 * Retired base slug → the topics that replace it, in course order. A topic
 * can replace more than one base (two old topics taught the same thing).
 */
export const SAT_SPLIT_TOPICS: Record<string, readonly string[]> = {
  'sat-polynomials-factoring': ['sat-polynomial-operations-factoring', 'sat-polynomial-division-zeros-graphs'],
  'sat-quadratic-equations': ['sat-quadratics-solving', 'sat-quadratics-graphs', 'sat-quadratics-word-problems'],
  'sat-exponents-radicals': ['sat-exponent-rules-scientific-notation', 'sat-radicals-rational-exponents', 'sat-exponential-radical-equations'],
  'sat-exponential-functions': ['sat-exponential-growth-decay', 'sat-exponential-graphs-models'],
  'sat-nonlinear-equations-functions': ['sat-functions-notation-composition', 'sat-function-transformations-graphs'],
  // Algebra
  'sat-linear-equations-inequalities': ['sat-linear-equations-solving', 'sat-lines-slope-forms', 'sat-linear-models-word-problems'],
  'sat-systems-linear-equations': ['sat-systems-of-equations'],
  'sat-linear-inequalities-graphs': ['sat-linear-inequalities'],
  // "Functions" in Algebra taught the same lesson as the two Functions topics.
  'sat-functions': ['sat-functions-notation-composition', 'sat-function-transformations-graphs'],
  // Problem-Solving and Data Analysis
  'sat-ratios-proportions-percents': ['sat-ratios-rates-conversions', 'sat-percents-variation-mixtures'],
  'sat-statistics-data-interpretation': ['sat-center-spread', 'sat-sampling-study-design'],
  'sat-data-statistics': ['sat-center-spread', 'sat-tables-probability'],
  'sat-probability-two-way-tables': ['sat-tables-probability', 'sat-sampling-study-design'],
  'sat-scatterplots-line-fit': ['sat-scatterplots-best-fit'],
  // Geometry and Trigonometry
  'sat-geometry-basics': ['sat-angles-triangles', 'sat-area-volume'],
  'sat-geometry-trigonometry': ['sat-circles-coordinate-geometry', 'sat-trigonometry'],
  'sat-circles': ['sat-circles-coordinate-geometry', 'sat-trigonometry'],
}

const TITLES = new Map(SAT_SPLIT_TOPIC_LIST.map((t) => [t.slug, t.title]))
const BASES_OF = new Map<string, string[]>()
for (const [base, list] of Object.entries(SAT_SPLIT_TOPICS)) for (const s of list) BASES_OF.set(s, [...(BASES_OF.get(s) ?? []), base])

/** True for a retired base slug. */
export function isSplitSatTopic(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(SAT_SPLIT_TOPICS, slug)
}

/** The topics that replace a retired base slug; the slug itself otherwise. */
export function satSuccessors(slug: string): readonly string[] {
  return SAT_SPLIT_TOPICS[slug] ?? [slug]
}

/** A retired base slug this topic was cut from (the first, when two), or null. */
export function satSplitBase(slug: string): string | null {
  return BASES_OF.get(slug)?.[0] ?? null
}

/** `slug` plus every retired slug whose exit-quiz passes count toward it. */
export function satCreditSlugs(slug: string): string[] {
  return [slug, ...(BASES_OF.get(slug) ?? [])]
}

/** A one-hour topic's title (null for any other slug). */
export function satSplitTitle(slug: string): string | null {
  return TITLES.get(slug) ?? null
}

/** True for one of the one-hour math topics. */
export function isSatSplitTopic(slug: string): boolean {
  return TITLES.has(slug)
}
