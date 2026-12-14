// PENDING (Dec 2026 overhaul, W8b): written, validated and blind-solved, but NOT registered. This AP topic has no
// other card checks, so registering it would make the daily card check required for just these few cards. To go live:
// move this file to src/data/flashcard-checks/topics/ and run scripts/flashcard-checks/register.ts.
import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `intro-equilibrium`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`How do you write $K_c$ expression for aA + bB ⇌ cC + dD?`]: {
    question: r`For the ammonia synthesis N₂(g) + 3H₂(g) ⇌ 2NH₃(g) at a certain temperature, the equilibrium concentrations are [N₂] = 0.50 M, [H₂] = 0.10 M and [NH₃] = 0.040 M. What is $K_c$?`,
    options: [r`0.80`, r`3.2`, r`0.31`, r`0.53`],
    correctAnswer: 1,
    explanation: r`$K_c$ = [NH₃]²/([N₂][H₂]³) = (0.040)²/((0.50)(0.10)³) = 0.0016/0.00050 = 3.2. "0.80" leaves out the exponents, "0.31" puts the reactants on top (it is 1/3.2), and "0.53" multiplies by the coefficients instead of raising to them, (2 × 0.040)/(0.50 × 3 × 0.10).`,
  },
}
