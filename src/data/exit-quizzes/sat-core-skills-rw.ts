/**
 * Exit quizzes of five SAT Core Skills Reading and Writing twins (the easy
 * foundations track, `<base>-core-skills`).
 *
 * A Core Skills twin normally draws the EASY tier of its base topic's old pool
 * (index.ts). For these five, every item of the old pool was off-format: rule
 * recall, strategy questions and one-sentence texts. So the twins serve their
 * own pools instead (2026-12-14): 40 items each, written in Digital SAT format
 * at Core difficulty (sat-rw-authored/<twin slug>.json). Each item is one
 * short text plus an official stem, and literary quotations were checked
 * word for word against Project Gutenberg. Items are tagged easy (30) and
 * light-medium (10). None is hard, so the Core Skills modules
 * (core-skills-modules.ts) can draw every item.
 *
 * The old pools are untouched. The practice tests, the diagnostic and the
 * 700-800 twins still draw from them under the base slugs.
 */
import type { ExitQuizQuestion } from './sat-linear-equations-inequalities'
import centralIdeasDetails from './sat-rw-authored/sat-central-ideas-details-core-skills.json'
import commandEvidence from './sat-rw-authored/sat-command-evidence-core-skills.json'
import punctuation from './sat-rw-authored/sat-punctuation-core-skills.json'
import sentenceStructure from './sat-rw-authored/sat-sentence-structure-core-skills.json'
import transitionsOrganization from './sat-rw-authored/sat-transitions-organization-core-skills.json'

type Tier = 'easy' | 'medium' | 'hard'
type AuthoredItem = { id: string; question: string; options: string[]; correctIndex: number; explanation: string; difficulty: string }

const authored = (items: AuthoredItem[], category: string): ExitQuizQuestion[] =>
  items.map((q) => ({ id: q.id, question: q.question, options: [...q.options], correctIndex: q.correctIndex, explanation: q.explanation, category, difficulty: q.difficulty as Tier }))

/** The Core Skills twins with a pool of their own, by twin slug. */
export const SAT_CORE_RW_POOLS: Record<string, ExitQuizQuestion[]> = {
  'sat-central-ideas-details-core-skills': authored(centralIdeasDetails, 'Central Ideas and Details'),
  'sat-command-evidence-core-skills': authored(commandEvidence, 'Command of Evidence'),
  'sat-punctuation-core-skills': authored(punctuation, 'Punctuation'),
  'sat-sentence-structure-core-skills': authored(sentenceStructure, 'Sentence Structure'),
  'sat-transitions-organization-core-skills': authored(transitionsOrganization, 'Transitions'),
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const FILL: Record<Tier, Tier[]> = { easy: ['easy', 'medium', 'hard'], medium: ['medium', 'easy', 'hard'], hard: ['hard', 'medium', 'easy'] }

/** Same draw as the old pools: a tier is filled first, then its neighbours. */
export function generateExitQuiz(count: number = 10, topicSlug?: string, difficulty?: Tier): ExitQuizQuestion[] {
  const pool = topicSlug ? SAT_CORE_RW_POOLS[topicSlug] : undefined
  if (!pool) return []
  if (!difficulty) return shuffle(pool).slice(0, count).map((q) => ({ ...q, options: [...q.options] }))
  const picked: ExitQuizQuestion[] = []
  for (const tier of FILL[difficulty]) {
    for (const q of shuffle(pool.filter((x) => (x.difficulty ?? 'medium') === tier))) {
      if (picked.length >= count) break
      picked.push({ ...q, options: [...q.options] })
    }
  }
  return shuffle(picked)
}
