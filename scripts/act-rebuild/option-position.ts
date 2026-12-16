/**
 * Finds text that names an answer option by its POSITION ("the last choice",
 * "the first two options", "option B"). Options are shuffled on screen, so a
 * position points at a different option for the student: quote the option instead.
 * Used by the ACT gates and tests/lib/act-option-position.test.ts.
 */
const ORD = '(?:first|second|third|fourth|last|final|middle|1st|2nd|3rd|4th)'
const NOUN = '(?:choice|option|answer|alternative|distractor)s?'
const PATTERNS = [
  // "the last choice", "the first two options", "the second and third answers"
  new RegExp(`\\b${ORD}(?:(?: and| or|,)(?: the)? ${ORD})?(?:[ -](?:two|three|2|3|wrong|other|listed|remaining|answer))*[ -]${NOUN}\\b`, 'gi'),
  // "option B", "choices A and C", "answer (D)": capital letter only, and "A" only before punctuation or and/or
  new RegExp(`\\b(?:[Oo]ption|[Cc]hoice)s? \\(?(?:[B-D]\\b|A(?=[).,;:]| and | or ))`, 'g'),
]
/** Advice about working through the choices in order, not a pointer to one option. */
const ADVICE = [
  /^first (?:choice|option|answer) (?:that|you)\b/i, // "the first choice that works"
  /^(?:first|middle) choice(?=,? (?:and finds|finds it|20 goats)|, finds| first\b)/i, // a scenario about testing choices
  /^first-choice college/i,
  /^(?:first|last|second|final) answer(?! choice)/i, // "a sign on the first answer" = the first result computed
]

export function optionPositionHits(text: string | null | undefined): string[] {
  if (!text) return []
  const hits: string[] = []
  for (const re of PATTERNS) {
    for (const m of text.matchAll(re)) {
      const rest = text.slice(m.index)
      if (!ADVICE.some((a) => a.test(rest))) hits.push(text.slice(Math.max(0, m.index - 40), m.index + m[0].length + 40).replace(/\s+/g, ' '))
    }
  }
  return hits
}
