import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-circles-area-volume-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`A trapezoid has parallel sides 9 and 15, slanted sides 5 and 5, and height 4. What is its area, and what is the trap?`]: {
    question: r`A floor tile is shaped like a rhombus with every side 10 centimeters long. The perpendicular distance between two opposite sides is 6 centimeters. What is the area of the tile, in square centimeters?`,
    options: [r`60`, r`100`, r`30`, r`40`],
    correctAnswer: 0,
    explanation: r`A rhombus is a parallelogram, so its area is base times perpendicular height: $10 \times 6 = 60$. The value 100 uses a slanted side, 10, as the height. 30 halves the product as if the tile were a triangle, and 40 is the perimeter.`,
  },
  [r`A right triangle has hypotenuse 25 and one leg 7. What is its area, and which side can never be the height?`]: {
    question: r`A rectangular TV screen has a diagonal of 26 inches and a height of 10 inches. What is the area of the screen, in square inches?`,
    options: [r`260`, r`240`, r`120`, r`68`],
    correctAnswer: 1,
    explanation: r`The diagonal is the hypotenuse of a right triangle whose legs are the sides, so the width is $\sqrt{26^2 - 10^2} = \sqrt{576} = 24$ and the area is $24 \times 10 = 240$. The value 260 uses the diagonal as a side, 120 halves the area as if the screen were a triangle, and 68 is the perimeter, $2(24 + 10)$.`,
  },
  [r`How many 6-inch square tiles cover a 9-foot by 12-foot floor, and how many square inches are in one square foot?`]: {
    question: r`A rectangular room is 30 feet by 36 feet. Carpet for the room is sold by the square yard. How many square yards of carpet cover the floor exactly?`,
    options: [r`360`, r`1,080`, r`120`, r`3,240`],
    correctAnswer: 2,
    explanation: r`The floor is $30 \times 36 = 1{,}080$ square feet, and one square yard is $3 \times 3 = 9$ square feet, so the floor is $1{,}080 \div 9 = 120$ square yards (or $10 \times 12$ yards). Dividing by 3 instead of 9 gives 360, 1,080 is the area in square feet, and 3,240 multiplies by 3 instead of dividing.`,
  },
  [r`A 20-foot by 30-foot pool has a deck 4 feet wide all the way around. What is the area of the deck, and what is the trap?`]: {
    question: r`A rectangular yard is 40 feet by 25 feet. A sidewalk 3 feet wide runs along the INSIDE of the yard's whole boundary. What is the area of the sidewalk, in square feet?`,
    options: [r`186`, r`390`, r`646`, r`354`],
    correctAnswer: 3,
    explanation: r`The sidewalk takes 3 feet off both ends of each dimension, so the grass inside is $34 \times 19 = 646$, and the sidewalk is $1{,}000 - 646 = 354$. The value 646 is the inner grass, not the sidewalk. Taking 3 off only once ($37 \times 22 = 814$) gives 186, and multiplying the perimeter, 130, by 3 gives 390, which counts the four corners twice.`,
  },
  [r`A 12-by-8 rectangle has a semicircle attached on one 8-unit side. What is the perimeter of the figure?`]: {
    question: r`A sign is a square with sides of 8 inches, with an equilateral triangle with sides of 8 inches attached along its top edge. What is the perimeter of the sign, in inches?`,
    options: [r`48`, r`40`, r`56`, r`32`],
    correctAnswer: 1,
    explanation: r`Trace the outside edge only: three sides of the square, 24, plus the two free sides of the triangle, 16, for 40. The shared top edge is inside the figure. Counting it once gives 48, adding the two full perimeters gives 56, and 32 is the square alone.`,
  },
  [r`A circular rug has a circumference of $14\pi$ feet. What is its area, and what is the trap?`]: {
    question: r`The top of a round table has an area of $36\pi$ square feet. What is the diameter of the tabletop, in feet?`,
    options: [r`6`, r`18`, r`36`, r`12`],
    correctAnswer: 3,
    explanation: r`From $\pi r^2 = 36\pi$, the radius is 6, so the diameter is 12. The value 6 stops at the radius. 18 halves 36 instead of taking its square root, and 36 treats the area number as a length.`,
  },
  [r`A circle has radius 9 and a central angle of 80°. What are the arc length and the sector area?`]: {
    question: r`The minute hand of a clock is 6 inches long. How far does the tip of the minute hand travel in 20 minutes, in inches?`,
    options: [r`$4\pi$`, r`$12\pi$`, r`$2\pi$`, r`$8\pi$`],
    correctAnswer: 0,
    explanation: r`In 20 minutes the hand turns $\frac{20}{60} = \frac{1}{3}$ of a full circle, and the tip travels an arc: $\frac{1}{3}(2\pi \cdot 6) = 4\pi$. The value $12\pi$ applies the fraction to the area, $36\pi$, which gives the sector swept, not a distance. $2\pi$ leaves the 2 out of $2\pi r$, and $8\pi$ is the remaining 40 minutes of the circle.`,
  },
  [r`A circle inside a square touches all four sides; a square inside a circle has its corners on the circle. Which length is the circle's diameter in each?`]: {
    question: r`A circle is drawn inside a square so that it touches all four sides. The square has a perimeter of 40 centimeters. What is the area of the circle, in square centimeters?`,
    options: [r`$100\pi$`, r`$50\pi$`, r`$25\pi$`, r`$10\pi$`],
    correctAnswer: 2,
    explanation: r`The square's side is 10, and the side equals the circle's diameter, so the radius is 5 and the area is $25\pi$. Using the side 10 as the radius gives $100\pi$. $50\pi$ treats the square's diagonal as the diameter, which is the rule for a square inside a circle, and $10\pi$ is the circumference.`,
  },
  [r`An inscribed angle measures 35°. What arc does it cut off, and what happens when one side of an inscribed triangle is a diameter?`]: {
    question: r`Points A, B, C and D lie on a circle, and B and C lie on the same side of chord AD. Angle ABD measures $(3x + 10)°$ and angle ACD measures $(5x - 14)°$. What is the measure of angle ABD?`,
    options: [r`12°`, r`92°`, r`23°`, r`46°`],
    correctAnswer: 3,
    explanation: r`Both angles are inscribed angles that cut off the same arc AD, and each is half that arc, so they are equal: $3x + 10 = 5x - 14$ gives $x = 12$ and the angle is $3(12) + 10 = 46°$. The value 12° is $x$, not the angle, 92° is the arc itself, and 23° halves the angle a second time.`,
  },
  [r`In a chord problem and in a tangent problem, where is the right angle and which side is the hypotenuse?`]: {
    question: r`A chord of a circle is 16 units long, and its midpoint is 6 units from the center of the circle. What is the radius of the circle?`,
    options: [r`$10$`, r`$2\sqrt{73}$`, r`$14$`, r`$2\sqrt{7}$`],
    correctAnswer: 0,
    explanation: r`The segment from the center to the chord's midpoint is perpendicular to the chord, so half the chord, 8, and the distance, 6, are legs and the radius is the hypotenuse: $\sqrt{64 + 36} = 10$. Using the whole chord gives $\sqrt{256 + 36} = 2\sqrt{73}$. Adding $8 + 6$ skips the right triangle, and $\sqrt{64 - 36} = 2\sqrt{7}$ treats a leg as the hypotenuse.`,
  },
  [r`What are the center and radius of $(x + 2)^2 + (y - 7)^2 = 48$, and what are the two traps?`]: {
    question: r`In the standard $(x, y)$ coordinate plane, the point $(2, k)$ lies on the circle $(x - 5)^2 + (y + 1)^2 = 25$, and $k > 0$. What is the value of $k$?`,
    options: [r`4`, r`5`, r`3`, r`15`],
    correctAnswer: 2,
    explanation: r`Substitute: $(2 - 5)^2 + (k + 1)^2 = 25$, so $(k + 1)^2 = 16$ and $k + 1 = 4$ (positive, since $k > 0$), giving $k = 3$. The value 4 stops at $k + 1$, and 5 writes $(y - 1)$ instead of $(y + 1)$. 15 subtracts 1 from 16 without taking the square root.`,
  },
  [r`What is the radius of $x^2 + y^2 - 8x + 6y - 11 = 0$, and how do you find it?`]: {
    question: r`On a park map measured in meters, the edge of a round pond follows $x^2 + y^2 - 14x + 2y + 1 = 0$. How many meters long is the edge of the pond?`,
    options: [r`$7\pi$`, r`$14\pi$`, r`$98\pi$`, r`$2\sqrt{51}\pi$`],
    correctAnswer: 1,
    explanation: r`Complete the squares, adding 49 and 1 to both sides: $(x - 7)^2 + (y + 1)^2 = -1 + 49 + 1 = 49$, so $r = 7$ and $C = 2\pi(7) = 14\pi$. $7\pi$ leaves out the 2, and $98\pi$ uses 49, which is $r^2$, as the radius. Moving the $+1$ across without changing its sign gives $r^2 = 51$ and $2\sqrt{51}\pi$.`,
  },
  [r`How do you tell from its equation whether a graph is a circle, an ellipse or a parabola, and how far does $\frac{x^2}{25} + \frac{y^2}{4} = 1$ reach?`]: {
    question: r`A designer needs an oval outline, centered at the origin, that stretches farther up and down than left and right. Which equation gives that shape?`,
    options: [r`$\frac{x^2}{36} + \frac{y^2}{16} = 1$`, r`$\frac{x^2}{36} + \frac{y^2}{36} = 1$`, r`$\frac{x^2}{16} + \frac{y^2}{36} = 1$`, r`$y = \frac{x^2}{16} + 36$`],
    correctAnswer: 2,
    explanation: r`With different denominators under $x^2$ and $y^2$ the graph is an ellipse, and the square roots of the denominators give its reach: $\frac{x^2}{16} + \frac{y^2}{36} = 1$ reaches 4 left and right and 6 up and down, so it is taller than wide. Swapping the denominators gives a wider-than-tall ellipse. Equal denominators make a circle of radius 6, and the equation with only $x$ squared is a parabola.`,
  },
  [r`A full cone with radius 3 and height 8 is poured into an empty cylinder of radius 2. How deep is the water, and what stays the same?`]: {
    question: r`A glass tank is 40 centimeters long, 25 centimeters wide and 50 centimeters tall, and it is partly filled with water. A rock with a volume of 3,000 cubic centimeters is placed in the tank and sinks completely. By how many centimeters does the water level rise?`,
    options: [r`75`, r`1.5`, r`2.4`, r`3`],
    correctAnswer: 3,
    explanation: r`The risen water has the rock's volume, and it is a box with the tank's base, $40 \times 25 = 1{,}000$ square centimeters, so the rise is $3{,}000 \div 1{,}000 = 3$. Dividing by 40 alone gives 75. The values 1.5 and 2.4 divide by the area of a side wall ($40 \times 50$ or $25 \times 50$) instead of the base.`,
  },
  [r`A box is 5 by 4 by 3. What is its surface area, and what is it with no lid?`]: {
    question: r`A closed cylindrical can has a radius of 3 inches and a height of 7 inches. What is the total surface area of the can, in square inches?`,
    options: [r`$42\pi$`, r`$60\pi$`, r`$51\pi$`, r`$63\pi$`],
    correctAnswer: 1,
    explanation: r`The surface is two circles plus the curved side: $2\pi(3)^2 + 2\pi(3)(7) = 18\pi + 42\pi = 60\pi$. The value $42\pi$ is the curved side alone, and $51\pi$ counts only one circle, as for a can with no lid. $63\pi$ is the volume, $\pi(9)(7)$.`,
  },
  [r`Two cans have the same shape, with heights 4 inches and 6 inches. The small can holds 16 ounces. How much does the large can hold?`]: {
    question: r`Two triangles are similar. Their perimeters are 12 inches and 30 inches, and the smaller triangle has an area of 8 square inches. What is the area of the larger triangle, in square inches?`,
    options: [r`50`, r`20`, r`125`, r`26`],
    correctAnswer: 0,
    explanation: r`Perimeters are lengths, so the length factor is $\frac{30}{12} = 2.5$, and areas scale by its square: $8 \times 2.5^2 = 8 \times 6.25 = 50$. Multiplying by 2.5 gives 20, the rule for lengths, and multiplying by $2.5^3$ gives 125, the rule for volumes. 26 adds the difference of the perimeters, 18, to the area.`,
  },
}
