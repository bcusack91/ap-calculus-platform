import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `fluids-buoyancy`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`A boat made of steel ($\rho > \rho_{\text{water}}$) floats: why?`]: {
    question: r`A sheet of steel pressed into a bowl shape floats on water, but the same sheet crumpled into a tight ball sinks. What explains the difference?`,
    options: [
      r`The steel in the bowl is less dense than the steel in the ball`,
      r`The bowl weighs less than the ball, so gravity pulls on it less`,
      r`The bowl encloses air, so its average density is below water's`,
      r`Surface tension can hold up the bowl but cannot hold up the ball`,
    ],
    correctAnswer: 2,
    explanation: r`The bowl's shape takes up a large volume, mostly air, so the steel plus air has an average density below water's and it can displace its own weight of water. Crumpling keeps the steel's density and mass the same, so "less dense steel" and "weighs less" are both false. Surface tension cannot support a sheet that size; the bowl is held up by buoyancy.`,
  },
}
