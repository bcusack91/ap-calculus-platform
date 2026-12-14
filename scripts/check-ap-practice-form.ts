/**
 * Validate one AP full-length practice-exam form against the May 2027 exam
 * blueprint before it is registered (or after, as a regression check).
 *
 *   npx tsx scripts/check-ap-practice-form.ts <examKey> <form>
 *   npx tsx scripts/check-ap-practice-form.ts <examKey> --file <path/to/config.ts>
 *
 * examKey: ap-chem | ap-bio | ap-physics1 | ap-physics2 | ap-calcab | ap-calcbc | ap-precalc | ap-stats (the
 * courses with a blueprint below). --file checks a config that is not registered yet (the
 * module must export `config: FullLengthExamConfig`).
 *
 * Checks (FAIL = must fix, exit code 1; WARN = review):
 * - Sections: ids, item counts, minutes, score weights, total time; the
 *   calculator parts the runner splits (Calculus) fit.
 * - MCQ items: 4 options, distinct and non-empty, a key in range, an
 *   explanation, a `topic` that is one of the course's CED unit slugs.
 * - CED unit weighting: each unit's MCQ count inside the CED range for this
 *   section length (FAIL outside floor(lo × n) … ceil(hi × n); for Calculus,
 *   WARN when the exact share count / n is outside lo … hi).
 * - Answer-length balance: the key is strictly the longest option in 18–32%
 *   of MCQs and strictly the shortest in 18–32% (same measure as
 *   scripts/audit-answer-length-tell.ts: raw string length).
 * - Stimulus share: MCQs carrying a stimulus, against the course target;
 *   items sharing a stimulus must be consecutive (a set).
 * - FRQ: count, type 'saq', every part with an itemized rubric (one
 *   RubricPoint = one point, which is how the runner and grader score),
 *   unique rubric ids per part, the point total per question, a sample
 *   response.
 * - Overlap: no MCQ stem or FRQ prompt repeated inside the form, or shared
 *   (exactly or near-exactly) with the course's other registered forms, its
 *   exit-quiz pool, its diagnostic bank(s) or its FRQ bank.
 * - Off-exam terms from the Phase 1 trim (ap-phase1-pipeline/trim/<course>/TRIM.md): WARN.
 */
import fs from 'fs'
import path from 'path'
import ts from 'typescript'
import type { ExamItem, FullLengthExamConfig, MCQItem, SAQItem } from '../src/components/FullLengthPracticeExam'
import { AP_PRACTICE_EXAMS, apPracticeForm, apPracticeForms } from '../src/lib/ap-practice-exams'
import { AP_EXAM_TOOLS, buildStages } from '../src/lib/ap-practice-runner'
import { AP_DIAG_V2_BANKS } from '../src/lib/ap-diagnostic-v2/banks'

interface UnitSpec { slug: string; lo: number; hi: number }
interface FrqSpec { points: number[]; note?: string }
interface CourseSpec {
  name: string
  mcq: { count: number; minutes: number; weight: number }
  frq: { count: number; minutes: number; weight: number } & FrqSpec
  units: UnitSpec[]
  /** Minimum share of MCQs with a stimulus (WARN below). */
  stimulusMin: number
  /** Files to check for overlap (repo-relative). Missing files are skipped. */
  overlap: string[]
  /** Case-insensitive patterns for content the Phase 1 trim removed (WARN). */
  offExam: RegExp[]
  /** Diagnostic v2 banks (course slugs) to compare against; defaults to the exam's own course. */
  v2Banks?: string[]
  /**
   * WARN when a unit's exact share (count / n) is outside lo … hi even though the count is inside
   * the rounded band. Only for courses whose CED ranges can all be met at once (Calculus); the
   * Chemistry ranges, for example, sum to under 100%.
   */
  exactShares?: boolean
}

const SPECS: Record<string, CourseSpec> = {
  'ap-chem': {
    name: 'AP Chemistry',
    mcq: { count: 60, minutes: 90, weight: 50 },
    frq: { count: 7, minutes: 105, weight: 50, points: [10, 10, 10, 4, 4, 4, 4] },
    units: [
      { slug: 'unit-1-atomic-structure', lo: 0.07, hi: 0.09 },
      { slug: 'unit-2-molecular-ionic-structure', lo: 0.07, hi: 0.09 },
      { slug: 'unit-3-intermolecular-forces', lo: 0.18, hi: 0.22 },
      { slug: 'unit-4-chemical-reactions', lo: 0.07, hi: 0.09 },
      { slug: 'unit-5-kinetics', lo: 0.07, hi: 0.09 },
      { slug: 'unit-6-thermodynamics', lo: 0.07, hi: 0.09 },
      { slug: 'unit-7-equilibrium', lo: 0.07, hi: 0.09 },
      { slug: 'unit-8-acids-bases', lo: 0.11, hi: 0.15 },
      { slug: 'unit-9-applications-thermodynamics', lo: 0.07, hi: 0.09 },
    ],
    stimulusMin: 0.3,
    overlap: ['src/data/exit-quizzes/ap-chemistry.ts', 'src/data/ap-chemistry-diagnostic.ts', 'src/data/ap-chem-frq/questions.ts'],
    offExam: [/molality/i, /colligative/i, /clausius/i, /phase diagram/i, /root[- ]mean[- ]square|\brms\b/i, /sp\^?3d/i, /lewis acid|lewis base/i, /bomb calorimet/i, /nernst/i, /fuel cell/i, /RT\s*\\?ln\s*Q/i, /\\Delta S_\{?surr/i, /Arrhenius equation/i],
  },
  'ap-bio': {
    name: 'AP Biology',
    mcq: { count: 60, minutes: 90, weight: 50 },
    frq: { count: 6, minutes: 90, weight: 50, points: [9, 9, 4, 4, 4, 4] },
    units: [
      { slug: 'unit-1-chemistry-of-life', lo: 0.08, hi: 0.11 },
      { slug: 'unit-2-cell-structure', lo: 0.1, hi: 0.13 },
      { slug: 'unit-3-cellular-energetics', lo: 0.12, hi: 0.16 },
      { slug: 'unit-4-cell-communication-cell-cycle', lo: 0.1, hi: 0.15 },
      { slug: 'unit-5-heredity', lo: 0.08, hi: 0.11 },
      { slug: 'unit-6-gene-expression-regulation', lo: 0.12, hi: 0.16 },
      { slug: 'unit-7-natural-selection', lo: 0.13, hi: 0.2 },
      { slug: 'unit-8-ecology', lo: 0.1, hi: 0.15 },
    ],
    stimulusMin: 0.45,
    overlap: ['src/data/exit-quizzes/ap-biology.ts', 'src/data/ap-biology-diagnostic.ts', 'src/data/ap-bio-frq/questions.ts'],
    offExam: [/\bK_?m\b/, /\bV_?max\b/i, /\bC4\b|\bCAM plant/i, /r-selected|K-selected/i, /survivorship curve/i, /ecological succession|primary succession|secondary succession/i, /Cori cycle/i, /coefficient of coincidence/i, /\bPFK\b|aldolase/i],
  },
  'ap-physics1': {
    name: 'AP Physics 1',
    mcq: { count: 42, minutes: 85, weight: 50 },
    // Per-question points are not printed in the 2027 exam overview (AP-2027-FORMATS.md: UNCONFIRMED, commonly 10/12/10/8).
    frq: { count: 4, minutes: 95, weight: 50, points: [10, 12, 10, 8], note: 'per-question points UNCONFIRMED (10/12/10/8)' },
    units: [
      { slug: 'unit-1-kinematics', lo: 0.1, hi: 0.15 },
      { slug: 'unit-2-force-translational-dynamics', lo: 0.18, hi: 0.23 },
      { slug: 'unit-3-work-energy-power', lo: 0.18, hi: 0.23 },
      { slug: 'unit-4-linear-momentum', lo: 0.1, hi: 0.15 },
      { slug: 'unit-5-torque-rotational-dynamics', lo: 0.1, hi: 0.15 },
      { slug: 'unit-6-rotational-energy-momentum', lo: 0.05, hi: 0.08 },
      { slug: 'unit-7-oscillations', lo: 0.05, hi: 0.08 },
      { slug: 'unit-8-fluids', lo: 0.1, hi: 0.15 },
    ],
    stimulusMin: 0.4,
    overlap: ['src/data/exit-quizzes/ap-physics-1.ts', 'src/data/ap-physics-1-diagnostic.ts', 'src/data/ap-physics-1-frq/questions.ts'],
    offExam: [/electric (field|charge|circuit)|coulomb/i, /thermodynamic|entropy/i, /\bk_?\{?eff\}?\b/i, /moment of inertia tensor/i],
  },
  'ap-physics2': {
    name: 'AP Physics 2',
    // May 2027 (AP Central exam page, checked 2026-12-14): 42 MCQ / 85 min / 50%; 4 FRQ / 95 min / 50%, one each of
    // mathematical routines, translation between representations, experimental design and analysis, and
    // qualitative/quantitative translation. Per-question points are not printed; the site uses 10/12/10/8 as for Physics 1.
    mcq: { count: 42, minutes: 85, weight: 50 },
    frq: { count: 4, minutes: 95, weight: 50, points: [10, 12, 10, 8], note: 'per-question points UNCONFIRMED (10/12/10/8)' },
    // CED exam weighting (Units 9–15). The slugs are form 1's (unit-1-waves-sound is CED Unit 14, unit-2 is Unit 9, …).
    units: [
      { slug: 'unit-2-thermodynamics', lo: 0.15, hi: 0.18 }, // U9
      { slug: 'unit-3-electric-forces-fields-potential', lo: 0.15, hi: 0.18 }, // U10
      { slug: 'unit-4-dc-circuits', lo: 0.15, hi: 0.18 }, // U11
      { slug: 'unit-5-magnetism-induction', lo: 0.12, hi: 0.15 }, // U12
      { slug: 'unit-6-optics-waves', lo: 0.12, hi: 0.15 }, // U13 Geometric Optics
      { slug: 'unit-1-waves-sound', lo: 0.12, hi: 0.15 }, // U14 Waves, Sound, and Physical Optics
      { slug: 'unit-7-modern-physics', lo: 0.12, hi: 0.15 }, // U15
    ],
    stimulusMin: 0.4,
    overlap: ['src/data/exit-quizzes/ap-physics-2.ts', 'src/data/ap-physics-2-diagnostic.ts', 'src/data/ap-physics-2-frq/questions.ts', 'src/data/ap-physics2-daily-question.ts'],
    // Fluids moved to Physics 1 in the 2024-25 redesign; calculus-based E&M and relativity are not in the CED.
    offExam: [/buoyan|bernoulli|continuity equation/i, /gauss'?s law/i, /\binductor|inductance/i, /amp[eè]re'?s law|biot/i, /time dilation|length contraction|lorentz factor/i, /schr[oö]dinger/i],
  },
  'ap-calcab': {
    name: 'AP Calculus AB',
    mcq: { count: 42, minutes: 100, weight: 50 },
    frq: { count: 6, minutes: 90, weight: 50, points: [9, 9, 9, 9, 9, 9] },
    units: [
      // AB CED (2026–27) exam weighting for the May 2027 exam.
      { slug: 'unit-1-limits-continuity', lo: 0.1, hi: 0.15 },
      { slug: 'unit-2-differentiation-definition', lo: 0.1, hi: 0.15 },
      { slug: 'unit-3-composite-implicit-inverse', lo: 0.05, hi: 0.1 },
      { slug: 'unit-4-contextual-applications-differentiation', lo: 0.1, hi: 0.15 },
      { slug: 'unit-5-analytical-applications-differentiation', lo: 0.15, hi: 0.2 },
      { slug: 'unit-6-integration-accumulation', lo: 0.15, hi: 0.2 },
      { slug: 'unit-7-differential-equations', lo: 0.05, hi: 0.1 },
      { slug: 'unit-8-applications-integration', lo: 0.1, hi: 0.15 },
    ],
    stimulusMin: 0.2,
    exactShares: true,
    overlap: ['src/data/exit-quizzes/ap-calculus-ab.ts', 'src/data/ap-calculus-ab-diagnostic.ts', 'src/data/ap-calc-ab-frq/questions.ts'],
    offExam: [/integration by parts/i, /shell method|cylindrical shell/i, /newton'?s method/i, /euler'?s method/i, /logistic/i, /partial fraction/i, /improper integral/i, /\bseries\b|taylor|maclaurin/i, /polar|parametric/i],
  },
  'ap-calcbc': {
    name: 'AP Calculus BC',
    mcq: { count: 42, minutes: 100, weight: 50 },
    frq: { count: 6, minutes: 90, weight: 50, points: [9, 9, 9, 9, 9, 9] },
    // BC CED (2026–27) exam weighting for the May 2027 exam (Units 1–8 at their BC weights, plus 9 and 10).
    // With 42 MCQs the only counts inside every exact range are 3/3/3/3/5/7/3/3/5/7.
    units: [
      { slug: 'unit-1-limits-continuity', lo: 0.05, hi: 0.1 },
      { slug: 'unit-2-differentiation-definition', lo: 0.05, hi: 0.1 },
      { slug: 'unit-3-composite-implicit-inverse', lo: 0.05, hi: 0.1 },
      { slug: 'unit-4-contextual-applications-differentiation', lo: 0.05, hi: 0.1 },
      { slug: 'unit-5-analytical-applications-differentiation', lo: 0.1, hi: 0.15 },
      { slug: 'unit-6-integration-accumulation', lo: 0.15, hi: 0.2 },
      { slug: 'unit-7-differential-equations', lo: 0.05, hi: 0.1 },
      { slug: 'unit-8-applications-integration', lo: 0.05, hi: 0.1 },
      { slug: 'unit-9-parametric-polar-vector', lo: 0.1, hi: 0.15 },
      { slug: 'unit-10-infinite-series', lo: 0.15, hi: 0.2 },
    ],
    stimulusMin: 0.2,
    exactShares: true,
    // BC students also see the AB surfaces, so AB forms, pool, diagnostics and FRQ bank count too.
    overlap: [
      'src/data/exit-quizzes/ap-calculus-bc.ts',
      'src/data/ap-calculus-bc-diagnostic.ts',
      'src/data/ap-calc-bc-frq/questions.ts',
      'src/data/exit-quizzes/ap-calculus-ab.ts',
      'src/data/ap-calculus-ab-diagnostic.ts',
      'src/data/ap-calc-ab-frq/questions.ts',
      'src/data/ap-calcab-practice/mcqs.ts',
      'src/data/ap-calcab-practice/frqs.ts',
      'src/data/ap-calcab-practice/form-2/mcqs.ts',
      'src/data/ap-calcab-practice/form-2/frqs.ts',
      'src/data/ap-calcab-practice/form-3/mcqs.ts',
      'src/data/ap-calcab-practice/form-3/frqs.ts',
    ],
    v2Banks: ['ap-calculus-bc'], // the BC v2 bank contains the AB v2 bank
    // BC trim (ap-phase1-pipeline/trim/ap-calculus-bc/TRIM.md): not in the CED.
    offExam: [/surface area/i, /root test/i, /\b(sinh|cosh|tanh)\b/i, /trig(onometric)? substitution/i, /unit (tangent|normal)|curvature/i, /monotone convergence/i, /epsilon|\\varepsilon/i, /dirichlet/i, /runge|heun/i, /shell method|cylindrical shell/i, /newton'?s method/i],
  },
  'ap-precalc': {
    name: 'AP Precalculus',
    // May 2027 (AP-2027-FORMATS.md): 42 MCQ / 105 min = 62.5% (Part A 29 no-calc 65 min, Part B 13
    // graphing-calc 40 min; AP_EXAM_TOOLS['ap-precalc'] splits them); 4 FRQ / 70 min = 37.5%, 6 pts each,
    // in the Q1 Function Concepts / Q2 Non-Periodic / Q3 Periodic / Q4 Symbolic roles. 4 answer choices.
    mcq: { count: 42, minutes: 105, weight: 62.5 },
    frq: { count: 4, minutes: 70, weight: 37.5, points: [6, 6, 6, 6] },
    // CED exam weighting; Unit 4 (parameters, vectors, matrices) is not assessed.
    units: [
      { slug: 'polynomial-rational-functions', lo: 0.3, hi: 0.4 },
      { slug: 'exponential-logarithmic', lo: 0.27, hi: 0.4 },
      { slug: 'trigonometric-functions', lo: 0.3, hi: 0.35 },
    ],
    stimulusMin: 0.2,
    // The competitive bank is shared with the non-AP course, so its stems count too.
    overlap: ['src/data/exit-quizzes/ap-precalculus.ts', 'src/data/ap-precalculus-diagnostic.ts', 'src/data/ap-precalc-frq/questions.ts', 'src/data/competitive-questions/precalc-bank.ts'],
    // Owner rule "not on the exam = not in the program" (precalc-final PLAN.md): Unit 4, Law of Sines,
    // series sums, calculus, Descartes'/Rational Root, half-angle, lemniscates, finance formulas.
    offExam: [/\bvector/i, /\bmatri(x|ces)\b/i, /parametric/i, /\bconic|ellipse|hyperbola/i, /law of (sines|cosines)/i, /half[- ]angle/i, /descartes/i, /rational root/i, /\bseries\b|sigma notation|\\sum/i, /lemniscate|archimed/i, /derivative|integral/i, /remainder theorem/i, /effective annual|\bAPY\b|rule of 72/i],
  },
  'ap-stats': {
    name: 'AP Statistics',
    // May 2027 (revised 2026–27 course, AP Central exam page): 42 MCQ, 4 choices, 90 min = 50%;
    // 4 FRQ, 90 min = 50%, 10 points each (Q1 Practices 1–2, Q2 Practices 3–4, Q3 Inference,
    // Q4 Practices 2–4). Two 3-question sets (probability/distributions and regression).
    mcq: { count: 42, minutes: 90, weight: 50 },
    frq: { count: 4, minutes: 90, weight: 50, points: [10, 10, 10, 10] },
    // Revised CED exam weighting (five units).
    units: [
      { slug: 'unit-1-one-variable-data-collecting-data', lo: 0.2, hi: 0.3 },
      { slug: 'unit-2-probability-distributions', lo: 0.15, hi: 0.25 },
      { slug: 'unit-3-inference-proportions', lo: 0.15, hi: 0.25 },
      { slug: 'unit-4-inference-means', lo: 0.1, hi: 0.2 },
      { slug: 'unit-5-regression-analysis', lo: 0.1, hi: 0.2 },
    ],
    stimulusMin: 0.3,
    exactShares: true,
    overlap: [
      'src/data/exit-quizzes/ap-statistics.ts',
      'src/data/ap-statistics-diagnostic.ts',
      'src/data/ap-stats-frq/questions.ts',
      'src/data/competitive-questions/ap-statistics-bank.ts',
      'src/data/ap-stats-daily-question.ts',
    ],
    // Removed in the 2026–27 revision: departures from linearity/transformations, combining random
    // variables, the geometric distribution, chi-square goodness-of-fit, inference for slope (and
    // outliers/leverage/influential points in regression).
    offExam: [
      /geometric (distribution|random variable|setting|model)/i,
      /goodness[- ]of[- ]fit/i,
      /transform\w* (to|for) linearity|log(arithmic)? transform|re-?express/i,
      /(sum|difference|combination) of (two )?(independent )?random variables|\\mu_\{?[A-Z] ?[+-] ?[A-Z]\}?/i,
      /inference for (the )?slope|standard error of the slope|\\beta_?\{?1|slope of the population regression/i,
      /influential|leverage/i,
    ],
  },
}

/* ------------------------------------------------------------------ */

const fails: string[] = []
const warns: string[] = []
const fail = (m: string) => fails.push(m)
const warn = (m: string) => warns.push(m)
const pct = (x: number) => `${Math.round(x * 1000) / 10}%`

/** Lowercase letters and digits only, so formatting never hides a repeat. */
const norm = (s: string) => s.toLowerCase().replace(/\$[^$]*\$/g, (m) => m.replace(/\s+/g, '')).replace(/[^a-z0-9]+/g, ' ').trim()
const trigrams = (s: string) => {
  const w = norm(s).split(' ').filter(Boolean)
  const out = new Set<string>()
  for (let i = 0; i + 2 < w.length; i++) out.add(`${w[i]} ${w[i + 1]} ${w[i + 2]}`)
  return out
}
function similarity(a: Set<string>, b: Set<string>): number {
  if (!a.size || !b.size) return 0
  let inter = 0
  for (const x of a) if (b.has(x)) inter++
  return inter / Math.min(a.size, b.size)
}

/** Every question/prompt/stimulus string literal in a file (AST, so module-local pools count too). */
function textsInFile(file: string): string[] {
  const src = ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true)
  const out: string[] = []
  const visit = (node: ts.Node) => {
    if (ts.isPropertyAssignment(node) && ts.isIdentifier(node.name) && ['question', 'prompt', 'stimulus'].includes(node.name.text)) {
      const v = node.initializer
      if (ts.isStringLiteral(v) || ts.isNoSubstitutionTemplateLiteral(v)) out.push(v.text)
      else if (ts.isTemplateExpression(v)) out.push(v.head.text + v.templateSpans.map((s) => s.literal.text).join(' '))
    }
    ts.forEachChild(node, visit)
  }
  visit(src)
  return out
}
function filesUnder(p: string, courseHint: string): string[] {
  if (!fs.existsSync(p)) return []
  if (fs.statSync(p).isFile()) return [p]
  return fs
    .readdirSync(p, { recursive: true, withFileTypes: false })
    .map(String)
    .filter((f) => f.endsWith('.ts') && f.includes(courseHint))
    .map((f) => path.join(p, f))
}

const mcqText = (q: MCQItem) => `${q.stimulus ?? ''} ${q.question}`
const saqText = (q: SAQItem) => `${q.prompt ?? q.stimulus ?? ''} ${q.parts.map((p) => p.question ?? p.prompt ?? '').join(' ')}`

/* ------------------------------------------------------------------ */

async function main() {
  const [examKey, second, third] = process.argv.slice(2)
  const spec = SPECS[examKey]
  if (!spec || !(examKey in AP_PRACTICE_EXAMS)) {
    console.error(`Usage: npx tsx scripts/check-ap-practice-form.ts <${Object.keys(SPECS).join('|')}> <form> | --file <config.ts>`)
    process.exit(2)
  }
  let config: FullLengthExamConfig
  let label: string
  let thisForm: number | null = null
  if (second === '--file') {
    if (!third) throw new Error('--file needs a path')
    const mod = await import(path.resolve(third))
    config = mod.config
    label = third
  } else {
    thisForm = Number(second ?? 1)
    const f = apPracticeForm(examKey, thisForm)
    if (!f) throw new Error(`${examKey} has no form ${second}`)
    config = await f.load()
    label = `${examKey} form ${thisForm}`
  }
  console.log(`Checking ${spec.name} — ${label}`)

  /* Sections */
  const ids = config.sections.map((s) => s.id)
  if (ids.join(',') !== 'mcq,frq') fail(`sections must be [mcq, frq], got [${ids.join(', ')}]`)
  const mcqSec = config.sections.find((s) => s.id === 'mcq')
  const frqSec = config.sections.find((s) => s.id === 'frq')
  for (const [sec, want, name] of [[mcqSec, spec.mcq, 'mcq'], [frqSec, spec.frq, 'frq']] as const) {
    if (!sec) continue
    if (sec.items.length !== want.count) fail(`${name}: ${sec.items.length} items, the exam has ${want.count}`)
    if (sec.timeLimitMinutes !== want.minutes) fail(`${name}: ${sec.timeLimitMinutes} min, the exam has ${want.minutes}`)
    if (sec.weight !== want.weight) fail(`${name}: weight ${sec.weight}, the exam has ${want.weight}`)
  }
  const total = config.sections.reduce((n, s) => n + s.timeLimitMinutes, 0)
  if (config.totalTimeMinutes !== total) fail(`totalTimeMinutes ${config.totalTimeMinutes} ≠ section sum ${total}`)
  const tools = AP_EXAM_TOOLS[examKey]
  if (tools?.parts) {
    const stages = buildStages(config.sections, tools)
    for (const [secId, parts] of Object.entries(tools.parts)) {
      const got = stages.filter((st) => config.sections[st.sectionIdx]?.id === secId)
      if (got.length !== parts.length) fail(`${secId}: runner could not split into ${parts.length} timed parts`)
      const partMin = parts.reduce((n, p) => n + p.minutes, 0)
      const sec = config.sections.find((s) => s.id === secId)
      if (sec && partMin !== sec.timeLimitMinutes) fail(`${secId}: parts total ${partMin} min ≠ section ${sec.timeLimitMinutes} min`)
    }
  }

  /* MCQ items */
  const mcqs = (mcqSec?.items ?? []).filter((i): i is MCQItem => i.type === 'mcq')
  if (mcqSec && mcqs.length !== mcqSec.items.length) fail('mcq: every Section I item must be type mcq')
  const unitSlugs = new Set(spec.units.map((u) => u.slug))
  let longest = 0
  let shortest = 0
  const keyPos = [0, 0, 0, 0]
  mcqs.forEach((q, i) => {
    const n = `MCQ ${i + 1}`
    if (q.options.length !== 4) fail(`${n}: ${q.options.length} options (the exam has 4)`)
    if (q.options.some((o) => !o.trim())) fail(`${n}: an empty option`)
    if (new Set(q.options.map((o) => o.trim().toLowerCase().replace(/\s+/g, ' '))).size !== q.options.length) fail(`${n}: duplicate options`)
    if (!Number.isInteger(q.correctAnswer) || q.correctAnswer < 0 || q.correctAnswer >= q.options.length) fail(`${n}: key out of range`)
    if (!q.explanation?.trim()) fail(`${n}: no explanation`)
    if (!unitSlugs.has(q.topic)) fail(`${n}: topic "${q.topic}" is not a CED unit slug`)
    if (/all of the above|none of the above|both (a|b) and/i.test(q.options.join(' | '))) fail(`${n}: "all/none of the above"-style option`)
    const lens = q.options.map((o) => o.length)
    const k = lens[q.correctAnswer]
    const others = lens.filter((_, j) => j !== q.correctAnswer)
    if (others.every((l) => k > l)) longest++
    if (others.every((l) => k < l)) shortest++
    if (q.correctAnswer >= 0 && q.correctAnswer < 4) keyPos[q.correctAnswer]++
  })
  if (mcqs.length) {
    const lp = longest / mcqs.length
    const sp = shortest / mcqs.length
    const line = `key strictly longest ${pct(lp)}, strictly shortest ${pct(sp)}`
    if (lp < 0.18 || lp > 0.32 || sp < 0.18 || sp > 0.32) fail(`answer-length balance outside 18–32%: ${line}`)
    else console.log(`  length balance OK: ${line}`)
    console.log(`  key positions as authored A/B/C/D: ${keyPos.join('/')} (the runner reshuffles; informational)`)
  }

  /* Unit weighting */
  const byUnit = new Map<string, number>()
  for (const q of mcqs) byUnit.set(q.topic, (byUnit.get(q.topic) ?? 0) + 1)
  const n = mcqs.length
  for (const u of spec.units) {
    const got = byUnit.get(u.slug) ?? 0
    const lo = Math.floor(u.lo * n)
    const hi = Math.ceil(u.hi * n)
    const msg = `${u.slug}: ${got} (CED ${Math.round(u.lo * 100)}–${Math.round(u.hi * 100)}% → ${lo}–${hi} of ${n})`
    // The exact share (count / n inside lo…hi) is the target; the rounded band only fails.
    const exact = got >= u.lo * n - 1e-9 && got <= u.hi * n + 1e-9
    if (got < lo || got > hi) fail(`unit weighting ${msg}`)
    else if (!exact && spec.exactShares) warn(`unit weighting ${msg}: inside the rounded band but outside the exact ${Math.round(u.lo * 100)}–${Math.round(u.hi * 100)}% (${pct(got / n)})`)
    else console.log(`  unit ${msg}`)
  }

  /* Stimulus share and sets */
  const withStim = mcqs.filter((q) => q.stimulus?.trim())
  const share = n ? withStim.length / n : 0
  const sets = new Map<string, number[]>()
  mcqs.forEach((q, i) => {
    if (q.stimulus?.trim()) sets.set(norm(q.stimulus), [...(sets.get(norm(q.stimulus)) ?? []), i])
  })
  const shared = [...sets.values()].filter((ix) => ix.length > 1)
  for (const ix of shared) {
    if (ix.some((v, j) => j > 0 && v !== ix[j - 1] + 1)) fail(`stimulus set not consecutive: MCQ ${ix.map((v) => v + 1).join(', ')}`)
  }
  const shareLine = `stimulus share ${pct(share)} (${withStim.length}/${n}; target ≥ ${pct(spec.stimulusMin)}), ${shared.length} shared sets of sizes [${shared.map((s) => s.length).join(', ')}]`
  if (share < spec.stimulusMin) warn(shareLine)
  else console.log(`  ${shareLine}`)

  /* FRQ */
  const frqs = frqSec?.items ?? []
  frqs.forEach((item: ExamItem, i) => {
    const name = `FRQ ${i + 1}`
    if (item.type !== 'saq') {
      fail(`${name}: type ${item.type}; science and math FRQs are 'saq' items with lettered parts`)
      return
    }
    if (!(item.prompt ?? item.stimulus ?? '').trim()) warn(`${name}: no shared prompt`)
    let pts = 0
    item.parts.forEach((p, pi) => {
      const pn = `${name}(${p.letter ?? String.fromCharCode(97 + pi)})`
      if (!(p.question ?? p.prompt ?? '').trim()) fail(`${pn}: no part question`)
      if (!Array.isArray(p.rubric)) {
        fail(`${pn}: rubric is a summary string; use RubricPoint[] (one point each)`)
        return
      }
      if (!p.rubric.length) fail(`${pn}: empty rubric`)
      const rid = p.rubric.map((r) => r.id)
      if (new Set(rid).size !== rid.length) fail(`${pn}: duplicate rubric ids`)
      if (p.rubric.some((r) => !r.label?.trim() || !r.description?.trim())) fail(`${pn}: a rubric point without label/description`)
      pts += p.rubric.length
    })
    const want = spec.frq.points[i]
    if (want !== undefined && pts !== want) {
      const m = `${name}: ${pts} rubric points, the exam's question ${i + 1} is ${want}${spec.frq.note ? ` (${spec.frq.note})` : ''}`
      if (spec.frq.note) warn(m)
      else fail(m)
    }
  })
  const noSample = frqs.filter((f) => f.type === 'saq' && !f.sampleResponse?.trim()).length
  if (noSample) console.log(`  ${noSample}/${frqs.length} FRQs have no sampleResponse (optional; shown on the review page when present)`)
  console.log(`  FRQ points: [${frqs.map((it) => (it.type === 'saq' ? it.parts.reduce((s, p) => s + (Array.isArray(p.rubric) ? p.rubric.length : 0), 0) : '?')).join(', ')}] (exam [${spec.frq.points.join(', ')}])`)

  /* Overlap */
  const mine = [
    ...mcqs.map((q, i) => ({ id: `MCQ ${i + 1}`, text: q.question, stim: q.stimulus ?? '' })),
    ...frqs.filter((f): f is SAQItem => f.type === 'saq').map((f, i) => ({ id: `FRQ ${i + 1}`, text: saqText(f), stim: '' })),
  ]
  const seen = new Map<string, string>()
  for (const m of mine) {
    const k = norm(m.stim + ' ' + m.text)
    if (seen.has(k)) fail(`${m.id} repeats ${seen.get(k)} inside the form`)
    seen.set(k, m.id)
  }
  const corpus: { src: string; text: string }[] = []
  for (const other of apPracticeForms(examKey)) {
    if (other.form === thisForm) continue
    const c = await other.load()
    if (c === config) continue
    for (const sec of c.sections) for (const it of sec.items) {
      if (it.type === 'mcq') corpus.push({ src: `form ${other.form}`, text: mcqText(it) })
      else if (it.type === 'saq') corpus.push({ src: `form ${other.form}`, text: saqText(it) })
    }
  }
  const hint = examKey.replace(/^ap-/, '')
  const emptyFiles: string[] = []
  for (const p of spec.overlap) {
    for (const f of filesUnder(p, hint)) {
      const texts = textsInFile(f)
      if (!texts.length) emptyFiles.push(path.relative(process.cwd(), f))
      for (const text of texts) corpus.push({ src: path.relative(process.cwd(), f), text })
    }
  }
  if (emptyFiles.length) console.log(`  no literal items in ${emptyFiles.join(', ')} (it draws from a pool already compared)`)
  // Diagnostic v2 bank (items use stem/content, which textsInFile does not read): load it directly.
  for (const v2Slug of spec.v2Banks ?? [AP_PRACTICE_EXAMS[examKey].courseSlug]) {
    const v2 = (AP_DIAG_V2_BANKS as Record<string, (typeof AP_DIAG_V2_BANKS)[keyof typeof AP_DIAG_V2_BANKS] | undefined>)[v2Slug]
    if (!v2) continue
    const stim = new Map(v2.stimuli.map((x) => [x.id, x.content]))
    for (const it of v2.items) corpus.push({ src: `ap-diagnostic-v2/${v2.course}`, text: `${it.stimulusId ? stim.get(it.stimulusId) ?? '' : ''} ${it.stem}` })
  }
  const corpusExact = new Map<string, string>()
  const corpusGrams = corpus.map((c) => ({ ...c, grams: trigrams(c.text), key: norm(c.text) }))
  for (const c of corpusGrams) if (c.key.length > 20) corpusExact.set(c.key, c.src)
  let overlaps = 0
  for (const m of mine) {
    const k = norm(m.text)
    const exact = corpusExact.get(k)
    if (exact) {
      fail(`${m.id}: stem identical to an item in ${exact}`)
      overlaps++
      continue
    }
    const g = trigrams(m.stim + ' ' + m.text)
    if (g.size < 6) continue
    const hit = corpusGrams.find((c) => c.grams.size >= 6 && similarity(g, c.grams) >= 0.8)
    if (hit) {
      fail(`${m.id}: near-duplicate (≥80% shared word trigrams) of an item in ${hit.src}`)
      overlaps++
    }
  }
  console.log(`  overlap: ${overlaps} hits against ${corpus.length} items (${[...new Set(corpus.map((c) => c.src))].join(', ') || 'nothing to compare'})`)

  /* Off-exam terms */
  const all = [
    ...mcqs.map((q, i) => ({ id: `MCQ ${i + 1}`, text: `${q.stimulus ?? ''} ${q.question} ${q.options.join(' ')}` })),
    ...frqs.filter((f): f is SAQItem => f.type === 'saq').map((f, i) => ({ id: `FRQ ${i + 1}`, text: saqText(f) })),
  ]
  for (const t of all) for (const re of spec.offExam) if (re.test(t.text)) warn(`${t.id}: mentions ${re} (trimmed as off-exam; check ap-phase1-pipeline/trim/<course>/TRIM.md)`)

  /* Report */
  for (const w of warns) console.log(`WARN  ${w}`)
  for (const f of fails) console.log(`FAIL  ${f}`)
  console.log(fails.length ? `\n${fails.length} failure(s), ${warns.length} warning(s)` : `\nOK — 0 failures, ${warns.length} warning(s)`)
  process.exit(fails.length ? 1 : 0)
}

main().catch((e) => {
  console.error(e)
  process.exit(2)
})
