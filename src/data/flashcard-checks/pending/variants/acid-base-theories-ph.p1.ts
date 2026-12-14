// PENDING (Dec 2026 overhaul, W8b): written, validated and blind-solved, but NOT registered. This AP topic has no
// other card checks, so registering it would make the daily card check required for just these few cards. To go live:
// move this file to src/data/flashcard-checks/variants/ and run scripts/flashcard-checks/register.ts.
import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `acid-base-theories-ph`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What is the pH of a solution with [H⁺] = 2.5 × 10⁻⁴ M?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A glass of tomato juice has pH 4.00 at 25 °C. What is [H⁺] in the juice?`,
        options: [r`1.0 × 10⁻¹⁰ M`, r`1.0 × 10⁻⁴ M`, r`1.0 × 10⁴ M`, r`1.8 × 10⁻² M`],
        correctAnswer: 1,
        explanation: r`Reversing pH = −log[H⁺] gives [H⁺] = 10^(−pH) = 1.0 × 10⁻⁴ M. "1.0 × 10⁻¹⁰ M" is [OH⁻] (it uses 14.00 − 4.00), "1.0 × 10⁴ M" drops the minus sign, and "1.8 × 10⁻² M" uses e instead of 10 as the base (e⁻⁴ ≈ 0.018).`,
      },
      {
        question: r`A strong acid solution used to model stomach acid has [H⁺] = 10 mM. What is its pH?`,
        options: [r`−1.00`, r`5.00`, r`12.00`, r`2.00`],
        correctAnswer: 3,
        explanation: r`First convert: 10 mM = 10 × 10⁻³ M = 1.0 × 10⁻² M, so pH = −log(1.0 × 10⁻²) = 2.00. "−1.00" takes the log of 10 without converting from millimolar, "5.00" reads milli as micro (10 μM = 1.0 × 10⁻⁵ M), and "12.00" is the pOH.`,
      },
      {
        question: r`Lake A has a pH of 4.0 and lake B has a pH of 6.0. How does [H⁺] in lake A compare with [H⁺] in lake B?`,
        options: [r`100 times greater`, r`2 times greater`, r`100 times smaller`, r`1.5 times greater`],
        correctAnswer: 0,
        explanation: r`Each pH unit is a factor of 10 in [H⁺]: lake A has 1.0 × 10⁻⁴ M and lake B has 1.0 × 10⁻⁶ M, so A is 10² = 100 times greater. "2 times greater" treats the pH difference as the ratio, "100 times smaller" forgets that a lower pH means more H⁺, and "1.5 times greater" divides the two pH values.`,
      },
      {
        question: r`10.0 mL of a strong acid solution with [H⁺] = 1.0 × 10⁻² M is diluted with water to 1.00 L. What is the pH of the diluted solution?`,
        options: [r`2.00`, r`3.00`, r`4.00`, r`0.00`],
        correctAnswer: 2,
        explanation: r`Going from 10.0 mL to 1000 mL is a 100-fold dilution, so [H⁺] = 1.0 × 10⁻² / 100 = 1.0 × 10⁻⁴ M and pH = 4.00. "2.00" assumes dilution leaves the pH unchanged, "3.00" treats it as a tenfold dilution, and "0.00" multiplies by 100 instead of dividing, giving 1.0 M.`,
      },
      {
        question: r`A soft drink has [H⁺] = 5.0 × 10⁻⁴ M. Between which two whole-number values does its pH lie?`,
        options: [r`between 4 and 5`, r`between 10 and 11`, r`between 9 and 10`, r`between 3 and 4`],
        correctAnswer: 3,
        explanation: r`5.0 × 10⁻⁴ M lies between 1.0 × 10⁻⁴ M (pH 4) and 1.0 × 10⁻³ M (pH 3); because it is larger than 10⁻⁴, the pH is a little lower than 4, so it is between 3 and 4. "between 4 and 5" moves the wrong way from the exponent, "between 10 and 11" is the pOH range, and "between 9 and 10" subtracts the wrong range from 14.`,
      },
      {
        question: r`A glass cleaner has [H⁺] = 1.0 × 10⁻¹⁰ M at 25 °C. What is its pH, and is the cleaner acidic or basic?`,
        options: [r`pH 4.00; acidic`, r`pH 10.00; basic`, r`pH 10.00; acidic`, r`pH −10.00; basic`],
        correctAnswer: 1,
        explanation: r`pH = −log(1.0 × 10⁻¹⁰) = 10.00, which is above 7 at 25 °C, so the cleaner is basic. "pH 4.00; acidic" is really the pOH, "pH 10.00; acidic" reads the scale backwards, and "pH −10.00" drops the minus sign in the definition.`,
      },
    ],
  },
  [r`A solution has pH 3.60 at 25 °C. What is its pOH?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Household ammonia has a pOH of 2.70 at 25 °C. What is its pH?`,
        options: [r`2.70`, r`16.70`, r`11.30`, r`4.30`],
        correctAnswer: 2,
        explanation: r`At 25 °C pH = 14.00 − pOH = 14.00 − 2.70 = 11.30. "2.70" treats pH and pOH as the same number, "16.70" adds instead of subtracting, and "4.30" uses 7 as the sum instead of 14.00.`,
      },
      {
        question: r`A sodium hydroxide solution has [OH⁻] = 1.0 × 10⁻³ M at 25 °C. What is its pH?`,
        options: [r`11.00`, r`3.00`, r`17.00`, r`4.00`],
        correctAnswer: 0,
        explanation: r`pOH = −log(1.0 × 10⁻³) = 3.00, so pH = 14.00 − 3.00 = 11.00. "3.00" stops at the pOH and calls it the pH, "17.00" adds the pOH to 14.00, and "4.00" uses 7 as the sum of pH and pOH.`,
      },
      {
        question: r`A baking soda solution has pH 9.00 at 25 °C. What is [OH⁻] in the solution?`,
        options: [r`1.0 × 10⁻⁹ M`, r`1.0 × 10⁵ M`, r`1.0 × 10⁻²³ M`, r`1.0 × 10⁻⁵ M`],
        correctAnswer: 3,
        explanation: r`pOH = 14.00 − 9.00 = 5.00, so [OH⁻] = 10^(−5.00) = 1.0 × 10⁻⁵ M. "1.0 × 10⁻⁹ M" is [H⁺], not [OH⁻], "1.0 × 10⁵ M" drops the minus sign, and "1.0 × 10⁻²³ M" adds 9.00 to 14.00 instead of subtracting.`,
      },
      {
        question: r`During a reaction at 25 °C, the pH of a solution rises from 3.00 to 5.00. How does its pOH change?`,
        options: [r`It rises from 11.00 to 13.00`, r`It falls from 11.00 to 9.00`, r`It stays at 11.00 throughout`, r`It rises from 3.00 to 5.00`],
        correctAnswer: 1,
        explanation: r`pH + pOH stays 14.00, so the pOH goes from 14.00 − 3.00 = 11.00 to 14.00 − 5.00 = 9.00: it falls by as much as the pH rises. "It rises from 11.00 to 13.00" moves pOH in the same direction as pH, "It stays at 11.00" forgets the sum is fixed, and "It rises from 3.00 to 5.00" treats pOH as equal to pH.`,
      },
      {
        question: r`A dilute acid solution has a pOH of 12.00 at 25 °C. What is [H⁺] in the solution?`,
        options: [r`1.0 × 10⁻² M`, r`1.0 × 10⁻¹² M`, r`1.0 × 10⁻²⁶ M`, r`1.0 × 10⁻⁵ M`],
        correctAnswer: 0,
        explanation: r`pH = 14.00 − 12.00 = 2.00, so [H⁺] = 1.0 × 10⁻² M. "1.0 × 10⁻¹² M" is [OH⁻], taken from the pOH directly, "1.0 × 10⁻²⁶ M" adds 12.00 to 14.00, and "1.0 × 10⁻⁵ M" uses 7 instead of 14.00 as the sum.`,
      },
      {
        question: r`A cleaning solution at 25 °C has a pOH of 10.50. Which describes the solution?`,
        options: [r`pH 10.50; basic`, r`pH 3.50; basic`, r`pH 3.50; acidic`, r`pH 24.50; basic`],
        correctAnswer: 2,
        explanation: r`pH = 14.00 − 10.50 = 3.50, which is below 7, so the solution is acidic; a high pOH means a low [OH⁻]. "pH 10.50; basic" copies the pOH as the pH, "pH 3.50; basic" gets the number but judges acidity from the large pOH, and "pH 24.50" adds instead of subtracting.`,
      },
    ],
  },
}
