import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-area-volume`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Area of a triangle?`]: {
    question: r`A triangular sail has edges of $13$ feet, $14$ feet and $15$ feet. The corner opposite the $14$-foot edge is $12$ feet from that edge, measured at a right angle to it. How many square feet of cloth does the sail contain?`,
    options: [r`$91$`, r`$105$`, r`$84$`, r`$168$`],
    correctAnswer: 2,
    explanation: r`The height must be perpendicular to the base, so use the $14$-foot edge with the $12$-foot distance: $\frac{1}{2}(14)(12) = 84$. $168$ leaves out the $\frac{1}{2}$. $91$ and $105$ use a slanted edge ($13$ or $15$) in place of the perpendicular height.`,
  },
  [r`Volume of a cylinder?`]: {
    question: r`A soup can is a right circular cylinder that measures $10$ cm across its circular top and stands $6$ cm tall. How much soup, in cubic centimeters, does the can hold when full?`,
    options: [r`$150\pi$`, r`$60\pi$`, r`$300\pi$`, r`$600\pi$`],
    correctAnswer: 0,
    explanation: r`The distance across the top is the diameter, so the radius is $5$ and $V = \pi(5)^2(6) = 150\pi$. $600\pi$ uses the diameter $10$ as the radius. $60\pi$ is $2\pi rh$, the area of the curved side, and $300\pi$ multiplies radius by diameter instead of squaring the radius.`,
  },
  [r`Area formulas: rectangle, parallelogram and trapezoid?`]: {
    question: r`A tabletop is a trapezoid. Its two parallel edges are $9$ inches and $15$ inches long, each of the other two edges is $5$ inches long, and the parallel edges are $4$ inches apart. What is the area of the tabletop, in square inches?`,
    options: [r`$60$`, r`$96$`, r`$120$`, r`$48$`],
    correctAnswer: 3,
    explanation: r`The height is the perpendicular distance between the parallel edges, $4$, so $A = \frac{1}{2}(9 + 15)(4) = 48$. $60$ uses the slanted edge $5$ as the height. $96$ leaves out the $\frac{1}{2}$, and $120$ makes both mistakes.`,
  },
  [r`What is the sum of the interior angles of a polygon with $n$ sides?`]: {
    question: r`A sign maker cuts a road sign in the shape of a regular decagon ($10$ equal sides and $10$ equal angles). What is the measure of each corner angle of the sign?`,
    options: [r`$36^{\circ}$`, r`$144^{\circ}$`, r`$162^{\circ}$`, r`$180^{\circ}$`],
    correctAnswer: 1,
    explanation: r`The angles total $(10 - 2) \times 180^{\circ} = 1440^{\circ}$, and a regular decagon shares that equally: $\frac{1440^{\circ}}{10} = 144^{\circ}$. $180^{\circ}$ multiplies by $n$ instead of $n - 2$, and $162^{\circ}$ uses $n - 1$. $36^{\circ}$ is $\frac{360^{\circ}}{10}$, the exterior angle.`,
  },
  [r`How do you find the area of a shaded region?`]: {
    question: r`A rectangular metal plate is $12$ cm by $6$ cm. Two circular holes, each of radius $3$ cm, are punched out of it side by side so that they do not overlap. What is the area, in square centimeters, of the metal that remains?`,
    options: [r`$72 - 9\pi$`, r`$72 - 12\pi$`, r`$72 - 18\pi$`, r`$72 - 36\pi$`],
    correctAnswer: 2,
    explanation: r`Subtract what is removed from the whole: the plate is $72$ and each hole is $\pi(3)^2 = 9\pi$, so $72 - 18\pi$ remains. $72 - 9\pi$ removes only one hole. $72 - 12\pi$ subtracts the two circumferences ($2 \times 6\pi$) instead of areas, and $72 - 36\pi$ counts each hole as $18\pi$, double its real area.`,
  },
  [r`How do you find the area of a slanted polygon on the coordinate plane?`]: {
    question: r`A triangle is drawn on a coordinate grid with corners at $(0, 0)$, $(6, 2)$ and $(2, 5)$. None of its sides is horizontal or vertical. How many square units does it enclose?`,
    options: [r`$13$`, r`$15$`, r`$17$`, r`$26$`],
    correctAnswer: 0,
    explanation: r`Box it in the $6$ by $5$ rectangle (area $30$) and subtract the three corner right triangles: $\frac{1}{2}(6)(2) = 6$, $\frac{1}{2}(4)(3) = 6$ and $\frac{1}{2}(2)(5) = 5$. That leaves $30 - 17 = 13$. $17$ is the part that should be subtracted, $15$ is half the box, and $26$ is twice the correct area.`,
  },
  [r`How do you find an altitude of a triangle when you know a different base and height?`]: {
    question: r`In triangle $PQR$, side $PQ$ is $20$ units long and corner $R$ is $9$ units from line $PQ$ (measured perpendicular to it). Side $QR$ is $15$ units long. How far is corner $P$ from line $QR$, measured perpendicular to it?`,
    options: [r`$6$`, r`$6.75$`, r`$24$`, r`$12$`],
    correctAnswer: 3,
    explanation: r`Use the area twice. With base $PQ$: $\frac{1}{2}(20)(9) = 90$. With base $QR$: $\frac{1}{2}(15)(h) = 90$, so $h = 12$. $6$ forgets the $\frac{1}{2}$ on the second base and $24$ forgets it on the first. $6.75$ scales $9$ by $\frac{15}{20}$, but a longer base has a shorter height, not a longer one.`,
  },
  [r`Volume of a cone, a pyramid and a sphere?`]: {
    question: r`A solid stone monument is a pyramid whose base is a square $9$ feet on each side. Its top point is $8$ feet above the base. How many cubic feet of stone does it contain?`,
    options: [r`$24$`, r`$216$`, r`$324$`, r`$648$`],
    correctAnswer: 1,
    explanation: r`$V = \frac{1}{3}Bh$ with base area $B = 9^2 = 81$: $\frac{1}{3}(81)(8) = 216$. $648$ leaves out the $\frac{1}{3}$ (that is the box with the same base and height). $324$ uses $\frac{1}{2}$ instead of $\frac{1}{3}$, and $24$ uses the side $9$ where the base area belongs.`,
  },
  [r`Surface area of a rectangular box, a cylinder and a sphere?`]: {
    question: r`An open storage bin is a rectangular box with no lid. Its floor is $10$ inches by $6$ inches and its walls are $4$ inches high. How many square inches of sheet metal make up the floor and the four walls?`,
    options: [r`$188$`, r`$124$`, r`$240$`, r`$248$`],
    correctAnswer: 0,
    explanation: r`A closed box would need $2(60 + 40 + 24) = 248$, and the missing lid is $10 \times 6 = 60$, so the bin uses $248 - 60 = 188$. $248$ still counts the lid. $124$ counts only one face of each pair, and $240$ is the volume $10 \times 6 \times 4$, not an area.`,
  },
  [r`What is the volume of any prism, whatever the shape of its end?`]: {
    question: r`A doorstop is a wedge with two identical flat ends that are right triangles with sides of $6$ cm, $8$ cm and $10$ cm. The two ends are parallel and $15$ cm apart, joined by three rectangular faces. How many cubic centimeters of rubber are in the doorstop?`,
    options: [r`$450$`, r`$600$`, r`$720$`, r`$360$`],
    correctAnswer: 3,
    explanation: r`The end is a right triangle with legs $6$ and $8$, so its area is $\frac{1}{2}(6)(8) = 24$, and the volume is $24 \times 15 = 360$. $720$ leaves out the $\frac{1}{2}$. $450$ and $600$ pair a leg with the hypotenuse $10$, which is not perpendicular to either leg.`,
  },
  [r`All lengths of a figure are multiplied by $k$. What happens to its area and its volume?`]: {
    question: r`Two vases have exactly the same shape but different sizes. The outside of the smaller vase has an area of $50$ square inches and the outside of the larger has an area of $72$ square inches. The smaller vase holds $250$ cubic inches. How many cubic inches does the larger vase hold?`,
    options: [r`$300$`, r`$360$`, r`$432$`, r`$518.4$`],
    correctAnswer: 2,
    explanation: r`The areas are in the ratio $50 : 72 = 25 : 36$, so lengths are in the ratio $5 : 6$ and volumes in the ratio $125 : 216$. Then $250 \times \frac{216}{125} = 432$. $360$ scales the volume by the area ratio $\frac{36}{25}$, $300$ by the length ratio $\frac{6}{5}$, and $518.4$ by the area ratio squared.`,
  },
  [r`A cylinder's radius and height change by different percents. How do you get the percent change in volume?`]: {
    question: r`A candle maker changes a cylindrical candle so that its radius is 30% larger and its height is 50% smaller. How does the amount of wax in the new candle compare with the amount in the old one?`,
    options: [r`It is 15.5% less`, r`It is 20% less`, r`It is 35% less`, r`It is 10% more`],
    correctAnswer: 0,
    explanation: r`Multiply the factors with the radius factor squared: $(1.3)^2(0.5) = 1.69 \times 0.5 = 0.845$, so the volume falls by 15.5%. "20% less" just adds $+30$ and $-50$. "35% less" forgets to square the radius factor ($1.3 \times 0.5 = 0.65$), and "10% more" doubles the 30% and then adds, $60 - 50$.`,
  },
  [r`How long is the longest rod that fits in a box, and how do you get a cone's height from its slant height?`]: {
    question: r`A carton is $4$ inches long, $4$ inches wide and $7$ inches tall. A thin straight drinking straw is placed inside so that it runs from one bottom corner to the top corner farthest from it. How long can the straw be without sticking out?`,
    options: [r`$4\sqrt{2}$ inches`, r`$9$ inches`, r`$\sqrt{65}$ inches`, r`$15$ inches`],
    correctAnswer: 1,
    explanation: r`The space diagonal is $\sqrt{4^2 + 4^2 + 7^2} = \sqrt{81} = 9$ inches. $\sqrt{65}$ inches is only the diagonal of a $4$ by $7$ side face, and $4\sqrt{2}$ inches is only the diagonal of the bottom. $15$ inches adds the three dimensions without squaring.`,
  },
  [r`Mass from density, time to fill a tank, pouring from one solid into another: what is the extra step?`]: {
    question: r`A sandbox is a rectangular box $5$ feet long, $2.5$ feet wide and $2$ feet deep. It is to be filled level to the top with sand that is sold only in whole sacks, each holding $4$ cubic feet. What is the smallest number of sacks that must be bought?`,
    options: [r`$6$`, r`$25$`, r`$100$`, r`$7$`],
    correctAnswer: 3,
    explanation: r`Geometry first: the volume is $5 \times 2.5 \times 2 = 25$ cubic feet. Then $25 \div 4 = 6.25$ sacks, and whole sacks round up to $7$. $6$ rounds down and leaves the box short of full. $25$ stops at the volume, and $100$ multiplies by $4$ instead of dividing.`,
  },
}
