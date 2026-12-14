/**
 * Legacy topic slugs that permanently redirect to a consolidated parent topic.
 *
 * Shared by next.config.ts (which emits the 308s for /topics/{slug} and
 * /topics/{slug}/interactive) and src/app/sitemap.ts (which must NOT submit
 * them). The old micro-lesson Topic rows still exist in the database, so a
 * sitemap built from the Topic table alone listed 104 redirecting URLs —
 * Search Console's "Page with redirect" bucket.
 */
import { RETIRED_AP_TOPICS } from '../data/retired-ap-topics'
import { ACT_REBUILD_LIVE, isActRebuildTopic } from './act-rebuild-topics'
import { ACT_SPLIT_TOPICS, actTrackOf } from './act-topic-split'

export const LEGACY_TOPIC_REDIRECTS: Record<string, string> = {
      // AB: Limits & Continuity
      // The 11 canonical Limits topics (what-is-a-limit, estimating-limits-tables,
      // estimating-limits-graphs, one-sided-limits, direct-substitution-method,
      // factoring-method-limits, rationalizing-technique-limits, limits-at-infinity,
      // infinite-limits-vertical-asymptotes, continuity-introduction,
      // types-of-discontinuity) live as standalone topics with their own
      // interactive lessons + entrance quizzes — DO NOT redirect them.
      // Only the 7 deleted-duplicate slugs forward to the hub.
      'limit-notation-terminology': 'limits-continuity-calcab',
      'one-sided-limits-in-detail': 'limits-continuity-calcab',
      'introduction-to-limits': 'limits-continuity-calcab',
      'evaluating-limits-graphically': 'limits-continuity-calcab',
      'evaluating-limits-algebraically': 'limits-continuity-calcab',
      'indeterminate-forms-factoring': 'limits-continuity-calcab',
      'rationalizing-techniques': 'limits-continuity-calcab',
      // AB: Derivatives
      'what-is-a-derivative': 'definition-of-derivative-calcab',
      'derivative-notation': 'definition-of-derivative-calcab',
      'derivative-as-slope': 'definition-of-derivative-calcab',
      'derivative-as-rate-of-change': 'definition-of-derivative-calcab',
      'power-rule': 'basic-differentiation-rules-calcab',
      'power-rule-basics': 'basic-differentiation-rules-calcab',
      'constant-multiple-sum-rules': 'basic-differentiation-rules-calcab',
      'product-rule': 'basic-differentiation-rules-calcab',
      'quotient-rule': 'basic-differentiation-rules-calcab',
      'chain-rule': 'chain-rule-calcab',
      // implicit-differentiation, related-rates, derivatives-of-exponential-functions
      // and second-derivative-test are NOT redirected: their Topic rows exist in
      // production but the calcab-* suites they used to point at have no Topic row,
      // so the redirect 404'd. They now serve those suites through slugAliases
      // (interactive-lessons/registry.ts) and EXIT_QUIZ_ALIASES (exit-quizzes/index.ts).
      'derivatives-of-trig-functions': 'basic-differentiation-rules-calcab',
      'derivatives-of-logarithmic-functions': 'derivatives-of-exponential-functions',
      'higher-order-derivatives': 'basic-differentiation-rules-calcab',
      'logarithmic-differentiation-technique': 'derivatives-of-exponential-functions',
      // AB: Applications of Derivatives
      'critical-points-and-extrema': 'applications-of-derivatives-calcab',
      'first-derivative-test': 'applications-of-derivatives-calcab',
      'curve-sketching': 'applications-of-derivatives-calcab',
      // lhopitals-rule is NOT redirected: it is the live AB topic for CED 4.7
      // (promoted Oct 2026; its own lesson, exit and entrance quiz).
      'linear-approximation': 'linearization-differentials-calcab',
      'mean-value-theorem': 'theorem-applications-calcab',
      'optimization-problems': 'optimization-calcab',
      'absolute-extrema': 'optimization-calcab',
      // AB: Integration
      'antiderivatives-intro': 'antiderivatives-indefinite-integrals-calcab',
      'indefinite-integrals': 'antiderivatives-indefinite-integrals-calcab',
      'u-substitution': 'u-substitution-calcab',
      'riemann-sums': 'definite-integrals-calcab',
      'definite-integrals': 'definite-integrals-calcab',
      'area-between-curves': 'area-between-curves-calcab',
      'volumes-disk-method': 'volumes-of-revolution-calcab',
      'volumes-washer-method': 'volumes-of-revolution-calcab',
      'volumes-shell-method': 'volumes-of-revolution-calcab',
      // BC: Advanced Integration
      'integration-by-parts': 'integration-by-parts-calcbc',
      'trig-substitution': 'advanced-integration-calcbc',
      'partial-fractions': 'partial-fractions-calcbc',
      // BC: Parametric & Polar
      'parametric-equations-intro': 'parametric-curves-calculus-calcbc',
      'parametric-calculus': 'parametric-curves-calculus-calcbc',
      'polar-coordinates-intro': 'polar-calculus-calcbc',
      'polar-calculus': 'polar-calculus-calcbc',
      // BC: Sequences & Series
      'sequences-intro': 'infinite-sequences-calcbc',
      'series-intro': 'infinite-series-calcbc',
      'integral-test': 'convergence-tests-summary-calcbc',
      'comparison-tests': 'convergence-tests-summary-calcbc',
      'alternating-series-test': 'alternating-series-calcbc',
      'ratio-root-tests': 'convergence-tests-summary-calcbc',
      // BC: Power & Taylor Series
      'power-series-intro': 'power-series-calcbc',
      'radius-interval-convergence': 'power-series-calcbc',
      'taylor-maclaurin-series': 'taylor-maclaurin-series-calcbc',
      'common-taylor-series': 'taylor-maclaurin-series-calcbc',
      // SAT topics retired 2026-09-28 because the digital SAT does not test
      // them: send old links to the tested skill of the same domain.
      // Conciseness is not on the digital SAT; its old page lands on Rhetorical Synthesis, the
      // one-hour lesson of the topic it used to forward to (no chained redirect).
      'sat-conciseness-redundancy': 'sat-rhetorical-synthesis',
      'sat-complex-numbers': 'sat-quadratics-solving',
      // Phase 1 (Oct 2026): topics retired because the May 2027 exam does not test them.
      // List and CED reasons: src/data/retired-ap-topics.ts. Each target is an on-exam topic.
      'newtons-method': 'linearization-differentials-calcab',
      'csa-inheritance-polymorphism': 'csa-class-design',
      'englit-literary-criticism': 'englit-essay-writing',
      'density-and-pressure': 'fluids-density-and-pressure',
      'buoyancy-archimedes-principle': 'fluids-buoyancy',
      'fluid-dynamics-continuity': 'fluids-continuity',
      'fluid-dynamics': 'fluids-continuity',
      'bernoullis-equation': 'fluids-bernoulli',
      'phase-changes-latent-heat': 'heat-specific-heat',
      'physics-c-damped-driven-oscillations': 'physics-c-simple-harmonic-motion',
      'physics-c-electromagnetic-waves': 'physics-c-maxwell-equations',
      // (Targets re-pointed Oct 2026 to the canonical AP Precalculus rows: the
      // Jan-2026 twins they used to land on are retired below.)
      'circles-parabolas': 'transformations-precalc',
      'ellipses-hyperbolas': 'transformations-precalc',
      'conic-sections-precalc': 'transformations-precalc',
      'parametric-equations': 'polar-coordinates-precalc',
      'parametric-equations-precalc': 'polar-coordinates-precalc',
      'vectors-in-plane': 'polar-coordinates-precalc',
      'vectors-two-dimensions-precalc': 'polar-coordinates-precalc',
      'matrix-operations': 'transformations-precalc',
      'matrices-precalc': 'transformations-precalc',
      'law-of-sines-cosines': 'the-unit-circle',
      'law-of-sines-cosines-precalc': 'trigonometric-functions-precalc',
      'partial-fraction-decomposition': 'polynomial-division-remainder-theorem',
      'systems-of-equations': 'exponential-functions-precalc',
      'systems-of-equations-precalc': 'exponential-functions-precalc',
      'limits-introduction-precalc': 'rational-functions-precalc',
      'continuity-precalc': 'rational-functions-precalc',
      'arc-length-and-sector-area': 'trigonometric-functions-precalc',
      // AP Precalculus restructure (Oct 2026, precalc-final PLAN.md): the 27
      // duplicate / off-CED / stub rows 308 to the canonical row of the CED
      // layout (PRECALC_CATEGORIES in course-includes.ts). Flashcards on these
      // rows are re-parented to the target by prisma/restructure-precalc.ts.
      // Unit 1
      'function-transformations': 'transformations-precalc',
      'transformations-functions-precalc': 'transformations-precalc',
      'piecewise-functions': 'function-modeling-precalc',
      'rates-of-change': 'rates-of-change-precalc',
      'polynomial-functions-end-behavior': 'polynomial-functions-precalc',
      'polynomial-functions-end-behavior-precalc': 'polynomial-functions-precalc',
      'solving-polynomial-inequalities': 'polynomial-functions-precalc',
      'rational-functions-asymptotes': 'rational-functions-precalc',
      'rational-functions-asymptotes-precalc': 'rational-functions-precalc',
      'solving-rational-inequalities': 'rational-functions-precalc',
      'complex-numbers': 'fundamental-theorem-algebra',
      // Unit 2
      'composite-inverse-functions': 'function-composition-inverses-precalc',
      'sequences-arithmetic-geometric': 'sequences-series-precalc',
      'exponential-functions-modeling-precalc': 'exponential-functions-precalc',
      'exponential-functions-growth-decay': 'exponential-functions-precalc',
      'logarithmic-exponential-models': 'exponential-logarithmic-modeling-precalc',
      'logarithmic-functions': 'logarithmic-functions-precalc',
      'logarithmic-functions-equations-precalc': 'logarithmic-functions-precalc',
      'solving-exponential-logarithmic-equations': 'logarithmic-functions-precalc',
      // Unit 3
      'degrees-and-radians': 'trigonometric-functions-precalc',
      'negative-and-coterminal-angles': 'trigonometric-functions-precalc',
      'unit-circle-radian-measure': 'the-unit-circle',
      'trigonometric-identities': 'trigonometric-identities-precalc',
      'sum-difference-identities': 'trigonometric-identities-precalc',
      'double-half-angle-identities': 'trigonometric-identities-precalc',
      'inverse-trig-functions': 'inverse-trig-functions-precalc',
      'polar-coordinates': 'polar-coordinates-precalc',
      'transformations-linearity': 'residuals-residual-plots',
      'combining-random-variables': 'mean-sd-random-variables',
      'geometric-distribution': 'binomial-distribution',
      'inference-regression': 'least-squares-regression',
      // MCAT: topics split into one lesson per live-class session (Nov 2026,
      // src/lib/mcat-topic-split.ts). The old slug forwards to the first part.
      'mcat-physics-electricity-circuits-mcat': 'mcat-physics-electricity-dc-circuits-mcat',
      'mcat-physics-mechanics-fluids-waves-mcat': 'mcat-physics-mechanics-fluids-mcat',
      // SAT Advanced Math: topics cut to one-hour lessons (Dec 2026,
      // src/lib/sat-topic-split.ts). The old slug forwards to its first lesson.
      'sat-polynomials-factoring': 'sat-polynomial-operations-factoring',
      'sat-quadratic-equations': 'sat-quadratics-solving',
      'sat-exponents-radicals': 'sat-exponent-rules-scientific-notation',
      'sat-exponential-functions': 'sat-exponential-growth-decay',
      'sat-nonlinear-equations-functions': 'sat-functions-notation-composition',
      // Algebra, Data Analysis and Geometry, the same day.
      'sat-linear-equations-inequalities': 'sat-linear-equations-solving',
      'sat-systems-linear-equations': 'sat-systems-of-equations',
      'sat-linear-inequalities-graphs': 'sat-linear-inequalities',
      'sat-functions': 'sat-functions-notation-composition',
      'sat-ratios-proportions-percents': 'sat-ratios-rates-conversions',
      'sat-statistics-data-interpretation': 'sat-center-spread',
      'sat-data-statistics': 'sat-center-spread',
      'sat-probability-two-way-tables': 'sat-tables-probability',
      'sat-scatterplots-line-fit': 'sat-scatterplots-best-fit',
      'sat-geometry-basics': 'sat-angles-triangles',
      'sat-geometry-trigonometry': 'sat-circles-coordinate-geometry',
      'sat-circles': 'sat-circles-coordinate-geometry',
      // Reading and Writing, the same day: sixteen base slugs retired as pages.
      'sat-central-ideas-details': 'sat-central-ideas',
      'sat-finding-textual-evidence': 'sat-evidence-textual',
      'sat-command-evidence': 'sat-evidence-textual',
      'sat-vocabulary-context': 'sat-words-in-context-blanks',
      'sat-text-structure-purpose': 'sat-text-purpose',
      'sat-cross-text-connections': 'sat-cross-text-positions',
      'sat-reading-comprehension': 'sat-text-purpose',
      'sat-transitions-organization': 'sat-transitions',
      'sat-effective-language-use': 'sat-rhetorical-synthesis',
      'sat-punctuation': 'sat-boundaries-clauses',
      'sat-punctuation-commas-semicolons': 'sat-boundaries-clauses',
      'sat-subject-verb-agreement': 'sat-agreement',
      'sat-pronoun-agreement': 'sat-agreement',
      'sat-grammar-usage': 'sat-agreement',
      'sat-sentence-structure': 'sat-boundaries-clauses',
      'sat-grammar-conventions': 'sat-boundaries-clauses',
}

// The rebuilt ACT course (src/lib/act-topic-split.ts): once it is live, each
// retired ACT topic redirects to the first one-hour topic that replaced it.
if (ACT_REBUILD_LIVE) {
  for (const [old, successors] of Object.entries(ACT_SPLIT_TOPICS)) LEGACY_TOPIC_REDIRECTS[old] = successors[0]
}

export function isLegacyTopicSlug(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(LEGACY_TOPIC_REDIRECTS, slug)
}

/**
 * A Topic row that must never be listed (course hub, /categories, BC's AB
 * units): it 308s to a canonical topic (legacy duplicate) or was retired off
 * the exam (src/data/retired-ap-topics.ts). Such rows can linger in the DB
 * until the cleanup scripts run, and listing them shows a duplicate that
 * bounces when clicked.
 */
export function isHiddenTopicSlug(slug: string): boolean {
  return (
    isLegacyTopicSlug(slug) ||
    Object.prototype.hasOwnProperty.call(RETIRED_AP_TOPICS, slug) ||
    // Rebuilt ACT topics and their track twins stay off every listing until the course goes live.
    (!ACT_REBUILD_LIVE && (isActRebuildTopic(slug) || actTrackOf(slug) !== null))
  )
}
