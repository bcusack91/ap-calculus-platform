// PENDING (Dec 2026 overhaul, W8b): written, validated and blind-solved, but NOT registered. This AP topic has no
// other card checks, so registering it would make the daily card check required for just these few cards. To go live:
// move this file to src/data/flashcard-checks/topics/ and run scripts/flashcard-checks/register.ts.
import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `solubility-equilibrium`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`AgCl vs. AgI: which precipitates first when $\text{Ag}^{+}$ is added to a Cl⁻/I⁻ mix?`]: {
    question: r`A water sample is 0.010 M in both Cl⁻ and I⁻. Solid AgNO₃ is added a little at a time. $K_{sp}$ of AgCl is 1.8 × 10⁻¹⁰ and of AgI is 8.5 × 10⁻¹⁷. Which solid forms first, and why?`,
    options: [
      r`AgCl, since a larger $K_{sp}$ means it forms more readily`,
      r`AgCl, since chloride is smaller and binds Ag⁺ more tightly`,
      r`Both at once, since the two anion concentrations are equal`,
      r`AgI, since it reaches its $K_{sp}$ at a far lower [Ag⁺]`,
    ],
    correctAnswer: 3,
    explanation: r`A solid starts to form when [Ag⁺][X⁻] reaches $K_{sp}$: AgI needs only [Ag⁺] = 8.5 × 10⁻¹⁷/0.010 = 8.5 × 10⁻¹⁵ M, while AgCl needs 1.8 × 10⁻¹⁰/0.010 = 1.8 × 10⁻⁸ M, so AgI forms first. A larger $K_{sp}$ means a more soluble salt, not one that forms sooner, ion size does not override the $K_{sp}$ values, and equal anion concentrations still leave the two thresholds about a million times apart.`,
  },
  [r`Common-ion effect: which way does solubility move?`]: {
    question: r`Solid PbCl₂ sits in equilibrium with its saturated solution. Some NaCl is then dissolved in the mixture. What happens?`,
    options: [
      r`More PbCl₂ precipitates and [Pb²⁺] falls`,
      r`More PbCl₂ dissolves and [Pb²⁺] rises`,
      r`Nothing, since Na⁺ is not in the $K_{sp}$`,
      r`$K_{sp}$ for PbCl₂ falls as Cl⁻ is added`,
    ],
    correctAnswer: 0,
    explanation: r`Cl⁻ is a common ion: adding it pushes PbCl₂(s) ⇌ Pb²⁺ + 2Cl⁻ to the left, so more solid forms and [Pb²⁺] drops. Saying more dissolves reverses Le Châtelier's principle, the added Cl⁻ matters even though Na⁺ is a spectator, and $K_{sp}$ is a constant at a given temperature, so it does not fall.`,
  },
}
