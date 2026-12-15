import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-geometry-trigonometry-core-skills`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`If $\sin x^{\circ} = \frac{3}{5}$ in a right triangle, what is $\cos(90 - x)^{\circ}$?`]: {
    question: r`The two sharp angles of a right triangle are $35°$ and $55°$. To two decimal places, $\sin 35° = 0.57$. What is $\cos 55°$ to two decimal places?`,
    options: [r`$1.75$`, r`$0.57$`, r`$0.82$`, r`$0.43$`],
    correctAnswer: 1,
    explanation: r`The angles $35°$ and $55°$ add to $90°$, so the sine of one equals the cosine of the other: $\cos 55° = 0.57$. Getting 0.43 comes from $1 - 0.57$, and 1.75 comes from $1 \div 0.57$. The value 0.82 is $\cos 35°$, the cosine of the wrong angle.`,
  },
  [r`In a right triangle, which side is the hypotenuse?`]: {
    question: r`A student sketches a triangle $ABC$ with its right angle at $B$. Her teacher asks her to color the hypotenuse. Which side should she color?`,
    options: [r`Side $AC$, the side that does not touch $B$`, r`Side $BC$, one of the sides that touch $B$`, r`Side $AB$, one of the sides that touch $B$`, r`Whichever side is drawn along the bottom`],
    correctAnswer: 0,
    explanation: r`The hypotenuse is across from the right angle, so it is the one side that does not touch $B$: side $AC$. Sides $AB$ and $BC$ meet at $B$ and form the right angle, so they are the legs. The way the triangle is turned on the page does not matter.`,
  },
  [r`What does SOH-CAH-TOA stand for?`]: {
    question: r`Jo knows the size of a sharp angle in a right triangle and the length of the side across from it. She wants the hypotenuse. Which ratio should she use?`,
    options: [r`Cosine, which compares opposite and hypotenuse`, r`Tangent, which compares opposite and adjacent`, r`Sine, which compares opposite and hypotenuse`, r`Cosine, which compares adjacent and hypotenuse`],
    correctAnswer: 2,
    explanation: r`The side across from the angle is the opposite side, and she wants the hypotenuse. The part with O and H is SOH, so she uses sine. Cosine uses the adjacent side, not the opposite side, and tangent leaves out the hypotenuse that she is looking for.`,
  },
  [r`What is the formula for $\sin\theta$?`]: {
    question: r`A metal plate is a right triangle with edges of 8, 15 and 17 inches. Angle $\theta$ is across from the 8-inch edge. What is $\sin\theta$?`,
    options: [r`$\frac{17}{8}$`, r`$\frac{8}{17}$`, r`$\frac{15}{17}$`, r`$\frac{8}{15}$`],
    correctAnswer: 1,
    explanation: r`Sine is opposite over hypotenuse. The opposite side is 8 and the longest side is 17, so $\sin\theta = \frac{8}{17}$. The value $\frac{15}{17}$ uses the adjacent side (cosine), $\frac{8}{15}$ is tangent, and $\frac{17}{8}$ is the fraction upside down.`,
  },
  [r`What is the formula for $\cos\theta$?`]: {
    question: r`A boat's sail is a right triangle with edges of 5, 12 and 13 feet. Angle $\theta$ is between the 12-foot edge and the 13-foot edge. What is $\cos\theta$?`,
    options: [r`$\frac{5}{12}$`, r`$\frac{13}{12}$`, r`$\frac{5}{13}$`, r`$\frac{12}{13}$`],
    correctAnswer: 3,
    explanation: r`Cosine is adjacent over hypotenuse. The leg touching $\theta$ is 12 and the hypotenuse is 13, so $\cos\theta = \frac{12}{13}$. The value $\frac{5}{13}$ uses the opposite side (sine), $\frac{5}{12}$ is tangent, and $\frac{13}{12}$ is upside down.`,
  },
  [r`What is the formula for $\tan\theta$?`]: {
    question: r`A wooden wedge is a right triangle with edges of 7, 24 and 25 cm. Angle $\theta$ is across from the 7 cm edge. What is $\tan\theta$?`,
    options: [r`$\frac{7}{24}$`, r`$\frac{24}{7}$`, r`$\frac{7}{25}$`, r`$\frac{24}{25}$`],
    correctAnswer: 0,
    explanation: r`Tangent is opposite over adjacent. The opposite leg is 7 and the other leg is 24, so $\tan\theta = \frac{7}{24}$. Getting $\frac{24}{7}$ flips the legs, $\frac{7}{25}$ is sine, and $\frac{24}{25}$ is cosine.`,
  },
  [r`What is $\sin 30°$, and what does it mean about the triangle?`]: {
    question: r`A straight slide is 14 feet long and makes a $30°$ angle with the level ground. How high above the ground is the top of the slide?`,
    options: [r`3.5 feet`, r`28 feet`, r`7 feet`, r`14 feet`],
    correctAnswer: 2,
    explanation: r`The height is across from the $30°$ angle, so it is half of the hypotenuse: $14 \div 2 = 7$ feet. Getting 28 doubles instead of halving, 14 uses the slide's length as the height, and 3.5 takes half twice.`,
  },
  [r`What is $\tan 45°$?`]: {
    question: r`Standing on level ground 20 feet from a flagpole, you measure a $45°$ angle from the ground at your feet up to the top of the pole. How tall is the flagpole?`,
    options: [r`40 feet`, r`10 feet`, r`45 feet`, r`20 feet`],
    correctAnswer: 3,
    explanation: r`With a $45°$ angle, the two legs of the right triangle are equal because $\tan 45° = 1$. So the height equals the distance, 20 feet. Getting 10 halves it as if the angle were $30°$, 40 doubles it, and 45 copies the angle.`,
  },
}
