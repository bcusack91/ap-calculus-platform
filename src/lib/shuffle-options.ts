/**
 * Deterministically shuffle multiple-choice options using a seeded PRNG.
 * Ensures the correct answer position is uniformly distributed across questions
 * while remaining stable across re-renders for the same seed.
 */
/**
 * Uniform Fisher-Yates shuffle. Returns a NEW array; the input is not mutated.
 * Use this instead of the biased `.sort(() => Math.random() - 0.5)` idiom.
 */
export function shuffleArray<T>(arr: readonly T[]): T[] {
  const result = arr.slice()
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

/**
 * Options that name panels of the item's own figure ('Figure 1', 'Figure 2', …
 * or 'Figure A', 'Figure B', …, in sequence) — Assembling Objects items, whose
 * one SVG numbers its answer panels. Shuffling those would print "A. Figure 3,
 * B. Figure 1", so every surface keeps them in authored order; the authors
 * balance the key's position instead. No other course uses this exact shape.
 */
export function keepsAuthoredOrder(options: readonly string[]): boolean {
  if (options.length < 2) return false
  const numbered = options.every((o, i) => o === `Figure ${i + 1}`)
  const lettered = options.every((o, i) => o === `Figure ${String.fromCharCode(65 + i)}`)
  return numbered || lettered
}

/**
 * ACT English prints NO CHANGE first and "DELETE the underlined portion" last,
 * and the lessons teach students to expect that. They keep those places; the
 * options between them shuffle.
 */
const isFirstOption = (o: string) => /^\W*NO CHANGE\W*$/.test(o)
const isLastOption = (o: string) => /^\W*(?:DELETE|OMIT) the (?:underlined|bracketed)\b/.test(o)

/**
 * Which rules an exit-quiz answer's option index was recorded under. Answers
 * saved before 2 were shown with NO CHANGE shuffled like any option, and are
 * rebuilt that way (src/lib/exit-quiz-regrade.ts).
 */
export const OPTION_ORDER = 2

export function shuffleOptions(
  options: string[],
  correctIndex: number,
  seed: string,
  order: number = OPTION_ORDER,
): { options: string[]; correctIndex: number } {
  if (options.length <= 1 || keepsAuthoredOrder(options)) return { options, correctIndex }

  // Simple string hash (djb2-variant)
  let hash = 5381
  for (let i = 0; i < seed.length; i++) {
    hash = ((hash << 5) + hash + seed.charCodeAt(i)) | 0
  }

  // Fisher-Yates shuffle with LCG PRNG
  let indices = options.map((_, i) => i)
  for (let i = indices.length - 1; i > 0; i--) {
    hash = (hash * 1664525 + 1013904223) | 0
    const j = ((hash >>> 0) % (i + 1))
    ;[indices[i], indices[j]] = [indices[j], indices[i]]
  }

  if (order >= 2) {
    const rank = (i: number) => (isFirstOption(options[i]) ? 0 : isLastOption(options[i]) ? 2 : 1)
    indices = [0, 1, 2].flatMap((r) => indices.filter((i) => rank(i) === r))
  }

  return {
    options: indices.map(i => options[i]),
    correctIndex: indices.indexOf(correctIndex),
  }
}
