/**
 * Lessons of the SAT Advanced Math topics cut to one-hour lessons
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

/** Rational expressions: the old Part 5, cut in two. */
const RATIONAL_SECOND = new Set(['pf5-text4', 'pf5-quiz4', 'pf5-text5', 'pf5-quiz5', 'pf5-summary'])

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
    { title: 'Piecewise & Absolute Value Functions', load: fn(4) },
    { title: 'Reading Graphs: Rate of Change & Extremes', load: fn(5) },
  ]),
}
