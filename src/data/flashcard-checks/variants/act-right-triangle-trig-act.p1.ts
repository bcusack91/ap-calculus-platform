import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-right-triangle-trig-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`SOH-CAH-TOA: what side ratios give $\sin\theta$, $\cos\theta$ and $\tan\theta$ in a right triangle, and how are the three sides named?`]: {
    kind: 'calc',
    more: [
      {
        question: r`On a coordinate plane, a segment 17 units long runs from the origin to the point (8, 15). Angle $\theta$ is between the segment and the positive x-axis. What is $\cos\theta$?`,
        options: [r`$\frac{8}{17}$`, r`$\frac{15}{17}$`, r`$\frac{8}{15}$`, r`$\frac{15}{8}$`],
        correctAnswer: 0,
        explanation: r`Drop a vertical line from (8, 15) to the x-axis. The horizontal leg, 8, touches $\theta$ and the segment, 17, is the hypotenuse, so $\cos\theta = \frac{8}{17}$. $\frac{15}{17}$ is $\sin\theta$, $\frac{8}{15}$ is the tangent of the other acute angle, and $\frac{15}{8}$ is $\tan\theta$.`,
      },
      {
        question: r`A skateboard ramp has a sloped surface 25 inches long that rises 7 inches over a horizontal run of 24 inches. What is the tangent of the angle between the sloped surface and the ground?`,
        options: [r`$\frac{24}{7}$`, r`$\frac{7}{25}$`, r`$\frac{24}{25}$`, r`$\frac{7}{24}$`],
        correctAnswer: 3,
        explanation: r`Tangent is opposite over adjacent. At the ground angle, the 7-inch rise is opposite and the 24-inch run is adjacent, so the tangent is $\frac{7}{24}$. $\frac{24}{7}$ is the tangent of the angle at the top of the ramp. $\frac{7}{25}$ is the sine and $\frac{24}{25}$ is the cosine; tangent never uses the hypotenuse.`,
      },
      {
        question: r`A straight stretch of mountain railway is 61 meters long. Along it, the track climbs 11 meters while covering 60 meters horizontally. What is the sine of the angle the track makes with the horizontal?`,
        options: [r`$\frac{11}{61}$`, r`$\frac{60}{61}$`, r`$\frac{11}{60}$`, r`$\frac{61}{11}$`],
        correctAnswer: 0,
        explanation: r`The 61-meter track is the hypotenuse and the 11-meter climb is opposite the angle, so the sine is $\frac{11}{61}$. $\frac{60}{61}$ uses the horizontal leg, which touches the angle, so it is the cosine. $\frac{11}{60}$ is the tangent, and $\frac{61}{11}$ turns the sine upside down.`,
      },
      {
        question: r`A climbing net is stretched from the top of a 2.4-meter post to a peg in the ground 1.0 meter from the post, and the net's edge is 2.6 meters long. To the nearest hundredth, what is the cosine of the angle the edge makes with the ground?`,
        options: [r`0.92`, r`2.40`, r`0.38`, r`0.42`],
        correctAnswer: 2,
        explanation: r`At the ground angle, the 1.0-meter distance touches the angle and the 2.6-meter edge is the hypotenuse, so the cosine is $\frac{1.0}{2.6} \approx 0.38$. 0.92 is $\frac{2.4}{2.6}$, the sine. 2.40 is $\frac{2.4}{1.0}$, the tangent, and 0.42 is $\frac{1.0}{2.4}$, which uses the post as if it were the hypotenuse.`,
      },
      {
        question: r`A rectangular park is 56 meters long and 33 meters wide, and a straight diagonal path 65 meters long crosses it. The path makes angle $\theta$ with one of the 33-meter sides. What is $\tan\theta$?`,
        options: [r`$\frac{33}{56}$`, r`$\frac{56}{33}$`, r`$\frac{56}{65}$`, r`$\frac{33}{65}$`],
        correctAnswer: 1,
        explanation: r`At $\theta$, the 33-meter side touches the angle (adjacent) and the 56-meter side is across from it (opposite), so $\tan\theta = \frac{56}{33}$. $\frac{33}{56}$ labels the sides from the other corner angle. $\frac{56}{65}$ is $\sin\theta$ and $\frac{33}{65}$ is $\cos\theta$.`,
      },
      {
        question: r`A student labels a right triangle with vertices U, V and W, the right angle at W, legs UW = 16 and VW = 63, and hypotenuse UV = 65. The fraction $\frac{63}{65}$ shows up in the student's work. Which trig value is it?`,
        options: [r`$\cos U$`, r`$\tan U$`, r`$\sin V$`, r`$\sin U$`],
        correctAnswer: 3,
        explanation: r`VW = 63 does not touch angle U, so it is opposite U, and UV = 65 is the hypotenuse: $\sin U = \frac{63}{65}$. $\cos U = \frac{16}{65}$ uses the leg that touches U. $\tan U = \frac{63}{16}$, and $\sin V = \frac{16}{65}$ because the leg opposite V is UW.`,
      },
    ],
  },
  [r`In right triangle ABC, the right angle is at C, AC = 5, BC = 12 and AB = 13. Why is $\cos B$ equal to $\frac{12}{13}$ and not $\frac{5}{13}$?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In right triangle DEF, the right angle is at E, DE = 8, EF = 15 and DF = 17. Ana writes $\tan D = \frac{15}{8}$, and Ben writes $\tan F = \frac{15}{8}$. Who is correct?`,
        options: [r`Ben only`, r`Both of them`, r`Ana only`, r`Neither of them`],
        correctAnswer: 2,
        explanation: r`From D, the leg that does not touch D is EF = 15 and the leg that touches D is DE = 8, so $\tan D = \frac{15}{8}$ and Ana is right. From F the roles swap: DE = 8 is opposite and EF = 15 is adjacent, so $\tan F = \frac{8}{15}$. Ben used the same labels from the wrong angle.`,
      },
      {
        question: r`In a right triangle with acute angles A and B, leg x has one end at the vertex of angle A and the other end at the right angle. Which statement about leg x is true?`,
        options: [r`It is adjacent to angle B`, r`It is opposite angle A`, r`It is the hypotenuse`, r`It is opposite angle B`],
        correctAnswer: 3,
        explanation: r`Leg x touches angle A, so it is adjacent to A, and it does not touch B, so it is opposite B. It cannot be adjacent to B or opposite A, because one leg plays opposite roles for the two acute angles. The hypotenuse runs between A and B, across from the right angle.`,
      },
    ],
  },
  [r`In a right triangle, $\sin\theta = \frac{7}{25}$. How do you find $\tan\theta$, and what if the hypotenuse is really 50?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A conveyor belt rises at an angle $\theta$ with $\sin\theta = 0.6$. For every 10 feet a box travels along the belt, how many feet does it move horizontally?`,
        options: [r`8`, r`6`, r`12.5`, r`7.5`],
        correctAnswer: 0,
        explanation: r`$0.6 = \frac{3}{5}$, so the triangle has the shape 3-4-5 with the belt as the hypotenuse and $\cos\theta = \frac{4}{5}$. The horizontal distance is $10 \cdot \frac{4}{5} = 8$ feet. 6 is the vertical rise, 12.5 divides 10 by 0.8, and 7.5 multiplies 10 by the tangent, $\frac{3}{4}$.`,
      },
      {
        question: r`The diagonal brace of a rectangular gate is 51 inches long, and the angle $\theta$ between the brace and the bottom rail has $\tan\theta = \frac{8}{15}$. How tall is the gate, in inches?`,
        options: [r`45`, r`8`, r`27.2`, r`24`],
        correctAnswer: 3,
        explanation: r`The tangent gives legs in the shape 8 and 15, so the hypotenuse is 17. The real brace is 51 = 3(17), so every side triples: the height is 3(8) = 24 and the rail is 45. 45 is the width of the gate, 8 is the unscaled ratio number, and 27.2 is $51 \cdot \frac{8}{15}$, which treats the brace as a leg.`,
      },
      {
        question: r`A bicycle path climbs a hill at a steady angle $\theta$ above the horizontal, and $\cos\theta = 0.96$. What is $\sin\theta$ for this climb?`,
        options: [r`0.28`, r`0.04`, r`0.29`, r`0.92`],
        correctAnswer: 0,
        explanation: r`$0.96 = \frac{24}{25}$, so the adjacent leg is 24, the hypotenuse is 25, and the opposite leg is $\sqrt{625 - 576} = 7$. Then $\sin\theta = \frac{7}{25} = 0.28$. 0.04 is $1 - 0.96$, which is not a trig relationship. 0.29 is $\frac{7}{24}$, the tangent, and 0.92 is $0.96^2$.`,
      },
      {
        question: r`A guy wire for a cell tower is anchored 15 meters from the base of the tower, and the wire meets the level ground at an angle $\theta$ with $\cos\theta = \frac{5}{13}$. How high up the tower is the wire attached, in meters?`,
        options: [r`39`, r`12`, r`36`, r`6.25`],
        correctAnswer: 2,
        explanation: r`The cosine gives the shape 5-12-13, with 5 as the ground leg. The real ground leg is 15 = 3(5), so the height is 3(12) = 36 meters and the wire is 39. 39 is the wire, 12 is the unscaled shape number, and 6.25 is $15 \cdot \frac{5}{12}$, which multiplies by the ratio turned upside down.`,
      },
      {
        question: r`For an acute angle $\theta$, $\tan\theta = 2.4$. Writing 2.4 as a fraction first, what is $\sin\theta$?`,
        options: [r`$\frac{5}{13}$`, r`$\frac{12}{13}$`, r`$\frac{5}{12}$`, r`$\frac{13}{12}$`],
        correctAnswer: 1,
        explanation: r`$2.4 = \frac{12}{5}$, so the opposite leg is 12 and the adjacent leg is 5. The hypotenuse is $\sqrt{144 + 25} = 13$, so $\sin\theta = \frac{12}{13}$. $\frac{5}{13}$ is $\cos\theta$, $\frac{5}{12}$ is the reciprocal of the tangent, and $\frac{13}{12}$ turns the sine upside down.`,
      },
      {
        question: r`A wooden wedge has a right-triangle cross-section ABC with the right angle at C. The slope angle B has $\sin B = 0.6$, and the wedge's vertical edge AC is 21 millimeters. How long is the base BC, in millimeters?`,
        options: [r`35`, r`12.6`, r`15.75`, r`28`],
        correctAnswer: 3,
        explanation: r`AC is opposite B, so $0.6 = \frac{21}{AB}$ and the hypotenuse AB is 35. The shape is 3-4-5 scaled by 7, so BC is 4(7) = 28. 35 is the slanted face, 12.6 is $21 \cdot 0.6$, which treats AC as the hypotenuse, and 15.75 is $21 \cdot \frac{3}{4}$, which uses the tangent the wrong way.`,
      },
    ],
  },
  [r`Finding a side with a trig ratio: when do you multiply and when do you divide? Try a 30-foot wire at 50° to the ground, and a hypotenuse whose leg opposite 28° is 9.`]: {
    kind: 'calc',
    more: [
      {
        question: r`A loading ramp makes a 20° angle with the ground and covers a horizontal distance of 6 feet. To the nearest tenth of a foot, how long is the sloped surface of the ramp?`,
        options: [r`6.4`, r`5.6`, r`17.5`, r`2.2`],
        correctAnswer: 0,
        explanation: r`The horizontal 6 feet touches the 20° angle and the ramp is the hypotenuse, so $\cos 20^\circ = \frac{6}{s}$. The unknown is on the bottom, so divide: $s = \frac{6}{\cos 20^\circ} \approx 6.4$. 5.6 multiplies instead and makes the ramp shorter than its own base. 17.5 divides by sine, and 2.2 is $6\tan 20^\circ$, the height of the ramp.`,
      },
      {
        question: r`A wedge-shaped door stop has a 25° slope. Its vertical back edge, opposite the 25° angle, is 7 centimeters tall. To the nearest tenth of a centimeter, how long is its flat bottom?`,
        options: [r`3.3`, r`16.6`, r`6.3`, r`15.0`],
        correctAnswer: 3,
        explanation: r`The back edge is opposite 25° and the bottom touches it, so $\tan 25^\circ = \frac{7}{x}$. The unknown is on the bottom: $x = \frac{7}{\tan 25^\circ} \approx 15.0$. 3.3 multiplies, $7\tan 25^\circ$. 16.6 is $\frac{7}{\sin 25^\circ}$, the sloped face, and 6.3 is $7\cos 25^\circ$, which treats the back edge as a hypotenuse.`,
      },
      {
        question: r`A shed roof rises 9 feet from its low edge to its high edge at a 27° pitch. Which expression gives the horizontal distance, in feet, that the roof spans?`,
        options: [r`9 ÷ tan 27°`, r`9 tan 27°`, r`9 ÷ sin 27°`, r`9 cos 27°`],
        correctAnswer: 0,
        explanation: r`The 9-foot rise is opposite the 27° angle and the horizontal span touches it, so $\tan 27^\circ = \frac{9}{x}$ and $x = 9 \div \tan 27^\circ$. 9 tan 27° multiplies when the unknown is on the bottom. 9 ÷ sin 27° is the sloped length of the roof, and 9 cos 27° treats the rise as the hypotenuse.`,
      },
      {
        question: r`A support beam 4 meters long leans against a wall and meets the floor at a 55° angle. To the nearest centimeter, how high above the floor is the top of the beam?`,
        options: [r`229 cm`, r`488 cm`, r`328 cm`, r`571 cm`],
        correctAnswer: 2,
        explanation: r`The beam is the hypotenuse and the height is opposite 55°, so the height is $4\sin 55^\circ \approx 3.277$ meters, or 328 centimeters. 229 cm is $4\cos 55^\circ$, the distance from the wall. 488 cm divides by sine and 571 cm uses tangent; both give a height longer than the beam.`,
      },
      {
        question: r`A stair stringer must rise 8.5 feet at a 36° angle with the floor. To the nearest tenth of a foot, how long must the sloped stringer be?`,
        options: [r`14.5`, r`5.0`, r`10.5`, r`11.7`],
        correctAnswer: 0,
        explanation: r`The 8.5-foot rise is opposite 36° and the stringer is the hypotenuse, so $\sin 36^\circ = \frac{8.5}{L}$. The unknown is on the bottom, so divide: $L \approx 14.5$. 5.0 multiplies and gives a stringer shorter than its rise. 10.5 divides by cosine, and 11.7 is $\frac{8.5}{\tan 36^\circ}$, the horizontal run.`,
      },
      {
        question: r`Just after takeoff, a plane climbs along a straight path at 12° above the horizontal. To the nearest 10 feet, how much altitude has it gained after traveling 5,000 feet along that path?`,
        options: [r`4,890`, r`1,040`, r`24,050`, r`1,060`],
        correctAnswer: 1,
        explanation: r`The 5,000-foot path is the hypotenuse and the altitude gained is opposite 12°, so it is $5000\sin 12^\circ \approx 1{,}040$ feet. 4,890 is $5000\cos 12^\circ$, the ground distance covered. 24,050 divides by sine, and 1,060 is $5000\tan 12^\circ$, which treats the flight path as a leg.`,
      },
    ],
  },
  [r`What two quick checks catch a wrong trig answer on the calculator before you pick a choice?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student types sin 30 into a calculator and sees $-0.988$. What should the student do before working out a side such as 50 sin 40°?`,
        options: [r`Use cosine, since sine came out negative`, r`Take the absolute value of each sine`, r`Switch the calculator to degree mode`, r`Add 180° to each angle first`],
        correctAnswer: 2,
        explanation: r`sin 30° is exactly 0.5, so $-0.988$ means the calculator read 30 as radians. In radian mode 50 sin 40 gives about 37.3, not the correct 32.1, and the wrong value looks believable, so the mode must be fixed first. Switching functions, dropping the sign or shifting the angles does not fix a mode error.`,
      },
      {
        question: r`A right triangle has a 15-inch leg opposite a 50° angle. Without solving, which of these calculator results is the only one that could be the hypotenuse?`,
        options: [r`11.5`, r`9.6`, r`19.6`, r`12.6`],
        correctAnswer: 2,
        explanation: r`The hypotenuse must be longer than either leg, so only 19.6 is possible, and indeed $\frac{15}{\sin 50^\circ} \approx 19.6$. 11.5 is $15\sin 50^\circ$, which multiplies when the hypotenuse is on the bottom. 9.6 is $15\cos 50^\circ$ and 12.6 is $\frac{15}{\tan 50^\circ}$; both are shorter than the 15-inch leg.`,
      },
    ],
  },
  [r`An isosceles triangle has two sides of length 8 and base angles of 35°. Where is the hidden right triangle, and how long is the base?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A rectangular TV screen is 48 inches wide, and its diagonal makes a 30° angle with the bottom edge. To the nearest tenth of an inch, how long is the diagonal?`,
        options: [r`41.6`, r`96.0`, r`27.7`, r`55.4`],
        correctAnswer: 3,
        explanation: r`The diagonal is the hypotenuse of a right triangle whose legs are the width and the height. The 48-inch width touches the 30° angle, so the diagonal is $\frac{48}{\cos 30^\circ} \approx 55.4$. 41.6 multiplies by the cosine, 96.0 divides by the sine, and 27.7 is $48\tan 30^\circ$, the height of the screen.`,
      },
      {
        question: r`Each slanted leg of a swing set's A-frame is 20 feet long and meets the level ground at 52°. The two legs meet at the top bar. To the nearest tenth of a foot, how high above the ground is the top bar?`,
        options: [r`15.8`, r`12.3`, r`24.6`, r`25.6`],
        correctAnswer: 0,
        explanation: r`The A-frame is an isosceles triangle, and a vertical line from the top bar splits it into two right triangles, each with a 20-foot hypotenuse. The height is opposite the 52° angle, so it is $20\sin 52^\circ \approx 15.8$. 12.3 is $20\cos 52^\circ$, half the spread of the feet, and 24.6 is the whole spread. 25.6 is $20\tan 52^\circ$, which treats the equal side as a leg.`,
      },
      {
        question: r`A diagonal path 50 meters long crosses a rectangular garden and makes a 28° angle with the garden's longer side. To the nearest tenth of a meter, how wide is the garden (its shorter side)?`,
        options: [r`44.1`, r`23.5`, r`26.6`, r`106.5`],
        correctAnswer: 1,
        explanation: r`The diagonal is the hypotenuse. The longer side touches the 28° angle, so the shorter side is opposite it: $50\sin 28^\circ \approx 23.5$. 44.1 is $50\cos 28^\circ$, the longer side. 26.6 uses tangent, treating the diagonal as a leg, and 106.5 divides by the sine.`,
      },
      {
        question: r`An isosceles triangle has a base of 30 inches, and the height drawn to that base is 8 inches. To the nearest degree, what is the measure of each base angle?`,
        options: [r`15°`, r`62°`, r`28°`, r`32°`],
        correctAnswer: 2,
        explanation: r`The height cuts the base in half, so each right triangle has a 15-inch leg touching the base angle and the 8-inch height opposite it: $\tan^{-1}\left(\frac{8}{15}\right) \approx 28^\circ$. 15° uses the whole base of 30. 62° is the other acute angle of the right triangle, and 32° uses $\sin^{-1}$, which treats the 15 as a hypotenuse.`,
      },
      {
        question: r`A rectangle has a diagonal 10 feet long that makes a 37° angle with the longer side. To the nearest tenth of a square foot, what is the area of the rectangle?`,
        options: [r`24.0`, r`60.2`, r`79.9`, r`48.1`],
        correctAnswer: 3,
        explanation: r`The sides are the legs of a right triangle with hypotenuse 10: the longer side is $10\cos 37^\circ \approx 7.99$ and the shorter is $10\sin 37^\circ \approx 6.02$. Their product is about 48.1. 24.0 is the area of only the triangle half. 60.2 and 79.9 multiply the diagonal by one side, which is not a length times a width.`,
      },
      {
        question: r`The front of a camping tent is an isosceles triangle with two 7-foot sloping sides, and each side meets the floor at 62°. To the nearest tenth of a foot, how wide is the tent floor?`,
        options: [r`3.3`, r`6.6`, r`12.4`, r`14.9`],
        correctAnswer: 1,
        explanation: r`The center pole splits the front into two right triangles. In each, the 7-foot side is the hypotenuse and half the floor touches the 62° angle, so half is $7\cos 62^\circ \approx 3.29$ and the floor is about 6.6. 3.3 stops at half. 12.4 uses $14\sin 62^\circ$, and 14.9 divides 7 by cos 62°.`,
      },
    ],
  },
  [r`A 13-foot ramp rises 4 feet. How do you find the angle it makes with the ground, and what does $\sin^{-1}$ mean?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A road climbs 12 meters over a horizontal distance of 35 meters. To the nearest degree, what angle does the road make with the horizontal?`,
        options: [r`19°`, r`20°`, r`70°`, r`71°`],
        correctAnswer: 0,
        explanation: r`The 12-meter climb is opposite the angle and the 35-meter horizontal distance is adjacent, so the angle is $\tan^{-1}\left(\frac{12}{35}\right) \approx 19^\circ$. 20° uses $\sin^{-1}$ and 70° uses $\cos^{-1}$, which treat the 35 as a hypotenuse. 71° is $\tan^{-1}\left(\frac{35}{12}\right)$, the other acute angle.`,
      },
      {
        question: r`A straight cable car line 25 meters long runs from a lower station to an upper station that is 16 meters away horizontally. To the nearest degree, what angle does the cable make with the horizontal?`,
        options: [r`40°`, r`33°`, r`57°`, r`50°`],
        correctAnswer: 3,
        explanation: r`The 16-meter horizontal distance touches the angle and the 25-meter cable is the hypotenuse, so the angle is $\cos^{-1}\left(\frac{16}{25}\right) \approx 50^\circ$. 40° is $\sin^{-1}\left(\frac{16}{25}\right)$, the angle with the vertical. 33° and 57° use $\tan^{-1}$, which treats the cable as a leg.`,
      },
      {
        question: r`A 15-inch brace AB is fixed to a vertical wall at A and to a horizontal shelf at B. The shelf meets the wall at C, and BC = 4 inches. Which expression gives the angle between the brace and the shelf?`,
        options: [r`$\sin^{-1}\left(\frac{4}{15}\right)$`, r`$\cos^{-1}\left(\frac{4}{15}\right)$`, r`$\tan^{-1}\left(\frac{4}{15}\right)$`, r`$\tan^{-1}\left(\frac{15}{4}\right)$`],
        correctAnswer: 1,
        explanation: r`Triangle ABC has its right angle at C. The 4-inch piece BC touches angle B, so it is adjacent, and with the 15-inch hypotenuse that calls for cosine: $B = \cos^{-1}\left(\frac{4}{15}\right)$. $\sin^{-1}\left(\frac{4}{15}\right)$ is the angle at the wall, the one BC is opposite. Both tangent choices treat the hypotenuse as a leg.`,
      },
      {
        question: r`A hiking trail runs straight from a trailhead to a lookout 2.4 kilometers east and 1.0 kilometer north of it. To the nearest tenth of a degree, at what angle north of east does the trail run?`,
        options: [r`67.4°`, r`24.6°`, r`65.4°`, r`22.6°`],
        correctAnswer: 3,
        explanation: r`The east leg, 2.4, touches the angle and the north leg, 1.0, is opposite it, so the angle is $\tan^{-1}\left(\frac{1.0}{2.4}\right) \approx 22.6^\circ$. 67.4° is the angle measured from north. 24.6° and 65.4° use $\sin^{-1}$ and $\cos^{-1}$ of $\frac{1.0}{2.4}$, which treat a leg as the hypotenuse.`,
      },
      {
        question: r`A rectangular doorway is 36 inches wide and 80 inches tall. To the nearest degree, what angle does a diagonal of the doorway make with the bottom edge?`,
        options: [r`66°`, r`24°`, r`27°`, r`63°`],
        correctAnswer: 0,
        explanation: r`At the bottom corner, the 80-inch height is opposite and the 36-inch width is adjacent, so the angle is $\tan^{-1}\left(\frac{80}{36}\right) \approx 66^\circ$. 24° is $\tan^{-1}\left(\frac{36}{80}\right)$, the angle with the side edge. 27° and 63° use $\sin^{-1}$ and $\cos^{-1}$ of $\frac{36}{80}$, which treat the height as a hypotenuse.`,
      },
      {
        question: r`An escalator is 30 meters long and lifts riders 15 meters vertically. What angle does the escalator make with the floor?`,
        options: [r`60°`, r`27°`, r`30°`, r`63°`],
        correctAnswer: 2,
        explanation: r`The 15-meter lift is opposite the angle and the 30-meter escalator is the hypotenuse, so the angle is $\sin^{-1}(0.5) = 30^\circ$. 60° is $\cos^{-1}(0.5)$, the angle with the vertical. 27° and 63° use $\tan^{-1}$ of 0.5 and 2, which treat the escalator as a leg.`,
      },
    ],
  },
  [r`Why does $\sin x^\circ = \cos(90 - x)^\circ$? If $\sin(2x)^\circ = \cos(x + 30)^\circ$ and both angles are acute, what is $x$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A student knows that $\sin(3x)^\circ$ and $\cos(x + 10)^\circ$ are equal, where $3x$ and $x + 10$ are each between 0 and 90. What is the larger of the two measures $3x$ and $x + 10$, in degrees?`,
        options: [r`30°`, r`60°`, r`20°`, r`15°`],
        correctAnswer: 1,
        explanation: r`A sine equals a cosine when the angles add to 90°: $3x + x + 10 = 90$, so $x = 20$. The angles are 60° and 30°, so the larger is 60°. 30° is the smaller angle and 20 is $x$ itself. 15° comes from setting the angles equal, $3x = x + 10$.`,
      },
      {
        question: r`Acute angles $a$ and $b$ satisfy $\cos a^\circ = \sin b^\circ$, and $a$ is 40 degrees more than $b$. What is the value of $a$?`,
        options: [r`25`, r`45`, r`65`, r`110`],
        correctAnswer: 2,
        explanation: r`$\cos a^\circ = \sin b^\circ$ means $a + b = 90$. With $a = b + 40$: $2b + 40 = 90$, so $b = 25$ and $a = 65$. 25 is $b$. 45 assumes the angles are equal, and 110 makes them add to 180.`,
      },
      {
        question: r`Without a calculator, what is the value of the quotient $\frac{\sin 72^\circ}{\cos 18^\circ}$?`,
        options: [r`$4$`, r`$3.08$`, r`$0$`, r`$1$`],
        correctAnswer: 3,
        explanation: r`72° and 18° are complementary, so $\sin 72^\circ = \cos 18^\circ$ and the quotient is 1. 4 divides the angle measures. 3.08 is $\tan 72^\circ$, which reads the quotient as sine over cosine of the same angle, and 0 treats the quotient as a difference.`,
      },
      {
        question: r`For an acute angle $\theta$, $\sin\theta = \cos\theta$. What is the measure of $\theta$?`,
        options: [r`30°`, r`60°`, r`45°`, r`90°`],
        correctAnswer: 2,
        explanation: r`A sine equals a cosine when the two angles add to 90°, and here both angles are $\theta$: $\theta + \theta = 90$, so $\theta = 45^\circ$. 30° and 60° are a complementary pair, so $\sin 30^\circ = \cos 60^\circ$, not $\cos 30^\circ$. At 90° the sine is 1 and the cosine is 0.`,
      },
      {
        question: r`A ladder leaning on a wall makes angle $\theta$ with the level ground and angle $\varphi$ with the vertical wall. If $\sin\theta = 0.96$, what is $\cos\varphi$?`,
        options: [r`0.28`, r`0.96`, r`0.04`, r`3.43`],
        correctAnswer: 1,
        explanation: r`$\theta$ and $\varphi$ are the two acute angles of the right triangle, so they add to 90°, and the cosine of one is the sine of the other: $\cos\varphi = 0.96$. 0.28 is $\cos\theta$. 0.04 is $1 - 0.96$, which is not a trig relationship, and 3.43 is $\tan\theta$.`,
      },
      {
        question: r`In a right triangle, acute angle A is 4 times as large as acute angle B. Which expression is equal to $\sin A$?`,
        options: [r`$\sin B$`, r`$4\sin B$`, r`$\cos 4B$`, r`$\cos B$`],
        correctAnswer: 3,
        explanation: r`The acute angles add to 90°, so A and B are complements (72° and 18°) and $\sin A = \cos B$. $\sin B$ keeps the function and the angle. $4\sin B$ wrongly multiplies the sine by 4, and $\cos 4B$ is $\cos A$, the cosine of the same angle.`,
      },
    ],
  },
  [r`From 60 feet away on level ground, the angle of elevation to the top of a tower is 40°, measured from eyes 5 feet above the ground. How tall is the tower?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A laser rangefinder held 1.5 meters above the ground is aimed at the roof edge of a building 40 meters away, and it reads an angle of elevation of 35°. To the nearest tenth of a meter, how tall is the building?`,
        options: [r`28.0`, r`26.5`, r`29.5`, r`58.6`],
        correctAnswer: 2,
        explanation: r`The triangle starts at the rangefinder: the roof is $40\tan 35^\circ \approx 28.0$ meters above it, and adding the 1.5-meter holding height gives 29.5. 28.0 stops at the rangefinder's level and 26.5 subtracts the 1.5 meters. 58.6 divides by the tangent before adding, which treats the 40 meters as the side opposite the angle.`,
      },
      {
        question: r`A sailor whose eyes are 20 feet above the water sights the top of a 170-foot sea cliff at an angle of elevation of 25°. To the nearest foot, how far is the boat from the base of the cliff?`,
        options: [r`322`, r`365`, r`70`, r`407`],
        correctAnswer: 0,
        explanation: r`From eye level, the cliff rises $170 - 20 = 150$ feet, which is opposite the 25° angle, so the distance is $\frac{150}{\tan 25^\circ} \approx 322$ feet. 365 uses the full 170 feet and ignores the eye height, and 407 adds the 20 feet instead. 70 multiplies, $150\tan 25^\circ$, when the unknown is on the bottom.`,
      },
      {
        question: r`A camera on a tripod sits 4 feet above level ground, $d$ feet from a wall. The angle of elevation from the camera to the top of the wall is $\theta$. Which expression gives the height of the wall, in feet?`,
        options: [r`$d\tan\theta - 4$`, r`$4 + d\sin\theta$`, r`$4 + \frac{d}{\tan\theta}$`, r`$4 + d\tan\theta$`],
        correctAnswer: 3,
        explanation: r`The angle is measured from the camera's horizontal line, so the wall above the camera is opposite $\theta$ and the ground distance $d$ is adjacent: that part is $d\tan\theta$, and the camera's 4 feet are added below it. Subtracting 4 goes the wrong way. $d\sin\theta$ treats the ground distance as a hypotenuse, and $\frac{d}{\tan\theta}$ divides when the unknown is on top.`,
      },
      {
        question: r`From a point 0.5 kilometer from the base of a radio mast, the angle of elevation to the top of the mast is 12°. To the nearest meter, how tall is the mast?`,
        options: [r`104 m`, r`106 m`, r`489 m`, r`2,352 m`],
        correctAnswer: 1,
        explanation: r`Convert first: 0.5 kilometer is 500 meters. The mast is opposite 12° and the 500 meters is adjacent, so the height is $500\tan 12^\circ \approx 106$ meters. 104 m uses sine and 489 m uses cosine, both treating the ground distance as a hypotenuse. 2,352 m divides by the tangent when the unknown is on top.`,
      },
      {
        question: r`When the sun is 55° above the horizon, a flagpole on level ground casts a shadow 14 feet long. To the nearest tenth of a foot, how tall is the flagpole?`,
        options: [r`9.8`, r`11.5`, r`24.4`, r`20.0`],
        correctAnswer: 3,
        explanation: r`The sun's angle of elevation sits at the tip of the shadow. The pole is opposite 55° and the 14-foot shadow is adjacent, so the height is $14\tan 55^\circ \approx 20.0$ feet. 9.8 divides by the tangent. 11.5 uses sine and 24.4 divides by cosine, which treat the shadow as part of a hypotenuse.`,
      },
      {
        question: r`From a point on level ground 90 feet from a building, the line of sight to the top of the building makes a 58° angle with the vertical. To the nearest tenth of a foot, how tall is the building?`,
        options: [r`144.0`, r`56.2`, r`47.7`, r`76.3`],
        correctAnswer: 1,
        explanation: r`An angle of elevation is measured from the horizontal, so it is $90^\circ - 58^\circ = 32^\circ$. The height is opposite 32° and the 90 feet is adjacent: $90\tan 32^\circ \approx 56.2$ feet. 144.0 uses 58° as if it were the elevation. 47.7 and 76.3 use sine and cosine of 32°, treating the 90 feet as a hypotenuse.`,
      },
    ],
  },
  [r`From the top of a 90-foot lighthouse, the angle of depression to a boat is 15°. Where does the 15° go in the triangle, and how far is the boat from the base?`]: {
    kind: 'calc',
    more: [
      {
        question: r`From a window at the top of an office building, the angle of depression to a car parked 150 feet from the base of the building is 22°. To the nearest tenth of a foot, how high is the window?`,
        options: [r`60.6`, r`371.3`, r`56.2`, r`139.1`],
        correctAnswer: 0,
        explanation: r`Move the 22° down to the car, where it becomes an angle of elevation. From the car, the height is opposite and the 150 feet is adjacent, so the height is $150\tan 22^\circ \approx 60.6$ feet. 371.3 divides by the tangent. 56.2 and 139.1 use sine and cosine, which treat the ground distance as a hypotenuse.`,
      },
      {
        question: r`A drone hovers 80 meters above a flat field. A hiker on the field is 150 meters horizontally from the point directly below the drone. To the nearest degree, what is the angle of depression from the drone to the hiker?`,
        options: [r`62°`, r`32°`, r`28°`, r`58°`],
        correctAnswer: 2,
        explanation: r`The angle of depression equals the angle of elevation from the hiker, where the 80-meter height is opposite and the 150 meters is adjacent: $\tan^{-1}\left(\frac{80}{150}\right) \approx 28^\circ$. 62° is the angle measured from the vertical. 32° and 58° use $\sin^{-1}$ and $\cos^{-1}$, which treat the 150 meters as a hypotenuse.`,
      },
      {
        question: r`A ranger at the top of a 45-meter fire tower sees smoke at an angle of depression of 9°. To the nearest meter, how long is the ranger's line of sight to the smoke?`,
        options: [r`284`, r`7`, r`46`, r`288`],
        correctAnswer: 3,
        explanation: r`At the smoke, the 9° angle has the 45-meter tower opposite it, and the line of sight is the hypotenuse: $\frac{45}{\sin 9^\circ} \approx 288$ meters. 284 is $\frac{45}{\tan 9^\circ}$, the horizontal distance along the ground. 7 is $45\tan 9^\circ$, which puts the angle against the tower, and 46 divides by cosine.`,
      },
      {
        question: r`From a balcony, the angle of depression to a fountain in the courtyard is 40°. What angle does the line of sight make with the vertical wall of the building?`,
        options: [r`40°`, r`50°`, r`130°`, r`140°`],
        correctAnswer: 1,
        explanation: r`The angle of depression is measured down from the horizontal, and the horizontal and the vertical wall are at 90°, so the line of sight makes $90^\circ - 40^\circ = 50^\circ$ with the wall. 40° confuses the two reference lines. 130° adds 90° instead of subtracting, and 140° subtracts from 180°.`,
      },
      {
        question: r`From the edge of a cliff 0.2 kilometer above the sea, the angle of depression to a ship is 5°. To the nearest meter, how far is the ship from the base of the cliff, measured horizontally?`,
        options: [r`17 m`, r`2,295 m`, r`2,286 m`, r`201 m`],
        correctAnswer: 2,
        explanation: r`The cliff is 200 meters tall. Moving the 5° to the ship, the 200 meters is opposite and the distance is adjacent: $\frac{200}{\tan 5^\circ} \approx 2{,}286$ meters. 17 m multiplies by the tangent, which measures the angle from the vertical. 2,295 m is the slanted line of sight, $\frac{200}{\sin 5^\circ}$, and 201 m divides by cosine.`,
      },
      {
        question: r`A worker on top of a 60-foot dam looks down at a buoy on the reservoir at an angle of depression of 30°. To the nearest tenth of a foot, how far is the buoy from the base of the dam?`,
        options: [r`34.6`, r`120.0`, r`52.0`, r`103.9`],
        correctAnswer: 3,
        explanation: r`At the buoy, the angle of elevation is also 30°, with the 60-foot dam opposite and the distance adjacent: $\frac{60}{\tan 30^\circ} \approx 103.9$ feet. 34.6 is $60\tan 30^\circ$, which puts the 30° against the dam. 120.0 is the line of sight, $\frac{60}{\sin 30^\circ}$, and 52.0 is $60\cos 30^\circ$.`,
      },
    ],
  },
  [r`From 100 feet away, the angles of elevation are 35° to a roof and 42° to the top of an antenna on that roof. How tall is the antenna, and what must you never subtract?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two people stand on level ground on opposite sides of a 100-foot tower, in line with its base. One sees the top at an angle of elevation of 30°, the other at 45°. To the nearest tenth of a foot, how far apart are the two people?`,
        options: [r`273.2`, r`73.2`, r`157.7`, r`373.2`],
        correctAnswer: 0,
        explanation: r`Each person forms a right triangle with the 100-foot tower opposite their angle: the distances are $\frac{100}{\tan 30^\circ} \approx 173.2$ and $\frac{100}{\tan 45^\circ} = 100$. They stand on opposite sides, so add: 273.2 feet. 73.2 subtracts as if they were on the same side, 157.7 multiplies by the tangents, and 373.2 is $\frac{100}{\tan 15^\circ}$, which subtracts the angles.`,
      },
      {
        question: r`From a point on level ground, the angle of elevation to the top of a 150-foot building is 25°. After walking straight toward the building, the angle of elevation is 40°. To the nearest foot, how far did the person walk?`,
        options: [r`143`, r`560`, r`56`, r`500`],
        correctAnswer: 0,
        explanation: r`Both triangles share the 150-foot height. The distances are $\frac{150}{\tan 25^\circ} \approx 321.7$ and $\frac{150}{\tan 40^\circ} \approx 178.8$, so the walk is about 143 feet. 560 is $\frac{150}{\tan 15^\circ}$, which subtracts the angles. 56 multiplies by the tangents instead of dividing, and 500 adds the two distances.`,
      },
      {
        question: r`Two support wires run from the same stake, 24 feet from the base of a vertical pole, to two points on the pole. The wires make angles of 35° and 55° with the level ground. To the nearest tenth of a foot, how far apart are the two points on the pole?`,
        options: [r`8.7`, r`34.3`, r`17.5`, r`5.9`],
        correctAnswer: 2,
        explanation: r`Both wires share the 24-foot ground leg. The attachment heights are $24\tan 55^\circ \approx 34.3$ and $24\tan 35^\circ \approx 16.8$, so the points are about 17.5 feet apart. 8.7 is $24\tan 20^\circ$, which subtracts the angles. 34.3 is the height of the upper point alone, and 5.9 uses sines, which treat the ground leg as a hypotenuse.`,
      },
      {
        question: r`A plane flies level at 3,000 feet straight toward an observer on the ground. The angle of elevation from the observer to the plane changes from 20° to 35°. To the nearest foot, how far did the plane fly between the two sightings?`,
        options: [r`11,196`, r`1,009`, r`12,527`, r`3,958`],
        correctAnswer: 3,
        explanation: r`Both triangles share the 3,000-foot altitude. The horizontal distances are $\frac{3000}{\tan 20^\circ} \approx 8{,}242$ and $\frac{3000}{\tan 35^\circ} \approx 4{,}284$, a difference of 3,958 feet. 11,196 subtracts the angles first, 1,009 multiplies by the tangents, and 12,527 adds the two distances.`,
      },
      {
        question: r`A hiker is 2 kilometers horizontally from a mountain. The angle of elevation to the summit is 18°, and to a cabin directly below the summit it is 10°. To the nearest meter, how much higher is the summit than the cabin?`,
        options: [r`281 m`, r`297 m`, r`650 m`, r`353 m`],
        correctAnswer: 1,
        explanation: r`Both triangles share the 2,000-meter leg. The summit is $2000\tan 18^\circ \approx 649.8$ meters up and the cabin is $2000\tan 10^\circ \approx 352.7$ meters up, so the difference is about 297 meters. 281 m is $2000\tan 8^\circ$, which subtracts the angles. 650 m and 353 m are the two heights on their own.`,
      },
      {
        question: r`A spotlight on the ground 60 feet from a wall is tilted up from 25° to 50° above the horizontal. To the nearest tenth of a foot, how far up the wall does the spot of light move?`,
        options: [r`28.0`, r`71.5`, r`20.6`, r`43.5`],
        correctAnswer: 3,
        explanation: r`Both beams share the 60-foot ground leg. The spot moves from $60\tan 25^\circ \approx 28.0$ to $60\tan 50^\circ \approx 71.5$ feet, a rise of about 43.5 feet. 28.0 is the starting height, and it also equals $60\tan 25^\circ$ from subtracting the angles. 71.5 is the final height, and 20.6 uses sines, which treat the ground leg as a hypotenuse.`,
      },
    ],
  },
  [r`Law of sines: what does it say, and when can you use it? In triangle ABC, angle A is 40°, angle B is 60°, and $a = 10$. Find $b$.`]: {
    kind: 'calc',
    more: [
      {
        question: r`A triangular garden bed ABC has edge BC = 10 feet and edge AC = 14 feet, and the corner angle at A is 35°. The corner angle at B is acute. To the nearest degree, what is the angle at B?`,
        options: [r`24°`, r`53°`, r`49°`, r`37°`],
        correctAnswer: 1,
        explanation: r`BC faces angle A and AC faces angle B, so $\frac{10}{\sin 35^\circ} = \frac{14}{\sin B}$ and $\sin B = \frac{14\sin 35^\circ}{10} \approx 0.803$, giving $B \approx 53^\circ$. 24° turns the proportion upside down. 49° uses the angle measure, $\frac{14 \cdot 35}{10}$, in place of its sine, and 37° takes $\cos^{-1}$ of 0.803.`,
      },
      {
        question: r`A sculpture's triangular steel frame PQR has a 120° angle at P and a 25° angle at Q. The beam QR, across from P, is 30 centimeters long. To the nearest tenth of a centimeter, how long is beam PR?`,
        options: [r`61.5`, r`14.6`, r`6.3`, r`19.9`],
        correctAnswer: 1,
        explanation: r`QR pairs with the 120° angle at P and PR pairs with the 25° angle at Q, so $PR = \frac{30\sin 25^\circ}{\sin 120^\circ} \approx 14.6$. 61.5 turns the proportion upside down. 6.3 uses the angle measures, $\frac{30 \cdot 25}{120}$, and 19.9 is beam PQ, across from the 35° angle at R.`,
      },
      {
        question: r`A triangular sail ABC has a 30° angle at corner A and a 135° angle at corner B. Edge AC faces corner B and edge BC faces corner A. To the nearest hundredth, how many times as long as BC is AC?`,
        options: [r`0.71`, r`4.50`, r`1.41`, r`2.00`],
        correctAnswer: 2,
        explanation: r`By the law of sines, sides are in the same ratio as the sines of the angles across from them: $\frac{AC}{BC} = \frac{\sin 135^\circ}{\sin 30^\circ} \approx \frac{0.707}{0.5} \approx 1.41$. 0.71 inverts the ratio. 4.50 divides the angle measures, and 2.00 treats $\sin 135^\circ$ as 1.`,
      },
      {
        question: r`A roof truss is a triangle with base angles of 35° and 50°. The rafter across from the 35° angle is 12 feet long. To the nearest tenth of a foot, how long is the rafter across from the 50° angle?`,
        options: [r`16.0`, r`9.0`, r`17.1`, r`20.8`],
        correctAnswer: 0,
        explanation: r`The 12-foot rafter and the 35° angle are a matched pair, so $\frac{12}{\sin 35^\circ} = \frac{x}{\sin 50^\circ}$ and $x = \frac{12\sin 50^\circ}{\sin 35^\circ} \approx 16.0$. 9.0 turns the proportion upside down and puts the shorter side across from the larger angle. 17.1 uses the angle measures, and 20.8 is the base, across from the 95° top angle.`,
      },
      {
        question: r`A hang glider's triangular wing has angles of 20°, 60° and 100°, and its shortest edge is 5 meters long. To the nearest tenth of a meter, how long is its longest edge?`,
        options: [r`12.7`, r`25.0`, r`14.4`, r`1.7`],
        correctAnswer: 2,
        explanation: r`The shortest edge faces the 20° angle and the longest faces the 100° angle, so the longest is $\frac{5\sin 100^\circ}{\sin 20^\circ} \approx 14.4$. 12.7 uses the 60° angle, which gives the middle edge. 25.0 uses the angle measures, $5 \cdot \frac{100}{20}$, and 1.7 turns the proportion upside down.`,
      },
      {
        question: r`A camper's triangular route DEF has leg EF = 18 kilometers, across from D, and leg DF = 12 kilometers, across from E. The angle at D is 70°. To the nearest degree, what is the angle at E?`,
        options: [r`51°`, r`47°`, r`71°`, r`39°`],
        correctAnswer: 3,
        explanation: r`$\frac{18}{\sin 70^\circ} = \frac{12}{\sin E}$, so $\sin E = \frac{12\sin 70^\circ}{18} \approx 0.627$ and $E \approx 39^\circ$. 51° takes $\cos^{-1}$ of 0.627. 47° uses the angle measure, $\frac{12 \cdot 70}{18}$, and 71° is the third angle, F.`,
      },
    ],
  },
  [r`In triangle ABC, angle A is 50°, angle B is 100°, and $c = 12$. Which angle pairs with the 12, and what is $a$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A triangular flower bed ABC has a 25° corner at A and a 105° corner at C, and edge AC is 9 feet long. Using the law of sines, how long is edge BC, to the nearest tenth of a foot?`,
        options: [r`3.9`, r`16.3`, r`5.0`, r`11.3`],
        correctAnswer: 2,
        explanation: r`Edge AC faces corner B, which is $180^\circ - 25^\circ - 105^\circ = 50^\circ$, and edge BC faces corner A. So $BC = \frac{9\sin 25^\circ}{\sin 50^\circ} \approx 5.0$. 3.9 pairs the 9 with the 105° corner. 16.3 turns the proportion upside down, and 11.3 is edge AB, across from the 105° corner.`,
      },
      {
        question: r`Two docks, P and Q, are 3 kilometers apart on a straight shore, and R is a buoy offshore. Angle RPQ measures 70° and angle RQP measures 65°. To the nearest tenth of a kilometer, how far is the buoy from dock Q?`,
        options: [r`4.0`, r`3.8`, r`3.1`, r`2.3`],
        correctAnswer: 0,
        explanation: r`The 3-kilometer side PQ faces the angle at R, which is $180^\circ - 70^\circ - 65^\circ = 45^\circ$. QR faces the 70° angle at P, so $QR = \frac{3\sin 70^\circ}{\sin 45^\circ} \approx 4.0$. 3.8 is PR, across from the angle at Q. 3.1 pairs the 3 kilometers with the 65° angle, and 2.3 turns the proportion upside down.`,
      },
      {
        question: r`A triangular park has corners A, B and C, with a 47° angle at A and a 68° angle at B. The path AB is 15 meters long. To use the law of sines with the 15 meters, which angle measure must it be paired with?`,
        options: [r`47°`, r`68°`, r`115°`, r`65°`],
        correctAnswer: 3,
        explanation: r`Side AB faces the vertex missing from its name, C, and $C = 180^\circ - 47^\circ - 68^\circ = 65^\circ$, so the 15 meters pairs with 65°. 47° and 68° are the angles at the two ends of the path, which touch it rather than face it. 115° is the sum of those two angles, not the third angle.`,
      },
      {
        question: r`A triangular kite frame DEF has a 40° angle at D and a 75° angle at F, and strut DF is 25 centimeters long. Which expression gives the length of strut EF, in centimeters?`,
        options: [r`25 sin 40° ÷ sin 75°`, r`25 sin 65° ÷ sin 40°`, r`25 sin 40° ÷ sin 65°`, r`25 sin 75° ÷ sin 65°`],
        correctAnswer: 2,
        explanation: r`DF faces angle E, which is $180^\circ - 40^\circ - 75^\circ = 65^\circ$, and EF faces the 40° angle at D. So $\frac{EF}{\sin 40^\circ} = \frac{25}{\sin 65^\circ}$, giving 25 sin 40° ÷ sin 65°. Dividing by sin 75° pairs the 25 with angle F. The version with sin 65° on top turns the proportion upside down, and 25 sin 75° ÷ sin 65° gives DE.`,
      },
      {
        question: r`A triangular plaza ABC has a 15° angle at B and a 25° angle at C, and the side BC is 40 meters long. To the nearest tenth of a meter, how long is side AC?`,
        options: [r`24.5`, r`99.3`, r`16.1`, r`26.3`],
        correctAnswer: 2,
        explanation: r`BC faces angle A, which is $180^\circ - 15^\circ - 25^\circ = 140^\circ$, and AC faces the 15° angle at B. So $AC = \frac{40\sin 15^\circ}{\sin 140^\circ} \approx 16.1$. 24.5 pairs the 40 with the 25° angle. 99.3 turns the proportion upside down, and 26.3 is side AB, across from the 25° angle.`,
      },
      {
        question: r`A triangular sail ABC has its foot AB along the boom, 2.4 meters long. The angle at A is 50° and the angle at B is 75°. To the nearest centimeter, how long is edge AC?`,
        options: [r`303 cm`, r`224 cm`, r`204 cm`, r`283 cm`],
        correctAnswer: 3,
        explanation: r`AB faces angle C, which is $180^\circ - 50^\circ - 75^\circ = 55^\circ$, and AC faces the 75° angle at B. So $AC = \frac{2.4\sin 75^\circ}{\sin 55^\circ} \approx 2.83$ meters, or 283 centimeters. 303 cm pairs the 2.4 meters with the 50° angle. 224 cm is edge BC, and 204 cm turns the proportion upside down.`,
      },
    ],
  },
  [r`Law of cosines: when do you use it? Two sides of a triangle are 7 and 10 with a 50° angle between them. What is the third side, and which three slips should you avoid?`]: {
    kind: 'calc',
    more: [
      {
        question: r`On a golf course, a ball lies 150 yards from the tee and the hole is 200 yards from the tee. The directions from the tee to the ball and to the hole differ by 12°. To the nearest tenth of a yard, how far is the ball from the hole?`,
        options: [r`61.7`, r`250.0`, r`348.1`, r`182.1`],
        correctAnswer: 0,
        explanation: r`The 12° angle sits between the two known distances: $c^2 = 150^2 + 200^2 - 2(150)(200)\cos 12^\circ \approx 62{,}500 - 58{,}689 = 3{,}811$, so $c \approx 61.7$. 250.0 leaves off the cosine term, which needs a right angle. 348.1 adds the term, and 182.1 forgets the 2 in $2ab$.`,
      },
      {
        question: r`A parallelogram has sides of 5 inches and 8 inches, and one of its angles measures 60°. What is the length of the shorter diagonal, in inches?`,
        options: [r`9.4`, r`11.4`, r`7`, r`49`],
        correctAnswer: 2,
        explanation: r`The shorter diagonal faces the 60° angle between the two sides: $d^2 = 25 + 64 - 2(5)(8)\cos 60^\circ = 89 - 40 = 49$, so $d = 7$. 9.4 is $\sqrt{89}$, which drops the cosine term. 11.4 is $\sqrt{129}$, which adds it, and 49 stops at $d^2$.`,
      },
      {
        question: r`Two sides of a triangle are 4 and 5, and the angle between them is 70°. Which line of work for the third side $c$ is correct?`,
        options: [r`$c^2 = (41 - 40)\cos 70^\circ$`, r`$c^2 = 41 - 20\cos 70^\circ$`, r`$c^2 = 41 + 40\cos 70^\circ$`, r`$c^2 = 41 - 40\cos 70^\circ$`],
        correctAnswer: 3,
        explanation: r`$4^2 + 5^2 = 41$ and $2(4)(5) = 40$, so $c^2 = 41 - 40\cos 70^\circ$. The version with parentheses subtracts before multiplying by the cosine. Using 20 forgets the 2 in $2ab$, and the plus sign adds the term for an acute angle.`,
      },
      {
        question: r`Two hikers leave a trailhead on straight paths that are 50° apart. One walks 3 kilometers and the other walks 4.5 kilometers. To the nearest meter, how far apart are they?`,
        options: [r`5,408 m`, r`3,449 m`, r`6,827 m`, r`4,536 m`],
        correctAnswer: 1,
        explanation: r`$c^2 = 3^2 + 4.5^2 - 2(3)(4.5)\cos 50^\circ \approx 29.25 - 17.355 = 11.895$, so $c \approx 3.449$ kilometers, or 3,449 meters. 5,408 m leaves off the cosine term. 6,827 m adds the term, and 4,536 m forgets the 2 in $2ab$.`,
      },
      {
        question: r`A clock has an hour hand 6 centimeters long and a minute hand 8 centimeters long. At exactly 4:00 the hands are 120° apart. To the nearest tenth of a centimeter, how far apart are the tips of the hands?`,
        options: [r`10.0`, r`12.2`, r`7.2`, r`148`],
        correctAnswer: 1,
        explanation: r`$c^2 = 36 + 64 - 96\cos 120^\circ = 100 + 48 = 148$, since $\cos 120^\circ = -0.5$ makes the last term add. So $c \approx 12.2$. 10.0 leaves off the term, as if the hands made a right angle. 7.2 subtracts 48 by ignoring the negative cosine, and 148 stops at $c^2$.`,
      },
      {
        question: r`A gardener fences a triangular bed. Two edges are 12 meters and 15 meters long and meet at a 35° angle. To the nearest tenth of a meter, how long is the third edge?`,
        options: [r`19.2`, r`2.7`, r`8.6`, r`74.1`],
        correctAnswer: 2,
        explanation: r`$c^2 = 144 + 225 - 360\cos 35^\circ \approx 369 - 294.9 = 74.1$, so $c \approx 8.6$. 19.2 is $\sqrt{369}$, which drops the cosine term. 2.7 subtracts before multiplying, $\sqrt{(369 - 360)\cos 35^\circ}$, and 74.1 stops at $c^2$.`,
      },
    ],
  },
  [r`A triangle has sides 5, 6 and 7. How do you use the law of cosines to find the angle across from the 7?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A triangular shelf bracket has edges of 5, 7 and 8 inches. What is the measure of the angle across from the 7-inch edge?`,
        options: [r`82°`, r`60°`, r`38°`, r`120°`],
        correctAnswer: 1,
        explanation: r`Put 7 alone on the left: $49 = 25 + 64 - 80\cos C$, so $80\cos C = 40$, $\cos C = 0.5$ and $C = 60^\circ$. 82° is the angle across from the 8-inch edge and 38° is across from the 5-inch edge. 120° comes from a sign slip that gives $\cos C = -0.5$.`,
      },
      {
        question: r`In triangle ABC, $a = 9$, $b = 11$ and $c = 6$. Which equation can be solved for angle B?`,
        options: [r`$121 = 117 - 108\cos B$`, r`$81 = 157 - 132\cos B$`, r`$36 = 202 - 198\cos B$`, r`$121 = 117 + 108\cos B$`],
        correctAnswer: 0,
        explanation: r`Side $b = 11$ is across from angle B, so it goes alone on the left: $121 = 9^2 + 6^2 - 2(9)(6)\cos B = 117 - 108\cos B$. The equations starting with 81 and 36 put sides $a$ and $c$ alone, which finds angles A and C. The plus sign version flips the sign of the cosine term.`,
      },
      {
        question: r`A drawing compass has two arms, each 10 centimeters long. When its tips are set 16 centimeters apart, what is the angle between the arms, to the nearest degree?`,
        options: [r`74°`, r`37°`, r`106°`, r`124°`],
        correctAnswer: 2,
        explanation: r`The 16-centimeter gap is across from the hinge angle: $256 = 100 + 100 - 200\cos C$, so $\cos C = -0.28$ and $C \approx 106^\circ$. 74° drops the negative sign. 37° is one of the angles at the tips, and 124° forgets the 2 in $2ab$.`,
      },
      {
        question: r`A triangular tile has sides of 4, 6 and 8 centimeters. What is the cosine of its largest angle?`,
        options: [r`$0.25$`, r`$-0.5$`, r`$-0.25$`, r`$0.875$`],
        correctAnswer: 2,
        explanation: r`The largest angle faces the 8: $64 = 16 + 36 - 48\cos C$, so $48\cos C = -12$ and $\cos C = -0.25$, an obtuse angle. 0.25 is a sign slip. $-0.5$ forgets the 2 in $2ab$, and 0.875 is the cosine of the smallest angle, across from the 4.`,
      },
      {
        question: r`Three towns form a triangle: A to B is 12 miles, B to C is 9 miles, and A to C is 14 miles. To the nearest degree, what is the angle at town B?`,
        options: [r`82°`, r`40°`, r`58°`, r`98°`],
        correctAnswer: 0,
        explanation: r`The angle at B faces side AC = 14, so $196 = 144 + 81 - 216\cos B$, $\cos B = \frac{29}{216} \approx 0.134$, and $B \approx 82^\circ$. 40° and 58° are the angles at A and C. 98° comes from a sign slip that makes the cosine negative.`,
      },
      {
        question: r`A triangular pennant has edges of 2.5 meters, 4 meters and 5 meters. To the nearest degree, what is the angle across from the 4-meter edge?`,
        options: [r`98°`, r`30°`, r`128°`, r`52°`],
        correctAnswer: 3,
        explanation: r`Put 4 alone on the left: $16 = 6.25 + 25 - 2(2.5)(5)\cos C$, so $25\cos C = 15.25$, $\cos C = 0.61$ and $C \approx 52^\circ$. 98° is the angle across from the 5-meter edge and 30° is across from the 2.5-meter edge. 128° comes from a sign slip.`,
      },
    ],
  },
  [r`What is the area of a triangle with sides 6 and 9 and a 40° angle between them, and when does $\frac{1}{2}ab\sin C$ need extra care?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A park planner sketches a lawn shaped like a triangle. Two of its boundaries run 6 m and 15 m and meet at a 100° corner. How much ground does the lawn cover, to the nearest tenth of a square meter?`,
        options: [r`7.8`, r`44.3`, r`45.0`, r`88.6`],
        correctAnswer: 1,
        explanation: r`The 100° corner sits between the two known boundaries, so Area $= \frac{1}{2}(6)(15)\sin 100^\circ \approx 44.3$. 45.0 leaves out the sine, 7.8 uses the cosine's size instead of the sine, and 88.6 forgets the $\frac{1}{2}$.`,
      },
      {
        question: r`A rhombus has sides of 9 centimeters, and one of its angles measures 40°. To the nearest tenth of a square centimeter, what is the area of the rhombus?`,
        options: [r`52.1`, r`26.0`, r`62.0`, r`81.0`],
        correctAnswer: 0,
        explanation: r`A diagonal splits the rhombus into two equal triangles with sides 9 and 9 and a 40° angle between them, so the area is $2 \cdot \frac{1}{2}(9)(9)\sin 40^\circ = 81\sin 40^\circ \approx 52.1$. 26.0 counts only one triangle. 62.0 uses cosine, and 81.0 leaves out the sine as if the rhombus were a square.`,
      },
      {
        question: r`A triangular shade sail has two edges, 12 feet and 20 feet long, that meet at an acute angle, and the sail covers 96 square feet. To the nearest degree, what is the angle between those two edges?`,
        options: [r`37°`, r`53°`, r`66°`, r`24°`],
        correctAnswer: 1,
        explanation: r`$96 = \frac{1}{2}(12)(20)\sin C = 120\sin C$, so $\sin C = 0.8$ and $C = \sin^{-1}(0.8) \approx 53^\circ$. 37° takes $\cos^{-1}(0.8)$. 24° forgets the $\frac{1}{2}$ and solves $\sin C = 0.4$, and 66° makes both mistakes.`,
      },
      {
        question: r`A triangular deck has an area of 30 square meters. Two of its edges meet at a 30° angle, and one of those edges is 8 meters long. How long is the other edge, in meters?`,
        options: [r`7.5`, r`8.7`, r`3.75`, r`15`],
        correctAnswer: 3,
        explanation: r`$30 = \frac{1}{2}(8)(b)\sin 30^\circ = 2b$, so $b = 15$. 7.5 forgets the $\frac{1}{2}$, giving $30 = 4b$. 8.7 uses $\cos 30^\circ$ in place of $\sin 30^\circ$, and 3.75 is $30 \div 8$, which leaves out both the $\frac{1}{2}$ and the sine.`,
      },
      {
        question: r`A carpenter cuts a plywood triangle in which two edges, 300 centimeters and 4 meters long, meet at a 45° corner. To the nearest hundredth of a square meter, how much plywood is in the triangle?`,
        options: [r`8.49`, r`4.24`, r`424`, r`6.00`],
        correctAnswer: 1,
        explanation: r`Convert first: 300 centimeters is 3 meters. Area $= \frac{1}{2}(3)(4)\sin 45^\circ = 6\sin 45^\circ \approx 4.24$ square meters. 8.49 forgets the $\frac{1}{2}$. 424 mixes centimeters with meters, and 6.00 leaves out the sine.`,
      },
      {
        question: r`An isosceles triangle has two equal sides of 14 inches, and the angle between those two sides measures 36°. To the nearest tenth of a square inch, what is its area?`,
        options: [r`93.2`, r`115.2`, r`57.6`, r`79.3`],
        correctAnswer: 2,
        explanation: r`The 36° angle sits between the two 14-inch sides, so the area is $\frac{1}{2}(14)(14)\sin 36^\circ = 98\sin 36^\circ \approx 57.6$. 93.2 uses a 72° base angle, which is not between the two equal sides. 115.2 forgets the $\frac{1}{2}$, and 79.3 uses cosine.`,
      },
    ],
  },
}
