/**
 * The SAT course, cut into one topic per one-hour lesson (owner, 2026-12-07:
 * decks of about 40 slides, no topic repeating another).
 *
 * Math: Advanced Math went first (six topics became thirteen), then Algebra,
 * Problem-Solving and Data Analysis, and Geometry (28 topics). Reading and
 * Writing followed the same day: 16 topics in the four official domains
 * (Information and Ideas, Craft and Structure, Expression of Ideas, Standard
 * English Conventions).
 *
 * The old base slugs are RETIRED as topic pages (they 308 to their first
 * successor, src/lib/legacy-topic-redirects.ts) but stay everything else they
 * were: the question-bank and diagnostic taxonomy, the exit-quiz pools the
 * practice tests draw from, and the base of the `-core-skills` and `-advanced`
 * (700-800) track lessons, which are unchanged.
 * `sat-polynomial-rational-expressions` keeps its slug and its own pool; only
 * its lesson changed (it used to borrow the whole polynomials lesson).
 *
 * A math successor's lesson is a pick of the old lesson's parts
 * (src/data/interactive-lessons/registry-sat-split.ts), its exit quiz a pick
 * of the old pools' items (src/data/exit-quizzes/sat-split.ts), and its cards
 * are the old topics' cards, moved (prisma/split-sat-math.ts). A Reading and
 * Writing successor is either the same kind of pick or a lesson written for
 * it (the `sat-rw-*` part files); its exit quiz is the official-format items
 * of the old pools plus items written for it
 * (src/data/exit-quizzes/sat-split-rw.ts), and its rows and cards are handled
 * by prisma/split-sat-rw.ts.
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

/** Reading and Writing, cut the same way (owner, 2026-12-07): the four official domains, in course order. */
export const SAT_INFORMATION_IDEAS_TOPICS: readonly SatSplitTopic[] = [
  { slug: 'sat-central-ideas', title: 'Central Ideas & Details', description: 'Find the main idea of an informational text, answer detail questions from what the text states, and read stories and poems for what they say about a character or a speaker.' },
  { slug: 'sat-inferences', title: 'Inferences', description: 'Complete a text with the smallest step it forces, judge what a result shows and what it does not, and recognize the wrong-answer families.' },
  { slug: 'sat-evidence-textual', title: 'Command of Evidence: Textual', description: 'Pin down a claim and pick the finding that supports or weakens it, rule out rival explanations, and choose the quotation that illustrates a claim about a literary text.' },
  { slug: 'sat-evidence-quantitative', title: 'Command of Evidence: Tables & Graphs', description: 'Read a table or graph before the options, complete a statement with the right row and the right comparison, and support or weaken a claim with two pieces of data.' },
]

export const SAT_CRAFT_STRUCTURE_TOPICS: readonly SatSplitTopic[] = [
  { slug: 'sat-words-in-context-blanks', title: 'Words in Context: Completing the Text', description: 'Fill a blank with the most logical and precise word: find the definition, contrast, cause or negation clue, predict, and choose among close options.' },
  { slug: 'sat-words-in-context-meaning', title: 'Words in Context: Meaning, Tone & Secondary Senses', description: 'Answer "most nearly means" questions by substituting and testing, read common words in a secondary or older sense, and judge tone, connotation and register.' },
  { slug: 'sat-text-purpose', title: 'Text Structure & Purpose: Main Purpose', description: 'Read for what a text does, answer main purpose questions, and find the purpose of stories and poems.' },
  { slug: 'sat-text-structure-function', title: 'Text Structure & Purpose: Structure & Sentence Function', description: 'Map the order of moves in a text, say what job a sentence does in the whole, and see why wrong choices look right.' },
  { slug: 'sat-cross-text-positions', title: 'Cross-Text: Mapping Positions & Predicting the Response', description: 'Read paired texts, map each author\'s claim, evidence and scope, and predict how one author would respond to the other.' },
  { slug: 'sat-cross-text-agreement', title: 'Cross-Text: Agreement, Disagreement & Traps', description: 'Find what both authors would accept, pin down exactly where they part ways, and avoid the cross-text traps.' },
]

export const SAT_EXPRESSION_IDEAS_TOPICS: readonly SatSplitTopic[] = [
  { slug: 'sat-transitions', title: 'Transitions', description: 'Choose the most logical transition: contrast, concession and replacement; cause, addition, example, similarity and sequence; restatement, emphasis and the less common ones.' },
  { slug: 'sat-rhetorical-synthesis', title: 'Rhetorical Synthesis', description: 'Read the goal of a notes question, choose the notes that accomplish it, and handle comparison goals.' },
]

export const SAT_CONVENTIONS_TOPICS: readonly SatSplitTopic[] = [
  { slug: 'sat-boundaries-clauses', title: 'Boundaries: Linking Clauses', description: 'Mark the complete clauses, then link them correctly with periods, semicolons, colons, dashes, conjunctions and subordinate clauses.' },
  { slug: 'sat-boundaries-supplements', title: 'Boundaries: Commas, Supplements & Unnecessary Punctuation', description: 'Punctuate supplements, names and titles, openers and lists, and recognize where no punctuation belongs.' },
  { slug: 'sat-agreement', title: 'Agreement: Subjects & Verbs, Pronouns & Antecedents', description: 'Find the true subject and match its verb, handle subjects that hide their number, and match each pronoun to its noun.' },
  { slug: 'sat-verbs-modifiers-parallelism', title: 'Verb Forms, Modifiers, Parallel Structure & Possessives', description: 'Verb tense and complete sentences, opening and later modifiers, parallel structure and pairs, comparisons, possessives and look-alike words.' },
]

/** The math sections cut into one-hour topics: the category each list belongs to, in course order. */
export const SAT_MATH_SPLIT_SECTIONS: readonly { category: string; topics: readonly SatSplitTopic[] }[] = [
  { category: 'sat-heart-of-algebra', topics: SAT_ALGEBRA_TOPICS },
  { category: 'sat-passport-advanced-math', topics: SAT_ADVANCED_MATH_TOPICS },
  { category: 'sat-problem-solving-data', topics: SAT_DATA_TOPICS },
  { category: 'sat-additional-topics', topics: SAT_GEOMETRY_TOPICS },
]

/** The Reading and Writing domains cut the same way (category slugs as in production). */
export const SAT_RW_SPLIT_SECTIONS: readonly { category: string; topics: readonly SatSplitTopic[] }[] = [
  { category: 'sat-reading-info-ideas', topics: SAT_INFORMATION_IDEAS_TOPICS },
  { category: 'sat-craft-structure', topics: SAT_CRAFT_STRUCTURE_TOPICS },
  { category: 'sat-expression-ideas', topics: SAT_EXPRESSION_IDEAS_TOPICS },
  { category: 'sat-english-conventions', topics: SAT_CONVENTIONS_TOPICS },
]

/** Every section cut into one-hour topics: math, then Reading and Writing. */
export const SAT_SPLIT_SECTIONS: readonly { category: string; topics: readonly SatSplitTopic[] }[] = [
  ...SAT_MATH_SPLIT_SECTIONS,
  ...SAT_RW_SPLIT_SECTIONS,
]

/** Every one-hour topic, all sections. */
export const SAT_SPLIT_TOPIC_LIST: readonly SatSplitTopic[] = SAT_SPLIT_SECTIONS.flatMap((s) => s.topics)
/** The one-hour math topics only. */
export const SAT_MATH_SPLIT_TOPIC_LIST: readonly SatSplitTopic[] = SAT_MATH_SPLIT_SECTIONS.flatMap((s) => s.topics)
/** The one-hour Reading and Writing topics only. */
export const SAT_RW_SPLIT_TOPIC_LIST: readonly SatSplitTopic[] = SAT_RW_SPLIT_SECTIONS.flatMap((s) => s.topics)

/**
 * Retired math base slug → the topics that replace it, in course order. A topic
 * can replace more than one base (two old topics taught the same thing).
 */
export const SAT_MATH_SPLIT_TOPICS: Record<string, readonly string[]> = {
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

/**
 * Retired Reading and Writing base slug → the topics that replace it. The
 * order of the keys matters: a topic's FIRST base (satSplitBase) is the one
 * listed first here, so each topic's own skill comes before the broad slugs
 * (`sat-reading-comprehension`, `sat-grammar-conventions`) that several share.
 */
export const SAT_RW_SPLIT_TOPICS: Record<string, readonly string[]> = {
  // Information and Ideas
  'sat-central-ideas-details': ['sat-central-ideas', 'sat-inferences'],
  'sat-finding-textual-evidence': ['sat-evidence-textual'],
  'sat-command-evidence': ['sat-evidence-textual', 'sat-evidence-quantitative'],
  // Craft and Structure
  'sat-vocabulary-context': ['sat-words-in-context-blanks', 'sat-words-in-context-meaning'],
  'sat-text-structure-purpose': ['sat-text-purpose', 'sat-text-structure-function'],
  'sat-cross-text-connections': ['sat-cross-text-positions', 'sat-cross-text-agreement'],
  // The general reading topic taught (and its 700-800 tier tests) structure, function and paired texts.
  'sat-reading-comprehension': ['sat-text-purpose', 'sat-text-structure-function', 'sat-cross-text-positions', 'sat-cross-text-agreement'],
  // Expression of Ideas
  'sat-transitions-organization': ['sat-transitions'],
  'sat-effective-language-use': ['sat-rhetorical-synthesis'],
  // Standard English Conventions
  'sat-punctuation': ['sat-boundaries-clauses', 'sat-boundaries-supplements'],
  'sat-punctuation-commas-semicolons': ['sat-boundaries-clauses', 'sat-boundaries-supplements'],
  'sat-subject-verb-agreement': ['sat-agreement'],
  'sat-pronoun-agreement': ['sat-agreement'],
  'sat-grammar-usage': ['sat-agreement', 'sat-verbs-modifiers-parallelism'],
  'sat-sentence-structure': ['sat-boundaries-clauses', 'sat-verbs-modifiers-parallelism'],
  'sat-grammar-conventions': ['sat-boundaries-clauses', 'sat-boundaries-supplements', 'sat-agreement', 'sat-verbs-modifiers-parallelism'],
}

/** Retired base slug → the topics that replace it, every section. */
export const SAT_SPLIT_TOPICS: Record<string, readonly string[]> = { ...SAT_MATH_SPLIT_TOPICS, ...SAT_RW_SPLIT_TOPICS }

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

/** True for one of the one-hour topics, math or Reading and Writing. */
export function isSatSplitTopic(slug: string): boolean {
  return TITLES.has(slug)
}

const MATH_SLUGS = new Set(SAT_MATH_SPLIT_TOPIC_LIST.map((t) => t.slug))

/** True for one of the one-hour MATH topics (the ones that get the calculator). */
export function isSatMathSplitTopic(slug: string): boolean {
  return MATH_SLUGS.has(slug)
}
