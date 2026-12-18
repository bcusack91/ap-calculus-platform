// Utility functions for competitive match gameplay

// Lazily load each question bank so a given competitive API route only pulls
// in the ~50KB bank it actually needs at runtime, instead of webpack bundling
// all ~2.3MB of banks into every route's cold-start graph. Each wrapper keeps
// the SAME name as the original named export so the dispatch maps and call
// sites resolve unchanged — callers just `await` the now-async getter.

import { shuffleArray, keepsAuthoredOrder } from '@/lib/shuffle-options'
import { rankTierForMMR } from '@/lib/competitive-ranks'
type BankQuestion = OptionQuestion
type AnyGetter = (...a: unknown[]) => BankQuestion[]
async function getQuestionSet(...args: unknown[]) { const m = await import('@/data/competitive-questions/reflection-refraction-bank'); return (m.getQuestionSet as unknown as AnyGetter)(...args) }
async function getDerivativeQuestions(count?: number, _topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/derivatives-bank'); return m.getDerivativeQuestions(count ?? 10) }
async function getLimitQuestions(count?: number, _topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/limits-bank'); return m.getLimitQuestions(count ?? 10) }
async function getIntegralQuestions(count?: number, _topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/integrals-bank'); return m.getIntegralQuestions(count ?? 10) }
async function getAlgebraQuestions(count?: number, _topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/algebra-bank'); return m.getAlgebraQuestions(count ?? 10) }
async function getAlgebra1Questions(count?: number, topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/algebra1-bank'); return m.getAlgebra1Questions(count ?? 10, topicSlug) }
async function getAlgebra2Questions(...args: unknown[]) { const m = await import('@/data/competitive-questions/algebra2-bank'); return (m.getAlgebra2Questions as unknown as AnyGetter)(...args) }
async function getUnlockedAlgebra2Subtopics(...args: unknown[]) { const m = await import('@/data/competitive-questions/algebra2-bank'); return (m.getUnlockedAlgebra2Subtopics as unknown as AnyGetter)(...args) }
async function getNegativeNumbersQuestions(count?: number, _topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/negative-numbers-bank'); return m.getNegativeNumbersQuestions(count ?? 10) }
async function getSatPunctuationQuestions(count?: number, _topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/sat-punctuation-bank'); return m.getSatPunctuationQuestions(count ?? 10) }
async function getSatPunctuationGeneralQuestions(count?: number, _topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/sat-punctuation-general-bank'); return m.getSatPunctuationGeneralQuestions(count ?? 10) }
async function getParametricQuestions(count?: number, _topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/parametric-equations-bank'); return m.getParametricQuestions(count ?? 10) }
async function getVectorQuestions(count?: number, _topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/vectors-bank'); return m.getVectorQuestions(count ?? 10) }
async function getPolarQuestions(count?: number, _topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/polar-coordinates-bank'); return m.getPolarQuestions(count ?? 10) }
async function getApBiologyQuestions(count?: number, topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/ap-biology-bank'); return m.getApBiologyQuestions(count ?? 10, topicSlug) }
async function getApChemistryQuestions(count?: number, topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/ap-chemistry-bank'); return m.getApChemistryQuestions(count ?? 10, topicSlug) }
async function getApPsychologyQuestions(count?: number, topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/ap-psychology-bank'); return m.getApPsychologyQuestions(count ?? 10, topicSlug) }
async function getApStatisticsQuestions(count?: number, topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/ap-statistics-bank'); return m.getApStatisticsQuestions(count ?? 10, topicSlug) }
async function getApPhysics1Questions(count?: number, topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/ap-physics1-bank'); return m.getApPhysics1Questions(count ?? 10, topicSlug) }
async function getSatMathQuestions(count?: number, _topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/sat-math-bank'); return m.getSatMathQuestions(count ?? 10) }
async function getSatReadingQuestions(count?: number, _topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/sat-reading-bank'); return m.getSatReadingQuestions(count ?? 10) }
// SAT Math — 4 area-filtered pools (draw only from that area of sat-math-bank)
async function getSatMathAlgebra(count?: number): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/sat-math-bank'); return m.getSatMathQuestions(count ?? 10, 'algebra') }
async function getSatMathAdvanced(count?: number): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/sat-math-bank'); return m.getSatMathQuestions(count ?? 10, 'advanced') }
async function getSatMathProblemSolving(count?: number): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/sat-math-bank'); return m.getSatMathQuestions(count ?? 10, 'problem-solving') }
async function getSatMathGeometry(count?: number): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/sat-math-bank'); return m.getSatMathQuestions(count ?? 10, 'geometry') }
// SAT Reading & Writing — mixed + 4 domain-filtered pools (sat-rw-bank)
async function getSatRwQuestions(count?: number, _topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/sat-rw-bank'); return m.getSatRwQuestions(count ?? 10) }
async function getSatRwInfoIdeas(count?: number): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/sat-rw-bank'); return m.getSatRwQuestions(count ?? 10, 'information-ideas') }
async function getSatRwCraftStructure(count?: number): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/sat-rw-bank'); return m.getSatRwQuestions(count ?? 10, 'craft-structure') }
async function getSatRwExpression(count?: number): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/sat-rw-bank'); return m.getSatRwQuestions(count ?? 10, 'expression') }
async function getSatRwConventions(count?: number): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/sat-rw-bank'); return m.getSatRwQuestions(count ?? 10, 'conventions') }
async function getActMathQuestions(count?: number, _topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/act-math-bank'); return m.getActMathQuestions(count ?? 10) }
async function getActScienceQuestions(count?: number, _topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/act-science-bank'); return m.getActScienceQuestions(count ?? 10) }
async function getOChemQuestions(count?: number, _topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/ochem-bank'); return m.getOChemQuestions(count ?? 10) }
async function getApPrecalcQuestions(count?: number, topicSlug?: string | readonly string[]): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/precalc-bank'); return m.getApPrecalcQuestions(count ?? 10, topicSlug) }
async function getGeometryQuestions(count?: number, topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/geometry-bank'); return m.getGeometryQuestions(count ?? 10, topicSlug) }
async function getApCalculusQuestions(count?: number, topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/ap-calculus-bank'); return m.getApCalculusQuestions(count ?? 10, topicSlug) }
async function getApPhysics2Questions(count?: number, topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/ap-physics2-bank'); return m.getApPhysics2Questions(count ?? 10, topicSlug) }
async function getApPhysicsCMechQuestions(count?: number, topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/ap-physics-c-mech-bank'); return m.getApPhysicsCMechQuestions(count ?? 10, topicSlug) }
async function getApPhysicsCEMQuestions(count?: number, topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/ap-physics-c-em-bank'); return m.getApPhysicsCEMQuestions(count ?? 10, topicSlug) }
async function getApCalculusBCQuestions(count?: number, topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/ap-calculus-bc-bank'); return m.getApCalculusBCQuestions(count ?? 10, topicSlug) }
async function getApHumanGeoQuestions(count?: number, topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/ap-human-geo-bank'); return m.getApHumanGeoQuestions(count ?? 10, topicSlug) }
async function getApUSGovQuestions(count?: number, topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/ap-us-gov-bank'); return m.getApUSGovQuestions(count ?? 10, topicSlug) }
async function getApWorldHistoryQuestions(count?: number, topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/ap-world-history-bank'); return m.getApWorldHistoryQuestions(count ?? 10, topicSlug) }
async function getApUSHistoryQuestions(count?: number, topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/ap-us-history-bank'); return m.getApUSHistoryQuestions(count ?? 10, topicSlug) }
async function getApMacroQuestions(count?: number, topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/ap-macro-bank'); return m.getApMacroQuestions(count ?? 10, topicSlug) }
async function getApMicroQuestions(count?: number, topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/ap-micro-bank'); return m.getApMicroQuestions(count ?? 10, topicSlug) }
async function getApAASQuestions(count?: number, topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/ap-african-american-studies-bank'); return m.getApAASQuestions(count ?? 10, topicSlug) }
async function getApEngLitQuestions(count?: number, topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/ap-english-lit-bank'); return m.getApEngLitQuestions(count ?? 10, topicSlug) }
async function getApEngLangQuestions(count?: number, topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/ap-english-lang-bank'); return m.getApEngLangQuestions(count ?? 10, topicSlug) }
async function getApAPESQuestions(count?: number, topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/ap-enviro-bank'); return m.getApAPESQuestions(count ?? 10, topicSlug) }
async function getApCSAQuestions(count?: number, topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/ap-csa-bank'); return m.getApCSAQuestions(count ?? 10, topicSlug) }
async function getApCSPQuestions(count?: number, topicSlug?: string): Promise<OptionQuestion[]> { const m = await import('@/data/competitive-questions/ap-csp-bank'); return m.getApCSPQuestions(count ?? 10, topicSlug) }

interface UnitCirclePosition {
  angle: number;
  x: number;
  y: number;
  label: string;
}

interface Question {
  id: number;
  type: 'find-angle' | 'find-coordinate';
  target: UnitCirclePosition;
  prompt: string;
  answerIndex: number; // Index in UNIT_CIRCLE_POSITIONS array
}

// Concrete shape shared by every bank's question (no index signature, so the
// banks' own question interfaces are structurally assignable — that's what lets
// the lazy getters return this without `as unknown` casts). Only the fields the
// dispatch actually reads are declared.
type OptionQuestion = {
  id?: number | string;
  question?: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
  difficulty?: unknown;
  topicSlug?: string;
  subtopic?: string;
}

export type MatchQuestion = {
  id: number;
  question?: string;
  options?: string[];
  correctAnswer?: number;
  answerIndex?: number;
  explanation?: string;
  difficulty?: unknown;
  type?: string;
  [key: string]: unknown;
}

// All 16 unit circle positions
export const UNIT_CIRCLE_POSITIONS: UnitCirclePosition[] = [
  { angle: 0, x: 1, y: 0, label: '0°' },
  { angle: 30, x: Math.sqrt(3)/2, y: 0.5, label: '30°' },
  { angle: 45, x: Math.sqrt(2)/2, y: Math.sqrt(2)/2, label: '45°' },
  { angle: 60, x: 0.5, y: Math.sqrt(3)/2, label: '60°' },
  { angle: 90, x: 0, y: 1, label: '90°' },
  { angle: 120, x: -0.5, y: Math.sqrt(3)/2, label: '120°' },
  { angle: 135, x: -Math.sqrt(2)/2, y: Math.sqrt(2)/2, label: '135°' },
  { angle: 150, x: -Math.sqrt(3)/2, y: 0.5, label: '150°' },
  { angle: 180, x: -1, y: 0, label: '180°' },
  { angle: 210, x: -Math.sqrt(3)/2, y: -0.5, label: '210°' },
  { angle: 225, x: -Math.sqrt(2)/2, y: -Math.sqrt(2)/2, label: '225°' },
  { angle: 240, x: -0.5, y: -Math.sqrt(3)/2, label: '240°' },
  { angle: 270, x: 0, y: -1, label: '270°' },
  { angle: 300, x: 0.5, y: -Math.sqrt(3)/2, label: '300°' },
  { angle: 315, x: Math.sqrt(2)/2, y: -Math.sqrt(2)/2, label: '315°' },
  { angle: 330, x: Math.sqrt(3)/2, y: -0.5, label: '330°' },
];

// Every slug that should serve the unit-circle click game. The live routes queue
// these matches under 'the-unit-circle'; 'unit-circle' is the historical bare
// form. Anything else falls back to cumulative MCQs (see generateMatchQuestions).
const UNIT_CIRCLE_SLUGS = new Set(['unit-circle', 'the-unit-circle']);

/**
 * Shuffle the options array of an MCQ question so the correct answer
 * doesn't always appear at the same index. Returns a new object with
 * shuffled options and an updated correctAnswer / answerIndex.
 */
function shuffleOptions(q: OptionQuestion) {
  // Options naming the item's own figure panels ('Figure 1'..'Figure 4') stay in order.
  if (keepsAuthoredOrder(q.options)) return { options: [...q.options], correctAnswer: q.correctAnswer, answerIndex: q.correctAnswer }
  const correctOption = q.options[q.correctAnswer]
  const shuffled = [...q.options]
  // Fisher-Yates shuffle
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  const newCorrectIndex = shuffled.indexOf(correctOption)
  return { options: shuffled, correctAnswer: newCorrectIndex, answerIndex: newCorrectIndex }
}

/**
 * Format coordinate for display with LaTeX
 */
function formatCoordinate(x: number, y: number): string {
  const formatValue = (val: number): string => {
    if (Math.abs(val) < 0.001) return '0';
    if (Math.abs(val - 1) < 0.001) return '1';
    if (Math.abs(val + 1) < 0.001) return '-1';
    if (Math.abs(val - 0.5) < 0.001) return '\\frac{1}{2}';
    if (Math.abs(val + 0.5) < 0.001) return '-\\frac{1}{2}';
    if (Math.abs(val - Math.sqrt(2)/2) < 0.01) return '\\frac{\\sqrt{2}}{2}';
    if (Math.abs(val + Math.sqrt(2)/2) < 0.01) return '-\\frac{\\sqrt{2}}{2}';
    if (Math.abs(val - Math.sqrt(3)/2) < 0.01) return '\\frac{\\sqrt{3}}{2}';
    if (Math.abs(val + Math.sqrt(3)/2) < 0.01) return '-\\frac{\\sqrt{3}}{2}';
    return val.toFixed(2);
  };

  return `\\left(${formatValue(x)}, ${formatValue(y)}\\right)`;
}

/**
 * Generate 10 random questions for a match
 * Ensures variety by mixing angle and coordinate questions
 */
/**
 * Generate 10 random questions for a match
 * Ensures variety by mixing angle and coordinate questions
 */
/**
 * Map curriculum lesson slugs (as stored in the Topic table and used by the
 * per-course competitive pages) onto the corresponding competitive bank
 * topicSlug. When a 1-to-1 mapping doesn't exist (e.g. a lesson that spans
 * several bank topics), use COURSE_GROUPING_LESSONS instead.
 */
const LESSON_TO_BANK_TOPIC: Record<string, string> = {}

/**
 * Lesson slug → course bank dispatch key. Used by the generic per-course
 * sub-topic router so any lesson slug for a covered course is routed to
 * its bank function (with the bank-topic alias from LESSON_TO_BANK_TOPIC).
 */
export const LESSON_TO_COURSE_BANK_KEY: Record<string, string> = {
  // Algebra 1 topic slugs
  'solving-linear-equations-algebra1': 'algebra-1',
  'graphing-linear-equations-algebra1': 'algebra-1',
  'linear-inequalities-algebra1': 'algebra-1',
  'solving-systems-algebra1': 'algebra-1',
  'exponent-rules-algebra1': 'algebra-1',
  'factoring-algebra1': 'algebra-1',
  'multiplying-polynomials-algebra1': 'algebra-1',
  'solving-quadratics-algebra1': 'algebra-1',
  'functions-basics-algebra1': 'algebra-1',
  'slope-intercept-form-algebra1': 'algebra-1',
  // Algebra 1 topic slugs (batch 2)
  'absolute-value-algebra1': 'algebra-1',
  'word-problems-linear-algebra1': 'algebra-1',
  'compound-absolute-value-inequalities-alg1': 'algebra-1',
  'graphing-systems-algebra1': 'algebra-1',
  'exponential-growth-decay-alg1': 'algebra-1',
  'polynomial-operations-algebra1': 'algebra-1',
  'simplifying-radicals-alg1': 'algebra-1',
  'quadratic-formula-detailed-algebra1': 'algebra-1',
  'completing-the-square': 'algebra-1',
  'graphing-quadratics-algebra1': 'algebra-1',
  'domain-range-algebra1': 'algebra-1',
  'domain-and-range': 'algebra-1',
  'arithmetic-geometric-sequences-alg1': 'algebra-1',
  'ratios-rates-algebra1': 'algebra-1',
  'proportions-algebra1': 'algebra-1',
  'percent-problems-algebra1': 'algebra-1',
  'radical-operations-algebra1': 'algebra-1',
  'simplifying-radicals-algebra1': 'algebra-1',
  'linear-regression-correlation-alg1': 'algebra-1',
  'mean-median-mode-algebra1': 'algebra-1',
  'box-plots': 'algebra-1',
  'outliers-in-data': 'algebra-1',
  // Geometry topic slugs
  'angle-relationships-geometry': 'geometry',
  'parallel-lines-transversals': 'geometry',
  'triangle-angle-sum': 'geometry',
  'pythagorean-theorem': 'geometry',
  'similar-triangles-geometry': 'geometry',
  'special-right-triangles': 'geometry',
  'properties-quadrilaterals': 'geometry',
  'polygon-angle-sums': 'geometry',
  'circle-basics-geometry': 'geometry',
  'trigonometric-ratios-geo': 'geometry',
  // AP Calc AB lesson aliases that need explicit course routing
  'second-derivative-test': 'ap-calculus-ab',
  'second-derivative-test-calcab': 'ap-calculus-ab',
  // Physics C
  'physics-c-1d-kinematics': 'ap-physics-c-mech',
  'physics-c-2d-kinematics': 'ap-physics-c-mech',
  'physics-c-potential-energy-curves': 'ap-physics-c-mech',
  'physics-c-variable-mass': 'ap-physics-c-mech',
  'physics-c-coulomb-law': 'ap-physics-c-em',
  'physics-c-electric-fields': 'ap-physics-c-em',
  'physics-c-conductors-equilibrium': 'ap-physics-c-em',
  'physics-c-potential-energy': 'ap-physics-c-em',
  'physics-c-capacitors': 'ap-physics-c-em',
  'physics-c-dielectrics': 'ap-physics-c-em',
  'physics-c-energy-density': 'ap-physics-c-em',
  'physics-c-power-circuits': 'ap-physics-c-em',
  'physics-c-faraday-induction': 'ap-physics-c-em',
  'physics-c-inductance-rl': 'ap-physics-c-em',
  // AP Bio
  'ap-bio-chemistry-of-life': 'ap-biology',
  'ap-bio-cell-structure-function': 'ap-biology',
  'ap-bio-membrane-transport': 'ap-biology',
  'ap-bio-cell-cycle-mitosis': 'ap-biology',
  'ap-bio-cell-communication': 'ap-biology',
  'ap-bio-cellular-energetics': 'ap-biology',
  'ap-bio-photosynthesis': 'ap-biology',
  'ap-bio-meiosis': 'ap-biology',
  'ap-bio-mendelian-genetics': 'ap-biology',
  'ap-bio-molecular-genetics': 'ap-biology',
  'ap-bio-gene-regulation': 'ap-biology',
  'ap-bio-natural-selection': 'ap-biology',
  'ap-bio-ecology-energy-flow': 'ap-biology',
  'ap-bio-population-ecology': 'ap-biology',
  'ap-bio-immune-system': 'ap-biology',
  'ap-bio-biotechnology': 'ap-biology',
  'ap-bio-experimental-design': 'ap-biology',
  'ap-bio-evolution-evidence': 'ap-biology',
  'ap-bio-ecology-interactions': 'ap-biology',
  'ap-bio-hardy-weinberg': 'ap-biology',
  'ap-bio-phylogenetics': 'ap-biology',
  'ap-bio-dna-technology': 'ap-biology',
  'ap-bio-viral-biology': 'ap-biology',
  'ap-bio-nervous-system': 'ap-biology',
  'ap-bio-endocrine-system': 'ap-biology',
  'ap-bio-animal-behavior': 'ap-biology',
  'ap-bio-chromosomal-inheritance': 'ap-biology',
  'ap-bio-origins-of-life': 'ap-biology',
  'ap-bio-biodiversity': 'ap-biology',
  'ap-bio-biogeochemical-cycles': 'ap-biology',
  'ap-bio-plant-structure': 'ap-biology',
  // AP US History
  'apush-native-societies-exploration': 'ap-us-history',
  'apush-colonial-america': 'ap-us-history',
  'apush-colonial-society-conflicts': 'ap-us-history',
  'apush-revolution-independence': 'ap-us-history',
  'apush-constitution-early-republic': 'ap-us-history',
  'apush-democracy-expansion': 'ap-us-history',
  'apush-reform-movements': 'ap-us-history',
  'apush-civil-war': 'ap-us-history',
  'apush-reconstruction': 'ap-us-history',
  'apush-gilded-age': 'ap-us-history',
  'apush-progressivism-wwi': 'ap-us-history',
  'apush-depression-wwii': 'ap-us-history',
  // AP US Gov
  'gov-constitutional-foundations': 'ap-us-gov',
  'gov-federalism': 'ap-us-gov',
  'gov-separation-of-powers': 'ap-us-gov',
  'gov-congress': 'ap-us-gov',
  'gov-presidency': 'ap-us-gov',
  'gov-judiciary': 'ap-us-gov',
  'gov-bureaucracy': 'ap-us-gov',
  'gov-civil-liberties': 'ap-us-gov',
  'gov-civil-rights': 'ap-us-gov',
  'gov-ideologies': 'ap-us-gov',
  'gov-public-opinion': 'ap-us-gov',
  'gov-voting-elections': 'ap-us-gov',
  'gov-parties-interest-groups': 'ap-us-gov',
  'gov-media-technology': 'ap-us-gov',
  // AP World History
  'wh-global-tapestry': 'ap-world-history',
  'wh-dar-al-islam': 'ap-world-history',
  'wh-silk-roads-mongols': 'ap-world-history',
  'wh-indian-ocean-trade': 'ap-world-history',
  'wh-americas-africa-1200': 'ap-world-history',
  'wh-land-based-empires': 'ap-world-history',
  'wh-islamic-empires': 'ap-world-history',
  'wh-east-asian-empires': 'ap-world-history',
  'wh-exploration-columbian-exchange': 'ap-world-history',
  'wh-maritime-empires-labor': 'ap-world-history',
  'wh-transoceanic': 'ap-world-history',
  'wh-enlightenment-political-revolutions': 'ap-world-history',
  'wh-revolutions': 'ap-world-history',
  'wh-industrial-revolution': 'ap-world-history',
  'wh-imperialism': 'ap-world-history',
  'wh-consequences-industrialization': 'ap-world-history',
  'wh-reform-migration': 'ap-world-history',
  // AP Human Geo
  'hg-intro-geography': 'ap-human-geo',
  'hg-spatial-concepts': 'ap-human-geo',
  'hg-population-growth': 'ap-human-geo',
  'hg-migration': 'ap-human-geo',
  'hg-population-distribution': 'ap-human-geo',
  'hg-culture-diffusion': 'ap-human-geo',
  'hg-language-religion': 'ap-human-geo',
  'hg-ethnicity-identity': 'ap-human-geo',
  'hg-political-geography': 'ap-human-geo',
  'hg-political-power': 'ap-human-geo',
  'hg-agricultural-origins': 'ap-human-geo',
  'hg-agricultural-practices': 'ap-human-geo',
  'hg-urbanization': 'ap-human-geo',
  'hg-urban-challenges': 'ap-human-geo',
  'hg-globalization-trade': 'ap-human-geo',
  'hg-industrialization': 'ap-human-geo',
  // AP Enviro
  'enviro-earth-systems': 'ap-enviro',
  'enviro-plate-tectonics': 'ap-enviro',
  'enviro-rock-cycle': 'ap-enviro',
  'enviro-soil': 'ap-enviro',
  'enviro-atmosphere': 'ap-enviro',
  'enviro-biodiversity': 'ap-enviro',
  'enviro-ecosystem-ecology': 'ap-enviro',
  'enviro-island-biogeography': 'ap-enviro',
  'enviro-biodiversity-loss': 'ap-enviro',
  'enviro-invasive-species': 'ap-enviro',
  'enviro-population-ecology': 'ap-enviro',
  'enviro-population-dynamics': 'ap-enviro',
  'enviro-human-population': 'ap-enviro',
  'enviro-agriculture': 'ap-enviro',
  'enviro-forestry': 'ap-enviro',
  'enviro-water-resources': 'ap-enviro',
  'enviro-water-pollution': 'ap-enviro',
  'enviro-fossil-fuels': 'ap-enviro',
  'enviro-nuclear-energy': 'ap-enviro',
  'enviro-renewable-energy': 'ap-enviro',
  'enviro-energy-conservation': 'ap-enviro',
  'enviro-climate-change': 'ap-enviro',
  'enviro-ozone-depletion': 'ap-enviro',
  'enviro-toxicology': 'ap-enviro',
  'enviro-environmental-law': 'ap-enviro',
  // AP English Lang
  'englang-intro-rhetoric': 'ap-english-lang',
  'englang-rhetorical-situation': 'ap-english-lang',
  'englang-rhetorical-situation-writing': 'ap-english-lang',
  'englang-claims-evidence': 'ap-english-lang',
  'englang-claims-evidence-reading': 'ap-english-lang',
  'englang-claims-evidence-writing': 'ap-english-lang',
  'englang-reasoning-org-reading': 'ap-english-lang',
  'englang-reasoning-org-writing': 'ap-english-lang',
  'englang-argument-structure': 'ap-english-lang',
  'englang-diction-syntax': 'ap-english-lang',
  'englang-style-reading': 'ap-english-lang',
  'englang-style-writing': 'ap-english-lang',
  'englang-tone-voice-analysis': 'ap-english-lang',
  'englang-ethos-pathos-logos': 'ap-english-lang',
  'englang-logical-fallacies': 'ap-english-lang',
  'englang-synthesis': 'ap-english-lang',
  'englang-synthesis-essay': 'ap-english-lang',
  'englang-developing-arguments': 'ap-english-lang',
  'englang-writing-for-audience': 'ap-english-lang',
  // AP English Lit
  'englit-short-fiction-1': 'ap-english-lit',
  'englit-short-fiction-2': 'ap-english-lit',
  'englit-short-fiction-3': 'ap-english-lit',
  'englit-poetry-1': 'ap-english-lit',
  'englit-poetic-structure-form': 'ap-english-lit',
  'englit-sound-devices': 'ap-english-lit',
  'englit-poetry-2': 'ap-english-lit',
  'englit-longer-fiction': 'ap-english-lit',
  'englit-dramatic-structure': 'ap-english-lit',
  'englit-longer-fiction-2': 'ap-english-lit',
  'englit-character-setting': 'ap-english-lit',
  'englit-narration-pov': 'ap-english-lit',
  'englit-narrative-complexity': 'ap-english-lit',
  'englit-narrative-perspective': 'ap-english-lit',
  'englit-figurative-language': 'ap-english-lit',
  'englit-tone-speaker': 'ap-english-lit',
  'englit-symbol-motif-fiction': 'ap-english-lit',
  'englit-plot-conflict-theme': 'ap-english-lit',
  'englit-social-commentary-drama': 'ap-english-lit',
  // AP Micro
  'micro-scarcity-marginal-analysis': 'ap-micro',
  'micro-supply-demand': 'ap-micro',
  'micro-demand-supply-equilibrium': 'ap-micro',
  'micro-elasticity': 'ap-micro',
  'micro-government-intervention': 'ap-micro',
  'micro-production-costs': 'ap-micro',
  'micro-perfect-competition': 'ap-micro',
  'micro-monopoly': 'ap-micro',
  'micro-monopolistic-oligopoly': 'ap-micro',
  'micro-labor-markets': 'ap-micro',
  'micro-factor-markets': 'ap-micro',
  'micro-externalities-public-goods': 'ap-micro',
  'micro-market-failure': 'ap-micro',
  // AP Macro
  'macro-scarcity-opportunity-cost': 'ap-macro',
  'macro-comparative-advantage': 'ap-macro',
  'macro-gdp-growth': 'ap-macro',
  'macro-unemployment-inflation': 'ap-macro',
  'macro-ad-as': 'ap-macro',
  'macro-multiplier-effect': 'ap-macro',
  'macro-phillips-curve': 'ap-macro',
  'macro-money-banking': 'ap-macro',
  'macro-monetary-policy': 'ap-macro',
  'macro-fiscal-policy': 'ap-macro',
  'macro-fiscal-policy-tools': 'ap-macro',
  'macro-open-economy': 'ap-macro',
  'macro-international-trade-finance': 'ap-macro',
  // AAS
  'aas-african-kingdoms': 'ap-african-american-studies',
  'aas-transatlantic-slave-trade': 'ap-african-american-studies',
  'aas-slavery-in-america': 'ap-african-american-studies',
  'aas-resistance-abolition': 'ap-african-american-studies',
  'aas-reconstruction-jim-crow': 'ap-african-american-studies',
  'aas-great-migration-harlem': 'ap-african-american-studies',
  'aas-wwi-wwii-era': 'ap-african-american-studies',
  'aas-civil-rights-movement': 'ap-african-american-studies',
  'aas-black-power-beyond': 'ap-african-american-studies',
  'aas-contemporary-issues': 'ap-african-american-studies',
  // AP Computer Science Principles
  'csp-creative-development': 'ap-csp',
  'csp-collaboration-development': 'ap-csp',
  'csp-data': 'ap-csp',
  'csp-binary-data': 'ap-csp',
  'csp-data-compression-analysis': 'ap-csp',
  'csp-algorithms': 'ap-csp',
  'csp-algorithms-programming': 'ap-csp',
  'csp-procedures-lists': 'ap-csp',
  'csp-variables-control': 'ap-csp',
  'csp-computing-systems-networks': 'ap-csp',
  'csp-internet-protocols': 'ap-csp',
  'csp-fault-tolerance-security': 'ap-csp',
  'csp-safe-computing': 'ap-csp',
  'csp-impact-of-computing': 'ap-csp',
  'csp-social-ethical-impacts': 'ap-csp',
}

/**
 * Course bank functions used by the generic sub-topic dispatcher. Each takes
 * (count, topicSlug?) and returns questions optionally filtered by topicSlug.
 */
const COURSE_SUB_TOPIC_BANKS: Record<string, (count: number, topicSlug?: string) => Promise<Array<{ topicSlug?: string } & OptionQuestion>>> = {
  'ap-physics-c-mech': getApPhysicsCMechQuestions,
  'ap-physics-c-em': getApPhysicsCEMQuestions,
  'ap-biology': getApBiologyQuestions,
  'ap-us-history': getApUSHistoryQuestions,
  'ap-us-gov': getApUSGovQuestions,
  'ap-world-history': getApWorldHistoryQuestions,
  'ap-human-geo': getApHumanGeoQuestions,
  'ap-enviro': getApAPESQuestions,
  'ap-english-lang': getApEngLangQuestions,
  'ap-english-lit': getApEngLitQuestions,
  'ap-micro': getApMicroQuestions,
  'ap-macro': getApMacroQuestions,
  'ap-african-american-studies': getApAASQuestions,
  'ap-csp': getApCSPQuestions,
}

/**
 * Lesson slug → bankless-topic course getter. For courses where the bank has
 * NO per-question topicSlug field (psychology, statistics), the lesson slug
 * routes to the whole-bank random-sample getter.
 */
const LESSON_TO_FULL_COURSE_BANK: Record<string, (count?: number) => Promise<OptionQuestion[]>> = {}
export const PSYCHOLOGY_LESSON_SLUGS = [
  'history-approaches-psychology', 'biological-bases-brain', 'genetics-behavior',
  'sensation-sensory-processing', 'perception-attention', 'classical-conditioning',
  'operant-conditioning', 'observational-learning-cognition', 'memory-encoding-storage',
  'retrieval-forgetting', 'thinking-problem-solving', 'language-intelligence',
  'prenatal-childhood-development', 'adolescence-adulthood', 'motivation-theories',
  'emotion-stress', 'personality-theories', 'psychological-disorders-overview',
  'mood-psychotic-disorders', 'treatment-therapy', 'social-influence-conformity',
  'attitudes-persuasion', 'group-behavior-prejudice',
]
export const STATISTICS_LESSON_SLUGS = [
  'types-data-sampling', 'displaying-distributions-graphs', 'describing-distributions',
  'measures-of-spread', 'measures-of-center', 'normal-distributions', 'sampling-methods',
  'observational-vs-experiments', 'experimental-design', 'bias-sampling-surveys',
  'basic-probability-rules', 'conditional-probability', 'independence',
  'discrete-random-variables', 'binomial-distribution',
  'continuous-random-variables', 'sampling-distributions', 'central-limit-theorem',
  'interpreting-ci', 'ci-proportions', 'ci-means', 'hypothesis-testing-framework',
  'type-errors', 'tests-proportions', 'tests-means', 'paired-data', 'chi-square-tests',
  'scatterplots-correlation', 'least-squares-regression', 'residuals-residual-plots',
  'coefficient-determination', 'mean-sd-random-variables',
  'sampling-distribution-sample-mean', 'sampling-distribution-sample-proportion',
  'two-sample-proportions', 'two-sample-means', 'chi-square-independence-homogeneity',
]
for (const s of PSYCHOLOGY_LESSON_SLUGS) LESSON_TO_FULL_COURSE_BANK[s] = getApPsychologyQuestions
for (const s of STATISTICS_LESSON_SLUGS) LESSON_TO_FULL_COURSE_BANK[s] = getApStatisticsQuestions

/**
 * Lesson slugs that are course/unit "buckets" rather than a single sub-topic.
 * For these, we sample from the entire course bank instead of strict
 * topic-equality filtering. The value is the course bank key.
 */
export const COURSE_GROUPING_LESSONS: Record<string, 'ap-calculus-ab' | 'ap-calculus-bc'> = {
  // ---- AP Calculus AB unit & exam-prep buckets
  'ap-exam-review-calcab': 'ap-calculus-ab',
  'calcab-applications-derivatives': 'ap-calculus-ab',
  'calcab-contextual-applications': 'ap-calculus-ab',
  'calcab-differential-equations': 'ap-calculus-ab',
  'calcab-differentiation-composite': 'ap-calculus-ab',
  'calcab-differentiation-fundamentals': 'ap-calculus-ab',
  'calcab-exam-prep': 'ap-calculus-ab',
  'calcab-integration-applications': 'ap-calculus-ab',
  'calcab-integration': 'ap-calculus-ab',
  'calcab-limits-continuity': 'ap-calculus-ab',
  'free-response-strategies-calcab': 'ap-calculus-ab',
  'limits': 'ap-calculus-ab',
  // ---- AP Calculus BC unit & exam-prep buckets
  'calcbc-advanced-de': 'ap-calculus-bc',
  'calcbc-advanced-integration': 'ap-calculus-bc',
  'calcbc-arc-length': 'ap-calculus-bc',
  'calcbc-exam-prep': 'ap-calculus-bc',
  'calcbc-parametric-polar-vector': 'ap-calculus-bc',
  'calcbc-sequences-series': 'ap-calculus-bc',
}

/**
 * AP lesson slugs (Topic rows that render a lesson) whose name matches no
 * topicSlug in their course's competitive bank. Without an entry here such a
 * slug misses every bank route and falls through to cumulative questions from
 * other subjects (an AP Precalculus "Complex Numbers" match served calculus
 * and optics items). Each entry names the course bank and the bank topic(s)
 * the lesson covers; a lesson spanning several bank topics lists them all.
 * tests/lib/ap-precalc-competitive.test.ts probes every AP fixture slug.
 *
 * AP Precalculus goes through getApPrecalcQuestions (precalc-bank.ts).
 * 'the-unit-circle' is left out on purpose: it serves the click-the-position
 * unit-circle game.
 */
type ApLessonBankCourse =
  | 'ap-precalculus' | 'ap-calculus-ab' | 'ap-calculus-bc' | 'ap-chemistry' | 'ap-biology' | 'ap-human-geo'
  | 'ap-us-gov' | 'ap-world-history' | 'ap-african-american-studies' | 'ap-english-lit'
  | 'ap-english-lang' | 'ap-enviro' | 'ap-csa' | 'ap-csp'
const AP_LESSON_BANK_GETTERS: Record<ApLessonBankCourse, (count: number) => Promise<Array<{ topicSlug?: string } & OptionQuestion>>> = {
  'ap-precalculus': getApPrecalcQuestions,
  'ap-calculus-ab': getApCalculusQuestions,
  'ap-calculus-bc': getApCalculusBCQuestions,
  'ap-chemistry': getApChemistryQuestions,
  'ap-biology': getApBiologyQuestions,
  'ap-human-geo': getApHumanGeoQuestions,
  'ap-us-gov': getApUSGovQuestions,
  'ap-world-history': getApWorldHistoryQuestions,
  'ap-african-american-studies': getApAASQuestions,
  'ap-english-lit': getApEngLitQuestions,
  'ap-english-lang': getApEngLangQuestions,
  'ap-enviro': getApAPESQuestions,
  'ap-csa': getApCSAQuestions,
  'ap-csp': getApCSPQuestions,
}
/** The 24 on-exam bank topics of the shared precalc bank (AP view), by CED unit. */
export const AP_PRECALC_BANK_TOPICS: readonly string[] = [
  // Unit 1
  'rates-of-change', 'polynomial-functions-end-behavior', 'polynomial-zeros-multiplicity',
  'complex-numbers-fundamental-theorem', 'polynomial-division', 'rational-functions-asymptotes',
  'transformations-of-functions', 'function-model-selection', 'piecewise-functions',
  // Unit 2
  'arithmetic-geometric-sequences', 'sequences-and-series', 'exponential-functions-growth-decay',
  'exponential-models-applications', 'composite-functions', 'inverse-functions',
  'logarithmic-functions-properties', 'natural-log-and-e', 'logarithmic-equations', 'logarithmic-models-semi-log',
  // Unit 3
  'trigonometric-ratios-unit-circle', 'graphs-of-sine-and-cosine', 'inverse-trig-functions',
  'trig-identities-pythagorean', 'polar-coordinates-graphs',
]
const lessonTopics = (course: ApLessonBankCourse, ...topics: string[]) => ({ course, topics })
export const AP_LESSON_BANK_TOPICS: Record<string, { course: ApLessonBankCourse; topics: string[] }> = {
  // ---- AP Precalculus (Units 1-3; Unit 4 bank topics are excluded from the AP view)
  // Canonical layout (ap-phase1-pipeline/precalc-final/PLAN.md, 2026-10-22):
  // 19 live Topic rows in the three CED units. Every live row lists the bank
  // topics of ITS OWN unit only; 'the-unit-circle' is the click-the-position
  // game. The 27 retired rows below 308 to a live row and route exactly like
  // it, so a stale link, saved match or teacher assignment naming one never
  // falls through to cumulative items from other subjects.
  // Unit 1: Polynomial and Rational Functions
  'rates-of-change-precalc': lessonTopics('ap-precalculus', 'rates-of-change'),
  'polynomial-functions-precalc': lessonTopics('ap-precalculus', 'polynomial-functions-end-behavior', 'polynomial-zeros-multiplicity'),
  'fundamental-theorem-algebra': lessonTopics('ap-precalculus', 'complex-numbers-fundamental-theorem', 'polynomial-zeros-multiplicity'),
  'polynomial-division-remainder-theorem': lessonTopics('ap-precalculus', 'polynomial-division'),
  'rational-functions-precalc': lessonTopics('ap-precalculus', 'rational-functions-asymptotes'),
  'transformations-precalc': lessonTopics('ap-precalculus', 'transformations-of-functions'),
  'function-modeling-precalc': lessonTopics('ap-precalculus', 'function-model-selection', 'piecewise-functions'),
  // Unit 2: Exponential and Logarithmic Functions
  'sequences-series-precalc': lessonTopics('ap-precalculus', 'arithmetic-geometric-sequences', 'sequences-and-series'),
  'exponential-functions-precalc': lessonTopics('ap-precalculus', 'exponential-functions-growth-decay', 'exponential-models-applications'),
  'function-composition-inverses-precalc': lessonTopics('ap-precalculus', 'composite-functions', 'inverse-functions'),
  'logarithmic-functions-precalc': lessonTopics('ap-precalculus', 'logarithmic-functions-properties', 'natural-log-and-e', 'logarithmic-equations'),
  'exponential-logarithmic-modeling-precalc': lessonTopics('ap-precalculus', 'exponential-models-applications', 'logarithmic-models-semi-log'),
  // Unit 3: Trigonometric and Polar Functions ('the-unit-circle' = game)
  'trigonometric-functions-precalc': lessonTopics('ap-precalculus', 'trigonometric-ratios-unit-circle', 'graphs-of-sine-and-cosine'),
  'graphing-trig-functions': lessonTopics('ap-precalculus', 'graphs-of-sine-and-cosine'),
  'inverse-trig-functions-precalc': lessonTopics('ap-precalculus', 'inverse-trig-functions'),
  'solving-trig-equations': lessonTopics('ap-precalculus', 'inverse-trig-functions', 'trig-identities-pythagorean'),
  'trigonometric-identities-precalc': lessonTopics('ap-precalculus', 'trig-identities-pythagorean'),
  'polar-coordinates-precalc': lessonTopics('ap-precalculus', 'polar-coordinates-graphs'),
  // Exam prep (Wave 3 lessons): the whole on-exam pool, listed explicitly.
  'precalc-frq-strategies': lessonTopics('ap-precalculus', ...AP_PRECALC_BANK_TOPICS),
  'precalc-exam-review': lessonTopics('ap-precalculus', ...AP_PRECALC_BANK_TOPICS),
  // Retired rows (308 target in the comment); same bank topics as the target.
  'function-transformations': lessonTopics('ap-precalculus', 'transformations-of-functions'), // -> transformations-precalc
  'transformations-functions-precalc': lessonTopics('ap-precalculus', 'transformations-of-functions'), // -> transformations-precalc
  'composite-inverse-functions': lessonTopics('ap-precalculus', 'composite-functions', 'inverse-functions'), // -> function-composition-inverses-precalc
  'piecewise-functions': lessonTopics('ap-precalculus', 'function-model-selection', 'piecewise-functions'), // -> function-modeling-precalc
  'rates-of-change': lessonTopics('ap-precalculus', 'rates-of-change'), // -> rates-of-change-precalc
  'sequences-arithmetic-geometric': lessonTopics('ap-precalculus', 'arithmetic-geometric-sequences', 'sequences-and-series'), // -> sequences-series-precalc
  'polynomial-functions-end-behavior': lessonTopics('ap-precalculus', 'polynomial-functions-end-behavior', 'polynomial-zeros-multiplicity'), // -> polynomial-functions-precalc
  'polynomial-functions-end-behavior-precalc': lessonTopics('ap-precalculus', 'polynomial-functions-end-behavior', 'polynomial-zeros-multiplicity'), // -> polynomial-functions-precalc
  'solving-polynomial-inequalities': lessonTopics('ap-precalculus', 'polynomial-functions-end-behavior', 'polynomial-zeros-multiplicity'), // -> polynomial-functions-precalc
  'rational-functions-asymptotes': lessonTopics('ap-precalculus', 'rational-functions-asymptotes'), // -> rational-functions-precalc
  'rational-functions-asymptotes-precalc': lessonTopics('ap-precalculus', 'rational-functions-asymptotes'), // -> rational-functions-precalc
  'solving-rational-inequalities': lessonTopics('ap-precalculus', 'rational-functions-asymptotes'), // -> rational-functions-precalc
  'complex-numbers': lessonTopics('ap-precalculus', 'complex-numbers-fundamental-theorem', 'polynomial-zeros-multiplicity'), // -> fundamental-theorem-algebra
  'exponential-functions-modeling-precalc': lessonTopics('ap-precalculus', 'exponential-functions-growth-decay', 'exponential-models-applications'), // -> exponential-functions-precalc
  'exponential-functions-growth-decay': lessonTopics('ap-precalculus', 'exponential-functions-growth-decay', 'exponential-models-applications'), // -> exponential-functions-precalc
  'logarithmic-exponential-models': lessonTopics('ap-precalculus', 'exponential-models-applications', 'logarithmic-models-semi-log'), // -> exponential-logarithmic-modeling-precalc
  'logarithmic-functions': lessonTopics('ap-precalculus', 'logarithmic-functions-properties', 'natural-log-and-e', 'logarithmic-equations'), // -> logarithmic-functions-precalc
  'logarithmic-functions-equations-precalc': lessonTopics('ap-precalculus', 'logarithmic-functions-properties', 'natural-log-and-e', 'logarithmic-equations'), // -> logarithmic-functions-precalc
  'solving-exponential-logarithmic-equations': lessonTopics('ap-precalculus', 'logarithmic-functions-properties', 'natural-log-and-e', 'logarithmic-equations'), // -> logarithmic-functions-precalc
  'degrees-and-radians': lessonTopics('ap-precalculus', 'trigonometric-ratios-unit-circle', 'graphs-of-sine-and-cosine'), // -> trigonometric-functions-precalc
  'negative-and-coterminal-angles': lessonTopics('ap-precalculus', 'trigonometric-ratios-unit-circle', 'graphs-of-sine-and-cosine'), // -> trigonometric-functions-precalc (was unmapped: served BC polar / limits)
  'unit-circle-radian-measure': lessonTopics('ap-precalculus', 'trigonometric-ratios-unit-circle'), // -> the-unit-circle (game); MCQ draw stays on the unit-circle pool
  'trigonometric-identities': lessonTopics('ap-precalculus', 'trig-identities-pythagorean'), // -> trigonometric-identities-precalc
  'sum-difference-identities': lessonTopics('ap-precalculus', 'trig-identities-pythagorean'), // -> trigonometric-identities-precalc
  'double-half-angle-identities': lessonTopics('ap-precalculus', 'trig-identities-pythagorean'), // -> trigonometric-identities-precalc
  'inverse-trig-functions': lessonTopics('ap-precalculus', 'inverse-trig-functions'), // -> inverse-trig-functions-precalc
  // 'polar-coordinates' is also the legacy calculus polar bank's category id
  // (mcqBanks below); the AP Precalculus topic wins.
  'polar-coordinates': lessonTopics('ap-precalculus', 'polar-coordinates-graphs'), // -> polar-coordinates-precalc
  // ---- AP Calculus AB
  'basic-differentiation-rules-calcab': lessonTopics('ap-calculus-ab', 'power-rule', 'product-rule', 'quotient-rule', 'derivatives-of-trig-functions'),
  'linearization-differentials-calcab': lessonTopics('ap-calculus-ab', 'linear-approximation'),
  'one-sided-limits': lessonTopics('ap-calculus-ab', 'estimating-limits-graphs', 'estimating-limits-tables'),
  'what-is-a-limit': lessonTopics('ap-calculus-ab', 'estimating-limits-graphs', 'estimating-limits-tables'),
  'optimization-calcab': lessonTopics('ap-calculus-ab', 'optimization-problems'),
  // Unit 5 "Theorem applications" = MVT, EVT/candidates test and the IVT; the
  // rest of continuity-introduction stays in Unit 1.
  'theorem-applications-calcab': lessonTopics('ap-calculus-ab', 'mean-value-theorem', 'absolute-extrema', 'intermediate-value-theorem'),
  // Unit 1 "Continuity introduction" keeps its IVT items (they live under their own bank slug).
  'continuity-introduction': lessonTopics('ap-calculus-ab', 'continuity-introduction', 'intermediate-value-theorem'),
  // Unit 5 "Applications of derivatives" is a Topic (lesson parts: critical
  // points, concavity / second derivative, curve sketching), not a unit bucket.
  'applications-of-derivatives-calcab': lessonTopics('ap-calculus-ab', 'critical-points-and-extrema', 'first-derivative-test', 'curve-sketching', 'second-derivative-test'),
  // Unit 6: Riemann sums (6.2-6.3) are part of the "Definite integrals" Topic.
  'definite-integrals-calcab': lessonTopics('ap-calculus-ab', 'definite-integrals-calcab', 'riemann-sums'),
  // Unit 2: rate-of-change interpretation (2.1) belongs to "Definition of the derivative";
  // 2.7 covers ln x alongside e^x.
  'definition-of-derivative-calcab': lessonTopics('ap-calculus-ab', 'definition-of-derivative-calcab', 'derivative-as-rate-of-change'),
  'derivatives-of-exponential-functions': lessonTopics('ap-calculus-ab', 'derivatives-of-exponential-functions', 'derivatives-of-logarithmic-functions'),
  // ---- AP Calculus AB: retired legacy rows (legacy-topic-redirects.ts 308s each
  // to the live topic in the comment) that are not bank slugs themselves. Without
  // an entry a stale link, saved match or teacher assignment fell through to a
  // 13-item cumulative fallback (vectors, parametric, 1^inf limits) (round-2
  // audit, 2026-10-23). Each now draws its 308 target's AB bank topics.
  'limit-notation-terminology': lessonTopics('ap-calculus-ab', 'limits-continuity-calcab'), // -> limits-continuity-calcab
  'one-sided-limits-in-detail': lessonTopics('ap-calculus-ab', 'limits-continuity-calcab'), // -> limits-continuity-calcab
  'introduction-to-limits': lessonTopics('ap-calculus-ab', 'limits-continuity-calcab'), // -> limits-continuity-calcab
  'evaluating-limits-graphically': lessonTopics('ap-calculus-ab', 'limits-continuity-calcab'), // -> limits-continuity-calcab
  'evaluating-limits-algebraically': lessonTopics('ap-calculus-ab', 'limits-continuity-calcab'), // -> limits-continuity-calcab
  'indeterminate-forms-factoring': lessonTopics('ap-calculus-ab', 'limits-continuity-calcab'), // -> limits-continuity-calcab
  'rationalizing-techniques': lessonTopics('ap-calculus-ab', 'limits-continuity-calcab'), // -> limits-continuity-calcab
  'what-is-a-derivative': lessonTopics('ap-calculus-ab', 'definition-of-derivative-calcab', 'derivative-as-rate-of-change'), // -> definition-of-derivative-calcab
  'derivative-notation': lessonTopics('ap-calculus-ab', 'definition-of-derivative-calcab', 'derivative-as-rate-of-change'), // -> definition-of-derivative-calcab
  'derivative-as-slope': lessonTopics('ap-calculus-ab', 'definition-of-derivative-calcab', 'derivative-as-rate-of-change'), // -> definition-of-derivative-calcab
  'power-rule-basics': lessonTopics('ap-calculus-ab', 'power-rule', 'product-rule', 'quotient-rule', 'derivatives-of-trig-functions'), // -> basic-differentiation-rules-calcab
  'constant-multiple-sum-rules': lessonTopics('ap-calculus-ab', 'power-rule', 'product-rule', 'quotient-rule', 'derivatives-of-trig-functions'), // -> basic-differentiation-rules-calcab
  'higher-order-derivatives': lessonTopics('ap-calculus-ab', 'power-rule', 'product-rule', 'quotient-rule', 'derivatives-of-trig-functions'), // -> basic-differentiation-rules-calcab
  'chain-rule': lessonTopics('ap-calculus-ab', 'chain-rule-calcab'), // -> chain-rule-calcab
  'logarithmic-differentiation-technique': lessonTopics('ap-calculus-ab', 'derivatives-of-exponential-functions', 'derivatives-of-logarithmic-functions'), // -> derivatives-of-exponential-functions
  'antiderivatives-intro': lessonTopics('ap-calculus-ab', 'antiderivatives-indefinite-integrals-calcab'), // -> antiderivatives-indefinite-integrals-calcab
  'indefinite-integrals': lessonTopics('ap-calculus-ab', 'antiderivatives-indefinite-integrals-calcab'), // -> antiderivatives-indefinite-integrals-calcab
  'u-substitution': lessonTopics('ap-calculus-ab', 'u-substitution-calcab'), // -> u-substitution-calcab
  'definite-integrals': lessonTopics('ap-calculus-ab', 'definite-integrals-calcab', 'riemann-sums'), // -> definite-integrals-calcab
  'area-between-curves': lessonTopics('ap-calculus-ab', 'area-between-curves-calcab'), // -> area-between-curves-calcab
  'volumes-disk-method': lessonTopics('ap-calculus-ab', 'volumes-of-revolution-calcab'), // -> volumes-of-revolution-calcab
  'volumes-washer-method': lessonTopics('ap-calculus-ab', 'volumes-of-revolution-calcab'), // -> volumes-of-revolution-calcab
  // Retired as off-exam (retired-ap-topics.ts), but an old challenge link can
  // still name them: route to the 308 target so they never draw foreign items.
  'volumes-shell-method': lessonTopics('ap-calculus-ab', 'volumes-of-revolution-calcab'), // -> volumes-of-revolution-calcab
  'newtons-method': lessonTopics('ap-calculus-ab', 'linear-approximation'), // -> linearization-differentials-calcab
  // ---- AP Calculus BC: retired legacy rows (legacy-topic-redirects.ts 308s each
  // to the live topic in the comment). No bank uses these slugs, so a stale
  // link, saved match or teacher assignment naming one fell through to
  // cumulative items from other subjects (round-2 audit, 2026-10-23). Each now
  // draws its 308 target's BC bank topic.
  'integration-by-parts': lessonTopics('ap-calculus-bc', 'integration-by-parts-calcbc'), // -> integration-by-parts-calcbc
  'trig-substitution': lessonTopics('ap-calculus-bc', 'advanced-integration-calcbc'), // -> advanced-integration-calcbc
  'partial-fractions': lessonTopics('ap-calculus-bc', 'partial-fractions-calcbc'), // -> partial-fractions-calcbc
  'parametric-equations-intro': lessonTopics('ap-calculus-bc', 'parametric-curves-calculus-calcbc'), // -> parametric-curves-calculus-calcbc
  'parametric-calculus': lessonTopics('ap-calculus-bc', 'parametric-curves-calculus-calcbc'), // -> parametric-curves-calculus-calcbc
  'polar-coordinates-intro': lessonTopics('ap-calculus-bc', 'polar-calculus-calcbc'), // -> polar-calculus-calcbc
  'polar-calculus': lessonTopics('ap-calculus-bc', 'polar-calculus-calcbc'), // -> polar-calculus-calcbc
  'sequences-intro': lessonTopics('ap-calculus-bc', 'infinite-sequences-calcbc'), // -> infinite-sequences-calcbc
  'series-intro': lessonTopics('ap-calculus-bc', 'infinite-series-calcbc'), // -> infinite-series-calcbc
  'integral-test': lessonTopics('ap-calculus-bc', 'convergence-tests-summary-calcbc'), // -> convergence-tests-summary-calcbc
  'comparison-tests': lessonTopics('ap-calculus-bc', 'convergence-tests-summary-calcbc'), // -> convergence-tests-summary-calcbc
  'alternating-series-test': lessonTopics('ap-calculus-bc', 'alternating-series-calcbc'), // -> alternating-series-calcbc
  'ratio-root-tests': lessonTopics('ap-calculus-bc', 'convergence-tests-summary-calcbc'), // -> convergence-tests-summary-calcbc
  'power-series-intro': lessonTopics('ap-calculus-bc', 'power-series-calcbc'), // -> power-series-calcbc
  'radius-interval-convergence': lessonTopics('ap-calculus-bc', 'power-series-calcbc'), // -> power-series-calcbc
  'taylor-maclaurin-series': lessonTopics('ap-calculus-bc', 'taylor-maclaurin-series-calcbc'), // -> taylor-maclaurin-series-calcbc
  'common-taylor-series': lessonTopics('ap-calculus-bc', 'taylor-maclaurin-series-calcbc'), // -> taylor-maclaurin-series-calcbc
  // ---- AP Chemistry / AP Biology
  'solubility-equilibrium': lessonTopics('ap-chemistry', 'solubility-ksp'),
  'population-dynamics': lessonTopics('ap-biology', 'population-ecology', 'community-ecology'),
  // ---- AP Human Geography / AP US Government
  'hg-industrialization': lessonTopics('ap-human-geo', 'hg-industrialization-development'),
  'gov-ideologies': lessonTopics('ap-us-gov', 'gov-political-ideology'),
  // ---- AP World History (lesson = CED unit; bank topics are finer)
  'wh-global-tapestry': lessonTopics('ap-world-history', 'wh-developments-east-asia', 'wh-dar-al-islam', 'wh-americas-africa-1200'),
  'wh-land-based-empires': lessonTopics('ap-world-history', 'wh-islamic-empires', 'wh-east-asian-empires'),
  'wh-transoceanic': lessonTopics('ap-world-history', 'wh-exploration-columbian-exchange', 'wh-maritime-empires-labor'),
  'wh-revolutions': lessonTopics('ap-world-history', 'wh-enlightenment-political-revolutions', 'wh-industrial-revolution'),
  'wh-consequences-industrialization': lessonTopics('ap-world-history', 'wh-imperialism', 'wh-reform-migration'),
  'wh-newly-independent-states': lessonTopics('ap-world-history', 'wh-cold-war-decolonization'),
  'wh-challenges-21st-century': lessonTopics('ap-world-history', 'wh-globalization-tech'),
  // ---- AP African American Studies
  'aas-origins-diaspora': lessonTopics('ap-african-american-studies', 'aas-african-kingdoms', 'aas-transatlantic-slave-trade'),
  'aas-freedom-enslavement': lessonTopics('ap-african-american-studies', 'aas-slavery-in-america', 'aas-resistance-abolition'),
  'aas-practice-freedom': lessonTopics('ap-african-american-studies', 'aas-reconstruction-jim-crow'),
  'aas-movements-debates': lessonTopics('ap-african-american-studies', 'aas-great-migration-harlem', 'aas-black-power-beyond'),
  // ---- AP English Literature
  'englit-short-fiction-1': lessonTopics('ap-english-lit', 'englit-character-setting', 'englit-plot-conflict-theme', 'englit-narration-pov'),
  'englit-short-fiction-2': lessonTopics('ap-english-lit', 'englit-narrative-perspective', 'englit-character-setting', 'englit-symbol-motif-fiction'),
  'englit-short-fiction-3': lessonTopics('ap-english-lit', 'englit-narrative-complexity', 'englit-essay-writing'),
  'englit-poetry-1': lessonTopics('ap-english-lit', 'englit-poetic-structure-form', 'englit-figurative-language'),
  'englit-poetry-2': lessonTopics('ap-english-lit', 'englit-tone-speaker', 'englit-complex-poetic-analysis', 'englit-figurative-language'),
  'englit-longer-fiction': lessonTopics('ap-english-lit', 'englit-character-setting', 'englit-symbol-motif-fiction', 'englit-prose-style-analysis'),
  'englit-longer-fiction-2': lessonTopics('ap-english-lit', 'englit-plot-conflict-theme', 'englit-narrative-complexity'),
  // ---- AP English Language
  'englang-rhetorical-situation': lessonTopics('ap-english-lang', 'englang-intro-rhetoric'),
  'englang-rhetorical-situation-writing': lessonTopics('ap-english-lang', 'englang-writing-for-audience'),
  'englang-claims-evidence-reading': lessonTopics('ap-english-lang', 'englang-claims-evidence'),
  'englang-claims-evidence-writing': lessonTopics('ap-english-lang', 'englang-claims-evidence', 'englang-developing-arguments'),
  'englang-reasoning-org-reading': lessonTopics('ap-english-lang', 'englang-argument-structure'),
  'englang-reasoning-org-writing': lessonTopics('ap-english-lang', 'englang-argument-structure', 'englang-developing-arguments'),
  'englang-style-reading': lessonTopics('ap-english-lang', 'englang-diction-syntax', 'englang-tone-voice-analysis', 'englang-rhetorical-devices'),
  'englang-style-writing': lessonTopics('ap-english-lang', 'englang-diction-syntax'),
  'englang-synthesis': lessonTopics('ap-english-lang', 'englang-synthesis-essay'),
  'englang-rhetorical-analysis-essay': lessonTopics('ap-english-lang', 'englang-ethos-pathos-logos', 'englang-rhetorical-devices', 'englang-developing-arguments'),
  // ---- AP Environmental Science
  'apes-earth-systems': lessonTopics('ap-enviro', 'apes-geology-soil', 'apes-atmosphere-climate'),
  'apes-biodiversity': lessonTopics('ap-enviro', 'apes-biodiversity-conservation'),
  'apes-energy': lessonTopics('ap-enviro', 'apes-fossil-fuels-nuclear', 'apes-renewable-energy'),
  'apes-atmospheric-pollution': lessonTopics('ap-enviro', 'apes-air-pollution', 'apes-ozone-indoor-air'),
  // ---- AP Computer Science A
  'csa-using-objects': lessonTopics('ap-csa', 'csa-strings-objects'),
  'csa-boolean-if': lessonTopics('ap-csa', 'csa-conditionals'),
  'csa-iteration': lessonTopics('ap-csa', 'csa-loops'),
  'csa-writing-classes': lessonTopics('ap-csa', 'csa-class-design'),
  'csa-array': lessonTopics('ap-csa', 'csa-arrays'),
  'csa-arraylist': lessonTopics('ap-csa', 'csa-arraylist-usage'),
  'csa-2d-array': lessonTopics('ap-csa', 'csa-2d-arrays'),
  // ---- AP Computer Science Principles
  'csp-creative-development': lessonTopics('ap-csp', 'csp-collaboration-development'),
  'csp-data': lessonTopics('ap-csp', 'csp-binary-data', 'csp-data-compression-analysis'),
  'csp-algorithms-programming': lessonTopics('ap-csp', 'csp-algorithms', 'csp-procedures-lists', 'csp-variables-control'),
  'csp-computing-systems-networks': lessonTopics('ap-csp', 'csp-internet-protocols', 'csp-fault-tolerance-security'),
  'csp-impact-of-computing': lessonTopics('ap-csp', 'csp-social-ethical-impacts', 'csp-safe-computing'),
}

/**
 * Every AP Precalculus Topic slug routed above (live, retired and exam-prep),
 * plus the unit-circle game. The competitive hub card unlocks on progress in
 * any of them (src/app/api/competitive/unlock-check/route.ts).
 */
export const AP_PRECALC_COMPETITIVE_TOPICS: ReadonlySet<string> = new Set([
  ...Object.entries(AP_LESSON_BANK_TOPICS).filter(([, v]) => v.course === 'ap-precalculus').map(([k]) => k),
  'the-unit-circle',
])

// Every AP competitive bank getter. Each one filters by the question's canonical
// topicSlug — the same slug the curriculum DB / competitive topic filter uses —
// so a selected topic resolves to exactly that topic's questions.
type ApBankGetter = (count: number, topicSlug?: string) => Promise<Array<{ topicSlug?: string } & OptionQuestion>>
const AP_BANK_GETTERS: ApBankGetter[] = [
  getApBiologyQuestions, getApChemistryQuestions, getApPhysics1Questions, getApPhysics2Questions,
  getApPhysicsCMechQuestions, getApPhysicsCEMQuestions, getApCalculusQuestions, getApCalculusBCQuestions,
  getApStatisticsQuestions, getApPsychologyQuestions, getApUSGovQuestions, getApUSHistoryQuestions,
  getApWorldHistoryQuestions, getApHumanGeoQuestions, getApMacroQuestions, getApMicroQuestions,
  getApAPESQuestions, getApEngLangQuestions, getApEngLitQuestions, getApAASQuestions,
  getApCSPQuestions, getApCSAQuestions,
]

// Lazy, cached map: canonical topic slug -> the AP bank getter that owns it.
// Built once by scanning every AP bank, so any AP topic routes to its bank
// without per-course alias tables (bank slugs ARE the canonical curriculum slugs).
let _apSlugToGetter: Map<string, ApBankGetter> | null = null
async function getApSlugToGetter(): Promise<Map<string, ApBankGetter>> {
  if (_apSlugToGetter) return _apSlugToGetter
  const map = new Map<string, ApBankGetter>()
  for (const fn of AP_BANK_GETTERS) {
    try {
      const qs = await fn(1_000_000)
      for (const q of qs) if (q.topicSlug && !map.has(q.topicSlug)) map.set(q.topicSlug, fn)
    } catch { /* skip a bank that fails to load */ }
  }
  _apSlugToGetter = map
  return map
}

export type MatchTier = 'easy' | 'medium' | 'hard'

/**
 * Difficulty mix per match tier (owner spec): harder tiers include easier
 * warm-up questions. At 10 questions, hard = 2 easy + 3 medium + 5 hard;
 * other counts allocate proportionally (largest-remainder, deterministic).
 */
const TIER_MIX: Record<MatchTier, { easy: number; medium: number; hard: number }> = {
  easy: { easy: 1, medium: 0, hard: 0 },
  medium: { easy: 0.3, medium: 0.7, hard: 0 },
  hard: { easy: 0.2, medium: 0.3, hard: 0.5 },
}

// Shortfall spill order: when a tier's pool runs dry, borrow from these.
const TIER_SPILL: Record<MatchTier, MatchTier[]> = {
  easy: ['medium', 'hard'],
  medium: ['easy', 'hard'],
  hard: ['medium', 'easy'],
}

function fisherYates<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/**
 * Draw `count` questions from `pool` honoring the tier's difficulty mix.
 * Untagged questions count as medium. Result is ordered as a ramp
 * (easy → medium → hard) so matches start with warm-ups.
 */
export function pickTieredQuestions<T extends { difficulty?: unknown }>(pool: T[], count: number, tier: MatchTier): T[] {
  const buckets: Record<MatchTier, T[]> = { easy: [], medium: [], hard: [] }
  for (const q of pool) {
    const d = q.difficulty === 'easy' || q.difficulty === 'hard' ? q.difficulty : 'medium'
    buckets[d].push(q)
  }
  ;(Object.keys(buckets) as MatchTier[]).forEach((k) => { buckets[k] = fisherYates(buckets[k]) })

  // Largest-remainder allocation of count across the mix weights
  const weights = TIER_MIX[tier]
  const alloc = (Object.entries(weights) as [MatchTier, number][]).map(([k, w]) => {
    const exact = count * w
    return { k, n: Math.floor(exact), frac: exact - Math.floor(exact) }
  })
  let remaining = count - alloc.reduce((s, a) => s + a.n, 0)
  for (const a of [...alloc].sort((x, y) => y.frac - x.frac)) {
    if (remaining <= 0) break
    a.n++
    remaining--
  }

  const picked: Record<MatchTier, T[]> = { easy: [], medium: [], hard: [] }
  for (const { k, n } of alloc) picked[k] = buckets[k].splice(0, n)
  // Spill shortfalls into adjacent tiers so small banks still fill the match
  for (const { k, n } of alloc) {
    let short = n - picked[k].length
    for (const donor of TIER_SPILL[k]) {
      if (short <= 0) break
      const extra = buckets[donor].splice(0, short)
      picked[k].push(...extra)
      short -= extra.length
    }
  }
  return [...picked.easy, ...picked.medium, ...picked.hard].slice(0, count)
}

/**
 * Composite multi-topic slug: `multi:slugA,slugB,slugC`.
 *
 * Lets ONE match draw from several topics — and, deliberately, from several
 * COURSES at once (a teacher can assign "derivatives + kinematics"). Encoding
 * the set in the existing topicSlug string means the whole pipeline (queue
 * pairing, match rows, assignment matching) works unchanged: two students who
 * pick the same set produce the same slug and therefore pair with each other.
 */
export const MULTI_SLUG_PREFIX = 'multi:'
/** Bounded so the composite always fits the 200-char topicSlug column/validator. */
export const MULTI_SLUG_MAX_TOPICS = 12

export function buildMultiSlug(slugs: string[]): string {
  const unique = [...new Set(slugs.map((s) => s.trim()).filter(Boolean))].sort()
  return MULTI_SLUG_PREFIX + unique.slice(0, MULTI_SLUG_MAX_TOPICS).join(',')
}

export function isMultiSlug(slug: string | undefined | null): boolean {
  return typeof slug === 'string' && slug.startsWith(MULTI_SLUG_PREFIX)
}

export function parseMultiSlug(slug: string): string[] {
  if (!isMultiSlug(slug)) return []
  return slug.slice(MULTI_SLUG_PREFIX.length).split(',').map((s) => s.trim()).filter(Boolean)
}

/**
 * How many questions to load into a match's gameData for a given mode.
 *
 * ACCURACY_CHALLENGE is scored as correct/answered over a FIXED set, so its
 * length is the scoring denominator and must stay stable (20).
 *
 * SPEED_RACE / CHAOS (and any other live mode) are first-to-10-CORRECT — the
 * question array is only a buffer the player cycles through with a modulo index
 * (see the answer route). At 10 it repeated the same 10 as soon as a player
 * needed an 11th question; a deeper buffer means someone answering well past 10
 * keeps getting fresh questions. The win condition is score-based, so a larger
 * pool never changes match length, and building it is free — tiered draws
 * already materialise the whole pool before sampling.
 *
 * Async challenges are NOT routed here: both players must receive the SAME
 * fixed question set, so that flow keeps its own explicit count.
 */
export const SPEED_RACE_POOL_SIZE = 40
export function matchQuestionCount(gameMode: string | undefined | null): number {
  return gameMode === 'ACCURACY_CHALLENGE' ? 20 : SPEED_RACE_POOL_SIZE
}

/**
 * Draw `count` items for a match from a getter that returns a random sample of
 * up to `n` items: the tier's difficulty mix when a tier is set (from the whole
 * pool), otherwise the getter's plain sample, exactly as before.
 */
async function drawForTier<T extends { difficulty?: unknown }>(
  getter: (n: number) => Promise<T[]>,
  count: number,
  tier?: MatchTier,
): Promise<T[]> {
  if (!tier) return getter(count)
  return pickTieredQuestions(await getter(1_000_000), count, tier)
}

/**
 * Optional out-parameter for generateMatchQuestions: `fellBack` is set when the
 * slug has no competitive routing of its own and the draw fell through to the
 * cross-course cumulative mix (the class match pool uses this to switch a
 * lesson with no competitive set to its course-level pool).
 */
export interface MatchQuestionsMeta {
  fellBack?: boolean
  /** Passage mode: passages these players have already played, most recent first. */
  avoidPassageIds?: string[]
}

export async function generateMatchQuestions(totalQuestions: number = 10, topicSlug?: string, completedTopics?: string[], tier?: MatchTier, meta?: MatchQuestionsMeta): Promise<MatchQuestion[]> {
  // Multi-topic composite: recursively resolve each constituent slug, then
  // interleave round-robin so every selected topic is represented (rather than
  // the first topic filling the whole match), and finally shuffle.
  if (topicSlug && isMultiSlug(topicSlug)) {
    const parts = parseMultiSlug(topicSlug)
    if (parts.length > 0) {
      const perTopic = Math.max(1, Math.ceil(totalQuestions / parts.length) + 2)
      const pools = await Promise.all(
        parts.map((s) => generateMatchQuestions(perTopic, s, completedTopics, tier, meta).catch(() => [] as MatchQuestion[]))
      )
      // Constituent topics may overlap in content (SAT lesson-aligned
      // challenges share member pools), so dedupe by stem while interleaving —
      // the same question must not appear twice in one match.
      const interleaved: MatchQuestion[] = []
      const seenStems = new Set<string>()
      for (let i = 0; interleaved.length < totalQuestions; i++) {
        let progressed = false
        for (const pool of pools) {
          const q = i < pool.length ? pool[i] : undefined
          if (!q) continue
          progressed = true
          // Question text can be absent (non-text modes) — only those with a
          // stem can be recognized as repeats.
          const stem = typeof q.question === 'string' ? q.question.trim().toLowerCase() : ''
          if (stem) {
            if (seenStems.has(stem)) continue
            seenStems.add(stem)
          }
          interleaved.push(q)
          if (interleaved.length >= totalQuestions) break
        }
        if (!progressed) break
      }
      // Shuffle so the round-robin order isn't visible, then re-id sequentially.
      for (let i = interleaved.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[interleaved[i], interleaved[j]] = [interleaved[j], interleaved[i]]
      }
      return interleaved.slice(0, totalQuestions).map((q, i) => ({ ...q, id: i }))
    }
  }

  // SAT: section → domain → challenge → pool hierarchy (see sat-bank.ts).
  // Covers 'sat' (whole test), the 2 section slugs, the 8 domain slugs, the
  // lesson-aligned 'sat-topic-*' challenges, and the 'sat-skill-*' pool
  // slugs. The bank is a strict SUPERSET of what the old per-slug handlers
  // returned — it ingests the same sat-math-bank / sat-rw-bank questions, adds
  // the competitive-authored ones, and round-robins across skills so a domain
  // match stays balanced instead of over-drawing the deepest skill.
  //
  // The legacy bank slugs 'sat-reading' and the two 'sat-punctuation*' pools are
  // deliberately NOT in the hierarchy, so they keep their original handlers and
  // saved matches on those slugs resolve exactly as before.
  if (topicSlug && topicSlug.startsWith('sat')) {
    const { isSatHierarchySlug, getSatQuestions } = await import('@/data/competitive-questions/sat-bank')
    if (isSatHierarchySlug(topicSlug)) {
      // The SAT picker offers an easy/medium/hard tier, so draw the whole pool
      // and let pickTieredQuestions apply the difficulty mix — the same handling
      // the coarser SAT bank slugs get further down.
      const qs = tier
        ? pickTieredQuestions(getSatQuestions(100000, topicSlug), totalQuestions, tier)
        : getSatQuestions(totalQuestions, topicSlug)
      if (qs.length > 0) {
        return qs.map((q, i) => {
          const shuffled = shuffleOptions(q)
          return {
            id: i,
            question: q.question,
            options: shuffled.options,
            correctAnswer: shuffled.correctAnswer,
            answerIndex: shuffled.answerIndex,
            explanation: q.explanation,
            difficulty: q.difficulty,
            type: 'multiple-choice',
          } as MatchQuestion
        })
      }
    }
  }

  // MCAT passage mode: one whole passage, its questions in written order, the
  // same for both players. The requested count is ignored.
  if (topicSlug) {
    const { passageSectionOf, pickPassage, passageMatchQuestions } = await import('@/lib/mcat-passage-match')
    const section = passageSectionOf(topicSlug)
    if (section) {
      const passage = pickPassage(section, meta?.avoidPassageIds ?? [])
      if (!passage) throw new Error(`No competitive passages for ${section}`)
      return passageMatchQuestions(passage)
    }
  }

  // MCAT: the one course with a section → area → subtopic hierarchy. Any slug
  // in that tree (including the broad section/whole-exam buckets) routes here.
  if (topicSlug) {
    const { isMcatSlug, getMcatQuestions } = await import('@/data/competitive-questions/mcat-bank')
    if (isMcatSlug(topicSlug)) {
      const qs = getMcatQuestions(totalQuestions, topicSlug)
      if (qs.length > 0) {
        return qs.map((q, i) => {
          const shuffled = shuffleOptions(q)
          return {
            id: i,
            question: q.question,
            options: shuffled.options,
            correctAnswer: shuffled.correctAnswer,
            answerIndex: shuffled.answerIndex,
            explanation: q.explanation,
            difficulty: q.difficulty,
            type: 'multiple-choice',
          } as MatchQuestion
        })
      }
    }
  }

  // ASVAB: the course slug, a subtest Category slug or a topic slug routes to
  // the ASVAB bank (src/data/competitive-questions/asvab-bank.ts), so each
  // topic draws its own items and never another subtest's or course's.
  if (topicSlug && topicSlug.startsWith('asvab')) {
    const { isAsvabSlug, getAsvabQuestions } = await import('@/data/competitive-questions/asvab-bank')
    const { asvabFigureRef } = await import('@/lib/competitive-figures')
    if (isAsvabSlug(topicSlug)) {
      const pool = getAsvabQuestions(1_000_000, topicSlug)
      if (pool.length > 0) {
        const picked = tier ? pickTieredQuestions(pool, totalQuestions, tier) : pool.slice(0, totalQuestions)
        return picked.map((q, i) => {
          const shuffled = shuffleOptions(q)
          return {
            id: i,
            question: q.question,
            options: shuffled.options,
            correctAnswer: shuffled.correctAnswer,
            answerIndex: shuffled.answerIndex,
            explanation: q.explanation,
            difficulty: q.difficulty,
            type: 'multiple-choice',
            // Pictures stay out of the stored gameData (a 40-item AO pool would
            // be ~400 KB re-sent on every poll): only a reference travels, and
            // clients fetch the SVG once from /api/competitive/figure/<ref>.
            ...(q.figure ? { figureRef: asvabFigureRef(q.id) } : {}),
          } as MatchQuestion
        })
      }
    }
  }

  // AP lesson slugs whose names differ from their bank's topic slugs (see
  // AP_LESSON_BANK_TOPICS). Runs before the generic AP routing so a mapped
  // lesson always draws from its own course bank, never another subject.
  const apLesson = topicSlug ? AP_LESSON_BANK_TOPICS[topicSlug] : undefined
  if (apLesson) {
    const wanted = new Set(apLesson.topics)
    const pool = (await AP_LESSON_BANK_GETTERS[apLesson.course](1_000_000)).filter(q => q.topicSlug !== undefined && wanted.has(q.topicSlug))
    if (pool.length > 0) {
      const picked = tier ? pickTieredQuestions(pool, totalQuestions, tier) : shuffleArray(pool).slice(0, totalQuestions)
      return picked.map((q, i) => {
        const shuffled = shuffleOptions(q)
        return {
          id: i,
          question: q.question as string,
          options: shuffled.options,
          correctAnswer: shuffled.correctAnswer,
          answerIndex: shuffled.answerIndex,
          explanation: q.explanation as string,
          difficulty: q.difficulty,
          type: 'multiple-choice',
        } as MatchQuestion
      })
    }
  }

  // Generic AP per-topic routing (runs first): if the selected slug is a
  // canonical topic of any AP bank, return exactly that topic's questions. This
  // covers every AP course uniformly. Course-level grouping slugs (whole-unit /
  // exam-prep buckets) are NOT per-question topics, so they fall through to the
  // grouping logic below.
  if (topicSlug) {
    const apMap = await getApSlugToGetter()
    const apGetter = apMap.get(topicSlug)
    if (apGetter) {
      const filtered = await drawForTier((n) => apGetter(n, topicSlug), totalQuestions, tier)
      if (filtered.length > 0 && filtered.every(q => q.topicSlug === topicSlug)) {
        return filtered.map((q, i) => {
          const shuffled = shuffleOptions(q)
          return {
            id: i,
            question: q.question as string,
            options: shuffled.options,
            correctAnswer: shuffled.correctAnswer,
            answerIndex: shuffled.answerIndex,
            explanation: q.explanation as string,
            difficulty: q.difficulty,
            type: 'multiple-choice',
          } as MatchQuestion
        })
      }
    }
  }

  // (Legacy) resolve a possibly-aliased lesson slug into a bank topic slug.
  // LESSON_TO_BANK_TOPIC is now empty (identity) since bank slugs are canonical;
  // kept for the non-AP branches below.
  const resolvedTopicSlug = topicSlug ? (LESSON_TO_BANK_TOPIC[topicSlug] ?? topicSlug) : topicSlug
  // Course-grouping lesson slugs (units/exam-prep buckets) should sample
  // randomly from the entire course bank instead of strict-filtering.
  const groupingCourseKey = topicSlug ? COURSE_GROUPING_LESSONS[topicSlug] : undefined

  // Generic per-course sub-topic dispatch: if the lesson slug is registered
  // in LESSON_TO_COURSE_BANK_KEY, route it to that course's bank function with
  // the (aliased) bank-topic slug. This covers all courses whose banks have
  // per-question topicSlug fields. Avoids the strict every() check used by
  // the older per-course branches.
  if (topicSlug && LESSON_TO_COURSE_BANK_KEY[topicSlug]) {
    const courseKey = LESSON_TO_COURSE_BANK_KEY[topicSlug]
    const bankFn = COURSE_SUB_TOPIC_BANKS[courseKey]
    if (bankFn) {
      const bankSlug = LESSON_TO_BANK_TOPIC[topicSlug] ?? topicSlug
      const filtered = await drawForTier((n) => bankFn(n, bankSlug), totalQuestions, tier)
      if (filtered.length > 0) {
        return (filtered).map((q: OptionQuestion, i: number) => {
          const shuffled = shuffleOptions(q)
          return {
            id: i,
            question: q.question as string,
            options: shuffled.options,
            correctAnswer: shuffled.correctAnswer,
            answerIndex: shuffled.answerIndex,
            explanation: q.explanation as string,
            difficulty: q.difficulty,
            type: 'multiple-choice'
          } as MatchQuestion
        })
      }
    }
  }

  // Bankless-topic course dispatch: psychology and statistics banks have no
  // per-question topicSlug, so any lesson slug for these courses pulls a
  // random sample from the whole course bank.
  if (topicSlug && LESSON_TO_FULL_COURSE_BANK[topicSlug]) {
    const bankFn = LESSON_TO_FULL_COURSE_BANK[topicSlug]
    const qs = await drawForTier((n) => bankFn(n), totalQuestions, tier)
    if (qs.length > 0) {
      return qs.map((q: OptionQuestion, i: number) => {
        const shuffled = shuffleOptions(q)
        return {
          id: i,
          question: q.question as string,
          options: shuffled.options,
          correctAnswer: shuffled.correctAnswer,
          answerIndex: shuffled.answerIndex,
          explanation: q.explanation as string,
          difficulty: q.difficulty,
          type: 'multiple-choice'
        } as MatchQuestion
      })
    }
  }


  // Course-grouping lessons (e.g. an AP Calc AB unit page or exam-prep
  // bucket): pull a random mix from that course's bank.
  if (groupingCourseKey) {
    const groupBank = groupingCourseKey === 'ap-calculus-ab'
      ? getApCalculusQuestions
      : getApCalculusBCQuestions
    const groupQuestions = await drawForTier((n) => groupBank(n), totalQuestions, tier)
    if (groupQuestions.length > 0) {
      return (groupQuestions).map((q: OptionQuestion, i: number) => {
        const shuffled = shuffleOptions(q)
        return {
          id: i,
          question: q.question as string,
          options: shuffled.options,
          correctAnswer: shuffled.correctAnswer,
          answerIndex: shuffled.answerIndex,
          explanation: q.explanation as string,
          difficulty: q.difficulty,
          type: 'multiple-choice'
        } as MatchQuestion
      })
    }
  }
  // If topic is reflection-refraction, use that question bank
  if (topicSlug === 'reflection-refraction') {
    const questions = await getQuestionSet(totalQuestions)
    return questions.map((q, i) => {
      const serializableQuestion = Object.fromEntries(
        Object.entries(q as unknown as Record<string, unknown>).filter(([key]) => key !== 'generateQuestion')
      ) as { options: string[]; [key: string]: unknown }
      const shuffled = shuffleOptions({ options: serializableQuestion.options, correctAnswer: q.correctAnswer as number })
      return {
        ...serializableQuestion,
        id: i,
        options: shuffled.options,
        correctAnswer: shuffled.correctAnswer,
        answerIndex: shuffled.answerIndex,
        type: 'multiple-choice'
      }
    })
  }

  // AP Chemistry sub-topic routing: filter questions to specific topic
  if (resolvedTopicSlug && resolvedTopicSlug !== 'ap-chemistry') {
    const apChemTopicQuestions = await getApChemistryQuestions(totalQuestions, resolvedTopicSlug)
    // Only use filtered results if the bank actually has questions for this topic
    if (apChemTopicQuestions.length > 0 && apChemTopicQuestions.every(q => q.topicSlug === resolvedTopicSlug)) {
      return (apChemTopicQuestions).map((q: OptionQuestion, i: number) => {
        const shuffled = shuffleOptions(q)
        return {
          id: i,
          question: q.question as string,
          options: shuffled.options,
          correctAnswer: shuffled.correctAnswer,
          answerIndex: shuffled.answerIndex,
          explanation: q.explanation as string,
          difficulty: q.difficulty,
          type: 'multiple-choice'
        } as MatchQuestion
      })
    }
  }

  // AP Physics 1 sub-topic routing
  if (resolvedTopicSlug && resolvedTopicSlug !== 'ap-physics1') {
    const apPhysicsTopicQuestions = await getApPhysics1Questions(totalQuestions, resolvedTopicSlug)
    if (apPhysicsTopicQuestions.length > 0 && apPhysicsTopicQuestions.every(q => q.topicSlug === resolvedTopicSlug)) {
      return (apPhysicsTopicQuestions).map((q: OptionQuestion, i: number) => {
        const shuffled = shuffleOptions(q)
        return {
          id: i,
          question: q.question as string,
          options: shuffled.options,
          correctAnswer: shuffled.correctAnswer,
          answerIndex: shuffled.answerIndex,
          explanation: q.explanation as string,
          difficulty: q.difficulty,
          type: 'multiple-choice'
        } as MatchQuestion
      })
    }
  }

  // AP Biology sub-topic routing
  if (resolvedTopicSlug && resolvedTopicSlug !== 'ap-biology') {
    const apBioTopicQuestions = await getApBiologyQuestions(totalQuestions, resolvedTopicSlug)
    if (apBioTopicQuestions.length > 0 && apBioTopicQuestions.every(q => q.topicSlug === resolvedTopicSlug)) {
      return (apBioTopicQuestions).map((q: OptionQuestion, i: number) => {
        const shuffled = shuffleOptions(q)
        return {
          id: i,
          question: q.question as string,
          options: shuffled.options,
          correctAnswer: shuffled.correctAnswer,
          answerIndex: shuffled.answerIndex,
          explanation: q.explanation as string,
          difficulty: q.difficulty,
          type: 'multiple-choice'
        } as MatchQuestion
      })
    }
  }

  // Algebra 1 sub-topic routing
  if (resolvedTopicSlug && resolvedTopicSlug !== 'algebra-1' && resolvedTopicSlug !== 'algebra1') {
    const algebra1TopicQuestions = await getAlgebra1Questions(totalQuestions, resolvedTopicSlug)
    if (algebra1TopicQuestions.length > 0 && algebra1TopicQuestions.every(q => q.topicSlug === resolvedTopicSlug)) {
      return (algebra1TopicQuestions).map((q: OptionQuestion, i: number) => {
        const shuffled = shuffleOptions(q)
        return {
          id: i,
          question: q.question as string,
          options: shuffled.options,
          correctAnswer: shuffled.correctAnswer,
          answerIndex: shuffled.answerIndex,
          explanation: q.explanation as string,
          difficulty: q.difficulty,
          type: 'multiple-choice'
        } as MatchQuestion
      })
    }
  }

  // AP Precalculus sub-topic routing (bank topic slugs; the on-exam view only)
  if (resolvedTopicSlug && resolvedTopicSlug !== 'ap-precalculus') {
    const precalcTopicQuestions = await getApPrecalcQuestions(totalQuestions, resolvedTopicSlug)
    if (precalcTopicQuestions.length > 0 && precalcTopicQuestions.every(q => q.topicSlug === resolvedTopicSlug)) {
      return (precalcTopicQuestions).map((q: OptionQuestion, i: number) => {
        const shuffled = shuffleOptions(q)
        return {
          id: i,
          question: q.question as string,
          options: shuffled.options,
          correctAnswer: shuffled.correctAnswer,
          answerIndex: shuffled.answerIndex,
          explanation: q.explanation as string,
          difficulty: q.difficulty,
          type: 'multiple-choice'
        } as MatchQuestion
      })
    }
  }

  // AP Calculus AB sub-topic routing
  if (resolvedTopicSlug && resolvedTopicSlug !== 'ap-calculus-ab') {
    const apCalcTopicQuestions = await getApCalculusQuestions(totalQuestions, resolvedTopicSlug)
    if (apCalcTopicQuestions.length > 0 && apCalcTopicQuestions.every(q => q.topicSlug === resolvedTopicSlug)) {
      return (apCalcTopicQuestions).map((q: OptionQuestion, i: number) => {
        const shuffled = shuffleOptions(q)
        return {
          id: i,
          question: q.question as string,
          options: shuffled.options,
          correctAnswer: shuffled.correctAnswer,
          answerIndex: shuffled.answerIndex,
          explanation: q.explanation as string,
          difficulty: q.difficulty,
          type: 'multiple-choice'
        } as MatchQuestion
      })
    }
  }

  // AP Physics 2 sub-topic routing
  if (resolvedTopicSlug && resolvedTopicSlug !== 'ap-physics2') {
    const apPhysics2TopicQuestions = await getApPhysics2Questions(totalQuestions, resolvedTopicSlug)
    if (apPhysics2TopicQuestions.length > 0 && apPhysics2TopicQuestions.every(q => q.topicSlug === resolvedTopicSlug)) {
      return (apPhysics2TopicQuestions).map((q: OptionQuestion, i: number) => {
        const shuffled = shuffleOptions(q)
        return {
          id: i,
          question: q.question as string,
          options: shuffled.options,
          correctAnswer: shuffled.correctAnswer,
          answerIndex: shuffled.answerIndex,
          explanation: q.explanation as string,
          difficulty: q.difficulty,
          type: 'multiple-choice'
        } as MatchQuestion
      })
    }
  }

  // AP Physics C: Mechanics sub-topic routing
  if (resolvedTopicSlug && resolvedTopicSlug !== 'ap-physics-c-mech') {
    const apPhysicsCMechTopicQuestions = await getApPhysicsCMechQuestions(totalQuestions, resolvedTopicSlug)
    if (apPhysicsCMechTopicQuestions.length > 0 && apPhysicsCMechTopicQuestions.every(q => q.topicSlug === resolvedTopicSlug)) {
      return (apPhysicsCMechTopicQuestions).map((q: OptionQuestion, i: number) => {
        const shuffled = shuffleOptions(q)
        return {
          id: i,
          question: q.question as string,
          options: shuffled.options,
          correctAnswer: shuffled.correctAnswer,
          answerIndex: shuffled.answerIndex,
          explanation: q.explanation as string,
          difficulty: q.difficulty,
          type: 'multiple-choice'
        } as MatchQuestion
      })
    }
  }

  // AP Physics C: E&M sub-topic routing
  if (resolvedTopicSlug && resolvedTopicSlug !== 'ap-physics-c-em') {
    const apPhysicsCEMTopicQuestions = await getApPhysicsCEMQuestions(totalQuestions, resolvedTopicSlug)
    if (apPhysicsCEMTopicQuestions.length > 0 && apPhysicsCEMTopicQuestions.every(q => q.topicSlug === resolvedTopicSlug)) {
      return (apPhysicsCEMTopicQuestions).map((q: OptionQuestion, i: number) => {
        const shuffled = shuffleOptions(q)
        return {
          id: i,
          question: q.question as string,
          options: shuffled.options,
          correctAnswer: shuffled.correctAnswer,
          answerIndex: shuffled.answerIndex,
          explanation: q.explanation as string,
          difficulty: q.difficulty,
          type: 'multiple-choice'
        } as MatchQuestion
      })
    }
  }

  // AP Calculus BC sub-topic routing
  if (resolvedTopicSlug && resolvedTopicSlug !== 'ap-calculus-bc') {
    const apCalcBCTopicQuestions = await getApCalculusBCQuestions(totalQuestions, resolvedTopicSlug)
    if (apCalcBCTopicQuestions.length > 0 && apCalcBCTopicQuestions.every(q => q.topicSlug === resolvedTopicSlug)) {
      return (apCalcBCTopicQuestions).map((q: OptionQuestion, i: number) => {
        const shuffled = shuffleOptions(q)
        return {
          id: i,
          question: q.question as string,
          options: shuffled.options,
          correctAnswer: shuffled.correctAnswer,
          answerIndex: shuffled.answerIndex,
          explanation: q.explanation as string,
          difficulty: q.difficulty,
          type: 'multiple-choice'
        } as MatchQuestion
      })
    }
  }

  // Geometry sub-topic routing
  if (resolvedTopicSlug && resolvedTopicSlug !== 'geometry') {
    const geometryTopicQuestions = await getGeometryQuestions(totalQuestions, resolvedTopicSlug)
    if (geometryTopicQuestions.length > 0 && geometryTopicQuestions.every(q => q.topicSlug === resolvedTopicSlug)) {
      return (geometryTopicQuestions).map((q: OptionQuestion, i: number) => {
        const shuffled = shuffleOptions(q)
        return {
          id: i,
          question: q.question as string,
          options: shuffled.options,
          correctAnswer: shuffled.correctAnswer,
          answerIndex: shuffled.answerIndex,
          explanation: q.explanation as string,
          difficulty: q.difficulty,
          type: 'multiple-choice'
        } as MatchQuestion
      })
    }
  }

  // Multiple-choice question bank topics
  const mcqBanks: Record<string, (count?: number) => Promise<OptionQuestion[]>> = {
    'derivatives': getDerivativeQuestions,
    'limits': getLimitQuestions,
    'integrals': getIntegralQuestions,
    'algebra': getAlgebraQuestions,
    'algebra-1': getAlgebra1Questions,
    'negative-numbers-grade6': getNegativeNumbersQuestions,
    'sat-punctuation-commas-semicolons': getSatPunctuationQuestions,
    'sat-punctuation': getSatPunctuationGeneralQuestions,
    // Competitive CATEGORY id (AP Calculus BC Unit 9 parametric content), not the
    // retired AP Precalculus topic of the same name.
    'parametric-equations': getParametricQuestions,
    'vectors': getVectorQuestions,
    'polar-coordinates': getPolarQuestions,
    'ap-biology': getApBiologyQuestions,
    'ap-chemistry': getApChemistryQuestions,
    'ap-psychology': getApPsychologyQuestions,
    'ap-statistics': getApStatisticsQuestions,
    'ap-physics1': getApPhysics1Questions,
    'sat-math': getSatMathQuestions,
    'sat-math-algebra': getSatMathAlgebra,
    'sat-math-advanced': getSatMathAdvanced,
    'sat-math-problem-solving': getSatMathProblemSolving,
    'sat-math-geometry': getSatMathGeometry,
    'sat-reading': getSatReadingQuestions,
    'sat-rw': getSatRwQuestions,
    'sat-rw-information-ideas': getSatRwInfoIdeas,
    'sat-rw-craft-structure': getSatRwCraftStructure,
    'sat-rw-expression': getSatRwExpression,
    'sat-rw-conventions': getSatRwConventions,
    'act-math': getActMathQuestions,
    'act-science': getActScienceQuestions,
    'ochem': getOChemQuestions,
    'geometry': getGeometryQuestions,
    'ap-calculus-ab': getApCalculusQuestions,
    'ap-physics2': getApPhysics2Questions,
    'ap-physics-c-mech': getApPhysicsCMechQuestions,
    'ap-physics-c-em': getApPhysicsCEMQuestions,
    'ap-calculus-bc': getApCalculusBCQuestions,
    'ap-precalculus': getApPrecalcQuestions,
    'ap-human-geo': getApHumanGeoQuestions,
    'ap-us-gov': getApUSGovQuestions,
    'ap-world-history': getApWorldHistoryQuestions,
    'ap-us-history': getApUSHistoryQuestions,
    'ap-macro': getApMacroQuestions,
    'ap-micro': getApMicroQuestions,
    'ap-african-american-studies': getApAASQuestions,
    'ap-english-lit': getApEngLitQuestions,
    'ap-english-lang': getApEngLangQuestions,
    'ap-enviro': getApAPESQuestions,
    'ap-csa': getApCSAQuestions,
    'ap-csp': getApCSPQuestions,
  }

  // For course-level topics (standard mode, no sub-topic selected), filter to completed topics only
  const courseTopicBanks: Record<string, (count: number, topicSlug?: string) => Promise<Array<{ topicSlug: string } & OptionQuestion>>> = {
    'ap-chemistry': getApChemistryQuestions as unknown as (count: number, topicSlug?: string) => Promise<Array<{ topicSlug: string } & OptionQuestion>>,
    'ap-physics1': getApPhysics1Questions as unknown as (count: number, topicSlug?: string) => Promise<Array<{ topicSlug: string } & OptionQuestion>>,
    'ap-biology': getApBiologyQuestions as unknown as (count: number, topicSlug?: string) => Promise<Array<{ topicSlug: string } & OptionQuestion>>,
    'ap-precalculus': getApPrecalcQuestions as unknown as (count: number, topicSlug?: string) => Promise<Array<{ topicSlug: string } & OptionQuestion>>,
    'ap-calculus-ab': getApCalculusQuestions as unknown as (count: number, topicSlug?: string) => Promise<Array<{ topicSlug: string } & OptionQuestion>>,
    'ap-physics2': getApPhysics2Questions as unknown as (count: number, topicSlug?: string) => Promise<Array<{ topicSlug: string } & OptionQuestion>>,
    'ap-physics-c-mech': getApPhysicsCMechQuestions as unknown as (count: number, topicSlug?: string) => Promise<Array<{ topicSlug: string } & OptionQuestion>>,
    'ap-physics-c-em': getApPhysicsCEMQuestions as unknown as (count: number, topicSlug?: string) => Promise<Array<{ topicSlug: string } & OptionQuestion>>,
    'ap-calculus-bc': getApCalculusBCQuestions as unknown as (count: number, topicSlug?: string) => Promise<Array<{ topicSlug: string } & OptionQuestion>>,
    'algebra-1': getAlgebra1Questions as unknown as (count: number, topicSlug?: string) => Promise<Array<{ topicSlug: string } & OptionQuestion>>,
    'geometry': getGeometryQuestions as unknown as (count: number, topicSlug?: string) => Promise<Array<{ topicSlug: string } & OptionQuestion>>,
  }

  if (topicSlug && topicSlug in courseTopicBanks && completedTopics && completedTopics.length > 0) {
    // Standard mode: only include questions from topics both students have completed
    const bankFn = courseTopicBanks[topicSlug]
    const allCourseQuestions = await bankFn(999) // get all questions
    // Completed topics are curriculum lesson slugs; expand the ones that map
    // onto differently named bank topics (AP_LESSON_BANK_TOPICS).
    const completedBankTopics = new Set(completedTopics.flatMap(s => [s, ...(AP_LESSON_BANK_TOPICS[s]?.topics ?? [])]))
    const filteredQuestions = allCourseQuestions.filter(q => completedBankTopics.has(q.topicSlug))
    if (filteredQuestions.length > 0) {
      const shuffled = shuffleArray(filteredQuestions)
      const selected = shuffled.slice(0, Math.min(totalQuestions, shuffled.length))
      return (selected).map((q: OptionQuestion, i: number) => {
        const s = shuffleOptions(q)
        return {
          id: i,
          question: q.question as string,
          options: s.options,
          correctAnswer: s.correctAnswer,
          answerIndex: s.answerIndex,
          explanation: q.explanation as string,
          difficulty: q.difficulty,
          type: 'multiple-choice'
        } as MatchQuestion
      })
    }
  }

  if (topicSlug && topicSlug in mcqBanks) {
    // With a tier, fetch the whole bank so the difficulty mix can be honored;
    // without one, behavior is unchanged.
    const questions = tier
      ? pickTieredQuestions(await mcqBanks[topicSlug](10000), totalQuestions, tier)
      : await mcqBanks[topicSlug](totalQuestions)
    return questions.map((q: OptionQuestion, i: number) => {
      const shuffled = shuffleOptions(q)
      const skill = (q as { skill?: string }).skill
      return {
        id: i,
        question: q.question as string,
        options: shuffled.options,
        correctAnswer: shuffled.correctAnswer,
        answerIndex: shuffled.answerIndex,
        explanation: q.explanation as string,
        difficulty: q.difficulty,
        type: 'multiple-choice',
        // Student-facing skill label (present for SAT area/domain questions).
        ...(skill ? { skill } : {}),
      } as MatchQuestion
    })
  }

  // Algebra 2: filter questions to only subtopics the student has completed
  if (topicSlug === 'algebra2') {
    const allowedSubtopics = completedTopics ? await getUnlockedAlgebra2Subtopics(completedTopics) : undefined
    const questions = await getAlgebra2Questions(totalQuestions, allowedSubtopics)
    return (questions).map((q: OptionQuestion, i: number) => {
      const shuffled = shuffleOptions(q)
      return {
        id: i,
        question: q.question as string,
        options: shuffled.options,
        correctAnswer: shuffled.correctAnswer,
        answerIndex: shuffled.answerIndex,
        explanation: q.explanation as string,
        difficulty: q.difficulty,
        type: 'multiple-choice'
      } as MatchQuestion
    })
  }

  // If cumulative, get mixed questions from all available topics
  if (topicSlug === 'cumulative') {
    return await generateCumulativeQuestions(totalQuestions, completedTopics)
  }

  // If a topicSlug was provided but is not a unit-circle slug, fall back to
  // cumulative MCQs rather than silently returning unit-circle click-the-angle
  // drills (which leaked unit-circle questions into AP Calc and other courses
  // whose lesson slugs don't match bank topic slugs). NOTE both spellings: the
  // live routes queue matches under 'the-unit-circle', which previously slipped
  // through this guard and served cumulative calculus MCQs instead of the game.
  if (topicSlug && !UNIT_CIRCLE_SLUGS.has(topicSlug)) {
    if (meta) meta.fellBack = true
    return await generateCumulativeQuestions(totalQuestions, completedTopics)
  }

  // Default (no topicSlug, or a unit-circle slug): the click-the-position game.
  //
  // There are 16 positions × 2 prompt types (find-angle / find-coordinate) = 32
  // distinct questions. Build the full set, shuffle, and take what's asked, so a
  // match never repeats a question until all 32 are exhausted — which never
  // happens in a first-to-10 game. Only a request beyond 32 wraps with reuse.
  // (The old version deduped on POSITION only, so it could still serve the exact
  // same question twice once 16 positions were used, and drew a fresh random set
  // each call with no upper bound on repeats.)
  type UnitCircleType = 'find-angle' | 'find-coordinate'
  const promptFor = (position: UnitCirclePosition, type: UnitCircleType): string =>
    type === 'find-angle'
      ? `Click the position for angle ${position.angle}°`
      : `Click the position for coordinate ${formatCoordinate(position.x, position.y)}`

  // answerIndex is the position's index in UNIT_CIRCLE_POSITIONS — the client
  // clicks a position and submits that index, which the answer route compares
  // against this. Do not change without updating both sides.
  const pool: Question[] = []
  UNIT_CIRCLE_POSITIONS.forEach((position, idx) => {
    for (const type of ['find-angle', 'find-coordinate'] as UnitCircleType[]) {
      pool.push({ id: 0, type, target: position, prompt: promptFor(position, type), answerIndex: idx })
    }
  })
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  // Cap at the full distinct set (32): the speed-race buffer is 40, but storing
  // more than 32 would just repeat questions inside gameData. The answer route
  // cycles this buffer with a modulo index, and a first-to-10 game never reaches
  // 32 answers, so a player never sees a repeat.
  const count = Math.min(totalQuestions, pool.length)
  const questions: Question[] = []
  for (let i = 0; i < count; i++) {
    questions.push({ ...pool[i], id: i })
  }

  return questions as unknown as MatchQuestion[];
}

/**
 * Generate cumulative questions from multiple topics
 */
async function generateCumulativeQuestions(totalQuestions: number, completedTopics?: string[]): Promise<MatchQuestion[]> {
  const questions: MatchQuestion[] = []

  // Gather questions from all MCQ banks
  const allBankQuestions: MatchQuestion[] = []

  // Reflection-refraction questions
  const rrQuestions = ((await getQuestionSet(2))).map((q, i) => {
    const shuffled = shuffleOptions({ options: (q as unknown as Record<string, unknown>).options as string[], correctAnswer: q.correctAnswer } as OptionQuestion)
    return {
      id: i,
      question: (q as unknown as Record<string, unknown>).question as string,
      options: shuffled.options,
      correctAnswer: shuffled.correctAnswer,
      answerIndex: shuffled.answerIndex,
      explanation: (q as unknown as Record<string, unknown>).explanation as string,
      type: 'multiple-choice'
    } as MatchQuestion
  })
  allBankQuestions.push(...rrQuestions)

  // Derivatives
  const dQuestions = ((await getDerivativeQuestions(3))).map((q, i) => {
    const shuffled = shuffleOptions(q as unknown as OptionQuestion)
    return { id: i, question: q.question, options: shuffled.options, correctAnswer: shuffled.correctAnswer, answerIndex: shuffled.answerIndex, explanation: q.explanation, difficulty: q.difficulty, type: 'multiple-choice' } as MatchQuestion
  })
  allBankQuestions.push(...dQuestions)

  // Limits
  const lQuestions = ((await getLimitQuestions(3))).map((q, i) => {
    const shuffled = shuffleOptions(q as unknown as OptionQuestion)
    return { id: i, question: q.question, options: shuffled.options, correctAnswer: shuffled.correctAnswer, answerIndex: shuffled.answerIndex, explanation: q.explanation, difficulty: q.difficulty, type: 'multiple-choice' } as MatchQuestion
  })
  allBankQuestions.push(...lQuestions)

  // Integrals
  const iQuestions = ((await getIntegralQuestions(1))).map((q, i) => {
    const shuffled = shuffleOptions(q as unknown as OptionQuestion)
    return { id: i, question: q.question, options: shuffled.options, correctAnswer: shuffled.correctAnswer, answerIndex: shuffled.answerIndex, explanation: q.explanation, difficulty: q.difficulty, type: 'multiple-choice' } as MatchQuestion
  })
  allBankQuestions.push(...iQuestions)

  // Algebra 2 — filtered to completed subtopics only
  const allowedSubtopics = completedTopics ? await getUnlockedAlgebra2Subtopics(completedTopics) : undefined
  const a2Questions = ((await getAlgebra2Questions(1, allowedSubtopics))).map((q, i) => {
    const shuffled = shuffleOptions(q as unknown as OptionQuestion)
    return { id: i, question: q.question, options: shuffled.options, correctAnswer: shuffled.correctAnswer, answerIndex: shuffled.answerIndex, explanation: q.explanation, difficulty: q.difficulty, type: 'multiple-choice' } as MatchQuestion
  })
  allBankQuestions.push(...a2Questions)

  // Parametric equations
  const paramQuestions = ((await getParametricQuestions(1))).map((q, i) => {
    const shuffled = shuffleOptions(q as unknown as OptionQuestion)
    return { id: i, question: q.question, options: shuffled.options, correctAnswer: shuffled.correctAnswer, answerIndex: shuffled.answerIndex, explanation: q.explanation, difficulty: q.difficulty, type: 'multiple-choice' } as MatchQuestion
  })
  allBankQuestions.push(...paramQuestions)

  // Vectors
  const vecQuestions = ((await getVectorQuestions(1))).map((q, i) => {
    const shuffled = shuffleOptions(q as unknown as OptionQuestion)
    return { id: i, question: q.question, options: shuffled.options, correctAnswer: shuffled.correctAnswer, answerIndex: shuffled.answerIndex, explanation: q.explanation, difficulty: q.difficulty, type: 'multiple-choice' } as MatchQuestion
  })
  allBankQuestions.push(...vecQuestions)

  // Polar coordinates
  const polarQuestions = ((await getPolarQuestions(1))).map((q, i) => {
    const shuffled = shuffleOptions(q as unknown as OptionQuestion)
    return { id: i, question: q.question, options: shuffled.options, correctAnswer: shuffled.correctAnswer, answerIndex: shuffled.answerIndex, explanation: q.explanation, difficulty: q.difficulty, type: 'multiple-choice' } as MatchQuestion
  })
  allBankQuestions.push(...polarQuestions)

  questions.push(...allBankQuestions)

  // Shuffle the combined questions
  for (let i = questions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [questions[i], questions[j]] = [questions[j], questions[i]]
  }

  // Take only what we need and re-index
  const result = questions.slice(0, totalQuestions)
  result.forEach((q, i) => q.id = i)

  return result
}

/**
 * Check if the clicked position matches the target
 */
export function checkAnswer(
  clickedIndex: number,
  targetPosition: UnitCirclePosition
): boolean {
  const clicked = UNIT_CIRCLE_POSITIONS[clickedIndex];
  
  // Check if angle matches (with some tolerance for floating point)
  return Math.abs(clicked.angle - targetPosition.angle) < 0.1;
}

/**
 * Calculate Elo MMR change
 */
export function calculateMMRChange(
  playerMMR: number,
  opponentMMR: number,
  playerWon: boolean,
  totalMatches: number
): number {
  // Determine K-factor based on experience
  let kFactor: number;
  if (totalMatches < 10) {
    kFactor = 40; // New players
  } else if (totalMatches < 30) {
    kFactor = 32; // Intermediate
  } else if (playerMMR >= 2000) {
    kFactor = 16; // High-rated players
  } else {
    kFactor = 24; // Experienced players
  }

  // Calculate expected score
  const expectedScore = 1 / (1 + Math.pow(10, (opponentMMR - playerMMR) / 400));
  
  // Actual score (1 for win, 0 for loss, 0.5 for tie - though we don't have ties in this game)
  const actualScore = playerWon ? 1 : 0;
  
  // Calculate MMR change
  const mmrChange = Math.round(kFactor * (actualScore - expectedScore));
  
  return mmrChange;
}

/**
 * Determine rank based on MMR
 */
export function getRankFromMMR(mmr: number): string {
  // Thresholds live in competitive-ranks.ts (shared with the hub's rank bar).
  return rankTierForMMR(mmr).name;
}
