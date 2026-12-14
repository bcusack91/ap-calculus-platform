import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `fluids-buoyancy`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A boat made of steel ($\rho > \rho_{\text{water}}$) floats: why?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A steel cargo ship floats until a collision opens its hull and seawater pours into the compartments. Why does the ship then sink?`,
        options: [
          r`Water fills space that held air, so the ship's average density rises`,
          r`The steel soaks up seawater and becomes denser than it was before`,
          r`Buoyancy stops acting on a hull once water gets inside the hull`,
          r`The incoming water raises the air pressure pushing down on the hull`,
        ],
        correctAnswer: 0,
        explanation: r`The ship floated only because the air inside its hull kept its average density below that of seawater. When water replaces that air, the ship's mass rises while its volume stays the same, so its average density climbs above seawater's and it sinks. Steel does not absorb water, buoyancy still acts on the submerged hull, and air pressure is not what pulls the ship down.`,
      },
      {
        question: r`A shipbuilder must use a fixed amount of steel but wants the barge to carry as much cargo as possible before it sinks. Which design choice does that?`,
        options: [
          r`Shape the hull narrower so it cuts through the water more easily`,
          r`Use the steel for thicker plates around a smaller, stronger hull`,
          r`Fill the open hull with water ballast before loading the cargo`,
          r`Spread the steel thinner around a hull that encloses more space`,
        ],
        correctAnswer: 3,
        explanation: r`With the steel's mass fixed, a hull that encloses more volume can displace more water before it goes under, so its loaded average density stays below water's for more cargo. A narrower hull or a smaller one with thicker plates encloses less volume, so it sinks with less cargo. Water ballast adds mass, which uses up carrying capacity instead of adding to it.`,
      },
    ],
  },
}
