// PENDING (Dec 2026 overhaul, W8b): written, validated and blind-solved, but NOT registered. This AP topic has no
// other card checks, so registering it would make the daily card check required for just these few cards. To go live:
// move this file to src/data/flashcard-checks/variants/ and run scripts/flashcard-checks/register.ts.
import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `intro-equilibrium`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`How do you write $K_c$ expression for aA + bB ⇌ cC + dD?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In cooling car exhaust, the reaction 2NO(g) + O₂(g) ⇌ 2NO₂(g) has $K_c$ = 100. After the exhaust gas has settled to equilibrium, it contains [NO] = 0.010 M and [O₂] = 0.25 M. Calculate [NO₂] in the gas.`,
        options: [r`0.0025 M`, r`0.25 M`, r`0.00050 M`, r`0.050 M`],
        correctAnswer: 3,
        explanation: r`$K_c$ = [NO₂]²/([NO]²[O₂]), so [NO₂]² = 100 × (0.010)² × 0.25 = 0.0025 and [NO₂] = 0.050 M. "0.0025 M" forgets the final square root, "0.25 M" ignores the exponents, and "0.00050 M" inverts the expression, putting the reactants over the product.`,
      },
      {
        question: r`In steam reforming, CH₄(g) + H₂O(g) ⇌ CO(g) + 3H₂(g). At equilibrium [CH₄] = 0.20 M, [H₂O] = 0.40 M, [CO] = 0.10 M and [H₂] = 0.20 M. What is $K_c$?`,
        options: [r`0.010`, r`0.25`, r`100`, r`0.75`],
        correctAnswer: 0,
        explanation: r`$K_c$ = [CO][H₂]³/([CH₄][H₂O]) = (0.10)(0.20)³/((0.20)(0.40)) = 0.00080/0.080 = 0.010. "0.25" drops the exponent on [H₂], "100" puts the reactants on top, and "0.75" multiplies [H₂] by its coefficient 3 instead of cubing it.`,
      },
      {
        question: r`Phosphorus pentachloride decomposes in a sealed vessel: PCl₅(g) ⇌ PCl₃(g) + Cl₂(g), $K_c$ = 0.040. Once the mixture stops changing, [PCl₃] = [Cl₂] = 0.020 M. Calculate [PCl₅].`,
        options: [r`1.6 × 10⁻⁵ M`, r`5.0 × 10⁻¹ M`, r`1.0 × 10⁻² M`, r`1.0 × 10² M`],
        correctAnswer: 2,
        explanation: r`$K_c$ = [PCl₃][Cl₂]/[PCl₅], so [PCl₅] = (0.020)(0.020)/0.040 = 0.00040/0.040 = 0.010 M. "1.6 × 10⁻⁵ M" multiplies by $K_c$ instead of dividing, "5.0 × 10⁻¹ M" uses only one product concentration, and "1.0 × 10² M" divides $K_c$ by the product of the concentrations.`,
      },
      {
        question: r`For 2X(g) ⇌ Y(g), two equilibrium mixtures are made at the same temperature. Mixture 1 has [X] = 0.010 M and mixture 2 has [X] = 0.030 M. By what factor is [Y] in mixture 2 larger than in mixture 1?`,
        options: [r`3 times larger`, r`9 times larger`, r`6 times larger`, r`the same in both`],
        correctAnswer: 1,
        explanation: r`$K_c$ = [Y]/[X]² is fixed at one temperature, so [Y] = $K_c$[X]² grows with the square of [X]: tripling [X] makes [Y] 3² = 9 times larger. "3 times" leaves out the exponent, "6 times" multiplies by the coefficient 2 instead of squaring, and "the same" forgets that [Y] depends on [X].`,
      },
      {
        question: r`A 2.0 L flask holds an equilibrium mixture for CO(g) + Cl₂(g) ⇌ COCl₂(g) containing 0.20 mol CO, 0.40 mol Cl₂ and 0.80 mol COCl₂. What is $K_c$?`,
        options: [r`10`, r`5.0`, r`0.050`, r`20`],
        correctAnswer: 3,
        explanation: r`Convert to mol/L first: [CO] = 0.10 M, [Cl₂] = 0.20 M, [COCl₂] = 0.40 M, so $K_c$ = 0.40/((0.10)(0.20)) = 20. "10" plugs in moles instead of concentrations, "5.0" multiplies the moles by 2.0 L instead of dividing, and "0.050" puts the reactants on top.`,
      },
      {
        question: r`At a high temperature, 2H₂S(g) ⇌ 2H₂(g) + S₂(g) has $K_c$ = 5.0 × 10⁻³. At equilibrium [H₂] = 0.010 M and [S₂] = 0.020 M. What is [H₂S]?`,
        options: [r`0.020 M`, r`0.00040 M`, r`0.040 M`, r`50 M`],
        correctAnswer: 0,
        explanation: r`$K_c$ = [H₂]²[S₂]/[H₂S]², so [H₂S]² = (0.010)²(0.020)/(5.0 × 10⁻³) = (2.0 × 10⁻⁶)/(5.0 × 10⁻³) = 4.0 × 10⁻⁴ and [H₂S] = 0.020 M. "0.00040 M" forgets the square root, "0.040 M" ignores the exponents, and "50 M" inverts the expression.`,
      },
    ],
  },
}
