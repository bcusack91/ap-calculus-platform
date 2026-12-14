import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-angles-triangles-polygons-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Two lines cross. One angle measures $(4x + 6)^\circ$ and the angle beside it measures $(2x + 18)^\circ$. Do you set them equal or add them to 180?`]: {
    kind: 'calc',
    more: [
      {
        question: r`On a shelf bracket, two angles share a vertex and together make a straight line. One measures $(3x + 15)^\circ$ and the other measures $(x + 5)^\circ$. What is the measure of the larger angle?`,
        options: [r`45°`, r`135°`, r`40°`, r`67.5°`],
        correctAnswer: 1,
        explanation: r`Angles that together make a straight line add to 180°: $4x + 20 = 180$, so $x = 40$, and the angles are 135° and 45°. 45° is the smaller angle and 40 is $x$. Setting the sum to 90 gives $x = 17.5$ and 67.5°, which treats the angles as complementary.`,
      },
      {
        question: r`A brace splits the right angle between a wall and a floor into two angles that measure $(2x + 4)^\circ$ and $(5x - 12)^\circ$. What is the measure of the larger of the two angles?`,
        options: [r`32°`, r`14°`, r`58°`, r`122°`],
        correctAnswer: 2,
        explanation: r`The two pieces of a right angle are complementary, so $7x - 8 = 90$, $x = 14$, and the angles are 32° and 58°. 32° is the smaller piece and 14 is the value of $x$. 122° is the supplement of the larger piece, as if the pieces had to fill a straight line.`,
      },
      {
        question: r`An angle is 4 times as large as its supplement. What is the measure of the angle?`,
        options: [r`36°`, r`72°`, r`18°`, r`144°`],
        correctAnswer: 3,
        explanation: r`Supplementary angles add to 180°, so $x = 4(180 - x)$, $5x = 720$ and $x = 144^\circ$. 36° is the supplement, not the angle. Using the complement instead, $x = 4(90 - x)$, gives 72°, and 18° is that complement.`,
      },
      {
        question: r`Two straight lines cross, and three of the four angles they form add up to 290°. What is the measure of each obtuse angle?`,
        options: [r`110°`, r`70°`, r`145°`, r`35°`],
        correctAnswer: 0,
        explanation: r`The four angles add to 360°, so the missing angle is 70°. The angle across from it is also 70°, and each angle beside it is $180 - 70 = 110^\circ$ (check: $70 + 110 + 110 = 290$). 70° is the acute angle, 145° halves 290, and 35° is $180 - 145$.`,
      },
      {
        question: r`Angles A and B are complementary, and angles B and C are supplementary. Angle A measures 28°. What is the measure of angle C?`,
        options: [r`62°`, r`118°`, r`152°`, r`28°`],
        correctAnswer: 1,
        explanation: r`Complementary angles add to 90°, so angle B is $90 - 28 = 62^\circ$. Supplementary angles add to 180°, so angle C is $180 - 62 = 118^\circ$. 62° is angle B, 152° pairs A with C as if they were supplementary, and 28° assumes C equals A.`,
      },
      {
        question: r`Where two straight wires cross, one angle measures $(9x)^\circ$ and an angle beside it measures $(6x)^\circ$. What is the measure of the angle across from the $(9x)^\circ$ angle?`,
        options: [r`72°`, r`12°`, r`108°`, r`54°`],
        correctAnswer: 2,
        explanation: r`Angles beside each other on a line add to 180°: $15x = 180$, so $x = 12$ and $9x = 108^\circ$. The angle across from it is a vertical angle, so it is also 108°. 72° is the $(6x)^\circ$ angle, 12 is $x$, and 54° comes from setting the sum to 90.`,
      },
    ],
  },
  [r`A line crosses two parallel lines. How many different angle sizes appear, and how do you use alternate interior angles $(5x - 8)^\circ$ and $(3x + 20)^\circ$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two parallel shelves are crossed by a slanted brace. A pair of alternate interior angles measure $(5x - 10)^\circ$ and $(3x + 14)^\circ$. What is the measure of each of these angles?`,
        options: [r`12°`, r`100°`, r`50°`, r`130°`],
        correctAnswer: 2,
        explanation: r`Alternate interior angles are equal: $5x - 10 = 3x + 14$, so $x = 12$ and each angle is 50°. Adding them to 180 gives $x = 22$ and 100°, which treats them as supplementary. 12 is $x$, and 130° is the obtuse angle at either crossing.`,
      },
      {
        question: r`A line crosses two parallel lines, and one of the eight angles it forms measures 57°. What is the sum of the four obtuse angles?`,
        options: [r`228°`, r`246°`, r`360°`, r`492°`],
        correctAnswer: 3,
        explanation: r`Every obtuse angle in the figure is $180 - 57 = 123^\circ$, and there are four of them: $4 \times 123 = 492^\circ$. 228° adds four 57° angles, 246° counts only two obtuse angles, and 360° is the total around one crossing point.`,
      },
      {
        question: r`A line crosses two parallel lines. One of the eight angles formed is 3 times as large as another, and the two are not equal. What is the measure of the smaller of these two angles?`,
        options: [r`45°`, r`135°`, r`60°`, r`22.5°`],
        correctAnswer: 0,
        explanation: r`There are only two sizes, an acute angle $a$ and an obtuse angle that is $180 - a$. So $a + 3a = 180$ and $a = 45^\circ$. 135° is the larger angle, 60° divides 180 by 3, and 22.5° uses a total of 90°.`,
      },
      {
        question: r`A diagonal walkway cuts across two parallel hallways. Where it meets the first hallway, one acute angle is $(x + 40)^\circ$; where it meets the second, one acute angle is $(3x - 20)^\circ$. What is the measure of each obtuse angle the walkway forms?`,
        options: [r`70°`, r`110°`, r`30°`, r`100°`],
        correctAnswer: 1,
        explanation: r`All the acute angles are equal: $x + 40 = 3x - 20$, so $x = 30$ and each acute angle is 70°. Each obtuse angle is $180 - 70 = 110^\circ$. 70° is the acute angle and 30 is $x$; adding the acute angles to 180 gives $x = 40$ and 100°.`,
      },
      {
        question: r`Lines $\ell$ and $k$ are parallel and are crossed by line $t$. An acute angle at line $\ell$ measures $(2x)^\circ$ and an obtuse angle at line $k$ measures $(7x)^\circ$. What is the measure of the obtuse angle?`,
        options: [r`40°`, r`20°`, r`140°`, r`160°`],
        correctAnswer: 2,
        explanation: r`An acute angle and an obtuse angle in this figure add to 180°: $9x = 180$, so $x = 20$ and the obtuse angle is $7 \times 20 = 140^\circ$. 40° is the acute angle, 20 is $x$, and 160° subtracts $x$ from 180.`,
      },
      {
        question: r`A line crosses two parallel lines. The difference between an obtuse angle and an acute angle in the figure is 44°. What is the measure of each acute angle?`,
        options: [r`112°`, r`44°`, r`136°`, r`68°`],
        correctAnswer: 3,
        explanation: r`The obtuse angle $o$ and acute angle $a$ add to 180° and differ by 44°, so $2a + 44 = 180$ and $a = 68^\circ$ (with $o = 112^\circ$). 112° is the obtuse angle, 44° is the difference itself, and 136° is $180 - 44$.`,
      },
    ],
  },
  [r`Lines $m$ and $n$ are parallel and point P lies between them. Segment AP makes 28° with $m$ and segment BP makes 41° with $n$, with P to the right of A and B. How do you find angle APB?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In triangle ABC, line $\ell$ passes through B and is parallel to side AC. Outside the triangle, $\ell$ makes a 52° angle with side BA and a 61° angle with side BC. What is the measure of angle ABC?`,
        options: [r`113°`, r`119°`, r`128°`, r`67°`],
        correctAnswer: 3,
        explanation: r`The 52° angle and angle A are alternate interior angles, and so are the 61° angle and angle C. The three angles at B along $\ell$ fill a straight line, so angle ABC is $180 - 52 - 61 = 67^\circ$. 113° adds the two outside angles, and 119° and 128° subtract only one of them from 180.`,
      },
      {
        question: r`Two parallel roads run east to west. A bike path goes from point A on the north road to a bend P between the roads, then to point B on the south road, and the bend is east of both A and B. The path's acute angle with the north road is twice its acute angle with the south road, and the bend measures 72°. What acute angle does the path make with the north road?`,
        options: [r`48°`, r`24°`, r`36°`, r`144°`],
        correctAnswer: 0,
        explanation: r`A line through the bend parallel to the roads shows that the bend equals the sum of the two acute angles: $2y + y = 72$, so $y = 24^\circ$ and the angle with the north road is 48°. 24° is the angle with the south road, 36° splits 72 equally, and 144° doubles 72.`,
      },
      {
        question: r`Point P sits between parallel lines $m$ and $n$. Segments PA and PB run to A on $m$ and B on $n$, both to the left of P, and angle APB is 80°. Which pair could be the acute angles that PA makes with $m$ and PB makes with $n$?`,
        options: [r`30° and 60°`, r`35° and 45°`, r`45° and 55°`, r`50° and 50°`],
        correctAnswer: 1,
        explanation: r`A line through P parallel to $m$ and $n$ shows that angle APB equals the sum of the two acute angles, so they must add to 80°: only 35° and 45° do. 30° and 60° add to 90°, and the other two pairs add to 100°.`,
      },
      {
        question: r`A zigzag brace joins two parallel beams: it runs from point A on the top beam to a joint P, then to point B on the bottom beam, with the joint to the right of A and B. The lower piece meets the bottom beam at a right angle, and the upper piece makes a 25° angle with the top beam. What is the angle at the joint, angle APB?`,
        options: [r`65°`, r`25°`, r`115°`, r`155°`],
        correctAnswer: 2,
        explanation: r`A line through the joint parallel to the beams splits angle APB into a 25° piece (matching the upper angle) and a 90° piece (the lower piece is perpendicular to the bottom beam, so it is perpendicular to the new line too). So angle APB is $25 + 90 = 115^\circ$. 65° subtracts, 25° keeps only one piece, and 155° is $180 - 25$.`,
      },
      {
        question: r`A string runs from peg C on one of two parallel rails to a ring Q between the rails, then to peg D on the other rail, with the ring to the right of both pegs. The string's acute angles with the rails are $(x + 10)^\circ$ at C and $(x + 30)^\circ$ at D, and it bends through $(3x)^\circ$ at the ring. How large is the bend?`,
        options: [r`40°`, r`50°`, r`70°`, r`120°`],
        correctAnswer: 3,
        explanation: r`A line through the ring parallel to the rails shows that the bend, angle CQD, is the sum of the two acute angles: $(x + 10) + (x + 30) = 3x$, so $x = 40$ and angle CQD is 120°. 40 is the value of $x$, and 50° and 70° are the two acute angles, each only one piece of angle CQD.`,
      },
      {
        question: r`In triangle XYZ, a line through Y is parallel to side XZ. Outside the triangle, that line makes angles of $(2k)^\circ$ with side YX and $(3k)^\circ$ with side YZ, and angle XYZ measures 80°. What is the measure of angle X?`,
        options: [r`40°`, r`20°`, r`60°`, r`100°`],
        correctAnswer: 0,
        explanation: r`The three angles at Y along the line fill 180°: $2k + 80 + 3k = 180$, so $k = 20$. The $(2k)^\circ$ angle and angle X are alternate interior angles, so angle X is 40°. 20 is $k$, 60° is angle Z, and 100° is the two outside angles together.`,
      },
    ],
  },
  [r`In triangle ABC, angle A is 48° and angle B is 67°. Side AC is extended past C to D. What is angle BCD, and what is the shortcut?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In a triangle, one angle is 20° more than the smallest angle, and the largest angle is 3 times the smallest. What is the measure of the largest angle?`,
        options: [r`96°`, r`32°`, r`52°`, r`84°`],
        correctAnswer: 0,
        explanation: r`Call the smallest angle $x$: $x + (x + 20) + 3x = 180$, so $5x = 160$ and $x = 32$. The largest is $3 \times 32 = 96^\circ$. 32° and 52° are the other two angles, and 84° is $180 - 96$.`,
      },
      {
        question: r`In triangle ABC, the exterior angle at A measures 110° and the exterior angle at B measures 130°. What is the measure of the interior angle at C?`,
        options: [r`120°`, r`60°`, r`20°`, r`240°`],
        correctAnswer: 1,
        explanation: r`Each interior angle makes a straight line with its exterior angle, so angle A is 70° and angle B is 50°, and angle C is $180 - 70 - 50 = 60^\circ$. 120° is the exterior angle at C. 20° is the difference of the two exterior angles, and 240° is their sum.`,
      },
      {
        question: r`In right triangle ABC, angle C is the right angle. Side AC is extended past A, and the exterior angle formed at A measures 152°. What is the measure of angle B?`,
        options: [r`28°`, r`118°`, r`62°`, r`90°`],
        correctAnswer: 2,
        explanation: r`The exterior angle at A equals the sum of the interior angles at B and C: $152 = B + 90$, so angle B is 62°. 28° is the interior angle at A, $180 - 152$. 118° is the exterior angle at B, and 90° is angle C.`,
      },
      {
        question: r`The angles of a triangle measure $x^\circ$, $(2x)^\circ$ and $(x + 40)^\circ$. What is the measure of the exterior angle at the vertex with the smallest angle?`,
        options: [r`35°`, r`105°`, r`110°`, r`145°`],
        correctAnswer: 3,
        explanation: r`$4x + 40 = 180$, so $x = 35$ and the angles are 35°, 70° and 75°. The exterior angle at the 35° vertex is $180 - 35 = 145^\circ$, which also equals $70 + 75$. 35° is the interior angle, 105° is the exterior angle at the 75° vertex, and 110° is the one at the 70° vertex.`,
      },
      {
        question: r`In triangle ABC, angle B measures 50°, and the exterior angle at C is 3 times as large as angle A. What is the measure of the interior angle at C?`,
        options: [r`105°`, r`75°`, r`25°`, r`155°`],
        correctAnswer: 0,
        explanation: r`The exterior angle at C equals $A + B$, so $3A = A + 50$, $A = 25^\circ$, and the exterior angle is 75°. The interior angle at C is $180 - 75 = 105^\circ$. 75° is the exterior angle, 25° is angle A, and 155° is $180 - 25$.`,
      },
      {
        question: r`A triangular garden bed has corner angles of 38°, 64° and 78°. A fence continues one side straight past a corner. If that corner is chosen to make the outside angle as large as possible, how large is the outside angle?`,
        options: [r`102°`, r`142°`, r`116°`, r`78°`],
        correctAnswer: 1,
        explanation: r`Each exterior angle is 180° minus the interior angle beside it, so the largest exterior angle sits at the smallest interior angle: $180 - 38 = 142^\circ$ (also $64 + 78$). 102° is at the 78° vertex, 116° is at the 64° vertex, and 78° is the largest interior angle.`,
      },
    ],
  },
  [r`One angle of an isosceles triangle measures 50°. What could the other two angles be, and which angles of an isosceles triangle are equal?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A banner is cut as an isosceles triangle, and its widest angle is 110°. How large is each of its two remaining angles?`,
        options: [r`70°`, r`35°`, r`110°`, r`55°`],
        correctAnswer: 1,
        explanation: r`A 110° angle cannot be one of the equal pair, since two of them would pass 180°. So it is the odd angle, and the other two share $180 - 110 = 70^\circ$: 35° each. 70° forgets to split, 110° copies the given angle, and 55° halves 110.`,
      },
      {
        question: r`A triangular sign has two sides of equal length, and one of its angles is 80°. Which of these could also be an angle of the sign?`,
        options: [r`40°`, r`100°`, r`50°`, r`60°`],
        correctAnswer: 2,
        explanation: r`Two cases: 80°, 80°, 20° or 80°, 50°, 50°. Only 50° appears among the choices. 40° halves 80, 100° is $180 - 80$, and 60° is the angle of an equilateral triangle.`,
      },
      {
        question: r`Triangle ABC is equilateral. Point D lies on side BC so that angle BAD measures 18°. What is the measure of angle ADC?`,
        options: [r`102°`, r`42°`, r`60°`, r`78°`],
        correctAnswer: 3,
        explanation: r`Every angle of an equilateral triangle is 60°. Angle ADC is an exterior angle of triangle ABD, so it equals $B + BAD = 60 + 18 = 78^\circ$. 102° is angle ADB, 42° is $60 - 18$ (angle DAC), and 60° is an angle of the triangle.`,
      },
      {
        question: r`In an isosceles triangle, the two angles opposite the equal sides measure $(3x - 6)^\circ$ and $(2x + 14)^\circ$. What is the measure of the third angle?`,
        options: [r`72°`, r`54°`, r`20°`, r`126°`],
        correctAnswer: 0,
        explanation: r`The angles opposite the equal sides are equal: $3x - 6 = 2x + 14$, so $x = 20$ and each is 54°. The third angle is $180 - 108 = 72^\circ$. 54° is one of the equal angles, 20 is $x$, and 126° subtracts only one 54° angle from 180.`,
      },
      {
        question: r`In an isosceles triangle, the angle between the two equal sides is twice each of the other two angles. What is the measure of the angle between the equal sides?`,
        options: [r`45°`, r`90°`, r`60°`, r`72°`],
        correctAnswer: 1,
        explanation: r`The other two angles are equal; call each $b$. Then $b + b + 2b = 180$, so $b = 45^\circ$ and the angle between the equal sides is 90°. 45° is one of the equal angles, 60° assumes all three are equal, and 72° makes each base angle twice the top angle instead.`,
      },
      {
        question: r`In triangle ABC, $AB = AC$. Side BA is extended past A, and the exterior angle formed at A measures 124°. What is the measure of angle B?`,
        options: [r`56°`, r`28°`, r`62°`, r`124°`],
        correctAnswer: 2,
        explanation: r`The exterior angle at A equals $B + C$, and $B = C$ because $AB = AC$, so $2B = 124$ and angle B is 62°. 56° is the interior angle at A. 28° halves 56 as if the angle at A were one of the equal pair, and 124° copies the exterior angle.`,
      },
    ],
  },
  [r`Two sides of a triangle are 5 and 12. What lengths can the third side have?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two sides of a triangle are 7 and 10. Which of the following could be the perimeter of the triangle?`,
        options: [r`20`, r`34`, r`33`, r`18`],
        correctAnswer: 2,
        explanation: r`The third side is between $10 - 7 = 3$ and $10 + 7 = 17$, so the perimeter is between 20 and 34, not including either. Only 33 fits. 20 and 34 use the endpoints, which make a flat figure, and 18 needs a third side of 1.`,
      },
      {
        question: r`Two sides of a triangle are 4 and 9. What is the greatest possible whole-number length of the third side?`,
        options: [r`13`, r`6`, r`5`, r`12`],
        correctAnswer: 3,
        explanation: r`The third side must be less than $4 + 9 = 13$, so the greatest whole number is 12. 13 itself would make the sides lie flat. 6 is the smallest possible whole-number length, and 5 is the difference, which is also not allowed.`,
      },
      {
        question: r`Two sides of a triangle are 8 and 15. What is the smallest possible whole-number length of the third side?`,
        options: [r`8`, r`7`, r`16`, r`23`],
        correctAnswer: 0,
        explanation: r`The third side must be more than $15 - 8 = 7$, so the smallest whole number is 8. 7 is the endpoint, where the sides would lie flat. 16 is the smallest length greater than 15, and 23 is the sum, which is the upper limit.`,
      },
      {
        question: r`A student has four bundles of three sticks. Using all three sticks of one bundle end to end, which bundle can NOT be laid out as a triangle?`,
        options: [r`6, 9, 14`, r`6, 9, 15`, r`7, 9, 15`, r`5, 9, 13`],
        correctAnswer: 1,
        explanation: r`Test the two shorter sides against the longest. $6 + 9 = 15$ only equals the longest side, so those sides lie flat and make no triangle. The other sets all pass: $6 + 9 = 15 > 14$, $7 + 9 = 16 > 15$, and $5 + 9 = 14 > 13$.`,
      },
      {
        question: r`Straight roads join three towns that do not lie on one line. Town A is 13 miles from town B, and town B is 5 miles from town C. Which of the following can NOT be the distance from A to C?`,
        options: [r`9 miles`, r`12 miles`, r`18 miles`, r`17 miles`],
        correctAnswer: 2,
        explanation: r`The distance from A to C must be between $13 - 5 = 8$ and $13 + 5 = 18$ miles, not including either, because the towns are not on one line. 18 miles is the endpoint, so it is impossible. 9, 12 and 17 miles all lie inside the range.`,
      },
      {
        question: r`A triangle has sides of $x$, $x + 3$ and 11. What is the smallest possible whole-number value of $x$?`,
        options: [r`4`, r`9`, r`14`, r`5`],
        correctAnswer: 3,
        explanation: r`The two shorter sides must add to more than 11 (for small $x$, 11 is the longest): $2x + 3 > 11$, so $x > 4$, and the smallest whole number is 5. 4 is the endpoint, which lies flat. 9 comes from $x + 3 > 11$ alone, and 14 is $11 + 3$.`,
      },
    ],
  },
  [r`A right triangle has hypotenuse 25 and one leg 7. Do you add or subtract the squares, and what is the other leg?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A ship sails 20 miles due east and then 48 miles due north. How far is it, in a straight line, from where it started, in miles?`,
        options: [r`68`, r`44`, r`28`, r`52`],
        correctAnswer: 3,
        explanation: r`The two legs of the trip are the legs of a right triangle, so add the squares: $400 + 2304 = 2704$, and $\sqrt{2704} = 52$ (a 5-12-13 triangle times 4). 68 adds the legs without squaring, and 28 subtracts them. 44 subtracts the squares, $\sqrt{1904} \approx 44$, which treats 48 as the hypotenuse.`,
      },
      {
        question: r`A straight ramp is 2.5 meters long and covers a horizontal distance of 2 meters. How high does the ramp rise, in centimeters?`,
        options: [r`150`, r`50`, r`320`, r`1.5`],
        correctAnswer: 0,
        explanation: r`The ramp is the hypotenuse, so subtract: $2.5^2 - 2^2 = 6.25 - 4 = 2.25$, and $\sqrt{2.25} = 1.5$ meters, which is 150 centimeters. 1.5 forgets to convert to centimeters. 320 adds the squares ($\sqrt{10.25} \approx 3.2$ m), and 50 subtracts the lengths.`,
      },
      {
        question: r`On a grid, a robot rolls 4 units to the right and then 6 units up. How far is it from its starting point in a straight line?`,
        options: [r`$2\sqrt{5}$`, r`$2\sqrt{13}$`, r`$10$`, r`$52$`],
        correctAnswer: 1,
        explanation: r`The two moves are the legs of a right triangle, so add the squares: $16 + 36 = 52$, and $\sqrt{52} = 2\sqrt{13}$. 52 forgets the square root, and 10 adds the legs. $2\sqrt{5}$ subtracts the squares ($\sqrt{20}$), which would be right only if 6 were the hypotenuse.`,
      },
      {
        question: r`A right triangle has a hypotenuse of 12 and one leg of 6. What is the length of the other leg?`,
        options: [r`$6\sqrt{5}$`, r`$6$`, r`$6\sqrt{3}$`, r`$108$`],
        correctAnswer: 2,
        explanation: r`The hypotenuse is given, so subtract: $144 - 36 = 108$, and $\sqrt{108} = 6\sqrt{3}$. $6\sqrt{5}$ adds the squares ($\sqrt{180}$), treating 12 as a leg. 108 forgets the square root, and 6 assumes the legs are equal.`,
      },
      {
        question: r`One leg of a right triangle is 20 and the hypotenuse is 29. What is the area of the triangle?`,
        options: [r`290`, r`420`, r`21`, r`210`],
        correctAnswer: 3,
        explanation: r`Subtract to find the other leg: $841 - 400 = 441$, so it is 21. The area is $\frac{1}{2} \times 20 \times 21 = 210$. 420 forgets the $\frac{1}{2}$, 290 uses the hypotenuse as a leg, and 21 is just the missing leg.`,
      },
      {
        question: r`Both legs of a right triangle are tripled. By what factor does the hypotenuse change?`,
        options: [r`$3$`, r`$9$`, r`$\sqrt{3}$`, r`$6$`],
        correctAnswer: 0,
        explanation: r`With legs $3a$ and $3b$, the hypotenuse is $\sqrt{9a^2 + 9b^2} = 3\sqrt{a^2 + b^2}$, so it triples. 9 is the factor for the squares, $\sqrt{3}$ takes the root of the 3, and 6 adds the two factors of 3.`,
      },
    ],
  },
  [r`Which whole-number right triangles should you know, and do 6, 8 and 11 make a right triangle?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A triangle has sides of 20, 21 and 29. What is the measure of the angle opposite the side of length 29?`,
        options: [r`90°`, r`60°`, r`120°`, r`45°`],
        correctAnswer: 0,
        explanation: r`Test with the longest side as $c$: $400 + 441 = 841 = 29^2$, so the triangle is a right triangle and the right angle is across from the hypotenuse, 29. 60° and 45° are angles from the special right triangles, and 120° assumes the longest side faces an obtuse angle.`,
      },
      {
        question: r`For which value of $k$ are 12, 35 and $k$ the sides of a right triangle with $k$ as the longest side?`,
        options: [r`47`, r`37`, r`23`, r`1,369`],
        correctAnswer: 1,
        explanation: r`$k^2 = 144 + 1225 = 1369$, so $k = 37$. 47 adds the two sides and 23 subtracts them, skipping the squares. 1,369 is $k^2$, which forgets the square root.`,
      },
      {
        question: r`A builder checks four triangular frames by their side lengths. Which frame does NOT have a right angle?`,
        options: [r`15, 20, 25`, r`16, 30, 34`, r`18, 24, 32`, r`14, 48, 50`],
        correctAnswer: 2,
        explanation: r`15-20-25 is 3-4-5 times 5, 16-30-34 is 8-15-17 times 2, and 14-48-50 is 7-24-25 times 2. For 18, 24, 32: $324 + 576 = 900$, not $1024$, so it fails; the triple would need 30, not 32.`,
      },
      {
        question: r`A support cable runs from the top of a 6-meter post to a point on the level ground 2.5 meters from the post's base. How long is the cable, in meters?`,
        options: [r`8.5`, r`3.5`, r`42.25`, r`6.5`],
        correctAnswer: 3,
        explanation: r`The post and the ground distance are the legs, and 2.5-6-6.5 is the 5-12-13 triple halved, so the cable is 6.5 (check: $6.25 + 36 = 42.25 = 6.5^2$). 42.25 forgets the square root. 8.5 adds the legs and 3.5 subtracts them.`,
      },
      {
        question: r`A right triangle has a hypotenuse of 85 and one leg of 40. What is the length of the other leg?`,
        options: [r`75`, r`45`, r`125`, r`94`],
        correctAnswer: 0,
        explanation: r`40-75-85 is the 8-15-17 triple times 5, so the other leg is 75 (check: $7225 - 1600 = 5625 = 75^2$). 45 and 125 subtract or add the lengths without squaring. 94 adds the squares, $\sqrt{8825} \approx 94$, which treats 85 as a leg.`,
      },
      {
        question: r`A right triangle has one side of 6 and another of 8, but you are not told which sides are legs. Which of these could be its third side?`,
        options: [r`$\sqrt{14}$`, r`$2\sqrt{7}$`, r`$\sqrt{2}$`, r`$\sqrt{10}$`],
        correctAnswer: 1,
        explanation: r`If 6 and 8 are the legs, the third side is 10, which is not listed. If 8 is the hypotenuse, the third side is $\sqrt{64 - 36} = \sqrt{28} = 2\sqrt{7}$. $\sqrt{14}$ and $\sqrt{2}$ take roots of the sum and difference of the sides without squaring, and $\sqrt{10}$ takes a second root of 10.`,
      },
    ],
  },
  [r`A 13-foot ladder leans on a wall with its base 5 feet out. The base is pulled out to 12 feet. How far does the top slide down?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A box is 2 feet long, 3 feet wide and 6 feet tall. How long is a straight rod from one bottom corner to the opposite top corner, in feet?`,
        options: [r`$11$`, r`$7$`, r`$\sqrt{13}$`, r`$49$`],
        correctAnswer: 1,
        explanation: r`Chain two right triangles. The bottom diagonal is $\sqrt{4 + 9} = \sqrt{13}$. That diagonal and the 6-foot height are the legs of the second triangle: $\sqrt{13 + 36} = \sqrt{49} = 7$. $\sqrt{13}$ stops after the first triangle, 49 forgets the last root, and 11 adds the three edges.`,
      },
      {
        question: r`A pole 12 meters tall stands on level ground. Two straight wires run from its top to stakes on opposite sides, 5 meters and 9 meters from the base. What is the total length of the two wires, in meters?`,
        options: [r`14`, r`26`, r`28`, r`30`],
        correctAnswer: 2,
        explanation: r`Each wire is the hypotenuse of its own right triangle with the 12-meter pole as a leg: 5-12-13 and 9-12-15. Together they are $13 + 15 = 28$ meters. 14 adds the two ground distances, 26 doubles the shorter wire, and 30 doubles the longer one.`,
      },
      {
        question: r`An isosceles triangle has two sides of 13 and a third side of 10. What is the area of the triangle?`,
        options: [r`65`, r`120`, r`30`, r`60`],
        correctAnswer: 3,
        explanation: r`The altitude to the side of 10 splits the triangle into two right triangles with hypotenuse 13 and leg 5, so the altitude is 12. The area is $\frac{1}{2} \times 10 \times 12 = 60$. 120 forgets the $\frac{1}{2}$, 30 is the area of one half, and 65 uses 13 as the height.`,
      },
      {
        question: r`In a triangle, the altitude to one side is 12, and it divides that side into pieces of 5 and 16. What is the perimeter of the triangle?`,
        options: [r`54`, r`33`, r`46`, r`62`],
        correctAnswer: 0,
        explanation: r`The altitude makes two right triangles: legs 5 and 12 give 13, and legs 16 and 12 give 20. The perimeter is $13 + 20 + 21 = 54$. 33 counts only the two slanted sides, 46 uses the altitude 12 in place of the side 20, and 62 uses 28 (the sum of 16 and 12) for that side.`,
      },
      {
        question: r`A lighthouse is 24 meters tall. Two boats lie due east of it, on the same side. The straight-line distances from the top of the lighthouse to the boats are 25 meters and 26 meters. How far apart are the boats, in meters?`,
        options: [r`1`, r`3`, r`17`, r`10`],
        correctAnswer: 1,
        explanation: r`Each boat makes its own right triangle with the 24-meter height: 7-24-25 puts one boat 7 meters out, and 10-24-26 puts the other 10 meters out. On the same side, they are $10 - 7 = 3$ meters apart. 1 subtracts the slanted distances, 17 places the boats on opposite sides, and 10 is one boat's distance.`,
      },
      {
        question: r`An isosceles trapezoid has parallel sides of 10 and 22, and each of the other two sides is 10. What is the height of the trapezoid?`,
        options: [r`$6$`, r`$12$`, r`$8$`, r`$2\sqrt{34}$`],
        correctAnswer: 2,
        explanation: r`Dropping a height from each end of the shorter side leaves two right triangles at the ends, each with a base of $(22 - 10) \div 2 = 6$ and a hypotenuse of 10. The height is $\sqrt{100 - 36} = 8$. 6 is the base of an end triangle, 12 forgets to split it, and $2\sqrt{34}$ adds the squares.`,
      },
    ],
  },
  [r`A right triangle's shorter leg is 5, and its hypotenuse is 1 more than its longer leg. How do you find the longer leg?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In a right triangle, one leg is 2 longer than the other leg, and the hypotenuse is 2 longer than the longer leg. What is the length of the hypotenuse?`,
        options: [r`8`, r`6`, r`10`, r`12`],
        correctAnswer: 2,
        explanation: r`Let the shorter leg be $x$: $x^2 + (x + 2)^2 = (x + 4)^2$, which simplifies to $x^2 - 4x - 12 = 0$, so $x = 6$. The sides are 6, 8 and 10 (3-4-5 doubled). 6 and 8 are the legs, and 12 adds another 2.`,
      },
      {
        question: r`A wire runs from the top of a 24-foot pole to a stake in the level ground. The wire is 18 feet longer than the distance from the stake to the pole's base. How far is the stake from the base, in feet?`,
        options: [r`25`, r`6`, r`18`, r`7`],
        correctAnswer: 3,
        explanation: r`Let the distance be $s$, so the wire is $s + 18$: $s^2 + 576 = (s + 18)^2 = s^2 + 36s + 324$, so $36s = 252$ and $s = 7$. The triangle is 7-24-25, so 25 is the wire. 6 is $24 - 18$, and 18 is the difference itself.`,
      },
      {
        question: r`A rectangle has a width of 10 inches, and its diagonal is 2 inches longer than its length. What is the area of the rectangle, in square inches?`,
        options: [r`240`, r`260`, r`120`, r`34`],
        correctAnswer: 0,
        explanation: r`Let the length be $l$: $l^2 + 100 = (l + 2)^2 = l^2 + 4l + 4$, so $4l = 96$ and $l = 24$ (diagonal 26). The area is $10 \times 24 = 240$. 260 multiplies the width by the diagonal, 120 takes half as if it were a triangle, and 34 adds width and length.`,
      },
      {
        question: r`A guy rope runs from the top of a vertical tent pole to a stake 12 feet from the base of the pole. The rope is 8 feet longer than the pole. How tall is the pole, in feet?`,
        options: [r`13`, r`5`, r`4`, r`20`],
        correctAnswer: 1,
        explanation: r`Let the pole be $h$: $h^2 + 144 = (h + 8)^2 = h^2 + 16h + 64$, so $16h = 80$ and $h = 5$. The rope is 13 feet (5-12-13). 13 is the rope, 4 is $12 - 8$, and 20 is $12 + 8$.`,
      },
      {
        question: r`The two legs of a right triangle differ by 7, and the hypotenuse is 13. What is the area of the triangle?`,
        options: [r`60`, r`65`, r`30`, r`78`],
        correctAnswer: 2,
        explanation: r`Let the shorter leg be $x$: $x^2 + (x + 7)^2 = 169$, so $x^2 + 7x - 60 = 0$ and $x = 5$. The legs are 5 and 12, and the area is $\frac{1}{2} \times 5 \times 12 = 30$. 60 forgets the $\frac{1}{2}$, 65 multiplies 5 by the hypotenuse, and 78 is half of 12 times 13.`,
      },
      {
        question: r`A triangular sail with a right angle has a perimeter of 30 feet, and its longest edge is 13 feet. How long is the longer of its two other edges, in feet?`,
        options: [r`5`, r`8.5`, r`17`, r`12`],
        correctAnswer: 3,
        explanation: r`The legs add to $30 - 13 = 17$. Try the triples: 5 and 12 add to 17 and $25 + 144 = 169 = 13^2$, so the longer leg is 12. 5 is the shorter leg, 8.5 splits 17 equally, and 17 is the sum of both legs.`,
      },
    ],
  },
  [r`What are the sides of a 45°-45°-90° triangle? Find the hypotenuse when a leg is 6, and the leg when the hypotenuse is 10.`]: {
    kind: 'calc',
    more: [
      {
        question: r`A square garden has sides of 9 meters. How long is a straight path from one corner to the opposite corner, in meters?`,
        options: [r`$9\sqrt{3}$`, r`$18$`, r`$81$`, r`$9\sqrt{2}$`],
        correctAnswer: 3,
        explanation: r`The diagonal cuts the square into two 45°-45°-90° triangles, so it is a side times $\sqrt{2}$: $9\sqrt{2}$, about 12.7. $9\sqrt{3}$ uses the 30°-60°-90° multiplier, 18 doubles the side, and 81 is the area.`,
      },
      {
        question: r`The diagonal of a square tile is 10 centimeters. What is the perimeter of the tile, in centimeters?`,
        options: [r`$20\sqrt{2}$`, r`$40\sqrt{2}$`, r`$20$`, r`$40$`],
        correctAnswer: 0,
        explanation: r`Going backward from the diagonal, divide: each side is $\frac{10}{\sqrt{2}} = 5\sqrt{2}$, and the perimeter is $4 \times 5\sqrt{2} = 20\sqrt{2}$. $40\sqrt{2}$ multiplies by $\sqrt{2}$ instead of dividing. 40 uses the diagonal as a side, and 20 halves the diagonal for each side.`,
      },
      {
        question: r`A square window has a diagonal of $3\sqrt{2}$ feet. What is the perimeter of the window, in inches?`,
        options: [r`12`, r`144`, r`36`, r`288`],
        correctAnswer: 1,
        explanation: r`The side is the diagonal divided by $\sqrt{2}$: 3 feet, or 36 inches. The perimeter is $4 \times 36 = 144$ inches. 12 is the perimeter in feet, 36 is one side, and 288 multiplies the diagonal by $\sqrt{2}$ to get a 6-foot side.`,
      },
      {
        question: r`Each leg of a 45°-45°-90° triangle is 5. What is the perimeter of the triangle?`,
        options: [r`$10 + 5\sqrt{3}$`, r`$15\sqrt{2}$`, r`$10 + 5\sqrt{2}$`, r`$5 + 10\sqrt{2}$`],
        correctAnswer: 2,
        explanation: r`The hypotenuse is $5\sqrt{2}$, so the perimeter is $5 + 5 + 5\sqrt{2} = 10 + 5\sqrt{2}$. $10 + 5\sqrt{3}$ uses the wrong multiplier. $15\sqrt{2}$ puts $\sqrt{2}$ on every side, and $5 + 10\sqrt{2}$ puts it on a leg too.`,
      },
      {
        question: r`A right triangle has a 45° angle and a hypotenuse of $7\sqrt{2}$. What is the length of each leg?`,
        options: [r`$14$`, r`$49$`, r`$\sqrt{7}$`, r`$7$`],
        correctAnswer: 3,
        explanation: r`In a 45°-45°-90° triangle the hypotenuse is a leg times $\sqrt{2}$, so going backward, divide: $\frac{7\sqrt{2}}{\sqrt{2}} = 7$. 14 multiplies by $\sqrt{2}$ instead of dividing. 49 squares the leg, and $\sqrt{7}$ takes a root of the leg.`,
      },
      {
        question: r`A kite string 50 meters long is pulled straight and makes a 45° angle with the level ground. To the nearest meter, how high is the kite above the point where the string is held at ground level?`,
        options: [r`35`, r`71`, r`25`, r`43`],
        correctAnswer: 0,
        explanation: r`The string is the hypotenuse of a 45°-45°-90° triangle, so the height is a leg: $50 \div \sqrt{2} \approx 35.4$, about 35 meters. 71 multiplies by $\sqrt{2}$ instead of dividing, 25 halves the string, and 43 uses the 30°-60°-90° factor $\frac{\sqrt{3}}{2}$.`,
      },
    ],
  },
  [r`What are the sides of a 30°-60°-90° triangle, and which side do you find first? Find the other sides when the leg across from 60° is 12.`]: {
    kind: 'calc',
    more: [
      {
        question: r`A kite string is pulled straight and makes a 60° angle with the level ground. The kite is 30 meters above the ground. How long is the string, in meters?`,
        options: [r`$20\sqrt{3}$`, r`$10\sqrt{3}$`, r`$30\sqrt{3}$`, r`$60$`],
        correctAnswer: 0,
        explanation: r`The height is across from the 60° angle, so it is the long leg. Find the short leg first: $\frac{30}{\sqrt{3}} = 10\sqrt{3}$, and the string (hypotenuse) is double, $20\sqrt{3}$. $10\sqrt{3}$ is the short leg, $30\sqrt{3}$ multiplies by $\sqrt{3}$, and 60 doubles the long leg.`,
      },
      {
        question: r`An equilateral triangle has sides of 6. What is its area?`,
        options: [r`$18\sqrt{3}$`, r`$9\sqrt{3}$`, r`$18$`, r`$9\sqrt{2}$`],
        correctAnswer: 1,
        explanation: r`The altitude is the long leg of a 30°-60°-90° triangle whose short leg is half a side, 3, so it is $3\sqrt{3}$. The area is $\frac{1}{2} \times 6 \times 3\sqrt{3} = 9\sqrt{3}$. $18\sqrt{3}$ forgets the $\frac{1}{2}$, 18 uses a side as the height, and $9\sqrt{2}$ uses the 45°-45°-90° pattern.`,
      },
      {
        question: r`The hypotenuse of a 30°-60°-90° triangle is 18. What is the perimeter of the triangle?`,
        options: [r`$27 + 18\sqrt{3}$`, r`$54 + 18\sqrt{3}$`, r`$27 + 9\sqrt{3}$`, r`$27 + 9\sqrt{2}$`],
        correctAnswer: 2,
        explanation: r`The short leg is half the hypotenuse, 9, and the long leg is $9\sqrt{3}$, so the perimeter is $18 + 9 + 9\sqrt{3} = 27 + 9\sqrt{3}$. $27 + 18\sqrt{3}$ multiplies the hypotenuse by $\sqrt{3}$. $54 + 18\sqrt{3}$ treats 18 as the short leg, and $27 + 9\sqrt{2}$ uses the wrong multiplier.`,
      },
      {
        question: r`An equilateral triangle has a perimeter of 36. What is the length of its altitude?`,
        options: [r`$12\sqrt{3}$`, r`$6\sqrt{2}$`, r`$12$`, r`$6\sqrt{3}$`],
        correctAnswer: 3,
        explanation: r`Each side is 12, so half a side, 6, is the short leg, and the altitude is the long leg, $6\sqrt{3}$. $12\sqrt{3}$ uses the whole side as the short leg, $6\sqrt{2}$ uses the 45°-45°-90° multiplier, and 12 assumes the altitude equals a side.`,
      },
      {
        question: r`A regular hexagon with sides of 4 is made of six equilateral triangles that meet at its center. What is the distance between two opposite sides of the hexagon?`,
        options: [r`$4\sqrt{3}$`, r`$8$`, r`$2\sqrt{3}$`, r`$8\sqrt{3}$`],
        correctAnswer: 0,
        explanation: r`The distance is two altitudes of the equilateral triangles. Each altitude has short leg 2 (half a side), so it is $2\sqrt{3}$, and two of them make $4\sqrt{3}$. $2\sqrt{3}$ is one altitude, 8 is the distance between opposite corners, and $8\sqrt{3}$ uses the whole side as the short leg.`,
      },
      {
        question: r`In triangle ABC, angle C is a right angle, angle A measures 30°, and $BC = 7$. What is the length of AB?`,
        options: [r`$7\sqrt{3}$`, r`$14$`, r`$3.5$`, r`$7$`],
        correctAnswer: 1,
        explanation: r`BC is across from the 30° angle, so it is the short leg, and the hypotenuse AB is double: 14. $7\sqrt{3}$ is AC, the leg across from 60°. 3.5 halves BC as if it were the hypotenuse, and 7 assumes AB equals BC.`,
      },
    ],
  },
  [r`A 5-foot post casts a 3-foot shadow, and at the same time a tree casts a 21-foot shadow. How tall is the tree, and what is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`On a map, a triangular park has sides of 3 cm, 4 cm and 6 cm. The park's real shortest side is 150 meters. What is the real perimeter of the park, in meters?`,
        options: [r`454`, r`650`, r`300`, r`1,950`],
        correctAnswer: 1,
        explanation: r`The scale factor is $150 \div 3 = 50$, so the real perimeter is $(3 + 4 + 6) \times 50 = 650$ meters. 454 adds 147 to each side instead of multiplying. 300 is only the longest side, and 1,950 multiplies the map perimeter by 150.`,
      },
      {
        question: r`A right triangle has legs of 6 and 8. A similar right triangle has a hypotenuse of 25. What is its longer leg?`,
        options: [r`23`, r`15`, r`20`, r`12.5`],
        correctAnswer: 2,
        explanation: r`The first triangle's hypotenuse is 10, so the scale factor is $25 \div 10 = 2.5$, and the longer leg is $8 \times 2.5 = 20$. 23 adds the 15-unit change to 8. 15 is the shorter leg, $6 \times 2.5$, and 12.5 is half the hypotenuse.`,
      },
      {
        question: r`A person whose eyes are 1.6 meters above the ground stands 2 meters from a mirror lying flat on the ground and sees the top of a building in it. The mirror is 30 meters from the building, and the two right triangles formed are similar. How tall is the building, in meters?`,
        options: [r`37.5`, r`29.6`, r`48`, r`24`],
        correctAnswer: 3,
        explanation: r`Match the sides: $\frac{h}{30} = \frac{1.6}{2}$, so $h = 30 \times 0.8 = 24$ meters. 37.5 flips one ratio. 29.6 adds the 28-meter change in distance to 1.6, and 48 multiplies 1.6 by 30 without dividing by 2.`,
      },
      {
        question: r`Two straight braces, AE and BD, cross at point C, and AB is parallel to DE. If $AC = 4$, $CE = 10$ and $BD = 21$, what is BC?`,
        options: [r`6`, r`15`, r`8.4`, r`10.5`],
        correctAnswer: 0,
        explanation: r`The vertical angles at C and the alternate interior angles make triangle ABC similar to triangle EDC with scale factor $10 \div 4 = 2.5$. So $CD = 2.5 \times BC$ and $BC + 2.5BC = 21$, which gives $BC = 6$. 15 is CD, 10.5 halves BD, and 8.4 is $21 \times \frac{4}{10}$.`,
      },
      {
        question: r`Two similar triangles have perimeters of 24 and 60. The shortest side of the larger triangle is 10. What is the shortest side of the smaller triangle?`,
        options: [r`25`, r`4`, r`5`, r`36`],
        correctAnswer: 1,
        explanation: r`The perimeters grow by the scale factor $60 \div 24 = 2.5$, so the smaller side is $10 \div 2.5 = 4$. 25 multiplies by 2.5 instead of dividing. 5 halves 10, and 36 is the difference of the perimeters.`,
      },
      {
        question: r`A triangular sail has sides of 5 feet, 12 feet and 13 feet. A similar sail has a perimeter of 120 feet. What is its longest side, in feet?`,
        options: [r`43`, r`40`, r`52`, r`48`],
        correctAnswer: 2,
        explanation: r`The first perimeter is 30, so the scale factor is $120 \div 30 = 4$ and the longest side is $13 \times 4 = 52$. 43 adds 30 to each side, which is not proportional. 40 splits 120 into three equal sides, and 48 is the middle side.`,
      },
    ],
  },
  [r`In triangle ABC, D is on AB and E is on AC with DE parallel to BC. If $AD = 4$, $DB = 8$ and $DE = 5$, what is BC?`]: {
    kind: 'calc',
    more: [
      {
        question: r`At night, a man 6 feet tall stands 8 feet from a streetlight on level ground, and the light makes his shadow 4 feet long. How high is the light, in feet?`,
        options: [r`12`, r`10`, r`18`, r`24`],
        correctAnswer: 2,
        explanation: r`The small triangle (man and shadow) is similar to the large one (light pole and the whole distance to the tip of the shadow, $8 + 4 = 12$). So $\frac{h}{12} = \frac{6}{4}$ and $h = 18$. 12 uses the 8-foot piece instead of the whole base, 10 adds his height and the shadow, and 24 multiplies 6 by 4.`,
      },
      {
        question: r`A straight ramp starts at ground level. A vertical post 3 feet tall supports it at a point 8 feet (horizontally) from the bottom end. The top end is 20 feet (horizontally) from the bottom end. How high is the top end, in feet?`,
        options: [r`4.5`, r`15`, r`12`, r`7.5`],
        correctAnswer: 3,
        explanation: r`The triangle at the post is similar to the whole triangle, and both are measured from the bottom end: $\frac{h}{20} = \frac{3}{8}$, so $h = 7.5$. 4.5 compares with the leftover 12 feet instead of the whole 20. 15 adds 12 to 3, and 12 is the leftover distance.`,
      },
      {
        question: r`In triangle ABC, $AB = 15$, $AC = 20$ and $BC = 25$. Point D is on AB with $AD = 5$, and DE is parallel to BC with E on AC. What is the perimeter of triangle ADE?`,
        options: [r`20`, r`30`, r`60`, r`40`],
        correctAnswer: 0,
        explanation: r`Compare AD with the whole side AB: the scale factor is $5 \div 15 = \frac{1}{3}$, so the perimeter is $60 \times \frac{1}{3} = 20$. 30 uses $\frac{5}{10}$, the ratio of the pieces. 60 is the big triangle's perimeter, and 40 uses $\frac{2}{3}$.`,
      },
      {
        question: r`In triangle ABC, D is on AB and E is on AC with DE parallel to BC. If $DE = 6$, $BC = 15$ and $AB = 20$, what is DB?`,
        options: [r`8`, r`12`, r`9`, r`50`],
        correctAnswer: 1,
        explanation: r`The scale factor is $6 \div 15 = \frac{2}{5}$, so $AD = 20 \times \frac{2}{5} = 8$, and the rest of the side is $DB = 20 - 8 = 12$. 8 is AD. 9 subtracts 6 from 15, and 50 flips the ratio.`,
      },
      {
        question: r`A roof's cross-section is a triangle with a horizontal base of 24 feet and a peak 9 feet above the base. A horizontal beam joins the two slanted sides 3 feet below the peak. How long is the beam, in feet?`,
        options: [r`16`, r`18`, r`8`, r`21`],
        correctAnswer: 2,
        explanation: r`The triangle above the beam is similar to the whole cross-section, and its height is 3 of the whole 9 feet, so the beam is $24 \times \frac{3}{9} = 8$ feet. 16 uses the 6 feet below the beam. 18 subtracts 6 from 24, and 21 subtracts 3.`,
      },
      {
        question: r`A surveyor lying on the ground looks past the top of a 2-meter post 5 meters away and sees the top of a building exactly in line. The building is 60 meters from the surveyor. How tall is the building, in meters?`,
        options: [r`22`, r`150`, r`57`, r`24`],
        correctAnswer: 3,
        explanation: r`The small triangle (post) and large triangle (building) share the angle at the surveyor, so $\frac{h}{60} = \frac{2}{5}$ and $h = 24$. 22 uses the 55 meters between the post and the building. 150 flips the ratio, and 57 adds 55 to 2.`,
      },
    ],
  },
  [r`What do the interior and the exterior angles of a polygon add to? How many sides does a regular polygon with 144° interior angles have?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The interior angles of a polygon add to 1,800°. How many sides does the polygon have?`,
        options: [r`10`, r`5`, r`14`, r`12`],
        correctAnswer: 3,
        explanation: r`$(n - 2) \times 180 = 1800$, so $n - 2 = 10$ and $n = 12$. 10 forgets to add the 2 back. 5 divides by 360, and 14 adds 2 twice.`,
      },
      {
        question: r`A coin is shaped like a 24-sided figure with equal sides and equal angles. If one side is extended past a corner, what angle does the extension make with the next side?`,
        options: [r`15°`, r`165°`, r`7.5°`, r`172.5°`],
        correctAnswer: 0,
        explanation: r`That angle is an exterior angle, and the exterior angles always add to 360°, so each is $360 \div 24 = 15^\circ$. 165° is each interior angle. 7.5° divides 180 instead of 360, and 172.5° is 180 minus that.`,
      },
      {
        question: r`The four angles of a quadrilateral measure $x^\circ$, $(2x)^\circ$, $(3x)^\circ$ and $(4x)^\circ$. What is the measure of the largest angle?`,
        options: [r`36°`, r`144°`, r`72°`, r`108°`],
        correctAnswer: 1,
        explanation: r`A quadrilateral's angles add to $(4 - 2) \times 180 = 360^\circ$: $10x = 360$, so $x = 36$ and the largest angle is 144°. 36° is the smallest angle, 108° is the $(3x)^\circ$ angle, and 72° uses a total of 180°.`,
      },
      {
        question: r`Each interior angle of a regular polygon is 3 times each exterior angle. How many sides does the polygon have?`,
        options: [r`45`, r`135`, r`8`, r`6`],
        correctAnswer: 2,
        explanation: r`An interior and an exterior angle add to 180°, so $e + 3e = 180$ and $e = 45^\circ$. The exterior angles add to 360°, so there are $360 \div 45 = 8$ sides. 45 and 135 are the angle measures, and 6 uses $180 \div 3 = 60$ as the exterior angle.`,
      },
      {
        question: r`A floor tile is a regular hexagon ABCDEF. Two straight cuts run from corner A to corners C and E. What angle do the two cuts make at A?`,
        options: [r`30°`, r`120°`, r`90°`, r`60°`],
        correctAnswer: 3,
        explanation: r`Each interior angle is $720 \div 6 = 120^\circ$. Triangles ABC and AFE are isosceles with a 120° top angle, so angles BAC and FAE are each 30°. Angle CAE is $120 - 30 - 30 = 60^\circ$. 30° is angle BAC, 120° is the whole angle at A, and 90° removes only one 30° piece.`,
      },
      {
        question: r`A polygon has 15 sides. What is the sum of its exterior angles, one at each vertex?`,
        options: [r`360°`, r`2,340°`, r`24°`, r`2,700°`],
        correctAnswer: 0,
        explanation: r`The exterior angles of any polygon add to 360°, whatever the number of sides. 2,340° is the interior sum, $13 \times 180$. 24° is each exterior angle of a regular 15-sided polygon, and 2,700° is $15 \times 180$.`,
      },
    ],
  },
  [r`In parallelogram ABCD, angle A is $(3x + 10)^\circ$ and angle B is $(2x + 20)^\circ$. Equal or add to 180, and what is angle A?`]: {
    kind: 'calc',
    more: [
      {
        question: r`One base angle of an isosceles trapezoid measures 68°. What is the measure of the largest angle of the trapezoid?`,
        options: [r`112°`, r`68°`, r`22°`, r`136°`],
        correctAnswer: 0,
        explanation: r`The two angles along each non-parallel side add to 180°, so the other angle on that side is 112°. In an isosceles trapezoid each pair of base angles is equal, so the angles are 68°, 68°, 112° and 112°. 22° uses 90°, and 136° doubles 68°.`,
      },
      {
        question: r`A rectangular window ABCD has two diagonal wires, AC and BD, crossing at E. Wire AC makes a 25° angle with the top edge AB. What angle do the wires make at E on the side facing AB (angle AEB)?`,
        options: [r`50°`, r`130°`, r`65°`, r`155°`],
        correctAnswer: 1,
        explanation: r`The diagonals of a rectangle are equal and cut each other in half, so $EA = EB$ and angle EBA is also 25°. Then angle AEB is $180 - 25 - 25 = 130^\circ$. 50° adds the two base angles, 65° is angle EAD, and 155° subtracts only one 25° angle.`,
      },
      {
        question: r`The diagonals of parallelogram ABCD meet at E. If $AE = 2x + 1$ and $EC = 3x - 4$, what is the length of AC?`,
        options: [r`11`, r`5`, r`22`, r`44`],
        correctAnswer: 2,
        explanation: r`The diagonals of a parallelogram cut each other in half, so $AE = EC$: $2x + 1 = 3x - 4$ and $x = 5$. Each half is 11, so AC is 22. 11 is only AE, 5 is $x$, and 44 doubles AC.`,
      },
      {
        question: r`A garden bed is a trapezoid ABCD whose sides AB and CD are parallel. The corner angle at A is 72° and the corner angle at C is 115°. What is the corner angle at B?`,
        options: [r`108°`, r`72°`, r`115°`, r`65°`],
        correctAnswer: 3,
        explanation: r`Angles B and C lie along side BC, between the parallel sides, so they add to 180°: angle B is $180 - 115 = 65^\circ$. 108° is angle D, the partner of angle A. 72° and 115° copy the given angles as if opposite angles were equal, which holds only in a parallelogram.`,
      },
      {
        question: r`In a parallelogram, one angle is 40° larger than another. What is the measure of the smaller angle?`,
        options: [r`70°`, r`110°`, r`160°`, r`140°`],
        correctAnswer: 0,
        explanation: r`Unequal angles of a parallelogram are neighbors, so they add to 180°: $x + (x + 40) = 180$ and $x = 70^\circ$. 110° is the larger angle, 160° uses a total of 360°, and 140° is $180 - 40$.`,
      },
      {
        question: r`In parallelogram ABCD, diagonal AC makes a 40° angle with side AB and a 30° angle with side AD. What is the measure of angle ABC?`,
        options: [r`70°`, r`110°`, r`140°`, r`40°`],
        correctAnswer: 1,
        explanation: r`Angle A is the sum of the two pieces, $40 + 30 = 70^\circ$. Angle B is A's neighbor, so it is $180 - 70 = 110^\circ$. 70° is angle A and also angle C, 140° doubles it, and 40° is one piece.`,
      },
    ],
  },
}
