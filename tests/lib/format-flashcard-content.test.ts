import { describe, it, expect } from 'vitest'
import { formatFlashcardContent } from '@/lib/format-flashcard-content'

/**
 * The formatter auto-wraps plain-text equations so legacy flashcards render
 * through KaTeX. Inside prose it wraps "arithmetic runs" — which used to treat
 * any digits joined by a slash as arithmetic, so a history card reading
 * "Studies of 9/11" typeset the date as the fraction nine-elevenths.
 */
describe('formatFlashcardContent — slashes in prose', () => {
  it('leaves a date written with a slash alone', () => {
    const prose = 'Studies of 9/11 changed how historians treat oral testimony.'
    expect(formatFlashcardContent(prose)).toBe(prose)
  })

  it('leaves slash idioms and ratios alone', () => {
    for (const prose of [
      'The library stays open 24/7 during finals week for enrolled students.',
      'Congress approved the measure in a 50/50 split decided by the chair.',
    ]) {
      expect(formatFlashcardContent(prose)).toBe(prose)
    }
  })

  it('still formats real arithmetic embedded in prose', () => {
    const out = formatFlashcardContent('Multiply the ones place: 4 × 5 = 20, then carry the 2.')
    expect(out).toContain('$')
    expect(out).toContain('\\times')
    // The trailing comma stays prose, outside the math span.
    expect(out).toContain('$,')
  })

  it('still converts a fraction when the run is genuinely arithmetic', () => {
    const out = formatFlashcardContent('Divide the sample so that 1/2 × 8 = 4 remains in each group.')
    expect(out).toContain('\\frac{1}{2}')
  })

  it('leaves prose with no arithmetic untouched', () => {
    const prose = 'The reaction rate doubled when temperature rose by 10 degrees.'
    expect(formatFlashcardContent(prose)).toBe(prose)
  })
})

/**
 * Safety net: when the guess at "this is an equation" damages a sentence, the
 * card falls back to its original plain text. Every case below is a live card
 * that printed as run-together italics or as half a formula.
 */
describe('formatFlashcardContent — falls back to plain text rather than mangle', () => {
  it.each([
    '3.0 or 3 (5 × 6 = 30, then place 1 decimal: 3.0)',
    'Product over sum: (R1 × R2) ÷ (R1 + R2). 6 Ω and 3 Ω → 18 ÷ 9 = 2 Ω.',
    'x^m · x^n = x^(m+n). When multiplying with the same base, add exponents.',
    'Q(t) = Cε(1 − e^(−t/RC)), I(t) = (ε/R)e^(−t/RC). Time constant τ = RC.',
    'How do you interpret R² = 0.64?',
    'b² = 13² − 5² = 169 − 25 = 144, so b = 12. Subtract when the hypotenuse is known.',
    '15. Negative × negative = positive.',
    'What does 4 × 1/3 mean?',
  ])('leaves %j as written', (card) => {
    expect(formatFlashcardContent(card)).toBe(card)
  })

  it('never leaves an unpaired dollar sign', () => {
    const out = formatFlashcardContent('Each step = 10×, so pH 3 is 100× as acidic as pH 5.')
    expect((out.match(/\$/g) || []).length % 2).toBe(0)
  })

  it('still typesets a clean standalone equation', () => {
    expect(formatFlashcardContent('a² - b² = (a + b)(a - b)')).toContain('$')
  })

  it('sets a multi-letter subscript upright as one label', () => {
    expect(formatFlashcardContent('In series: R_total = 4 + 4 + 4 = 12 Ω.')).toContain('R_{\\text{total}}')
  })
})
