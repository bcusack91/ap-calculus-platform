import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-unit-circle-trig-graphs-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`How do you convert $150^\circ$ to radians, and $\frac{4\pi}{3}$ radians to degrees?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A bicycle wheel turns through $\frac{7\pi}{4}$ radians. How many degrees does it turn?`,
        options: [r`45°`, r`630°`, r`157.5°`, r`315°`],
        correctAnswer: 3,
        explanation: r`Replace π with 180°: $\frac{7(180^\circ)}{4} = 7(45^\circ) = 315^\circ$. 45° is $\frac{\pi}{4}$ alone, leaving out the 7. 157.5° replaces π with 90°, and 630° replaces it with 360°, the full turn that equals $2\pi$.`,
      },
      {
        question: r`A wheelchair ramp makes an angle of 20° with the ground. Express that angle in radians.`,
        options: [r`$\frac{\pi}{9}$`, r`$9\pi$`, r`$\frac{\pi}{18}$`, r`$\frac{2\pi}{9}$`],
        correctAnswer: 0,
        explanation: r`Multiply by $\frac{\pi}{180}$: $\frac{20\pi}{180} = \frac{\pi}{9}$. $9\pi$ divides 180 by 20 instead of 20 by 180, and $\frac{\pi}{18}$ divides by 360 instead of 180. $\frac{2\pi}{9}$ is the radian measure of 40°.`,
      },
      {
        question: r`A lawn sprinkler rotates through 2.5 radians (no π in the measure). About how many degrees does it rotate?`,
        options: [r`about 450°`, r`about 286°`, r`about 143°`, r`about 72°`],
        correctAnswer: 2,
        explanation: r`Multiply by $\frac{180}{\pi}$: $\frac{2.5(180^\circ)}{\pi} = \frac{450^\circ}{3.14...} \approx 143^\circ$. About 450° treats the angle as $2.5\pi$, and about 286° uses 360 in place of 180. About 72° divides 180 by 2.5 instead of multiplying.`,
      },
      {
        question: r`In 10 minutes, the minute hand of a clock turns through what angle, measured in radians?`,
        options: [r`$\frac{\pi}{6}$`, r`$\frac{\pi}{3}$`, r`$\frac{2\pi}{3}$`, r`$3\pi$`],
        correctAnswer: 1,
        explanation: r`The minute hand turns 360° in 60 minutes, so 10 minutes is 60°, and $\frac{60\pi}{180} = \frac{\pi}{3}$. $\frac{2\pi}{3}$ divides 60 by 90 instead of 180, and $\frac{\pi}{6}$ divides it by 360. $3\pi$ divides 180 by 60 instead of 60 by 180.`,
      },
      {
        question: r`A pizza slice has a central angle of $0.4\pi$ radians. How many degrees is the slice's angle?`,
        options: [r`72°`, r`36°`, r`144°`, r`450°`],
        correctAnswer: 0,
        explanation: r`Replace π with 180°: $0.4(180^\circ) = 72^\circ$. 36° replaces π with 90°, and 144° replaces it with 360°. 450° divides 180 by 0.4 instead of multiplying.`,
      },
      {
        question: r`An angle of $\frac{k\pi}{12}$ radians is equal to 75°. What is the value of k?`,
        options: [r`10`, r`2.5`, r`15`, r`5`],
        correctAnswer: 3,
        explanation: r`75° is $\frac{75\pi}{180} = \frac{5\pi}{12}$ radians, so $k = 5$. 10 divides by 90 instead of 180, and 2.5 divides by 360. 15 is the size of $\frac{\pi}{12}$ in degrees, $180 \div 12$, not the multiplier k.`,
      },
    ],
  },
  [r`What is $\sin\frac{5\pi}{2}$? Which coordinate of a unit-circle point is the sine, and what do you do with an angle past $2\pi$ or below 0?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A gear turns through an angle of $-\frac{13\pi}{6}$ (the minus sign means clockwise). Which angle between 0 and $2\pi$ ends in the same place?`,
        options: [r`$\frac{\pi}{6}$`, r`$\frac{11\pi}{6}$`, r`$-\frac{\pi}{6}$`, r`$\frac{7\pi}{6}$`],
        correctAnswer: 1,
        explanation: r`Add full turns until the angle lands in range: $-\frac{13\pi}{6} + 4\pi = -\frac{13\pi}{6} + \frac{24\pi}{6} = \frac{11\pi}{6}$. $-\frac{\pi}{6}$ adds only one turn and is still negative. $\frac{\pi}{6}$ drops the negative sign, turning counterclockwise, and $\frac{7\pi}{6}$ lands on the opposite side of the circle.`,
      },
      {
        question: r`A figure skater spins through 1000°. Which angle between 0° and 360° ends in the same position?`,
        options: [r`640°`, r`−80°`, r`80°`, r`280°`],
        correctAnswer: 3,
        explanation: r`Subtract full turns of 360°: $1000^\circ - 2(360^\circ) = 280^\circ$. 640° subtracts only one turn, and −80° subtracts three, which overshoots below 0°. 80° drops the sign of −80° and lands in the wrong quadrant.`,
      },
      {
        question: r`Which rotation leaves a radius of the unit circle pointing straight down, toward $(0, -1)$?`,
        options: [r`630°`, r`−630°`, r`450°`, r`540°`],
        correctAnswer: 0,
        explanation: r`$630^\circ - 360^\circ = 270^\circ$, the bottom of the circle. −630° turns clockwise and ends where $-630^\circ + 720^\circ = 90^\circ$ ends, at the top, and 450° also ends at 90°. 540° ends at 180°, the point $(-1, 0)$.`,
      },
      {
        question: r`Use the unit-circle point for $7\pi$ radians to compute $\tan(7\pi)$.`,
        options: [r`$-1$`, r`undefined`, r`$0$`, r`$1$`],
        correctAnswer: 2,
        explanation: r`$7\pi - 6\pi = \pi$, so the point is $(-1, 0)$, and $\tan = \frac{y}{x} = \frac{0}{-1} = 0$. $-1$ is the x-coordinate, which is the cosine, and 1 is that cosine with its sign dropped. "Undefined" divides x by y instead of y by x.`,
      },
      {
        question: r`Which pair lists $\sin\frac{19\pi}{2}$ and then $\cos\frac{19\pi}{2}$, in that order?`,
        options: [r`$0$ and $-1$`, r`$-1$ and $0$`, r`$1$ and $0$`, r`$0$ and $1$`],
        correctAnswer: 1,
        explanation: r`Subtract four full turns: $\frac{19\pi}{2} - 8\pi = \frac{3\pi}{2}$, the point $(0, -1)$. Sine is the y-coordinate, $-1$, and cosine is the x-coordinate, 0. "0 and $-1$" reads the point backward, and "1 and 0" subtracts $9\pi$, which is not a whole number of turns, landing at $\frac{\pi}{2}$; "0 and 1" makes both mistakes.`,
      },
      {
        question: r`A unit-circle point for an angle θ is $(-0.8, -0.6)$. Compute $\sin\theta - \cos\theta$.`,
        options: [r`$-1.4$`, r`$-0.2$`, r`$1.4$`, r`$0.2$`],
        correctAnswer: 3,
        explanation: r`Sine is the y-coordinate, $-0.6$, and cosine is the x-coordinate, $-0.8$, so $-0.6 - (-0.8) = 0.2$. $-0.2$ reads the point backward, using $-0.8$ as the sine. $-1.4$ adds the coordinates instead of subtracting, and 1.4 drops the sign of the sine.`,
      },
    ],
  },
  [r`Which trig functions are positive in each quadrant, and in which quadrant is θ if $\cos\theta < 0$ and $\tan\theta > 0$?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which statement is true for every angle whose terminal side lies in Quadrant III?`,
        options: [r`sine and cosine negative, tangent positive`, r`sine and tangent negative, cosine positive`, r`sine positive, cosine and tangent negative`, r`sine, cosine and tangent all negative`],
        correctAnswer: 0,
        explanation: r`In Quadrant III both x and y are negative, so cosine (x) and sine (y) are negative, and the tangent $\frac{y}{x}$ is a negative over a negative, which is positive. "Sine and tangent negative" describes Quadrant IV, "sine positive" describes Quadrant II, and "all negative" forgets that two negatives divide to a positive.`,
      },
      {
        question: r`A student needs an angle whose tangent is positive but whose sine is negative. Which angle works?`,
        options: [r`160°`, r`340°`, r`200°`, r`20°`],
        correctAnswer: 2,
        explanation: r`A negative sine means Quadrant III or IV, and a positive tangent means Quadrant I or III, so the angle must be in Quadrant III: 200°. 160° is in Quadrant II, where the sine is positive and the tangent negative. 340° is in Quadrant IV, where the tangent is negative, and 20° has a positive sine.`,
      },
    ],
  },
  [r`What is $\cos\frac{7\pi}{6}$? Give the three steps, and say how the reference angle is found in each quadrant.`]: {
    kind: 'calc',
    more: [
      {
        question: r`A surveyor's sight line makes an angle of 205° in standard position. What acute angle does the line make with the x-axis?`,
        options: [r`65°`, r`155°`, r`25°`, r`115°`],
        correctAnswer: 2,
        explanation: r`205° is in Quadrant III, so the reference angle is $205^\circ - 180^\circ = 25^\circ$. 65° measures to the y-axis at 270°. 155° uses the Quadrant IV rule, $360^\circ - 205^\circ$, and 115° subtracts 90°; neither is acute.`,
      },
      {
        question: r`An angle of $\frac{7\pi}{5}$ radians ends in Quadrant III. How large is its reference angle?`,
        options: [r`$\frac{3\pi}{5}$`, r`$\frac{2\pi}{5}$`, r`$\frac{\pi}{10}$`, r`$\frac{9\pi}{10}$`],
        correctAnswer: 1,
        explanation: r`In Quadrant III subtract π: $\frac{7\pi}{5} - \pi = \frac{2\pi}{5}$. $\frac{3\pi}{5}$ uses the Quadrant IV rule, $2\pi - \frac{7\pi}{5}$, and $\frac{\pi}{10}$ measures to the y-axis at $\frac{3\pi}{2}$. $\frac{9\pi}{10}$ subtracts $\frac{\pi}{2}$ and is not even acute.`,
      },
      {
        question: r`Work out $\cos 315^\circ$ in three steps: the quadrant, the reference angle, then the sign.`,
        options: [r`$\frac{\sqrt{2}}{2}$`, r`$-\frac{\sqrt{2}}{2}$`, r`$\frac{1}{2}$`, r`$\frac{\sqrt{3}}{2}$`],
        correctAnswer: 0,
        explanation: r`315° is in Quadrant IV, its reference angle is $360^\circ - 315^\circ = 45^\circ$, and cosine is positive in Quadrant IV, so $\cos 315^\circ = \frac{\sqrt{2}}{2}$. $-\frac{\sqrt{2}}{2}$ gives the cosine the sine's negative sign. $\frac{1}{2}$ and $\frac{\sqrt{3}}{2}$ come from the 60° and 30° rows of the table instead of the 45° row.`,
      },
      {
        question: r`A wind vane's direction is recorded as an angle of −120°. What is $\sin(-120^\circ)$?`,
        options: [r`$\frac{\sqrt{3}}{2}$`, r`$-\frac{1}{2}$`, r`$\frac{1}{2}$`, r`$-\frac{\sqrt{3}}{2}$`],
        correctAnswer: 3,
        explanation: r`−120° turns clockwise and ends where 240° ends, in Quadrant III with reference angle 60°. Sine is negative there, so the value is $-\sin 60^\circ = -\frac{\sqrt{3}}{2}$. $\frac{\sqrt{3}}{2}$ ignores the sign, $-\frac{1}{2}$ is the cosine of 240°, and $\frac{1}{2}$ uses a 30° reference angle with the wrong sign.`,
      },
      {
        question: r`A design program needs $\tan 225^\circ$. Using the reference angle and the quadrant's sign, what value should it use?`,
        options: [r`$-1$`, r`$1$`, r`$\sqrt3$`, r`$-\sqrt3$`],
        correctAnswer: 1,
        explanation: r`225° is in Quadrant III with reference angle 45°, and $\tan 45^\circ = 1$. Tangent is positive in Quadrant III, so $\tan 225^\circ = 1$. $-1$ gives the tangent the negative sign that sine and cosine have there, and $\sqrt3$ and $-\sqrt3$ use a 60° reference angle.`,
      },
      {
        question: r`Without a calculator, give the exact sine of $\frac{5\pi}{4}$ radians.`,
        options: [r`$\frac{\sqrt{2}}{2}$`, r`$-\frac{\sqrt{3}}{2}$`, r`$-\frac{\sqrt{2}}{2}$`, r`$-\frac{1}{2}$`],
        correctAnswer: 2,
        explanation: r`$\frac{5\pi}{4}$ is 225°, in Quadrant III with reference angle 45°, and sine is negative there, so the value is $-\frac{\sqrt{2}}{2}$. $\frac{\sqrt{2}}{2}$ forgets the sign. $-\frac{\sqrt{3}}{2}$ and $-\frac{1}{2}$ come from the 60° and 30° rows instead of the 45° row.`,
      },
    ],
  },
  [r`Which other angle between 0° and 360° has the same sine as 40°? Which two angles in that range have $\cos\theta = -\frac{1}{2}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Between 0° and 360°, a sine of $-\frac{\sqrt{2}}{2}$ occurs at exactly two angles. Which pair is it?`,
        options: [r`135° and 225°`, r`45° and 135°`, r`135° and 315°`, r`225° and 315°`],
        correctAnswer: 3,
        explanation: r`Sine is negative in Quadrants III and IV, and $\frac{\sqrt{2}}{2}$ means a 45° reference angle: $180^\circ + 45^\circ = 225^\circ$ and $360^\circ - 45^\circ = 315^\circ$. "45° and 135°" solves $\sin\theta = +\frac{\sqrt{2}}{2}$. "135° and 225°" gives a negative cosine, and "135° and 315°" gives a tangent of $-1$.`,
      },
      {
        question: r`On the interval $0 \le x < 2\pi$, where does the tangent equal $-\sqrt{3}$?`,
        options: [r`$\frac{2\pi}{3}$ and $\frac{5\pi}{3}$`, r`$\frac{\pi}{3}$ and $\frac{4\pi}{3}$`, r`$\frac{2\pi}{3}$ and $\frac{4\pi}{3}$`, r`$\frac{5\pi}{6}$ and $\frac{11\pi}{6}$`],
        correctAnswer: 0,
        explanation: r`Tangent is negative in Quadrants II and IV, and $\sqrt{3}$ means a $\frac{\pi}{3}$ reference angle: $\pi - \frac{\pi}{3} = \frac{2\pi}{3}$ and $2\pi - \frac{\pi}{3} = \frac{5\pi}{3}$. $\frac{\pi}{3}$ and $\frac{4\pi}{3}$ solve $\tan x = +\sqrt{3}$, and $\frac{2\pi}{3}$ and $\frac{4\pi}{3}$ are where the cosine is $-\frac{1}{2}$. $\frac{5\pi}{6}$ and $\frac{11\pi}{6}$ use a $\frac{\pi}{6}$ reference angle, where the tangent is $-\frac{\sqrt{3}}{3}$.`,
      },
      {
        question: r`Some Quadrant IV angle shares its cosine with $\frac{3\pi}{8}$. Name that angle, between 0 and $2\pi$.`,
        options: [r`$\frac{5\pi}{8}$`, r`$\frac{11\pi}{8}$`, r`$\frac{13\pi}{8}$`, r`$\frac{15\pi}{8}$`],
        correctAnswer: 2,
        explanation: r`Put the reference angle $\frac{3\pi}{8}$ in Quadrant IV: $2\pi - \frac{3\pi}{8} = \frac{13\pi}{8}$, where cosine is positive just as it is in Quadrant I. $\frac{5\pi}{8}$ is in Quadrant II and shares the sine, and $\frac{11\pi}{8}$ is in Quadrant III and shares the tangent. $\frac{15\pi}{8}$ measures $\frac{3\pi}{8}$ from the y-axis, so its reference angle is only $\frac{\pi}{8}$.`,
      },
      {
        question: r`A calculator says one solution of $\cos\theta = 0.6$ is θ ≈ 53°. What is the other solution between 0° and 360°?`,
        options: [r`127°`, r`307°`, r`233°`, r`143°`],
        correctAnswer: 1,
        explanation: r`Cosine is positive in Quadrants I and IV, so the other solution is $360^\circ - 53^\circ = 307^\circ$. 127° is the Quadrant II angle, which shares the sine, and 233° is the Quadrant III angle, which shares the tangent. 143° is 53° past the y-axis, so its reference angle is 37°.`,
      },
      {
        question: r`Which x with $0 \le x < 2\pi$ has $\sin x = -\frac{1}{2}$ and also a positive cosine?`,
        options: [r`$\frac{7\pi}{6}$`, r`$\frac{5\pi}{6}$`, r`$\frac{5\pi}{3}$`, r`$\frac{11\pi}{6}$`],
        correctAnswer: 3,
        explanation: r`A negative sine and a positive cosine put x in Quadrant IV, and $\frac{1}{2}$ means a $\frac{\pi}{6}$ reference angle: $2\pi - \frac{\pi}{6} = \frac{11\pi}{6}$. $\frac{7\pi}{6}$ has the right sine but a negative cosine, and $\frac{5\pi}{6}$ has a positive sine. $\frac{5\pi}{3}$ is in Quadrant IV but its sine is $-\frac{\sqrt{3}}{2}$.`,
      },
      {
        question: r`Using reference angles, decide which expression has exactly the value $-\cos 50^\circ$.`,
        options: [r`$\cos 130^\circ$`, r`$\cos 310^\circ$`, r`$\cos 140^\circ$`, r`$\cos 320^\circ$`],
        correctAnswer: 0,
        explanation: r`130° has a 50° reference angle and is in Quadrant II, where cosine is negative, so $\cos 130^\circ = -\cos 50^\circ$. $\cos 310^\circ$ has the right reference angle but is in Quadrant IV, where cosine is positive. 140° and 320° are 50° from the y-axis, so their reference angle is 40°.`,
      },
    ],
  },
  [r`Angle θ is in Quadrant III and $\sin\theta = -\frac{8}{17}$. What is $\tan\theta$, and what are the three steps?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In Quadrant IV, an angle θ has a tangent of $-\frac{20}{21}$. Use a reference triangle to get its cosine.`,
        options: [r`$-\frac{21}{29}$`, r`$\frac{20}{29}$`, r`$\frac{21}{29}$`, r`$-\frac{20}{29}$`],
        correctAnswer: 2,
        explanation: r`The legs are 20 and 21, so the hypotenuse is $\sqrt{400 + 441} = \sqrt{841} = 29$, and the cosine has size $\frac{21}{29}$. Cosine is positive in Quadrant IV, so $\cos\theta = \frac{21}{29}$. $-\frac{21}{29}$ copies the tangent's negative sign, and the two choices with 20 on top are the sine and its sign twin.`,
      },
      {
        question: r`The cosine of a Quadrant III angle θ is $-\frac{12}{37}$. Build the reference triangle and give $\sin\theta$.`,
        options: [r`$-\frac{35}{37}$`, r`$\frac{35}{37}$`, r`$\frac{35}{12}$`, r`$-\frac{37}{35}$`],
        correctAnswer: 0,
        explanation: r`The opposite side is $\sqrt{37^2 - 12^2} = \sqrt{1369 - 144} = \sqrt{1225} = 35$, and sine is negative in Quadrant III, so $\sin\theta = -\frac{35}{37}$. $\frac{35}{37}$ forgets the sign. $\frac{35}{12}$ is $\tan\theta$, and $-\frac{37}{35}$ is $\csc\theta$, the reciprocal of the sine.`,
      },
      {
        question: r`An angle has $\sin\theta = 0.6$, and its cosine is negative. Using a scaled 3-4-5 reference triangle, what is $\tan\theta$?`,
        options: [r`$0.75$`, r`$-1.25$`, r`$-0.8$`, r`$-0.75$`],
        correctAnswer: 3,
        explanation: r`A sine of 0.6 is $\frac{3}{5}$, so the triangle is 3-4-5 and the cosine has size $\frac{4}{5} = 0.8$. A positive sine with a negative cosine is Quadrant II, so $\cos\theta = -0.8$ and $\tan\theta = \frac{0.6}{-0.8} = -0.75$. 0.75 drops the sign, $-0.8$ stops at the cosine, and $-1.25$ is the secant.`,
      },
      {
        question: r`For an angle with $\sin\theta = \frac{5}{13}$ and a negative tangent, determine the quadrant first, then compute the sum $\sin\theta + \cos\theta$.`,
        options: [r`$\frac{17}{13}$`, r`$-\frac{7}{13}$`, r`$\frac{7}{13}$`, r`$-\frac{17}{13}$`],
        correctAnswer: 1,
        explanation: r`A positive sine with a negative tangent is Quadrant II. The triangle is 5-12-13, so $\cos\theta = -\frac{12}{13}$ and the sum is $\frac{5}{13} - \frac{12}{13} = -\frac{7}{13}$. $\frac{17}{13}$ makes the cosine positive, $\frac{7}{13}$ subtracts in the wrong order, and $-\frac{17}{13}$ makes both values negative.`,
      },
      {
        question: r`Angle θ sits in Quadrant IV with sine $-\frac{11}{61}$. Find the missing side of its triangle, then give $\cos\theta$.`,
        options: [r`$-\frac{60}{61}$`, r`$-\frac{11}{60}$`, r`$\frac{60}{61}$`, r`$\frac{61}{60}$`],
        correctAnswer: 2,
        explanation: r`The adjacent side is $\sqrt{61^2 - 11^2} = \sqrt{3721 - 121} = \sqrt{3600} = 60$, and cosine is positive in Quadrant IV, so $\cos\theta = \frac{60}{61}$. $-\frac{60}{61}$ copies the sine's sign, $-\frac{11}{60}$ is $\tan\theta$, and $\frac{61}{60}$ is $\sec\theta$.`,
      },
      {
        question: r`The tangent of a third-quadrant angle θ is $\frac{12}{5}$. Sketch the reference triangle, attach the sign, and report $\cos\theta$.`,
        options: [r`$-\frac{5}{13}$`, r`$\frac{5}{13}$`, r`$-\frac{12}{13}$`, r`$-\frac{13}{5}$`],
        correctAnswer: 0,
        explanation: r`Legs 12 and 5 give a hypotenuse of 13, so the cosine has size $\frac{5}{13}$. Cosine is negative in Quadrant III, so $\cos\theta = -\frac{5}{13}$. $\frac{5}{13}$ takes the tangent's positive sign, $-\frac{12}{13}$ is the sine, and $-\frac{13}{5}$ is the secant.`,
      },
    ],
  },
  [r`The terminal side of θ passes through $(-3, 4)$. What are $\sin\theta$, $\cos\theta$ and $\tan\theta$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A drone flies in a straight line from the origin to the point $(-8, -6)$, at angle θ from the positive x-axis. What is $\sin\theta$?`,
        options: [r`$\frac{3}{5}$`, r`$-\frac{3}{5}$`, r`$-\frac{4}{5}$`, r`$\frac{3}{4}$`],
        correctAnswer: 1,
        explanation: r`$r = \sqrt{64 + 36} = 10$, and $\sin\theta = \frac{y}{r} = \frac{-6}{10} = -\frac{3}{5}$. $\frac{3}{5}$ drops the sign of y, $-\frac{4}{5}$ is $\frac{x}{r}$, the cosine, and $\frac{3}{4}$ is $\frac{y}{x}$, the tangent.`,
      },
      {
        question: r`A laser on a turntable aims along the ray from the origin through $(-1, \sqrt{3})$. What angle between 0° and 360° does the ray make in standard position?`,
        options: [r`60°`, r`150°`, r`300°`, r`120°`],
        correctAnswer: 3,
        explanation: r`$r = \sqrt{1 + 3} = 2$, so $\cos\theta = -\frac{1}{2}$ and $\sin\theta = \frac{\sqrt{3}}{2}$: a 60° reference angle in Quadrant II, which is 120°. 60° ignores the negative x, and 300° gives the negative sign to y instead. 150° reads the coordinates backward, as if the cosine were $-\frac{\sqrt{3}}{2}$.`,
      },
      {
        question: r`The point $(-9, 12)$ lies on the terminal side of θ. Compute $\sin\theta + \cos\theta$.`,
        options: [r`$\frac{1}{5}$`, r`$\frac{7}{5}$`, r`$-\frac{1}{5}$`, r`$-\frac{7}{5}$`],
        correctAnswer: 0,
        explanation: r`$r = \sqrt{81 + 144} = 15$, so $\sin\theta = \frac{12}{15}$ and $\cos\theta = -\frac{9}{15}$, and the sum is $\frac{3}{15} = \frac{1}{5}$. $\frac{7}{5}$ drops the sign of x, and $-\frac{1}{5}$ swaps which coordinate is negative. $-\frac{7}{5}$ makes both coordinates negative.`,
      },
      {
        question: r`The terminal side of θ passes through $(k, 6)$ in Quadrant II, and $\sin\theta = \frac{3}{5}$. What is k?`,
        options: [r`$8$`, r`$-10$`, r`$-8$`, r`$-4$`],
        correctAnswer: 2,
        explanation: r`$\sin\theta = \frac{y}{r}$, so $\frac{6}{r} = \frac{3}{5}$ and $r = 10$. Then $k^2 + 36 = 100$, so $k = \pm 8$, and x is negative in Quadrant II: $k = -8$. 8 ignores the quadrant, $-10$ uses r as the x-coordinate, and $-4$ subtracts 6 from 10 without squaring.`,
      },
      {
        question: r`A hiker's map app places the point $(4, -3)$ on the terminal side of θ. Which number is $\tan\theta$?`,
        options: [r`$-\frac{4}{3}$`, r`$-\frac{3}{4}$`, r`$\frac{3}{4}$`, r`$-\frac{3}{5}$`],
        correctAnswer: 1,
        explanation: r`$\tan\theta = \frac{y}{x} = \frac{-3}{4} = -\frac{3}{4}$. $-\frac{4}{3}$ divides x by y, which is the cotangent, and $\frac{3}{4}$ drops the sign of y. $-\frac{3}{5}$ is $\frac{y}{r}$ with $r = 5$, the sine.`,
      },
      {
        question: r`A point at $(-20, 21)$ lies on the terminal side of θ. Work out r, then the cosine of θ.`,
        options: [r`$\frac{20}{29}$`, r`$-\frac{21}{29}$`, r`$-\frac{20}{21}$`, r`$-\frac{20}{29}$`],
        correctAnswer: 3,
        explanation: r`$r = \sqrt{400 + 441} = 29$, and $\cos\theta = \frac{x}{r} = -\frac{20}{29}$. $\frac{20}{29}$ drops the sign of x, $-\frac{21}{29}$ uses y in place of x with the wrong sign, and $-\frac{20}{21}$ divides x by y instead of by r.`,
      },
    ],
  },
  [r`If $\sin x = k$ for an acute angle $x$, what are $\cos x$ and $\tan x$ in terms of $k$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`An acute angle x has cosine k. Which expression gives its sine?`,
        options: [r`$\sqrt{1 - k^2}$`, r`$\sqrt{k^2 - 1}$`, r`$1 - k^2$`, r`$\sqrt{1 + k^2}$`],
        correctAnswer: 0,
        explanation: r`Draw a right triangle with adjacent side k and hypotenuse 1. The opposite side is $\sqrt{1 - k^2}$, so $\sin x = \sqrt{1 - k^2}$. $\sqrt{k^2 - 1}$ subtracts in the wrong order (k is less than 1, so it is not even real), $1 - k^2$ forgets the square root, and $\sqrt{1 + k^2}$ adds the squares.`,
      },
      {
        question: r`For an acute angle x, $\sin x = k$. Written in terms of k, what is the secant of x?`,
        options: [r`$\frac{k}{\sqrt{1 - k^2}}$`, r`$\frac{1}{\sqrt{1 + k^2}}$`, r`$\frac{1}{\sqrt{k^2 - 1}}$`, r`$\frac{1}{\sqrt{1 - k^2}}$`],
        correctAnswer: 3,
        explanation: r`With opposite side k and hypotenuse 1, the adjacent side is $\sqrt{1 - k^2}$, so $\cos x = \sqrt{1 - k^2}$ and $\sec x = \frac{1}{\sqrt{1 - k^2}}$. $\frac{k}{\sqrt{1 - k^2}}$ is the tangent. $\frac{1}{\sqrt{1 + k^2}}$ adds the squares, and $\frac{1}{\sqrt{k^2 - 1}}$ subtracts them in the wrong order.`,
      },
      {
        question: r`A ladder leans so that its angle x with the ground has sine $k = 0.6$. Using the triangle method, what is the cosine of x?`,
        options: [r`$0.4$`, r`$0.8$`, r`$0.64$`, r`$0.75$`],
        correctAnswer: 1,
        explanation: r`$\cos x = \sqrt{1 - k^2} = \sqrt{1 - 0.36} = \sqrt{0.64} = 0.8$. 0.4 is $1 - k$ with no squares, and 0.64 is $1 - k^2$ with the square root forgotten. 0.75 is $\frac{0.6}{0.8}$, the tangent.`,
      },
      {
        question: r`Suppose $\sin x = \frac{1}{m}$ with $m > 1$ and x between 0° and 90°. Build the triangle and write $\cos x$ in terms of m.`,
        options: [r`$\frac{m}{\sqrt{m^2 - 1}}$`, r`$\frac{\sqrt{1 - m^2}}{m}$`, r`$\frac{\sqrt{m^2 - 1}}{m}$`, r`$\frac{m - 1}{m}$`],
        correctAnswer: 2,
        explanation: r`Take opposite side 1 and hypotenuse m. The adjacent side is $\sqrt{m^2 - 1}$, so $\cos x = \frac{\sqrt{m^2 - 1}}{m}$. $\frac{m}{\sqrt{m^2 - 1}}$ is the secant, upside down. $\frac{\sqrt{1 - m^2}}{m}$ subtracts in the wrong order, and $\frac{m - 1}{m}$ subtracts the sides without squaring.`,
      },
      {
        question: r`An acute angle x has a sine of $\frac{k}{5}$. In terms of k, what is the cosine of x?`,
        options: [r`$\frac{\sqrt{25 - k^2}}{5}$`, r`$\frac{\sqrt{5 - k^2}}{5}$`, r`$\frac{25 - k^2}{5}$`, r`$\frac{\sqrt{25 + k^2}}{5}$`],
        correctAnswer: 0,
        explanation: r`Draw opposite side k and hypotenuse 5. The adjacent side is $\sqrt{25 - k^2}$, so $\cos x = \frac{\sqrt{25 - k^2}}{5}$. $\frac{\sqrt{5 - k^2}}{5}$ forgets to square the hypotenuse, $\frac{25 - k^2}{5}$ forgets the square root, and $\frac{\sqrt{25 + k^2}}{5}$ adds the squares.`,
      },
      {
        question: r`With x between 0° and 90° and $\cos x = \frac{k}{2}$, sketch the triangle. What does $\tan x$ equal in terms of k?`,
        options: [r`$\frac{k}{\sqrt{4 - k^2}}$`, r`$\frac{\sqrt{4 - k^2}}{2}$`, r`$\frac{\sqrt{2 - k^2}}{k}$`, r`$\frac{\sqrt{4 - k^2}}{k}$`],
        correctAnswer: 3,
        explanation: r`Draw adjacent side k and hypotenuse 2. The opposite side is $\sqrt{4 - k^2}$, so $\tan x = \frac{\sqrt{4 - k^2}}{k}$. $\frac{k}{\sqrt{4 - k^2}}$ is adjacent over opposite, the cotangent, and $\frac{\sqrt{4 - k^2}}{2}$ is the sine. $\frac{\sqrt{2 - k^2}}{k}$ forgets to square the hypotenuse.`,
      },
    ],
  },
  [r`If $\cos\theta = -\frac{2}{7}$, what is $\sec\theta$? Which function is the reciprocal of which?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A roof line in standard position makes an angle θ with $\tan\theta = -\frac{4}{3}$. What is $\cot\theta$?`,
        options: [r`$\frac{3}{4}$`, r`$\frac{4}{3}$`, r`$-\frac{3}{4}$`, r`$-\frac{3}{5}$`],
        correctAnswer: 2,
        explanation: r`Cotangent is the reciprocal of tangent and keeps its sign: $\cot\theta = -\frac{3}{4}$. $\frac{3}{4}$ drops the sign, and $\frac{4}{3}$ takes the opposite instead of the reciprocal. $-\frac{3}{5}$ is a cosine from the 3-4-5 triangle, not the cotangent.`,
      },
      {
        question: r`A roof truss contains an obtuse angle θ whose cosecant equals 2. How many degrees is θ?`,
        options: [r`120°`, r`150°`, r`30°`, r`60°`],
        correctAnswer: 1,
        explanation: r`$\csc\theta = 2$ means $\sin\theta = \frac{1}{2}$, which happens at 30° and 150°, and the obtuse one is 150°. 30° is acute. 120° and 60° come from pairing cosecant with cosine, solving $\cos\theta = \pm\frac{1}{2}$ instead.`,
      },
      {
        question: r`Using the unit-circle value of $\cos 120^\circ$, compute $\sec 120^\circ$.`,
        options: [r`$-2$`, r`$2$`, r`$-0.5$`, r`$0.5$`],
        correctAnswer: 0,
        explanation: r`$\cos 120^\circ = -\frac{1}{2}$ (Quadrant II, 60° reference angle), and the secant is its reciprocal, so $\sec 120^\circ = -2$. 2 drops the sign, $-0.5$ is the cosine itself, and 0.5 is the cosine with its sign dropped.`,
      },
      {
        question: r`In the fourth quadrant, a rotation has secant 1.25. Take the reciprocal to report the cosine.`,
        options: [r`$-0.8$`, r`$0.6$`, r`$-0.6$`, r`$0.8$`],
        correctAnswer: 3,
        explanation: r`Cosine is the reciprocal of secant: $\frac{1}{1.25} = 0.8$, and a reciprocal keeps the sign, positive here as cosine should be in Quadrant IV. $-0.8$ gives it the wrong sign. $0.6$ and $-0.6$ are sizes of the sine from the same 3-4-5 triangle, not the cosine.`,
      },
      {
        question: r`A Quadrant III angle has $\csc\theta = -\frac{13}{5}$. Which number is its secant?`,
        options: [r`$\frac{13}{12}$`, r`$-\frac{12}{13}$`, r`$-\frac{13}{12}$`, r`$-\frac{13}{5}$`],
        correctAnswer: 2,
        explanation: r`$\sin\theta = -\frac{5}{13}$, so the triangle is 5-12-13 and $\cos\theta = -\frac{12}{13}$ in Quadrant III. The secant is its reciprocal, $-\frac{13}{12}$. $\frac{13}{12}$ drops the sign, $-\frac{12}{13}$ stops at the cosine, and $-\frac{13}{5}$ pairs secant with sine.`,
      },
      {
        question: r`For an angle with $\sin\theta = 0.2$, evaluate $\csc\theta - \sin\theta$.`,
        options: [r`$5.2$`, r`$4.8$`, r`$-0.4$`, r`$0$`],
        correctAnswer: 1,
        explanation: r`$\csc\theta = \frac{1}{0.2} = 5$, so $\csc\theta - \sin\theta = 5 - 0.2 = 4.8$. 5.2 adds instead of subtracting. $-0.4$ treats the cosecant as the opposite, $-0.2$, and 0 treats it as the sine itself.`,
      },
    ],
  },
  [r`What is $\sin^2 23^\circ + \cos^2 23^\circ$? What are the rearranged forms of the Pythagorean identity?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Without a calculator, evaluate $\sin^2\frac{\pi}{7} + \cos^2\frac{\pi}{7} + \tan^2\frac{\pi}{7} - \sec^2\frac{\pi}{7}$.`,
        options: [r`$2$`, r`$0$`, r`$1$`, r`$-1$`],
        correctAnswer: 1,
        explanation: r`$\sin^2 + \cos^2 = 1$, and $\tan^2 + 1 = \sec^2$ gives $\tan^2 - \sec^2 = -1$, so the total is $1 + (-1) = 0$. 2 takes $\tan^2 - \sec^2$ as $+1$, and 1 treats that difference as 0. $-1$ treats the sine and cosine squares as summing to 0.`,
      },
      {
        question: r`A student knows only that $\sec^2\theta = 5$. Without finding θ itself, what does $\tan^2\theta$ equal?`,
        options: [r`$6$`, r`$0.2$`, r`$0.25$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`$\tan^2\theta + 1 = \sec^2\theta$, so $\tan^2\theta = 5 - 1 = 4$. 6 adds the 1 instead of subtracting it, and 0.2 is $\cos^2\theta$, the reciprocal of $\sec^2\theta$. 0.25 is $\cot^2\theta$, the reciprocal of the correct answer.`,
      },
      {
        question: r`A second-quadrant rotation has sine 0.8. Apply the Pythagorean identity to get its cosine.`,
        options: [r`$-0.6$`, r`$0.6$`, r`$0.2$`, r`$-0.2$`],
        correctAnswer: 0,
        explanation: r`$\cos^2\theta = 1 - 0.64 = 0.36$, so the cosine has size 0.6, and it is negative in Quadrant II: $-0.6$. 0.6 forgets the sign. 0.2 and $-0.2$ use $1 - \sin\theta$ without squares, the trap the identity warns about.`,
      },
      {
        question: r`For some angle θ, $\sin\theta + \cos\theta = 1.2$. Square both sides to find $\sin\theta\cos\theta$.`,
        options: [r`$0.44$`, r`$0.72$`, r`$0.22$`, r`$0.2$`],
        correctAnswer: 2,
        explanation: r`Squaring gives $\sin^2\theta + 2\sin\theta\cos\theta + \cos^2\theta = 1.44$, and the squares add to 1, so $2\sin\theta\cos\theta = 0.44$ and $\sin\theta\cos\theta = 0.22$. 0.44 forgets to divide by 2, 0.72 halves 1.44 without removing the 1, and 0.2 subtracts 1 from 1.2 without squaring.`,
      },
      {
        question: r`If $\tan\theta = 2$, the Pythagorean identity gives what number for $\sec^2\theta$?`,
        options: [r`$3$`, r`$5$`, r`$4$`, r`$\sqrt5$`],
        correctAnswer: 1,
        explanation: r`$\sec^2\theta = \tan^2\theta + 1 = 4 + 1 = 5$. 4 stops at $\tan^2\theta$, and 3 subtracts the 1 instead of adding it. $\sqrt5$ is $\sec\theta$, not its square.`,
      },
      {
        question: r`A data table lists $\sin^2\theta = 0.19$ for an angle whose cosine is negative. What is $\cos\theta$?`,
        options: [r`$0.9$`, r`$-0.81$`, r`$0.81$`, r`$-0.9$`],
        correctAnswer: 3,
        explanation: r`$\cos^2\theta = 1 - 0.19 = 0.81$, so the cosine has size $\sqrt{0.81} = 0.9$, and it is negative: $-0.9$. 0.9 ignores the given sign. $-0.81$ and 0.81 are $\cos^2\theta$, with the square root forgotten.`,
      },
    ],
  },
  [r`Simplify $\cot\theta\,(1 - \cos^2\theta)$. What are the three steps, and what is the calculator backup?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Simplify the quotient $\dfrac{\tan\theta}{\sec\theta}$ completely, for angles where it is defined.`,
        options: [r`$\sin\theta$`, r`$\cos\theta$`, r`$\sin\theta\sec^2\theta$`, r`$\csc\theta$`],
        correctAnswer: 0,
        explanation: r`In sines and cosines, $\frac{\sin\theta}{\cos\theta} \div \frac{1}{\cos\theta} = \frac{\sin\theta}{\cos\theta} \cdot \cos\theta = \sin\theta$. $\sin\theta\sec^2\theta$ multiplies by the secant instead of dividing, and $\csc\theta$ divides the other way round. $\cos\theta$ cancels the sines instead of the cosines.`,
      },
      {
        question: r`Rewrite $(\sec^2\theta - 1)\cos^2\theta$ in its simplest form, for angles where it is defined.`,
        options: [r`$\tan^2\theta$`, r`$\cos^2\theta$`, r`$\sin^2\theta$`, r`$\cos^2\theta - 1$`],
        correctAnswer: 2,
        explanation: r`$\sec^2\theta - 1 = \tan^2\theta$, and $\tan^2\theta \cdot \cos^2\theta = \frac{\sin^2\theta}{\cos^2\theta} \cdot \cos^2\theta = \sin^2\theta$. $\tan^2\theta$ stops before multiplying, and $\cos^2\theta$ treats $\sec^2\theta - 1$ as 1. $\cos^2\theta - 1$ distributes correctly but writes $1 - \cos^2\theta$ backward.`,
      },
      {
        question: r`Expand and simplify $(\sin\theta + \cos\theta)^2 - 1$.`,
        options: [r`$-2\sin\theta\cos\theta$`, r`$2\sin\theta\cos\theta$`, r`$\sin\theta\cos\theta$`, r`$1 + 2\sin\theta\cos\theta$`],
        correctAnswer: 1,
        explanation: r`$(\sin\theta + \cos\theta)^2 = \sin^2\theta + 2\sin\theta\cos\theta + \cos^2\theta = 1 + 2\sin\theta\cos\theta$, and subtracting 1 leaves $2\sin\theta\cos\theta$. $1 + 2\sin\theta\cos\theta$ forgets the minus 1, $\sin\theta\cos\theta$ drops the 2 from the middle term, and the negative version slips a sign.`,
      },
      {
        question: r`A student writes $\csc\theta\tan\theta$ using only sines and cosines and cancels. What single function results?`,
        options: [r`$\tan\theta\sec\theta$`, r`$\cot\theta\csc\theta$`, r`$\cos\theta$`, r`$\sec\theta$`],
        correctAnswer: 3,
        explanation: r`$\frac{1}{\sin\theta} \cdot \frac{\sin\theta}{\cos\theta} = \frac{1}{\cos\theta} = \sec\theta$. $\tan\theta\sec\theta$ treats cosecant as $\frac{1}{\cos\theta}$, and $\cot\theta\csc\theta$ writes tangent as $\frac{\cos\theta}{\sin\theta}$. $\cos\theta$ forgets that the result is a reciprocal.`,
      },
      {
        question: r`Instead of simplifying $\dfrac{\sin\theta}{\csc\theta} + \dfrac{\cos\theta}{\sec\theta}$, a student tests θ = 20° on a calculator. Which expression matches it at every angle?`,
        options: [r`$1$`, r`$2$`, r`$2\sin\theta\cos\theta$`, r`$\sin^2\theta$`],
        correctAnswer: 0,
        explanation: r`Dividing by a reciprocal multiplies: $\sin\theta \cdot \sin\theta + \cos\theta \cdot \cos\theta = \sin^2\theta + \cos^2\theta = 1$, and at 20° the calculator gives 1. 2 treats each fraction as 1, as if each function cancelled its own reciprocal. $2\sin\theta\cos\theta$ pairs cosecant with cosine and secant with sine, and $\sin^2\theta$ keeps only the first term.`,
      },
      {
        question: r`Multiply out $\sin\theta(\csc\theta - \sin\theta)$ and simplify, for angles where it is defined.`,
        options: [r`$\cos\theta$`, r`$1 - \sin\theta$`, r`$\cos^2\theta$`, r`$\sin^2\theta$`],
        correctAnswer: 2,
        explanation: r`$\sin\theta\csc\theta = 1$, so the product is $1 - \sin^2\theta = \cos^2\theta$. $\cos\theta$ drops the square, and $1 - \sin\theta$ forgets that the second term is $\sin\theta \cdot \sin\theta$. $\sin^2\theta$ reads $1 - \sin^2\theta$ as $\sin^2\theta$.`,
      },
    ],
  },
  [r`For $y = -3\cos(4x) + 5$, what are the amplitude, period, midline, maximum and minimum?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A speaker cone's position follows $y = 5\cos\left(\frac{3}{4}x\right)$. How long, in x-units, is one full wave?`,
        options: [r`$\frac{3\pi}{2}$`, r`$\frac{8\pi}{3}$`, r`$\frac{4\pi}{3}$`, r`$\frac{3}{4}$`],
        correctAnswer: 1,
        explanation: r`The period is $\frac{2\pi}{B} = 2\pi \div \frac{3}{4} = 2\pi \cdot \frac{4}{3} = \frac{8\pi}{3}$. $\frac{3\pi}{2}$ multiplies $2\pi$ by $\frac{3}{4}$ instead of dividing, $\frac{4\pi}{3}$ uses $\frac{\pi}{B}$ and leaves out the 2, and $\frac{3}{4}$ is B itself.`,
      },
      {
        question: r`A voltage reading follows $y = 6\cos(\pi x) - 1$. What is the lowest reading it ever shows?`,
        options: [r`$5$`, r`$-1$`, r`$-6$`, r`$-7$`],
        correctAnswer: 3,
        explanation: r`The midline is $-1$ and the amplitude is 6, so the lowest value is $-1 - 6 = -7$. 5 is the highest value, $-1 + 6$. $-1$ is the midline, and $-6$ is the coefficient A, which is not an output of the function.`,
      },
      {
        question: r`How far apart vertically are the highest and lowest points on the graph of $y = -5\cos(2x) + 3$?`,
        options: [r`$10$`, r`$5$`, r`$8$`, r`$-2$`],
        correctAnswer: 0,
        explanation: r`The highest point is $3 + 5 = 8$ and the lowest is $3 - 5 = -2$, so they are $8 - (-2) = 10$ apart, twice the amplitude. 5 is the amplitude alone, the distance from the midline to a peak. 8 is the maximum and $-2$ is the minimum.`,
      },
      {
        question: r`Which of these graphs has the shortest period, so that the most full waves fit between 0 and $2\pi$?`,
        options: [r`$y = 4\sin x$`, r`$y = \sin(0.5x)$`, r`$y = \sin(3x)$`, r`$y = 3\sin(2x)$`],
        correctAnswer: 2,
        explanation: r`The period is $\frac{2\pi}{B}$, so the largest B gives the shortest wave: $y = \sin(3x)$ has period $\frac{2\pi}{3}$. $y = 3\sin(2x)$ has period π; its 3 is the amplitude, which does not change the period. $y = 4\sin x$ has period $2\pi$, and $y = \sin(0.5x)$ has the longest, $4\pi$.`,
      },
      {
        question: r`Which inequality describes every output of the function $y = 7 - 3\sin(2x)$?`,
        options: [r`$-3 \le y \le 3$`, r`$4 \le y \le 10$`, r`$-10 \le y \le -4$`, r`$7 \le y \le 10$`],
        correctAnswer: 1,
        explanation: r`The midline is the constant 7, even though it is written first, and the amplitude is $\lvert -3\rvert = 3$, so the outputs run from $7 - 3 = 4$ to $7 + 3 = 10$. $-3 \le y \le 3$ ignores the midline, $-10 \le y \le -4$ treats the midline as $-7$, and $7 \le y \le 10$ treats the midline as the minimum.`,
      },
      {
        question: r`A tuning-fork model is $y = 4\sin(3\pi x) + 1$, with x in milliseconds. What is its period, in milliseconds?`,
        options: [r`$\frac{3}{2}$`, r`$6\pi^2$`, r`$\frac{1}{3}$`, r`$\frac{2}{3}$`],
        correctAnswer: 3,
        explanation: r`The period is $\frac{2\pi}{B} = \frac{2\pi}{3\pi} = \frac{2}{3}$ millisecond. $\frac{3}{2}$ turns the fraction upside down, $6\pi^2$ multiplies $2\pi$ by B instead of dividing, and $\frac{1}{3}$ uses $\frac{\pi}{B}$, leaving out the 2.`,
      },
    ],
  },
  [r`How far, and in which direction, is $y = \sin\left(2x - \frac{\pi}{3}\right)$ shifted from $y = \sin(2x)$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A sound wave $y = \sin\left(\frac{1}{2}x\right)$ is delayed so that it becomes $y = \sin\left(\frac{1}{2}x - \frac{\pi}{4}\right)$. How far, and which way, did the graph move?`,
        options: [r`$\frac{\pi}{4}$ units to the right`, r`$\frac{\pi}{8}$ units to the right`, r`$\frac{\pi}{2}$ units to the right`, r`$\frac{\pi}{2}$ units to the left`],
        correctAnswer: 2,
        explanation: r`Factor out $\frac{1}{2}$: $\sin\left(\frac{1}{2}\left(x - \frac{\pi}{2}\right)\right)$, a shift of $\frac{\pi}{2}$ to the right. $\frac{\pi}{4}$ skips the factoring, and $\frac{\pi}{8}$ multiplies by $\frac{1}{2}$ instead of dividing by it. "Left" reads the minus sign backward.`,
      },
      {
        question: r`The graph of $y = \cos\left(3x + \frac{\pi}{4}\right)$ is the graph of $y = \cos(3x)$ moved sideways. By how much, and which way?`,
        options: [r`$\frac{\pi}{12}$ units to the left`, r`$\frac{\pi}{4}$ units to the left`, r`$\frac{3\pi}{4}$ units to the left`, r`$\frac{\pi}{12}$ units to the right`],
        correctAnswer: 0,
        explanation: r`Factor out the 3: $\cos\left(3\left(x + \frac{\pi}{12}\right)\right)$, and $x + h$ means left, so the shift is $\frac{\pi}{12}$ to the left. $\frac{\pi}{4}$ forgets to divide by 3, $\frac{3\pi}{4}$ multiplies by it, and "right" reads the plus sign backward.`,
      },
      {
        question: r`The graph of $y = \sin(2x)$ is moved $\frac{\pi}{8}$ units to the right. Which equation describes the new graph?`,
        options: [r`$y = \sin\left(2x - \frac{\pi}{8}\right)$`, r`$y = \sin\left(2x + \frac{\pi}{4}\right)$`, r`$y = \sin\left(2x - \frac{\pi}{16}\right)$`, r`$y = \sin\left(2x - \frac{\pi}{4}\right)$`],
        correctAnswer: 3,
        explanation: r`Replace x with $x - \frac{\pi}{8}$: $\sin\left(2\left(x - \frac{\pi}{8}\right)\right) = \sin\left(2x - \frac{\pi}{4}\right)$. $\sin\left(2x - \frac{\pi}{8}\right)$ forgets to multiply by 2 and only moves $\frac{\pi}{16}$, and $\frac{\pi}{16}$ inside divides by 2 instead of multiplying. The plus sign moves the graph left.`,
      },
      {
        question: r`At what smallest positive x does the graph of $y = \cos\left(2x - \frac{\pi}{2}\right)$ reach its maximum?`,
        options: [r`$x = \frac{\pi}{2}$`, r`$x = \frac{\pi}{4}$`, r`$x = \frac{3\pi}{4}$`, r`$x = \frac{\pi}{8}$`],
        correctAnswer: 1,
        explanation: r`$y = \cos(2x)$ peaks at $x = 0$, and factoring gives $\cos\left(2\left(x - \frac{\pi}{4}\right)\right)$, so the peak moves $\frac{\pi}{4}$ right, to $x = \frac{\pi}{4}$. $\frac{\pi}{2}$ uses the unfactored shift, and $\frac{\pi}{8}$ divides by 2 twice. $\frac{3\pi}{4}$ is where the shifted graph reaches its first minimum.`,
      },
      {
        question: r`A tide model is $d(t) = 3\sin\left(\frac{\pi}{6}(t - 2)\right) + 10$, with t in hours. Relative to the unshifted model $3\sin\left(\frac{\pi}{6}t\right) + 10$, how does the timing of this model's cycle differ?`,
        options: [r`shifted 2 hours earlier`, r`shifted 12 hours later`, r`shifted $\frac{\pi}{3}$ hours later`, r`shifted 2 hours later`],
        correctAnswer: 3,
        explanation: r`The model is already factored as $\sin(B(t - h))$ with $h = 2$, a shift of 2 to the right, which is 2 hours later on a time axis. "Earlier" reads the minus sign backward. $\frac{\pi}{3}$ multiplies out $\frac{\pi}{6} \cdot 2$, the amount inside the sine rather than the time shift, and 12 hours is the period.`,
      },
      {
        question: r`The wave $y = \sin(\pi x)$ is slid sideways to make $y = \sin(\pi x - \pi)$. Which way, and how far?`,
        options: [r`1 unit to the right`, r`1 unit to the left`, r`$\pi$ units to the right`, r`$\pi^2$ units to the right`],
        correctAnswer: 0,
        explanation: r`Factor out π: $\sin(\pi(x - 1))$, so the shift is 1 unit to the right. π units skips the factoring, and $\pi^2$ multiplies by B instead of dividing. "Left" reads the minus sign backward.`,
      },
    ],
  },
  [r`A graph of $y = A\cos(Bx) + D$ has a maximum at $(0, 9)$ and its next minimum at $(4, 1)$. What are A, B and D?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A pressure gauge reading follows $A\cos(Bt) + D$. It peaks at 12 at t = 0 and falls to its next low of 2 at t = 5 seconds. What is B?`,
        options: [r`$\frac{\pi}{5}$`, r`$\frac{2\pi}{5}$`, r`$\frac{\pi}{10}$`, r`$\frac{5}{\pi}$`],
        correctAnswer: 0,
        explanation: r`A peak to the next low is half a cycle, so the period is 10 seconds and $B = \frac{2\pi}{10} = \frac{\pi}{5}$. $\frac{2\pi}{5}$ treats the 5 seconds as a full period, and $\frac{\pi}{10}$ treats it as a quarter period (a period of 20). $\frac{5}{\pi}$ turns $\frac{2\pi}{10}$ upside down.`,
      },
      {
        question: r`A Ferris wheel has a diameter of 50 feet, and its center is 30 feet above the ground. How high is the wheel's lowest point?`,
        options: [r`25 feet`, r`20 feet`, r`5 feet`, r`55 feet`],
        correctAnswer: 2,
        explanation: r`The radius, which is the amplitude, is 25 feet, and the lowest point is the center minus the radius: $30 - 25 = 5$ feet. 25 feet is the radius itself, 20 feet subtracts the center height from the diameter, and 55 feet is the highest point, $30 + 25$.`,
      },
      {
        question: r`A sine graph rises to a high of 3 and drops to a low of $-9$. What is the value of its midline constant?`,
        options: [r`$6$`, r`$-3$`, r`$-6$`, r`$12$`],
        correctAnswer: 1,
        explanation: r`The midline is the average of the high and the low: $\frac{3 + (-9)}{2} = -3$. 6 is the amplitude, $\frac{3 - (-9)}{2}$. $-6$ adds the high and low without halving, and 12 is the full distance from low to high.`,
      },
      {
        question: r`High tide is at 6:00 a.m., and the next low tide is at 12:30 p.m. How long is one full tide cycle?`,
        options: [r`6.5 hours`, r`26 hours`, r`3.25 hours`, r`13 hours`],
        correctAnswer: 3,
        explanation: r`High to the next low is half a cycle, 6.5 hours, so the full cycle is 13 hours. 6.5 hours treats high to low as the whole cycle, and 3.25 hours halves it instead of doubling. 26 hours treats high to low as only a quarter of the cycle.`,
      },
      {
        question: r`A cosine curve peaks at the point $(0, 4)$ and falls to its very next trough at $(3\pi, -2)$. Which equation describes it?`,
        options: [r`$y = 3\cos\left(\frac{x}{3}\right) + 1$`, r`$y = 3\cos\left(\frac{x}{6}\right) + 1$`, r`$y = 6\cos\left(\frac{x}{3}\right) + 1$`, r`$y = 3\cos\left(3x\right) + 1$`],
        correctAnswer: 0,
        explanation: r`Amplitude $\frac{4 - (-2)}{2} = 3$ and midline $\frac{4 + (-2)}{2} = 1$. Peak to trough is half a wave, so the period is $6\pi$ and $B = \frac{2\pi}{6\pi} = \frac{1}{3}$. $\frac{x}{6}$ treats $3\pi$ as a quarter wave, the 6 uses the full drop as the amplitude, and $3x$ turns B upside down.`,
      },
      {
        question: r`A Ferris wheel's center is 60 feet above the ground, and its highest point is 110 feet up. What is the wheel's diameter?`,
        options: [r`50 feet`, r`110 feet`, r`100 feet`, r`170 feet`],
        correctAnswer: 2,
        explanation: r`The amplitude is the distance from the center to the top, $110 - 60 = 50$ feet, which is the radius, so the diameter is 100 feet. 50 feet stops at the radius, 110 feet is the height of the top, and 170 feet adds the two heights.`,
      },
    ],
  },
  [r`In a model $y = A\cos(Bt) + D$ or $A\sin(Bt) + D$ with A > 0, which form matches each starting point at t = 0: maximum, minimum, average and rising, average and falling?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A child on a swing is closest to a wall at t = 0, and the distance to the wall cycles steadily. With A > 0, which form models that distance?`,
        options: [r`$A\cos(Bt) + D$`, r`$-A\cos(Bt) + D$`, r`$A\sin(Bt) + D$`, r`$-A\sin(Bt) + D$`],
        correctAnswer: 1,
        explanation: r`Closest means the distance starts at its minimum, and a negative cosine starts at its minimum. A positive cosine starts at the maximum, which would be farthest from the wall. The sine forms start at the average distance, rising for the positive sine and falling for the negative one.`,
      },
      {
        question: r`A model changes from $y = 4\cos t + 10$ to $y = -4\cos t + 10$. What changes about its value at t = 0?`,
        options: [r`it starts at 10 instead of 14`, r`it starts at 14 instead of 6`, r`it starts at −14 instead of 14`, r`it starts at 6 instead of 14`],
        correctAnswer: 3,
        explanation: r`The original starts at its maximum, $4 + 10 = 14$. The negative cosine starts at its minimum, $-4 + 10 = 6$. Starting at 10 is what a sine model does, "14 instead of 6" reverses the two models, and $-14$ flips the midline too, but the sign only flips the wave about $y = 10$.`,
      },
    ],
  },
  [r`The depth at a pier is at its low of 5 feet at t = 0, its high is 13 feet, and one cycle takes 12 hours. When is the depth 9 feet and rising, 13 feet, and 9 feet and falling?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A point on a bicycle wheel's rim starts at the bottom, and the wheel turns once every 0.8 second. When is the point first at the top?`,
        options: [r`0.4 second`, r`0.2 second`, r`0.6 second`, r`0.8 second`],
        correctAnswer: 0,
        explanation: r`Bottom to top is two quarter steps (minimum, average, maximum), half the period: $\frac{0.8}{2} = 0.4$ second. 0.2 second is one quarter step, when the point is level with the hub. 0.6 second is three quarters, level again on the way down, and 0.8 second is back at the bottom.`,
      },
      {
        question: r`High tide is at 3:00 p.m., and the next low tide is at 9:20 p.m. At what time is the water first at its average depth after the high?`,
        options: [r`4:35 p.m.`, r`9:20 p.m.`, r`6:10 p.m.`, r`12:30 a.m.`],
        correctAnswer: 2,
        explanation: r`High to low is half a period, 6 hours 20 minutes, so a quarter period is 3 hours 10 minutes, and the average comes at 6:10 p.m. 4:35 p.m. takes a quarter of the half period, and 9:20 p.m. is the low itself. 12:30 a.m. is three quarters of a period after the high, when the water passes the average while rising.`,
      },
      {
        question: r`An office is coolest, 50°F, at midnight and warmest, 70°F, at noon, repeating every 24 hours. Under a sinusoidal model, what is the temperature at 6:00 p.m.?`,
        options: [r`70°F`, r`60°F`, r`50°F`, r`65°F`],
        correctAnswer: 1,
        explanation: r`A quarter period is 6 hours: average and rising at 6:00 a.m., the high at noon, average and falling at 6:00 p.m., the low at midnight. The average is $\frac{50 + 70}{2} = 60$°F. 70°F is the noon value, 50°F the midnight value, and 65°F assumes the temperature has fallen only partway, but six hours is a full quarter step.`,
      },
      {
        question: r`A cork bobbing on a pond has a period of 4 seconds. Right now it is at its average height and moving up. How long until it reaches its highest point?`,
        options: [r`2 seconds`, r`4 seconds`, r`0.5 second`, r`1 second`],
        correctAnswer: 3,
        explanation: r`Average and rising to the maximum is one quarter step: $\frac{4}{4} = 1$ second. 2 seconds is half a period, which would bring the cork back to average while falling, and 4 seconds is a full period. 0.5 second is an eighth of the period.`,
      },
      {
        question: r`At t = 7 seconds a surfer is at average height and rising, and each wave cycle takes 12 seconds. When is the surfer next at a crest?`,
        options: [r`13 seconds`, r`19 seconds`, r`10 seconds`, r`16 seconds`],
        correctAnswer: 2,
        explanation: r`From average and rising to the crest is one quarter period, 3 seconds, so the crest comes at $7 + 3 = 10$ seconds. 13 seconds adds half a period, when the surfer is back at average and falling, and 16 seconds adds three quarters, the trough. 19 seconds adds a full period.`,
      },
      {
        question: r`A metronome arm is at its rightmost point at t = 2 seconds and its next leftmost point at t = 5 seconds. When is it next at its rightmost point?`,
        options: [r`8 seconds`, r`11 seconds`, r`6.5 seconds`, r`3.5 seconds`],
        correctAnswer: 0,
        explanation: r`Rightmost to the next leftmost is half a period, 3 seconds, so the period is 6 and the next rightmost point comes at $2 + 6 = 8$ seconds. 11 seconds adds a full period to the leftmost time. 3.5 and 6.5 seconds are the quarter steps, when the arm passes the center.`,
      },
    ],
  },
}
