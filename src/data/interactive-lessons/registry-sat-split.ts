/**
 * Lessons of the SAT topics cut to one-hour lessons
 * (src/lib/sat-topic-split.ts). A math lesson is a pick of the parts of an
 * existing seven-part lesson; no content is copied. A part is relabelled as it
 * loads: its "Part 3 of 7" line, its title heading and its "Part 3 Summary"
 * heading are rewritten for the new lesson, and its topicSlug is the new
 * topic's.
 *
 * Reading and Writing (the second half of this file): six topics are picks of
 * the Text Structure, Cross-Text and Expression of Ideas lessons, relabelled
 * the same way; ten have lessons written for them (the `sat-rw-*` part files,
 * which carry their own headings and topicSlug and load as they are).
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
                  .replace(/^\*\*Part \d+ of \d+.*\*\*\s*$/m, `**Part ${i + 1} of ${picks.length} — ${p.title}**`)
                  .replace(/^## Part \d+ Summary\s*$/m, `## Part ${i + 1} Summary`),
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

// ---- Reading and Writing ----
const TSP: Record<number, () => Promise<LessonData>> = {
  1: () => import('./sat-sat-text-structure-purpose-sat-part1').then((m) => m.satTextStructurePurposePart1Data),
  2: () => import('./sat-sat-text-structure-purpose-sat-part2').then((m) => m.satTextStructurePurposePart2Data),
  3: () => import('./sat-sat-text-structure-purpose-sat-part3').then((m) => m.satTextStructurePurposePart3Data),
  4: () => import('./sat-sat-text-structure-purpose-sat-part4').then((m) => m.satTextStructurePurposePart4Data),
  5: () => import('./sat-sat-text-structure-purpose-sat-part5').then((m) => m.satTextStructurePurposePart5Data),
  6: () => import('./sat-sat-text-structure-purpose-sat-part6').then((m) => m.satTextStructurePurposePart6Data),
}
const tsp = (n: number) => TSP[n]
const CTC: Record<number, () => Promise<LessonData>> = {
  1: () => import('./sat-sat-cross-text-connections-sat-part1').then((m) => m.satCrossTextConnectionsPart1Data),
  2: () => import('./sat-sat-cross-text-connections-sat-part2').then((m) => m.satCrossTextConnectionsPart2Data),
  3: () => import('./sat-sat-cross-text-connections-sat-part3').then((m) => m.satCrossTextConnectionsPart3Data),
  4: () => import('./sat-sat-cross-text-connections-sat-part4').then((m) => m.satCrossTextConnectionsPart4Data),
  5: () => import('./sat-sat-cross-text-connections-sat-part5').then((m) => m.satCrossTextConnectionsPart5Data),
  6: () => import('./sat-sat-cross-text-connections-sat-part6').then((m) => m.satCrossTextConnectionsPart6Data),
}
const ctc = (n: number) => CTC[n]
const EI: Record<number, () => Promise<LessonData>> = {
  2: () => import('./sat-sat-expression-ideas-sat-part2').then((m) => m.satExpressionPart2Data),
  3: () => import('./sat-sat-expression-ideas-sat-part3').then((m) => m.satExpressionPart3Data),
  4: () => import('./sat-sat-expression-ideas-sat-part4').then((m) => m.satExpressionPart4Data),
  5: () => import('./sat-sat-expression-ideas-sat-part5').then((m) => m.satExpressionPart5Data),
  6: () => import('./sat-sat-expression-ideas-sat-part6').then((m) => m.satExpressionPart6Data),
}
const ei = (n: number) => EI[n]

/** A lesson written for its topic: the part files load as they are (no relabelling). */
function written(parts: { title: string; load: () => Promise<LessonData> }[]): InteractiveTopicConfig {
  return { parts: parts.map((p) => ({ title: p.title, loader: p.load })) }
}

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
  // ---- Reading and Writing: Information and Ideas (lessons written for these topics) ----
  'sat-central-ideas': written([
    { title: 'The Main Idea of an Informational Text', load: () => import('./sat-rw-central-ideas-part1').then((m) => m.satRwCentralIdeasPart1Data) },
    { title: 'Detail Questions', load: () => import('./sat-rw-central-ideas-part2').then((m) => m.satRwCentralIdeasPart2Data) },
    { title: 'Stories and Poems', load: () => import('./sat-rw-central-ideas-part3').then((m) => m.satRwCentralIdeasPart3Data) },
  ]),
  'sat-inferences': written([
    { title: 'The Smallest Step the Text Forces', load: () => import('./sat-rw-inferences-part1').then((m) => m.satRwInferencesPart1Data) },
    { title: 'What a Result Shows and What It Does Not', load: () => import('./sat-rw-inferences-part2').then((m) => m.satRwInferencesPart2Data) },
    { title: 'The Wrong-Answer Families', load: () => import('./sat-rw-inferences-part3').then((m) => m.satRwInferencesPart3Data) },
  ]),
  'sat-evidence-textual': written([
    { title: 'Pin Down the Claim, Then Test Each Option', load: () => import('./sat-rw-evidence-textual-part1').then((m) => m.satRwEvidenceTextualPart1Data) },
    { title: 'Weaken Items and Rival Explanations', load: () => import('./sat-rw-evidence-textual-part2').then((m) => m.satRwEvidenceTextualPart2Data) },
    { title: 'Quotations That Illustrate a Claim', load: () => import('./sat-rw-evidence-textual-part3').then((m) => m.satRwEvidenceTextualPart3Data) },
  ]),
  'sat-evidence-quantitative': written([
    { title: 'Read the Table Before the Options', load: () => import('./sat-rw-evidence-quantitative-part1').then((m) => m.satRwEvidenceQuantitativePart1Data) },
    { title: 'Completing a Statement: The Right Row and the Right Comparison', load: () => import('./sat-rw-evidence-quantitative-part2').then((m) => m.satRwEvidenceQuantitativePart2Data) },
    { title: 'Supporting or Weakening a Claim with Two Pieces of Data', load: () => import('./sat-rw-evidence-quantitative-part3').then((m) => m.satRwEvidenceQuantitativePart3Data) },
  ]),
  // ---- Craft and Structure ----
  'sat-words-in-context-blanks': written([
    { title: 'The Method and Definition Clues', load: () => import('./sat-rw-words-in-context-blanks-part1').then((m) => m.satRwWordsInContextBlanksPart1Data) },
    { title: 'Contrast, Cause and Negation Clues', load: () => import('./sat-rw-words-in-context-blanks-part2').then((m) => m.satRwWordsInContextBlanksPart2Data) },
    { title: 'Choosing Among Close Options', load: () => import('./sat-rw-words-in-context-blanks-part3').then((m) => m.satRwWordsInContextBlanksPart3Data) },
  ]),
  'sat-words-in-context-meaning': written([
    { title: '"Most Nearly Means": Substitute and Test', load: () => import('./sat-rw-words-in-context-meaning-part1').then((m) => m.satRwWordsInContextMeaningPart1Data) },
    { title: 'Secondary Senses, Older Texts and Figurative Language', load: () => import('./sat-rw-words-in-context-meaning-part2').then((m) => m.satRwWordsInContextMeaningPart2Data) },
    { title: 'Tone, Connotation and Register', load: () => import('./sat-rw-words-in-context-meaning-part3').then((m) => m.satRwWordsInContextMeaningPart3Data) },
  ]),
  // Picks of the Text Structure and Purpose lesson (its Part 7, mixed practice, is not used).
  'sat-text-purpose': lesson('sat-text-purpose', 'Text Structure & Purpose: Main Purpose', [
    { title: 'Reading for What a Text Does', load: tsp(1) },
    { title: 'Main Purpose Questions', load: tsp(2) },
    { title: 'Purpose in Stories and Poems', load: tsp(5) },
  ]),
  'sat-text-structure-function': lesson('sat-text-structure-function', 'Text Structure & Purpose: Structure & Sentence Function', [
    { title: 'Overall Structure Questions', load: tsp(3) },
    { title: 'The Function of a Sentence', load: tsp(4) },
    { title: 'Trap Answers, Stories and Poems', load: tsp(6) },
  ]),
  // Picks of the Cross-Text Connections lesson (its Part 7 is not used).
  'sat-cross-text-positions': lesson('sat-cross-text-positions', 'Cross-Text: Mapping Positions & Predicting the Response', [
    { title: 'Meet the Paired Texts', load: ctc(1) },
    { title: "Mapping Each Author's Position", load: ctc(2) },
    { title: 'How Would Text 2 Respond to Text 1?', load: ctc(3) },
  ]),
  'sat-cross-text-agreement': lesson('sat-cross-text-agreement', 'Cross-Text: Agreement, Disagreement & Traps', [
    { title: 'Agreement Questions', load: ctc(4) },
    { title: 'Difference and Disagreement Questions', load: ctc(5) },
    { title: 'Cross-Text Traps', load: ctc(6) },
  ]),
  // ---- Expression of Ideas: picks of the Expression of Ideas lesson (Parts 1 and 7 are not used) ----
  'sat-transitions': lesson('sat-transitions', 'Transitions', [
    { title: 'Contrast, Concession, and Replacement', load: ei(2) },
    { title: 'Cause, Addition, Example, Similarity, and Sequence', load: ei(3) },
    // Written for this topic.
    { title: 'Restatement, Emphasis, and Other Precise Transitions', load: () => import('./sat-rw-transitions-part3').then((m) => m.satRwTransitionsPart3Data) },
  ]),
  'sat-rhetorical-synthesis': lesson('sat-rhetorical-synthesis', 'Rhetorical Synthesis', [
    { title: 'Reading the Goal', load: ei(4) },
    { title: 'Choosing the Right Notes', load: ei(5) },
    { title: 'Comparisons', load: ei(6) },
  ]),
  // ---- Standard English Conventions (lessons written for these topics) ----
  'sat-boundaries-clauses': written([
    { title: 'Complete Clauses and the Three Full Stops', load: () => import('./sat-rw-boundaries-clauses-part1').then((m) => m.satRwBoundariesClausesPart1Data) },
    { title: 'Colons, Dashes and Linking Words', load: () => import('./sat-rw-boundaries-clauses-part2').then((m) => m.satRwBoundariesClausesPart2Data) },
    { title: 'Subordinate Clauses and Mixed Boundaries', load: () => import('./sat-rw-boundaries-clauses-part3').then((m) => m.satRwBoundariesClausesPart3Data) },
  ]),
  'sat-boundaries-supplements': written([
    { title: 'Supplements: Extra Information Inside a Sentence', load: () => import('./sat-rw-boundaries-supplements-part1').then((m) => m.satRwBoundariesSupplementsPart1Data) },
    { title: 'Commas That Belong: Openers and Lists', load: () => import('./sat-rw-boundaries-supplements-part2').then((m) => m.satRwBoundariesSupplementsPart2Data) },
    { title: 'Punctuation That Does Not Belong', load: () => import('./sat-rw-boundaries-supplements-part3').then((m) => m.satRwBoundariesSupplementsPart3Data) },
  ]),
  'sat-agreement': written([
    { title: 'Finding the True Subject', load: () => import('./sat-rw-agreement-part1').then((m) => m.satRwAgreementPart1Data) },
    { title: 'Subjects That Hide Their Number', load: () => import('./sat-rw-agreement-part2').then((m) => m.satRwAgreementPart2Data) },
    { title: 'Pronouns That Match Their Nouns', load: () => import('./sat-rw-agreement-part3').then((m) => m.satRwAgreementPart3Data) },
  ]),
  'sat-verbs-modifiers-parallelism': written([
    { title: 'Verb Tense and Complete Sentences', load: () => import('./sat-rw-verbs-modifiers-parallelism-part1').then((m) => m.satRwVerbsModifiersParallelismPart1Data) },
    { title: 'Modifiers and Parallel Structure', load: () => import('./sat-rw-verbs-modifiers-parallelism-part2').then((m) => m.satRwVerbsModifiersParallelismPart2Data) },
    { title: 'Comparisons, Possessives and Look-Alike Words', load: () => import('./sat-rw-verbs-modifiers-parallelism-part3').then((m) => m.satRwVerbsModifiersParallelismPart3Data) },
  ]),
}
