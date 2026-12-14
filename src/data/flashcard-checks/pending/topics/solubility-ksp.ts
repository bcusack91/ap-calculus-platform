// PENDING (Dec 2026 overhaul, W8b): written, validated and blind-solved, but NOT registered. This AP topic has no
// other card checks, so registering it would make the daily card check required for just these few cards. To go live:
// move this file to src/data/flashcard-checks/topics/ and run scripts/flashcard-checks/register.ts.
import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `solubility-ksp`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`How do you calculate molar solubility from $K_{\text{sp}}$?`]: {
    question: r`A metal hydroxide M(OH)₂ has $K_{sp}$ = 4.0 × 10⁻¹⁸. What is its molar solubility in pure water?`,
    options: [r`2.0 × 10⁻⁹ M`, r`1.0 × 10⁻¹⁸ M`, r`1.0 × 10⁻⁶ M`, r`2.0 × 10⁻⁶ M`],
    correctAnswer: 2,
    explanation: r`M(OH)₂ ⇌ M²⁺ + 2OH⁻ gives [M²⁺] = s and [OH⁻] = 2s, so $K_{sp}$ = s(2s)² = 4s³ = 4.0 × 10⁻¹⁸, s³ = 1.0 × 10⁻¹⁸ and s = 1.0 × 10⁻⁶ M. "2.0 × 10⁻⁹ M" treats the salt as 1 : 1 ($K_{sp}$ = s²), "1.0 × 10⁻¹⁸ M" stops before taking the cube root, and "2.0 × 10⁻⁶ M" is [OH⁻], not the molar solubility.`,
  },
  [r`What is $K_{\text{sp}}$ and how do you write the expression for $\text{M}_a\text{X}_b(s)$?`]: {
    question: r`A saturated solution of a metal fluoride MF₂ contains [M²⁺] = 1.0 × 10⁻³ M and [F⁻] = 2.0 × 10⁻³ M. What is $K_{sp}$ for MF₂?`,
    options: [r`4.0 × 10⁻⁹`, r`2.0 × 10⁻⁶`, r`4.0 × 10⁻⁶`, r`1.6 × 10⁻⁸`],
    correctAnswer: 0,
    explanation: r`MF₂(s) ⇌ M²⁺ + 2F⁻, so $K_{sp}$ = [M²⁺][F⁻]² = (1.0 × 10⁻³)(2.0 × 10⁻³)² = 4.0 × 10⁻⁹; the solid is left out. "2.0 × 10⁻⁶" forgets to square [F⁻], "4.0 × 10⁻⁶" multiplies by the coefficient 2 instead of squaring, and "1.6 × 10⁻⁸" doubles the measured [F⁻] again before squaring it.`,
  },
  [r`What is molar solubility and how does it relate to $K_{\text{sp}}$?`]: {
    question: r`A chemist stirs excess MX₂ into pure water, and analysis shows that 2.0 × 10⁻³ mol of MX₂ dissolved per liter. Calculate $K_{sp}$ for MX₂.`,
    options: [r`8.0 × 10⁻⁹`, r`4.0 × 10⁻⁶`, r`1.6 × 10⁻⁸`, r`3.2 × 10⁻⁸`],
    correctAnswer: 3,
    explanation: r`Each formula unit gives one M²⁺ and two X⁻, so [M²⁺] = s and [X⁻] = 2s, and $K_{sp}$ = s(2s)² = 4s³ = 4 × (2.0 × 10⁻³)³ = 4 × 8.0 × 10⁻⁹ = 3.2 × 10⁻⁸. "8.0 × 10⁻⁹" is s³ without the factor 4, "4.0 × 10⁻⁶" is s², the 1 : 1 formula, and "1.6 × 10⁻⁸" doubles s but forgets to square the 2.`,
  },
  [r`What is $Q_{\text{sp}}$ and how do you use it to predict precipitation?`]: {
    question: r`A solution contains [Ca²⁺] = 1.0 × 10⁻³ M and [SO₄²⁻] = 2.0 × 10⁻³ M. $K_{sp}$ of CaSO₄ is 4.9 × 10⁻⁵. Does CaSO₄ precipitate?`,
    options: [
      r`Yes: Q = 2.0 × 10⁻⁶, which is less than $K_{sp}$`,
      r`No: Q = 2.0 × 10⁻⁶, which is less than $K_{sp}$`,
      r`Yes: Q = 3.0 × 10⁻³, which is more than $K_{sp}$`,
      r`No: Q = 3.0 × 10⁻³, which is more than $K_{sp}$`,
    ],
    correctAnswer: 1,
    explanation: r`Q = [Ca²⁺][SO₄²⁻] = (1.0 × 10⁻³)(2.0 × 10⁻³) = 2.0 × 10⁻⁶, which is below 4.9 × 10⁻⁵, so the solution is unsaturated and no solid forms. "Yes" with Q below $K_{sp}$ reverses the rule, and both options with Q = 3.0 × 10⁻³ add the concentrations instead of multiplying them.`,
  },
}
