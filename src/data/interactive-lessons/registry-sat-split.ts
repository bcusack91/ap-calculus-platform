/**
 * Lessons of the SAT math topics cut to one-hour lessons
 * (src/lib/sat-topic-split.ts). Each is a pick of the parts of an existing
 * seven-part lesson; no content is copied. A part is relabelled as it loads:
 * its "Part 3 of 7" line and its title heading are rewritten for the new
 * lesson, and its topicSlug is the new topic's.
 */
import type { InteractiveTopicConfig, LessonData } from './registry'

type Pick = { title: string; load: () => Promise<LessonData>; keep?: (id: string) => boolean }

function lesson(slug: string, topicTitle: string, picks: Pick[]): InteractiveTopicConfig {
  return {
    parts: picks.map((p, i) => ({
      title: p.title,
      loader: async () => {
        const data = await p.load()
        const sections = data.sections
          .filter((s) => !p.keep || p.keep(String(s.id ?? '')))
          .map((s) => (typeof s.content === 'string'
            ? {
                ...s,
                content: s.content
                  .replace(/^# (?!#).*$/m, `# ${topicTitle}`)
                  .replace(/^\*\*Part \d+ of \d+.*\*\*\s*$/m, `**Part ${i + 1} of ${picks.length} — ${p.title}**`),
              }
            : s))
        // A part cut from the middle of an old part has no heading of its own.
        const first = sections.findIndex((x) => typeof x.content === 'string')
        if (first >= 0 && !/^\*\*Part \d+ of \d+/m.test(String(sections[first].content))) {
          sections[first] = { ...sections[first], content: `# ${topicTitle}\n\n**Part ${i + 1} of ${picks.length} — ${p.title}**\n\n${sections[first].content}` }
        }
        return { ...data, topicSlug: slug, sections }
      },
    })),
  }
}

// Explicit imports: the bundler needs literal paths to split each part into its own chunk.
const QE: Record<number, () => Promise<LessonData>> = {
  1: () => import('./sat-sat-quadratic-equations-sat-part1').then((m) => m.satQuadraticsPart1Data),
  2: () => import('./sat-sat-quadratic-equations-sat-part2').then((m) => m.satQuadraticsPart2Data),
  3: () => import('./sat-sat-quadratic-equations-sat-part3').then((m) => m.satQuadraticsPart3Data),
  4: () => import('./sat-sat-quadratic-equations-sat-part4').then((m) => m.satQuadraticsPart4Data),
  5: () => import('./sat-sat-quadratic-equations-sat-part5').then((m) => m.satQuadraticsPart5Data),
  6: () => import('./sat-sat-quadratic-equations-sat-part6').then((m) => m.satQuadraticsPart6Data),
  7: () => import('./sat-sat-quadratic-equations-sat-part7').then((m) => m.satQuadraticsPart7Data),
}
const qe = (n: number) => QE[n]
const PF: Record<number, () => Promise<LessonData>> = {
  1: () => import('./sat-sat-polynomials-factoring-sat-part1').then((m) => m.satPolynomialsPart1Data),
  2: () => import('./sat-sat-polynomials-factoring-sat-part2').then((m) => m.satPolynomialsPart2Data),
  3: () => import('./sat-sat-polynomials-factoring-sat-part3').then((m) => m.satPolynomialsPart3Data),
  4: () => import('./sat-sat-polynomials-factoring-sat-part4').then((m) => m.satPolynomialsPart4Data),
  5: () => import('./sat-sat-polynomials-factoring-sat-part5').then((m) => m.satPolynomialsPart5Data),
  6: () => import('./sat-sat-polynomials-factoring-sat-part6').then((m) => m.satPolynomialsPart6Data),
  7: () => import('./sat-sat-polynomials-factoring-sat-part7').then((m) => m.satPolynomialsPart7Data),
}
const pf = (n: number) => PF[n]
const ER: Record<number, () => Promise<LessonData>> = {
  1: () => import('./sat-sat-exponents-radicals-sat-part1').then((m) => m.satExponentsPart1Data),
  2: () => import('./sat-sat-exponents-radicals-sat-part2').then((m) => m.satExponentsPart2Data),
  3: () => import('./sat-sat-exponents-radicals-sat-part3').then((m) => m.satExponentsPart3Data),
  4: () => import('./sat-sat-exponents-radicals-sat-part4').then((m) => m.satExponentsPart4Data),
  5: () => import('./sat-sat-exponents-radicals-sat-part5').then((m) => m.satExponentsPart5Data),
  6: () => import('./sat-sat-exponents-radicals-sat-part6').then((m) => m.satExponentsPart6Data),
  7: () => import('./sat-sat-exponents-radicals-sat-part7').then((m) => m.satExponentsPart7Data),
}
const er = (n: number) => ER[n]
const EF: Record<number, () => Promise<LessonData>> = {
  1: () => import('./sat-sat-exponential-functions-sat-part1').then((m) => m.satExponentialFnPart1Data),
  2: () => import('./sat-sat-exponential-functions-sat-part2').then((m) => m.satExponentialFnPart2Data),
  3: () => import('./sat-sat-exponential-functions-sat-part3').then((m) => m.satExponentialFnPart3Data),
  4: () => import('./sat-sat-exponential-functions-sat-part4').then((m) => m.satExponentialFnPart4Data),
  5: () => import('./sat-sat-exponential-functions-sat-part5').then((m) => m.satExponentialFnPart5Data),
  6: () => import('./sat-sat-exponential-functions-sat-part6').then((m) => m.satExponentialFnPart6Data),
  7: () => import('./sat-sat-exponential-functions-sat-part7').then((m) => m.satExponentialFnPart7Data),
}
const ef = (n: number) => EF[n]
const FN: Record<number, () => Promise<LessonData>> = {
  1: () => import('./sat-sat-functions-graphs-sat-part1').then((m) => m.satFunctionsPart1Data),
  2: () => import('./sat-sat-functions-graphs-sat-part2').then((m) => m.satFunctionsPart2Data),
  3: () => import('./sat-sat-functions-graphs-sat-part3').then((m) => m.satFunctionsPart3Data),
  4: () => import('./sat-sat-functions-graphs-sat-part4').then((m) => m.satFunctionsPart4Data),
  5: () => import('./sat-sat-functions-graphs-sat-part5').then((m) => m.satFunctionsPart5Data),
  7: () => import('./sat-sat-functions-graphs-sat-part7').then((m) => m.satFunctionsPart7Data),
}
const fn = (n: number) => FN[n]

const LE: Record<number, () => Promise<LessonData>> = {
  1: () => import('./sat-sat-linear-equations-sat-part1').then((m) => m.satLinearEquationsPart1Data),
  2: () => import('./sat-sat-linear-equations-sat-part2').then((m) => m.satLinearEquationsPart2Data),
  3: () => import('./sat-sat-linear-equations-sat-part3').then((m) => m.satLinearEquationsPart3Data),
  4: () => import('./sat-sat-linear-equations-sat-part4').then((m) => m.satLinearEquationsPart4Data),
  5: () => import('./sat-sat-linear-equations-sat-part5').then((m) => m.satLinearEquationsPart5Data),
  6: () => import('./sat-sat-linear-equations-sat-part6').then((m) => m.satLinearEquationsPart6Data),
  7: () => import('./sat-sat-linear-equations-sat-part7').then((m) => m.satLinearEquationsPart7Data),
  8: () => import('./sat-sat-linear-equations-sat-part8').then((m) => m.satLinearEquationsPart8Data),
}
const le = (n: number) => LE[n]
const RP: Record<number, () => Promise<LessonData>> = {
  1: () => import('./sat-sat-ratios-proportions-sat-part1').then((m) => m.satRatiosPart1Data),
  2: () => import('./sat-sat-ratios-proportions-sat-part2').then((m) => m.satRatiosPart2Data),
  3: () => import('./sat-sat-ratios-proportions-sat-part3').then((m) => m.satRatiosPart3Data),
  4: () => import('./sat-sat-ratios-proportions-sat-part4').then((m) => m.satRatiosPart4Data),
  5: () => import('./sat-sat-ratios-proportions-sat-part5').then((m) => m.satRatiosPart5Data),
  6: () => import('./sat-sat-ratios-proportions-sat-part6').then((m) => m.satRatiosPart6Data),
}
const rp = (n: number) => RP[n]
const DS: Record<number, () => Promise<LessonData>> = {
  1: () => import('./sat-sat-data-statistics-sat-part1').then((m) => m.satDataStatsPart1Data),
  2: () => import('./sat-sat-data-statistics-sat-part2').then((m) => m.satDataStatsPart2Data),
  3: () => import('./sat-sat-data-statistics-sat-part3').then((m) => m.satDataStatsPart3Data),
  4: () => import('./sat-sat-data-statistics-sat-part4').then((m) => m.satDataStatsPart4Data),
  5: () => import('./sat-sat-data-statistics-sat-part5').then((m) => m.satDataStatsPart5Data),
  6: () => import('./sat-sat-data-statistics-sat-part6').then((m) => m.satDataStatsPart6Data),
}
const ds = (n: number) => DS[n]
const PSD: Record<number, () => Promise<LessonData>> = {
  4: () => import('./sat-sat-problem-solving-data-sat-part4').then((m) => m.satProbSolvDataPart4Data),
  5: () => import('./sat-sat-problem-solving-data-sat-part5').then((m) => m.satProbSolvDataPart5Data),
  6: () => import('./sat-sat-problem-solving-data-sat-part6').then((m) => m.satProbSolvDataPart6Data),
}
const psd = (n: number) => PSD[n]
const GEO: Record<number, () => Promise<LessonData>> = {
  1: () => import('./sat-sat-geometry-angles-sat-part1').then((m) => m.satGeometryPart1Data),
  2: () => import('./sat-sat-geometry-angles-sat-part2').then((m) => m.satGeometryPart2Data),
  3: () => import('./sat-sat-geometry-angles-sat-part3').then((m) => m.satGeometryPart3Data),
  4: () => import('./sat-sat-geometry-angles-sat-part4').then((m) => m.satGeometryPart4Data),
  5: () => import('./sat-sat-geometry-angles-sat-part5').then((m) => m.satGeometryPart5Data),
  6: () => import('./sat-sat-geometry-angles-sat-part6').then((m) => m.satGeometryPart6Data),
}
const geo = (n: number) => GEO[n]
const CT: Record<number, () => Promise<LessonData>> = {
  2: () => import('./sat-sat-circles-trig-sat-part2').then((m) => m.satCirclesTrigPart2Data),
  3: () => import('./sat-sat-circles-trig-sat-part3').then((m) => m.satCirclesTrigPart3Data),
  4: () => import('./sat-sat-circles-trig-sat-part4').then((m) => m.satCirclesTrigPart4Data),
  5: () => import('./sat-sat-circles-trig-sat-part5').then((m) => m.satCirclesTrigPart5Data),
}
const ct = (n: number) => CT[n]

/** Rational expressions: the old Part 5, cut in two. */
const RATIONAL_SECOND = new Set(['pf5-text4', 'pf5-quiz4', 'pf5-text5', 'pf5-quiz5', 'pf5-summary'])
/** Solving absolute value equations and inequalities is taught once, with inequalities (not in Functions). */
const ABSOLUTE_VALUE_SOLVING = new Set(['fn4-text2', 'fn4-quiz2'])
/** Literal equations: the second half of the old Part 6 (its absolute value half is not used). */
const LITERAL_EQUATIONS = new Set(['le6-text2', 'le6-quiz2'])

export const registrySatSplit: Record<string, InteractiveTopicConfig> = {
  'sat-polynomial-operations-factoring': lesson('sat-polynomial-operations-factoring', 'Polynomials: Operations & Factoring', [
    { title: 'Polynomial Operations', load: pf(1) },
    { title: 'Factoring Techniques', load: pf(2) },
    { title: 'Grouping, Disguised Quadratics & Identities', load: pf(7) },
  ]),
  'sat-polynomial-division-zeros-graphs': lesson('sat-polynomial-division-zeros-graphs', 'Polynomials: Division, Zeros & Graphs', [
    { title: 'Division & the Remainder Theorem', load: pf(3) },
    { title: 'Zeros, Multiplicity & End Behavior', load: pf(4) },
    { title: 'Polynomial Graphs & Transformations', load: pf(6) },
  ]),
  'sat-polynomial-rational-expressions': lesson('sat-polynomial-rational-expressions', 'Rational Expressions & Equations', [
    { title: 'Simplifying, Operations & Graph Features', load: pf(5), keep: (id) => !RATIONAL_SECOND.has(id) },
    { title: 'Rational Equations & Word Problems', load: pf(5), keep: (id) => RATIONAL_SECOND.has(id) },
  ]),
  'sat-quadratics-solving': lesson('sat-quadratics-solving', 'Quadratics: Factoring, the Formula & the Discriminant', [
    { title: 'Solving by Factoring', load: qe(1) },
    { title: 'The Quadratic Formula & the Discriminant', load: qe(2) },
  ]),
  'sat-quadratics-graphs': lesson('sat-quadratics-graphs', 'Quadratics: Vertex Form, Graphs & Systems', [
    { title: 'Vertex Form & Completing the Square', load: qe(3) },
    { title: 'Graphs of Parabolas', load: qe(4) },
    { title: 'Lines, Parabolas & Intersections', load: qe(6) },
  ]),
  'sat-quadratics-word-problems': lesson('sat-quadratics-word-problems', 'Quadratics: Word Problems & Roots', [
    { title: 'Quadratic Word Problems', load: qe(5) },
    { title: 'Sum and Product of Roots & Hard Patterns', load: qe(7) },
  ]),
  'sat-exponent-rules-scientific-notation': lesson('sat-exponent-rules-scientific-notation', 'Exponents: Rules & Scientific Notation', [
    { title: 'Laws of Exponents', load: er(1) },
    { title: 'Scientific Notation', load: er(3) },
  ]),
  'sat-radicals-rational-exponents': lesson('sat-radicals-rational-exponents', 'Radicals & Rational Exponents', [
    { title: 'Radicals & Rational Exponents', load: er(2) },
    { title: 'Operations With Radicals', load: er(6) },
  ]),
  'sat-exponential-radical-equations': lesson('sat-exponential-radical-equations', 'Exponential & Radical Equations', [
    { title: 'Exponential Equations', load: er(4) },
    { title: 'Radical Equations', load: er(5) },
    { title: 'Traps & Mixed Review', load: er(7) },
  ]),
  'sat-exponential-growth-decay': lesson('sat-exponential-growth-decay', 'Exponential Functions: Growth, Decay & Interest', [
    { title: 'Growth & Decay Models', load: ef(1) },
    { title: 'Compound Interest', load: ef(2) },
    { title: 'Half-Life & Doubling Time', load: ef(4) },
    { title: 'Rewriting the Base & the Time Unit', load: ef(6) },
  ]),
  'sat-exponential-graphs-models': lesson('sat-exponential-graphs-models', 'Exponential Functions: Graphs & Comparing Models', [
    { title: 'Exponential Graphs', load: ef(3) },
    { title: 'Linear vs. Exponential', load: ef(5) },
    { title: 'Finding & Interpreting the Equation', load: ef(7) },
  ]),
  'sat-functions-notation-composition': lesson('sat-functions-notation-composition', 'Functions: Notation & Composition', [
    { title: 'Function Notation, Domain & Range', load: fn(1) },
    { title: 'Composition & Combining Functions', load: fn(2) },
    { title: 'Hard Function Patterns', load: fn(7) },
  ]),
  'sat-function-transformations-graphs': lesson('sat-function-transformations-graphs', 'Functions: Transformations, Piecewise & Graph Features', [
    { title: 'Transformations', load: fn(3) },
    { title: 'Piecewise & Absolute Value Functions', load: fn(4), keep: (id) => !ABSOLUTE_VALUE_SOLVING.has(id) },
    { title: 'Reading Graphs: Rate of Change & Extremes', load: fn(5) },
  ]),
  // ---- Algebra, Problem-Solving and Data Analysis, Geometry (same day) ----
  'sat-linear-equations-solving': lesson('sat-linear-equations-solving', "Linear Equations: Solving & Rearranging", [
    { title: "Solving Linear Equations", load: le(8) },
    { title: "Rearranging Formulas", load: le(6), keep: (id) => LITERAL_EQUATIONS.has(id) },
  ]),
  'sat-lines-slope-forms': lesson('sat-lines-slope-forms', "Lines: Slope, Equations & Parallel/Perpendicular", [
    { title: "Slope & the Forms of a Line", load: le(1) },
    { title: "Parallel & Perpendicular Lines, Midpoint & Distance", load: le(4) },
  ]),
  'sat-linear-models-word-problems': lesson('sat-linear-models-word-problems', "Linear Models & Word Problems", [
    { title: "Linear Models & Word Problems", load: le(5) },
    { title: "Hard Mixed Linear Problems", load: le(7) },
  ]),
  'sat-systems-of-equations': lesson('sat-systems-of-equations', "Systems of Linear Equations", [
    { title: "Systems of Linear Equations", load: le(2) },
  ]),
  'sat-linear-inequalities': lesson('sat-linear-inequalities', "Linear & Absolute Value Inequalities", [
    { title: "Linear Inequalities & Their Graphs", load: le(3) },
    { title: "Absolute Value Equations & Inequalities", load: fn(4), keep: (id) => ABSOLUTE_VALUE_SOLVING.has(id) },
  ]),
  'sat-ratios-rates-conversions': lesson('sat-ratios-rates-conversions', "Ratios, Rates & Unit Conversions", [
    { title: "Ratios, Rates & Proportions", load: rp(1) },
    { title: "Unit Conversions", load: rp(4) },
    { title: "Scale Factors & Similar Figures", load: rp(5) },
  ]),
  'sat-percents-variation-mixtures': lesson('sat-percents-variation-mixtures', "Percents, Variation & Mixtures", [
    { title: "Percentages", load: rp(2) },
    { title: "Direct & Inverse Variation", load: rp(3) },
    { title: "Mixture & Work Problems", load: rp(6) },
  ]),
  'sat-center-spread': lesson('sat-center-spread', "Mean, Median & Spread", [
    { title: "Mean, Median, Mode & Range", load: ds(1) },
    { title: "Standard Deviation & Spread", load: ds(2) },
    { title: "Choosing a Measure & Changing the Data", load: psd(4) },
  ]),
  'sat-scatterplots-best-fit': lesson('sat-scatterplots-best-fit', "Scatterplots & Lines of Best Fit", [
    { title: "Scatterplots & the Line of Best Fit", load: ds(3) },
    { title: "Trends, Predictions & Choosing a Model", load: psd(5) },
  ]),
  'sat-tables-probability': lesson('sat-tables-probability', "Two-Way Tables & Probability", [
    { title: "Two-Way Tables", load: ds(4) },
    { title: "Probability", load: ds(5) },
    { title: "Probability From Tables & Predicting a Count", load: psd(6) },
  ]),
  'sat-sampling-study-design': lesson('sat-sampling-study-design', "Sampling, Study Design & Margin of Error", [
    { title: "Sampling, Study Design & Margin of Error", load: ds(6) },
  ]),
  'sat-angles-triangles': lesson('sat-angles-triangles', "Lines, Angles & Triangles", [
    { title: "Angle Relationships", load: geo(1) },
    { title: "Triangles: Special, Similar & Congruent", load: geo(2) },
  ]),
  'sat-area-volume': lesson('sat-area-volume', "Area, Polygons & Volume", [
    { title: "Area & Polygons", load: geo(3) },
    { title: "Volume & Surface Area", load: geo(5) },
  ]),
  'sat-circles-coordinate-geometry': lesson('sat-circles-coordinate-geometry', "Circles & Coordinate Geometry", [
    { title: "Circles: Arcs, Sectors, Angles & Tangents", load: geo(4) },
    { title: "Distance, Midpoint & the Equation of a Circle", load: geo(6) },
  ]),
  'sat-trigonometry': lesson('sat-trigonometry', "Right-Triangle Trigonometry & Radians", [
    { title: "Radian Measure", load: ct(2) },
    { title: "SOH-CAH-TOA & Special Triangles", load: ct(3) },
    { title: "The Unit Circle", load: ct(4) },
    { title: "Complementary Angles & Identities", load: ct(5) },
  ]),
}
