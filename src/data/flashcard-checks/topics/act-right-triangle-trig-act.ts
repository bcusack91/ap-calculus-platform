import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-right-triangle-trig-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`SOH-CAH-TOA: what side ratios give $\sin\theta$, $\cos\theta$ and $\tan\theta$ in a right triangle, and how are the three sides named?`]: {
    question: r`A kite flies at the end of a straight 41-meter string. The kite is 9 meters higher than the hand holding the string and 40 meters away from it horizontally. Angle $\theta$ is between the string and the horizontal at the hand. What is $\sin\theta$?`,
    options: [r`$\frac{40}{41}$`, r`$\frac{9}{40}$`, r`$\frac{9}{41}$`, r`$\frac{41}{9}$`],
    correctAnswer: 2,
    explanation: r`The string is the hypotenuse. The 40-meter horizontal leg touches $\theta$, so the 9-meter vertical leg is opposite it, and $\sin\theta = \frac{9}{41}$. $\frac{40}{41}$ uses the leg that touches the angle, which is $\cos\theta$. $\frac{9}{40}$ is $\tan\theta$, and $\frac{41}{9}$ turns the sine upside down.`,
  },
  [r`In right triangle ABC, the right angle is at C, AC = 5, BC = 12 and AB = 13. Why is $\cos B$ equal to $\frac{12}{13}$ and not $\frac{5}{13}$?`]: {
    question: r`In right triangle KLM, the right angle is at L, KL = 9, LM = 12 and KM = 15. Which pair of values is equal?`,
    options: [r`$\sin K$ and $\cos M$`, r`$\sin K$ and $\sin M$`, r`$\cos K$ and $\cos M$`, r`$\tan K$ and $\tan M$`],
    correctAnswer: 0,
    explanation: r`Leg LM does not touch K but does touch M, so it is opposite K and adjacent to M: $\sin K = \frac{12}{15}$ and $\cos M = \frac{12}{15}$. The two sines are $\frac{12}{15}$ and $\frac{9}{15}$, the two cosines are $\frac{9}{15}$ and $\frac{12}{15}$, and the two tangents are reciprocals, $\frac{12}{9}$ and $\frac{9}{12}$.`,
  },
  [r`In a right triangle, $\sin\theta = \frac{7}{25}$. How do you find $\tan\theta$, and what if the hypotenuse is really 50?`]: {
    question: r`A roof rises 9 inches for every 40 inches of horizontal run, so the angle $\theta$ between the roof and the horizontal has $\tan\theta = \frac{9}{40}$. What is $\cos\theta$?`,
    options: [r`$\frac{9}{41}$`, r`$\frac{40}{41}$`, r`$\frac{41}{40}$`, r`$\frac{40}{9}$`],
    correctAnswer: 1,
    explanation: r`Label the opposite leg 9 and the adjacent leg 40. The hypotenuse is $\sqrt{81 + 1600} = \sqrt{1681} = 41$, so $\cos\theta = \frac{40}{41}$. $\frac{9}{41}$ is $\sin\theta$, $\frac{41}{40}$ turns the cosine upside down, and $\frac{40}{9}$ is the reciprocal of the tangent.`,
  },
  [r`Finding a side with a trig ratio: when do you multiply and when do you divide? Try a 30-foot wire at 50° to the ground, and a hypotenuse whose leg opposite 28° is 9.`]: {
    question: r`A crane's boom is 25 meters long and points up at a 64° angle above the horizontal. To the nearest tenth of a meter, how far does the tip of the boom reach horizontally from the boom's pivot?`,
    options: [r`22.5`, r`57.0`, r`12.2`, r`11.0`],
    correctAnswer: 3,
    explanation: r`The boom is the hypotenuse and the horizontal reach touches the 64° angle, so it is adjacent: $\cos 64^\circ = \frac{x}{25}$, and the unknown is on top, so multiply: $x = 25\cos 64^\circ \approx 11.0$. 22.5 is $25\sin 64^\circ$, the height of the tip. 57.0 divides by $\cos 64^\circ$ and 12.2 divides by $\tan 64^\circ$; dividing is only right when the unknown is on the bottom.`,
  },
  [r`What two quick checks catch a wrong trig answer on the calculator before you pick a choice?`]: {
    question: r`A right triangle has a 12-inch leg adjacent to a 35° angle. A student reports that the hypotenuse is about 9.8 inches. What does a quick check show?`,
    options: [r`It is reasonable: a hypotenuse can be shorter`, r`It is impossible: the hypotenuse must exceed 12`, r`It shows the calculator is in radian mode`, r`It shows that sine was needed, not cosine`],
    correctAnswer: 1,
    explanation: r`A leg is always shorter than the hypotenuse, so any hypotenuse under 12 inches is impossible. The student multiplied, $12\cos 35^\circ \approx 9.8$, when the hypotenuse is on the bottom of the ratio; dividing gives about 14.6. The mode is fine here (the value matches degrees), and cosine is the right ratio for adjacent and hypotenuse.`,
  },
  [r`An isosceles triangle has two sides of length 8 and base angles of 35°. Where is the hidden right triangle, and how long is the base?`]: {
    question: r`An isosceles triangle has a base of 18 centimeters, and each base angle measures 40°. To the nearest tenth of a centimeter, how long is each of the two equal sides?`,
    options: [r`11.7`, r`23.5`, r`6.9`, r`14.0`],
    correctAnswer: 0,
    explanation: r`The height to the base cuts it in half, making a right triangle with a 9-centimeter leg adjacent to the 40° angle and an equal side as the hypotenuse: $\frac{9}{\cos 40^\circ} \approx 11.7$. 23.5 uses the whole base of 18 instead of half. 6.9 multiplies, $9\cos 40^\circ$, and 14.0 uses sine, which treats the half base as opposite the angle.`,
  },
  [r`A 13-foot ramp rises 4 feet. How do you find the angle it makes with the ground, and what does $\sin^{-1}$ mean?`]: {
    question: r`A survey drone flies in a straight line from its launch point to a rooftop. It covers 20 meters along its path and finishes 17 meters higher than it started. To the nearest degree, at what angle above the horizontal did it fly?`,
    options: [r`32°`, r`40°`, r`58°`, r`50°`],
    correctAnswer: 2,
    explanation: r`The 20-meter path is the hypotenuse and the 17-meter climb is opposite the angle, so the angle is $\sin^{-1}\left(\frac{17}{20}\right) \approx 58^\circ$. 32° is $\cos^{-1}\left(\frac{17}{20}\right)$, the angle the path makes with the vertical. 40° and 50° use $\tan^{-1}$, which treats the path as a leg.`,
  },
  [r`Why does $\sin x^\circ = \cos(90 - x)^\circ$? If $\sin(2x)^\circ = \cos(x + 30)^\circ$ and both angles are acute, what is $x$?`]: {
    question: r`Without evaluating either term on a calculator, what is the exact value of the difference $\sin 35^\circ - \cos 55^\circ$?`,
    options: [r`$-0.25$`, r`$1$`, r`$0.57$`, r`$0$`],
    correctAnswer: 3,
    explanation: r`35° and 55° add to 90°, so $\cos 55^\circ = \sin 35^\circ$ and the difference is exactly 0. $-0.25$ is $\sin 35^\circ - \cos 35^\circ$, which keeps the angle instead of using its complement. 1 mixes this up with $\sin^2 x + \cos^2 x$, and 0.57 is $\sin 35^\circ$ alone, as if $\cos 55^\circ$ were 0.`,
  },
  [r`From 60 feet away on level ground, the angle of elevation to the top of a tower is 40°, measured from eyes 5 feet above the ground. How tall is the tower?`]: {
    question: r`A hot-air balloon floats 300 feet above level ground. From a point on the ground, the angle of elevation to the balloon is 28°. To the nearest foot, how far is that point from the spot directly below the balloon?`,
    options: [r`564`, r`160`, r`639`, r`340`],
    correctAnswer: 0,
    explanation: r`The 300-foot height is opposite the 28° angle and the ground distance is adjacent, so $\tan 28^\circ = \frac{300}{d}$ and $d = \frac{300}{\tan 28^\circ} \approx 564$. 160 multiplies, $300\tan 28^\circ$, when the unknown is on the bottom. 639 is $\frac{300}{\sin 28^\circ}$, the slanted line of sight, and 340 divides by cosine, treating the height as the side that touches the angle.`,
  },
  [r`From the top of a 90-foot lighthouse, the angle of depression to a boat is 15°. Where does the 15° go in the triangle, and how far is the boat from the base?`]: {
    question: r`A helicopter hovers 1,200 feet above flat ground. From the helicopter, the angle of depression to a landing pad is 38°. To the nearest foot, what is the horizontal distance from the point below the helicopter to the pad?`,
    options: [r`938`, r`1,949`, r`1,536`, r`1,523`],
    correctAnswer: 2,
    explanation: r`The angle of depression equals the angle of elevation at the pad, so at the pad the 1,200-foot height is opposite 38° and the distance is adjacent: $d = \frac{1200}{\tan 38^\circ} \approx 1{,}536$. 938 is $1200\tan 38^\circ$, which puts the 38° against the vertical. 1,949 is $\frac{1200}{\sin 38^\circ}$, the line of sight, and 1,523 divides by cosine.`,
  },
  [r`From 100 feet away, the angles of elevation are 35° to a roof and 42° to the top of an antenna on that roof. How tall is the antenna, and what must you never subtract?`]: {
    question: r`A billboard is mounted on a tall post. Standing 50 feet from the post, a student sights the bottom edge of the billboard at an elevation of 30° and its top edge at 40°. To the nearest tenth of a foot, how tall is the billboard itself?`,
    options: [r`8.8`, r`13.1`, r`42.0`, r`7.1`],
    correctAnswer: 1,
    explanation: r`Both right triangles share the 50-foot leg: the top is $50\tan 40^\circ \approx 41.95$ feet up and the bottom is $50\tan 30^\circ \approx 28.87$ feet up, so the billboard is about 13.1 feet tall. 8.8 subtracts the angles first, $50\tan 10^\circ$. 42.0 is the height of the top above the ground, and 7.1 uses sines, which treat the 50 feet as a hypotenuse.`,
  },
  [r`Law of sines: what does it say, and when can you use it? In triangle ABC, angle A is 40°, angle B is 60°, and $a = 10$. Find $b$.`]: {
    question: r`Three buoys mark a triangular sailing course XYZ. The angle at buoy X measures 30°, the angle at buoy Y measures 45°, and leg YZ of the course is 8 kilometers. To the nearest tenth of a kilometer, how long is leg XZ?`,
    options: [r`5.7`, r`12.0`, r`15.5`, r`11.3`],
    correctAnswer: 3,
    explanation: r`Leg YZ faces the 30° angle at X, a matched pair, and leg XZ faces the 45° angle at Y, so $\frac{8}{\sin 30^\circ} = \frac{XZ}{\sin 45^\circ}$ and $XZ = \frac{8\sin 45^\circ}{\sin 30^\circ} \approx 11.3$. 5.7 turns the proportion upside down and gives the larger angle the shorter side. 12.0 uses the angle measures, $8 \cdot \frac{45}{30}$, in place of their sines, and 15.5 uses the third angle, 105°, which gives leg XY.`,
  },
  [r`In triangle ABC, angle A is 50°, angle B is 100°, and $c = 12$. Which angle pairs with the 12, and what is $a$?`]: {
    question: r`Surveyors stake out a triangular lot KLM. The corner angle at K is 35°, the corner angle at L is 85°, and the fence along KL is 20 meters long. To the nearest tenth of a meter, how long is the fence along LM?`,
    options: [r`11.5`, r`23.0`, r`13.2`, r`30.2`],
    correctAnswer: 2,
    explanation: r`Side KL faces angle M, which is $180^\circ - 35^\circ - 85^\circ = 60^\circ$, and side LM faces angle K. So $\frac{LM}{\sin 35^\circ} = \frac{20}{\sin 60^\circ}$ and $LM \approx 13.2$. 11.5 pairs the 20 with angle L. 23.0 is side KM, across from the 85° angle, and 30.2 turns the proportion upside down.`,
  },
  [r`Law of cosines: when do you use it? Two sides of a triangle are 7 and 10 with a 50° angle between them. What is the third side, and which three slips should you avoid?`]: {
    question: r`A robotic arm has two straight segments, 6 inches and 9 inches long, joined at an elbow bent to an angle of 100°. To the nearest tenth of an inch, how far is the tip of the arm from its shoulder joint?`,
    options: [r`11.7`, r`10.8`, r`9.9`, r`135.8`],
    correctAnswer: 0,
    explanation: r`$c^2 = 36 + 81 - 108\cos 100^\circ \approx 117 + 18.75 = 135.75$, so $c \approx 11.7$. The cosine of 100° is negative, so the last term adds. 10.8 leaves the term out, which is the Pythagorean theorem. 9.9 drops the negative sign of the cosine, and 135.8 stops at $c^2$.`,
  },
  [r`A triangle has sides 5, 6 and 7. How do you use the law of cosines to find the angle across from the 7?`]: {
    question: r`A triangular road sign has edges of 7, 8 and 13 inches. What is the measure of the corner angle across from the 13-inch edge?`,
    options: [r`60°`, r`28°`, r`32°`, r`120°`],
    correctAnswer: 3,
    explanation: r`The side across from the wanted angle goes alone on the left: $169 = 49 + 64 - 112\cos C$. Then $112\cos C = -56$, $\cos C = -0.5$, and $C = 120^\circ$. 60° drops the negative sign. 28° and 32° are the angles across from the sides of length 7 and 8.`,
  },
  [r`What is the area of a triangle with sides 6 and 9 and a 40° angle between them, and when does $\frac{1}{2}ab\sin C$ need extra care?`]: {
    question: r`A triangular patio has two edges of 12 feet and 20 feet that meet at a 110° angle. To the nearest tenth of a square foot, what is the area of the patio?`,
    options: [r`225.5`, r`112.8`, r`41.0`, r`120.0`],
    correctAnswer: 1,
    explanation: r`The 110° angle sits between the two edges, so the area is $\frac{1}{2}(12)(20)\sin 110^\circ = 120\sin 110^\circ \approx 112.8$. 225.5 forgets the $\frac{1}{2}$. 41.0 uses the cosine of 110° (dropping its negative sign), and 120.0 leaves out the sine, which is right only for a 90° angle.`,
  },
}
