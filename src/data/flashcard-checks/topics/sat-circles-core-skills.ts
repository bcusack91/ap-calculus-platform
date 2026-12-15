import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-circles-core-skills`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What is the radius of a circle?`]: {
    question: r`The center of a round pizza is marked with a dot. Which straight or curved line shows the radius of the pizza?`,
    options: [r`A line from crust to crust through the dot`, r`A line from crust to crust that misses the dot`, r`A line that follows the crust all the way around`, r`A line from the dot out to the crust`],
    correctAnswer: 3,
    explanation: r`A radius starts at the center and ends at the edge, so it runs from the dot to the crust. A line through the dot from crust to crust is the diameter, a line that misses the dot is neither one, and following the crust all the way around gives the circumference.`,
  },
  [r`If you know the diameter of a circle, how do you get the radius?`]: {
    question: r`A bicycle wheel measures 26 inches straight across through its center. How far is it from the center of the wheel to the outer edge?`,
    options: [r`26 inches`, r`6.5 inches`, r`52 inches`, r`13 inches`],
    correctAnswer: 3,
    explanation: r`The distance across is the diameter, so the radius is $26 \div 2 = 13$ inches. Getting 52 doubles instead of halving, 26 is the diameter itself, and 6.5 takes half twice.`,
  },
  [r`What is the formula for the area of a circle?`]: {
    question: r`A round garden has a radius of 4 feet. What is the area of the garden?`,
    options: [r`$8\pi$ square feet`, r`$16\pi$ square feet`, r`$64\pi$ square feet`, r`$4\pi$ square feet`],
    correctAnswer: 1,
    explanation: r`Square the radius, then multiply by $\pi$: $4^{2} = 16$, so the area is $16\pi$ square feet. Getting $8\pi$ doubles the radius instead of squaring it, $4\pi$ forgets to square, and $64\pi$ squares the diameter.`,
  },
  [r`What is the formula for the circumference of a circle?`]: {
    question: r`A circular running path has a radius of 20 meters. How long is one full lap?`,
    options: [r`$400\pi$ meters`, r`$80\pi$ meters`, r`$40\pi$ meters`, r`$20\pi$ meters`],
    correctAnswer: 2,
    explanation: r`One lap is the circumference: $2\pi r = 2 \times \pi \times 20 = 40\pi$ meters. Getting $20\pi$ forgets the 2, $400\pi$ squares the radius as in the area formula, and $80\pi$ uses the diameter in place of the radius.`,
  },
  [r`A circle question gives you the diameter. What should you do before using any formula?`]: {
    question: r`A question says that a circle has a diameter of 18 and asks for its area. Which first step is correct?`,
    options: [r`Double 18 to get a radius of 36`, r`Halve 18 to get a radius of 9`, r`Use 18 as the radius in $\pi r^{2}$`, r`Square 18 and multiply by $\pi$`],
    correctAnswer: 1,
    explanation: r`The area formula needs the radius, and the radius is half the diameter, so start with $18 \div 2 = 9$. Doubling goes the wrong way. Using 18 as the radius, or squaring 18 right away, puts the diameter where the radius belongs.`,
  },
  [r`What is the standard equation of a circle on the xy-plane?`]: {
    question: r`On a map grid, a phone tower at $(2, 7)$ reaches every place up to 5 units away. Which equation describes the edge of the area it reaches?`,
    options: [r`$(x - 2)^{2} + (y - 7)^{2} = 25$`, r`$(x - 2)^{2} + (y - 7)^{2} = 5$`, r`$(x - 2)^{2} + (y - 7)^{2} = 10$`, r`$(x + 2)^{2} + (y + 7)^{2} = 25$`],
    correctAnswer: 0,
    explanation: r`Put $h = 2$, $k = 7$ and $r = 5$ into $(x - h)^{2} + (y - k)^{2} = r^{2}$, and the right side is $5^{2} = 25$. Plus signs would put the center at $(-2, -7)$. A right side of 5 forgets to square the radius, and 10 doubles it.`,
  },
  [r`In the equation $(x - h)^{2} + (y - k)^{2} = r^{2}$, what is the number on the right side?`]: {
    question: r`A circle has the equation $(x - 1)^{2} + (y - 6)^{2} = 64$. How far is it from the center to the edge of the circle?`,
    options: [r`16 units`, r`32 units`, r`8 units`, r`64 units`],
    correctAnswer: 2,
    explanation: r`The right side is the radius squared, so the radius is $\sqrt{64} = 8$ units. Getting 64 treats the right side as the radius itself, 32 halves it instead of taking the square root, and 16 is the diameter.`,
  },
  [r`How do you read the center from $(x + 2)^{2} + (y - 5)^{2} = 9$?`]: {
    question: r`What is the center of the circle $(x + 4)^{2} + (y - 1)^{2} = 36$?`,
    options: [r`$(-4, 1)$`, r`$(-4, -1)$`, r`$(4, -1)$`, r`$(4, 1)$`],
    correctAnswer: 0,
    explanation: r`Flip the sign you see in each part: $x + 4$ gives $-4$ and $y - 1$ gives $1$, so the center is $(-4, 1)$. The point $(4, -1)$ copies both signs without flipping them. The points $(4, 1)$ and $(-4, -1)$ each flip only one of the two signs.`,
  },
}
