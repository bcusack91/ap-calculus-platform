import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-ratios-rates-conversions`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`How to set up a proportion?`]: {
    question: r`A tall candle burns down at a steady rate of $6$ centimeters every $45$ minutes. Which proportion can be solved for $m$, the number of minutes the candle takes to burn down $16$ centimeters?`,
    options: [
      r`$\frac{6}{45} = \frac{m}{16}$`,
      r`$\frac{6}{16} = \frac{m}{45}$`,
      r`$\frac{6}{45} = \frac{16}{m}$`,
      r`$\frac{45}{6} = \frac{16}{m}$`,
    ],
    correctAnswer: 2,
    explanation: r`Both sides must compare the same units in the same order: centimeters over minutes gives $\frac{6}{45} = \frac{16}{m}$, so $6m = 720$ and $m = 120$ minutes. The proportion with $\frac{m}{16}$ puts minutes over centimeters on the right side only, and the one with $\frac{45}{6}$ flips only the left side. The proportion $\frac{6}{16} = \frac{m}{45}$ would make the longer burn take less time.`,
  },
  [r`How do you use a part-to-part ratio like $3:5$ to find one group from a total?`]: {
    question: r`A potting mix is made of sand and soil in the ratio $4 : 7$ by volume, and nothing else. A bag holds $77$ liters of the mix. How many liters of sand are in the bag?`,
    options: [r`$28$ liters`, r`$44$ liters`, r`$49$ liters`, r`$7$ liters`],
    correctAnswer: 0,
    explanation: r`The whole is $4 + 7 = 11$ parts, so sand is $\frac{4}{11}$ of $77$, which is $28$ liters. The answer $44$ takes $\frac{4}{7}$ of the total, treating the part-to-part ratio as a fraction of the whole. The answer $49$ is the soil, and $7$ is the size of one part.`,
  },
  [r`What is a unit rate, and how do you use it to compare two deals?`]: {
    question: r`One shop sells $12$ ounces of almonds for $4.20$ dollars. Another shop sells $20$ ounces of the same almonds for $6.40$ dollars. How much less does the cheaper deal cost for each ounce?`,
    options: [
      r`$0.32$ dollars per ounce`,
      r`$2.20$ dollars per ounce`,
      r`$0.27$ dollars per ounce`,
      r`$0.03$ dollars per ounce`,
    ],
    correctAnswer: 3,
    explanation: r`Divide dollars by ounces for both: $4.20 \div 12 = 0.35$ and $6.40 \div 20 = 0.32$ dollars per ounce, a difference of $0.03$. The answer $0.32$ is the cheaper unit rate itself, not the saving. The answer $2.20$ subtracts the total prices, and $0.27$ comes from dividing ounces by dollars instead.`,
  },
  [r`Three amounts are in the ratio $2 : 3 : 5$ and total $60$. How do you find each amount?`]: {
    question: r`Three volunteers share $90$ hours of work in the ratio $3 : 4 : 8$. How many hours does the volunteer with the middle share work?`,
    options: [r`$6$ hours`, r`$24$ hours`, r`$30$ hours`, r`$22.5$ hours`],
    correctAnswer: 1,
    explanation: r`The parts add to $3 + 4 + 8 = 15$, so one part is $90 \div 15 = 6$ hours and the middle share is $4 \times 6 = 24$ hours. The answer $6$ stops at the size of one part. The answer $30$ splits the hours equally among three people, and $22.5$ divides $90$ by the ratio number $4$.`,
  },
  [r`How do you convert units with dimensional analysis?`]: {
    question: r`A pump moves water at $6$ pints per second. There are $8$ pints in $1$ gallon. What is the pump's rate in gallons per minute?`,
    options: [
      r`$360$ gallons per minute`,
      r`$45$ gallons per minute`,
      r`$0.8$ gallons per minute`,
      r`$2{,}880$ gallons per minute`,
    ],
    correctAnswer: 1,
    explanation: r`Arrange the factors so pints and seconds cancel: $6 \times \frac{1 \text{ gallon}}{8 \text{ pints}} \times \frac{60 \text{ seconds}}{1 \text{ minute}} = 45$ gallons per minute. The answer $360$ converts only the time. The answer $2{,}880$ multiplies by $8$ instead of dividing, and $0.8$ multiplies by $8$ and divides by $60$, so both factors are upside down.`,
  },
  [r`How do you convert an AREA from square feet to square yards?`]: {
    question: r`A rectangular patio measures $18$ feet by $24$ feet. Given that $1$ yard $= 3$ feet, what is the area of the patio in square yards?`,
    options: [
      r`$144$ square yards`,
      r`$1{,}296$ square yards`,
      r`$3{,}888$ square yards`,
      r`$48$ square yards`,
    ],
    correctAnswer: 3,
    explanation: r`The area is $18 \times 24 = 432$ square feet, and one square yard is $3 \times 3 = 9$ square feet, so the patio is $432 \div 9 = 48$ square yards. The answer $144$ divides by $3$ only once. The answers $1{,}296$ and $3{,}888$ multiply by $3$ and by $9$ instead of dividing.`,
  },
  [r`A dose is given in milligrams per kilogram per day, but the weight is in pounds. What are the steps?`]: {
    question: r`A medicine is prescribed at $8$ milligrams per kilogram of body weight per day, given as $2$ equal doses. The patient weighs $110$ pounds, and $1$ kilogram $= 2.2$ pounds. How many milligrams are in each dose?`,
    options: [
      r`$200$ milligrams`,
      r`$440$ milligrams`,
      r`$400$ milligrams`,
      r`$968$ milligrams`,
    ],
    correctAnswer: 0,
    explanation: r`Convert first: $110 \div 2.2 = 50$ kilograms. Then $50 \times 8 = 400$ milligrams a day, which is $200$ milligrams in each of the $2$ doses. The answer $400$ is the daily total, not one dose. The answer $440$ uses $110$ as if it were kilograms, and $968$ multiplies the weight by $2.2$ instead of dividing.`,
  },
  [r`Something is sold only in whole units (spools, boxes, cans). How do you find the cost of a job?`]: {
    question: r`A fence with $340$ square feet of surface needs one coat of stain. One can of stain covers $80$ square feet and costs $18$ dollars, and only whole cans are sold. What is the least possible cost of the stain for the job?`,
    options: [r`$72$ dollars`, r`$76.50$ dollars`, r`$90$ dollars`, r`$108$ dollars`],
    correctAnswer: 2,
    explanation: r`The job needs $340 \div 80 = 4.25$ cans, so $5$ whole cans must be bought, costing $5 \times 18 = 90$ dollars. The answer $76.50$ prices $4.25$ cans, which cannot be bought. The answer $72$ rounds down to $4$ cans, which is not enough stain, and $108$ pays for a sixth can that is not needed.`,
  },
  [r`A map scale is $1$ inch $= 12$ miles. How do you go between map and real distances?`]: {
    question: r`On a map with a scale of $1$ inch $= 12$ miles, a river and a campsite are really $96$ miles apart. How far apart are they on the map?`,
    options: [r`$84$ inches`, r`$0.125$ inches`, r`$1{,}152$ inches`, r`$8$ inches`],
    correctAnswer: 3,
    explanation: r`Keep inches over miles on both sides: $\frac{1}{12} = \frac{x}{96}$, so $x = 96 \div 12 = 8$ inches. The answer $1{,}152$ multiplies by $12$, which is the step for going from the map to the real distance. The answer $0.125$ divides $12$ by $96$, and $84$ subtracts instead of using a ratio.`,
  },
  [r`A figure is scaled by a factor of $k$. What happens to its lengths, its area and its volume?`]: {
    question: r`Two jars have the same shape: every length on the large jar is the same multiple of the matching length on the small jar. The large jar has $4$ times the surface area of the small jar. The small jar holds $40$ milliliters. How much does the large jar hold?`,
    options: [
      r`$320$ milliliters`,
      r`$160$ milliliters`,
      r`$80$ milliliters`,
      r`$640$ milliliters`,
    ],
    correctAnswer: 0,
    explanation: r`Area scales by $k^{2}$, so $k^{2} = 4$ and $k = 2$. Volume scales by $k^{3} = 8$, giving $40 \times 8 = 320$ milliliters. The answer $160$ scales the volume by the area factor $4$, and $80$ scales it by the length factor $2$. The answer $640$ squares the area factor to get $16$.`,
  },
  [r`A pole and a tree cast shadows at the same time. How do you find the tree's height?`]: {
    question: r`At the same moment on level ground, a vertical $4$-foot signpost casts a $6$-foot shadow and a vertical lighthouse casts a $45$-foot shadow. How tall is the lighthouse?`,
    options: [r`$67.5$ feet`, r`$43$ feet`, r`$30$ feet`, r`$7.5$ feet`],
    correctAnswer: 2,
    explanation: r`Height over shadow is the same for both: $\frac{4}{6} = \frac{h}{45}$, so $h = 30$ feet. The answer $67.5$ flips one ratio and multiplies $45$ by $\frac{6}{4}$. The answer $43$ subtracts the $2$-foot difference instead of using a ratio, and $7.5$ only divides the two shadows.`,
  },
  [r`A machine fills bottles at a steady rate, each bottle holds a set amount, and the liquid has a price per liter. How do you chain these?`]: {
    question: r`A loom weaves $12$ scarves per hour. Each scarf uses $1.5$ meters of yarn, and the yarn costs $0.50$ dollars per meter. What is the cost of the yarn the loom uses in an $8$-hour shift?`,
    options: [r`$9$ dollars`, r`$72$ dollars`, r`$144$ dollars`, r`$288$ dollars`],
    correctAnswer: 1,
    explanation: r`Chain the rates so the units cancel: $12 \times 1.5 \times 0.50 = 9$ dollars per hour, and $9 \times 8 = 72$ dollars for the shift. The answer $9$ stops at the cost for one hour. The answer $144$ leaves out the price and is really the meters of yarn, and $288$ divides by $0.50$ instead of multiplying.`,
  },
}
