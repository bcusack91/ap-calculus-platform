import { diagnosticItemKey } from '@/lib/ap-topic-canonical'
import type { UnitPoolQuestion } from '@/lib/unit-tests/engine'

/** Questions written for layout 2 (src/data/unit-tests/extra/<course>.json), marked so layout 1 never draws them. */
export const asAdded = (rows: Omit<UnitPoolQuestion, 'addedIn'>[]): UnitPoolQuestion[] => rows.map((q) => ({ ...q, addedIn: 2 as const }))

/** The pool with fuller explanations (src/data/unit-tests/explanations/<course>.json, keyed by stem) where one was written. */
export const withExplanations = <T extends UnitPoolQuestion>(pool: T[], byStem: Record<string, string>): T[] =>
  pool.map((q) => {
    const explanation = byStem[diagnosticItemKey(q.question)]
    return explanation ? { ...q, explanation } : q
  })
