import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-geometry-basics-advanced`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Scale factors when only some dimensions change: a cylinder's radius is multiplied by $3$ and its height is halved. By what factor does the volume change?`]: {
    question: r`A cone's radius is tripled and its height is cut to one-ninth of its original value. What happens to the cone's volume?`,
    options: [r`It stays the same.`, r`It is cut to one-third.`, r`It is $3$ times as great.`, r`It is $9$ times as great.`],
    correctAnswer: 0,
    explanation: r`Volume uses $r^{2}h$, so the factor is $3^{2} \times \frac{1}{9} = 1$ and the volume does not change. Cutting it to one-third comes from $3 \times \frac{1}{9}$, with the radius factor not squared. Nine times as great ignores the height, and $3$ times as great ignores the height and the square.`,
  },
  [r`From an area ratio to a volume ratio: a sphere's surface area becomes $4$ times as great. By what percent does its volume increase?`]: {
    question: r`Two solid stone lions are similar in shape. Their surface areas are in the ratio $9 : 25$, and the smaller lion has a volume of $81$ cubic feet. What is the volume, in cubic feet, of the larger lion?`,
    options: [r`$225$`, r`$135$`, r`$625$`, r`$375$`],
    correctAnswer: 3,
    explanation: r`The area factor is $\frac{25}{9}$, so the length factor is $\frac{5}{3}$ and the volume factor is $\frac{125}{27}$: $81 \times \frac{125}{27} = 375$. The value $225$ applies the area factor to the volume and $135$ applies the length factor. The value $625$ squares the area factor when it should take its square root first.`,
  },
  [r`Two exponents in one problem: a similar copy of a solid figure has every length $3$ times as great. By what factor does the material in it change, and by what factor does the coating on its surface change?`]: {
    question: r`A solid wax figure uses $50$ grams of wax and has $30$ square centimeters of glitter coating on its surface. A similar figure is made with every length twice as great. How much wax and how much coating does the larger figure need?`,
    options: [r`$200$ grams and $240$ square centimeters`, r`$400$ grams and $120$ square centimeters`, r`$400$ grams and $240$ square centimeters`, r`$200$ grams and $120$ square centimeters`],
    correctAnswer: 1,
    explanation: r`Wax fills a volume, so it takes $2^{3} = 8$: $50 \times 8 = 400$ grams. The coating covers a surface, so it takes $2^{2} = 4$: $30 \times 4 = 120$ square centimeters. The pair $200$ and $240$ swaps the two exponents, and the other two pairs use one exponent for both quantities.`,
  },
  [r`A smaller copy inside the solid: a cone held point down is filled to $\frac{2}{3}$ of its height. What fraction of its capacity is filled?`]: {
    question: r`A metal funnel in the shape of a cone, with its tip plugged and pointing down, has a capacity of $250$ milliliters. Syrup is poured in until it reaches two-fifths of the funnel's height. How many milliliters of syrup are in the funnel?`,
    options: [r`$16$`, r`$100$`, r`$40$`, r`$234$`],
    correctAnswer: 0,
    explanation: r`The syrup is a smaller copy of the cone with length factor $\frac{2}{5}$, so it holds $\left(\frac{2}{5}\right)^{3} = \frac{8}{125}$ of the capacity: $250 \times \frac{8}{125} = 16$. The value $100$ applies $\frac{2}{5}$ straight to the volume and $40$ squares it. The value $234$ is the empty space above the syrup.`,
  },
  [r`Measure from the point: a cone is cut parallel to its base, one-fourth of the way up from the base. What fraction of the volume is in the piece that contains the base?`]: {
    question: r`A solid clay cone has a volume of $250$ cubic centimeters. It is cut parallel to its base, two-fifths of the way up from the base. What is the volume, in cubic centimeters, of the piece that contains the base?`,
    options: [r`$54$`, r`$234$`, r`$100$`, r`$196$`],
    correctAnswer: 3,
    explanation: r`The copy is the top piece, and its height is $\frac{3}{5}$ of the whole, so it holds $250 \times \frac{27}{125} = 54$ and the base piece holds $250 - 54 = 196$. The value $54$ is the other piece. The value $234$ uses the factor $\frac{2}{5}$, measured from the wrong end, and $100$ takes two-fifths of the volume.`,
  },
  [r`A depth instead of a fraction: a cone-shaped tank, point down, is $12$ deep with top radius $9$. The water is $4$ deep. What radius goes into $\frac{1}{3}\pi r^{2}h$?`]: {
    question: r`A cone-shaped tank with its point down has a top radius of $10$ feet and is $15$ feet deep. The water in it is $6$ feet deep. What is the radius, in feet, of the water's surface?`,
    options: [r`$10$`, r`$4$`, r`$25$`, r`$1$`],
    correctAnswer: 1,
    explanation: r`The surface radius shrinks with the depth: $\frac{r}{6} = \frac{10}{15}$, so $r = 4$. The value $10$ keeps the top radius, which belongs only to a full tank. The value $25$ inverts the ratio, and $1$ subtracts the $9$ feet of missing depth from the radius.`,
  },
  [r`A trough is a prism: a trough whose cross-section is a triangle with its vertex down is filled to one-third of its depth. What fraction of its capacity is that?`]: {
    question: r`A feed trough is a prism whose cross-section is a triangle with its vertex pointing down. It holds $270$ liters when full. It is filled to two-thirds of its depth. How many liters does it contain?`,
    options: [r`$180$`, r`$80$`, r`$150$`, r`$120$`],
    correctAnswer: 3,
    explanation: r`Width and depth shrink together but the length does not, so the volume factor is $\left(\frac{2}{3}\right)^{2} = \frac{4}{9}$ and $270 \times \frac{4}{9} = 120$. The value $180$ applies $\frac{2}{3}$ straight to the volume. The value $80$ cubes the factor as if the trough were a cone, and $150$ is the room that is left.`,
  },
  [r`The problem ends with 'per cubic meter', 'per gram', or 'per square meter'. What is the guaranteed distractor?`]: {
    question: r`A solid block of marble measures $4$ cm by $5$ cm by $10$ cm. The marble has a density of $2.5$ grams per cubic centimeter. What is the mass of the block, in grams?`,
    options: [r`$200$`, r`$500$`, r`$80$`, r`$220$`],
    correctAnswer: 1,
    explanation: r`The volume is $4 \times 5 \times 10 = 200$ cubic centimeters, and the last multiplier gives $200 \times 2.5 = 500$ grams. The value $200$ is the volume with the density never applied. The value $80$ divides by the density, and $220$ is the block's surface area.`,
  },
  [r`A tank is described by its diameter, such as 'base diameter $10$ feet'. What goes into $\pi r^{2}h$, and what does the slip cost?`]: {
    question: r`A cylindrical candle has a diameter of $6$ cm and a height of $10$ cm. What is its volume, in cubic centimeters?`,
    options: [r`$90\pi$`, r`$360\pi$`, r`$60\pi$`, r`$30\pi$`],
    correctAnswer: 0,
    explanation: r`The radius is half the diameter, $3$, so the volume is $\pi(3)^{2}(10) = 90\pi$. The value $360\pi$ uses the diameter $6$ as the radius, which multiplies the volume by $4$. The value $60\pi$ is the area of the side, and $30\pi$ does not square the radius.`,
  },
  [r`A cone has base radius $8$ and SLANT height $17$. What height goes into the volume formula?`]: {
    question: r`A cone has a base radius of $3$ cm and a slant height of $5$ cm. What is its volume, in cubic centimeters?`,
    options: [r`$15\pi$`, r`$12\pi$`, r`$36\pi$`, r`$45\pi$`],
    correctAnswer: 1,
    explanation: r`The height is $\sqrt{5^{2} - 3^{2}} = 4$, so the volume is $\frac{1}{3}\pi(3)^{2}(4) = 12\pi$. The value $15\pi$ uses the slant height $5$ as the height. The value $36\pi$ leaves off the $\frac{1}{3}$, and $45\pi$ makes both mistakes.`,
  },
  [r`A rate problem asks 'how many HOURS' but gives the rate per minute, or mixes liters with cubic meters.`]: {
    question: r`An empty tank holds $9$ cubic meters. A pump adds water at a constant $50$ liters per minute. ($1$ cubic meter $= 1000$ liters.) How many hours does it take to fill the tank?`,
    options: [r`$180$`, r`$0.18$`, r`$3$`, r`$18$`],
    correctAnswer: 2,
    explanation: r`The tank holds $9000$ liters, so filling takes $9000 \div 50 = 180$ minutes, which is $3$ hours. The value $180$ is the minute count, left unconverted. The value $0.18$ divides $9$ by $50$ with no unit conversion, and $18$ divides the minutes by $10$ in place of $60$.`,
  },
  [r`A composite item: a cube with a sphere removed, or a cone filled partway. What must you decide before computing?`]: {
    question: r`A solid cube of clay has edges of $4$ cm. A hole with a $1$ cm by $1$ cm square cross-section is cut straight through the cube from one face to the opposite face. What is the volume, in cubic centimeters, of the clay that remains?`,
    options: [r`$4$`, r`$64$`, r`$63$`, r`$60$`],
    correctAnswer: 3,
    explanation: r`The cube has volume $64$ and the hole removes $1 \times 1 \times 4 = 4$, so $60$ cubic centimeters remain. The value $4$ is the piece removed, which is not what was asked. The value $64$ ignores the hole, and $63$ removes only a $1$ cm cube.`,
  },
  [r`Inside dimensions: an open-top box has walls and a base that are each $2$ cm thick. How do you get the inside length, width and height from the outside ones?`]: {
    question: r`An open-top wooden box measures $20$ cm by $14$ cm by $10$ cm on the outside. Its walls and base are each $2$ cm thick. What is the volume of the inside of the box, in cubic centimeters?`,
    options: [r`$1280$`, r`$2800$`, r`$960$`, r`$1728$`],
    correctAnswer: 0,
    explanation: r`Length and width each lose two walls and the height loses only the base: $16 \times 10 \times 8 = 1280$. The value $2800$ uses the outside dimensions. The value $960$ takes $4$ off the height as well, and $1728$ takes only $2$ off the length and the width.`,
  },
  [r`What stays the same: a solid is melted and recast, with no loss, as a different shape. What carries over, and what does not?`]: {
    question: r`A solid wax cylinder of radius $3$ cm and height $8$ cm is melted and recast, with no loss, as a cone of radius $6$ cm. What is the height of the cone, in centimeters?`,
    options: [r`$6$`, r`$2$`, r`$8$`, r`$18$`],
    correctAnswer: 0,
    explanation: r`The volume $\pi(3)^{2}(8) = 72\pi$ carries over, so $\frac{1}{3}\pi(6)^{2}h = 72\pi$ gives $12h = 72$ and $h = 6$. The value $2$ leaves the $\frac{1}{3}$ off the cone. The value $8$ assumes the height carries over, and $18$ multiplies by $3$ twice.`,
  },
  [r`A blend: two liquids with different densities are mixed and the volumes add. How do you find the density of the blend?`]: {
    question: r`A chemist blends $160$ grams of a liquid with density $0.8$ grams per milliliter and $360$ grams of a liquid with density $1.2$ grams per milliliter. The volumes add with no loss. What is the density of the blend, in grams per milliliter?`,
    options: [r`$1.00$`, r`$0.96$`, r`$1.04$`, r`$2.00$`],
    correctAnswer: 2,
    explanation: r`The volumes are $160 \div 0.8 = 200$ and $360 \div 1.2 = 300$ milliliters, so the density is $520 \div 500 = 1.04$. The value $1.00$ averages the two densities, which works only for equal volumes. The value $0.96$ swaps the two volumes, and $2.00$ adds the densities.`,
  },
  [r`The density changes: a substance melts or hardens and its density changes. What is conserved, and how do you get the new volume?`]: {
    question: r`A baker pours $360$ grams of batter with a density of $1.2$ grams per cubic centimeter into a pan. It bakes, with no loss of mass, into a cake with a density of $0.4$ grams per cubic centimeter. What is the volume of the cake, in cubic centimeters?`,
    options: [r`$300$`, r`$144$`, r`$900$`, r`$432$`],
    correctAnswer: 2,
    explanation: r`The mass is still $360$ grams, so the new volume is $360 \div 0.4 = 900$. The value $300$ is the batter's volume, carried over as if volume were conserved. The value $144$ multiplies the mass by the new density, and $432$ multiplies it by the old one.`,
  },
  [r`A tank fills at a constant rate, and the question asks how much longer it takes after the first $30$ minutes. What is the set-up?`]: {
    question: r`An empty rectangular tank measures $4$ feet by $5$ feet by $6$ feet. Water is added at a constant $2$ cubic feet per minute. How many more minutes after the first $12$ minutes does it take to fill the tank?`,
    options: [r`$60$`, r`$108$`, r`$48$`, r`$24$`],
    correctAnswer: 2,
    explanation: r`The tank holds $120$ cubic feet, so the whole fill takes $120 \div 2 = 60$ minutes and $60 - 12 = 48$ remain. The value $60$ is the whole fill time. The value $108$ subtracts $12$ minutes from $120$ cubic feet, and $24$ is the number of cubic feet added in the first $12$ minutes.`,
  },
  [r`Count the faces, round up: paint is sold only in whole cans and the question asks for the least cost. What are the two steps that lose points?`]: {
    question: r`A shed is a box $4$ meters long, $3$ meters wide and $2$ meters high with a flat roof. The four walls and the roof are to be painted, not the floor. A can of paint covers $15$ square meters, cans are sold only whole, and each costs $20$ dollars. What is the least the paint can cost, in dollars?`,
    options: [r`$40$`, r`$80$`, r`$53$`, r`$60$`],
    correctAnswer: 3,
    explanation: r`The walls are $2(4 \cdot 2) + 2(3 \cdot 2) = 28$ and the roof is $12$, a total of $40$ square meters; $40 \div 15 \approx 2.7$, so $3$ cans cost $60$ dollars. The value $40$ rounds down to $2$ cans. The value $80$ paints the floor too, which needs $4$ cans, and $53$ prices a fraction of a can.`,
  },
  [r`A pyramid has a square base of edge $18$ and a height of $12$. What length is the height of each triangular face?`]: {
    question: r`A pyramid has a square base with edges of $14$ feet and a height of $24$ feet. What is the total area, in square feet, of its four triangular faces?`,
    options: [r`$672$`, r`$700$`, r`$1400$`, r`$896$`],
    correctAnswer: 1,
    explanation: r`The slant height is $\sqrt{24^{2} + 7^{2}} = 25$, so the four faces have area $4 \times \frac{1}{2}(14)(25) = 700$. The value $672$ uses the pyramid's height $24$ as the height of each face. The value $1400$ leaves out the $\frac{1}{2}$, and $896$ adds the square base.`,
  },
  [r`The space diagonal: what is the longest rod that fits inside a box that is $l$ by $w$ by $h$?`]: {
    question: r`A storage box measures $3$ inches by $4$ inches by $12$ inches inside. What is the length, in inches, of the longest straight rod that fits inside it?`,
    options: [r`$5$`, r`$19$`, r`$13$`, r`$\sqrt{160}$`],
    correctAnswer: 2,
    explanation: r`The longest rod lies along the space diagonal: $\sqrt{9 + 16 + 144} = \sqrt{169} = 13$. The value $5$ is the diagonal of the $3$-by-$4$ face only. The value $\sqrt{160}$ is the diagonal of the $4$-by-$12$ face, and $19$ adds the three edges.`,
  },
}
