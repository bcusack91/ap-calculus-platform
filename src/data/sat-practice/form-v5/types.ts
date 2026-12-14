/**
 * SAT Practice Test 6 ("form v5"): a fixed form written ONLY for this test.
 *
 * Practice Tests 1-5 draw from the lesson exit-quiz pools, so part of a score
 * on them can be recall of items the student already met in a lesson. Every
 * item here appears nowhere else on the site (guarded by
 * tests/lib/sat-form-v5.test.ts, which compares stem fingerprints against the
 * exit pools, the diagnostic, the passage bank, the conventions bank, the
 * question banks and the lesson files).
 *
 * Items are static: options are served in authored order (math choices stay
 * in ascending order, as on the real exam), so `correctIndex` and
 * `optionExplanations` line up with what the student sees. Ids are stable:
 * never renumber or reuse one (stored attempts are graded by id).
 */
import type { MathDomain, RWDomain } from '../test-generator'

export type SatFormV5Difficulty = 'easy' | 'medium' | 'hard'

/** College Board skill the item tests (for audits and reports). */
export type SatFormV5Skill =
  | 'words-in-context'
  | 'text-structure-purpose'
  | 'cross-text-connections'
  | 'central-ideas-details'
  | 'command-of-evidence-textual'
  | 'command-of-evidence-quantitative'
  | 'inferences'
  | 'boundaries'
  | 'form-structure-sense'
  | 'transitions'
  | 'rhetorical-synthesis'
  | 'linear'
  | 'advanced'
  | 'data'
  | 'geometry'

interface SatFormV5Base {
  /** Stable id, 'sat-v5-<module>-NN'. Never renumber. */
  id: string
  question: string
  explanation: string
  difficulty: SatFormV5Difficulty
  domain: RWDomain | MathDomain
  skill: SatFormV5Skill
  /** An existing SAT topic slug (the forms' domain pools), for reports and the answer log. */
  topicSlug: string
}

/** A four-choice item. */
export interface SatFormV5Choice extends SatFormV5Base {
  options: [string, string, string, string]
  correctIndex: 0 | 1 | 2 | 3
  /** Why each choice is right or wrong, aligned to `options`. No letter references. */
  optionExplanations: [string, string, string, string]
}

/** A student-produced response (grid-in) item, graded by gradeGridIn. */
export interface SatFormV5GridIn extends SatFormV5Base {
  options: []
  correctIndex: -1
  gridIn: { correctAnswer: number; acceptableAnswers: number[]; tolerance: number }
}

export type SatFormV5Item = SatFormV5Choice | SatFormV5GridIn

/** The six authored modules: Module 1 per section plus both Module 2 routes. */
export type SatFormV5ModuleKey = 'rw1' | 'rw2Harder' | 'rw2Easier' | 'math1' | 'math2Harder' | 'math2Easier'
