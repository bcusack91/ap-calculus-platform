/**
 * Exit quizzes of the SAT math topics cut to one-hour lessons
 * (src/lib/sat-topic-split.ts). No item was written for them: each topic
 * draws the templates of the old pools that test what ITS lesson teaches
 * (sat-split-pools.json, sorted item by item on 2026-12-07; an item can come
 * from another old pool when its skill is taught here). The 700-800 share is
 * blended in by index.ts through hardTierFor, which reads the same file.
 *
 * The old pools are untouched: the practice tests and diagnostics still draw
 * from them under the old slugs.
 */
import type { ExitQuizQuestion } from './sat-linear-equations-inequalities'
import { generateExitQuiz as quadratics } from './sat-quadratic-equations'
import { generateExitQuiz as polynomials } from './sat-polynomials-factoring'
import { generateExitQuiz as exponents } from './sat-exponents-radicals'
import { generateExitQuiz as exponential } from './sat-exponential-functions'
import { generateExitQuiz as functions } from './sat-nonlinear-equations-functions'
import { generateExitQuiz as linearEquations } from './sat-linear-equations-inequalities'
import { generateExitQuiz as systems } from './sat-systems-linear-equations'
import { generateExitQuiz as inequalities } from './sat-linear-inequalities-graphs'
import { generateExitQuiz as functionsAlgebra } from './sat-functions'
import { generateExitQuiz as ratios } from './sat-ratios-proportions-percents'
import { generateExitQuiz as statistics } from './sat-statistics-data-interpretation'
import { generateExitQuiz as dataStatistics } from './sat-data-statistics'
import { generateExitQuiz as probability } from './sat-probability-two-way-tables'
import { generateExitQuiz as scatterplots } from './sat-scatterplots-line-fit'
import { generateExitQuiz as geometryBasics } from './sat-geometry-basics'
import { generateExitQuiz as geometryTrig } from './sat-geometry-trigonometry'
import { generateExitQuiz as circles } from './sat-circles'
import pools from './sat-split-pools.json'
import { hardTierFor } from './sat-hard-tier'

type Tier = 'easy' | 'medium' | 'hard'
type Draw = (count?: number, topicSlug?: string, difficulty?: Tier) => ExitQuizQuestion[]

const BASE_POOLS: Record<string, Draw> = {
  'sat-quadratic-equations': quadratics,
  'sat-polynomials-factoring': polynomials,
  'sat-exponents-radicals': exponents,
  'sat-exponential-functions': exponential,
  'sat-nonlinear-equations-functions': functions,
  'sat-linear-equations-inequalities': linearEquations as Draw,
  'sat-systems-linear-equations': systems as Draw,
  'sat-linear-inequalities-graphs': inequalities as Draw,
  'sat-functions': functionsAlgebra as Draw,
  'sat-ratios-proportions-percents': ratios as Draw,
  'sat-statistics-data-interpretation': statistics as Draw,
  'sat-data-statistics': dataStatistics as Draw,
  'sat-probability-two-way-tables': probability as Draw,
  'sat-scatterplots-line-fit': scatterplots as Draw,
  'sat-geometry-basics': geometryBasics as Draw,
  'sat-geometry-trigonometry': geometryTrig as Draw,
  'sat-circles': circles as Draw,
}

export const SAT_SPLIT_POOLS = pools as Record<string, { templates: Record<string, string[]>; hard: string[] }>

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const FILL: Record<Tier, Tier[]> = { easy: ['easy', 'medium', 'hard'], medium: ['medium', 'easy', 'hard'], hard: ['hard', 'medium', 'easy'] }

export function generateExitQuiz(count: number = 10, topicSlug?: string, difficulty?: Tier): ExitQuizQuestion[] {
  const spec = topicSlug ? SAT_SPLIT_POOLS[topicSlug] : undefined
  if (!spec) return []
  // One fresh draw of every template of each old pool, then this topic's.
  const mine: ExitQuizQuestion[] = []
  for (const base of Object.keys(spec.templates).sort()) {
    const ids = new Set(spec.templates[base])
    mine.push(...BASE_POOLS[base](1000, base).filter((q) => ids.has(q.id)))
  }
  if (!difficulty) {
    // A topic with few templates of its own (word problems) fills the quiz
    // from its 700-800 items rather than running short.
    const drawn = shuffle(mine).slice(0, count)
    return drawn.length < count ? [...drawn, ...shuffle(hardTierFor(topicSlug!)).slice(0, count - drawn.length)] : drawn
  }
  const picked: ExitQuizQuestion[] = []
  for (const tier of FILL[difficulty]) {
    for (const q of shuffle(mine.filter((x) => (x.difficulty ?? 'medium') === tier))) {
      if (picked.length >= count) break
      picked.push(q)
    }
  }
  return shuffle(picked)
}
