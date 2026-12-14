// PENDING (Dec 2026 overhaul, W8b): written, validated and blind-solved, but NOT registered. This AP topic has no
// other card checks, so registering it would make the daily card check required for just these few cards. To go live:
// move this file to src/data/flashcard-checks/variants/ and run scripts/flashcard-checks/register.ts.
import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `solubility-equilibrium`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`AgCl vs. AgI: which precipitates first when $\text{Ag}^{+}$ is added to a Cl⁻/I⁻ mix?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Ag⁺ is added slowly to a solution that is 0.10 M in Cl⁻ but only 1.0 × 10⁻⁴ M in I⁻. $K_{sp}$: AgCl = 1.8 × 10⁻¹⁰, AgI = 8.5 × 10⁻¹⁷. Which solid forms first?`,
        options: [
          r`AgCl, since there is 1000 times more Cl⁻ than I⁻`,
          r`AgI, since its threshold [Ag⁺] is still far lower`,
          r`Both at once, since the concentration gap cancels`,
          r`Neither, since the I⁻ is too dilute to precipitate`,
        ],
        correctAnswer: 1,
        explanation: r`AgCl needs [Ag⁺] = 1.8 × 10⁻¹⁰/0.10 = 1.8 × 10⁻⁹ M, while AgI needs only 8.5 × 10⁻¹⁷/(1.0 × 10⁻⁴) = 8.5 × 10⁻¹³ M, so AgI still forms first. The 1000-fold excess of Cl⁻ cannot make up for a $K_{sp}$ gap of about a million, so the gap does not cancel, and AgI precipitates as soon as its far smaller threshold is reached, even at low [I⁻].`,
      },
      {
        question: r`Ag⁺ is added slowly to a mixture with equal concentrations of Cl⁻, Br⁻ and I⁻. $K_{sp}$: AgCl = 1.8 × 10⁻¹⁰, AgBr = 5.0 × 10⁻¹³, AgI = 8.5 × 10⁻¹⁷. In what order do the solids form?`,
        options: [r`AgCl, then AgBr, then AgI`, r`AgBr, then AgI, then AgCl`, r`AgI, then AgBr, then AgCl`, r`All three form at the same moment`],
        correctAnswer: 2,
        explanation: r`All three salts are 1 : 1 and the anion concentrations are equal, so the [Ag⁺] needed is proportional to $K_{sp}$: the smallest $K_{sp}$ (AgI) is reached first, then AgBr, then AgCl. "AgCl first" reverses the rule, "AgBr first" ignores the order of the values, and equal anion concentrations do not mean equal thresholds.`,
      },
    ],
  },
  [r`Common-ion effect: which way does solubility move?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In which of these liquids is AgCl least soluble?`,
        options: [r`pure water`, r`0.010 M KCl`, r`0.10 M KNO₃`, r`0.10 M NaCl`],
        correctAnswer: 3,
        explanation: r`AgCl is least soluble where the common ion Cl⁻ is most concentrated, which is 0.10 M NaCl. 0.010 M KCl also lowers solubility but has ten times less Cl⁻, pure water has no common ion, and KNO₃ supplies no Ag⁺ or Cl⁻ at all.`,
      },
      {
        question: r`Na₂SO₄ is added to a saturated solution of BaSO₄ that is in contact with solid BaSO₄, and less BaSO₄ then stays dissolved. Which statement explains the decrease?`,
        options: [
          r`Extra SO₄²⁻ lowers $K_{sp}$, so less BaSO₄ can dissolve`,
          r`Na⁺ ions bind Ba²⁺ and pull it out of the solution`,
          r`Extra SO₄²⁻ makes Q exceed $K_{sp}$, so it shifts left`,
          r`Extra SO₄²⁻ shifts the equilibrium right, using solid`,
        ],
        correctAnswer: 2,
        explanation: r`Adding the common ion SO₄²⁻ raises [Ba²⁺][SO₄²⁻] above $K_{sp}$, so BaSO₄(s) ⇌ Ba²⁺ + SO₄²⁻ shifts left and solid forms until the product falls back to $K_{sp}$. $K_{sp}$ itself does not change with concentration, Na⁺ is a spectator ion that does not bind Ba²⁺, and a shift to the right would dissolve more solid, not less.`,
      },
    ],
  },
}
