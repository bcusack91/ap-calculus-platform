import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-circles-core-skills`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What is the radius of a circle?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A sprinkler stands at the exact center of a round lawn. Its water just reaches the edge of the lawn in every direction. Which measurement of the lawn matches how far the water travels from the sprinkler?`,
        options: [r`The circumference of the lawn`, r`The area of the lawn`, r`The diameter of the lawn`, r`The radius of the lawn`],
        correctAnswer: 3,
        explanation: r`The water goes from the center to the edge, and that distance is the radius. The diameter goes all the way across, from edge to edge. The circumference is the distance around the outside, and the area is the whole space the water covers.`,
      },
      {
        question: r`Point $P$ is the center of a circle. Points $A$ and $B$ are on the circle, and the straight line from $A$ to $B$ passes through $P$. Which statement is true?`,
        options: [r`$AB$ is a radius and $PA$ is not`, r`$PA$ and $PB$ are both radii`, r`$PA$ and $PB$ are both diameters`, r`$PA$ and $AB$ are both radii`],
        correctAnswer: 1,
        explanation: r`$PA$ and $PB$ each go from the center to the edge, so each one is a radius. $AB$ goes from edge to edge through the center, so it is a diameter, not a radius. $PA$ and $PB$ are each half of that diameter.`,
      },
    ],
  },
  [r`If you know the diameter of a circle, how do you get the radius?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The radius of a round pond is 11 meters. A straight bridge crosses the pond through its center, from edge to edge. How long is the bridge?`,
        options: [r`22 meters`, r`13 meters`, r`5.5 meters`, r`121 meters`],
        correctAnswer: 0,
        explanation: r`The bridge is a diameter, which is twice the radius: $2 \times 11 = 22$ meters. Getting 5.5 halves the radius, 13 adds 2 instead of multiplying by 2, and 121 squares the radius.`,
      },
      {
        question: r`A round table is 2 meters across through its center. What is its radius in centimeters? (1 meter is 100 centimeters.)`,
        options: [r`50 centimeters`, r`200 centimeters`, r`100 centimeters`, r`400 centimeters`],
        correctAnswer: 2,
        explanation: r`The diameter is 2 meters, so the radius is 1 meter, which is 100 centimeters. Getting 200 is the diameter in centimeters, 400 doubles the diameter, and 50 takes half twice.`,
      },
      {
        question: r`A round button has a diameter of 9 millimeters. What is its radius?`,
        options: [r`18 millimeters`, r`3 millimeters`, r`81 millimeters`, r`4.5 millimeters`],
        correctAnswer: 3,
        explanation: r`The radius is half the diameter, and $9 \div 2 = 4.5$ millimeters. Getting 18 doubles the diameter, 3 takes the square root of 9 instead of half, and 81 squares it.`,
      },
      {
        question: r`A large plate has a diameter of 16 cm. A small plate has a diameter of 10 cm. How much longer is the radius of the large plate than the radius of the small plate?`,
        options: [r`6 cm`, r`3 cm`, r`13 cm`, r`8 cm`],
        correctAnswer: 1,
        explanation: r`Halve each diameter first: the radii are 8 cm and 5 cm, and $8 - 5 = 3$ cm. Getting 6 subtracts the diameters, 13 adds the two radii, and 8 is the large plate's radius alone.`,
      },
      {
        question: r`A round rug is replaced with a bigger round rug. The new diameter is 3 times the old diameter. How does the new radius compare with the old radius?`,
        options: [r`It is 6 times as long`, r`It is 1.5 times as long`, r`It is 3 times as long`, r`It is exactly as long`],
        correctAnswer: 2,
        explanation: r`The radius is always half the diameter, so when the diameter becomes 3 times as long, the radius does too. For example, a diameter of 2 becomes 6, and the radius goes from 1 to 3. Getting 1.5 halves the 3, 6 doubles it, and the radius cannot stay the same when the rug grows.`,
      },
      {
        question: r`The diameter of a circle lies along a number line. One end is at 2 and the other end is at 10. What is the radius of the circle?`,
        options: [r`4 units`, r`6 units`, r`12 units`, r`8 units`],
        correctAnswer: 0,
        explanation: r`The diameter is $10 - 2 = 8$ units, so the radius is $8 \div 2 = 4$ units. Getting 8 is the diameter, 6 is where the center sits on the number line, and 12 adds the two end numbers.`,
      },
    ],
  },
  [r`What is the formula for the area of a circle?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A dinner plate is 12 inches across through its center. What is the area of the plate?`,
        options: [r`$6\pi$ square inches`, r`$144\pi$ square inches`, r`$36\pi$ square inches`, r`$12\pi$ square inches`],
        correctAnswer: 2,
        explanation: r`The radius is $12 \div 2 = 6$, and $6^{2} = 36$, so the area is $36\pi$ square inches. Getting $144\pi$ squares the diameter, $12\pi$ doubles the radius instead of squaring it, and $6\pi$ forgets to square the radius.`,
      },
      {
        question: r`The area of a round ice rink is $100\pi$ square meters. What is the radius of the rink?`,
        options: [r`50 meters`, r`25 meters`, r`20 meters`, r`10 meters`],
        correctAnswer: 3,
        explanation: r`Since $\pi r^{2} = 100\pi$, $r^{2} = 100$ and $r = 10$ meters. Getting 50 halves 100 instead of taking the square root, 25 divides by 4, and 20 is the diameter.`,
      },
      {
        question: r`A pizza shop makes a new round pizza with a radius 2 times as long as its small pizza. How does the area of the new pizza compare with the small one?`,
        options: [r`It is 4 times as large`, r`It is 2 times as large`, r`It is 8 times as large`, r`It is 6 times as large`],
        correctAnswer: 0,
        explanation: r`The radius is squared in the area formula, and $2^{2} = 4$, so the area is 4 times as large. For example, a radius of 1 gives $\pi$ and a radius of 2 gives $4\pi$. Getting 2 forgets to square, 8 multiplies by 2 three times, and 6 multiplies 2 by 3.`,
      },
      {
        question: r`A flat metal ring is a circle of radius 5 cm with a round hole of radius 1 cm cut from its center. What is the area of the metal that is left?`,
        options: [r`$16\pi$ square cm`, r`$24\pi$ square cm`, r`$26\pi$ square cm`, r`$8\pi$ square cm`],
        correctAnswer: 1,
        explanation: r`The full circle is $25\pi$ and the hole is $1\pi$, so $25\pi - \pi = 24\pi$ square cm. Getting $16\pi$ subtracts the radii first and then squares 4, $26\pi$ adds the hole, and $8\pi$ subtracts circumferences instead of areas.`,
      },
      {
        question: r`A round cake has a radius of 6 inches. It is cut into 4 equal slices. What is the area of the top of one slice?`,
        options: [r`$9\pi$ square inches`, r`$18\pi$ square inches`, r`$3\pi$ square inches`, r`$36\pi$ square inches`],
        correctAnswer: 0,
        explanation: r`The whole top is $6^{2}\pi = 36\pi$, and one of 4 equal slices is $36\pi \div 4 = 9\pi$ square inches. Getting $36\pi$ is the whole cake, $3\pi$ doubles 6 instead of squaring it before dividing by 4, and $18\pi$ is half the cake.`,
      },
      {
        question: r`A round rug has a radius of 6 feet. There are 3 feet in a yard. What is the area of the rug in square yards?`,
        options: [r`$36\pi$ square yards`, r`$4\pi$ square yards`, r`$2\pi$ square yards`, r`$12\pi$ square yards`],
        correctAnswer: 1,
        explanation: r`Change the radius to yards first: $6 \div 3 = 2$ yards. Then the area is $2^{2}\pi = 4\pi$ square yards. Getting $36\pi$ is the area in square feet, $12\pi$ divides that area by 3 only once, and $2\pi$ forgets to square the radius.`,
      },
    ],
  },
  [r`What is the formula for the circumference of a circle?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The distance around a round fountain is $30\pi$ feet. What is the radius of the fountain?`,
        options: [r`30 feet`, r`60 feet`, r`7.5 feet`, r`15 feet`],
        correctAnswer: 3,
        explanation: r`Since $2\pi r = 30\pi$, $2r = 30$ and $r = 15$ feet. Getting 30 is the diameter, 60 doubles instead of halving, and 7.5 halves one time too many.`,
      },
      {
        question: r`A jar lid is 8 cm across through its center. How long is a strip of tape that goes once around the edge of the lid?`,
        options: [r`$64\pi$ cm`, r`$4\pi$ cm`, r`$8\pi$ cm`, r`$16\pi$ cm`],
        correctAnswer: 2,
        explanation: r`The radius is $8 \div 2 = 4$ cm, so the distance around is $2\pi \times 4 = 8\pi$ cm. Getting $16\pi$ uses 8 as the radius, $4\pi$ forgets the 2 in the formula, and $64\pi$ squares the diameter.`,
      },
      {
        question: r`A wheel has a radius of 1 foot. It rolls along the ground for exactly 5 full turns. How far does it roll?`,
        options: [r`$5\pi$ feet`, r`$10\pi$ feet`, r`$2\pi$ feet`, r`$25\pi$ feet`],
        correctAnswer: 1,
        explanation: r`Each turn covers one circumference, $2\pi \times 1 = 2\pi$ feet, so 5 turns cover $10\pi$ feet. Getting $2\pi$ counts only one turn, $5\pi$ forgets the 2 in $2\pi r$, and $25\pi$ squares the 5.`,
      },
      {
        question: r`A round table top has a radius of 50 centimeters. There are 100 centimeters in a meter. What is the distance around the table top in meters?`,
        options: [r`$\pi$ meters`, r`$0.5\pi$ meters`, r`$2\pi$ meters`, r`$100\pi$ meters`],
        correctAnswer: 0,
        explanation: r`The radius is 50 centimeters, or 0.5 meter, so the circumference is $2\pi \times 0.5 = \pi$ meters. Getting $2\pi$ uses a radius of 1 meter, $0.5\pi$ forgets the 2, and $100\pi$ is the distance in centimeters, not meters.`,
      },
      {
        question: r`A round track is rebuilt so that its radius is 3 times as long as before. How does the distance around the track compare with the old distance?`,
        options: [r`It is 1.5 times as long`, r`It is 9 times as long`, r`It is 3 times as long`, r`It is 6 times as long`],
        correctAnswer: 2,
        explanation: r`Circumference is $2\pi r$, and the radius is not squared, so 3 times the radius gives 3 times the distance. Getting 9 is what happens to the area, 6 multiplies by the 2 in the formula again, and 1.5 halves the 3.`,
      },
      {
        question: r`Ella walks exactly halfway around a circular lake. The lake has a radius of 12 yards, and she stays on its edge. How far does she walk?`,
        options: [r`$72\pi$ yards`, r`$24\pi$ yards`, r`$6\pi$ yards`, r`$12\pi$ yards`],
        correctAnswer: 3,
        explanation: r`The full distance around is $2\pi \times 12 = 24\pi$ yards, and half of that is $12\pi$ yards. Getting $24\pi$ is the whole way around, $6\pi$ halves twice, and $72\pi$ is half of the area number, $144\pi$.`,
      },
    ],
  },
  [r`A circle question gives you the diameter. What should you do before using any formula?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A round pool is 10 meters across through its center. To find the area, Sam writes $\pi \times 10^{2}$. What did Sam do wrong?`,
        options: [r`He used the diameter in place of the radius`, r`He used the radius in place of the diameter`, r`He used $\pi$, but area does not need $\pi$`, r`He squared the number, but he should double it`],
        correctAnswer: 0,
        explanation: r`The distance across is the diameter, so Sam needed to halve 10 and use a radius of 5. He did not use the radius, so the mix-up is not the other way around. Squaring and multiplying by $\pi$ are both correct parts of the area formula.`,
      },
      {
        question: r`Each sentence below comes from a different circle problem. For which one must you halve the number before you put it in for $r$?`,
        options: [r`A clock hand reaches 40 cm from the center to the rim`, r`The radius of a round cushion is given as 40 cm`, r`The edge of a round sign is 40 cm from its center`, r`A round mirror is 40 cm wide straight across its center`],
        correctAnswer: 3,
        explanation: r`The distance straight across the center is the diameter, so the mirror's 40 cm must be halved to get a radius of 20 cm. The sign and the clock hand both give a distance from center to edge, which is already the radius. The cushion's radius is given directly.`,
      },
    ],
  },
  [r`What is the standard equation of a circle on the xy-plane?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A designer draws a round logo on a grid. The middle of the logo is at $(-1, 4)$, and every point on its edge is 3 units from the middle. Which equation draws the edge?`,
        options: [r`$(x + 1)^{2} + (y - 4)^{2} = 3$`, r`$(x + 1)^{2} + (y - 4)^{2} = 9$`, r`$(x - 1)^{2} + (y + 4)^{2} = 9$`, r`$(x - 1)^{2} + (y - 4)^{2} = 9$`],
        correctAnswer: 1,
        explanation: r`Subtracting $-1$ turns into $x + 1$, the $y$ part is $y - 4$, and $3^{2} = 9$. Using $(x - 1)$ with $(y + 4)$ puts the center at $(1, -4)$, and using $(x - 1)$ with $(y - 4)$ puts it at $(1, 4)$. A right side of 3 forgets to square the radius.`,
      },
      {
        question: r`A circle has the equation $(x - 6)^{2} + (y - 1)^{2} = 16$. Which description matches it?`,
        options: [r`Center $(6, 1)$ and radius 16`, r`Center $(-6, -1)$ and radius 16`, r`Center $(6, 1)$ and radius 4`, r`Center $(-6, -1)$ and radius 4`],
        correctAnswer: 2,
        explanation: r`Matching the equation to $(x - h)^{2} + (y - k)^{2} = r^{2}$ gives $h = 6$, $k = 1$ and $r^{2} = 16$, so $r = 4$. A radius of 16 forgets the square root. A center of $(-6, -1)$ flips signs that the minus signs in the form already handle.`,
      },
      {
        question: r`On a park map, a round fountain has its center at $(0, 3)$, and its edge is 2 units from the center. Which equation describes the edge?`,
        options: [r`$x^{2} + (y - 3)^{2} = 4$`, r`$x^{2} + (y + 3)^{2} = 4$`, r`$x^{2} + (y - 3)^{2} = 2$`, r`$(x - 3)^{2} + y^{2} = 4$`],
        correctAnswer: 0,
        explanation: r`With $h = 0$ the first part is just $x^{2}$, the second part is $(y - 3)^{2}$, and the right side is $2^{2} = 4$. Using $(x - 3)^{2} + y^{2}$ swaps the coordinates, $y + 3$ puts the center at $(0, -3)$, and a right side of 2 forgets to square the radius.`,
      },
      {
        question: r`A round coin drawn on a grid is 12 units wide, measured straight across its middle at $(1, 5)$. Which equation describes the rim of the coin?`,
        options: [r`$(x - 1)^{2} + (y - 5)^{2} = 6$`, r`$(x - 1)^{2} + (y - 5)^{2} = 12$`, r`$(x - 1)^{2} + (y - 5)^{2} = 144$`, r`$(x - 1)^{2} + (y - 5)^{2} = 36$`],
        correctAnswer: 3,
        explanation: r`The radius is half of 12, which is 6, and the right side is $6^{2} = 36$. A right side of 144 squares the diameter, 12 uses the diameter itself, and 6 uses the radius without squaring it.`,
      },
      {
        question: r`A circle has its center at $(3, 2)$ and passes through the point $(3, 9)$, straight above the center. Which is its equation?`,
        options: [r`$(x - 3)^{2} + (y - 9)^{2} = 49$`, r`$(x - 3)^{2} + (y - 2)^{2} = 7$`, r`$(x - 3)^{2} + (y - 2)^{2} = 49$`, r`$(x - 3)^{2} + (y - 2)^{2} = 81$`],
        correctAnswer: 2,
        explanation: r`The radius is the distance from $(3, 2)$ up to $(3, 9)$, which is $9 - 2 = 7$, so the right side is $7^{2} = 49$. A right side of 7 forgets to square, and 81 squares the 9 instead of the distance. Using $y - 9$ puts the center at the edge point.`,
      },
      {
        question: r`The circle $(x - 4)^{2} + (y - 2)^{2} = 9$ is moved 3 units to the right without changing its size. Which is its new equation?`,
        options: [r`$(x - 1)^{2} + (y - 2)^{2} = 9$`, r`$(x - 7)^{2} + (y - 2)^{2} = 9$`, r`$(x - 4)^{2} + (y - 2)^{2} = 36$`, r`$(x - 4)^{2} + (y - 5)^{2} = 9$`],
        correctAnswer: 1,
        explanation: r`The center starts at $(4, 2)$ and moves to $(7, 2)$, while the radius stays 3, so the equation is $(x - 7)^{2} + (y - 2)^{2} = 9$. Using $x - 1$ moves the circle left, $y - 5$ moves it up, and a right side of 36 makes the radius bigger instead of moving the circle.`,
      },
    ],
  },
  [r`In the equation $(x - h)^{2} + (y - k)^{2} = r^{2}$, what is the number on the right side?`]: {
    kind: 'calc',
    more: [
      {
        question: r`You are writing the equation of a circle with a radius of 9. What number goes on the right side of $(x - h)^{2} + (y - k)^{2} = r^{2}$?`,
        options: [r`18`, r`81`, r`9`, r`3`],
        correctAnswer: 1,
        explanation: r`The right side is the radius squared, and $9^{2} = 81$. Writing 9 forgets to square the radius, 18 doubles it instead of squaring it, and 3 takes the square root of 9, which goes the wrong way.`,
      },
      {
        question: r`What is the diameter of the circle $(x - 5)^{2} + (y - 8)^{2} = 100$?`,
        options: [r`20 units`, r`50 units`, r`10 units`, r`100 units`],
        correctAnswer: 0,
        explanation: r`The right side is $r^{2} = 100$, so the radius is 10 and the diameter is $2 \times 10 = 20$ units. Getting 10 stops at the radius, 100 reads the right side as a length, and 50 halves 100 instead of taking the square root.`,
      },
      {
        question: r`Two circles have the same center. The radius of the second circle is 2 times the radius of the first. How does the number on the right side of the second circle's equation compare with the first?`,
        options: [r`It is exactly the same`, r`It is 2 times as large`, r`It is 4 times as large`, r`It is 8 times as large`],
        correctAnswer: 2,
        explanation: r`The right side is the radius squared, so 2 times the radius gives $2^{2} = 4$ times the number. For example, radii of 3 and 6 give 9 and 36. Getting 2 forgets the square, 8 multiplies by 2 three times, and the number cannot stay the same when the radius changes.`,
      },
      {
        question: r`A circle has the equation $(x - 3)^{2} + (y - 4)^{2} = 121$. What is the area of the circle?`,
        options: [r`$242\pi$ square units`, r`$22\pi$ square units`, r`$11\pi$ square units`, r`$121\pi$ square units`],
        correctAnswer: 3,
        explanation: r`The right side is already $r^{2}$, and area is $\pi r^{2}$, so the area is $121\pi$ square units. Getting $11\pi$ uses the radius without squaring it, $22\pi$ is the circumference, and $242\pi$ doubles the area.`,
      },
      {
        question: r`A circle is centered at the origin and has a diameter of 6. What number completes its equation $x^{2} + y^{2} = \,?$`,
        options: [r`36`, r`3`, r`9`, r`6`],
        correctAnswer: 2,
        explanation: r`The radius is $6 \div 2 = 3$, and the right side is the radius squared, $3^{2} = 9$. Getting 36 squares the diameter, 6 uses the diameter itself, and 3 is the radius without squaring.`,
      },
      {
        question: r`Circle 1 is $x^{2} + y^{2} = 144$ and circle 2 is $x^{2} + y^{2} = 36$. How much longer is the radius of circle 1 than the radius of circle 2?`,
        options: [r`18 units`, r`54 units`, r`108 units`, r`6 units`],
        correctAnswer: 3,
        explanation: r`Take each square root first: the radii are $\sqrt{144} = 12$ and $\sqrt{36} = 6$, and $12 - 6 = 6$ units. Getting 108 subtracts the right sides, 54 halves that difference, and 18 adds the two radii.`,
      },
    ],
  },
  [r`How do you read the center from $(x + 2)^{2} + (y - 5)^{2} = 9$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A circle has the equation $(x - 8)^{2} + (y + 3)^{2} = 4$. At which point is its center?`,
        options: [r`$(8, -3)$`, r`$(8, 3)$`, r`$(-8, 3)$`, r`$(-8, -3)$`],
        correctAnswer: 0,
        explanation: r`The form has minus signs built in, so $x - 8$ gives $8$ and $y + 3$ gives $-3$: the center is $(8, -3)$. The point $(-8, 3)$ copies the signs as written. The points $(8, 3)$ and $(-8, -3)$ each get only one coordinate right.`,
      },
      {
        question: r`Where is the center of the circle $x^{2} + (y + 6)^{2} = 25$?`,
        options: [r`$(6, 0)$`, r`$(0, -6)$`, r`$(0, 6)$`, r`$(-6, 0)$`],
        correctAnswer: 1,
        explanation: r`Nothing is added to or subtracted from $x$, so the first coordinate is 0. The $y + 6$ part gives $-6$, so the center is $(0, -6)$. The point $(0, 6)$ forgets to flip the sign, and $(-6, 0)$ and $(6, 0)$ put the number in the wrong coordinate.`,
      },
      {
        question: r`A street light stands at $(-5, -9)$ on a town grid and lights the ground up to 2 units away. Which equation describes the edge of the lit ground?`,
        options: [r`$(x + 5)^{2} + (y - 9)^{2} = 4$`, r`$(x + 9)^{2} + (y + 5)^{2} = 4$`, r`$(x - 5)^{2} + (y - 9)^{2} = 4$`, r`$(x + 5)^{2} + (y + 9)^{2} = 4$`],
        correctAnswer: 3,
        explanation: r`Both coordinates are negative, so both signs show up as pluses: $(x + 5)^{2} + (y + 9)^{2} = 4$. Two minus signs give the center $(5, 9)$, and one plus with one minus gives $(-5, 9)$. Using 9 with $x$ and 5 with $y$ swaps the coordinates.`,
      },
      {
        question: r`Look at the circle $(x + 7)^{2} + (y - 2)^{2} = 1$. What is the $x$-coordinate of its center?`,
        options: [r`$7$`, r`$-2$`, r`$-7$`, r`$2$`],
        correctAnswer: 2,
        explanation: r`The $x$ part is $x + 7$, and flipping the sign gives $-7$. Getting $7$ copies the number without flipping the sign. Getting $2$ is the $y$-coordinate of the center, and $-2$ is the $y$ part with its sign copied as written.`,
      },
      {
        question: r`A radio tower sits at the center of the circle $(x + 6)^{2} + (y + 5)^{2} = 49$ on a map grid. Starting from the origin, how do you get to the tower?`,
        options: [r`Go 6 units left and 5 units up`, r`Go 6 units left and 5 units down`, r`Go 6 units right and 5 units down`, r`Go 6 units right and 5 units up`],
        correctAnswer: 1,
        explanation: r`Both plus signs flip to negatives, so the center is $(-6, -5)$, which is 6 left and 5 down. Going right and up uses $(6, 5)$, the signs as written. Going left and up, or right and down, flips only one of the two signs.`,
      },
      {
        question: r`The circle $(x + c)^{2} + (y - 1)^{2} = 9$ has its center at $(-12, 1)$. What is the value of $c$?`,
        options: [r`$c = 12$`, r`$c = 1$`, r`$c = -12$`, r`$c = 3$`],
        correctAnswer: 0,
        explanation: r`A center with $x$-coordinate $-12$ shows up in the equation as $x + 12$, so $c = 12$. Getting $-12$ copies the coordinate without flipping the sign, 1 is the number from the $y$ part, and 3 is the radius.`,
      },
    ],
  },
}
