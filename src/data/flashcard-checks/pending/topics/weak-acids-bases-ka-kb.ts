// PENDING (Dec 2026 overhaul, W8b): written, validated and blind-solved, but NOT registered. This AP topic has no
// other card checks, so registering it would make the daily card check required for just these few cards. To go live:
// move this file to src/data/flashcard-checks/topics/ and run scripts/flashcard-checks/register.ts.
import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `weak-acids-bases-ka-kb`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What are polyprotic acids and how do $K_a$ values compare?`]: {
    question: r`To estimate the pH of 0.10 M carbonic acid, H₂CO₃ ($K_{a1}$ = 4.3 × 10⁻⁷, $K_{a2}$ = 4.7 × 10⁻¹¹), which approach is justified?`,
    options: [
      r`Add $K_{a1}$ and $K_{a2}$ and treat the sum as one $K_a$`,
      r`Use only $K_{a1}$, since the second step adds almost no H⁺`,
      r`Use only $K_{a2}$, since it releases the final proton`,
      r`Treat both protons as fully ionized, so [H⁺] = 0.20 M`,
    ],
    correctAnswer: 1,
    explanation: r`$K_{a1}$ is about 10,000 times larger than $K_{a2}$, so the second ionization adds a negligible amount of H⁺ and the pH comes from the first step alone. Adding the two constants is not a valid way to combine equilibria, using only $K_{a2}$ ignores the step that makes almost all the H⁺, and carbonic acid is weak, so neither proton is fully ionized.`,
  },
  [r`What is $K_a$ and what does its magnitude tell you?`]: {
    question: r`At equilibrium, 0.10 M acid HX has [H⁺] = [X⁻] = 1.0 × 10⁻³ M, while 0.10 M acid HY has [H⁺] = [Y⁻] = 1.0 × 10⁻⁴ M. Treating each un-ionized concentration as 0.10 M, which acid is stronger, and what is its $K_a$?`,
    options: [r`HY, with $K_a$ ≈ 1.0 × 10⁻⁷`, r`HX, with $K_a$ ≈ 1.0 × 10⁻²`, r`HX, with $K_a$ ≈ 1.0 × 10⁻³`, r`HX, with $K_a$ ≈ 1.0 × 10⁻⁵`],
    correctAnswer: 3,
    explanation: r`$K_a$ = [H⁺][A⁻]/[HA]: for HX, (1.0 × 10⁻³)²/0.10 = 1.0 × 10⁻⁵; for HY, (1.0 × 10⁻⁴)²/0.10 = 1.0 × 10⁻⁷. The larger $K_a$ belongs to the stronger acid, HX. Picking HY reverses the meaning of the magnitude, "1.0 × 10⁻²" forgets to multiply [H⁺] by [X⁻], and "1.0 × 10⁻³" reports [H⁺] as if it were $K_a$.`,
  },
  [r`What is $K_b$ and how do you calculate pH of a weak base?`]: {
    question: r`A 0.010 M solution of a weak base B has $K_b$ = 1.0 × 10⁻⁶. What is its pH at 25 °C? ($K_w$ = 1.0 × 10⁻¹⁴)`,
    options: [r`10.00`, r`4.00`, r`12.00`, r`6.00`],
    correctAnswer: 0,
    explanation: r`From the ICE setup, x² ≈ $K_b$ × C = (1.0 × 10⁻⁶)(0.010) = 1.0 × 10⁻⁸, so [OH⁻] = 1.0 × 10⁻⁴ M, pOH = 4.00 and pH = 14.00 − 4.00 = 10.00. "4.00" stops at the pOH, "12.00" treats B as a strong base with [OH⁻] = 0.010 M, and "6.00" forgets the square root, taking [OH⁻] = 1.0 × 10⁻⁸ M.`,
  },
  [r`What is the relationship between $K_a$ and $K_b$ for conjugate pairs?`]: {
    question: r`Formic acid, HCOOH, has $K_a$ ≈ 2.0 × 10⁻⁴ at 25 °C. What is $K_b$ for its conjugate base, the formate ion HCOO⁻? ($K_w$ = 1.0 × 10⁻¹⁴)`,
    options: [r`2.0 × 10¹⁰`, r`5.0 × 10³`, r`5.0 × 10⁻¹¹`, r`2.0 × 10⁻¹⁸`],
    correctAnswer: 2,
    explanation: r`For a conjugate pair $K_a$ × $K_b$ = $K_w$, so $K_b$ = (1.0 × 10⁻¹⁴)/(2.0 × 10⁻⁴) = 5.0 × 10⁻¹¹. "2.0 × 10¹⁰" divides $K_a$ by $K_w$ (upside down), "5.0 × 10³" takes 1/$K_a$ and leaves out $K_w$, and "2.0 × 10⁻¹⁸" multiplies $K_a$ by $K_w$.`,
  },
}
