import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-geometry-basics-core-skills`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What is the difference between perimeter and area?`]: {
    question: r`Maya is buying fencing to go around the outside of her garden and a mat to cover all the ground inside it. Which measurement does she need for each?`,
    options: [r`Perimeter for the fencing, area for the mat`, r`Perimeter for the fencing and for the mat`, r`Area for the fencing, perimeter for the mat`, r`Area for the fencing and for the mat`],
    correctAnswer: 0,
    explanation: r`Fencing follows the outside edge, so it needs the perimeter. The mat covers the flat space inside, so it needs the area. Swapping the two words mixes up edge and inside, and using one measurement for both jobs ignores that one goes around while the other covers.`,
  },
  [r`What is the formula for the area of a rectangle?`]: {
    question: r`A classroom rug is a rectangle 8 feet long and 5 feet wide. How much floor does it cover?`,
    options: [r`13 square feet`, r`40 square feet`, r`26 square feet`, r`20 square feet`],
    correctAnswer: 1,
    explanation: r`Area is length times width: $8 \times 5 = 40$ square feet. Getting 26 comes from adding all four sides (the perimeter), 13 comes from adding 8 and 5 once, and 20 comes from taking half as if the rug were a triangle.`,
  },
  [r`What is the formula for the area of a triangle?`]: {
    question: r`A small sail is a triangle with a base of 6 feet and a height of 10 feet. What is the area of the sail?`,
    options: [r`60 square feet`, r`15 square feet`, r`16 square feet`, r`30 square feet`],
    correctAnswer: 3,
    explanation: r`A triangle's area is $\frac{1}{2} \times 6 \times 10 = 30$ square feet. Getting 60 forgets the $\frac{1}{2}$, 16 adds the base and height, and 15 takes half twice.`,
  },
  [r`How do you find the perimeter of any shape with straight sides?`]: {
    question: r`A triangular flower bed has sides of 5 feet, 7 feet and 9 feet. How many feet of border will go all the way around it?`,
    options: [r`16 feet`, r`12 feet`, r`21 feet`, r`35 feet`],
    correctAnswer: 2,
    explanation: r`Add every side: $5 + 7 + 9 = 21$ feet. Getting 12 or 16 comes from leaving out one of the sides, and 35 comes from multiplying 5 and 7 as if finding an area.`,
  },
  [r`What do the three angles inside a triangle add up to?`]: {
    question: r`A triangular roof panel has one angle of $30°$ and another of $70°$. What is the size of its third angle?`,
    options: [r`$260°$`, r`$80°$`, r`$40°$`, r`$100°$`],
    correctAnswer: 1,
    explanation: r`The three angles add to $180°$, so the third is $180 - 30 - 70 = 80°$. Getting $100°$ is the sum of the two known angles, $40°$ is their difference, and $260°$ comes from using $360°$ in place of $180°$.`,
  },
  [r`When two straight lines cross, what is true about the angles directly across from each other?`]: {
    question: r`Two straight sticks cross to make an X. The angle at the top of the X is $70°$. What is the angle at the bottom of the X?`,
    options: [r`$110°$`, r`$20°$`, r`$70°$`, r`$140°$`],
    correctAnswer: 2,
    explanation: r`The top and bottom angles are directly across from each other, so they are equal: both are $70°$. Getting $110°$ is the size of the side angles next to them, $20°$ comes from subtracting from $90°$, and $140°$ adds the top and bottom angles together.`,
  },
  [r`What do supplementary angles add up to? What about complementary angles?`]: {
    question: r`A pole leans over flat, straight ground. On one side it makes a $25°$ angle with the ground. What angle does it make with the ground on the other side?`,
    options: [r`$155°$`, r`$335°$`, r`$65°$`, r`$75°$`],
    correctAnswer: 0,
    explanation: r`The two angles sit on a straight line, so they are supplementary: $180 - 25 = 155°$. Getting $65°$ uses $90°$, the total for complementary angles. Getting $75°$ uses a total of 100, and $335°$ uses a full turn of $360°$.`,
  },
  [r`What is the Pythagorean theorem, and which side is $c$?`]: {
    question: r`A pole stands straight up from flat ground and is 12 feet tall. A tight wire runs from its top to a point on the ground 9 feet from its base. How long is the wire?`,
    options: [r`3 feet`, r`225 feet`, r`21 feet`, r`15 feet`],
    correctAnswer: 3,
    explanation: r`The wire is across from the right angle, so it is $c$: $12^{2} + 9^{2} = 144 + 81 = 225$, and $\sqrt{225} = 15$ feet. Getting 21 adds the two lengths, 3 subtracts them, and 225 forgets to take the square root.`,
  },
}
