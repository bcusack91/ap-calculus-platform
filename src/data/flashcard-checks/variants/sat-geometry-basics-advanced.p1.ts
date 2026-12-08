import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-geometry-basics-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Scale factors when only some dimensions change: a cylinder's radius is multiplied by $3$ and its height is halved. By what factor does the volume change?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A cylindrical drum is redesigned so that its radius is $50$ percent smaller and its height is $3$ times as great. What is the effect on its volume?`,
        options: [r`a $50$ percent increase`, r`a $25$ percent decrease`, r`a $75$ percent decrease`, r`a $150$ percent increase`],
        correctAnswer: 1,
        explanation: r`The factor is $(0.5)^{2}(3) = 0.75$, a $25$ percent decrease. A $50$ percent increase comes from $0.5 \times 3 = 1.5$, with the radius not squared. A $75$ percent decrease ignores the height, and a $150$ percent increase adds the stated changes of $-50$ and $+200$ percent.`,
      },
      {
        question: r`A gift box with a square base has a volume of $40$ cubic inches. A larger box has base edges twice as long and a height $50$ percent greater. What is the volume, in cubic inches, of the larger box?`,
        options: [r`$120$`, r`$160$`, r`$240$`, r`$480$`],
        correctAnswer: 2,
        explanation: r`The base edge appears twice in the volume, so the factor is $2^{2}(1.5) = 6$ and the volume is $40 \times 6 = 240$. The value $120$ uses $2 \times 1.5 = 3$, counting the base edge once. The value $160$ ignores the height, and $480$ cubes the $2$ as if the height doubled too.`,
      },
      {
        question: r`A cylinder's radius is cut in half. By what number must its height be multiplied so that the volume stays the same?`,
        options: [r`$2$`, r`$8$`, r`$4$`, r`$\frac{1}{4}$`],
        correctAnswer: 2,
        explanation: r`The radius factor $\frac{1}{2}$ is squared, which makes the volume $\frac{1}{4}$ as great, so the height must be multiplied by $4$. The value $2$ forgets to square the radius factor, $8$ cubes it, and $\frac{1}{4}$ is the change that needs undoing, not the multiplier that undoes it.`,
      },
      {
        question: r`A cylindrical water bottle is redesigned with a radius $20$ percent greater and a height $50$ percent greater. By what percent does its volume increase?`,
        options: [r`$116$`, r`$80$`, r`$70$`, r`$44$`],
        correctAnswer: 0,
        explanation: r`The factor is $(1.2)^{2}(1.5) = 1.44 \times 1.5 = 2.16$, an increase of $116$ percent. The value $80$ comes from $1.2 \times 1.5 = 1.8$, with the radius not squared. The value $70$ adds the two stated percents, and $44$ ignores the height.`,
      },
      {
        question: r`A cylindrical tank is rebuilt with $3$ times the height, and its volume becomes $12$ times as great. By what factor was its radius multiplied?`,
        options: [r`$4$`, r`$9$`, r`$2$`, r`$36$`],
        correctAnswer: 2,
        explanation: r`The volume factor is (radius factor)$^{2} \times 3 = 12$, so the radius factor squared is $4$ and the radius factor is $2$. The value $4$ stops before taking the square root. The value $9$ subtracts $3$ from $12$, and $36$ multiplies the two given numbers.`,
      },
      {
        question: r`A pyramid-shaped paperweight with a square base is redesigned so that each base edge is $10$ percent shorter and the height is doubled. What is the effect on its volume?`,
        options: [r`an $80$ percent increase`, r`a $90$ percent increase`, r`a $62$ percent increase`, r`a $19$ percent decrease`],
        correctAnswer: 2,
        explanation: r`The base area uses the edge twice, so the factor is $(0.9)^{2}(2) = 0.81 \times 2 = 1.62$, a $62$ percent increase. An $80$ percent increase comes from $0.9 \times 2 = 1.8$. A $90$ percent increase adds $-10$ and $+100$ percent, and a $19$ percent decrease ignores the height.`,
      },
    ],
  },
  [r`From an area ratio to a volume ratio: a sphere's surface area becomes $4$ times as great. By what percent does its volume increase?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A cube is enlarged so that the area of each face is $21$ percent greater. By what percent does the cube's volume increase?`,
        options: [r`$133.1$`, r`$21$`, r`$33.1$`, r`$10$`],
        correctAnswer: 2,
        explanation: r`The area factor is $1.21$, so the length factor is $\sqrt{1.21} = 1.1$ and the volume factor is $(1.1)^{3} = 1.331$, an increase of $33.1$ percent. The value $133.1$ reports the ratio as the increase. The value $21$ uses the area change for the volume, and $10$ is the change in the edge.`,
      },
      {
        question: r`A ball of bread dough, a sphere, rises until its surface area is $9$ times as great as before. Its volume is how many times as great as before?`,
        options: [r`$81$`, r`$27$`, r`$9$`, r`$3$`],
        correctAnswer: 1,
        explanation: r`An area factor of $9$ means a length factor of $\sqrt{9} = 3$, and the volume factor is $3^{3} = 27$. The value $81$ squares the area factor, $9$ uses the area factor for the volume, and $3$ is only the length factor.`,
      },
      {
        question: r`A block of ice in the shape of a cube grows until its volume is $8$ times as great. By what percent does its surface area increase?`,
        options: [r`$400$`, r`$300$`, r`$700$`, r`$100$`],
        correctAnswer: 1,
        explanation: r`A volume factor of $8$ means a length factor of $2$, so the area factor is $2^{2} = 4$, an increase of $300$ percent. The value $400$ reports the factor $4$ as the increase. The value $700$ is the percent increase in volume, and $100$ is the percent increase in the edge.`,
      },
      {
        question: r`Two juice cans are similar cylinders. The label that wraps the side of the small can has an area of $50$ square centimeters, and the label on the large can has an area of $200$ square centimeters. The small can holds $120$ milliliters. How many milliliters does the large can hold?`,
        options: [r`$960$`, r`$480$`, r`$240$`, r`$1920$`],
        correctAnswer: 0,
        explanation: r`The area factor is $\frac{200}{50} = 4$, so the length factor is $2$ and the volume factor is $8$: $120 \times 8 = 960$. The value $480$ applies the area factor $4$ to the volume and $240$ applies the length factor $2$. The value $1920$ squares the area factor to get $16$.`,
      },
      {
        question: r`Two similar solid trophies have surface areas of $16$ square inches and $36$ square inches. The larger trophy has a volume of $135$ cubic inches. What is the volume, in cubic inches, of the smaller trophy?`,
        options: [r`$40$`, r`$60$`, r`$90$`, r`$80$`],
        correctAnswer: 0,
        explanation: r`The area ratio $16 : 36$ gives a length ratio of $4 : 6 = 2 : 3$ and a volume ratio of $8 : 27$, so the smaller volume is $135 \times \frac{8}{27} = 40$. The value $60$ applies the area ratio $\frac{4}{9}$ and $90$ applies the length ratio $\frac{2}{3}$. The value $80$ mixes the two by using $\frac{16}{27}$.`,
      },
      {
        question: r`A spherical hailstone melts until its surface area is $36$ percent less than before. By what percent has its volume decreased?`,
        options: [r`$51.2$`, r`$36$`, r`$20$`, r`$48.8$`],
        correctAnswer: 3,
        explanation: r`The area factor is $0.64$, so the length factor is $0.8$ and the volume factor is $(0.8)^{3} = 0.512$, a decrease of $48.8$ percent. The value $51.2$ is the percent of the volume that is left, not the decrease. The value $36$ uses the area change for the volume, and $20$ is the change in the radius.`,
      },
    ],
  },
  [r`Two exponents in one problem: a similar copy of a solid figure has every length $3$ times as great. By what factor does the material in it change, and by what factor does the coating on its surface change?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A solid concrete garden ball weighs $20$ pounds and takes $3$ ounces of sealant to coat. A second solid ball of the same concrete has twice the diameter. How many ounces of sealant does it take to coat the second ball?`,
        options: [r`$6$`, r`$24$`, r`$48$`, r`$12$`],
        correctAnswer: 3,
        explanation: r`Sealant covers a surface, so it scales by $2^{2} = 4$: $3 \times 4 = 12$ ounces. The value $6$ uses the length factor $2$. The value $24$ uses the volume factor $8$, which belongs to the weight, and $48$ uses $2^{4}$.`,
      },
      {
        question: r`A solid model of a boat hull weighs $5$ kilograms and takes $2$ liters of varnish to coat. The full-size solid hull is similar, made of the same material, with every length $10$ times as great. What is the weight, in kilograms, of the full-size hull?`,
        options: [r`$500$`, r`$50$`, r`$5000$`, r`$50{,}000$`],
        correctAnswer: 2,
        explanation: r`Weight follows volume, so it scales by $10^{3} = 1000$: $5 \times 1000 = 5000$ kilograms. The value $500$ uses the area factor $100$, which belongs to the varnish. The value $50$ uses the length factor, and $50{,}000$ uses $10^{4}$.`,
      },
      {
        question: r`The soap in a solid decorative bar costs $3$ dollars and the paper that wraps its whole surface costs $2$ dollars. A similar bar has every length twice as great and uses the same soap and paper at the same unit prices. What is the total cost, in dollars, of the soap and paper for the larger bar?`,
        options: [r`$40$`, r`$32$`, r`$20$`, r`$28$`],
        correctAnswer: 1,
        explanation: r`Soap fills a volume: $3 \times 2^{3} = 24$. Paper covers a surface: $2 \times 2^{2} = 8$. The total is $32$. The value $40$ uses the factor $8$ for both costs and $20$ uses $4$ for both. The value $28$ swaps the factors, giving $12 + 16$.`,
      },
      {
        question: r`A solid metal charm contains $80$ grams of metal and is plated with $40$ milligrams of gold. A similar charm has every length $1.5$ times as great, with plating of the same thickness. How many milligrams of gold plate the larger charm?`,
        options: [r`$60$`, r`$90$`, r`$135$`, r`$180$`],
        correctAnswer: 1,
        explanation: r`Plating covers a surface, so it scales by $(1.5)^{2} = 2.25$: $40 \times 2.25 = 90$. The value $60$ uses the length factor $1.5$. The value $135$ uses the volume factor $3.375$, which belongs to the $80$ grams of metal, and $180$ multiplies $1.5$ by $3$ in place of squaring.`,
      },
      {
        question: r`A solid wooden carving weighs $640$ grams and takes $80$ milliliters of lacquer to coat. A similar carving of the same wood has every length half as great. What are its weight and the lacquer needed to coat it?`,
        options: [r`$80$ grams and $20$ milliliters`, r`$160$ grams and $10$ milliliters`, r`$320$ grams and $40$ milliliters`, r`$80$ grams and $10$ milliliters`],
        correctAnswer: 0,
        explanation: r`Weight follows volume: $640 \times \left(\frac{1}{2}\right)^{3} = 80$ grams. Lacquer follows surface area: $80 \times \left(\frac{1}{2}\right)^{2} = 20$ milliliters. The pair $160$ and $10$ swaps the exponents, the pair $320$ and $40$ halves both, and $80$ with $10$ cubes both.`,
      },
      {
        question: r`A solid steel sculpture weighs $2$ kilograms and is wrapped in $5$ square feet of foil. A similar steel sculpture has every length $4$ times as great. What is the weight, in kilograms, of the larger sculpture?`,
        options: [r`$32$`, r`$8$`, r`$80$`, r`$128$`],
        correctAnswer: 3,
        explanation: r`Weight follows volume, so it scales by $4^{3} = 64$: $2 \times 64 = 128$. The value $32$ uses the area factor $16$ and $8$ uses the length factor $4$. The value $80$ is the foil for the larger sculpture, $5 \times 16$, not its weight.`,
      },
    ],
  },
  [r`A smaller copy inside the solid: a cone held point down is filled to $\frac{2}{3}$ of its height. What fraction of its capacity is filled?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A cone-shaped glass is held with its point down. When juice reaches one-third of the glass's height, the glass contains $10$ milliliters. What is the capacity, in milliliters, of the glass?`,
        options: [r`$30$`, r`$90$`, r`$810$`, r`$270$`],
        correctAnswer: 3,
        explanation: r`A length factor of $\frac{1}{3}$ gives a volume factor of $\frac{1}{27}$, so the capacity is $10 \times 27 = 270$. The value $30$ treats one-third of the height as one-third of the volume. The value $90$ squares the factor, and $810$ raises it to the fourth power.`,
      },
      {
        question: r`A cone-shaped hopper, point down, holds $1000$ liters when full. Grain is added until it reaches nine-tenths of the hopper's height. How many liters of grain are in the hopper?`,
        options: [r`$729$`, r`$900$`, r`$810$`, r`$271$`],
        correctAnswer: 0,
        explanation: r`The grain is a copy of the cone with length factor $0.9$, so its volume is $1000 \times (0.9)^{3} = 729$. The value $900$ applies $0.9$ straight to the volume and $810$ squares it. The value $271$ is the room that is left, not the grain.`,
      },
      {
        question: r`A solid glass pyramid has a volume of $250$ cubic centimeters. A cut parallel to the base removes the tip, and the tip's height is one-fifth of the pyramid's height. What is the volume, in cubic centimeters, of the tip?`,
        options: [r`$50$`, r`$10$`, r`$248$`, r`$2$`],
        correctAnswer: 3,
        explanation: r`The tip is a smaller copy with length factor $\frac{1}{5}$, so its volume is $250 \times \frac{1}{125} = 2$. The value $50$ takes one-fifth of the volume and $10$ uses the factor squared. The value $248$ is the piece that is left after the tip is removed.`,
      },
      {
        question: r`A cone-shaped rain gauge is mounted with its point down. After a storm, the water reaches half of the gauge's height. What percent of the gauge's capacity is filled?`,
        options: [r`$50$`, r`$25$`, r`$87.5$`, r`$12.5$`],
        correctAnswer: 3,
        explanation: r`The water is a copy of the cone with length factor $\frac{1}{2}$, so it fills $\left(\frac{1}{2}\right)^{3} = \frac{1}{8}$, or $12.5$ percent. The value $50$ treats half the height as half the volume and $25$ squares the factor. The value $87.5$ is the percent that is still empty.`,
      },
      {
        question: r`A cone-shaped flask, point down, contains liquid equal to $\frac{1}{64}$ of its capacity. The depth of the liquid is what fraction of the flask's height?`,
        options: [r`$\frac{1}{4}$`, r`$\frac{1}{8}$`, r`$\frac{1}{64}$`, r`$\frac{1}{16}$`],
        correctAnswer: 0,
        explanation: r`The volume factor is the height fraction cubed, and $\left(\frac{1}{4}\right)^{3} = \frac{1}{64}$, so the depth is $\frac{1}{4}$ of the height. The value $\frac{1}{8}$ takes a square root where a cube root is needed. The value $\frac{1}{64}$ treats the volume fraction as the height fraction, and $\frac{1}{16}$ squares the correct fraction when no further step is needed.`,
      },
      {
        question: r`An empty cone-shaped funnel with its tip plugged is held point down and filled at a constant rate. It takes $64$ seconds to fill completely. How many seconds does it take for the liquid to reach half of the funnel's height?`,
        options: [r`$8$`, r`$32$`, r`$16$`, r`$56$`],
        correctAnswer: 0,
        explanation: r`At half the height the liquid is $\left(\frac{1}{2}\right)^{3} = \frac{1}{8}$ of the capacity, and at a constant rate that takes $64 \times \frac{1}{8} = 8$ seconds. The value $32$ treats half the height as half the volume and $16$ squares the factor. The value $56$ is the time still needed after that point.`,
      },
    ],
  },
  [r`Measure from the point: a cone is cut parallel to its base, one-fourth of the way up from the base. What fraction of the volume is in the piece that contains the base?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A solid foam pyramid has a volume of $128$ cubic inches. It is cut parallel to its base, one-fourth of the way up from the base. What is the volume, in cubic inches, of the piece that contains the top point?`,
        options: [r`$54$`, r`$74$`, r`$2$`, r`$96$`],
        correctAnswer: 0,
        explanation: r`The top piece is the smaller copy and its height is $\frac{3}{4}$ of the whole, so its volume is $128 \times \frac{27}{64} = 54$. The value $74$ is the piece with the base. The value $2$ uses the factor $\frac{1}{4}$, measured from the wrong end, and $96$ takes three-fourths of the volume.`,
      },
      {
        question: r`A cone-shaped vase, point down, is $10$ cm deep and holds $500$ milliliters when full. Water is added until its surface is $2$ cm below the rim. How many milliliters of water are in the vase?`,
        options: [r`$400$`, r`$256$`, r`$4$`, r`$244$`],
        correctAnswer: 1,
        explanation: r`Measured from the point, the water is $8$ cm deep, so the length factor is $\frac{8}{10} = \frac{4}{5}$ and the volume is $500 \times \frac{64}{125} = 256$. The value $400$ applies $\frac{4}{5}$ straight to the volume. The value $4$ uses the factor $\frac{1}{5}$ from the gap at the rim, and $244$ is the empty space.`,
      },
      {
        question: r`A solid wooden cone has a volume of $81$ cubic inches. It is cut parallel to its base, two-thirds of the way up from the base. What is the volume, in cubic inches, of the piece that contains the base?`,
        options: [r`$3$`, r`$57$`, r`$78$`, r`$54$`],
        correctAnswer: 2,
        explanation: r`The top piece is the copy, with height $\frac{1}{3}$ of the whole, so it holds $81 \times \frac{1}{27} = 3$ and the base piece holds $81 - 3 = 78$. The value $3$ is the other piece. The value $57$ uses the factor $\frac{2}{3}$ for the top piece, and $54$ takes two-thirds of the volume.`,
      },
      {
        question: r`A solid cone is cut parallel to its base, one-fifth of the way up from the base. What fraction of the cone's volume is in the piece that contains the base?`,
        options: [r`$\frac{64}{125}$`, r`$\frac{124}{125}$`, r`$\frac{61}{125}$`, r`$\frac{1}{5}$`],
        correctAnswer: 2,
        explanation: r`The top piece has height $\frac{4}{5}$ of the whole and holds $\left(\frac{4}{5}\right)^{3} = \frac{64}{125}$, so the base piece holds $\frac{61}{125}$. The value $\frac{64}{125}$ is the top piece. The value $\frac{124}{125}$ uses the factor $\frac{1}{5}$ for the top piece, and $\frac{1}{5}$ takes one-fifth of the height as one-fifth of the volume.`,
      },
      {
        question: r`A cone-shaped measuring cup, point down, is $20$ cm deep. Oil is poured in until its surface is $5$ cm below the rim. What fraction of the cup's capacity is filled with oil?`,
        options: [r`$\frac{1}{64}$`, r`$\frac{27}{64}$`, r`$\frac{3}{4}$`, r`$\frac{37}{64}$`],
        correctAnswer: 1,
        explanation: r`The oil is $15$ cm deep from the point, so the length factor is $\frac{15}{20} = \frac{3}{4}$ and the volume factor is $\frac{27}{64}$. The value $\frac{1}{64}$ uses the $5$ cm gap as the copy's height. The value $\frac{3}{4}$ does not cube the factor, and $\frac{37}{64}$ is the empty part.`,
      },
      {
        question: r`A solid cone-shaped candle is $12$ inches tall and has a volume of $216$ cubic inches. The top $4$ inches, measured along the height from the tip, are cut off parallel to the base. What is the volume, in cubic inches, of the candle that remains?`,
        options: [r`$8$`, r`$208$`, r`$152$`, r`$144$`],
        correctAnswer: 1,
        explanation: r`The piece cut off is a copy with length factor $\frac{4}{12} = \frac{1}{3}$, so its volume is $216 \times \frac{1}{27} = 8$ and $216 - 8 = 208$ remains. The value $8$ is the piece removed. The value $152$ uses the factor $\frac{2}{3}$ for the piece removed, and $144$ assumes one-third of the height is one-third of the volume.`,
      },
    ],
  },
  [r`A depth instead of a fraction: a cone-shaped tank, point down, is $12$ deep with top radius $9$. The water is $4$ deep. What radius goes into $\frac{1}{3}\pi r^{2}h$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A cone-shaped filter, point down, has a top radius of $8$ cm and is $16$ cm deep. Liquid in it is $6$ cm deep. What is the volume of the liquid, in cubic centimeters?`,
        options: [r`$128\pi$`, r`$18\pi$`, r`$54\pi$`, r`$6\pi$`],
        correctAnswer: 1,
        explanation: r`The surface radius is $8 \times \frac{6}{16} = 3$, so the volume is $\frac{1}{3}\pi(3)^{2}(6) = 18\pi$. The value $128\pi$ keeps the top radius $8$ with the depth $6$. The value $54\pi$ leaves off the $\frac{1}{3}$, and $6\pi$ does not square the radius.`,
      },
      {
        question: r`A cone-shaped reservoir, point down, has a top radius of $5$ meters and is $20$ meters deep. The surface of the water in it is a circle of radius $2$ meters. How deep, in meters, is the water?`,
        options: [r`$50$`, r`$17$`, r`$10$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`Radius and depth shrink together: $\frac{d}{20} = \frac{2}{5}$, so $d = 8$. The value $50$ inverts the ratio. The value $17$ subtracts the $3$-meter drop in radius from the depth, and $10$ assumes the tank is half full by depth.`,
      },
      {
        question: r`A cone-shaped tank, point down, has a top diameter of $30$ feet and is $20$ feet deep. Water in it is $8$ feet deep. What radius, in feet, should be used to find the volume of the water?`,
        options: [r`$6$`, r`$12$`, r`$15$`, r`$7.5$`],
        correctAnswer: 0,
        explanation: r`The top radius is $15$, and it shrinks with the depth: $15 \times \frac{8}{20} = 6$. The value $12$ scales the diameter $30$ and never halves it. The value $15$ is the top radius of the full tank, and $7.5$ halves the top radius without using the depth.`,
      },
      {
        question: r`A cone-shaped pond liner, point down, has a top radius of $12$ feet and is $8$ feet deep at the center. The water is $2$ feet deep at the center. What is the area, in square feet, of the water's surface?`,
        options: [r`$144\pi$`, r`$36\pi$`, r`$9\pi$`, r`$6\pi$`],
        correctAnswer: 2,
        explanation: r`The surface radius is $12 \times \frac{2}{8} = 3$, so the area is $\pi(3)^{2} = 9\pi$. The value $144\pi$ uses the top radius $12$. The value $36\pi$ takes one-fourth of the top area when the factor should be squared, and $6\pi$ is the circumference of the water's surface.`,
      },
      {
        question: r`A cone-shaped funnel, point down, has a top radius of $3$ inches and is $9$ inches deep. Sand in it is $6$ inches deep. What is the volume of the sand, in cubic inches?`,
        options: [r`$8\pi$`, r`$18\pi$`, r`$24\pi$`, r`$27\pi$`],
        correctAnswer: 0,
        explanation: r`The surface radius is $3 \times \frac{6}{9} = 2$, so the volume is $\frac{1}{3}\pi(2)^{2}(6) = 8\pi$. The value $18\pi$ keeps the top radius $3$ with the depth $6$. The value $24\pi$ leaves off the $\frac{1}{3}$, and $27\pi$ is the capacity of the whole funnel.`,
      },
      {
        question: r`A cone-shaped paper cup, point down, has a top radius of $15$ mm and is $25$ mm deep. A sample in it is $15$ mm deep. What is the radius, in millimeters, of the sample's surface?`,
        options: [r`$15$`, r`$25$`, r`$9$`, r`$5$`],
        correctAnswer: 2,
        explanation: r`The radius shrinks with the depth: $15 \times \frac{15}{25} = 9$. The value $15$ keeps the top radius. The value $25$ inverts the ratio, and $5$ subtracts the $10$ mm of missing depth from the radius.`,
      },
    ],
  },
  [r`A trough is a prism: a trough whose cross-section is a triangle with its vertex down is filled to one-third of its depth. What fraction of its capacity is that?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A gutter is a prism whose cross-section is a triangle with its vertex pointing down. When rainwater reaches half of the gutter's depth, the gutter contains $25$ gallons. How many gallons does the gutter hold when full?`,
        options: [r`$50$`, r`$200$`, r`$75$`, r`$100$`],
        correctAnswer: 3,
        explanation: r`Half the depth gives a volume factor of $\left(\frac{1}{2}\right)^{2} = \frac{1}{4}$, so the capacity is $25 \times 4 = 100$. The value $50$ treats half the depth as half the volume. The value $200$ cubes the factor as for a cone, and $75$ is the room that is left.`,
      },
      {
        question: r`An empty trough is a prism whose cross-section is a triangle with its vertex pointing down. Water flows in at a constant rate and fills the trough in $54$ minutes. How many minutes does it take for the water to reach one-third of the trough's depth?`,
        options: [r`$18$`, r`$2$`, r`$48$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`At one-third of the depth the trough holds $\left(\frac{1}{3}\right)^{2} = \frac{1}{9}$ of its capacity, which takes $54 \times \frac{1}{9} = 6$ minutes. The value $18$ treats one-third of the depth as one-third of the volume. The value $2$ cubes the factor, and $48$ is the time still needed after that point.`,
      },
      {
        question: r`A trough is a prism $6$ meters long. Its cross-section is a triangle with its vertex pointing down, $2$ meters across at the top and $1$ meter deep. How many cubic meters of water are in the trough when the water is $0.5$ meter deep?`,
        options: [r`$3$`, r`$0.75$`, r`$6$`, r`$1.5$`],
        correctAnswer: 3,
        explanation: r`At half the depth the surface is half as wide, $1$ meter, so the volume is $\frac{1}{2}(1)(0.5)(6) = 1.5$. The value $3$ takes half of the full $6$ cubic meters. The value $0.75$ divides the capacity by $8$ as if the length shrank too, and $6$ is the capacity.`,
      },
      {
        question: r`A trough is a prism whose cross-section is a triangle with its vertex pointing down. It contains $\frac{1}{16}$ of its capacity. The depth of the water is what fraction of the trough's depth?`,
        options: [r`$\frac{1}{4}$`, r`$\frac{1}{16}$`, r`$\frac{1}{8}$`, r`$\frac{1}{32}$`],
        correctAnswer: 0,
        explanation: r`In a trough the volume factor is the depth fraction squared, and $\left(\frac{1}{4}\right)^{2} = \frac{1}{16}$, so the depth fraction is $\frac{1}{4}$. The value $\frac{1}{16}$ treats the volume fraction as the depth fraction. The value $\frac{1}{8}$ takes half of $\frac{1}{4}$ and $\frac{1}{32}$ takes half of $\frac{1}{16}$; neither is a square root.`,
      },
      {
        question: r`A planter trough is a prism whose cross-section is a triangle with its vertex pointing down. Soil fills it to three-fifths of its depth. What percent of the trough's capacity is filled?`,
        options: [r`$36$`, r`$60$`, r`$21.6$`, r`$64$`],
        correctAnswer: 0,
        explanation: r`The volume factor is $\left(\frac{3}{5}\right)^{2} = \frac{9}{25}$, which is $36$ percent. The value $60$ does not square the factor. The value $21.6$ cubes it as for a cone, and $64$ is the percent that is still empty.`,
      },
      {
        question: r`A trough is a prism whose cross-section is a triangle with its vertex pointing down. It holds $800$ liters when full and is now filled to three-fourths of its depth. How many more liters will fit?`,
        options: [r`$450$`, r`$200$`, r`$462.5$`, r`$350$`],
        correctAnswer: 3,
        explanation: r`The trough contains $800 \times \left(\frac{3}{4}\right)^{2} = 450$ liters, so $800 - 450 = 350$ more will fit. The value $450$ is the water already there. The value $200$ treats three-fourths of the depth as three-fourths of the volume, and $462.5$ cubes the factor as for a cone.`,
      },
    ],
  },
  [r`The problem ends with 'per cubic meter', 'per gram', or 'per square meter'. What is the guaranteed distractor?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A question asks for the cost of tiling a floor that is $6$ meters by $8$ meters at $12$ dollars per square meter. A student answers $48$. What went wrong?`,
        options: [r`They found the perimeter where the area was needed.`, r`They stopped at the area and never applied the price.`, r`They applied the price twice to the area of the floor.`, r`They divided the area by the price per square meter.`],
        correctAnswer: 1,
        explanation: r`The floor's area is $6 \times 8 = 48$ square meters, so $48$ is the number just before the last multiplier; the cost is $48 \times 12 = 576$ dollars. The perimeter would be $28$, applying the price twice would give a far larger number, and dividing the area by the price would give $4$.`,
      },
      {
        question: r`A strip of metal foil has a volume of $0.5$ cubic centimeter. The metal has a density of $20$ grams per cubic centimeter and costs $60$ dollars per gram. What is the cost of the metal, in dollars?`,
        options: [r`$10$`, r`$30$`, r`$600$`, r`$1200$`],
        correctAnswer: 2,
        explanation: r`There are two multipliers: the mass is $0.5 \times 20 = 10$ grams, and the cost is $10 \times 60 = 600$ dollars. The value $10$ is the mass, one multiplication short. The value $30$ applies the price to the volume and skips the density, and $1200$ leaves out the $0.5$.`,
      },
    ],
  },
  [r`A tank is described by its diameter, such as 'base diameter $10$ feet'. What goes into $\pi r^{2}h$, and what does the slip cost?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A solid rubber ball has a diameter of $6$ inches. What is its volume, in cubic inches? (The volume of a sphere is $\frac{4}{3}\pi r^{3}$.)`,
        options: [r`$288\pi$`, r`$108\pi$`, r`$36\pi$`, r`$27\pi$`],
        correctAnswer: 2,
        explanation: r`The radius is $3$, so the volume is $\frac{4}{3}\pi(27) = 36\pi$. The value $288\pi$ uses the diameter $6$ as the radius, which multiplies a sphere's volume by $8$. The value $108\pi$ drops the $3$ in the denominator, and $27\pi$ leaves off the $\frac{4}{3}$.`,
      },
      {
        question: r`A ball fits snugly inside a cylindrical can, touching the side, the top and the bottom. The can is $10$ cm tall inside. What is the inside volume of the can, in cubic centimeters?`,
        options: [r`$1000\pi$`, r`$250\pi$`, r`$100\pi$`, r`$\frac{500\pi}{3}$`],
        correctAnswer: 1,
        explanation: r`The ball's diameter equals the can's height and the can's diameter, $10$, so the can's radius is $5$ and its volume is $\pi(5)^{2}(10) = 250\pi$. The value $1000\pi$ uses $10$ as the radius. The value $100\pi$ is the area of the can's side, and $\frac{500\pi}{3}$ is the volume of the ball, not of the can.`,
      },
      {
        question: r`An empty cylindrical tank has a diameter of $6$ meters and a height of $4$ meters. Water is added at a constant $3\pi$ cubic meters per minute. How many minutes does it take to fill the tank?`,
        options: [r`$48$`, r`$12$`, r`$8$`, r`$4$`],
        correctAnswer: 1,
        explanation: r`The radius is $3$, so the capacity is $\pi(3)^{2}(4) = 36\pi$ and the time is $36\pi \div 3\pi = 12$ minutes. The value $48$ is the fill time built on the diameter used as the radius. The value $8$ uses the area of the side, $24\pi$, and $4$ does not square the radius.`,
      },
      {
        question: r`A student finds the volume of a cone but uses the base's diameter where the radius belongs. The student's result is how many times the correct volume?`,
        options: [r`$2$`, r`$8$`, r`$16$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`The diameter is twice the radius, and the cone's volume uses $r^{2}$, so the result is $2^{2} = 4$ times too large. The value $2$ forgets the square. The value $8$ is the factor for a sphere, where the radius is cubed, and $16$ squares the factor twice.`,
      },
      {
        question: r`A serving bowl is a hemisphere with an inside diameter of $12$ inches. What is the volume of the bowl, in cubic inches? (The volume of a sphere is $\frac{4}{3}\pi r^{3}$.)`,
        options: [r`$1152\pi$`, r`$144\pi$`, r`$288\pi$`, r`$72\pi$`],
        correctAnswer: 1,
        explanation: r`The radius is $6$, and half a sphere is $\frac{2}{3}\pi(6)^{3} = 144\pi$. The value $1152\pi$ uses the diameter $12$ as the radius. The value $288\pi$ is the whole sphere, and $72\pi$ is the area of the bowl's curved surface, not a volume.`,
      },
      {
        question: r`A circular wading pool has a diameter of $20$ feet and is filled to a depth of $4$ feet. What is the volume of the water, in cubic feet?`,
        options: [r`$1600\pi$`, r`$400\pi$`, r`$80\pi$`, r`$40\pi$`],
        correctAnswer: 1,
        explanation: r`The radius is $10$, so the volume is $\pi(10)^{2}(4) = 400\pi$. The value $1600\pi$ uses the diameter $20$ as the radius. The value $80\pi$ is the area of the pool's wall up to the water line, and $40\pi$ does not square the radius.`,
      },
    ],
  },
  [r`A cone has base radius $8$ and SLANT height $17$. What height goes into the volume formula?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A cone-shaped pile of gravel has a base radius of $9$ feet and a slant height of $15$ feet. What is the volume of the pile, in cubic feet?`,
        options: [r`$324\pi$`, r`$405\pi$`, r`$972\pi$`, r`$108\pi$`],
        correctAnswer: 0,
        explanation: r`The height is $\sqrt{15^{2} - 9^{2}} = 12$, so the volume is $\frac{1}{3}\pi(81)(12) = 324\pi$. The value $405\pi$ uses the slant height $15$ as the height. The value $972\pi$ leaves off the $\frac{1}{3}$, and $108\pi$ leaves off the $\frac{1}{3}$ and does not square the radius.`,
      },
      {
        question: r`A party hat is a cone with a base radius of $7$ cm and a slant height of $25$ cm. What is the height of the hat, in centimeters?`,
        options: [r`$18$`, r`$25$`, r`$26$`, r`$24$`],
        correctAnswer: 3,
        explanation: r`The slant height is the hypotenuse: $h = \sqrt{25^{2} - 7^{2}} = \sqrt{576} = 24$. The value $18$ subtracts the radius from the slant height. The value $25$ treats the slant height as the height, and $26$ comes from adding the squares, $\sqrt{674} \approx 26$.`,
      },
      {
        question: r`A cone has a height of $24$ inches and a slant height of $26$ inches. What is the area of its base, in square inches?`,
        options: [r`$676\pi$`, r`$576\pi$`, r`$100\pi$`, r`$4\pi$`],
        correctAnswer: 2,
        explanation: r`The radius is the missing leg: $\sqrt{26^{2} - 24^{2}} = \sqrt{100} = 10$, so the base area is $100\pi$. The value $676\pi$ uses the slant height as the radius and $576\pi$ uses the height. The value $4\pi$ subtracts $24$ from $26$ to get a radius of $2$.`,
      },
      {
        question: r`A cone-shaped scoop has a rim radius of $12$ inches and a slant height of $13$ inches. How many cubic inches does it hold?`,
        options: [r`$624\pi$`, r`$720\pi$`, r`$20\pi$`, r`$240\pi$`],
        correctAnswer: 3,
        explanation: r`The height is $\sqrt{13^{2} - 12^{2}} = 5$, so the volume is $\frac{1}{3}\pi(144)(5) = 240\pi$. The value $624\pi$ uses the slant height $13$ as the height. The value $720\pi$ leaves off the $\frac{1}{3}$, and $20\pi$ does not square the radius.`,
      },
      {
        question: r`Each triangular face of a pyramid with a square base has a height of $17$ inches, measured along the face from the top to the middle of a base edge. Each base edge is $16$ inches. What is the height of the pyramid, in inches?`,
        options: [r`$17$`, r`$9$`, r`$15$`, r`$\sqrt{33}$`],
        correctAnswer: 2,
        explanation: r`The slant height $17$ is the hypotenuse, and the other leg is half the base edge, $8$: $h = \sqrt{17^{2} - 8^{2}} = 15$. The value $17$ treats the slant height as the height. The value $9$ subtracts $8$ from $17$, and $\sqrt{33}$ uses the full edge $16$ as the leg.`,
      },
      {
        question: r`A cone-shaped mound of salt has a base radius of $1.5$ meters and a slant height of $2.5$ meters. What is its volume, in cubic meters?`,
        options: [r`$1.5\pi$`, r`$1.875\pi$`, r`$4.5\pi$`, r`$3\pi$`],
        correctAnswer: 0,
        explanation: r`The height is $\sqrt{2.5^{2} - 1.5^{2}} = \sqrt{4} = 2$, so the volume is $\frac{1}{3}\pi(2.25)(2) = 1.5\pi$. The value $1.875\pi$ uses the slant height $2.5$ as the height. The value $4.5\pi$ leaves off the $\frac{1}{3}$, and $3\pi$ leaves off the $\frac{1}{3}$ and does not square the radius.`,
      },
    ],
  },
}
