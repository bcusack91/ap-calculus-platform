import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-trigonometry`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What is SOH CAH TOA?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A straight wheelchair ramp has a sloped surface $41$ feet long. It rises $9$ feet over a horizontal distance of $40$ feet, so the rise, the horizontal distance and the sloped surface form a right triangle. If $\theta$ is the angle the sloped surface makes with the level ground, what is $\cos\theta$?`,
        options: [r`$\frac{9}{41}$`, r`$\frac{40}{41}$`, r`$\frac{9}{40}$`, r`$\frac{41}{40}$`],
        correctAnswer: 1,
        explanation: r`Cosine is adjacent over hypotenuse. The side next to $\theta$ is the horizontal distance, $40$, and the hypotenuse is the sloped surface, $41$, so $\cos\theta = \frac{40}{41}$. $\frac{9}{41}$ is $\sin\theta$, $\frac{9}{40}$ is $\tan\theta$, and $\frac{41}{40}$ turns the cosine upside down.`,
      },
      {
        question: r`A triangular garden bed has corners $P$, $Q$ and $R$, with a square ($90^{\circ}$) corner at $Q$. The fence from $P$ to $Q$ is $20$ m long, the fence from $Q$ to $R$ is $21$ m, and the fence from $P$ to $R$ is $29$ m. What is the tangent of the corner angle at $R$?`,
        options: [r`$\frac{21}{20}$`, r`$\frac{20}{29}$`, r`$\frac{21}{29}$`, r`$\frac{20}{21}$`],
        correctAnswer: 3,
        explanation: r`Tangent is opposite over adjacent. The side across from $R$ is $PQ = 20$ and the leg touching $R$ is $QR = 21$, so the tangent is $\frac{20}{21}$. $\frac{21}{20}$ is the tangent of the corner at $P$, $\frac{20}{29}$ is the sine of the corner at $R$, and $\frac{21}{29}$ is its cosine.`,
      },
      {
        question: r`A straight wire $65$ feet long runs from the top of a vertical pole to a stake in level ground. The stake is $33$ feet from the base of the pole and the pole is $56$ feet tall. If $x$ is the angle between the wire and the pole, at the top of the pole, what is $\sin x$?`,
        options: [r`$\frac{56}{65}$`, r`$\frac{33}{56}$`, r`$\frac{33}{65}$`, r`$\frac{56}{33}$`],
        correctAnswer: 2,
        explanation: r`The angle is at the top, so the side across from it is the ground distance, $33$, and the hypotenuse is the wire, $65$: $\sin x = \frac{33}{65}$. $\frac{56}{65}$ is the sine of the angle at the stake (it is $\cos x$), $\frac{33}{56}$ is $\tan x$, and $\frac{56}{33}$ is that tangent turned over.`,
      },
      {
        question: r`A triangular sail has edges of $28$, $45$ and $53$ feet, and the $28$-foot and $45$-foot edges meet at a square ($90^{\circ}$) corner. If $\theta$ is the smallest corner angle of the sail, what is $\cos\theta$?`,
        options: [r`$\frac{45}{53}$`, r`$\frac{28}{53}$`, r`$\frac{28}{45}$`, r`$\frac{45}{28}$`],
        correctAnswer: 0,
        explanation: r`The $53$-foot edge is the hypotenuse. The smallest angle is across from the shortest edge, $28$, so the leg next to it is $45$ and $\cos\theta = \frac{45}{53}$. $\frac{28}{53}$ is $\sin\theta$, $\frac{28}{45}$ is $\tan\theta$, and $\frac{45}{28}$ is the tangent of the other acute corner.`,
      },
      {
        question: r`A rectangle is $11$ cm wide and $60$ cm long, and its diagonal is $61$ cm long. If $x$ is the angle between the diagonal and a side of length $11$ cm, what is $\sin x$?`,
        options: [r`$\frac{11}{61}$`, r`$\frac{11}{60}$`, r`$\frac{60}{11}$`, r`$\frac{60}{61}$`],
        correctAnswer: 3,
        explanation: r`The diagonal is the hypotenuse of a right triangle with legs $11$ and $60$. The $11$ cm side touches the angle, so the opposite side is $60$ and $\sin x = \frac{60}{61}$. $\frac{11}{61}$ is $\cos x$, $\frac{60}{11}$ is $\tan x$, and $\frac{11}{60}$ is that tangent turned over.`,
      },
      {
        question: r`A straight ladder $30$ feet long leans against a vertical wall on level ground. The ladder makes an angle $\theta$ with the ground, where $\cos\theta = 0.4$. How many feet is the foot of the ladder from the wall?`,
        options: [r`$75$`, r`$12$`, r`$18$`, r`$27.5$`],
        correctAnswer: 1,
        explanation: r`The distance along the ground is the side next to $\theta$ and the ladder is the hypotenuse, so $\cos\theta = \frac{\text{distance}}{30}$ and the distance is $30 \times 0.4 = 12$ feet. $75$ divides $30$ by $0.4$, $18$ multiplies by $1 - 0.4$, and about $27.5$ feet is how high the ladder reaches, the opposite side.`,
      },
    ],
  },
  [r`What is the relationship between $\sin(x)$ and $\cos(90° - x)$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`For an angle of $x$ degrees with $0 < x < 90$, $\sin x^{\circ} = \cos 32^{\circ}$. What is the value of $x$?`,
        options: [r`$58$`, r`$32$`, r`$68$`, r`$148$`],
        correctAnswer: 0,
        explanation: r`The sine of an acute angle equals the cosine of its complement, so $x = 90 - 32 = 58$. $32$ sets the two angles equal, $68$ subtracts from $100$, and $148$ subtracts from $180$, which gives the supplement, not the complement.`,
      },
      {
        question: r`What is the value of $\dfrac{\sin 37^{\circ}}{\cos 53^{\circ}}$?`,
        options: [r`$0$`, r`$\frac{37}{53}$`, r`$1$`, r`$\frac{53}{37}$`],
        correctAnswer: 2,
        explanation: r`Since $37 + 53 = 90$, $\cos 53^{\circ} = \sin 37^{\circ}$, so the fraction is a number divided by itself: $1$. The fractions $\frac{37}{53}$ and $\frac{53}{37}$ treat the angle measures as if they were the ratios, and $0$ subtracts where the expression divides.`,
      },
      {
        question: r`Given that $\cos 25^{\circ} \approx 0.91$, which is the best estimate of $\sin 65^{\circ} + \cos 25^{\circ}$?`,
        options: [r`$1.00$`, r`$0.91$`, r`$1.33$`, r`$1.82$`],
        correctAnswer: 3,
        explanation: r`$65^{\circ}$ and $25^{\circ}$ add to $90^{\circ}$, so $\sin 65^{\circ} = \cos 25^{\circ} \approx 0.91$ and the sum is about $0.91 + 0.91 = 1.82$. $1.00$ misuses $\sin^{2} + \cos^{2} = 1$, $0.91$ counts only one term, and $1.33$ adds $\sin 25^{\circ} \approx 0.42$ in place of $\sin 65^{\circ}$.`,
      },
      {
        question: r`Angles here are in radians, where a right angle is $\frac{\pi}{2}$. If $\sin\frac{\pi}{5} = \cos k$ and $0 < k < \frac{\pi}{2}$, what is the value of $k$?`,
        options: [r`$\frac{4\pi}{5}$`, r`$\frac{3\pi}{10}$`, r`$\frac{7\pi}{10}$`, r`$\frac{\pi}{5}$`],
        correctAnswer: 1,
        explanation: r`The two angles must add to a right angle: $k = \frac{\pi}{2} - \frac{\pi}{5} = \frac{5\pi}{10} - \frac{2\pi}{10} = \frac{3\pi}{10}$. $\frac{4\pi}{5}$ subtracts from $\pi$, $\frac{7\pi}{10}$ adds where it should subtract, and $\frac{\pi}{5}$ sets the angles equal.`,
      },
      {
        question: r`An engineering formula needs the number $4\sin x^{\circ}$ for a panel tilted at $x$ degrees, where $0 < x < 90$. A reference table lists only $\cos(90^{\circ} - x^{\circ}) = 0.35$. What number does the formula need?`,
        options: [r`$1.40$`, r`$2.60$`, r`$0.35$`, r`$3.75$`],
        correctAnswer: 0,
        explanation: r`$\cos(90^{\circ} - x^{\circ})$ is the same number as $\sin x^{\circ}$, so $\sin x^{\circ} = 0.35$ and $4 \times 0.35 = 1.40$. $2.60$ uses $1 - 0.35$ for the sine, $0.35$ forgets to multiply by $4$, and $3.75$ is about $4\cos x^{\circ}$.`,
      },
      {
        question: r`A carpenter cuts two wedges whose tip angles, $a$ degrees and $b$ degrees, are each less than $90$ and satisfy $\sin a^{\circ} = \cos b^{\circ}$. The tip of the first wedge, $a$, is $10$ less than three times the tip of the second, $b$. What is $a$?`,
        options: [r`$25$`, r`$5$`, r`$65$`, r`$70$`],
        correctAnswer: 2,
        explanation: r`For acute angles, $\sin a^{\circ} = \cos b^{\circ}$ means $a + b = 90$. With $a = 3b - 10$: $4b - 10 = 90$, so $b = 25$ and $a = 65$. $25$ is $b$, $5$ comes from setting $a = b$, and $70$ comes from using $3b + 10$.`,
      },
    ],
  },
  [r`How do you convert degrees to radians?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A door swings open through an angle of $150^{\circ}$. What is this angle in radians?`,
        options: [r`$\frac{6\pi}{5}$`, r`$\frac{5\pi}{12}$`, r`$\frac{5\pi}{6}$`, r`$\frac{5\pi}{3}$`],
        correctAnswer: 2,
        explanation: r`Multiply by $\frac{\pi}{180}$: $150 \times \frac{\pi}{180} = \frac{5\pi}{6}$. $\frac{6\pi}{5}$ turns the fraction over, $\frac{5\pi}{12}$ divides by $360$, and $\frac{5\pi}{3}$ divides by $90$.`,
      },
      {
        question: r`A robot arm rotates through $\frac{4\pi}{9}$ radians. How many degrees is this rotation?`,
        options: [r`$80$`, r`$160$`, r`$40$`, r`$405$`],
        correctAnswer: 0,
        explanation: r`From radians to degrees, multiply by $\frac{180}{\pi}$: $\frac{4\pi}{9} \times \frac{180}{\pi} = 4 \times 20 = 80$. $160$ uses $360$ for $\pi$, $40$ uses $90$ for $\pi$, and $405$ turns $\frac{4}{9}$ over before multiplying by $180$.`,
      },
      {
        question: r`A lawn sprinkler sweeps back and forth through an angle of $135^{\circ}$. What is the measure of this angle in radians?`,
        options: [r`$\frac{4\pi}{3}$`, r`$\frac{3\pi}{4}$`, r`$\frac{3\pi}{2}$`, r`$\frac{3\pi}{8}$`],
        correctAnswer: 1,
        explanation: r`$135 \times \frac{\pi}{180} = \frac{135\pi}{180} = \frac{3\pi}{4}$, since $135 = 3 \times 45$ and $180 = 4 \times 45$. $\frac{4\pi}{3}$ is the fraction upside down, $\frac{3\pi}{2}$ divides by $90$, and $\frac{3\pi}{8}$ divides by $360$.`,
      },
      {
        question: r`A gear turns through $\frac{7\pi}{6}$ radians. Through how many degrees does it turn?`,
        options: [r`$105$`, r`$420$`, r`$154$`, r`$210$`],
        correctAnswer: 3,
        explanation: r`$\frac{7\pi}{6} \times \frac{180}{\pi} = 7 \times 30 = 210$ degrees. $105$ uses $90$ in place of $180$, $420$ uses $360$, and about $154$ comes from turning $\frac{7}{6}$ over before multiplying by $180$.`,
      },
      {
        question: r`A triangular road sign has corners of $50^{\circ}$ and $70^{\circ}$. How large is its remaining corner, in radians?`,
        options: [r`$\frac{\pi}{6}$`, r`$\frac{\pi}{3}$`, r`$\frac{2\pi}{3}$`, r`$\frac{\pi}{4}$`],
        correctAnswer: 1,
        explanation: r`The third angle is $180 - 50 - 70 = 60$ degrees, and $60 \times \frac{\pi}{180} = \frac{\pi}{3}$. $\frac{2\pi}{3}$ converts $120^{\circ}$, the sum of the two given angles, $\frac{\pi}{6}$ divides $60$ by $360$, and $\frac{\pi}{4}$ is $45^{\circ}$.`,
      },
      {
        question: r`An ice skater spins through a total angle of $450^{\circ}$. What is this angle in radians?`,
        options: [r`$\frac{5\pi}{4}$`, r`$\frac{2\pi}{5}$`, r`$5\pi$`, r`$\frac{5\pi}{2}$`],
        correctAnswer: 3,
        explanation: r`$450 \times \frac{\pi}{180} = \frac{450\pi}{180} = \frac{5\pi}{2}$, which is one full turn plus a quarter turn. $\frac{5\pi}{4}$ divides by $360$, $5\pi$ divides by $90$, and $\frac{2\pi}{5}$ turns the fraction over.`,
      },
    ],
  },
  [r`What is a radian, and how many radians are in a full circle?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A rotating garden sprinkler throws water $12$ m and sweeps through $2.5$ radians. How long, in meters, is the curved outer edge of the watered region?`,
        options: [r`$4.8$`, r`$14.5$`, r`$15$`, r`$30$`],
        correctAnswer: 3,
        explanation: r`From $\theta = \frac{\text{arc}}{\text{radius}}$, the arc is the radius times the angle in radians: $12 \times 2.5 = 30$ cm. $4.8$ divides the radius by the angle, $14.5$ adds them, and $15$ is half the correct length.`,
      },
      {
        question: r`On a circular running track, a runner covers an arc $20$ m long while turning through a central angle of $0.8$ radians. What is the radius of the track, in meters?`,
        options: [r`$16$`, r`$25$`, r`$12.5$`, r`$20.8$`],
        correctAnswer: 1,
        explanation: r`$\theta = \frac{\text{arc}}{\text{radius}}$, so the radius is $\frac{\text{arc}}{\theta} = \frac{20}{0.8} = 25$ m. $16$ multiplies $20$ by $0.8$, $12.5$ is half the correct radius (a diameter mix-up), and $20.8$ adds the two numbers.`,
      },
      {
        question: r`A central angle of a circle measures $\frac{\pi}{3}$ radians. What fraction of the full circle does the angle take up?`,
        options: [r`$\frac{1}{6}$`, r`$\frac{1}{3}$`, r`$\frac{1}{12}$`, r`$\frac{2}{3}$`],
        correctAnswer: 0,
        explanation: r`A full circle is $2\pi$ radians, so the fraction is $\frac{\pi/3}{2\pi} = \frac{1}{6}$. $\frac{1}{3}$ treats the full circle as $\pi$, which is only a half circle, $\frac{1}{12}$ treats it as $4\pi$, and $\frac{2}{3}$ multiplies by $2$ where it should divide.`,
      },
      {
        question: r`A pizza has a radius of $9$ inches. One slice is cut from the center with a tip angle of $120^{\circ}$. After converting the tip angle to radians, how long is the curved crust edge of the slice, in inches?`,
        options: [r`$3\pi$`, r`$12\pi$`, r`$6\pi$`, r`$1080$`],
        correctAnswer: 2,
        explanation: r`$120^{\circ}$ is $\frac{2\pi}{3}$ radians, one third of the full $2\pi$, so the arc is $9 \times \frac{2\pi}{3} = 6\pi$. $1080$ multiplies the radius by the angle in degrees, $3\pi$ treats a full circle as $\pi$ radians, and $12\pi$ treats it as $4\pi$.`,
      },
      {
        question: r`A bicycle wheel has a diameter of $50$ cm. A point on the rim moves along an arc $75$ cm long as the wheel turns. Through what angle, in radians, does the wheel turn?`,
        options: [r`$1.5$`, r`$\frac{1}{3}$`, r`$3$`, r`$6$`],
        correctAnswer: 2,
        explanation: r`The radius is half the diameter, $25$ cm, so $\theta = \frac{\text{arc}}{\text{radius}} = \frac{75}{25} = 3$ radians. $1.5$ divides by the diameter, $\frac{1}{3}$ divides the radius by the arc, and $6$ doubles where the diameter should be halved.`,
      },
      {
        question: r`A valve handle is turned through three-quarters of a full turn. Through what angle, in radians, is the handle turned?`,
        options: [r`$\frac{3\pi}{2}$`, r`$\frac{3\pi}{4}$`, r`$\frac{8\pi}{3}$`, r`$3\pi$`],
        correctAnswer: 0,
        explanation: r`A full turn is $2\pi$ radians, so three-quarters of it is $\frac{3}{4} \times 2\pi = \frac{3\pi}{2}$. $\frac{3\pi}{4}$ takes a full turn to be $\pi$, $3\pi$ takes it to be $4\pi$, and $\frac{8\pi}{3}$ divides $2\pi$ by $\frac{3}{4}$.`,
      },
    ],
  },
  [r`Sine, cosine and tangent of $30^{\circ}$, $45^{\circ}$ and $60^{\circ}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the value of $4\sin 60^{\circ}\cos 30^{\circ}$?`,
        options: [r`$1$`, r`$\sqrt{3}$`, r`$2\sqrt{3}$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`$\sin 60^{\circ}$ and $\cos 30^{\circ}$ are both $\frac{\sqrt{3}}{2}$, so the value is $4 \times \frac{\sqrt{3}}{2} \times \frac{\sqrt{3}}{2} = 4 \times \frac{3}{4} = 3$. $1$ uses $\frac{1}{2}$ for both, $\sqrt{3}$ uses $\frac{1}{2}$ for one of them, and $2\sqrt{3}$ leaves one factor out.`,
      },
      {
        question: r`A straight ladder leans against a vertical wall on level ground and makes a $45^{\circ}$ angle with the ground. Its top touches the wall $7$ feet above the ground. How long is the ladder, in feet?`,
        options: [r`$14$`, r`$7\sqrt{3}$`, r`$7\sqrt{2}$`, r`$\frac{7\sqrt{2}}{2}$`],
        correctAnswer: 2,
        explanation: r`The height is opposite the angle and the ladder is the hypotenuse: $\sin 45^{\circ} = \frac{\sqrt{2}}{2} = \frac{7}{L}$, so $L = \frac{14}{\sqrt{2}} = 7\sqrt{2}$. $14$ uses $\sin 30^{\circ} = \frac{1}{2}$, $\frac{7\sqrt{2}}{2}$ multiplies by the sine where it should divide, and $7\sqrt{3}$ uses a $60^{\circ}$ value.`,
      },
      {
        question: r`A flat roof panel slopes upward at $30^{\circ}$ above the horizontal. Measured along the level, the panel covers a horizontal distance of $12$ feet. How many feet does the panel rise over that distance?`,
        options: [r`$4\sqrt{3}$`, r`$12\sqrt{3}$`, r`$6$`, r`$6\sqrt{3}$`],
        correctAnswer: 0,
        explanation: r`Rise is opposite and the horizontal distance is adjacent, so $\tan 30^{\circ} = \frac{1}{\sqrt{3}} = \frac{\text{rise}}{12}$ and the rise is $\frac{12}{\sqrt{3}} = 4\sqrt{3}$. $12\sqrt{3}$ uses $\tan 60^{\circ}$, $6$ uses $\sin 30^{\circ}$, and $6\sqrt{3}$ uses $\cos 30^{\circ}$.`,
      },
      {
        question: r`A straight plank $10$ feet long leans against a vertical wall on level ground, with its foot $5$ feet from the wall. What is the measure of the angle the plank makes with the ground?`,
        options: [r`$30^{\circ}$`, r`$45^{\circ}$`, r`$75^{\circ}$`, r`$60^{\circ}$`],
        correctAnswer: 3,
        explanation: r`The ground distance is adjacent to the angle and the plank is the hypotenuse, so $\cos\theta = \frac{5}{10} = \frac{1}{2}$, which is $\cos 60^{\circ}$. $30^{\circ}$ is the angle whose sine is $\frac{1}{2}$, the angle the plank makes with the wall. $45^{\circ}$ and $75^{\circ}$ do not have cosine $\frac{1}{2}$.`,
      },
      {
        question: r`A straight cable $16$ m long is anchored to level ground and pulled tight to the top of a vertical post, making a $30^{\circ}$ angle with the ground. How far, in meters, is the anchor from the base of the post?`,
        options: [r`$8$`, r`$8\sqrt{3}$`, r`$8\sqrt{2}$`, r`$\frac{16\sqrt{3}}{3}$`],
        correctAnswer: 1,
        explanation: r`The ground distance is adjacent and the cable is the hypotenuse: $16\cos 30^{\circ} = 16 \times \frac{\sqrt{3}}{2} = 8\sqrt{3}$. $8$ uses $\sin 30^{\circ}$ and is the height of the post, $8\sqrt{2}$ uses a $45^{\circ}$ value, and $\frac{16\sqrt{3}}{3}$ uses $\tan 30^{\circ}$.`,
      },
      {
        question: r`What is the value of $\sin 45^{\circ}\cos 45^{\circ} + \tan 45^{\circ}$?`,
        options: [r`$2$`, r`$\frac{3}{2}$`, r`$\sqrt{2} + 1$`, r`$\frac{\sqrt{2}}{2} + 1$`],
        correctAnswer: 1,
        explanation: r`$\sin 45^{\circ}\cos 45^{\circ} = \frac{\sqrt{2}}{2} \times \frac{\sqrt{2}}{2} = \frac{1}{2}$ and $\tan 45^{\circ} = 1$, so the value is $\frac{3}{2}$. $2$ takes the product to be $1$, $\sqrt{2} + 1$ adds the sine and cosine, and $\frac{\sqrt{2}}{2} + 1$ leaves one of the two factors out.`,
      },
    ],
  },
  [r`A question gives one trig ratio and one side of a right triangle. How do you find the other sides?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A straight playground slide makes an angle $A$ with the level ground, where $\sin A = \frac{3}{5}$. Measured along the ground, the slide covers a horizontal distance of $20$ feet. How long is the slide, in feet?`,
        options: [r`$15$`, r`$12$`, r`$25$`, r`$16$`],
        correctAnswer: 2,
        explanation: r`$\sin A = \frac{3}{5}$ gives sides $3k$ (height), $4k$ (along the ground) and $5k$ (the slide). The ground distance is $4k = 20$, so $k = 5$ and the slide is $25$ feet. $15$ is the height of the top, $12$ is $20 \times \frac{3}{5}$, and $16$ is $20 \times \frac{4}{5}$.`,
      },
      {
        question: r`A straight zip line runs from a platform down to level ground and meets the ground at an angle $B$, where $\cos B = \frac{20}{29}$. The platform end of the line is $63$ feet directly above the ground. How many feet from the point on the ground below the platform does the zip line land?`,
        options: [r`$87$`, r`$20$`, r`$29$`, r`$60$`],
        correctAnswer: 3,
        explanation: r`The sides are $20k$ (along the ground), $29k$ (the line) and, since $29^{2} - 20^{2} = 441$, $21k$ (the height). $21k = 63$ gives $k = 3$, so the ground distance is $60$ feet. $87$ is the length of the line, and $20$ and $29$ are the numbers in the ratio with no scaling.`,
      },
      {
        question: r`A flower bed is shaped like a triangle with one square ($90^{\circ}$) corner. One of its other corners has angle $\theta$ with $\tan\theta = \frac{8}{15}$, and its longest edge is $34$ feet. How many square feet does the flower bed cover?`,
        options: [r`$60$`, r`$240$`, r`$480$`, r`$120$`],
        correctAnswer: 1,
        explanation: r`The legs are $8k$ and $15k$ and the longest edge, the hypotenuse, is $17k = 34$, so $k = 2$ and the legs are $16$ and $30$. The area is $\frac{1}{2} \times 16 \times 30 = 240$. $60$ uses legs $8$ and $15$ with no scaling, $480$ forgets the $\frac{1}{2}$, and $120$ scales the unscaled area by $k$ only once.`,
      },
      {
        question: r`A straight conveyor belt rises at an angle $x$ above the level floor, where $\sin x = \frac{11}{61}$. Measured along the floor, the belt covers a horizontal distance of $180$ feet. How many feet does the belt rise?`,
        options: [r`$33$`, r`$11$`, r`$183$`, r`$60$`],
        correctAnswer: 0,
        explanation: r`The sides are $11k$ (rise), $61k$ (belt) and, since $61^{2} - 11^{2} = 3600$, $60k$ (horizontal). $60k = 180$ gives $k = 3$, so the rise is $33$ feet. $11$ and $60$ are ratio numbers with no scaling, and $183$ is the length of the belt.`,
      },
      {
        question: r`A plot of land is shaped like a triangle with one square ($90^{\circ}$) corner. Another corner has angle $\theta$ with $\cos\theta = \frac{12}{13}$, and the boundary across from that corner is $20$ m long. How many meters of fencing are needed to enclose the whole plot?`,
        options: [r`$30$`, r`$100$`, r`$120$`, r`$104$`],
        correctAnswer: 2,
        explanation: r`The sides are $12k$, $13k$ and, across from the corner, $5k$. $5k = 20$ gives $k = 4$, so the sides are $20$, $48$ and $52$ and the fencing needed is $120$ m. $30$ adds $5 + 12 + 13$ with no scaling, $100$ leaves out the side of $20$, and $104$ is twice the hypotenuse.`,
      },
      {
        question: r`A right triangle has an acute angle $A$ with $\tan A = 0.75$. The longer leg of the triangle has length $28$. What is the length of the hypotenuse?`,
        options: [r`$35$`, r`$21$`, r`$49$`, r`$7$`],
        correctAnswer: 0,
        explanation: r`$0.75 = \frac{3}{4}$, so the legs are $3k$ and $4k$ and the hypotenuse is $5k$. The longer leg is $4k = 28$, so $k = 7$ and the hypotenuse is $35$. $21$ is the shorter leg, $49$ adds the two legs, and $7$ is only the scale factor $k$.`,
      },
    ],
  },
  [r`Angle of elevation and angle of depression: what are they measured from?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A surveyor's instrument sits at ground level, $60$ m from the base of a vertical tower on level ground. The angle of elevation from the instrument to the top of the tower is $30^{\circ}$. How tall is the tower, in meters?`,
        options: [r`$20\sqrt{3}$`, r`$60\sqrt{3}$`, r`$30$`, r`$30\sqrt{3}$`],
        correctAnswer: 0,
        explanation: r`Height is opposite and ground distance is adjacent, so use tangent: $h = 60\tan 30^{\circ} = \frac{60}{\sqrt{3}} = 20\sqrt{3}$. $60\sqrt{3}$ uses $\tan 60^{\circ}$, $30$ uses $\sin 30^{\circ}$, and $30\sqrt{3}$ uses $\cos 30^{\circ}$.`,
      },
      {
        question: r`A guard at the top of a vertical tower looks down at a car on level ground. The guard's line of sight makes an angle of $25^{\circ}$ with the vertical wall of the tower. What is the angle of depression from the guard to the car?`,
        options: [r`$25^{\circ}$`, r`$65^{\circ}$`, r`$115^{\circ}$`, r`$155^{\circ}$`],
        correctAnswer: 1,
        explanation: r`An angle of depression is measured down from the HORIZONTAL, not from the vertical. The horizontal and the wall are $90^{\circ}$ apart, so the angle is $90 - 25 = 65$ degrees. $25^{\circ}$ measures from the wall, $115^{\circ}$ adds to $90$, and $155^{\circ}$ subtracts from $180$.`,
      },
      {
        question: r`A drone hovers above level ground. From the drone, the angle of depression to its pilot standing on the ground is $35^{\circ}$. Ignoring the pilot's height, what is the angle of elevation from the pilot to the drone?`,
        options: [r`$55^{\circ}$`, r`$145^{\circ}$`, r`$70^{\circ}$`, r`$35^{\circ}$`],
        correctAnswer: 3,
        explanation: r`Both angles are measured from horizontal lines, which are parallel, so the angle of depression from the drone equals the angle of elevation from the pilot: $35^{\circ}$. $55^{\circ}$ is the complement, measured from the vertical, $145^{\circ}$ is the supplement, and $70^{\circ}$ doubles the angle.`,
      },
      {
        question: r`A hiker stands on a ridge and looks down at a cabin. The angle of depression from the hiker to the cabin is $30^{\circ}$, and the horizontal distance between them is $90$ m. How many meters higher than the cabin is the hiker?`,
        options: [r`$90\sqrt{3}$`, r`$30\sqrt{3}$`, r`$45$`, r`$45\sqrt{3}$`],
        correctAnswer: 1,
        explanation: r`The angle is measured from the horizontal, so the height difference is opposite it and the $90$ m is adjacent: $90\tan 30^{\circ} = \frac{90}{\sqrt{3}} = 30\sqrt{3}$. $90\sqrt{3}$ measures the angle from the vertical ($\tan 60^{\circ}$), $45$ uses $\sin 30^{\circ}$, and $45\sqrt{3}$ uses $\cos 30^{\circ}$.`,
      },
      {
        question: r`A visitor stands on level ground $20$ m from a vertical wall. The visitor's eyes are $2$ m above the ground, and the angle of elevation from the visitor's eyes to the top of the wall is $45^{\circ}$. How tall is the wall, in meters?`,
        options: [r`$20$`, r`$18$`, r`$40$`, r`$22$`],
        correctAnswer: 3,
        explanation: r`The angle is measured from the horizontal line at eye level, so the wall rises $20\tan 45^{\circ} = 20$ m above the eyes, and the eyes are already $2$ m up: $20 + 2 = 22$ m. $20$ forgets the eye height, $18$ subtracts it, and $40$ doubles the distance.`,
      },
      {
        question: r`A balloon floats $24\sqrt{3}$ m directly above a point on level ground. An observer lies on the ground $24$ m from that point. What is the angle of elevation from the observer to the balloon?`,
        options: [r`$30^{\circ}$`, r`$45^{\circ}$`, r`$60^{\circ}$`, r`$75^{\circ}$`],
        correctAnswer: 2,
        explanation: r`Height over ground distance is the tangent of the angle of elevation: $\tan\theta = \frac{24\sqrt{3}}{24} = \sqrt{3}$, so $\theta = 60^{\circ}$. $30^{\circ}$ is the angle measured from the vertical (its tangent is $\frac{1}{\sqrt{3}}$), $45^{\circ}$ needs equal height and distance, and $75^{\circ}$ is not an angle with tangent $\sqrt{3}$.`,
      },
    ],
  },
  [r`What are the coordinates of the point at angle $\theta$ on the unit circle?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The point $Q$ lies on the unit circle at an angle $\theta$ measured counterclockwise from the positive $x$-axis, where $\sin\theta = \frac{5}{13}$ and $\cos\theta = -\frac{12}{13}$. What are the coordinates of $Q$?`,
        options: [r`$\left(\frac{5}{13}, -\frac{12}{13}\right)$`, r`$\left(-\frac{12}{13}, \frac{5}{13}\right)$`, r`$\left(\frac{12}{13}, -\frac{5}{13}\right)$`, r`$\left(-\frac{5}{13}, \frac{12}{13}\right)$`],
        correctAnswer: 1,
        explanation: r`On the unit circle the point is $(\cos\theta, \sin\theta)$: cosine is the $x$-coordinate and sine is the $y$-coordinate, so $Q = \left(-\frac{12}{13}, \frac{5}{13}\right)$. The option $\left(\frac{5}{13}, -\frac{12}{13}\right)$ puts sine first, and the other two attach the negative sign to the wrong coordinate.`,
      },
      {
        question: r`The point $(0.28, -0.96)$ lies on the unit circle at an angle $\theta$ measured counterclockwise from the positive $x$-axis. What is the value of $\sin\theta$?`,
        options: [r`$-0.96$`, r`$0.28$`, r`$0.96$`, r`$-0.28$`],
        correctAnswer: 0,
        explanation: r`The point at angle $\theta$ on the unit circle is $(\cos\theta, \sin\theta)$, so sine is the $y$-coordinate: $\sin\theta = -0.96$. $0.28$ is the $x$-coordinate, which is $\cos\theta$, $0.96$ drops the sign, and $-0.28$ uses the wrong coordinate with the wrong sign.`,
      },
      {
        question: r`A circle of radius $6$ is centered at the origin. Point $P$ is on the circle at an angle of $60^{\circ}$ measured counterclockwise from the positive $x$-axis. Given $\cos 60^{\circ} = \frac{1}{2}$ and $\sin 60^{\circ} = \frac{\sqrt{3}}{2}$, what are the coordinates of $P$?`,
        options: [r`$\left(3\sqrt{3}, 3\right)$`, r`$\left(\frac{1}{2}, \frac{\sqrt{3}}{2}\right)$`, r`$\left(3, 3\sqrt{3}\right)$`, r`$\left(6, 6\sqrt{3}\right)$`],
        correctAnswer: 2,
        explanation: r`On a circle of radius $r$ the point is $(r\cos\theta, r\sin\theta) = \left(6 \times \frac{1}{2}, 6 \times \frac{\sqrt{3}}{2}\right) = (3, 3\sqrt{3})$. $(3\sqrt{3}, 3)$ swaps cosine and sine, $\left(\frac{1}{2}, \frac{\sqrt{3}}{2}\right)$ forgets the radius, and $(6, 6\sqrt{3})$ does not lie on this circle.`,
      },
      {
        question: r`A circle of radius $5$ is centered at the origin. The point $(-3, -4)$ lies on the circle at an angle $\theta$ measured counterclockwise from the positive $x$-axis. What is the value of $\cos\theta$?`,
        options: [r`$-\frac{4}{5}$`, r`$-\frac{3}{4}$`, r`$-\frac{3}{5}$`, r`$\frac{3}{5}$`],
        correctAnswer: 2,
        explanation: r`On a circle of radius $r$ the point is $(r\cos\theta, r\sin\theta)$, so $5\cos\theta = -3$ and $\cos\theta = -\frac{3}{5}$. $-\frac{4}{5}$ is $\sin\theta$, from the $y$-coordinate, $-\frac{3}{4}$ divides one coordinate by the other, and $\frac{3}{5}$ drops the negative sign.`,
      },
      {
        question: r`A beetle walks along a circle of radius $1$ centered at the origin. It stops at a spot whose $x$-coordinate is $0.6$ and which is below the $x$-axis. If $\theta$ is the angle to that spot, measured counterclockwise from the positive $x$-axis, what is $\sin\theta$?`,
        options: [r`$-0.8$`, r`$0.8$`, r`$-0.4$`, r`$0.6$`],
        correctAnswer: 0,
        explanation: r`On the unit circle $x^{2} + y^{2} = 1$, so $y^{2} = 1 - 0.36 = 0.64$, and below the $x$-axis $y = -0.8$. Sine is the $y$-coordinate, so $\sin\theta = -0.8$. $0.8$ ignores that the point is below the axis, $-0.4$ subtracts without squaring, and $0.6$ is $\cos\theta$.`,
      },
      {
        question: r`A circle is centered at the origin. A point on the circle at an angle $\theta$, measured counterclockwise from the positive $x$-axis, has $x$-coordinate $6$. If $\cos\theta = 0.4$, what is the radius of the circle?`,
        options: [r`$2.4$`, r`$10$`, r`$6.4$`, r`$15$`],
        correctAnswer: 3,
        explanation: r`The $x$-coordinate is $r\cos\theta$, so $0.4r = 6$ and $r = \frac{6}{0.4} = 15$. $2.4$ multiplies $6$ by $0.4$, $10$ divides by $1 - 0.4$, and $6.4$ adds the two numbers.`,
      },
    ],
  },
  [r`Sine, cosine and tangent at $0^{\circ}$, $90^{\circ}$ and $180^{\circ}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the value of $4\cos 0^{\circ} + 2\sin 180^{\circ} - \cos 90^{\circ}$?`,
        options: [r`$6$`, r`$2$`, r`$4$`, r`$3$`],
        correctAnswer: 2,
        explanation: r`$\cos 0^{\circ} = 1$, $\sin 180^{\circ} = 0$ and $\cos 90^{\circ} = 0$, so the value is $4 + 0 - 0 = 4$. $6$ takes $\sin 180^{\circ}$ to be $1$, $3$ takes $\cos 90^{\circ}$ to be $1$, and $2$ swaps the sine and cosine values at $0^{\circ}$ and $180^{\circ}$.`,
      },
      {
        question: r`Which of the following four quantities has the greatest value?`,
        options: [r`$\sin 90^{\circ}$`, r`$\sin 0^{\circ}$`, r`$\cos 180^{\circ}$`, r`$\tan 180^{\circ}$`],
        correctAnswer: 0,
        explanation: r`$\sin 90^{\circ} = 1$, while $\sin 0^{\circ} = 0$, $\tan 180^{\circ} = 0$ and $\cos 180^{\circ} = -1$. The greatest of these is $1$. Choosing $\cos 180^{\circ}$ forgets that cosine is $-1$ there, not $1$.`,
      },
      {
        question: r`What is the value of $\cos 180^{\circ} \cdot \sin 90^{\circ} - \cos 0^{\circ}$?`,
        options: [r`$0$`, r`$2$`, r`$-1$`, r`$-2$`],
        correctAnswer: 3,
        explanation: r`$\cos 180^{\circ} = -1$, $\sin 90^{\circ} = 1$ and $\cos 0^{\circ} = 1$, so the value is $(-1)(1) - 1 = -2$. $0$ takes $\cos 180^{\circ}$ to be $1$, $-1$ takes $\cos 0^{\circ}$ to be $0$, and $2$ has both signs wrong.`,
      },
      {
        question: r`The height, in meters, of a seat on a turning wheel is $h = 15 - 10\cos\theta$, where $\theta$ is the angle the wheel has turned. What is $h$ when $\theta = 180^{\circ}$?`,
        options: [r`$5$`, r`$25$`, r`$15$`, r`$10$`],
        correctAnswer: 1,
        explanation: r`$\cos 180^{\circ} = -1$, so $h = 15 - 10(-1) = 15 + 10 = 25$ m. $5$ takes $\cos 180^{\circ}$ to be $1$, $15$ takes it to be $0$ (that is $\cos 90^{\circ}$), and $10$ is only the coefficient of the cosine.`,
      },
      {
        question: r`What is the value of $\tan 180^{\circ} + \sin 90^{\circ} - \cos 0^{\circ}$?`,
        options: [r`$1$`, r`$0$`, r`$2$`, r`undefined`],
        correctAnswer: 1,
        explanation: r`$\tan 180^{\circ} = \frac{0}{-1} = 0$, $\sin 90^{\circ} = 1$ and $\cos 0^{\circ} = 1$, so the value is $0 + 1 - 1 = 0$. Tangent is undefined at $90^{\circ}$, where cosine is $0$, not at $180^{\circ}$. $1$ takes $\cos 0^{\circ}$ to be $0$, and $2$ adds where the expression subtracts.`,
      },
      {
        question: r`Which of the following angles $x$ satisfies $\sin x + \cos x = -1$?`,
        options: [r`$0^{\circ}$`, r`$90^{\circ}$`, r`$45^{\circ}$`, r`$180^{\circ}$`],
        correctAnswer: 3,
        explanation: r`At $180^{\circ}$, $\sin x = 0$ and $\cos x = -1$, so the sum is $-1$. At $0^{\circ}$ the sum is $0 + 1 = 1$, at $90^{\circ}$ it is $1 + 0 = 1$, and at $45^{\circ}$ both values are positive, so the sum is positive.`,
      },
    ],
  },
  [r`How do you find sine or cosine of an angle past $90^{\circ}$, such as $150^{\circ}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the value of $\cos 135^{\circ}$?`,
        options: [r`$\frac{\sqrt{2}}{2}$`, r`$-\frac{1}{2}$`, r`$-\frac{\sqrt{3}}{2}$`, r`$-\frac{\sqrt{2}}{2}$`],
        correctAnswer: 3,
        explanation: r`$135^{\circ}$ is in Quadrant II with reference angle $180 - 135 = 45$ degrees, and cosine is negative in Quadrant II, so $\cos 135^{\circ} = -\cos 45^{\circ} = -\frac{\sqrt{2}}{2}$. The positive value forgets the quadrant sign, and $-\frac{1}{2}$ and $-\frac{\sqrt{3}}{2}$ use reference angles of $60^{\circ}$ and $30^{\circ}$.`,
      },
      {
        question: r`A point starts at $(1, 0)$ on the unit circle and moves $300^{\circ}$ counterclockwise around the circle. Its $y$-coordinate is then $\sin 300^{\circ}$. What is that value?`,
        options: [r`$\frac{\sqrt{3}}{2}$`, r`$-\frac{\sqrt{3}}{2}$`, r`$-\frac{1}{2}$`, r`$\frac{1}{2}$`],
        correctAnswer: 1,
        explanation: r`$300^{\circ}$ is in Quadrant IV with reference angle $360 - 300 = 60$ degrees, and sine is negative in Quadrant IV, so $\sin 300^{\circ} = -\sin 60^{\circ} = -\frac{\sqrt{3}}{2}$. The positive value forgets the sign, $\frac{1}{2}$ is $\cos 300^{\circ}$, and $-\frac{1}{2}$ uses a $30^{\circ}$ reference angle.`,
      },
      {
        question: r`A radar arm starts along the positive $x$-axis and rotates $330^{\circ}$ counterclockwise about the origin. The $x$-coordinate of the tip of an arm of length $1$ is then $\cos 330^{\circ}$. What is that value?`,
        options: [r`$\frac{\sqrt{3}}{2}$`, r`$-\frac{\sqrt{3}}{2}$`, r`$\frac{1}{2}$`, r`$-\frac{1}{2}$`],
        correctAnswer: 0,
        explanation: r`$330^{\circ}$ is in Quadrant IV with reference angle $360 - 330 = 30$ degrees, and cosine is positive in Quadrant IV, so $\cos 330^{\circ} = \cos 30^{\circ} = \frac{\sqrt{3}}{2}$. The negative value gives cosine the wrong sign, $-\frac{1}{2}$ is $\sin 330^{\circ}$, and $\frac{1}{2}$ uses a $60^{\circ}$ reference angle.`,
      },
      {
        question: r`What is the value of $4\sin 135^{\circ}$?`,
        options: [r`$-2\sqrt{2}$`, r`$2$`, r`$2\sqrt{2}$`, r`$2\sqrt{3}$`],
        correctAnswer: 2,
        explanation: r`$135^{\circ}$ is in Quadrant II with reference angle $45^{\circ}$, and sine is positive in Quadrant II, so $4\sin 135^{\circ} = 4 \times \frac{\sqrt{2}}{2} = 2\sqrt{2}$. The negative value gives sine the sign that cosine has there, $2$ uses a $30^{\circ}$ reference angle, and $2\sqrt{3}$ uses $60^{\circ}$.`,
      },
      {
        question: r`An angle of $250^{\circ}$ is drawn in standard position, measured counterclockwise from the positive $x$-axis. What is the measure of its reference angle?`,
        options: [r`$70^{\circ}$`, r`$20^{\circ}$`, r`$110^{\circ}$`, r`$160^{\circ}$`],
        correctAnswer: 0,
        explanation: r`$250^{\circ}$ is in Quadrant III, where the nearest part of the $x$-axis is at $180^{\circ}$, so the reference angle is $250 - 180 = 70$ degrees. $20^{\circ}$ measures to the $y$-axis at $270^{\circ}$, $110^{\circ}$ measures to $360^{\circ}$ and is not acute, and $160^{\circ}$ subtracts $90^{\circ}$.`,
      },
      {
        question: r`What is the value of $\cos 300^{\circ} - \sin 330^{\circ}$?`,
        options: [r`$0$`, r`$-1$`, r`$1$`, r`$\sqrt{3}$`],
        correctAnswer: 2,
        explanation: r`Both angles are in Quadrant IV, where cosine is positive and sine is negative: $\cos 300^{\circ} = \cos 60^{\circ} = \frac{1}{2}$ and $\sin 330^{\circ} = -\sin 30^{\circ} = -\frac{1}{2}$. The value is $\frac{1}{2} - \left(-\frac{1}{2}\right) = 1$. $0$ misses the negative sine, $-1$ makes the cosine negative too, and $\sqrt{3}$ swaps the reference angles.`,
      },
    ],
  },
  [r`What is the Pythagorean identity, and how do you use it?`]: {
    kind: 'calc',
    more: [
      {
        question: r`For an acute angle $\theta$, $\cos^{2}\theta = 0.19$. What is the value of $\sin\theta$?`,
        options: [r`$0.81$`, r`$0.90$`, r`$0.19$`, r`$0.44$`],
        correctAnswer: 1,
        explanation: r`$\sin^{2}\theta = 1 - 0.19 = 0.81$, and the sine of an acute angle is positive, so $\sin\theta = \sqrt{0.81} = 0.90$. $0.81$ stops at $\sin^{2}\theta$, $0.19$ is $\cos^{2}\theta$ again, and about $0.44$ is $\cos\theta$.`,
      },
      {
        question: r`Two readings on a light sensor are $3\sin^{2}\theta$ and $3\cos^{2}\theta$, where $\theta$ is the tilt of a filter. If the first reading is $1.2$, what is the second reading?`,
        options: [r`$0.6$`, r`$-0.2$`, r`$1.2$`, r`$1.8$`],
        correctAnswer: 3,
        explanation: r`The readings add to $3(\sin^{2}\theta + \cos^{2}\theta) = 3$, so the second is $3 - 1.2 = 1.8$. $0.6$ is $\cos^{2}\theta$ itself, not three times it, $-0.2$ subtracts $1.2$ from $1$ without dividing by $3$ first, and $1.2$ assumes the two readings are equal.`,
      },
      {
        question: r`An angle $\theta$ lies between $90^{\circ}$ and $180^{\circ}$, where sine is positive and cosine is negative. If $\sin\theta = 0.6$, what is the value of $\cos\theta$?`,
        options: [r`$0.8$`, r`$-0.8$`, r`$-0.4$`, r`$0.4$`],
        correctAnswer: 1,
        explanation: r`$\cos^{2}\theta = 1 - 0.36 = 0.64$, so $\cos\theta$ is $0.8$ or $-0.8$, and in this range cosine is negative: $-0.8$. $0.8$ ignores the sign, and $-0.4$ and $0.4$ subtract $0.6$ from $1$ without squaring.`,
      },
      {
        question: r`For every angle $x$, what is the value of $5\sin^{2}x + 5\cos^{2}x - 2$?`,
        options: [r`$5$`, r`$8$`, r`$23$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`Factor: $5(\sin^{2}x + \cos^{2}x) - 2 = 5(1) - 2 = 3$. $5$ forgets to subtract $2$, $8$ counts each of the two terms as $5$, and $23$ squares the $5$.`,
      },
      {
        question: r`The strength of a radio signal depends on $\cos^{2}\theta$, where $\theta$ is the tilt of the antenna. For one tilt, $\sin\theta = \frac{1}{3}$. What is $\cos^{2}\theta$ for that tilt?`,
        options: [r`$\frac{2}{3}$`, r`$\frac{1}{9}$`, r`$\frac{8}{9}$`, r`$\frac{4}{9}$`],
        correctAnswer: 2,
        explanation: r`$\cos^{2}\theta = 1 - \sin^{2}\theta = 1 - \frac{1}{9} = \frac{8}{9}$. $\frac{2}{3}$ subtracts $\frac{1}{3}$ without squaring it, $\frac{1}{9}$ is $\sin^{2}\theta$, and $\frac{4}{9}$ squares $\frac{2}{3}$.`,
      },
      {
        question: r`For an acute angle $\theta$, $\cos\theta = \frac{\sqrt{5}}{3}$. What is the value of $\sin\theta$?`,
        options: [r`$\frac{2}{3}$`, r`$\frac{4}{9}$`, r`$\frac{5}{9}$`, r`$\frac{2}{9}$`],
        correctAnswer: 0,
        explanation: r`$\cos^{2}\theta = \frac{5}{9}$, so $\sin^{2}\theta = 1 - \frac{5}{9} = \frac{4}{9}$, and for an acute angle $\sin\theta = \frac{2}{3}$. $\frac{4}{9}$ stops at $\sin^{2}\theta$, $\frac{5}{9}$ is $\cos^{2}\theta$, and $\frac{2}{9}$ takes the square root of the numerator only.`,
      },
    ],
  },
  [r`How is tangent related to sine and cosine, and how are the ratios of the two acute angles of a right triangle related?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A surveyor's notes list $\sin\theta = 0.28$ and $\cos\theta = 0.96$ for the slope angle $\theta$ of a hillside. The grade of the hillside is $\tan\theta$. What is the grade?`,
        options: [r`$\frac{7}{24}$`, r`$\frac{24}{7}$`, r`$\frac{7}{25}$`, r`$\frac{24}{25}$`],
        correctAnswer: 0,
        explanation: r`$\tan\theta = \frac{\sin\theta}{\cos\theta} = \frac{0.28}{0.96} = \frac{28}{96} = \frac{7}{24}$. $\frac{24}{7}$ divides cosine by sine, and $\frac{7}{25}$ and $\frac{24}{25}$ are just $0.28$ and $0.96$ written as fractions.`,
      },
      {
        question: r`A triangular shelf bracket has one $90^{\circ}$ corner. Its other two corners have angles $A$ and $B$, and $\tan A = 2.5$. What is the value of $\tan B$?`,
        options: [r`$2.5$`, r`$-2.5$`, r`$0.4$`, r`$87.5$`],
        correctAnswer: 2,
        explanation: r`For the two acute angles of a right triangle, $\tan B = \frac{1}{\tan A} = \frac{1}{2.5} = 0.4$, because the opposite and adjacent sides trade places. $2.5$ keeps the same ratio, $-2.5$ changes the sign where it should invert, and $87.5$ subtracts the ratio from $90$ as if it were an angle.`,
      },
      {
        question: r`A drafting tool is a flat plastic triangle with one square ($90^{\circ}$) corner. Its other two corners have angles $A$ and $B$, and $\cos A = 0.35$. What is $\sin B + \cos A$?`,
        options: [r`$0.35$`, r`$1.00$`, r`$0.70$`, r`$1.30$`],
        correctAnswer: 2,
        explanation: r`For the acute angles of a right triangle, $\sin B = \cos A = 0.35$, so the sum is $0.35 + 0.35 = 0.70$. $0.35$ counts one term, $1.00$ misuses the identity $\sin^{2} + \cos^{2} = 1$, and $1.30$ uses $1 - 0.35$ for both terms.`,
      },
      {
        question: r`For an acute angle $\theta$, $\tan\theta = \frac{12}{5}$ and $\cos\theta = \frac{5}{13}$. What is the value of $\sin\theta$?`,
        options: [r`$\frac{12}{13}$`, r`$\frac{25}{156}$`, r`$\frac{156}{25}$`, r`$\frac{5}{12}$`],
        correctAnswer: 0,
        explanation: r`Since $\tan\theta = \frac{\sin\theta}{\cos\theta}$, $\sin\theta = \tan\theta \cdot \cos\theta = \frac{12}{5} \times \frac{5}{13} = \frac{12}{13}$. $\frac{25}{156}$ divides cosine by tangent, $\frac{156}{25}$ divides tangent by cosine and is greater than $1$, and $\frac{5}{12}$ is the tangent turned over.`,
      },
      {
        question: r`A block rests on a board tilted at an angle $\theta$ to the floor. The block is on the point of sliding when $5\sin\theta = 2\cos\theta$, where $\cos\theta \neq 0$. What is $\tan\theta$ at that tilt?`,
        options: [r`$\frac{5}{2}$`, r`$\frac{3}{5}$`, r`$\frac{2}{7}$`, r`$\frac{2}{5}$`],
        correctAnswer: 3,
        explanation: r`Divide both sides by $5\cos\theta$: $\frac{\sin\theta}{\cos\theta} = \frac{2}{5}$, and that quotient is $\tan\theta$. $\frac{5}{2}$ is $\frac{\cos\theta}{\sin\theta}$, the ratio turned over, $\frac{3}{5}$ subtracts $\frac{2}{5}$ from $1$, and $\frac{2}{7}$ adds the two coefficients in the denominator.`,
      },
      {
        question: r`A roof truss is a triangle with one square ($90^{\circ}$) corner. Its other two corners have angles $A$ and $B$, and $\tan A = 1.25$. What is $\dfrac{\sin A}{\sin B}$?`,
        options: [r`$0.80$`, r`$1.25$`, r`$1.00$`, r`$0.25$`],
        correctAnswer: 1,
        explanation: r`For the acute angles of a right triangle, $\sin B = \cos A$, so $\frac{\sin A}{\sin B} = \frac{\sin A}{\cos A} = \tan A = 1.25$. $0.80$ is $\frac{1}{1.25}$, which is $\tan B$, $1.00$ assumes the two sines are equal, and $0.25$ subtracts $1$.`,
      },
    ],
  },
}
