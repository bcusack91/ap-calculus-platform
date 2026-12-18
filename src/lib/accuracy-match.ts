/**
 * Who wins an Accuracy Challenge (owner, 2026-12-16: "1 right should not beat
 * 19/20"). Scored out of EVERY question in the match: one still unanswered when
 * the clock runs out counts as wrong. Equal scores go to the player who
 * answered more, then to the one who finished sooner. Equal on all three is a
 * tie. A passage match (`accuracyOnly`) is decided by correct answers alone:
 * equal scores are a tie, however fast either player was (owner, 2026-12-18).
 * Pure; shared by every place that ends a match (match/[id]/answer,
 * match/[id]/complete, ghosts and Rivals) so they cannot disagree.
 */
export type AccuracyAnswer = { correct: boolean; /** Server time (ms); missing on old rows. */ at?: number }

export interface AccuracySide {
  correct: number
  answered: number
  /** Correct share of all the match's questions, 0 to 1. */
  share: number
  /** When the last answer came in, or null. */
  finishedAt: number | null
}

export function accuracySide(answers: readonly AccuracyAnswer[] | null | undefined, totalQuestions: number): AccuracySide {
  const list = answers ?? []
  const correct = list.filter((a) => a.correct).length
  const last = list[list.length - 1]?.at
  return {
    correct,
    answered: list.length,
    share: totalQuestions > 0 ? Math.min(1, correct / totalQuestions) : 0,
    finishedAt: typeof last === 'number' ? last : null,
  }
}

export function accuracyMatchWinner(p1: AccuracySide, p2: AccuracySide, opts: { accuracyOnly?: boolean } = {}): 'player1' | 'player2' | null {
  if (p1.correct !== p2.correct) return p1.correct > p2.correct ? 'player1' : 'player2'
  if (opts.accuracyOnly) return null
  if (p1.answered !== p2.answered) return p1.answered > p2.answered ? 'player1' : 'player2'
  if (p1.finishedAt !== null && p2.finishedAt !== null && p1.finishedAt !== p2.finishedAt) return p1.finishedAt < p2.finishedAt ? 'player1' : 'player2'
  return null
}
