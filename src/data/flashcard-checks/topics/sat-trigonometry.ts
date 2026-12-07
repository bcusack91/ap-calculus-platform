import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-trigonometry`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What is SOH CAH TOA?`]: {
    question: r`A straight ladder $37$ feet long leans against a vertical wall on level ground. Its foot is $12$ feet from the wall and its top is $35$ feet above the ground. If $\theta$ is the angle the ladder makes with the ground, what is $\sin\theta$?`,
    options: [r`$\frac{12}{37}$`, r`$\frac{35}{37}$`, r`$\frac{35}{12}$`, r`$\frac{12}{35}$`],
    correctAnswer: 1,
    explanation: r`The side opposite $\theta$ is the height on the wall, $35$, and the hypotenuse is the ladder, $37$, so $\sin\theta = \frac{35}{37}$. $\frac{12}{37}$ is adjacent over hypotenuse (cosine), $\frac{35}{12}$ is opposite over adjacent (tangent), and $\frac{12}{35}$ is the tangent turned upside down.`,
  },
  [r`What is the relationship between $\sin(x)$ and $\cos(90° - x)$?`]: {
    question: r`Given that $\sin 20^{\circ} \approx 0.34$, which is the best estimate of $5\cos 70^{\circ}$?`,
    options: [r`$4.70$`, r`$3.30$`, r`$-1.70$`, r`$1.70$`],
    correctAnswer: 3,
    explanation: r`Since $70^{\circ} = 90^{\circ} - 20^{\circ}$, $\cos 70^{\circ} = \sin 20^{\circ} \approx 0.34$, and $5(0.34) = 1.70$. $4.70$ uses $\cos 20^{\circ} \approx 0.94$, $3.30$ uses $1 - 0.34$ for the cosine, and $-1.70$ adds a sign change that complementary angles do not have.`,
  },
  [r`How do you convert degrees to radians?`]: {
    question: r`Each interior angle of a regular pentagon measures $108^{\circ}$. What is this angle in radians?`,
    options: [r`$\frac{3\pi}{5}$`, r`$\frac{5\pi}{3}$`, r`$\frac{6\pi}{5}$`, r`$\frac{3\pi}{10}$`],
    correctAnswer: 0,
    explanation: r`Multiply by $\frac{\pi}{180}$: $108 \times \frac{\pi}{180} = \frac{3\pi}{5}$. $\frac{5\pi}{3}$ inverts the fraction $\frac{108}{180}$, $\frac{6\pi}{5}$ divides by $90$ instead of $180$, and $\frac{3\pi}{10}$ divides by $360$.`,
  },
  [r`What is a radian, and how many radians are in a full circle?`]: {
    question: r`A pendulum is $60$ cm long. During one swing, its tip moves along a circular arc $45$ cm long. Through what angle, in radians, does the pendulum swing?`,
    options: [r`$\frac{4}{3}$`, r`$\frac{3\pi}{4}$`, r`$\frac{3}{4}$`, r`$\frac{3}{8}$`],
    correctAnswer: 2,
    explanation: r`An angle in radians is arc divided by radius: $\frac{45}{60} = \frac{3}{4}$. $\frac{4}{3}$ divides radius by arc, $\frac{3\pi}{4}$ attaches a factor of $\pi$ that the definition does not need, and $\frac{3}{8}$ divides by the diameter $120$ instead of the radius.`,
  },
  [r`Sine, cosine and tangent of $30^{\circ}$, $45^{\circ}$ and $60^{\circ}$?`]: {
    question: r`The flat sloped surface of a skateboard ramp makes an angle of $60^{\circ}$ with the level ground, and the top edge of the surface is $9$ feet straight above the ground. How long, in feet, is the sloped surface from bottom edge to top edge?`,
    options: [r`$18$`, r`$3\sqrt{3}$`, r`$\frac{9\sqrt{3}}{2}$`, r`$6\sqrt{3}$`],
    correctAnswer: 3,
    explanation: r`The sloped surface is the hypotenuse $h$ and the $9$-foot height is opposite the $60^{\circ}$ angle: $\sin 60^{\circ} = \frac{\sqrt{3}}{2} = \frac{9}{h}$, so $h = \frac{18}{\sqrt{3}} = 6\sqrt{3}$. $18$ uses $\sin 60^{\circ} = \frac{1}{2}$ (the value for $30^{\circ}$), $3\sqrt{3}$ uses tangent and finds the distance along the ground, and $\frac{9\sqrt{3}}{2}$ multiplies by $\sin 60^{\circ}$ instead of dividing.`,
  },
  [r`A question gives one trig ratio and one side of a right triangle. How do you find the other sides?`]: {
    question: r`A straight support cable $123$ feet long runs from the top of a vertical mast to an anchor in level ground. The cable meets the ground at an angle $A$ with $\tan A = \frac{40}{9}$. How many feet is the anchor from the base of the mast?`,
    options: [r`$27$`, r`$120$`, r`$9$`, r`$41$`],
    correctAnswer: 0,
    explanation: r`The mast height is $40k$ (opposite $A$), the ground distance is $9k$ (next to $A$), and the cable is $\sqrt{1600 + 81}\,k = 41k$. From $41k = 123$, $k = 3$, so the anchor is $9(3) = 27$ feet away. $120$ is the height of the mast, $9$ forgets to scale by $k$, and $41$ is the hypotenuse of the unscaled triangle.`,
  },
  [r`Angle of elevation and angle of depression: what are they measured from?`]: {
    question: r`A hot-air balloon floats $150$ m directly above a point on level ground. From the balloon, the angle of depression to a landing pad on the ground is $60^{\circ}$. How far, in meters, is the landing pad from the point directly below the balloon?`,
    options: [r`$150\sqrt{3}$`, r`$50\sqrt{3}$`, r`$100\sqrt{3}$`, r`$75\sqrt{3}$`],
    correctAnswer: 1,
    explanation: r`The angle of depression is measured from the horizontal, so the angle of elevation from the pad is also $60^{\circ}$: $\tan 60^{\circ} = \frac{150}{d}$ and $d = \frac{150}{\sqrt{3}} = 50\sqrt{3}$. $150\sqrt{3}$ measures the $60^{\circ}$ from the vertical, $100\sqrt{3}$ is the straight-line distance from balloon to pad, and $75\sqrt{3}$ multiplies the height by $\sin 60^{\circ}$.`,
  },
  [r`What are the coordinates of the point at angle $\theta$ on the unit circle?`]: {
    question: r`A circle of radius $10$ is centered at the origin. Point $P$ is on the circle at an angle $\theta$ measured counterclockwise from the positive $x$-axis, where $\cos\theta = -0.6$ and $\sin\theta = 0.8$. What are the coordinates of $P$?`,
    options: [r`$(8, -6)$`, r`$(-0.6, 0.8)$`, r`$(-6, 8)$`, r`$(-8, 6)$`],
    correctAnswer: 2,
    explanation: r`On a circle of radius $r$ the point is $(r\cos\theta, r\sin\theta) = (10(-0.6), 10(0.8)) = (-6, 8)$. $(8, -6)$ puts sine in the $x$-coordinate and cosine in the $y$-coordinate, $(-0.6, 0.8)$ is the point on the unit circle and forgets the radius, and $(-8, 6)$ swaps the two sizes while keeping the signs.`,
  },
  [r`Sine, cosine and tangent at $0^{\circ}$, $90^{\circ}$ and $180^{\circ}$?`]: {
    question: r`What is the value of $3\sin 90^{\circ} - 2\cos 180^{\circ} + \tan 0^{\circ}$?`,
    options: [r`$5$`, r`$1$`, r`$3$`, r`$2$`],
    correctAnswer: 0,
    explanation: r`$\sin 90^{\circ} = 1$, $\cos 180^{\circ} = -1$ and $\tan 0^{\circ} = 0$, so the value is $3 - 2(-1) + 0 = 5$. $1$ uses $\cos 180^{\circ} = 1$, $3$ uses $\cos 180^{\circ} = 0$, and $2$ uses $\sin 90^{\circ} = 0$.`,
  },
  [r`How do you find sine or cosine of an angle past $90^{\circ}$, such as $150^{\circ}$?`]: {
    question: r`A point starts at $(1, 0)$ on the unit circle and moves $210^{\circ}$ counterclockwise around the circle. Its $y$-coordinate is then $\sin 210^{\circ}$. What is that value?`,
    options: [r`$\frac{1}{2}$`, r`$-\frac{\sqrt{3}}{2}$`, r`$\frac{\sqrt{3}}{2}$`, r`$-\frac{1}{2}$`],
    correctAnswer: 3,
    explanation: r`$210^{\circ}$ is in Quadrant III with reference angle $210^{\circ} - 180^{\circ} = 30^{\circ}$, and sine is negative there, so $\sin 210^{\circ} = -\sin 30^{\circ} = -\frac{1}{2}$. $\frac{1}{2}$ forgets the quadrant sign, $-\frac{\sqrt{3}}{2}$ is the cosine of $210^{\circ}$, and $\frac{\sqrt{3}}{2}$ makes both mistakes.`,
  },
  [r`What is the Pythagorean identity, and how do you use it?`]: {
    question: r`A student's notes record that, for a certain angle $\theta$, the square of its sine is $\sin^{2}\theta = 0.3$. By the Pythagorean identity, what must $\cos^{2}\theta - \sin^{2}\theta$ equal?`,
    options: [r`$0.7$`, r`$0.4$`, r`$1$`, r`$-0.4$`],
    correctAnswer: 1,
    explanation: r`From $\sin^{2}\theta + \cos^{2}\theta = 1$, $\cos^{2}\theta = 0.7$, so the difference is $0.7 - 0.3 = 0.4$. $0.7$ stops at $\cos^{2}\theta$, $1$ is the sum of the two squares rather than their difference, and $-0.4$ subtracts in the wrong order.`,
  },
  [r`How is tangent related to sine and cosine, and how are the ratios of the two acute angles of a right triangle related?`]: {
    question: r`A carpenter cuts a flat triangular brace with one square ($90^{\circ}$) corner. The other two corners have angles $A$ and $B$, with $\sin A = 0.6$ and $\cos A = 0.8$. What is the value of $\tan B$?`,
    options: [r`$\frac{3}{4}$`, r`$\frac{12}{25}$`, r`$\frac{4}{3}$`, r`$\frac{1}{4}$`],
    correctAnswer: 2,
    explanation: r`$\tan A = \frac{\sin A}{\cos A} = \frac{0.6}{0.8} = \frac{3}{4}$, and for the other acute angle $\tan B = \frac{1}{\tan A} = \frac{4}{3}$. $\frac{3}{4}$ is $\tan A$ itself, $\frac{12}{25}$ multiplies sine by cosine instead of dividing, and $\frac{1}{4}$ computes $1 - \tan A$ instead of the reciprocal.`,
  },
}
