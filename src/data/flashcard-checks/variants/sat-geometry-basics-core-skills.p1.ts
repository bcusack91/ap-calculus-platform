import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-geometry-basics-core-skills`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What is the difference between perimeter and area?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A family is fixing up their home. Which of these jobs needs an area, not a perimeter?`,
        options: [r`Buying enough rope to go around a campsite`, r`Buying enough tape to go around a poster's edge`, r`Buying enough wood trim to go around a window`, r`Buying enough carpet to cover a bedroom floor`],
        correctAnswer: 3,
        explanation: r`Carpet covers the flat space inside the walls, and that is area. Trim around a window, rope around a campsite and tape around a poster's edge all follow an outside edge, so each of those needs a perimeter.`,
      },
      {
        question: r`A worksheet says that a rectangular poster measures 24 square inches. What does that number describe?`,
        options: [r`The length of the poster's longest side`, r`The distance between two opposite corners`, r`The flat space inside the poster's edges`, r`The distance all the way around the poster`],
        correctAnswer: 2,
        explanation: r`Square inches count how many small squares fit inside the shape, so 24 square inches is the area. The distance around, the longest side and the corner-to-corner distance are all lengths, so they would be given in plain inches.`,
      },
    ],
  },
  [r`What is the formula for the area of a rectangle?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A phone screen is a rectangle 7 inches tall and 3 inches wide. What is the area of the screen?`,
        options: [r`20 square inches`, r`21 square inches`, r`42 square inches`, r`10 square inches`],
        correctAnswer: 1,
        explanation: r`Multiply the two side lengths: $7 \times 3 = 21$ square inches. The value 20 is the distance around the screen, 10 is just $7 + 3$, and 42 comes from doubling the area when no doubling is needed.`,
      },
      {
        question: r`A rectangular garden bed has an area of 30 square feet. It is 6 feet long. How wide is it?`,
        options: [r`5 feet`, r`180 feet`, r`9 feet`, r`24 feet`],
        correctAnswer: 0,
        explanation: r`Length times width is 30, so the width is $30 \div 6 = 5$ feet. Getting 24 comes from subtracting 6 instead of dividing, and 180 comes from multiplying. Getting 9 comes from treating 30 as the perimeter: half of 30 is 15, and $15 - 6 = 9$.`,
      },
      {
        question: r`A rectangular hallway floor covers 48 square meters. The hallway is 4 meters wide. How long is it?`,
        options: [r`20 meters`, r`192 meters`, r`44 meters`, r`12 meters`],
        correctAnswer: 3,
        explanation: r`Area is length times width, so the length is $48 \div 4 = 12$ meters. Subtracting 4 gives 44, multiplying by 4 gives 192, and treating 48 as the perimeter gives $24 - 4 = 20$.`,
      },
      {
        question: r`A rectangular board is 2 feet long and 6 inches wide. There are 12 inches in a foot. What is the area of the board in square inches?`,
        options: [r`60 square inches`, r`72 square inches`, r`144 square inches`, r`12 square inches`],
        correctAnswer: 2,
        explanation: r`Put both sides in inches first: 2 feet is 24 inches, and $24 \times 6 = 144$ square inches. Getting 12 comes from multiplying $2 \times 6$ without converting, 72 comes from counting only 1 foot of length, and 60 is the perimeter in inches.`,
      },
      {
        question: r`A rectangular sign is 5 feet long and 2 feet wide. A new sign has the same width but is twice as long. How does the area change?`,
        options: [r`It stays exactly the same`, r`It becomes 2 times as large`, r`It becomes 10 times as large`, r`It becomes 4 times as large`],
        correctAnswer: 1,
        explanation: r`The old area is $5 \times 2 = 10$ and the new area is $10 \times 2 = 20$, so it is 2 times as large. Saying 4 times would need both sides to double, 10 times confuses the old area with the change, and the area cannot stay the same when the sign gets longer.`,
      },
      {
        question: r`A wall is a rectangle 10 feet long and 8 feet high. It has one rectangular window, 3 feet by 2 feet. What area of wall is left to paint around the window?`,
        options: [r`74 square feet`, r`80 square feet`, r`86 square feet`, r`70 square feet`],
        correctAnswer: 0,
        explanation: r`The wall is $10 \times 8 = 80$ and the window is $3 \times 2 = 6$, so $80 - 6 = 74$ square feet are left. Getting 80 forgets the window, 86 adds the window instead of subtracting it, and 70 subtracts the window's perimeter of 10 instead of its area.`,
      },
    ],
  },
  [r`What is the formula for the area of a triangle?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A triangular team flag has a base of 14 inches and a height of 3 inches. How much cloth covers one side of the flag?`,
        options: [r`84 square inches`, r`42 square inches`, r`21 square inches`, r`17 square inches`],
        correctAnswer: 2,
        explanation: r`Half of the base times the height is $\frac{1}{2} \times 14 \times 3 = 21$ square inches. Skipping the $\frac{1}{2}$ gives 42, adding the two lengths gives 17, and doubling instead of halving gives 84.`,
      },
      {
        question: r`A triangular piece of cloth covers 18 square meters. Its base is 9 meters long. How tall is it from base to tip?`,
        options: [r`9 meters`, r`4 meters`, r`2 meters`, r`1 meter`],
        correctAnswer: 1,
        explanation: r`Use $\frac{1}{2} \times 9 \times h = 18$, so $9h = 36$ and $h = 4$ meters. Getting 2 comes from $18 \div 9$, which forgets the $\frac{1}{2}$. Getting 1 comes from halving 18 instead of doubling it, and 9 comes from halving 18 and stopping there.`,
      },
      {
        question: r`Leo cuts a rectangular sheet of paper, 8 inches by 7 inches, straight from one corner to the opposite corner. What is the area of each triangle he gets?`,
        options: [r`14 square inches`, r`56 square inches`, r`15 square inches`, r`28 square inches`],
        correctAnswer: 3,
        explanation: r`Each triangle has base 8 and height 7, so its area is $\frac{1}{2} \times 8 \times 7 = 28$ square inches. The whole sheet is 56, adding the sides gives 15, and halving one time too many gives 14.`,
      },
      {
        question: r`The two shorter sides of a right triangle are 6 cm and 8 cm and meet at the right angle. The longest side is 10 cm. What is the triangle's area?`,
        options: [r`24 square cm`, r`48 square cm`, r`30 square cm`, r`40 square cm`],
        correctAnswer: 0,
        explanation: r`The base and height must meet at a right angle, so use 6 and 8: $\frac{1}{2} \times 6 \times 8 = 24$ square cm. Getting 48 forgets the $\frac{1}{2}$. Getting 30 or 40 comes from using the 10 cm slanted side as the height or base.`,
      },
      {
        question: r`A designer keeps the base of a triangle the same but makes its height 3 times as tall. What happens to the area?`,
        options: [r`It becomes 6 times as large`, r`It becomes 1.5 times as large`, r`It becomes 9 times as large`, r`It becomes 3 times as large`],
        correctAnswer: 3,
        explanation: r`The area is $\frac{1}{2}bh$, so making $h$ 3 times as large makes the area 3 times as large. The $\frac{1}{2}$ is in both the old and new area, so it does not turn 3 into 1.5 or 6. Getting 9 would need the base to become 3 times as long too.`,
      },
      {
        question: r`A triangular shelf has an area of 35 square inches and a height of 7 inches. How long is its base?`,
        options: [r`20 inches`, r`5 inches`, r`10 inches`, r`28 inches`],
        correctAnswer: 2,
        explanation: r`From $\frac{1}{2} \times b \times 7 = 35$ you get $7b = 70$, so $b = 10$ inches. Getting 5 comes from $35 \div 7$ without the $\frac{1}{2}$, 20 comes from doubling twice, and 28 comes from subtracting 7 from 35.`,
      },
    ],
  },
  [r`How do you find the perimeter of any shape with straight sides?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A rectangular table is 11 feet long and 4 feet wide. How much ribbon is needed to go once around its edge?`,
        options: [r`44 feet`, r`30 feet`, r`26 feet`, r`15 feet`],
        correctAnswer: 1,
        explanation: r`A rectangle has two long sides and two short sides: $11 + 4 + 11 + 4 = 30$ feet. Getting 15 counts each length only once, 26 leaves out one 4-foot side, and 44 is the area.`,
      },
      {
        question: r`It takes 32 inches of tape to go once around a square picture. How long is one side of the picture?`,
        options: [r`8 inches`, r`4 inches`, r`28 inches`, r`16 inches`],
        correctAnswer: 0,
        explanation: r`A square has 4 equal sides, so one side is $32 \div 4 = 8$ inches. Getting 16 divides by 2, 28 subtracts 4 instead of dividing, and 4 is the number of sides, not a side length.`,
      },
      {
        question: r`A play area has five straight sides that measure 3, 4, 4, 5 and 6 yards. What is the perimeter of the play area?`,
        options: [r`16 yards`, r`17 yards`, r`22 yards`, r`18 yards`],
        correctAnswer: 2,
        explanation: r`Add all five sides: $3 + 4 + 4 + 5 + 6 = 22$ yards. Getting 18 counts the side of 4 yards only once, 16 leaves out the 6-yard side, and 17 leaves out the 5-yard side.`,
      },
      {
        question: r`A triangular path is 24 meters long all the way around. Two of its sides are 7 meters and 8 meters. How long is the third side?`,
        options: [r`15 meters`, r`39 meters`, r`16 meters`, r`9 meters`],
        correctAnswer: 3,
        explanation: r`The three sides add to 24, so the third side is $24 - 7 - 8 = 9$ meters. Getting 15 is only the sum of the two known sides, 16 subtracts just the 8, and 39 adds the known sides to 24 instead of subtracting them.`,
      },
      {
        question: r`Each side of a square patio is 2 yards long. There are 3 feet in a yard. How many feet of fence will go all the way around the patio?`,
        options: [r`36 feet`, r`24 feet`, r`8 feet`, r`6 feet`],
        correctAnswer: 1,
        explanation: r`Each side is $2 \times 3 = 6$ feet, and four sides make $6 + 6 + 6 + 6 = 24$ feet. Getting 8 is the perimeter in yards, 6 is the length of just one side, and 36 is $6 \times 6$, the area in square feet.`,
      },
      {
        question: r`A triangle has sides of 4, 6 and 7 inches. An artist makes a copy with every side twice as long. What is the perimeter of the copy?`,
        options: [r`34 inches`, r`19 inches`, r`23 inches`, r`17 inches`],
        correctAnswer: 0,
        explanation: r`The new sides are 8, 12 and 14, and $8 + 12 + 14 = 34$ inches. Getting 17 is the perimeter of the first triangle. Getting 19 adds 2 once, and 23 adds 2 inches to each side instead of doubling it.`,
      },
    ],
  },
  [r`What do the three angles inside a triangle add up to?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A right triangle has a $90°$ angle and a $35°$ angle. How big is the remaining angle?`,
        options: [r`$35°$`, r`$125°$`, r`$145°$`, r`$55°$`],
        correctAnswer: 3,
        explanation: r`Take both known angles away from $180°$: $180 - 90 - 35 = 55°$. Getting $145°$ forgets to subtract the right angle, $125°$ adds the two known angles, and $35°$ assumes the last angle must match the one given.`,
      },
      {
        question: r`Two of the angles in a triangular road sign measure $40°$ each. What does the other angle measure?`,
        options: [r`$80°$`, r`$60°$`, r`$100°$`, r`$140°$`],
        correctAnswer: 2,
        explanation: r`The two known angles use up $40 + 40 = 80°$, which leaves $180 - 80 = 100°$. Getting $140°$ subtracts only one of the $40°$ angles, $80°$ is the sum of the two, and $60°$ is true only when all three angles are equal.`,
      },
      {
        question: r`The top angle of a triangular tent front is $50°$. The two bottom angles are equal. What is each bottom angle?`,
        options: [r`$50°$`, r`$65°$`, r`$40°$`, r`$130°$`],
        correctAnswer: 1,
        explanation: r`The bottom angles share $180 - 50 = 130°$, so each is $130 \div 2 = 65°$. Getting $130°$ is both bottom angles together, $50°$ copies the top angle, and $40°$ subtracts the $50°$ a second time before halving.`,
      },
      {
        question: r`All three angles of a triangular tile are the same size. How big is each angle?`,
        options: [r`$60°$`, r`$45°$`, r`$120°$`, r`$90°$`],
        correctAnswer: 0,
        explanation: r`The three equal angles share $180°$, so each is $180 \div 3 = 60°$. Getting $90°$ splits $180°$ into two parts, $120°$ splits $360°$ into three parts, and $45°$ splits $180°$ into four parts.`,
      },
      {
        question: r`Four students each list three angles for a triangle. Whose list could be a real triangle?`,
        options: [r`$45°$, $60°$, $85°$`, r`$50°$, $60°$, $80°$`, r`$40°$, $60°$, $70°$`, r`$45°$, $60°$, $75°$`],
        correctAnswer: 3,
        explanation: r`The angles must add to exactly $180°$, and $45 + 60 + 75 = 180$. The list with $85°$ adds to $190°$, the list with $40°$ adds to $170°$, and the list with $50°$ adds to $190°$, so none of those can be a triangle.`,
      },
      {
        question: r`A carpenter cuts a triangular block of wood. Its corners measure $90°$, $x°$ and $2x°$. What is the value of $x$?`,
        options: [r`$x = 30$`, r`$x = 45$`, r`$x = 90$`, r`$x = 60$`],
        correctAnswer: 0,
        explanation: r`The angles add to 180, so $90 + x + 2x = 180$. That gives $3x = 90$ and $x = 30$. Getting 60 is the value of $2x$, 45 splits the leftover $90°$ evenly, and 90 stops at $3x = 90$ without dividing by 3.`,
      },
    ],
  },
  [r`When two straight lines cross, what is true about the angles directly across from each other?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A pair of scissors is made of two straight bars that cross at a pin. The blades open to $35°$. What is the angle directly across the pin, between the handles?`,
        options: [r`$145°$`, r`$70°$`, r`$35°$`, r`$55°$`],
        correctAnswer: 2,
        explanation: r`Angles directly across from each other at a crossing are equal, so the handles are also $35°$ apart. Getting $145°$ is the angle beside the blades, $55°$ subtracts from $90°$, and $70°$ doubles the angle.`,
      },
      {
        question: r`Two straight lines cross. Two angles directly across from each other measure $60°$ and $(x + 15)°$. What is $x$?`,
        options: [r`$x = 60$`, r`$x = 45$`, r`$x = 75$`, r`$x = 105$`],
        correctAnswer: 1,
        explanation: r`Angles across from each other are equal, so $x + 15 = 60$ and $x = 45$. Getting 75 adds 15 instead of subtracting it, 60 forgets the 15, and 105 comes from making the two angles add to $180°$.`,
      },
      {
        question: r`Two straight streets cross. The angles on opposite sides of the crossing measure $3x°$ and $75°$, and they are directly across from each other. What is $x$?`,
        options: [r`$x = 35$`, r`$x = 72$`, r`$x = 75$`, r`$x = 25$`],
        correctAnswer: 3,
        explanation: r`Angles directly across from each other are equal, so $3x = 75$ and $x = 25$. Getting 35 makes the two angles add to $180°$, 72 subtracts 3 instead of dividing by 3, and 75 stops at the value of $3x$.`,
      },
      {
        question: r`Two straight lines cross. Two angles directly across from each other add up to $160°$. How big is each of these two angles?`,
        options: [r`$80°$`, r`$100°$`, r`$160°$`, r`$20°$`],
        correctAnswer: 0,
        explanation: r`The two angles are equal, so each is half of the total: $160 \div 2 = 80°$. Getting $160°$ is both angles together, $20°$ comes from $180 - 160$, and $100°$ is the size of the angles next to them.`,
      },
      {
        question: r`Two straight fence rails cross. One angle at the crossing is $65°$. What do that angle and the angle directly across from it add up to?`,
        options: [r`$180°$`, r`$115°$`, r`$130°$`, r`$65°$`],
        correctAnswer: 2,
        explanation: r`The angle directly across is also $65°$, so the two add to $65 + 65 = 130°$. Getting $180°$ is the total for two angles next to each other, $65°$ is only one of the angles, and $115°$ is the angle beside it.`,
      },
      {
        question: r`Two straight bars cross at a bolt. The angle on the left side is $50°$. Someone turns the bars until that angle is $8°$ bigger. What is the angle directly across from it now?`,
        options: [r`$50°$`, r`$58°$`, r`$122°$`, r`$42°$`],
        correctAnswer: 1,
        explanation: r`The angle on the left is now $50 + 8 = 58°$, and the angle directly across always matches it, so it is $58°$ too. Getting $50°$ assumes the other side stays put, $42°$ assumes it shrinks by 8, and $122°$ is the angle above or below.`,
      },
    ],
  },
  [r`What do supplementary angles add up to? What about complementary angles?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The square corner of a picture frame is cut into two angles. One of them is $38°$. What is the other?`,
        options: [r`$38°$`, r`$142°$`, r`$52°$`, r`$128°$`],
        correctAnswer: 2,
        explanation: r`A square corner is $90°$, so the two angles are complementary: $90 - 38 = 52°$. Getting $142°$ uses $180°$, the straight-line total. Getting $38°$ assumes the corner was cut evenly, and $128°$ adds 38 to 90 instead of subtracting.`,
      },
      {
        question: r`Two pieces of tile must fit together to form a straight edge. Which pair of angles will work?`,
        options: [r`$110°$ and $70°$`, r`$120°$ and $70°$`, r`$110°$ and $80°$`, r`$50°$ and $40°$`],
        correctAnswer: 0,
        explanation: r`A straight edge is $180°$, so the angles must be supplementary, and $110 + 70 = 180$. The pair $50°$ and $40°$ adds to $90°$, which makes a square corner. The other two pairs each add to $190°$, which is too much.`,
      },
      {
        question: r`Two angles are complementary, and they are the same size. How big is each one?`,
        options: [r`$90°$`, r`$60°$`, r`$30°$`, r`$45°$`],
        correctAnswer: 3,
        explanation: r`Complementary angles add to $90°$, so two equal ones are $90 \div 2 = 45°$ each. Getting $90°$ is half of $180°$, the supplementary total. Getting $30°$ or $60°$ comes from splitting $90°$ or $180°$ into three parts instead of two.`,
      },
      {
        question: r`Two angles form a straight line. The larger angle is twice the size of the smaller one. How big is the smaller angle?`,
        options: [r`$120°$`, r`$60°$`, r`$30°$`, r`$90°$`],
        correctAnswer: 1,
        explanation: r`The angles are $x$ and $2x$, and a straight line is $180°$, so $3x = 180$ and $x = 60°$. Getting $120°$ is the larger angle, $30°$ uses a total of $90°$, and $90°$ splits the straight line evenly.`,
      },
      {
        question: r`Two angles, $50°$ and $(x + 20)°$, fit together to make a right angle. What is $x$?`,
        options: [r`$x = 20$`, r`$x = 40$`, r`$x = 110$`, r`$x = 60$`],
        correctAnswer: 0,
        explanation: r`A right angle is $90°$, so $50 + x + 20 = 90$. That gives $x + 70 = 90$ and $x = 20$. Getting 40 is the whole second angle, 60 adds 20 to that angle instead of subtracting it, and 110 comes from using $180°$.`,
      },
      {
        question: r`Three angles sit next to each other and together form a straight line. Two of them are $60°$ and $45°$. What is the third?`,
        options: [r`$105°$`, r`$120°$`, r`$75°$`, r`$255°$`],
        correctAnswer: 2,
        explanation: r`A straight line is $180°$, so the third angle is $180 - 60 - 45 = 75°$. Getting $105°$ is the sum of the two known angles, $120°$ subtracts only the $60°$, and $255°$ uses a full turn of $360°$.`,
      },
    ],
  },
  [r`What is the Pythagorean theorem, and which side is $c$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The sides of a right triangle are 5, 12 and 13. Which equation puts the numbers in the right places?`,
        options: [r`$5^{2} + 13^{2} = 12^{2}$`, r`$5^{2} + 12^{2} = 13^{2}$`, r`$(5 + 12)^{2} = 13^{2}$`, r`$12^{2} + 13^{2} = 5^{2}$`],
        correctAnswer: 1,
        explanation: r`The longest side, 13, is the hypotenuse, so it stands alone: $25 + 144 = 169$. The equations that put 12 or 5 alone treat a shorter side as the hypotenuse. Squaring $5 + 12$ gives 289, because you must square each side before adding.`,
      },
      {
        question: r`Nina flies a kite on a straight, tight string 10 meters long. The kite is above a spot 6 meters away from her hand, measured level. How high is the kite above her hand?`,
        options: [r`64 meters`, r`16 meters`, r`4 meters`, r`8 meters`],
        correctAnswer: 3,
        explanation: r`The string is the hypotenuse, so $6^{2} + b^{2} = 10^{2}$. That gives $b^{2} = 100 - 36 = 64$ and $b = 8$ meters. Getting 4 subtracts the lengths, 16 adds them, and 64 forgets the square root.`,
      },
      {
        question: r`Omar walks 3 blocks east and then 4 blocks north. How far is he from his starting point in a straight line?`,
        options: [r`5 blocks`, r`25 blocks`, r`1 block`, r`7 blocks`],
        correctAnswer: 0,
        explanation: r`East and north make a right angle, so the straight line is the hypotenuse: $3^{2} + 4^{2} = 25$ and $\sqrt{25} = 5$ blocks. Getting 7 is the distance he walked, 1 is the difference, and 25 forgets the square root.`,
      },
      {
        question: r`Two boards, 2 feet and 5 feet long, meet at a square corner. A straight string $c$ feet long joins their free ends. What is $c^{2}$?`,
        options: [r`$c^{2} = 49$`, r`$c^{2} = 7$`, r`$c^{2} = 29$`, r`$c^{2} = 14$`],
        correctAnswer: 2,
        explanation: r`The string is the hypotenuse, so square each leg and then add: $2^{2} + 5^{2} = 4 + 25 = 29$. Getting 49 adds first and then squares, 14 doubles each leg instead of squaring it, and 7 only adds the legs.`,
      },
      {
        question: r`A rectangular TV screen measures 20 inches from corner to opposite corner. The screen is 12 inches tall. How wide is it?`,
        options: [r`8 inches`, r`256 inches`, r`32 inches`, r`16 inches`],
        correctAnswer: 3,
        explanation: r`The corner-to-corner line is the hypotenuse, so $12^{2} + b^{2} = 20^{2}$. That gives $b^{2} = 400 - 144 = 256$ and $b = 16$ inches. Getting 8 subtracts the lengths, 32 adds them, and 256 forgets the square root.`,
      },
      {
        question: r`A rectangular field is 24 yards long and 7 yards wide. A straight path crosses it from one corner to the opposite corner. How long is the path?`,
        options: [r`17 yards`, r`25 yards`, r`625 yards`, r`31 yards`],
        correctAnswer: 1,
        explanation: r`The path is the hypotenuse of a right triangle with legs 24 and 7: $576 + 49 = 625$, and $\sqrt{625} = 25$ yards. Getting 31 adds the two sides, 17 subtracts them, and 625 forgets to take the square root.`,
      },
    ],
  },
}
