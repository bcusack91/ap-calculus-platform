/**
 * SAT Practice Test 6 ("form v5"): one fixed, adaptive full-length form built
 * from items written only for it (see ./types.ts for why).
 *
 * Unlike Practice Tests 1-5 this form is not drawn from pools, so it does not
 * depend on the form version (v1-v4 are versions of the pool draw): every
 * version builds the same Test 6, and the pool forms are untouched. Module 2
 * comes in two authored routes, harder and easier, served by the same
 * routing rule as the other tests (routedModule2 in ../test-generator.ts).
 * The pre-built, unrouted Module 2 is the harder route: the runner swaps in
 * the earned route before Module 2 starts, so the unrouted module is only a
 * fallback (graded on the unrouted curve, as on every other form).
 *
 * The mini format is the two Module 1s.
 */
import type {
  SatFormVersion,
  SatRoute,
  SATFullTest,
  SATSectionType,
  SATTestQuestion,
  SATTestSection,
  SatTestFormat,
} from '../test-generator'
import type { SatFormV5Item, SatFormV5ModuleKey } from './types'
import { SAT_V5_RW_MODULE_1 } from './rw-module-1'
import { SAT_V5_RW_MODULE_2_HARDER } from './rw-module-2-harder'
import { SAT_V5_RW_MODULE_2_EASIER } from './rw-module-2-easier'
import { SAT_V5_MATH_MODULE_1 } from './math-module-1'
import { SAT_V5_MATH_MODULE_2_HARDER } from './math-module-2-harder'
import { SAT_V5_MATH_MODULE_2_EASIER } from './math-module-2-easier'

export type { SatFormV5Item, SatFormV5ModuleKey } from './types'

/** The practice-test number this form is served as. */
export const SAT_FORM_V5_TEST_NUMBER = 6

export const SAT_FORM_V5_MODULES: Readonly<Record<SatFormV5ModuleKey, readonly SatFormV5Item[]>> = {
  rw1: SAT_V5_RW_MODULE_1,
  rw2Harder: SAT_V5_RW_MODULE_2_HARDER,
  rw2Easier: SAT_V5_RW_MODULE_2_EASIER,
  math1: SAT_V5_MATH_MODULE_1,
  math2Harder: SAT_V5_MATH_MODULE_2_HARDER,
  math2Easier: SAT_V5_MATH_MODULE_2_EASIER,
}

/** Every form v5 item, module by module. */
export const SAT_FORM_V5_ITEMS: readonly SatFormV5Item[] = Object.values(SAT_FORM_V5_MODULES).flat()

const DOMAIN_CATEGORY: Record<SatFormV5Item['domain'], string> = {
  'craft-structure': 'Craft and Structure',
  'information-ideas': 'Information and Ideas',
  conventions: 'Standard English Conventions',
  expression: 'Expression of Ideas',
  algebra: 'Algebra',
  advanced: 'Advanced Math',
  'problem-solving': 'Problem-Solving and Data Analysis',
  geometry: 'Geometry and Trigonometry',
}

const isMath = (key: SatFormV5ModuleKey) => key.startsWith('math')

/** A form v5 item as a served test question (options in authored order). */
function toQuestion(item: SatFormV5Item, section: SATSectionType): SATTestQuestion {
  const base: SATTestQuestion = {
    id: item.id,
    question: item.question,
    options: [...item.options],
    correctIndex: item.correctIndex,
    explanation: item.explanation,
    category: DOMAIN_CATEGORY[item.domain],
    difficulty: item.difficulty,
    section,
    sourceSlug: item.topicSlug,
    domain: item.domain,
  }
  if ('gridIn' in item) return { ...base, gridIn: { ...item.gridIn, acceptableAnswers: [...item.gridIn.acceptableAnswers] } }
  return { ...base, optionExplanations: [...item.optionExplanations] }
}

const SECTION_META: Record<SatFormV5ModuleKey, Omit<SATTestSection, 'questions' | 'questionCount'>> = {
  rw1: { id: 'rw-1', name: 'Reading & Writing: Module 1', section: 'reading-writing', moduleNum: 1, timeLimitSeconds: 32 * 60 },
  rw2Harder: { id: 'rw-2', name: 'Reading & Writing: Module 2', section: 'reading-writing', moduleNum: 2, timeLimitSeconds: 32 * 60 },
  rw2Easier: { id: 'rw-2', name: 'Reading & Writing: Module 2', section: 'reading-writing', moduleNum: 2, timeLimitSeconds: 32 * 60 },
  math1: { id: 'math-1', name: 'Math: Module 1', section: 'math', moduleNum: 1, timeLimitSeconds: 35 * 60 },
  math2Harder: { id: 'math-2', name: 'Math: Module 2', section: 'math', moduleNum: 2, timeLimitSeconds: 35 * 60 },
  math2Easier: { id: 'math-2', name: 'Math: Module 2', section: 'math', moduleNum: 2, timeLimitSeconds: 35 * 60 },
}

/** One authored module as a test section (a fresh copy each call). */
export function satFormV5Section(key: SatFormV5ModuleKey, tier?: SATTestSection['tier']): SATTestSection {
  const meta = SECTION_META[key]
  const questions = SAT_FORM_V5_MODULES[key].map((item) => toQuestion(item, isMath(key) ? 'math' : 'reading-writing'))
  return { ...meta, ...(tier ? { tier } : {}), questionCount: questions.length, questions }
}

/** The Module 2 a route serves for a section ('harder' -> hard tier, 'easier' -> easy tier). */
export function satFormV5Module2(section: SATSectionType, route: SatRoute): SATTestSection {
  const key: SatFormV5ModuleKey =
    section === 'reading-writing' ? (route === 'harder' ? 'rw2Harder' : 'rw2Easier') : route === 'harder' ? 'math2Harder' : 'math2Easier'
  return satFormV5Section(key, route === 'harder' ? 'hard' : 'easy')
}

/**
 * Practice Test 6, unrouted, in `format`. `version` only rides along on the
 * test object (so routing and submit treat it like any other test); it does
 * not change the items.
 */
export function buildSatFormV5(format: SatTestFormat, version: SatFormVersion): SATFullTest {
  const sections: SATTestSection[] =
    format === 'full'
      ? [satFormV5Section('rw1'), satFormV5Section('rw2Harder'), satFormV5Section('math1'), satFormV5Section('math2Harder')]
      : [
          { ...satFormV5Section('rw1'), name: 'Reading & Writing' },
          { ...satFormV5Section('math1'), name: 'Math' },
        ]
  return {
    testNumber: SAT_FORM_V5_TEST_NUMBER,
    format,
    sections,
    totalQuestions: sections.reduce((s, sec) => s + sec.questionCount, 0),
    totalTimeSeconds: sections.reduce((s, sec) => s + sec.timeLimitSeconds, 0),
    ...(version === 1 ? {} : { formVersion: version }),
  }
}
