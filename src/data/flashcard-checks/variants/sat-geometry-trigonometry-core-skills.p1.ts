import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-geometry-trigonometry-core-skills`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`If $\sin x^{\circ} = \frac{3}{5}$ in a right triangle, what is $\cos(90 - x)^{\circ}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A right triangle has a $20°$ angle. The value of $\sin 20°$ equals the cosine of which sharp angle?`,
        options: [r`$70°$`, r`$110°$`, r`$160°$`, r`$20°$`],
        correctAnswer: 0,
        explanation: r`Sine of an angle equals cosine of the angle that completes $90°$, and $90 - 20 = 70°$. Choosing $20°$ keeps the same angle, $160°$ completes $180°$ instead of $90°$, and $110°$ adds 20 to 90 instead of subtracting.`,
      },
      {
        question: r`To two decimal places, $\cos 65° = 0.42$. The sine of which angle also equals $0.42$?`,
        options: [r`$65°$`, r`$25°$`, r`$115°$`, r`$35°$`],
        correctAnswer: 1,
        explanation: r`The matching angle is the one that makes $90°$ with $65°$, and $90 - 65 = 25°$. Choosing $65°$ forgets to switch angles, $35°$ is a subtraction slip because $65 + 35 = 100$, and $115°$ completes $180°$ instead of $90°$.`,
      },
      {
        question: r`Seen from the side, a ramp forms a right triangle. Its bottom corner is $x°$ and its top corner is $(90 - x)°$. If $\cos x° = \frac{8}{17}$, what is $\sin(90 - x)°$?`,
        options: [r`$\frac{17}{8}$`, r`$\frac{15}{17}$`, r`$\frac{8}{17}$`, r`$\frac{9}{17}$`],
        correctAnswer: 2,
        explanation: r`The angles $x°$ and $(90 - x)°$ add to $90°$, so the cosine of one equals the sine of the other, $\frac{8}{17}$. The value $\frac{15}{17}$ is $\sin x°$, $\frac{17}{8}$ flips the fraction, and $\frac{9}{17}$ comes from $1 - \frac{8}{17}$.`,
      },
      {
        question: r`A triangular garden has corners $P$, $Q$ and $R$, with the square corner at $R$. If $\sin P = \frac{5}{13}$, what is $\cos Q$?`,
        options: [r`$\frac{13}{5}$`, r`$\frac{12}{13}$`, r`$\frac{5}{12}$`, r`$\frac{5}{13}$`],
        correctAnswer: 3,
        explanation: r`The side across from $P$ is the side touching $Q$, so $\sin P$ and $\cos Q$ are the same fraction, $\frac{5}{13}$. The value $\frac{12}{13}$ is $\cos P$, $\frac{13}{5}$ is the fraction flipped, and $\frac{5}{12}$ is $\tan P$.`,
      },
      {
        question: r`Two sharp angles measure $x°$ and $(x + 10)°$. If $\sin x° = \cos(x + 10)°$, what is $x$?`,
        options: [r`$x = 40$`, r`$x = 50$`, r`$x = 45$`, r`$x = 85$`],
        correctAnswer: 0,
        explanation: r`Sine of one sharp angle equals cosine of another when the two add to $90°$. So $x + x + 10 = 90$, which gives $2x = 80$ and $x = 40$. Getting 50 is the other angle, 45 ignores the extra 10, and 85 makes the angles add to $180°$.`,
      },
      {
        question: r`Kai knows that $\sin x° = 0.8$ for a certain sharp angle. He adds $\sin x°$ and $\cos(90 - x)°$. What total should he get?`,
        options: [r`$0.8$`, r`$1.0$`, r`$1.4$`, r`$1.6$`],
        correctAnswer: 3,
        explanation: r`Because $x°$ and $(90 - x)°$ add to $90°$, $\cos(90 - x)° = \sin x° = 0.8$. The sum is $0.8 + 0.8 = 1.6$. Getting 1.0 assumes the two must add to 1, 1.4 uses $\cos x° = 0.6$ by mistake, and 0.8 is only one of the two parts.`,
      },
    ],
  },
  [r`In a right triangle, which side is the hypotenuse?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A right triangle has sides 8, 15 and 17. Ana works with one sharp angle and Ben works with the other sharp angle. Which side should each of them call the hypotenuse?`,
        options: [r`Ana uses 15, and Ben uses 15`, r`Ana uses 17, and Ben uses 17`, r`Ana uses 17, and Ben uses 15`, r`Ana uses 15, and Ben uses 8`],
        correctAnswer: 1,
        explanation: r`The hypotenuse is the longest side, across from the right angle, so it is 17 for both of them. Its name does not change with the angle you pick. Giving Ana and Ben different sides mixes up the hypotenuse with opposite and adjacent, and 15 is only the longer leg.`,
      },
      {
        question: r`A ladder leans against a wall that stands straight up from level ground. The ladder, wall and ground form a right triangle. Which part is the hypotenuse, and why?`,
        options: [r`The ground, because it is the side along the bottom`, r`The ladder, because it is one side of the right angle`, r`The ladder, because it is across from the right angle`, r`The wall, because it is the side that stands straight up`],
        correctAnswer: 2,
        explanation: r`The wall and the ground meet at the right angle, and the ladder is across from it, so the ladder is the hypotenuse. The ladder is not a side of the right angle, so that reason is wrong. Standing straight up or lying along the bottom does not make a side the hypotenuse.`,
      },
    ],
  },
  [r`What does SOH-CAH-TOA stand for?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student makes four notes from SOH-CAH-TOA. Which note has a mistake in it?`,
        options: [r`TOA: tangent does not use hypotenuse`, r`CAH: cosine is adjacent over hypotenuse`, r`TOA: tangent is adjacent over opposite`, r`SOH: sine is opposite over hypotenuse`],
        correctAnswer: 2,
        explanation: r`In TOA the O comes first, so tangent is opposite over adjacent, not adjacent over opposite. The notes for SOH and CAH match their letters in order. It is also true that tangent does not use the hypotenuse, because TOA has no H.`,
      },
      {
        question: r`Sara stands on level ground and knows how far she is from a tall tree. She also knows the angle from the ground up to the treetop. Which ratio links what she knows to the tree's height?`,
        options: [r`Cosine, because it uses adjacent and hypotenuse`, r`Tangent, because it uses opposite and adjacent`, r`Sine, because it uses opposite and adjacent`, r`Sine, because it uses opposite and hypotenuse`],
        correctAnswer: 1,
        explanation: r`The tree's height is opposite the angle, and the distance along the ground is adjacent to it. The part with O and A is TOA, so she needs tangent. Sine and cosine both use the hypotenuse, the slanted line to the treetop, which she does not know.`,
      },
    ],
  },
  [r`What is the formula for $\sin\theta$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A straight ramp is 10 meters long along its slope and rises 2 meters. What is the sine of the angle between the ramp and the level ground?`,
        options: [r`$\frac{1}{5}$`, r`$\frac{1}{6}$`, r`$\frac{10}{2}$`, r`$\frac{4}{5}$`],
        correctAnswer: 0,
        explanation: r`The rise of 2 is opposite the angle and the ramp of 10 is the hypotenuse, so sine is $\frac{2}{10} = \frac{1}{5}$. Getting $\frac{10}{2}$ flips the fraction, $\frac{4}{5}$ comes from $1 - \frac{1}{5}$, and $\frac{1}{6}$ comes from dividing 2 by $2 + 10$.`,
      },
      {
        question: r`In a right triangle, $\sin\theta = \frac{3}{4}$ and the hypotenuse is 12 cm. How long is the side across from $\theta$?`,
        options: [r`3 cm`, r`4 cm`, r`16 cm`, r`9 cm`],
        correctAnswer: 3,
        explanation: r`Opposite over 12 equals $\frac{3}{4}$, so the opposite side is $12 \times \frac{3}{4} = 9$ cm. Getting 16 divides 12 by $\frac{3}{4}$ instead of multiplying, 3 just copies the top of the fraction, and 4 divides 12 by 3.`,
      },
      {
        question: r`In a right triangle, $\sin\theta = \frac{2}{5}$ and the side across from $\theta$ is 6 feet. How long is the hypotenuse?`,
        options: [r`5 feet`, r`15 feet`, r`30 feet`, r`12 feet`],
        correctAnswer: 1,
        explanation: r`Six over the hypotenuse equals $\frac{2}{5}$. Since 6 is 3 times 2, the hypotenuse is 3 times 5, which is 15 feet. Getting 12 multiplies 6 by 2, 30 multiplies 6 by 5 and stops, and 5 just copies the bottom of the fraction.`,
      },
      {
        question: r`A right triangle has sides 12, 16 and 20. Angle $\theta$ is across from the side of length 12. What is $\sin\theta$ as a decimal?`,
        options: [r`$0.8$`, r`$0.25$`, r`$0.6$`, r`$0.75$`],
        correctAnswer: 2,
        explanation: r`The opposite side is 12 and the hypotenuse is 20, so $\sin\theta = \frac{12}{20} = 0.6$. Getting 0.8 uses the adjacent side 16, 0.75 is $\frac{12}{16}$ (tangent), and 0.25 divides 12 by the perimeter, 48.`,
      },
      {
        question: r`Angle $\theta$ is a sharp angle in a right triangle. An enlarged copy of the triangle has every side 2 times as long. How does $\sin\theta$ in the copy compare with the original?`,
        options: [r`It is half as large`, r`It is 2 times as large`, r`It is 4 times as large`, r`It is exactly the same`],
        correctAnswer: 3,
        explanation: r`Sine is opposite over hypotenuse. Both sides are doubled, and $\frac{2 \times \text{opposite}}{2 \times \text{hypotenuse}}$ simplifies to the same fraction. Saying 2 times as large doubles only the top, half as large doubles only the bottom, and 4 times as large multiplies the two doublings together.`,
      },
      {
        question: r`The two legs of a right triangle are 3 and 4. Angle $\theta$ is across from the leg of length 4. What is $\sin\theta$?`,
        options: [r`$\frac{4}{5}$`, r`$\frac{4}{3}$`, r`$\frac{3}{5}$`, r`$\frac{4}{7}$`],
        correctAnswer: 0,
        explanation: r`First find the hypotenuse: $3^{2} + 4^{2} = 25$, so it is 5. Then $\sin\theta = \frac{4}{5}$. Getting $\frac{3}{5}$ uses the adjacent leg, $\frac{4}{3}$ uses the two legs (tangent), and $\frac{4}{7}$ adds the legs to get a wrong hypotenuse.`,
      },
    ],
  },
  [r`What is the formula for $\cos\theta$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A ladder 10 feet long leans on a wall that stands straight up. The foot of the ladder is 3 feet from the wall on level ground. What is the cosine of the angle between the ladder and the ground?`,
        options: [r`$\frac{3}{13}$`, r`$\frac{7}{10}$`, r`$\frac{3}{10}$`, r`$\frac{10}{3}$`],
        correctAnswer: 2,
        explanation: r`The ground distance of 3 touches the angle, and the ladder of 10 is the hypotenuse, so cosine is $\frac{3}{10}$. Getting $\frac{7}{10}$ comes from $1 - \frac{3}{10}$, $\frac{10}{3}$ is upside down, and $\frac{3}{13}$ divides by $3 + 10$.`,
      },
      {
        question: r`In a right triangle, $\cos\theta = \frac{2}{3}$ and the hypotenuse is 18 inches. How long is the leg that touches $\theta$?`,
        options: [r`6 inches`, r`12 inches`, r`9 inches`, r`27 inches`],
        correctAnswer: 1,
        explanation: r`Adjacent over 18 equals $\frac{2}{3}$, so the adjacent leg is $18 \times \frac{2}{3} = 12$ inches. Getting 27 divides by $\frac{2}{3}$, 6 is only one third of 18, and 9 is half of 18.`,
      },
      {
        question: r`In a right triangle, $\cos\theta = \frac{1}{4}$ and the leg touching $\theta$ is 5 meters. How long is the hypotenuse?`,
        options: [r`20 meters`, r`9 meters`, r`4 meters`, r`10 meters`],
        correctAnswer: 0,
        explanation: r`Five over the hypotenuse equals $\frac{1}{4}$, so the hypotenuse is 4 times as long as 5, which is 20 meters. Getting 4 copies the bottom of the fraction, 9 adds 4 instead of multiplying, and 10 only doubles the leg.`,
      },
      {
        question: r`A right triangle has sides 9, 12 and 15. Angle $\theta$ touches the leg of length 12. What is $\cos\theta$ as a decimal?`,
        options: [r`$0.75$`, r`$1.25$`, r`$0.6$`, r`$0.8$`],
        correctAnswer: 3,
        explanation: r`The adjacent leg is 12 and the hypotenuse is 15, so $\cos\theta = \frac{12}{15} = \frac{4}{5} = 0.8$. Getting 0.6 uses the opposite side 9, 0.75 is $\frac{9}{12}$ (tangent), and 1.25 is $\frac{15}{12}$, which is upside down.`,
      },
      {
        question: r`The two legs of a right triangle are 6 and 8. Angle $\theta$ touches the leg of length 6. What is $\cos\theta$ in simplest form?`,
        options: [r`$\frac{4}{5}$`, r`$\frac{3}{5}$`, r`$\frac{3}{7}$`, r`$\frac{3}{4}$`],
        correctAnswer: 1,
        explanation: r`The hypotenuse is 10, because $6^{2} + 8^{2} = 100$. Then $\cos\theta = \frac{6}{10} = \frac{3}{5}$. Getting $\frac{4}{5}$ uses the opposite leg, $\frac{3}{4}$ compares the two legs, and $\frac{3}{7}$ adds the legs to get a wrong hypotenuse of 14.`,
      },
      {
        question: r`In a new right triangle, the leg touching $\theta$ is the same length as in an old one, but the hypotenuse is 2 times as long. How does $\cos\theta$ compare with the old value?`,
        options: [r`It is half as large`, r`It is exactly the same`, r`It is one fourth as large`, r`It is 2 times as large`],
        correctAnswer: 0,
        explanation: r`Cosine is adjacent over hypotenuse. The top stays the same and the bottom doubles, so the fraction is half as large. Saying 2 times as large would need the top to double, the same value would need both sides to change together, and one fourth halves twice.`,
      },
    ],
  },
  [r`What is the formula for $\tan\theta$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A lamppost is 30 feet tall. From a point on level ground 20 feet from its base, you look up at its top. What is the tangent of the angle between the ground and your line of sight?`,
        options: [r`$\frac{2}{3}$`, r`$\frac{5}{2}$`, r`$\frac{3}{5}$`, r`$\frac{3}{2}$`],
        correctAnswer: 3,
        explanation: r`The height of 30 is opposite the angle and the ground distance of 20 is adjacent, so tangent is $\frac{30}{20} = \frac{3}{2}$. Getting $\frac{2}{3}$ flips the two sides. Getting $\frac{3}{5}$ or $\frac{5}{2}$ comes from adding 30 and 20 and using 50 in the fraction.`,
      },
      {
        question: r`In a right triangle, $\tan\theta = \frac{3}{5}$ and the leg touching $\theta$ is 10 cm. How long is the leg across from $\theta$?`,
        options: [r`2 cm`, r`30 cm`, r`6 cm`, r`3 cm`],
        correctAnswer: 2,
        explanation: r`Opposite over 10 equals $\frac{3}{5}$, so the opposite leg is $10 \times \frac{3}{5} = 6$ cm. Getting 3 copies the top of the fraction, 2 divides by 5 but forgets to multiply by 3, and 30 multiplies by 3 but forgets to divide by 5.`,
      },
      {
        question: r`In a right triangle, $\tan\theta = 2$ and the leg across from $\theta$ is 14 inches. How long is the leg that touches $\theta$?`,
        options: [r`7 inches`, r`28 inches`, r`16 inches`, r`12 inches`],
        correctAnswer: 0,
        explanation: r`Fourteen over the adjacent leg equals 2, so the adjacent leg is $14 \div 2 = 7$ inches. Getting 28 multiplies by 2 instead of dividing, 12 subtracts 2, and 16 adds 2.`,
      },
      {
        question: r`A wheelchair path rises 1 foot for every 10 feet it goes forward along the level ground. What is the tangent of the angle it makes with the ground, as a decimal?`,
        options: [r`$10$`, r`$0.1$`, r`$11$`, r`$0.9$`],
        correctAnswer: 1,
        explanation: r`The rise of 1 is opposite the angle and the level distance of 10 is adjacent, so tangent is $\frac{1}{10} = 0.1$. Getting 10 flips the two sides, 0.9 comes from $1 - 0.1$, and 11 adds the two lengths instead of dividing.`,
      },
      {
        question: r`The hypotenuse of a right triangle is 10, and the leg across from $\theta$ is 8. What is $\tan\theta$ in simplest form?`,
        options: [r`$\frac{3}{5}$`, r`$\frac{4}{5}$`, r`$\frac{3}{4}$`, r`$\frac{4}{3}$`],
        correctAnswer: 3,
        explanation: r`Find the other leg first: $10^{2} - 8^{2} = 36$, so it is 6. Then $\tan\theta = \frac{8}{6} = \frac{4}{3}$. Getting $\frac{3}{4}$ flips the legs, $\frac{4}{5}$ uses the hypotenuse (sine), and $\frac{3}{5}$ is cosine.`,
      },
      {
        question: r`In a new right triangle, the leg across from $\theta$ is 3 times as long as in an old one, and the leg touching $\theta$ is the same length. How does $\tan\theta$ compare with the old value?`,
        options: [r`It is 9 times as large`, r`It is one third as large`, r`It is 3 times as large`, r`It is exactly the same`],
        correctAnswer: 2,
        explanation: r`Tangent is opposite over adjacent. The top is 3 times as large and the bottom stays the same, so tangent is 3 times as large. One third would need the adjacent leg to grow, 9 times multiplies by 3 twice, and the same value would need both legs to grow together.`,
      },
    ],
  },
  [r`What is $\sin 30°$, and what does it mean about the triangle?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In a right triangle, the side across from the $30°$ angle is 9 cm. How long is the hypotenuse?`,
        options: [r`18 cm`, r`4.5 cm`, r`9 cm`, r`27 cm`],
        correctAnswer: 0,
        explanation: r`The side across from $30°$ is half the hypotenuse, so the hypotenuse is $2 \times 9 = 18$ cm. Getting 4.5 halves instead of doubling, 9 treats the two sides as equal, and 27 multiplies by 3 instead of 2.`,
      },
      {
        question: r`The angles of a triangle are $30°$, $60°$ and $90°$. Its longest side is 12 inches. How long is its shortest side?`,
        options: [r`24 inches`, r`6 inches`, r`3 inches`, r`4 inches`],
        correctAnswer: 1,
        explanation: r`The shortest side is across from the smallest angle, $30°$, so it is half of the longest side: $12 \div 2 = 6$ inches. Getting 24 doubles instead, 4 divides by 3, and 3 takes half twice.`,
      },
      {
        question: r`In a right triangle, the hypotenuse is 16 and one leg is 8. How big is the angle across from that leg?`,
        options: [r`$45°$`, r`$50°$`, r`$30°$`, r`$60°$`],
        correctAnswer: 2,
        explanation: r`The sine of the angle is $\frac{8}{16} = \frac{1}{2}$, and the sine is $\frac{1}{2}$ when the angle is $30°$. The $60°$ angle is the other sharp angle. Getting $45°$ would need equal legs, and $50°$ confuses a half, or 50 percent, with the angle itself.`,
      },
      {
        question: r`A tight cable 3 meters long runs from level ground to a post at a $30°$ angle with the ground. How high up the post does it reach, in centimeters? (1 meter is 100 centimeters.)`,
        options: [r`600 centimeters`, r`900 centimeters`, r`300 centimeters`, r`150 centimeters`],
        correctAnswer: 3,
        explanation: r`The cable is the hypotenuse, 300 centimeters, and the height across from $30°$ is half of it: 150 centimeters. Getting 300 forgets to halve, 600 doubles instead of halving, and 900 multiplies 300 by 3.`,
      },
      {
        question: r`In a right triangle, the side across from the $30°$ angle is 4 feet. What do that side and the hypotenuse add up to?`,
        options: [r`6 feet`, r`12 feet`, r`8 feet`, r`16 feet`],
        correctAnswer: 1,
        explanation: r`The hypotenuse is twice the side across from $30°$, so it is 8 feet, and $4 + 8 = 12$ feet. Getting 8 is the hypotenuse alone, 6 uses a hypotenuse of 2 by halving, and 16 multiplies 4 by 4.`,
      },
      {
        question: r`What is the value of $10 \times \sin 30°$? No calculator is needed.`,
        options: [r`$5$`, r`$15$`, r`$20$`, r`$300$`],
        correctAnswer: 0,
        explanation: r`Since $\sin 30° = \frac{1}{2}$, the value is $10 \times \frac{1}{2} = 5$. Getting 300 multiplies 10 by the angle itself, 20 divides by $\frac{1}{2}$, and 15 takes half of the angle.`,
      },
    ],
  },
  [r`What is $\tan 45°$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A right triangle has a $45°$ angle, and one of its legs is 9 cm. How long is the other leg?`,
        options: [r`18 cm`, r`81 cm`, r`4.5 cm`, r`9 cm`],
        correctAnswer: 3,
        explanation: r`Since $\tan 45° = 1$, opposite divided by adjacent is 1, so the two legs match: the other leg is 9 cm. Getting 4.5 halves the leg, 18 doubles it, and 81 squares it.`,
      },
      {
        question: r`Both legs of a right triangle are 6 inches long. How big is each of its sharp angles?`,
        options: [r`$90°$`, r`$60°$`, r`$45°$`, r`$30°$`],
        correctAnswer: 2,
        explanation: r`The tangent of each sharp angle is $\frac{6}{6} = 1$, and the angle with a tangent of 1 is $45°$. Getting $60°$ would need all three sides to be equal, $30°$ would need one side to be half the hypotenuse, and $90°$ is both sharp angles added together.`,
      },
      {
        question: r`A right triangle has a $45°$ angle. Its two legs add up to 16 meters. How long is each leg?`,
        options: [r`8 meters`, r`4 meters`, r`16 meters`, r`32 meters`],
        correctAnswer: 0,
        explanation: r`A $45°$ angle means the legs are equal, because $\tan 45° = 1$. Two equal legs that total 16 are $16 \div 2 = 8$ meters each. Getting 16 is both legs together, 4 halves twice, and 32 doubles instead of halving.`,
      },
      {
        question: r`A right triangle has a $45°$ angle and one leg that is 10 feet long. What is the area of the triangle?`,
        options: [r`25 square feet`, r`50 square feet`, r`100 square feet`, r`20 square feet`],
        correctAnswer: 1,
        explanation: r`Since $\tan 45° = 1$, the other leg is also 10 feet. The area is $\frac{1}{2} \times 10 \times 10 = 50$ square feet. Getting 100 forgets the $\frac{1}{2}$, 25 uses a second leg of 5, and 20 adds the two legs.`,
      },
      {
        question: r`What is the value of $7 \times \tan 45°$? No calculator is needed.`,
        options: [r`$3.5$`, r`$45$`, r`$7$`, r`$315$`],
        correctAnswer: 2,
        explanation: r`Since $\tan 45° = 1$, the value is $7 \times 1 = 7$. Getting 315 multiplies 7 by the angle itself, 3.5 uses $\frac{1}{2}$, which is $\sin 30°$, and 45 just copies the angle.`,
      },
      {
        question: r`A post 3 meters tall stands straight up on level ground. The line from its top to the tip of its shadow makes a $45°$ angle with the ground. How long is the shadow, in centimeters? (1 meter is 100 centimeters.)`,
        options: [r`150 centimeters`, r`600 centimeters`, r`135 centimeters`, r`300 centimeters`],
        correctAnswer: 3,
        explanation: r`At $45°$ the two legs are equal, so the shadow is as long as the post is tall: 3 meters, or 300 centimeters. Getting 150 halves the height, 600 doubles it, and 135 multiplies 3 by the angle.`,
      },
    ],
  },
}
