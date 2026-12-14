// PENDING (Dec 2026 overhaul, W8b): written, validated and blind-solved, but NOT registered. This AP topic has no
// other card checks, so registering it would make the daily card check required for just these few cards. To go live:
// move this file to src/data/flashcard-checks/topics/ and run scripts/flashcard-checks/register.ts.
import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `acid-base-theories-ph`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What is the pH of a solution with [H⁺] = 2.5 × 10⁻⁴ M?`]: {
    question: r`A sample of rainwater has [H⁺] = 1.0 × 10⁻⁵ M at 25 °C. What is its pH, and is the rainwater acidic or basic?`,
    options: [r`pH 9.00; basic`, r`pH −5.00; acidic`, r`pH 5.00; acidic`, r`pH 5.00; basic`],
    correctAnswer: 2,
    explanation: r`pH = −log[H⁺] = −log(1.0 × 10⁻⁵) = 5.00, and a pH below 7 at 25 °C is acidic. "pH 9.00; basic" is the pOH (14.00 − 5.00), "pH −5.00" drops the minus sign in the definition, and "pH 5.00; basic" gets the number right but reads the scale backwards.`,
  },
  [r`A solution has pH 3.60 at 25 °C. What is its pOH?`]: {
    question: r`Seawater has a pH of 8.20 at 25 °C. What is its pOH?`,
    options: [r`5.80`, r`8.20`, r`22.20`, r`1.20`],
    correctAnswer: 0,
    explanation: r`At 25 °C pH + pOH = 14.00, so pOH = 14.00 − 8.20 = 5.80. "8.20" assumes pOH equals pH, "22.20" adds the pH to 14.00 instead of subtracting it, and "1.20" measures the distance from 7 instead of using the sum of 14.00.`,
  },
}
