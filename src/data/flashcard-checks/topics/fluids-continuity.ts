import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `fluids-continuity`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Two pipes merge into one: what is conserved at the junction?`]: {
    question: r`Two streams join to form a river. Downstream, the river's cross-sectional area is 40 m² and its water moves at 0.50 m/s. One stream carries 15 m³/s. What volume flow rate does the other stream carry?`,
    options: [r`5 m³/s`, r`35 m³/s`, r`25 m³/s`, r`20 m³/s`],
    correctAnswer: 0,
    explanation: r`The river carries $Q = Av = (40)(0.50) = 20$ m³/s, and the inflows must add to it: $15 + Q_2 = 20$, so $Q_2 = 5$ m³/s. "20 m³/s" is the river's whole flow, "35 m³/s" adds the known stream to the river instead of subtracting, and "25 m³/s" subtracts 15 from the area, not from the flow rate.`,
  },
}
