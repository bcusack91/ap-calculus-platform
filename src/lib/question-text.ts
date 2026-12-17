/**
 * Helpers that look at a question's authored text (math in `$…$`, pipe tables,
 * fenced code) without rendering it.
 */

/**
 * About how many characters the reader SEES: LaTeX markup is not text, so
 * `$\dfrac{1}{2}$` counts as 2, not 14. Used to lay out answer tiles and to pace
 * the practice bots, which both used to measure the source.
 */
export function visibleLength(text: string): number {
  return text
    .replace(/\\(?:text|mathrm|operatorname|textbf|begin|end|left|right|displaystyle|d?frac|tfrac)(?![A-Za-z])/g, '')
    .replace(/\\[A-Za-z]+/g, 'x') // \pi, \lim: about one symbol
    .replace(/\\[^A-Za-z]/g, ' ')
    .replace(/[${}^_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim().length
}

/**
 * Reading & Writing items carry a passage (or notes, or two texts) above the
 * question, separated by a blank line; the last paragraph is the question.
 * A blank line inside a code fence is part of the program, not a break, and a
 * stem that ENDS in code or a table has no question to split off.
 */
export function splitPassage(text: string): { passage: string | null; stem: string } {
  let cut = text.lastIndexOf('\n\n')
  while (cut >= 0 && (text.slice(0, cut).match(/```/g)?.length ?? 0) % 2 === 1) cut = text.lastIndexOf('\n\n', cut - 1)
  if (cut < 0) return { passage: null, stem: text }
  const stem = text.slice(cut + 2).trim()
  if (stem === '' || stem.startsWith('```') || stem.startsWith('|')) return { passage: null, stem: text }
  return { passage: text.slice(0, cut).trim(), stem }
}
