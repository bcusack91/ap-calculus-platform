import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-unit-circle-trig-graphs-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`How do you convert $150^\circ$ to radians, and $\frac{4\pi}{3}$ radians to degrees?`]: {
    question: r`A robot arm sweeps through an angle of 135°. What is this angle measured in radians?`,
    options: [r`$\frac{4\pi}{3}$`, r`$\frac{3\pi}{2}$`, r`$\frac{3\pi}{4}$`, r`$\frac{2\pi}{3}$`],
    correctAnswer: 2,
    explanation: r`Multiply by $\frac{\pi}{180}$: $\frac{135\pi}{180} = \frac{3\pi}{4}$. $\frac{4\pi}{3}$ turns the fraction upside down, $\frac{3\pi}{2}$ divides 135 by 90 instead of 180, and $\frac{2\pi}{3}$ is the radian measure of 120°.`,
  },
  [r`What is $\sin\frac{5\pi}{2}$? Which coordinate of a unit-circle point is the sine, and what do you do with an angle past $2\pi$ or below 0?`]: {
    question: r`A point starts at (1, 0) on the unit circle and travels counterclockwise through an angle of $3\pi$ radians. Where does it stop?`,
    options: [r`$(-1, 0)$`, r`$(1, 0)$`, r`$(0, -1)$`, r`$(0, 1)$`],
    correctAnswer: 0,
    explanation: r`Subtract a full turn: $3\pi - 2\pi = \pi$, which is 180°, so the point stops at $(-1, 0)$. $(1, 0)$ treats each π as a full turn, $(0, -1)$ stops at $\frac{3\pi}{2}$, and $(0, 1)$ stops at $\frac{\pi}{2}$, a full turn short of $\frac{5\pi}{2}$.`,
  },
  [r`Which trig functions are positive in each quadrant, and in which quadrant is θ if $\cos\theta < 0$ and $\tan\theta > 0$?`]: {
    question: r`For an angle θ, the sine is positive but the tangent is negative. Which quadrant contains θ?`,
    options: [r`Quadrant I`, r`Quadrant III`, r`Quadrant IV`, r`Quadrant II`],
    correctAnswer: 3,
    explanation: r`Sine is positive in Quadrants I and II, and tangent is negative in Quadrants II and IV, so θ is in Quadrant II. In Quadrant I the tangent is positive too, and in Quadrants III and IV the sine is negative.`,
  },
  [r`What is $\cos\frac{7\pi}{6}$? Give the three steps, and say how the reference angle is found in each quadrant.`]: {
    question: r`A student uses a reference angle to find $\tan\frac{5\pi}{6}$ without a calculator. Which value should the student get?`,
    options: [r`$\frac{\sqrt{3}}{3}$`, r`$-\frac{\sqrt{3}}{3}$`, r`$-\sqrt{3}$`, r`$-\frac{\sqrt{3}}{2}$`],
    correctAnswer: 1,
    explanation: r`$\frac{5\pi}{6}$ is 150°, in Quadrant II, with reference angle $180^\circ - 150^\circ = 30^\circ$. $\tan 30^\circ = \frac{\sqrt{3}}{3}$, and tangent is negative in Quadrant II, so the value is $-\frac{\sqrt{3}}{3}$. $\frac{\sqrt{3}}{3}$ forgets the sign, $-\sqrt{3}$ uses a 60° angle measured to the y-axis, and $-\frac{\sqrt{3}}{2}$ is $\cos 150^\circ$.`,
  },
  [r`Which other angle between 0° and 360° has the same sine as 40°? Which two angles in that range have $\cos\theta = -\frac{1}{2}$?`]: {
    question: r`The cosine of 70° is about 0.342. Which other angle between 0° and 360° also has a cosine of about 0.342?`,
    options: [r`290°`, r`110°`, r`250°`, r`160°`],
    correctAnswer: 0,
    explanation: r`Cosine is positive in Quadrants I and IV, so put the 70° reference angle in Quadrant IV: $360^\circ - 70^\circ = 290^\circ$. 110° has the same sine as 70° (its cosine is about −0.342), and 250° has the same tangent. 160° sits 70° past the y-axis, so its reference angle is only 20°.`,
  },
  [r`Angle θ is in Quadrant III and $\sin\theta = -\frac{8}{17}$. What is $\tan\theta$, and what are the three steps?`]: {
    question: r`A reference triangle is drawn for an angle θ in Quadrant II whose cosine is $-\frac{7}{25}$. What is the sine of θ?`,
    options: [r`$-\frac{24}{25}$`, r`$-\frac{24}{7}$`, r`$\frac{24}{25}$`, r`$-\frac{7}{24}$`],
    correctAnswer: 2,
    explanation: r`The reference triangle has adjacent side 7 and hypotenuse 25, so the opposite side is $\sqrt{625 - 49} = 24$. Sine is positive in Quadrant II, so $\sin\theta = \frac{24}{25}$. $-\frac{24}{25}$ copies the cosine's negative sign, $-\frac{24}{7}$ is $\tan\theta$, and $-\frac{7}{24}$ is the cotangent.`,
  },
  [r`The terminal side of θ passes through $(-3, 4)$. What are $\sin\theta$, $\cos\theta$ and $\tan\theta$?`]: {
    question: r`A ray from the origin through the point $(5, -12)$ forms an angle θ with the positive x-axis. What is the cosine of θ?`,
    options: [r`$-\frac{12}{13}$`, r`$-\frac{5}{13}$`, r`$-\frac{12}{5}$`, r`$\frac{5}{13}$`],
    correctAnswer: 3,
    explanation: r`$r = \sqrt{25 + 144} = 13$, and $\cos\theta = \frac{x}{r} = \frac{5}{13}$, positive because x is positive. $-\frac{12}{13}$ is $\frac{y}{r}$, the sine, and $-\frac{12}{5}$ is $\frac{y}{x}$, the tangent. $-\frac{5}{13}$ gives the cosine the sign of y instead of x.`,
  },
  [r`If $\sin x = k$ for an acute angle $x$, what are $\cos x$ and $\tan x$ in terms of $k$?`]: {
    question: r`In a right triangle, angle x is acute and its cosine is k. In terms of k, what is the tangent ratio of x?`,
    options: [r`$\frac{k}{\sqrt{1 - k^2}}$`, r`$\frac{\sqrt{1 - k^2}}{k}$`, r`$\frac{1 - k^2}{k}$`, r`$\frac{\sqrt{1 + k^2}}{k}$`],
    correctAnswer: 1,
    explanation: r`Draw a right triangle with adjacent side k and hypotenuse 1. The opposite side is $\sqrt{1 - k^2}$, so $\tan x = \frac{\sqrt{1 - k^2}}{k}$. $\frac{k}{\sqrt{1 - k^2}}$ is adjacent over opposite, the cotangent; $\frac{1 - k^2}{k}$ forgets the square root; and $\frac{\sqrt{1 + k^2}}{k}$ adds the squares instead of subtracting.`,
  },
  [r`If $\cos\theta = -\frac{2}{7}$, what is $\sec\theta$? Which function is the reciprocal of which?`]: {
    question: r`A navigation program reports $\sin\theta = -0.6$ and $\cos\theta = 0.8$ for a heading angle θ. Which number is the cosecant of θ?`,
    options: [r`$\frac{5}{3}$`, r`$\frac{5}{4}$`, r`$-\frac{4}{3}$`, r`$-\frac{5}{3}$`],
    correctAnswer: 3,
    explanation: r`Cosecant is the reciprocal of sine: $\csc\theta = \frac{1}{-0.6} = -\frac{5}{3}$, and the reciprocal keeps the negative sign. $\frac{5}{3}$ drops that sign, and $\frac{5}{4}$ is $\frac{1}{0.8}$, the secant, from pairing cosecant with cosine. $-\frac{4}{3}$ is $\frac{\cos\theta}{\sin\theta}$, the cotangent.`,
  },
  [r`What is $\sin^2 23^\circ + \cos^2 23^\circ$? What are the rearranged forms of the Pythagorean identity?`]: {
    question: r`A calculator shows $\cos\theta = 0.6$ for some angle θ. Without finding θ itself, compute $\sin^2\theta$.`,
    options: [r`$0.64$`, r`$0.4$`, r`$0.8$`, r`$0.16$`],
    correctAnswer: 0,
    explanation: r`$\sin^2\theta = 1 - \cos^2\theta = 1 - 0.36 = 0.64$. 0.4 subtracts 0.6 from 1 without squaring it, and 0.8 is the size of $\sin\theta$, a square root that was not asked for. 0.16 squares $1 - 0.6$ instead of squaring the cosine first.`,
  },
  [r`Simplify $\cot\theta\,(1 - \cos^2\theta)$. What are the three steps, and what is the calculator backup?`]: {
    question: r`A student rewrites $\csc\theta - \sin\theta$ in sines and cosines and then simplifies, for angles where it is defined. Which result is correct?`,
    options: [r`$\sin\theta\tan\theta$`, r`$\cos\theta$`, r`$\cos\theta\cot\theta$`, r`$1 - \sin\theta$`],
    correctAnswer: 2,
    explanation: r`$\frac{1}{\sin\theta} - \sin\theta = \frac{1 - \sin^2\theta}{\sin\theta} = \frac{\cos^2\theta}{\sin\theta} = \cos\theta \cdot \frac{\cos\theta}{\sin\theta} = \cos\theta\cot\theta$. $\cos\theta$ treats $1 - \sin^2\theta$ as $\cos\theta$ and drops the denominator, $1 - \sin\theta$ never uses the common denominator, and $\sin\theta\tan\theta$ belongs to $\sec\theta - \cos\theta$.`,
  },
  [r`For $y = -3\cos(4x) + 5$, what are the amplitude, period, midline, maximum and minimum?`]: {
    question: r`A signal follows $y = -2\sin(3x) + 4$. What is the largest value the signal reaches?`,
    options: [r`$2$`, r`$6$`, r`$7$`, r`$4$`],
    correctAnswer: 1,
    explanation: r`The midline is 4 and the amplitude is $\lvert -2\rvert = 2$, so the largest value is $4 + 2 = 6$; the negative sign only flips the wave. 2 is the smallest value, $4 - 2$. 7 adds the 3 that sets the period, and 4 is the midline, the average value.`,
  },
  [r`How far, and in which direction, is $y = \sin\left(2x - \frac{\pi}{3}\right)$ shifted from $y = \sin(2x)$?`]: {
    question: r`Describe the shift that turns the graph of $y = \cos(4x)$ into the graph of $y = \cos(4x + \pi)$.`,
    options: [r`$\frac{\pi}{4}$ units to the left`, r`$\frac{\pi}{4}$ units to the right`, r`$\pi$ units to the left`, r`$4\pi$ units to the left`],
    correctAnswer: 0,
    explanation: r`Factor out the 4: $\cos\left(4\left(x + \frac{\pi}{4}\right)\right)$, and $x + h$ means a shift left, so the shift is $\frac{\pi}{4}$ units to the left. "Right" reads the plus sign backward, π units forgets to divide by the 4, and 4π units multiplies by it.`,
  },
  [r`A graph of $y = A\cos(Bx) + D$ has a maximum at $(0, 9)$ and its next minimum at $(4, 1)$. What are A, B and D?`]: {
    question: r`Riders on a Ferris wheel reach a highest point of 45 feet and a lowest point of 5 feet. In the model $h = A\cos(Bt) + D$ with A > 0, what are A and D?`,
    options: [r`$A = 40$, $D = 25$`, r`$A = 20$, $D = 5$`, r`$A = 40$, $D = 5$`, r`$A = 20$, $D = 25$`],
    correctAnswer: 3,
    explanation: r`The amplitude is half the distance from lowest to highest, $\frac{45 - 5}{2} = 20$ (the radius), and the midline is the center height, $\frac{45 + 5}{2} = 25$. An amplitude of 40 uses the diameter, and a midline of 5 uses the lowest point instead of the center.`,
  },
  [r`In a model $y = A\cos(Bt) + D$ or $A\sin(Bt) + D$ with A > 0, which form matches each starting point at t = 0: maximum, minimum, average and rising, average and falling?`]: {
    question: r`A float's height is modeled by $h(t) = -8\sin\left(\frac{\pi}{4}t\right) + 20$. Where is the float at t = 0?`,
    options: [r`at its highest point, about to fall`, r`at its lowest point, about to rise`, r`at its average height, moving down`, r`at its average height, moving up`],
    correctAnswer: 2,
    explanation: r`At t = 0 the sine is 0, so the height is 20, the midline. A positive sine rises from there, and the negative sign flips it, so the float is at its average height and moving down. Starting at the highest point needs a positive cosine, starting at the lowest point a negative cosine, and moving up a positive sine.`,
  },
  [r`The depth at a pier is at its low of 5 feet at t = 0, its high is 13 feet, and one cycle takes 12 hours. When is the depth 9 feet and rising, 13 feet, and 9 feet and falling?`]: {
    question: r`A buoy is at its highest point at t = 0, and one full up-and-down cycle takes 10 seconds. When does it first reach its average height?`,
    options: [r`5 seconds`, r`2.5 seconds`, r`7.5 seconds`, r`10 seconds`],
    correctAnswer: 1,
    explanation: r`Each quarter of a period moves one landmark, from the maximum to the average, so the buoy first reaches its average height after $\frac{10}{4} = 2.5$ seconds. At 5 seconds it is at its lowest point, at 7.5 seconds it is back at average while rising, and at 10 seconds it is at the top again.`,
  },
}
