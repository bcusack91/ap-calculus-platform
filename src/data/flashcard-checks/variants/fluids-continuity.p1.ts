import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `fluids-continuity`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Two pipes merge into one: what is conserved at the junction?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Pipe 1 (area 4.0 cm², water at 3.0 m/s) and pipe 2 (area 2.0 cm², water at 6.0 m/s) merge into one outlet pipe of area 8.0 cm². How fast does the water move in the outlet pipe?`,
        options: [r`9.0 m/s`, r`4.5 m/s`, r`3.0 m/s`, r`1.5 m/s`],
        correctAnswer: 2,
        explanation: r`Each inlet carries $Av$: $(4.0)(3.0) = 12$ and $(2.0)(6.0) = 12$ cm²·m/s, so the outlet carries 24 and $v = \frac{24}{8.0} = 3.0$ m/s. "9.0 m/s" adds the speeds, "4.5 m/s" averages them, and "1.5 m/s" sends only one inlet's flow through the outlet. Flow rates add at a junction, speeds do not.`,
      },
      {
        question: r`A mixing faucet joins a hot-water line delivering 0.15 L/s with a cold-water line delivering 3.0 L/min. What volume flow rate leaves the spout?`,
        options: [r`3.15 L/s`, r`0.20 L/s`, r`0.10 L/s`, r`12 L/s`],
        correctAnswer: 1,
        explanation: r`Convert first: 3.0 L/min = 0.05 L/s. The outflow is the sum, $0.15 + 0.05 = 0.20$ L/s. "3.15 L/s" adds the numbers without converting units, "0.10 L/s" subtracts the inflows, and "12 L/s" is the right total expressed per minute (0.20 × 60) but labeled per second.`,
      },
      {
        question: r`Two identical storm drains, each with a cross-sectional area of 0.15 m² and carrying equal flows, merge into one outlet of area 0.60 m² where the water moves at 2.0 m/s. How fast does the water move in each drain?`,
        options: [r`8.0 m/s`, r`2.0 m/s`, r`1.0 m/s`, r`4.0 m/s`],
        correctAnswer: 3,
        explanation: r`The outlet carries $(0.60)(2.0) = 1.2$ m³/s, so each drain carries 0.60 m³/s and moves water at $\frac{0.60}{0.15} = 4.0$ m/s. "8.0 m/s" puts the whole outflow through one drain, "2.0 m/s" assumes the speed is the same everywhere, and "1.0 m/s" splits the outlet's speed between the drains as if speeds added.`,
      },
      {
        question: r`Two identical inlet pipes, each carrying the same flow rate, feed one outlet pipe. A third identical inlet carrying that same rate is added, and the outlet pipe is unchanged. How does the water's speed in the outlet change?`,
        options: [
          r`It becomes $\frac{3}{2}$ times as fast`,
          r`It becomes $3$ times as fast as before`,
          r`It becomes $\frac{2}{3}$ times as fast`,
          r`It stays at the same speed as before`,
        ],
        correctAnswer: 0,
        explanation: r`The outlet's flow rate goes from $2Q$ to $3Q$, and with the same area its speed scales with the flow rate, so it becomes $\frac{3Q}{2Q} = \frac{3}{2}$ times as fast. "3 times" compares the new total with one inlet, "2/3 times" inverts the ratio, and "the same speed" forgets that the outlet must carry the sum of the inflows.`,
      },
      {
        question: r`In a lab, two pumps push liquid into a Y-connector at 2.0 mL/s and 3.0 mL/s, and it leaves through one tube of cross-sectional area 0.050 cm². How fast does the liquid move in that tube? (1 mL = 1 cm³)`,
        options: [r`100 m/s`, r`0.25 m/s`, r`1.0 m/s`, r`0.60 m/s`],
        correctAnswer: 2,
        explanation: r`The tube carries $2.0 + 3.0 = 5.0$ cm³/s, so $v = \frac{5.0}{0.050} = 100$ cm/s $= 1.0$ m/s. "100 m/s" forgets to convert centimeters to meters, "0.25 m/s" multiplies the flow rate by the area instead of dividing, and "0.60 m/s" uses only the 3.0 mL/s pump.`,
      },
      {
        question: r`At a junction in a building's water system, two pipes bring in 6.0 L/s and 4.0 L/s, and two pipes carry water away. One outgoing pipe carries 7.0 L/s. What does the other outgoing pipe carry?`,
        options: [r`17 L/s`, r`3.0 L/s`, r`1.0 L/s`, r`5.0 L/s`],
        correctAnswer: 1,
        explanation: r`Whatever flows in must flow out: $6.0 + 4.0 = 7.0 + Q$, so $Q = 3.0$ L/s. "17 L/s" adds every flow, inflows and outflows alike, "1.0 L/s" subtracts 6.0 from 7.0 and ignores the 4.0 L/s inflow, and "5.0 L/s" splits the 10 L/s total equally between the outgoing pipes.`,
      },
    ],
  },
}
