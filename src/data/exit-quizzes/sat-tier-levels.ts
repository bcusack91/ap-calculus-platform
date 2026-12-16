/**
 * How hard the 500 original 700-800 MATH items (sat-hard-tier.ts) really are.
 *
 * Every item was judged in December 2026 against the real digital SAT:
 *
 *   top     the last questions of the harder Math Module 2
 *   hard    an ordinary question of that module
 *   medium  a two-step question any module could hold (read a table, set up
 *           one equation, apply one percent)
 *
 * The lists hold item numbers (`<slug>-hard-<n>`); a math item in neither list
 * is medium. The items themselves keep their stored `difficulty: 'hard'`,
 * because the frozen practice-test forms, the diagnostic draw and stored
 * attempts read it. Reading and Writing items were not re-judged.
 */
import type { ExitQuizQuestion } from './sat-linear-equations-inequalities'

export type SatTierLevel = 'top' | 'hard' | 'medium'

const JUDGED: Record<string, { top: number[]; hard: number[] }> = {
  'sat-linear-equations-inequalities': { top: [], hard: [2, 5, 10, 12, 16, 20, 21, 23, 27, 29, 30, 36, 37, 38, 40, 43, 47, 48] },
  'sat-systems-linear-equations': { top: [], hard: [2, 5, 6, 7, 12, 14, 16, 17, 19, 21, 22, 24] },
  'sat-linear-inequalities-graphs': { top: [], hard: [3, 9, 10, 14, 16, 19, 21, 24, 25] },
  'sat-ratios-proportions-percents': { top: [], hard: [1, 9, 10, 13, 16, 18, 19, 21, 23, 24] },
  'sat-functions': { top: [], hard: [4, 5, 9, 10, 11, 14, 16, 17, 19, 20, 21, 22, 24] },
  'sat-nonlinear-equations-functions': { top: [1, 16], hard: [2, 3, 9, 10, 12, 13, 15, 17, 20, 21, 22, 23, 24, 25] },
  'sat-quadratic-equations': { top: [], hard: [3, 4, 5, 6, 7, 9, 10, 11, 12, 15, 17, 19, 24, 25] },
  'sat-exponential-functions': { top: [5, 19], hard: [1, 4, 7, 9, 11, 12, 15, 16, 17, 18, 21, 23, 24, 25] },
  'sat-polynomials-factoring': { top: [17, 18, 22, 25], hard: [1, 2, 3, 4, 8, 9, 10, 11, 15, 16, 19, 20, 23, 24] },
  'sat-polynomial-rational-expressions': { top: [7, 12, 21], hard: [1, 3, 5, 6, 8, 9, 10, 11, 14, 15, 16, 17, 19, 20, 23, 24, 25] },
  'sat-exponents-radicals': { top: [], hard: [3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 17, 19, 21, 23, 24] },
  'sat-geometry-basics': { top: [7, 19], hard: [1, 4, 5, 8, 9, 11, 12, 13, 14, 17, 18, 21, 23, 24, 25] },
  'sat-geometry-trigonometry': { top: [11, 12, 33, 47], hard: [2, 3, 5, 6, 8, 9, 15, 17, 18, 19, 21, 23, 24, 28, 30, 32, 35, 38, 40, 41, 43, 44, 48] },
  'sat-circles': { top: [7, 24], hard: [1, 2, 3, 5, 6, 10, 11, 12, 13, 14, 16, 17, 18, 19, 22, 23] },
  'sat-statistics-data-interpretation': { top: [], hard: [1, 4, 7, 9, 11, 17, 18, 19, 25] },
  'sat-data-statistics': { top: [], hard: [3, 16, 17, 18] },
  'sat-scatterplots-line-fit': { top: [], hard: [1, 6, 12, 14, 15, 18, 19, 20, 22, 25] },
  'sat-probability-two-way-tables': { top: [], hard: [4, 8, 12, 13, 19, 25] },
}

/** The math topics whose tier was judged. */
export const JUDGED_TIER_SLUGS: readonly string[] = Object.keys(JUDGED)

/** The judged level of an original tier item, or null when it was not judged (Reading and Writing). */
export function satTierLevel(id: string | undefined): SatTierLevel | null {
  const m = /^(.+)-hard-(\d+)$/.exec(id ?? '')
  const judged = m ? JUDGED[m[1]] : undefined
  if (!m || !judged) return null
  const n = Number(m[2])
  return judged.top.includes(n) ? 'top' : judged.hard.includes(n) ? 'hard' : 'medium'
}

/** The item with an honest `difficulty`: a tier item judged medium says so. */
export function withHonestDifficulty(q: ExitQuizQuestion): ExitQuizQuestion {
  return satTierLevel(q.id) === 'medium' ? { ...q, difficulty: 'medium' } : q
}
