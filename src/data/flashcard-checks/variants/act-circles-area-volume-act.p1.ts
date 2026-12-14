import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-circles-area-volume-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A trapezoid has parallel sides 9 and 15, slanted sides 5 and 5, and height 4. What is its area, and what is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A triangle has a base of 9 centimeters and another side of 13 centimeters, and the angle between them is obtuse. The height to the base, measured perpendicular to the line that contains the base, is 12 centimeters. What is the area of the triangle, in square centimeters?`,
        options: [r`58.5`, r`54`, r`108`, r`78`],
        correctAnswer: 1,
        explanation: r`The area is half the base times the perpendicular height, even when the height falls outside the triangle: $\frac{1}{2}(9)(12) = 54$. Using the slanted 13-centimeter side as the height gives 58.5, and leaving out the $\frac{1}{2}$ gives 108. 78 is $\frac{1}{2}(13)(12)$, but 12 is not perpendicular to the 13-centimeter side.`,
      },
      {
        question: r`A trapezoid has an area of 84 square inches and a height of 7 inches. One of its parallel sides is 10 inches long. How long is the other parallel side, in inches?`,
        options: [r`2`, r`12`, r`24`, r`14`],
        correctAnswer: 3,
        explanation: r`From $\frac{1}{2}(b_1 + b_2)(7) = 84$, the parallel sides add to $\frac{2 \times 84}{7} = 24$, so the other side is $24 - 10 = 14$. Forgetting the $\frac{1}{2}$ gives a sum of 12 and a side of 2. The value 12 stops at $84 \div 7$, and 24 is the sum of both parallel sides.`,
      },
      {
        question: r`A garden shaped like a parallelogram has an area of 96 square meters. Its sides are 12 meters and 10 meters long. What is the perpendicular distance between the two 12-meter sides, in meters?`,
        options: [r`8`, r`9.6`, r`10`, r`16`],
        correctAnswer: 0,
        explanation: r`For a parallelogram, area = base × perpendicular height, so the height to the 12-meter base is $96 \div 12 = 8$. The value 9.6 is $96 \div 10$, the distance between the 10-meter sides. 10 is a slanted side, never the height, and 16 uses the triangle formula, $\frac{1}{2}(12)h = 96$.`,
      },
      {
        question: r`The base of a triangle is doubled and its perpendicular height is tripled. The area of the new triangle is how many times the area of the original triangle?`,
        options: [r`5`, r`3`, r`6`, r`36`],
        correctAnswer: 2,
        explanation: r`The new area is $\frac{1}{2}(2b)(3h) = 6 \cdot \frac{1}{2}bh$, so it is 6 times as large. Adding the two factors gives 5, and 3 applies the $\frac{1}{2}$ of the formula to the factor as well. 36 squares the factor, which would happen only if both lengths were multiplied by 6.`,
      },
      {
        question: r`A triangular field has a base of 30 yards and a perpendicular height of 20 yards. What is the area of the field, in square feet?`,
        options: [r`2,700`, r`900`, r`300`, r`5,400`],
        correctAnswer: 0,
        explanation: r`In feet the base is 90 and the height is 60, so the area is $\frac{1}{2}(90)(60) = 2{,}700$ square feet (equivalently 300 square yards times 9). The value 300 is the area in square yards, and 900 multiplies it by 3 instead of 9. 5,400 converts correctly but leaves out the $\frac{1}{2}$.`,
      },
      {
        question: r`A lot is shaped like a trapezoid with parallel sides of 40 feet and 60 feet. One of its other two sides is perpendicular to both parallel sides and is 15 feet long, and the fourth side is 25 feet long. What is the area of the lot, in square feet?`,
        options: [r`1,250`, r`750`, r`1,500`, r`600`],
        correctAnswer: 1,
        explanation: r`The perpendicular side is the height, so the area is $\frac{1}{2}(40 + 60)(15) = 750$. Using the slanted 25-foot side as the height gives 1,250, and leaving out the $\frac{1}{2}$ gives 1,500. 600 is $40 \times 15$, the rectangle part alone, without the triangle beside it.`,
      },
    ],
  },
  [r`A right triangle has hypotenuse 25 and one leg 7. What is its area, and which side can never be the height?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A rectangular rug has an area of 60 square feet and a length of 12 feet. What is the perimeter of the rug, in feet?`,
        options: [r`17`, r`29`, r`34`, r`48`],
        correctAnswer: 2,
        explanation: r`Find the missing side first: the width is $60 \div 12 = 5$, so the perimeter is $2(12 + 5) = 34$. The value 17 adds one length and one width only, and 29 leaves out one of the widths. 48 treats the rug as a square with every side 12.`,
      },
      {
        question: r`A right triangle has a hypotenuse of 41 meters and one leg of 9 meters. What is the area of the triangle, in square meters?`,
        options: [r`180`, r`360`, r`184.5`, r`820`],
        correctAnswer: 0,
        explanation: r`The other leg is $\sqrt{41^2 - 9^2} = \sqrt{1{,}600} = 40$, and the two legs are the base and height: $\frac{1}{2}(9)(40) = 180$. Leaving out the $\frac{1}{2}$ gives 360. The values 184.5 and 820 use the hypotenuse as a height, $\frac{1}{2}(9)(41)$ and $\frac{1}{2}(40)(41)$, but it is perpendicular to neither leg.`,
      },
      {
        question: r`An isosceles triangle has two sides of 13 inches and a base of 10 inches. What is the area of the triangle, in square inches?`,
        options: [r`65`, r`130`, r`120`, r`60`],
        correctAnswer: 3,
        explanation: r`The height from the top corner meets the base at its midpoint, making a right triangle with hypotenuse 13 and leg 5, so the height is $\sqrt{169 - 25} = 12$ and the area is $\frac{1}{2}(10)(12) = 60$. Using the slanted 13-inch side as the height gives 65, and 130 also drops the $\frac{1}{2}$. 120 uses the correct height but forgets the $\frac{1}{2}$.`,
      },
      {
        question: r`A rectangular phone screen has an area of 48 square inches and a width of 6 inches. How long is its diagonal, in inches?`,
        options: [r`14`, r`10`, r`100`, r`28`],
        correctAnswer: 1,
        explanation: r`The length is $48 \div 6 = 8$, and the diagonal is the hypotenuse of a right triangle with legs 6 and 8: $\sqrt{36 + 64} = 10$. Adding the sides gives 14, and 100 stops before the square root. 28 is the perimeter, $2(6 + 8)$.`,
      },
      {
        question: r`A right triangle has an area of 30 square centimeters, and one of its legs is 5 centimeters long. How long is its hypotenuse, in centimeters?`,
        options: [r`$\sqrt{61}$`, r`$17$`, r`$13$`, r`$12$`],
        correctAnswer: 2,
        explanation: r`From $\frac{1}{2}(5)(b) = 30$, the other leg is 12, so the hypotenuse is $\sqrt{25 + 144} = 13$. The value 12 stops at the missing leg, and 17 adds the legs instead of using the Pythagorean theorem. Forgetting the $\frac{1}{2}$ makes the other leg 6 and gives $\sqrt{61}$.`,
      },
      {
        question: r`A sign is shaped like a right triangle. Its hypotenuse is 5 feet long and one of its legs is 36 inches long. What is the area of the sign, in square inches?`,
        options: [r`1,728`, r`1,080`, r`1,440`, r`864`],
        correctAnswer: 3,
        explanation: r`Convert first: the hypotenuse is 60 inches, so the other leg is $\sqrt{60^2 - 36^2} = \sqrt{2{,}304} = 48$ and the area is $\frac{1}{2}(36)(48) = 864$. Leaving out the $\frac{1}{2}$ gives 1,728. The values 1,080 and 1,440 use the hypotenuse as a height, $\frac{1}{2}(36)(60)$ and $\frac{1}{2}(48)(60)$.`,
      },
    ],
  },
  [r`How many 6-inch square tiles cover a 9-foot by 12-foot floor, and how many square inches are in one square foot?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A sheet of plywood is 4 feet by 8 feet. How many squares measuring 8 inches by 8 inches can be cut from it with no wood left over?`,
        options: [r`48`, r`72`, r`6`, r`4,608`],
        correctAnswer: 1,
        explanation: r`In inches the sheet is 48 by 96, which fits $6 \times 12 = 72$ squares (or $4{,}608 \div 64 = 72$). The value 48 divides 32 square feet by $\frac{2}{3}$ foot, forgetting to square the side of the small square. 6 uses 12 square inches per square foot instead of 144, and 4,608 is the sheet's area in square inches, never divided by 64.`,
      },
      {
        question: r`A rectangular banner is 2 yards long and 30 inches wide. What is the area of the banner, in square feet?`,
        options: [r`180`, r`5`, r`2,160`, r`15`],
        correctAnswer: 3,
        explanation: r`Convert both lengths to feet first: 2 yards is 6 feet and 30 inches is 2.5 feet, so the area is $6 \times 2.5 = 15$ square feet (or $72 \times 30 = 2{,}160$ square inches, divided by 144). 2,160 is the area in square inches. 180 multiplies 6 feet by 30 inches, and 5 treats the 2 yards as 2 feet.`,
      },
      {
        question: r`Sod costs 3 dollars per square yard. How much does it cost to cover a rectangular lawn that measures 24 feet by 18 feet?`,
        options: [r`\$144`, r`\$432`, r`\$1,296`, r`\$48`],
        correctAnswer: 0,
        explanation: r`The lawn is $24 \times 18 = 432$ square feet, which is $432 \div 9 = 48$ square yards, so the cost is $48 \times 3 = 144$ dollars. Dividing by 3 instead of 9 gives 144 square yards and 432 dollars. 1,296 dollars prices each square foot at 3 dollars, and 48 dollars is the number of square yards, never multiplied by the price.`,
      },
      {
        question: r`A square tablecloth has an area of 9 square feet. How long is each side of the tablecloth, in inches?`,
        options: [r`108`, r`3`, r`36`, r`1,296`],
        correctAnswer: 2,
        explanation: r`Each side is $\sqrt{9} = 3$ feet, which is $3 \times 12 = 36$ inches. The value 3 is the side in feet. 108 multiplies the area by 12, and 1,296 is the area in square inches, $9 \times 144$, which is not a length.`,
      },
      {
        question: r`A rectangular poster is 2 meters long and 60 centimeters wide. What is the area of the poster, in square centimeters?`,
        options: [r`1,200`, r`12,000`, r`120`, r`1.2`],
        correctAnswer: 1,
        explanation: r`Convert first: 2 meters is 200 centimeters, so the area is $200 \times 60 = 12{,}000$ square centimeters. 120 multiplies 2 by 60 with the units mixed. 1.2 is the area in square meters, and 1,200 converts it with 1,000 square centimeters per square meter instead of $100 \times 100 = 10{,}000$.`,
      },
      {
        question: r`A rectangular mirror is 2 feet wide and 3 feet tall. How many square inches of glass does the mirror contain?`,
        options: [r`864`, r`72`, r`6`, r`120`],
        correctAnswer: 0,
        explanation: r`In inches the mirror is 24 by 36, so it holds $24 \times 36 = 864$ square inches (6 square feet times 144). Multiplying 6 square feet by 12 gives 72. 6 is the area in square feet, and 120 is the perimeter in inches, $2(24 + 36)$.`,
      },
    ],
  },
  [r`A 20-foot by 30-foot pool has a deck 4 feet wide all the way around. What is the area of the deck, and what is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`An L-shaped patio is made by removing a 4-foot by 5-foot rectangle from one corner of a 12-foot by 9-foot rectangle. What is the area of the patio, in square feet?`,
        options: [r`128`, r`88`, r`42`, r`20`],
        correctAnswer: 1,
        explanation: r`Subtract the hole from the whole: $12 \times 9 - 4 \times 5 = 108 - 20 = 88$. Adding the corner piece instead of removing it gives 128. 42 is the perimeter of the L, $2(12 + 9)$, and 20 is the removed piece alone.`,
      },
      {
        question: r`A square garden 10 meters on a side is surrounded by a path of the same width on all four sides. The garden and the path together cover 196 square meters. How wide is the path, in meters?`,
        options: [r`4`, r`2.4`, r`2`, r`14`],
        correctAnswer: 2,
        explanation: r`The outer square has area 196, so its side is 14. The path adds its width at both ends of the side, so $10 + 2w = 14$ and $w = 2$. The value 4 forgets to split the extra 4 meters between the two ends, and 14 is the outer side. 2.4 divides the path's area, 96, by the garden's perimeter, which leaves out the corners.`,
      },
      {
        question: r`A square 3 inches on a side is cut from each of the four corners of a 20-inch by 14-inch sheet of cardboard. What is the area of the cardboard that remains, in square inches?`,
        options: [r`244`, r`271`, r`268`, r`280`],
        correctAnswer: 0,
        explanation: r`The sheet is $20 \times 14 = 280$, and the four corner squares remove $4 \times 9 = 36$, leaving 244. Removing only one corner square gives 271. 268 subtracts $4 \times 3 = 12$, which forgets to square the 3, and 280 is the whole sheet.`,
      },
      {
        question: r`An 8-foot by 12-foot rectangle is surrounded by a border $x$ feet wide on all four sides. Which expression gives the area of the border alone, in square feet?`,
        options: [r`$40x$`, r`$x^2 + 20x$`, r`$4x^2 + 40x + 96$`, r`$4x^2 + 40x$`],
        correctAnswer: 3,
        explanation: r`The outer rectangle is $(8 + 2x)$ by $(12 + 2x)$, with area $4x^2 + 40x + 96$; subtracting the inner 96 leaves $4x^2 + 40x$. Adding $x$ only once to each dimension gives $x^2 + 20x$. $40x$ multiplies the perimeter by $x$ and misses the four corners, and $4x^2 + 40x + 96$ is the whole outer rectangle.`,
      },
      {
        question: r`A museum gallery measures 12 feet by 15 feet. A display platform is centered in the gallery so that a walkway 18 inches wide remains between the platform and each wall. How many square feet does the platform cover?`,
        options: [r`180`, r`108`, r`141.75`, r`72`],
        correctAnswer: 1,
        explanation: r`18 inches is 1.5 feet, taken off both ends of each dimension, so the platform is $9 \times 12 = 108$ square feet. Taking 1.5 feet off only once gives $10.5 \times 13.5 = 141.75$. 180 is the whole gallery, and 72 is the walkway, $180 - 108$.`,
      },
      {
        question: r`A metal plate is a 10-inch by 6-inch rectangle with a semicircle cut out of one of its 6-inch ends; the diameter of the semicircle is that whole 6-inch end. What is the area of the plate, in square inches?`,
        options: [r`$60 - 9\pi$`, r`$60 + \frac{9\pi}{2}$`, r`$60 - \frac{9\pi}{2}$`, r`$60 - 18\pi$`],
        correctAnswer: 2,
        explanation: r`The semicircle has radius 3, so it removes $\frac{1}{2}\pi(3)^2 = \frac{9\pi}{2}$ from the rectangle's 60. Removing a full circle gives $60 - 9\pi$, and using 6 as the radius gives $60 - 18\pi$. $60 + \frac{9\pi}{2}$ adds the hole instead of subtracting it.`,
      },
    ],
  },
  [r`A 12-by-8 rectangle has a semicircle attached on one 8-unit side. What is the perimeter of the figure?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A 14-by-10 rectangle has a semicircular notch cut into one of its 10-unit sides; the diameter of the notch is that whole side. What is the perimeter of the remaining figure?`,
        options: [r`$48 + 5\pi$`, r`$38 + 10\pi$`, r`$38 - 5\pi$`, r`$38 + 5\pi$`],
        correctAnswer: 3,
        explanation: r`The outside edge is the two 14-unit sides, the uncut 10-unit side, and the curved edge of the notch, half of $2\pi(5)$: $38 + 5\pi$. Counting the removed side gives $48 + 5\pi$, and using a full circle gives $38 + 10\pi$. The notch adds its curve to the boundary, so $38 - 5\pi$ wrongly subtracts it.`,
      },
      {
        question: r`A figure shaped like a staircase has a flat bottom edge 12 units long and a vertical left edge 9 units tall. Its upper right side steps down in three steps, and every corner is a right angle. What is the perimeter of the figure?`,
        options: [r`42`, r`21`, r`108`, r`36`],
        correctAnswer: 0,
        explanation: r`The treads of the steps add up to the 12-unit bottom and the risers add up to the 9-unit left edge, so the perimeter equals that of the enclosing rectangle: $2(12 + 9) = 42$. 21 counts each direction once, and 108 is the area of the enclosing rectangle. 36 replaces the steps with a straight slant of 15.`,
      },
      {
        question: r`An archway outline is made of a flat base 6 feet across, two upright posts of equal height at its ends, and a half-circle arch joining the tops of the posts. The whole outline is $26 + 3\pi$ feet long. How tall is each post, in feet?`,
        options: [r`7`, r`20`, r`10`, r`13`],
        correctAnswer: 2,
        explanation: r`The outline is the base, the two posts and the arc, half of $2\pi(3)$: $6 + 2h + 3\pi = 26 + 3\pi$, so $2h = 20$ and $h = 10$. Adding a 6-foot edge across the tops of the posts, which is not part of the outline, gives $12 + 2h = 26$ and 7. 20 forgets that there are two posts, and 13 halves 26 and ignores the base.`,
      },
      {
        question: r`A figure is a square with sides of 6 units and a semicircle attached outward on each of its four sides, each semicircle having a full side as its diameter. What is the perimeter of the figure?`,
        options: [r`$24 + 12\pi$`, r`$12\pi$`, r`$24\pi$`, r`$6\pi$`],
        correctAnswer: 1,
        explanation: r`Every side of the square is covered, so the outside edge is the four arcs. Each is half of $2\pi(3)$, or $3\pi$, for $12\pi$ in all (two semicircles make one full circle). $24 + 12\pi$ also counts the covered sides, $24\pi$ treats each arc as a full circle, and $6\pi$ counts only two arcs.`,
      },
      {
        question: r`A garden is a 9-foot by 3-foot rectangle with an equilateral triangle, sides 3 feet, attached along one of its 3-foot ends. Fencing is sold by the yard. How many yards of fencing go around the garden?`,
        options: [r`27`, r`10`, r`81`, r`9`],
        correctAnswer: 3,
        explanation: r`The outside edge is $9 + 9 + 3 + 3 + 3 = 27$ feet: two long sides, the free end, and the two free sides of the triangle. That is $27 \div 3 = 9$ yards. Counting the covered end gives 30 feet, or 10 yards. 27 is the answer in feet, and 81 multiplies by 3 instead of dividing.`,
      },
      {
        question: r`A T-shaped sign is made of a 12-by-2 rectangle forming the top bar and a 2-by-8 rectangle hanging from the middle of the bar's bottom edge, sharing a 2-unit edge with it. What is the perimeter of the sign?`,
        options: [r`46`, r`44`, r`48`, r`40`],
        correctAnswer: 1,
        explanation: r`Adding the two perimeters gives $28 + 20 = 48$, but the shared 2-unit edge is inside the sign and was counted in both, so subtract it twice: $48 - 4 = 44$. Subtracting it only once gives 46. 40 is the area, $24 + 16$.`,
      },
    ],
  },
  [r`A circular rug has a circumference of $14\pi$ feet. What is its area, and what is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A circular hoop is bent from a strip of wire exactly 10 inches long. What area does the hoop enclose, in square inches?`,
        options: [r`$25\pi$`, r`$\frac{25}{\pi}$`, r`$\frac{100}{\pi}$`, r`$\frac{25}{\pi^2}$`],
        correctAnswer: 1,
        explanation: r`From $2\pi r = 10$, the radius is $\frac{5}{\pi}$, so the area is $\pi \cdot \frac{25}{\pi^2} = \frac{25}{\pi}$. $25\pi$ takes 5 as the radius without dividing by $\pi$, and $\frac{100}{\pi}$ uses the diameter $\frac{10}{\pi}$ as the radius. $\frac{25}{\pi^2}$ squares the radius but forgets to multiply by $\pi$.`,
      },
      {
        question: r`A circular pond covers about 314 square meters. Using 3.14 for $\pi$, what is the radius of the pond, in meters?`,
        options: [r`100`, r`50`, r`20`, r`10`],
        correctAnswer: 3,
        explanation: r`From $3.14r^2 = 314$, $r^2 = 100$ and $r = 10$. The value 100 is $r^2$, so the square root is missing. 50 divides by $2\pi$ as if 314 were a circumference, and 20 is the diameter.`,
      },
      {
        question: r`A rug is shaped like a semicircle, and its straight edge is 8 feet long. What is the area of the rug, in square feet?`,
        options: [r`$8\pi$`, r`$32\pi$`, r`$16\pi$`, r`$4\pi$`],
        correctAnswer: 0,
        explanation: r`The straight edge is a diameter, so the radius is 4 and the rug is half of $\pi(4)^2$: $8\pi$. Using 8 as the radius gives $\frac{1}{2}(64\pi) = 32\pi$, and $16\pi$ is the full circle. $4\pi$ is the length of the curved edge, half of $2\pi(4)$, not an area.`,
      },
      {
        question: r`A round tabletop has a circumference of $6\pi$ feet. What is the area of the tabletop, in square inches?`,
        options: [r`$108\pi$`, r`$9\pi$`, r`$1{,}296\pi$`, r`$5{,}184\pi$`],
        correctAnswer: 2,
        explanation: r`The radius is 3 feet, which is 36 inches, so the area is $\pi(36)^2 = 1{,}296\pi$ square inches. $9\pi$ is the area in square feet, and $108\pi$ multiplies it by 12 instead of 144. $5{,}184\pi$ squares the diameter, 72 inches, instead of the radius.`,
      },
      {
        question: r`A circular flower bed has a radius of 5 meters. A gravel path 2 meters wide runs all the way around it. What is the area of the path alone, in square meters?`,
        options: [r`$20\pi$`, r`$24\pi$`, r`$4\pi$`, r`$49\pi$`],
        correctAnswer: 1,
        explanation: r`The outer edge of the path has radius 7, so the path is $\pi(7)^2 - \pi(5)^2 = 49\pi - 25\pi = 24\pi$. $49\pi$ is the bed and path together, and $4\pi$ is a circle with the path's width as its radius. $20\pi$ multiplies the bed's circumference, $10\pi$, by the width 2, which leaves out the growth of the outer edge.`,
      },
      {
        question: r`A pizzeria sells a 12-inch pizza and a 16-inch pizza, where each size is the pizza's diameter. How many more square inches of pizza does the larger one have?`,
        options: [r`$28\pi$`, r`$112\pi$`, r`$4\pi$`, r`$64\pi$`],
        correctAnswer: 0,
        explanation: r`The radii are 6 and 8, so the difference is $64\pi - 36\pi = 28\pi$. Squaring the diameters gives $256\pi - 144\pi = 112\pi$. $4\pi$ is the difference of the circumferences, and $64\pi$ is the area of the larger pizza alone.`,
      },
    ],
  },
  [r`A circle has radius 9 and a central angle of 80°. What are the arc length and the sector area?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A floodlight at ground level lights a wedge-shaped patch of lawn that reaches 10 meters from the light and covers $15\pi$ square meters. What angle does the lit wedge span?`,
        options: [r`270°`, r`54°`, r`13.5°`, r`108°`],
        correctAnswer: 1,
        explanation: r`A sector is a fraction of the circle's area, $100\pi$: $\frac{15\pi}{100\pi} = \frac{3}{20}$, and $\frac{3}{20}(360°) = 54°$. Comparing $15\pi$ with the circumference, $20\pi$, gives 270°, and using 20 as the radius gives 13.5°. 108° doubles the correct angle.`,
      },
      {
        question: r`An arc of a circle has a central angle of 45° and a length of $3\pi$. What is the radius of the circle?`,
        options: [r`$24$`, r`$6$`, r`$12$`, r`$2\sqrt{6}$`],
        correctAnswer: 2,
        explanation: r`The arc is $\frac{45}{360} = \frac{1}{8}$ of the circumference, so the circumference is $24\pi$ and $2\pi r = 24\pi$ gives $r = 12$. 24 is the diameter, the result of leaving the 2 out of $2\pi r$. $2\sqrt{6}$ treats the arc as a sector area, $\frac{1}{8}\pi r^2 = 3\pi$, and 6 halves the radius.`,
      },
      {
        question: r`A slice of pizza is a sector of a circle with radius 9 inches and a central angle of 40°. What is the perimeter of the slice: the curved crust plus the two straight cut edges?`,
        options: [r`$9 + 2\pi$`, r`$18 + 9\pi$`, r`$2\pi$`, r`$18 + 2\pi$`],
        correctAnswer: 3,
        explanation: r`The slice is $\frac{40}{360} = \frac{1}{9}$ of the circle, so the crust is $\frac{1}{9}(18\pi) = 2\pi$, and the two cut edges are radii, 9 each: $18 + 2\pi$. $2\pi$ is the crust alone and $9 + 2\pi$ counts only one radius. $18 + 9\pi$ uses the sector's area, $\frac{1}{9}(81\pi)$, in place of the arc length.`,
      },
      {
        question: r`A pendulum 2 feet long swings through an angle of 60°. How far does the tip of the pendulum travel in one swing, in inches?`,
        options: [r`$8\pi$`, r`$\frac{2\pi}{3}$`, r`$96\pi$`, r`$4\pi$`],
        correctAnswer: 0,
        explanation: r`The radius is 24 inches, and the tip travels $\frac{60}{360} = \frac{1}{6}$ of the circumference: $\frac{1}{6}(48\pi) = 8\pi$ inches. $\frac{2\pi}{3}$ is the same arc in feet. $96\pi$ applies the fraction to the area, $576\pi$, and $4\pi$ leaves the 2 out of $2\pi r$.`,
      },
      {
        question: r`In a circle, the central angle of a sector is doubled and the radius is cut in half. The new sector's area is what fraction of the original sector's area?`,
        options: [r`$2$`, r`$\frac{1}{4}$`, r`$1$`, r`$\frac{1}{2}$`],
        correctAnswer: 3,
        explanation: r`Sector area is $\frac{\theta}{360}\pi r^2$, so doubling $\theta$ multiplies it by 2 and halving $r$ multiplies it by $\left(\frac{1}{2}\right)^2 = \frac{1}{4}$: $2 \times \frac{1}{4} = \frac{1}{2}$. The answer 1 forgets to square the $\frac{1}{2}$. $\frac{1}{4}$ ignores the larger angle, and 2 ignores the smaller radius.`,
      },
      {
        question: r`In a circle, an arc with a central angle of 72° has a length of $4\pi$. What is the area of the sector bounded by that arc and two radii?`,
        options: [r`$20\pi$`, r`$100\pi$`, r`$80\pi$`, r`$4\pi$`],
        correctAnswer: 0,
        explanation: r`The angle is $\frac{72}{360} = \frac{1}{5}$ of the circle, so the circumference is $20\pi$ and the radius is 10; the sector is $\frac{1}{5}(100\pi) = 20\pi$. $100\pi$ is the whole circle, and $80\pi$ uses 20 as the radius. $4\pi$ repeats the arc length, which is a length and not an area.`,
      },
    ],
  },
  [r`A circle inside a square touches all four sides; a square inside a circle has its corners on the circle. Which length is the circle's diameter in each?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A square with an area of 50 square inches has all four of its corners on a circle. What is the circumference of the circle, in inches?`,
        options: [r`$5\sqrt{2}\pi$`, r`$25\pi$`, r`$20\pi$`, r`$10\pi$`],
        correctAnswer: 3,
        explanation: r`The side is $\sqrt{50} = 5\sqrt{2}$, and the square's diagonal, $5\sqrt{2} \cdot \sqrt{2} = 10$, is the circle's diameter, so the circumference is $10\pi$. $5\sqrt{2}\pi$ uses the side as the diameter, which is the rule for a circle inside a square. $20\pi$ uses the diagonal as the radius, and $25\pi$ is the circle's area.`,
      },
      {
        question: r`A circle with a radius of 4 inches fits inside a square, touching all four sides. What is the area inside the square but outside the circle, in square inches?`,
        options: [r`$64 - 8\pi$`, r`$64 - 16\pi$`, r`$16\pi$`, r`$64 - 4\pi$`],
        correctAnswer: 1,
        explanation: r`The square's side equals the diameter, 8, so the square is 64, and the region is $64 - \pi(4)^2 = 64 - 16\pi$. $64 - 8\pi$ subtracts the circumference instead of the area, and $64 - 4\pi$ forgets to square the radius. $16\pi$ is the circle itself.`,
      },
      {
        question: r`A round cake top with a radius of 6 inches is cut by one straight slice joining two edge points whose radii form a right angle at the middle of the cake. What is the area of the top of the LARGER piece, in square inches?`,
        options: [r`$27\pi - 18$`, r`$9\pi - 18$`, r`$27\pi + 18$`, r`$36\pi - 18$`],
        correctAnswer: 2,
        explanation: r`The smaller region is the quarter sector minus the triangle, $9\pi - 18$, so the larger one is $36\pi - (9\pi - 18) = 27\pi + 18$: the three-quarter sector plus the triangle. $27\pi - 18$ subtracts the triangle from the large sector, when it belongs inside this region. $9\pi - 18$ is the smaller region, and $36\pi - 18$ subtracts the triangle from the whole circle.`,
      },
      {
        question: r`A circle fits inside a square with sides of 8 centimeters, touching all four sides. How far is the center of the circle from a corner of the square, in centimeters?`,
        options: [r`$4\sqrt{2}$`, r`$4$`, r`$8$`, r`$8\sqrt{2}$`],
        correctAnswer: 0,
        explanation: r`The center of the circle is the center of the square, so its distance to a corner is half the diagonal: $\frac{8\sqrt{2}}{2} = 4\sqrt{2}$. The value 4 is the radius, the distance to the middle of a side. $8\sqrt{2}$ is the whole diagonal, and 8 is a side.`,
      },
      {
        question: r`Two circles, each with a radius of 3 inches, sit side by side inside a rectangle. Each circle touches the other circle and three sides of the rectangle. What is the area of the rectangle, in square inches?`,
        options: [r`36`, r`54`, r`144`, r`72`],
        correctAnswer: 3,
        explanation: r`The rectangle is as tall as one diameter, 6, and as long as two diameters, 12, so its area is $6 \times 12 = 72$. 36 makes the rectangle a 6-by-6 square that holds only one circle, and 144 uses 12 for both sides. 54 makes the length three radii instead of four.`,
      },
      {
        question: r`A square has its corners on a circle, and that circle fits inside a larger square with sides of 10, touching all four of its sides. What is the area of the smaller square?`,
        options: [r`$100$`, r`$50$`, r`$25\pi$`, r`$25$`],
        correctAnswer: 1,
        explanation: r`The circle's diameter equals the large square's side, 10, and is also the small square's diagonal, so the small side is $\frac{10}{\sqrt{2}} = 5\sqrt{2}$ and the area is 50. 100 is the large square, and $25\pi$ is the circle. 25 uses the radius, 5, as the small square's side.`,
      },
    ],
  },
  [r`An inscribed angle measures 35°. What arc does it cut off, and what happens when one side of an inscribed triangle is a diameter?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Triangle ABC has all three corners on a circle, and side AB is a diameter of the circle. Angle A measures 35°. What is the measure of angle B?`,
        options: [r`35°`, r`55°`, r`70°`, r`145°`],
        correctAnswer: 1,
        explanation: r`Angle C cuts off a semicircle, so it is 90°, and angle B is $180 - 90 - 35 = 55°$. 35° assumes angles A and B are equal, and 70° doubles angle A as if B were a central angle. 145° is $180 - 35$, which forgets the right angle at C.`,
      },
      {
        question: r`Triangle PQR has all three corners on a circle. Angle P measures 50° and angle Q measures 60°. What is the measure of arc PQ that does not contain R?`,
        options: [r`70°`, r`100°`, r`120°`, r`140°`],
        correctAnswer: 3,
        explanation: r`Angle R is $180 - 50 - 60 = 70°$, and it is the inscribed angle that cuts off arc PQ, so the arc is twice it: 140°. 70° stops at the angle itself. 100° and 120° double angles P and Q, which cut off other arcs.`,
      },
      {
        question: r`Points A and B lie on a circle, and the minor arc AB measures 100°. Point C lies on that minor arc, between A and B. What is the measure of angle ACB?`,
        options: [r`130°`, r`50°`, r`100°`, r`260°`],
        correctAnswer: 0,
        explanation: r`With C on the minor arc, angle ACB opens onto the other arc, the major arc AB, which measures $360 - 100 = 260°$; the inscribed angle is half of it, 130°. 50° halves the wrong arc, the one C sits on. 100° treats the angle as a central angle, and 260° forgets to halve.`,
      },
      {
        question: r`Segment AB is a diameter of a circle, and point C is on the circle with AC = 9 and BC = 12. What is the circumference of the circle?`,
        options: [r`$30\pi$`, r`$21\pi$`, r`$15\pi$`, r`$\frac{225\pi}{4}$`],
        correctAnswer: 2,
        explanation: r`Angle C cuts off a semicircle, so triangle ABC is a right triangle with the diameter as hypotenuse: $AB = \sqrt{81 + 144} = 15$, and the circumference is $15\pi$. $30\pi$ uses 15 as the radius, and $21\pi$ adds the two sides. $\frac{225\pi}{4}$ is the area of the circle, $\pi(7.5)^2$.`,
      },
      {
        question: r`An inscribed angle and a central angle of a circle cut off the same arc. Together the two angles measure 117°. What is the measure of the central angle?`,
        options: [r`39°`, r`58.5°`, r`117°`, r`78°`],
        correctAnswer: 3,
        explanation: r`The inscribed angle is half the central angle, so $c + \frac{c}{2} = 117$ gives $\frac{3c}{2} = 117$ and $c = 78°$. 39° is the inscribed angle, and 58.5° splits the total evenly as if the angles were equal. 117° is the sum, not either angle.`,
      },
      {
        question: r`An inscribed angle of a circle measures 90°, and its two sides meet the circle at points X and Y, with XY = 18. What is the area of the circle?`,
        options: [r`$81\pi$`, r`$324\pi$`, r`$18\pi$`, r`$9\pi$`],
        correctAnswer: 0,
        explanation: r`A 90° inscribed angle cuts off a 180° arc, so XY is a diameter and the radius is 9: the area is $81\pi$. $324\pi$ uses 18 as the radius, and $18\pi$ is the circumference. $9\pi$ forgets to square the radius.`,
      },
    ],
  },
  [r`In a chord problem and in a tangent problem, where is the right angle and which side is the hypotenuse?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Point P is 17 units from the center of a circle with a radius of 8. Segment PT is tangent to the circle at T. What is the length of PT?`,
        options: [r`$9$`, r`$15$`, r`$\sqrt{353}$`, r`$25$`],
        correctAnswer: 1,
        explanation: r`The radius to T is perpendicular to the tangent, so the radius and PT are legs and the 17-unit segment to the center is the hypotenuse: $PT = \sqrt{289 - 64} = 15$. 9 subtracts the lengths, and 25 adds them. $\sqrt{353}$ adds the squares, treating the segment to the center as a leg.`,
      },
      {
        question: r`A circle has a radius of 10. Two parallel chords, 12 and 16 units long, lie on opposite sides of the center. How far apart are the chords?`,
        options: [r`2`, r`4`, r`14`, r`20`],
        correctAnswer: 2,
        explanation: r`Half of each chord and its distance from the center are legs with the radius as hypotenuse: the 12-unit chord is $\sqrt{100 - 36} = 8$ from the center and the 16-unit chord is $\sqrt{100 - 64} = 6$ from it, so they are $8 + 6 = 14$ apart. 2 places the chords on the same side, and 4 subtracts the chord lengths. 20 is the diameter.`,
      },
      {
        question: r`From a boat, a sightline just grazes the shore of a round island at one point, 15 miles from the boat. The boat is 9 miles from the nearest point of the island's shore. What is the island's radius, in miles?`,
        options: [r`6`, r`12`, r`17`, r`8`],
        correctAnswer: 3,
        explanation: r`The grazing sightline is tangent, so it is perpendicular to the radius there. The boat's distance to the center is $r + 9$, and it is the hypotenuse with legs $r$ and 15: $(r + 9)^2 = r^2 + 225$, so $18r + 81 = 225$ and $r = 8$ (an 8-15-17 triangle). 17 is the distance to the center, not the radius. 12 treats 15 as the hypotenuse and 9 as a leg, and 6 subtracts 9 from 15.`,
      },
      {
        question: r`A circular window has a radius of 2.5 feet. A straight support bar runs across the window from edge to edge, and its midpoint is 18 inches from the center. How long is the bar, in inches?`,
        options: [r`48`, r`24`, r`12`, r`60`],
        correctAnswer: 0,
        explanation: r`In inches the radius is 30, so half the bar is $\sqrt{30^2 - 18^2} = \sqrt{576} = 24$ and the bar is 48. 24 stops at half the chord. 12 subtracts 18 from 30 without the right triangle, and 60 is the diameter, the only chord that passes through the center.`,
      },
      {
        question: r`From point P, two segments PA and PB are tangent to a circle with center O at points A and B. The radius is 6 and PO = 10. What is the perimeter of quadrilateral PAOB?`,
        options: [r`28`, r`32`, r`16`, r`20`],
        correctAnswer: 0,
        explanation: r`Each tangent meets its radius at a right angle, so each tangent segment is $\sqrt{100 - 36} = 8$, and the perimeter is $8 + 8 + 6 + 6 = 28$. 32 uses PO, 10, as the length of each tangent segment, and 20 uses $10 - 6 = 4$. 16 adds only the two tangent segments.`,
      },
      {
        question: r`In the standard $(x, y)$ coordinate plane, a circle centered at the origin has a radius of 13. The line $y = 5$ crosses the circle at two points. How far apart are those two points?`,
        options: [r`12`, r`26`, r`16`, r`24`],
        correctAnswer: 3,
        explanation: r`The segment between the points is a chord 5 units from the center, so half of it is $\sqrt{169 - 25} = 12$ and the whole chord is 24 (the points are $(-12, 5)$ and $(12, 5)$). 12 stops at half the chord. 26 is the diameter, and 16 is $2(13 - 5)$, which skips the right triangle.`,
      },
    ],
  },
  [r`What are the center and radius of $(x + 2)^2 + (y - 7)^2 = 48$, and what are the two traps?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two buoys on a harbor grid sit at $(-1, 2)$ and $(7, 8)$, at opposite ends of a diameter of a round no-wake zone. Which equation describes the edge of the zone?`,
        options: [r`$(x - 3)^2 + (y - 5)^2 = 100$`, r`$(x + 3)^2 + (y + 5)^2 = 25$`, r`$(x - 3)^2 + (y - 5)^2 = 25$`, r`$(x - 3)^2 + (y - 5)^2 = 5$`],
        correctAnswer: 2,
        explanation: r`The center is the midpoint, $(3, 5)$, and the diameter is $\sqrt{8^2 + 6^2} = 10$, so $r = 5$ and $r^2 = 25$. A right side of 100 squares the diameter, and 5 forgets to square the radius. The equation with $(x + 3)$ and $(y + 5)$ has its center at $(-3, -5)$, because the signs flip.`,
      },
      {
        question: r`In the standard $(x, y)$ coordinate plane, a circle with center $(2, -3)$ is tangent to the vertical line $x = 7$. What is the area of the circle?`,
        options: [r`$9\pi$`, r`$25\pi$`, r`$49\pi$`, r`$10\pi$`],
        correctAnswer: 1,
        explanation: r`The radius is the center's horizontal distance to the line $x = 7$: $7 - 2 = 5$, so the area is $25\pi$. $9\pi$ uses the distance to the $x$-axis, 3, and $49\pi$ uses 7 itself as the radius. $10\pi$ is the circumference.`,
      },
      {
        question: r`On a site plan measured in meters, the rim of a round fountain basin is $(x + 4)^2 + (y - 2)^2 = 45$. How wide is the basin, measured straight across through its middle?`,
        options: [r`$3\sqrt{5}$`, r`$90$`, r`$22.5$`, r`$6\sqrt{5}$`],
        correctAnswer: 3,
        explanation: r`The right side is $r^2$, so $r = \sqrt{45} = 3\sqrt{5}$ and the diameter is $6\sqrt{5}$. $3\sqrt{5}$ stops at the radius. 90 doubles 45 as if it were the radius, and 22.5 halves it.`,
      },
      {
        question: r`The circle $(x - 2)^2 + (y + 3)^2 = 16$ is moved 5 units to the left and 1 unit up in the standard $(x, y)$ coordinate plane. Which of the following is an equation of the new circle?`,
        options: [r`$(x + 3)^2 + (y + 2)^2 = 16$`, r`$(x - 7)^2 + (y + 4)^2 = 16$`, r`$(x - 3)^2 + (y - 2)^2 = 16$`, r`$(x + 3)^2 + (y + 2)^2 = 4$`],
        correctAnswer: 0,
        explanation: r`The center moves from $(2, -3)$ to $(-3, -2)$, and the radius stays 4, so the equation is $(x + 3)^2 + (y + 2)^2 = 16$. $(x - 7)^2 + (y + 4)^2 = 16$ moves the center right and down. $(x - 3)^2 + (y - 2)^2 = 16$ writes the new center's signs without flipping them, and a right side of 4 confuses $r$ with $r^2$.`,
      },
      {
        question: r`On a pond map, a ripple starts as $(x - 1)^2 + y^2 = 9$. A few seconds later it has spread to double its first radius around the same middle point. Which equation describes the ripple then?`,
        options: [r`$(x - 1)^2 + y^2 = 18$`, r`$(x - 1)^2 + y^2 = 81$`, r`$(x - 1)^2 + y^2 = 36$`, r`$(x - 1)^2 + y^2 = 6$`],
        correctAnswer: 2,
        explanation: r`The first ripple has radius 3, so the later one has radius 6 and the right side is $6^2 = 36$. Doubling the right side, 18, doubles $r^2$ instead of $r$. 81 squares the 9, and 6 writes the radius where $r^2$ belongs.`,
      },
      {
        question: r`A coin with a radius of 4 units lies flat in Quadrant II of a grid, its edge just touching both the $x$-axis and the $y$-axis. Which equation describes the coin's edge?`,
        options: [r`$(x - 4)^2 + (y + 4)^2 = 16$`, r`$(x + 4)^2 + (y - 4)^2 = 4$`, r`$(x - 4)^2 + (y - 4)^2 = 16$`, r`$(x + 4)^2 + (y - 4)^2 = 16$`],
        correctAnswer: 3,
        explanation: r`Being tangent to both axes puts the center 4 units from each, and Quadrant II makes it $(-4, 4)$, so the equation is $(x + 4)^2 + (y - 4)^2 = 16$. $(x - 4)^2 + (y + 4)^2 = 16$ has its center at $(4, -4)$ in Quadrant IV, and $(x - 4)^2 + (y - 4)^2 = 16$ is in Quadrant I. A right side of 4 forgets to square the radius.`,
      },
    ],
  },
  [r`What is the radius of $x^2 + y^2 - 8x + 6y - 11 = 0$, and how do you find it?`]: {
    kind: 'calc',
    more: [
      {
        question: r`On a stage plan measured in feet, the edge of a spotlight's circle of light is $x^2 + y^2 + 4x - 2y - 20 = 0$. What area does the spotlight light, in square feet?`,
        options: [r`$20\pi$`, r`$25\pi$`, r`$15\pi$`, r`$5\pi$`],
        correctAnswer: 1,
        explanation: r`Complete the squares, adding 4 and 1 to both sides: $(x + 2)^2 + (y - 1)^2 = 20 + 4 + 1 = 25$, so $r^2 = 25$ and the area is $25\pi$. $20\pi$ skips completing the square, and $15\pi$ subtracts the 4 and the 1 instead of adding them. $5\pi$ multiplies $\pi$ by the radius without squaring it.`,
      },
      {
        question: r`A circular running track on a park grid follows $x^2 + y^2 + 10y = 0$. At what point is the middle of the track?`,
        options: [r`$(0, 5)$`, r`$(0, -10)$`, r`$(-5, 0)$`, r`$(0, -5)$`],
        correctAnswer: 3,
        explanation: r`Only $y$ has a middle term: $y^2 + 10y + 25 = (y + 5)^2$, so the equation becomes $x^2 + (y + 5)^2 = 25$, with center $(0, -5)$. $(0, 5)$ fails to flip the sign, and $(0, -10)$ skips halving the 10. $(-5, 0)$ puts the shift on the wrong variable.`,
      },
      {
        question: r`What is the $y$-coordinate of the highest point on the circle $x^2 + y^2 - 6x + 4y + 9 = 0$ in the standard $(x, y)$ coordinate plane?`,
        options: [r`$0$`, r`$2$`, r`$-4$`, r`$4$`],
        correctAnswer: 0,
        explanation: r`Complete the squares: $(x - 3)^2 + (y + 2)^2 = -9 + 9 + 4 = 4$, so the center is $(3, -2)$ and the radius is 2, and the highest point is at $y = -2 + 2 = 0$. Taking the radius as 4, which is $r^2$, gives 2. $-4$ is the lowest point, and 4 uses the center $(-3, 2)$ with unflipped signs.`,
      },
      {
        question: r`A drone parked at the origin of a flight grid must fly straight to the middle of the round landing pad $x^2 + y^2 - 6x - 8y + 9 = 0$. How far must it fly?`,
        options: [r`4`, r`7`, r`5`, r`10`],
        correctAnswer: 2,
        explanation: r`Halving $-6$ and $-8$ gives the center $(3, 4)$, which is $\sqrt{9 + 16} = 5$ from the origin. 4 is the radius, since $(x - 3)^2 + (y - 4)^2 = -9 + 9 + 16 = 16$. 10 uses $(6, 8)$, skipping the halving, and 7 adds the coordinates instead of using the distance formula.`,
      },
      {
        question: r`A student rewrites $x^2 + y^2 - 2x + 8y = 8$ in standard form. Which of the following is the correct result?`,
        options: [r`$(x - 1)^2 + (y + 4)^2 = 25$`, r`$(x - 1)^2 + (y + 4)^2 = 8$`, r`$(x - 2)^2 + (y + 8)^2 = 76$`, r`$(x + 1)^2 + (y - 4)^2 = 25$`],
        correctAnswer: 0,
        explanation: r`Halve and square each middle coefficient (1 and 16) and add both to both sides: $(x - 1)^2 + (y + 4)^2 = 8 + 1 + 16 = 25$. A right side of 8 adds the 1 and 16 only on the left. $(x - 2)^2 + (y + 8)^2 = 76$ skips the halving, and $(x + 1)^2 + (y - 4)^2 = 25$ gets both signs wrong.`,
      },
      {
        question: r`The area of the circle $x^2 + y^2 - 4x + 6y - 3 = 0$ is how many times the area of the circle $x^2 + y^2 = 4$?`,
        options: [r`2`, r`13.75`, r`4`, r`2.5`],
        correctAnswer: 2,
        explanation: r`Completing the squares gives $(x - 2)^2 + (y + 3)^2 = 3 + 4 + 9 = 16$, so the areas are $16\pi$ and $4\pi$, a ratio of 4. 2 compares the radii, 4 and 2, instead of the areas. 13.75 skips halving the middle coefficients, adding 16 and 36 to get 55, and 2.5 moves the $-3$ across without changing its sign ($4 + 9 - 3 = 10$).`,
      },
    ],
  },
  [r`How do you tell from its equation whether a graph is a circle, an ellipse or a parabola, and how far does $\frac{x^2}{25} + \frac{y^2}{4} = 1$ reach?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which of the following describes the graph of $4x^2 + 4y^2 = 100$ in the standard $(x, y)$ coordinate plane?`,
        options: [r`A circle with radius 25`, r`A circle with radius 5`, r`An ellipse wider than it is tall`, r`A parabola that opens upward`],
        correctAnswer: 1,
        explanation: r`$x^2$ and $y^2$ are added with the same coefficient, so the graph is a circle; dividing by 4 gives $x^2 + y^2 = 25$, so the radius is 5. A radius of 25 confuses $r^2$ with $r$. An ellipse needs different denominators (or coefficients) on $x^2$ and $y^2$, and a parabola has only one variable squared.`,
      },
      {
        question: r`The equation $\frac{x^2}{4} + \frac{y^2}{9} = 1$ is changed to $\frac{x^2}{25} + \frac{y^2}{9} = 1$. How does the shape of the graph change?`,
        options: [r`Taller than wide both before and after`, r`Wider than tall both before and after`, r`Wider than tall before, taller than wide after`, r`Taller than wide before, wider than tall after`],
        correctAnswer: 3,
        explanation: r`Take square roots of the denominators. Before, the graph reaches 2 left and right and 3 up and down, so it is taller than wide; after, it reaches 5 left and right and still 3 up and down, so it is wider than tall. The reversed description swaps which denominator goes with which variable, and the two "both" options ignore that the $x$ reach grew past the $y$ reach.`,
      },
    ],
  },
  [r`A full cone with radius 3 and height 8 is poured into an empty cylinder of radius 2. How deep is the water, and what stays the same?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A full cylindrical can with a radius of 3 inches and a height of 8 inches is emptied into an empty cylindrical pot with a radius of 6 inches. How deep is the water in the pot, in inches?`,
        options: [r`4`, r`0.5`, r`2`, r`16`],
        correctAnswer: 2,
        explanation: r`The volume stays the same: $\pi(3)^2(8) = 72\pi$, and $\pi(6)^2 h = 72\pi$ gives $h = 2$. 4 divides the height by the radius ratio, 2, without squaring it. 0.5 uses the pot's diameter, 12, as its radius, and 16 multiplies by the ratio instead of dividing.`,
      },
      {
        question: r`A cylindrical grain silo has a diameter of 20 feet and a height of 10 yards. What is the volume of the silo, in cubic feet?`,
        options: [r`$1{,}000\pi$`, r`$3{,}000\pi$`, r`$12{,}000\pi$`, r`$600\pi$`],
        correctAnswer: 1,
        explanation: r`The radius is 10 feet and the height is 30 feet, so $V = \pi(10)^2(30) = 3{,}000\pi$. $1{,}000\pi$ leaves the height as 10 without converting yards to feet. $12{,}000\pi$ uses the diameter as the radius, and $600\pi$ is $2\pi rh$, the area of the curved side.`,
      },
      {
        question: r`A cone-shaped paper cup has a radius of 2 inches and a height of 6 inches. The volume of a cone is $V = \frac{1}{3}\pi r^2 h$. How many full cups of water does it take to fill an empty cylindrical jar with a radius of 4 inches and a height of 6 inches?`,
        options: [r`12`, r`4`, r`6`, r`3`],
        correctAnswer: 0,
        explanation: r`The jar holds $\pi(4)^2(6) = 96\pi$ and each cup holds $\frac{1}{3}\pi(2)^2(6) = 8\pi$, so it takes $96\pi \div 8\pi = 12$ cups. Leaving out the $\frac{1}{3}$ gives 4. Forgetting to square both radii gives $24\pi \div 4\pi = 6$, and making both mistakes gives 3.`,
      },
      {
        question: r`A raised garden bed is 18 feet long and 12 feet wide, and it is filled with soil 6 inches deep. Soil is sold by the cubic yard. How many cubic yards of soil are needed?`,
        options: [r`12`, r`36`, r`108`, r`4`],
        correctAnswer: 3,
        explanation: r`6 inches is 0.5 foot, so the soil is $18 \times 12 \times 0.5 = 108$ cubic feet, and a cubic yard is $3 \times 3 \times 3 = 27$ cubic feet: $108 \div 27 = 4$. Dividing by 9 gives 12, and dividing by 3 gives 36. 108 is the volume in cubic feet.`,
      },
      {
        question: r`Ten identical steel balls, each with a volume of $9\pi$ cubic centimeters, are dropped into a cylindrical glass of water with a radius of 3 centimeters, and all of them sink. By how many centimeters does the water rise?`,
        options: [r`1`, r`10`, r`30`, r`2.5`],
        correctAnswer: 1,
        explanation: r`The risen water has the balls' total volume, $90\pi$, spread over the base $\pi(3)^2 = 9\pi$, so the rise is $90\pi \div 9\pi = 10$. 1 is the rise from a single ball. 30 forgets to square the radius, and 2.5 uses the diameter, 6, as the radius.`,
      },
      {
        question: r`A water tank shaped like a can stands 5 meters tall and holds $245\pi$ cubic meters when full. How far is it from the tank's central axis to its wall, in meters?`,
        options: [r`49`, r`14`, r`24.5`, r`7`],
        correctAnswer: 3,
        explanation: r`From $\pi r^2(5) = 245\pi$, $r^2 = 49$ and $r = 7$. 49 is $r^2$, so the square root is missing. 14 is the diameter, and 24.5 halves 49 instead of taking its square root.`,
      },
    ],
  },
  [r`A box is 5 by 4 by 3. What is its surface area, and what is it with no lid?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A gift box shaped like a cube holds exactly 125 cubic inches. How much wrapping paper exactly covers all six of its faces with no overlap, in square inches?`,
        options: [r`25`, r`150`, r`100`, r`60`],
        correctAnswer: 1,
        explanation: r`The edge is $\sqrt[3]{125} = 5$, and the cube has 6 square faces of 25 each: $6 \times 25 = 150$. 25 is one face, and 100 counts only four faces. 60 adds the lengths of the 12 edges, a length rather than an area.`,
      },
      {
        question: r`A cylindrical cup with no lid has a radius of 4 centimeters and a height of 10 centimeters. What is the area of the outside of the cup (the bottom and the curved side), in square centimeters?`,
        options: [r`$112\pi$`, r`$80\pi$`, r`$96\pi$`, r`$160\pi$`],
        correctAnswer: 2,
        explanation: r`The bottom is $\pi(4)^2 = 16\pi$ and the curved side is $2\pi(4)(10) = 80\pi$, for $96\pi$. $112\pi$ counts a top circle the cup does not have, and $80\pi$ is the curved side alone. $160\pi$ is the volume, $\pi(16)(10)$.`,
      },
      {
        question: r`A room is 12 feet long, 10 feet wide and 8 feet high. The four walls and the ceiling will be painted, but not the floor. Ignoring doors and windows, how many square feet will be painted?`,
        options: [r`352`, r`592`, r`960`, r`472`],
        correctAnswer: 3,
        explanation: r`The walls are $2(12 \times 8) + 2(10 \times 8) = 192 + 160 = 352$ and the ceiling is $12 \times 10 = 120$, for 472. 352 is the walls alone, and 592 also paints the floor. 960 is the volume of the room.`,
      },
      {
        question: r`A closed rectangular box has a base 2 inches by 3 inches and a total surface area of 52 square inches. What is the height of the box, in inches?`,
        options: [r`4`, r`5.2`, r`8`, r`40`],
        correctAnswer: 0,
        explanation: r`The top and bottom are $2(6) = 12$ and the four sides are $2(2h) + 2(3h) = 10h$, so $12 + 10h = 52$ and $h = 4$. 5.2 forgets the top and bottom, and 8 counts each side face only once, $5h = 40$. 40 is the area of the four sides, not the height.`,
      },
      {
        question: r`A wooden cube with edges of 3 feet will be painted on every face. One quart of paint covers 9 square feet. How many quarts are needed?`,
        options: [r`3`, r`1`, r`6`, r`4`],
        correctAnswer: 2,
        explanation: r`The surface area is $6 \times 3^2 = 54$ square feet, and $54 \div 9 = 6$ quarts. 3 divides the volume, 27, by 9, and 1 paints a single face. 4 paints only four faces, 36 square feet.`,
      },
      {
        question: r`A closed box is 2 feet long, 1 foot wide and 6 inches tall. What is its total surface area, in square inches?`,
        options: [r`504`, r`1,008`, r`1,728`, r`84`],
        correctAnswer: 1,
        explanation: r`In inches the box is 24 by 12 by 6, so the surface area is $2(288) + 2(144) + 2(72) = 1{,}008$ (7 square feet times 144). 504 counts each pair of faces once, and 1,728 is the volume. 84 converts 7 square feet with 12 square inches per square foot instead of 144.`,
      },
    ],
  },
  [r`Two cans have the same shape, with heights 4 inches and 6 inches. The small can holds 16 ounces. How much does the large can hold?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A photograph has an area of 24 square inches. An enlargement is made in which every length is 3 times as long. What is the area of the enlargement, in square inches?`,
        options: [r`72`, r`648`, r`216`, r`33`],
        correctAnswer: 2,
        explanation: r`Areas scale by the square of the length factor: $24 \times 3^2 = 216$. Multiplying by 3, the rule for lengths, gives 72, and multiplying by $3^3 = 27$, the rule for volumes, gives 648. 33 adds the factor 9 instead of multiplying.`,
      },
      {
        question: r`Two bronze statues are similar. The small one contains 8 liters of bronze and the large one contains 27 liters. The small statue is 10 inches tall. How tall is the large statue, in inches?`,
        options: [r`15`, r`22.5`, r`33.75`, r`29`],
        correctAnswer: 0,
        explanation: r`Volumes scale by the cube of the length factor, so the length factor is $\sqrt[3]{\frac{27}{8}} = \frac{3}{2}$ and the height is $10 \times 1.5 = 15$. 33.75 multiplies the height by the volume ratio, $\frac{27}{8}$, and 22.5 by its square, $\frac{9}{4}$. 29 adds the difference of the volumes, 19, to the height.`,
      },
      {
        question: r`A cylinder has a volume of $80\pi$. Its radius is increased from 4 to 6, and its height stays the same. What is the new volume?`,
        options: [r`$120\pi$`, r`$270\pi$`, r`$160\pi$`, r`$180\pi$`],
        correctAnswer: 3,
        explanation: r`Only one dimension changes, so use the formula: the radius is squared, so the volume is multiplied by $\left(\frac{6}{4}\right)^2 = 2.25$, giving $180\pi$. Multiplying by 1.5 gives $120\pi$, which forgets the square, and multiplying by $1.5^3$ gives $270\pi$, as if every length grew. $160\pi$ doubles the volume.`,
      },
      {
        question: r`Every edge of a cube is increased by 10%. By what percent does the volume of the cube increase?`,
        options: [r`33.1%`, r`10%`, r`21%`, r`30%`],
        correctAnswer: 0,
        explanation: r`The length factor is 1.1, so the volume factor is $1.1^3 = 1.331$, an increase of 33.1%. 10% is the change in length, and 21% is the change in area, $1.1^2 = 1.21$. 30% adds 10% three times instead of multiplying.`,
      },
      {
        question: r`Two rectangles are similar. Their areas are 12 square feet and 75 square feet, and the shorter side of the smaller rectangle is 4 feet. How long is the shorter side of the larger rectangle, in feet?`,
        options: [r`25`, r`62.5`, r`10`, r`6.25`],
        correctAnswer: 2,
        explanation: r`The area factor is $\frac{75}{12} = \frac{25}{4}$, so the length factor is its square root, $\frac{5}{2}$, and the side is $4 \times 2.5 = 10$. 25 multiplies the side by the area factor, and 62.5 by $2.5^3$, the volume factor. 6.25 is the area factor itself.`,
      },
      {
        question: r`A solid cube of wood with edges of 2 centimeters has a mass of 40 grams. What is the mass of a solid cube of the same wood with edges of 6 centimeters, in grams?`,
        options: [r`120`, r`1,080`, r`360`, r`8,640`],
        correctAnswer: 1,
        explanation: r`Mass follows volume, and the length factor is $\frac{6}{2} = 3$, so the mass is $40 \times 3^3 = 1{,}080$. Multiplying by 3 gives 120 and by $3^2$ gives 360, the rules for lengths and areas. 8,640 multiplies by $6^3 = 216$, treating the new edge as the scale factor.`,
      },
    ],
  },
}
