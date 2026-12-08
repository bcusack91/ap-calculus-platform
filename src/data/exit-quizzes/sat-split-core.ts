/**
 * The draw shared by every SAT topic cut to a one-hour lesson
 * (src/lib/sat-topic-split.ts): math in sat-split.ts, Reading and Writing in
 * sat-split-rw.ts. Kept apart from both so that neither section's quiz loads
 * the other section's pools.
 *
 * A topic's items are the templates of the old pools listed for it in
 * sat-split-pools.json, plus any items written for the topic itself. The
 * 700-800 share is blended in by index.ts through hardTierFor, which reads
 * the same file.
 */
import type { ExitQuizQuestion } from './sat-linear-equations-inequalities'
import pools from './sat-split-pools.json'
import { hardTierFor } from './sat-hard-tier'

export type SplitTier = 'easy' | 'medium' | 'hard'
export type SplitDraw = (count?: number, topicSlug?: string, difficulty?: SplitTier) => ExitQuizQuestion[]

export const SAT_SPLIT_POOLS = pools as Record<string, { templates: Record<string, string[]>; hard: string[] }>

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const FILL: Record<SplitTier, SplitTier[]> = { easy: ['easy', 'medium', 'hard'], medium: ['medium', 'easy', 'hard'], hard: ['hard', 'medium', 'easy'] }

export interface SplitQuizOptions {
  /** Items written for a topic itself (no old pool holds them), by topic slug. */
  authored?: Record<string, ExitQuizQuestion[]>
  /** Applied to every item taken from an old pool (to drop what described the old lesson). */
  adapt?: (q: ExitQuizQuestion) => ExitQuizQuestion
  /**
   * A quiz asked for at one difficulty is also filled from the topic's 700-800
   * items when its own run short (a topic with fewer than `count` sorted
   * items). Off for math, whose stored attempts replay the draw as it was.
   */
  fillTieredFromHardTier?: boolean
}

export function makeSplitExitQuiz(basePools: Record<string, SplitDraw>, options: SplitQuizOptions = {}) {
  return function generateExitQuiz(count: number = 10, topicSlug?: string, difficulty?: SplitTier): ExitQuizQuestion[] {
    const spec = topicSlug ? SAT_SPLIT_POOLS[topicSlug] : undefined
    if (!spec) return []
    // One fresh draw of every template of each old pool, then this topic's.
    const mine: ExitQuizQuestion[] = []
    for (const base of Object.keys(spec.templates).sort()) {
      const ids = new Set(spec.templates[base])
      const drawn = basePools[base](1000, base).filter((q) => ids.has(q.id))
      mine.push(...(options.adapt ? drawn.map(options.adapt) : drawn))
    }
    mine.push(...(options.authored?.[topicSlug!] ?? []))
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
    if (options.fillTieredFromHardTier && picked.length < count) picked.push(...shuffle(hardTierFor(topicSlug!)).slice(0, count - picked.length))
    return shuffle(picked)
  }
}
