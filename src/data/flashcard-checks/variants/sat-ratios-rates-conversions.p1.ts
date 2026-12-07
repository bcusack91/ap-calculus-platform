import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-ratios-rates-conversions`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`How to set up a proportion?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A trail mix recipe uses $8$ cups of oats for every $3$ cups of raisins. A cook keeps the same recipe and uses $7.5$ cups of raisins. How many cups of oats are needed?`,
        options: [r`$20$ cups`, r`$2.8$ cups`, r`$12.5$ cups`, r`$180$ cups`],
        correctAnswer: 0,
        explanation: r`Keep oats over raisins on both sides: $\frac{8}{3} = \frac{x}{7.5}$, so $3x = 60$ and $x = 20$. About $2.8$ comes from flipping one ratio, $12.5$ from adding the same $4.5$ cups to both amounts, and $180$ from multiplying all three numbers.`,
      },
      {
        question: r`A hiker gains $150$ meters of elevation every $20$ minutes at a steady rate. Which proportion can be solved for $h$, the number of meters gained in $52$ minutes?`,
        options: [r`$\frac{150}{20} = \frac{52}{h}$`, r`$\frac{150}{52} = \frac{h}{20}$`, r`$\frac{150}{20} = \frac{h}{52}$`, r`$\frac{20}{150} = \frac{h}{52}$`],
        correctAnswer: 2,
        explanation: r`Meters over minutes must appear on both sides: $150$ meters with $20$ minutes, and $h$ meters with $52$ minutes. The other three each put meters over minutes on one side and minutes over meters on the other, or pair $150$ meters with the wrong time, so their units do not match.`,
      },
      {
        question: r`A cutting machine uses $9$ liters of coolant for every $240$ parts it cuts. At the same rate, how many parts can it cut with $15$ liters of coolant?`,
        options: [r`$144$ parts`, r`$246$ parts`, r`$400$ parts`, r`$3{,}600$ parts`],
        correctAnswer: 2,
        explanation: r`Liters over parts on both sides: $\frac{9}{240} = \frac{15}{x}$, so $9x = 3{,}600$ and $x = 400$. $144$ comes from flipping one ratio ($240 \times 9 \div 15$), $246$ from adding $6$ to both numbers, and $3{,}600$ from cross-multiplying and never dividing by $9$.`,
      },
      {
        question: r`A student solves the proportion $\frac{5}{x} = \frac{2}{x - 6}$ by cross-multiplying, where $x$ is not $0$ or $6$. What value of $x$ makes the two ratios equal?`,
        options: [r`$x = 2$`, r`$x = -4$`, r`$x = \frac{30}{7}$`, r`$x = 10$`],
        correctAnswer: 3,
        explanation: r`Cross-multiply: $5(x - 6) = 2x$, so $5x - 30 = 2x$ and $x = 10$. Check: $\frac{5}{10} = \frac{2}{4}$. $x = 2$ forgets to multiply the $6$ by $5$, $x = -4$ multiplies each numerator by its own denominator ($5x = 2(x - 6)$), and $\frac{30}{7}$ adds $2x$ instead of subtracting it.`,
      },
      {
        question: r`A melting block of ice loses $45$ milliliters of water every $6$ minutes at a steady rate. At this rate, how many milliliters of water does it lose in $2$ hours?`,
        options: [r`$15$ milliliters`, r`$900$ milliliters`, r`$16$ milliliters`, r`$5{,}400$ milliliters`],
        correctAnswer: 1,
        explanation: r`The times must be in the same unit, so $2$ hours is $120$ minutes: $\frac{45}{6} = \frac{x}{120}$ gives $x = 900$. $15$ uses $2$ in place of $120$, $16$ flips one ratio ($6 \times 120 \div 45$), and $5{,}400$ multiplies $45$ by $120$ without dividing by $6$.`,
      },
      {
        question: r`On a production line, $12$ of every $250$ bulbs tested are defective. At the same rate, how many defective bulbs are expected in a batch of $4{,}000$ bulbs?`,
        options: [r`$16$ bulbs`, r`$28$ bulbs`, r`$192$ bulbs`, r`$3{,}762$ bulbs`],
        correctAnswer: 2,
        explanation: r`Defective over tested on both sides: $\frac{12}{250} = \frac{x}{4{,}000}$, so $x = 12 \times 16 = 192$. $16$ is only how many times larger the batch is, $28$ adds that $16$ to $12$ instead of multiplying, and $3{,}762$ adds the extra $3{,}750$ bulbs to $12$.`,
      },
    ],
  },
  [r`How do you use a part-to-part ratio like $3:5$ to find one group from a total?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A punch is made of only orange juice and pineapple juice in the ratio $2 : 7$. A bowl holds $54$ ounces of the punch. How many ounces of pineapple juice are in the bowl?`,
        options: [r`$12$ ounces`, r`$42$ ounces`, r`$189$ ounces`, r`$6$ ounces`],
        correctAnswer: 1,
        explanation: r`There are $2 + 7 = 9$ parts, so pineapple juice is $\frac{7}{9}$ of $54$, which is $42$. $12$ is the orange juice, $189$ takes $\frac{7}{2}$ of the total, and $6$ is the size of one part.`,
      },
      {
        question: r`Every one of the $400$ members of a club voted yes or no on a proposal, and the ratio of yes votes to no votes was $9 : 16$. How many members voted yes?`,
        options: [r`$256$ members`, r`$144$ members`, r`$225$ members`, r`$16$ members`],
        correctAnswer: 1,
        explanation: r`The parts add to $9 + 16 = 25$, so yes votes are $\frac{9}{25}$ of $400$, which is $144$. $256$ is the number of no votes, $225$ takes $\frac{9}{16}$ of the total as if the ratio were a fraction of the whole, and $16$ is the size of one part.`,
      },
      {
        question: r`Green paint is mixed from only blue and yellow paint in the ratio $3 : 8$ by volume. How many liters of blue paint are in $5.5$ liters of the green paint?`,
        options: [r`$1.5$ liters`, r`$4$ liters`, r`$2.1$ liters`, r`$0.5$ liters`],
        correctAnswer: 0,
        explanation: r`There are $3 + 8 = 11$ parts, so one part is $5.5 \div 11 = 0.5$ liters and blue is $3 \times 0.5 = 1.5$ liters. $4$ liters is the yellow paint, about $2.1$ takes $\frac{3}{8}$ of the total, and $0.5$ is one part.`,
      },
      {
        question: r`A shelf holds only fiction and nonfiction books in the ratio $5 : 9$. There are $45$ fiction books. How many books are on the shelf in total?`,
        options: [r`$81$ books`, r`$25$ books`, r`$70$ books`, r`$126$ books`],
        correctAnswer: 3,
        explanation: r`Five parts are $45$ books, so one part is $9$ books and the whole shelf is $5 + 9 = 14$ parts, or $126$ books. $81$ is only the nonfiction, $25$ takes $\frac{5}{9}$ of $45$, and $70$ adds that $25$ to $45$.`,
      },
      {
        question: r`A farm keeps only goats and sheep, in the ratio $4 : 11$. There are $120$ animals in all. How many more sheep than goats are on the farm?`,
        options: [r`$7$ more sheep`, r`$88$ more sheep`, r`$210$ more sheep`, r`$56$ more sheep`],
        correctAnswer: 3,
        explanation: r`There are $15$ parts, so one part is $120 \div 15 = 8$ animals. Sheep lead by $11 - 4 = 7$ parts, which is $56$. $7$ is the difference in parts, not animals; $88$ is the number of sheep; $210$ uses $\frac{11}{4}$ of $120$ minus $120$.`,
      },
      {
        question: r`A $300$-page magazine has only article pages and advertisement pages, in the ratio $13 : 7$. How many advertisement pages does the magazine have?`,
        options: [r`$105$ pages`, r`$195$ pages`, r`$162$ pages`, r`$15$ pages`],
        correctAnswer: 0,
        explanation: r`The parts add to $20$, so advertisements are $\frac{7}{20}$ of $300$, which is $105$. $195$ is the number of article pages, about $162$ takes $\frac{7}{13}$ of the total, and $15$ is the size of one part.`,
      },
    ],
  },
  [r`What is a unit rate, and how do you use it to compare two deals?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A pack of $6$ batteries costs $7.50$ dollars, and a pack of $16$ of the same batteries costs $18.40$ dollars. What is the price per battery in the cheaper deal?`,
        options: [r`$1.25$ dollars`, r`$0.87$ dollars`, r`$1.15$ dollars`, r`$0.80$ dollars`],
        correctAnswer: 2,
        explanation: r`Divide dollars by batteries both times: $7.50 \div 6 = 1.25$ and $18.40 \div 16 = 1.15$, so the larger pack is cheaper at $1.15$ dollars each. $1.25$ is the dearer pack, and $0.87$ and $0.80$ divide batteries by dollars.`,
      },
      {
        question: r`Store P sells $8$ pens for $6.00$ dollars. Store Q sells $12$ of the same pens for $8.40$ dollars. At the lower price per pen, how much do $30$ pens cost?`,
        options: [r`$22.50$ dollars`, r`$14.40$ dollars`, r`$21.00$ dollars`, r`$42.86$ dollars`],
        correctAnswer: 2,
        explanation: r`Store P charges $6.00 \div 8 = 0.75$ dollars per pen and Store Q charges $8.40 \div 12 = 0.70$, so $30$ pens cost $30 \times 0.70 = 21.00$ dollars. $22.50$ uses the higher rate, $14.40$ just adds the two prices, and $42.86$ divides $30$ by $0.70$.`,
      },
      {
        question: r`One typist types $1{,}170$ words in $26$ minutes. A second typist types $1{,}008$ words in $21$ minutes. What is the rate of the faster typist?`,
        options: [r`$45$ words per minute`, r`$48$ words per minute`, r`$93$ words per minute`, r`$56$ words per minute`],
        correctAnswer: 1,
        explanation: r`Divide words by minutes for each: $1{,}170 \div 26 = 45$ and $1{,}008 \div 21 = 48$, so the second typist is faster at $48$ words per minute. $45$ is the slower typist, $93$ adds the two rates, and about $56$ divides $1{,}170$ by $21$, mixing the two typists.`,
      },
      {
        question: r`A $15$-ounce box of cereal costs $3.60$ dollars, and a $24$-ounce box of the same cereal costs $6.00$ dollars. Which box costs less per ounce, and by how much?`,
        options: [r`The $24$-ounce box, by $0.01$ dollars per ounce`, r`The $15$-ounce box, by $2.40$ dollars per ounce`, r`The $24$-ounce box, by $0.17$ dollars per ounce`, r`The $15$-ounce box, by $0.01$ dollars per ounce`],
        correctAnswer: 3,
        explanation: r`Dollars divided by ounces: $3.60 \div 15 = 0.24$ and $6.00 \div 24 = 0.25$, so the smaller box is cheaper by $0.01$ dollars per ounce. Choosing the larger box assumes bigger is cheaper or reads ounces per dollar ($4.17$ against $4.00$) as a price; $2.40$ is just the difference of the two prices.`,
      },
      {
        question: r`A $5$-kilogram bag of rice costs $9.50$ dollars. What price for an $8$-kilogram bag of the same rice gives the same price per kilogram?`,
        options: [r`$12.50$ dollars`, r`$5.94$ dollars`, r`$15.20$ dollars`, r`$4.21$ dollars`],
        correctAnswer: 2,
        explanation: r`The unit rate is $9.50 \div 5 = 1.90$ dollars per kilogram, so $8$ kilograms cost $8 \times 1.90 = 15.20$ dollars. $12.50$ adds $3$ dollars for the $3$ extra kilograms, $5.94$ scales the price down by $\frac{5}{8}$, and $4.21$ divides $8$ by the unit rate.`,
      },
      {
        question: r`Job A pays $204$ dollars for $12$ hours of work. Job B pays $135$ dollars for $7.5$ hours of work. Over a $40$-hour week, how much more does the better-paying job pay?`,
        options: [r`$69$ dollars`, r`$40$ dollars`, r`$1$ dollar`, r`$720$ dollars`],
        correctAnswer: 1,
        explanation: r`Job A pays $204 \div 12 = 17$ dollars per hour and Job B pays $135 \div 7.5 = 18$, a gap of $1$ dollar per hour, or $40$ dollars over $40$ hours. $69$ subtracts the two totals without finding unit rates, $1$ dollar is the gap for a single hour, and $720$ is all of Job B's weekly pay.`,
      },
    ],
  },
  [r`Three amounts are in the ratio $2 : 3 : 5$ and total $60$. How do you find each amount?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The three angles of a triangle are in the ratio $2 : 3 : 4$, and the angles of a triangle add to $180^\circ$. What is the measure of the largest angle?`,
        options: [r`$20^\circ$`, r`$80^\circ$`, r`$45^\circ$`, r`$60^\circ$`],
        correctAnswer: 1,
        explanation: r`The parts add to $9$, so one part is $180 \div 9 = 20^\circ$ and the largest angle is $4 \times 20 = 80^\circ$. $20^\circ$ is a single part, $45^\circ$ divides $180$ by the ratio number $4$, and $60^\circ$ is the middle angle.`,
      },
      {
        question: r`Concrete is mixed from cement, sand and gravel in the ratio $1 : 2 : 4$ by mass. How many kilograms of sand are in $140$ kilograms of the concrete?`,
        options: [r`$20$ kilograms`, r`$70$ kilograms`, r`$40$ kilograms`, r`$80$ kilograms`],
        correctAnswer: 2,
        explanation: r`The parts add to $7$, so one part is $140 \div 7 = 20$ kilograms and sand is $2 \times 20 = 40$ kilograms. $20$ is the cement (one part), $70$ divides $140$ by the ratio number $2$, and $80$ is the gravel.`,
      },
      {
        question: r`Three partners share a profit of $4{,}800$ dollars in the ratio $5 : 3 : 4$. How much more does the partner with the largest share receive than the partner with the smallest share?`,
        options: [r`$2$ dollars`, r`$400$ dollars`, r`$800$ dollars`, r`$2{,}000$ dollars`],
        correctAnswer: 2,
        explanation: r`The parts add to $12$, so one part is $4{,}800 \div 12 = 400$ dollars. The largest and smallest shares differ by $5 - 3 = 2$ parts, which is $800$ dollars. $2$ treats the ratio numbers as amounts, $400$ is one part, and $2{,}000$ is the whole largest share.`,
      },
      {
        question: r`A juice blend is apple, grape and cranberry juice in the ratio $6 : 3 : 1$. A batch uses $4.5$ liters of grape juice. How many liters is the whole batch?`,
        options: [r`$15$ liters`, r`$45$ liters`, r`$13.5$ liters`, r`$10.5$ liters`],
        correctAnswer: 0,
        explanation: r`Three parts are $4.5$ liters, so one part is $1.5$ liters and the whole batch is $6 + 3 + 1 = 10$ parts, or $15$ liters. $45$ treats $4.5$ liters as one part, $13.5$ multiplies $4.5$ by its own ratio number, and $10.5$ leaves the grape juice out of the total.`,
      },
      {
        question: r`The ages of three siblings are in the ratio $2 : 5 : 7$. The oldest is $15$ years older than the youngest. What is the sum of the three ages?`,
        options: [r`$14$ years`, r`$42$ years`, r`$21$ years`, r`$210$ years`],
        correctAnswer: 1,
        explanation: r`The oldest and youngest differ by $7 - 2 = 5$ parts, so one part is $15 \div 5 = 3$ years and the sum is $14 \times 3 = 42$ years. $14$ is the number of parts, $21$ is the oldest sibling's age alone, and $210$ treats $15$ years as one part.`,
      },
      {
        question: r`A board $2.4$ meters long is cut into three pieces whose lengths are in the ratio $1 : 3 : 4$, with nothing left over. How long is the longest piece, in centimeters?`,
        options: [r`$30$ centimeters`, r`$60$ centimeters`, r`$90$ centimeters`, r`$120$ centimeters`],
        correctAnswer: 3,
        explanation: r`The board is $240$ centimeters and the parts add to $8$, so one part is $30$ centimeters and the longest piece is $4 \times 30 = 120$ centimeters. $30$ is one part, $60$ divides $240$ by the ratio number $4$, and $90$ is the middle piece.`,
      },
    ],
  },
  [r`How do you convert units with dimensional analysis?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A sprinter runs at $15$ meters per second. There are $1{,}000$ meters in $1$ kilometer. What is this speed in kilometers per hour?`,
        options: [r`$4.2$ kilometers per hour`, r`$0.9$ kilometers per hour`, r`$54$ kilometers per hour`, r`$54{,}000$ kilometers per hour`],
        correctAnswer: 2,
        explanation: r`$15 \times 3{,}600$ seconds per hour $= 54{,}000$ meters per hour, and dividing by $1{,}000$ meters per kilometer gives $54$. About $4.2$ divides by $3.6$ instead of multiplying, $0.9$ uses $60$ seconds in an hour, and $54{,}000$ never converts meters to kilometers.`,
      },
      {
        question: r`A snail crawls at a steady $3$ inches per minute. There are $12$ inches in $1$ foot. What is the snail's speed in feet per hour?`,
        options: [r`$15$ feet per hour`, r`$2{,}160$ feet per hour`, r`$0.6$ feet per hour`, r`$180$ feet per hour`],
        correctAnswer: 0,
        explanation: r`$3$ inches per minute $\times 60$ minutes per hour $= 180$ inches per hour, and $180 \div 12 = 15$ feet per hour. $2{,}160$ multiplies by $12$ instead of dividing, $0.6$ multiplies by $12$ and divides by $60$ (both factors upside down), and $180$ is still in inches per hour.`,
      },
      {
        question: r`A tank drains at $2.5$ liters per second. There are $1{,}000$ liters in $1$ cubic meter. What is the draining rate in cubic meters per hour?`,
        options: [r`$0.15$ cubic meters per hour`, r`$9{,}000$ cubic meters per hour`, r`$150$ cubic meters per hour`, r`$9$ cubic meters per hour`],
        correctAnswer: 3,
        explanation: r`$2.5 \times 3{,}600$ seconds per hour $= 9{,}000$ liters per hour, and $9{,}000 \div 1{,}000 = 9$ cubic meters per hour. $0.15$ uses $60$ seconds in an hour, $9{,}000$ is still in liters per hour, and $150$ is liters per minute.`,
      },
      {
        question: r`A cheese costs $12$ euros per kilogram. Use $1$ euro $= 1.10$ dollars and $1$ kilogram $= 2.2$ pounds. What is the price of the cheese in dollars per pound?`,
        options: [r`$29.04$ dollars per pound`, r`$24.00$ dollars per pound`, r`$4.96$ dollars per pound`, r`$6.00$ dollars per pound`],
        correctAnswer: 3,
        explanation: r`$12$ euros per kilogram $\times 1.10$ dollars per euro $= 13.20$ dollars per kilogram, and dividing by $2.2$ pounds per kilogram gives $6.00$. $29.04$ multiplies by $2.2$, $24.00$ has both factors upside down, and $4.96$ divides by $1.10$ instead of multiplying.`,
      },
      {
        question: r`A resting heart beats $72$ times per minute. At that steady rate, how many times does it beat in one $24$-hour day?`,
        options: [r`$1{,}728$ beats`, r`$4{,}320$ beats`, r`$103{,}680$ beats`, r`$6{,}220{,}800$ beats`],
        correctAnswer: 2,
        explanation: r`$72$ beats per minute $\times 60$ minutes per hour $\times 24$ hours per day $= 72 \times 1{,}440 = 103{,}680$ beats. $1{,}728$ leaves out the $60$ minutes per hour, $4{,}320$ is the beats in one hour, and $6{,}220{,}800$ multiplies by $60$ twice as if the rate were per second.`,
      },
      {
        question: r`A conveyor belt moves at $90$ feet per minute. There are $3$ feet in $1$ yard. What is the belt's speed in yards per second?`,
        options: [r`$4.5$ yards per second`, r`$0.5$ yards per second`, r`$1{,}800$ yards per second`, r`$16{,}200$ yards per second`],
        correctAnswer: 1,
        explanation: r`$90 \div 3 = 30$ yards per minute, and $30 \div 60 = 0.5$ yards per second. $4.5$ multiplies by $3$ instead of dividing, $1{,}800$ multiplies by $60$ instead of dividing, and $16{,}200$ has both factors upside down.`,
      },
    ],
  },
  [r`How do you convert an AREA from square feet to square yards?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A lawn has an area of $270$ square feet, and sod is sold by the square yard. Given that $1$ yard $= 3$ feet, what is the area of the lawn in square yards?`,
        options: [r`$30$ square yards`, r`$90$ square yards`, r`$810$ square yards`, r`$2{,}430$ square yards`],
        correctAnswer: 0,
        explanation: r`One square yard is $3 \times 3 = 9$ square feet, so $270 \div 9 = 30$ square yards. $90$ divides by $3$ only once, $810$ multiplies by $3$, and $2{,}430$ multiplies by $9$ instead of dividing.`,
      },
      {
        question: r`A roll of carpet covers $14$ square yards. Given that $1$ yard $= 3$ feet, how many square feet does the roll cover?`,
        options: [r`$42$ square feet`, r`$126$ square feet`, r`$1.6$ square feet`, r`$4.7$ square feet`],
        correctAnswer: 1,
        explanation: r`Each square yard is $3^{2} = 9$ square feet, so $14 \times 9 = 126$ square feet. $42$ multiplies by $3$ only once, about $1.6$ divides by $9$ (the wrong direction), and about $4.7$ divides by $3$.`,
      },
      {
        question: r`A floor tile has an area of $432$ square inches. Given that $1$ foot $= 12$ inches, what is the area of the tile in square feet?`,
        options: [r`$36$ square feet`, r`$5{,}184$ square feet`, r`$3$ square feet`, r`$62{,}208$ square feet`],
        correctAnswer: 2,
        explanation: r`One square foot is $12^{2} = 144$ square inches, so $432 \div 144 = 3$ square feet. $36$ divides by $12$ only once, $5{,}184$ multiplies by $12$, and $62{,}208$ multiplies by $144$ instead of dividing.`,
      },
      {
        question: r`Carpet costs $27$ dollars per square yard. Given that $1$ yard $= 3$ feet, what is the cost of the carpet per square foot?`,
        options: [r`$9$ dollars`, r`$3$ dollars`, r`$81$ dollars`, r`$243$ dollars`],
        correctAnswer: 1,
        explanation: r`A square yard is $9$ square feet, so each square foot costs $27 \div 9 = 3$ dollars. $9$ divides by $3$ only once, $81$ multiplies by $3$, and $243$ multiplies by $9$ although a square foot is the smaller area.`,
      },
      {
        question: r`A gardener orders $54$ cubic feet of mulch, which is sold by the cubic yard. Given that $1$ yard $= 3$ feet, how many cubic yards is the order?`,
        options: [r`$2$ cubic yards`, r`$18$ cubic yards`, r`$6$ cubic yards`, r`$1{,}458$ cubic yards`],
        correctAnswer: 0,
        explanation: r`For volume the factor is cubed: one cubic yard is $3^{3} = 27$ cubic feet, so $54 \div 27 = 2$ cubic yards. $18$ divides by $3$ once, $6$ divides by $9$ as if it were an area, and $1{,}458$ multiplies by $27$.`,
      },
      {
        question: r`A tabletop has an area of $2.5$ square meters. Given that $1$ meter $= 100$ centimeters, what is the area of the tabletop in square centimeters?`,
        options: [r`$250$ square centimeters`, r`$25{,}000$ square centimeters`, r`$0.00025$ square centimeters`, r`$2{,}500{,}000$ square centimeters`],
        correctAnswer: 1,
        explanation: r`One square meter is $100^{2} = 10{,}000$ square centimeters, so $2.5 \times 10{,}000 = 25{,}000$. $250$ multiplies by $100$ only once, $0.00025$ divides by $10{,}000$ (the wrong direction), and $2{,}500{,}000$ uses the cubed factor that belongs to volume.`,
      },
    ],
  },
  [r`A dose is given in milligrams per kilogram per day, but the weight is in pounds. What are the steps?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A medicine is prescribed at $6$ milligrams per kilogram of body weight per day. A patient weighs $88$ pounds, and $1$ kilogram $= 2.2$ pounds. What is the total daily amount?`,
        options: [r`$240$ milligrams`, r`$528$ milligrams`, r`$1{,}161.6$ milligrams`, r`$40$ milligrams`],
        correctAnswer: 0,
        explanation: r`Convert first: $88 \div 2.2 = 40$ kilograms, then $40 \times 6 = 240$ milligrams a day. $528$ skips the conversion ($88 \times 6$), $1{,}161.6$ multiplies the weight by $2.2$ instead of dividing, and $40$ is the weight in kilograms, not a dose.`,
      },
      {
        question: r`A drug is given at $4$ milligrams per kilogram of body weight per day, in $3$ equal doses. The patient weighs $198$ pounds, and $1$ kilogram $= 2.2$ pounds. How many milligrams are in each dose?`,
        options: [r`$264$ milligrams`, r`$360$ milligrams`, r`$120$ milligrams`, r`$580.8$ milligrams`],
        correctAnswer: 2,
        explanation: r`$198 \div 2.2 = 90$ kilograms, $90 \times 4 = 360$ milligrams a day, and $360 \div 3 = 120$ milligrams per dose. $264$ uses the weight in pounds, $360$ is the whole day's amount, and $580.8$ multiplies the weight by $2.2$ instead of dividing.`,
      },
      {
        question: r`A dog is prescribed a medicine at $6$ milligrams per kilogram of body weight per day, and its daily total works out to $150$ milligrams. Given that $1$ kilogram $= 2.2$ pounds, how much does the dog weigh in pounds?`,
        options: [r`$25$ pounds`, r`$55$ pounds`, r`$11.4$ pounds`, r`$900$ pounds`],
        correctAnswer: 1,
        explanation: r`The weight in kilograms is $150 \div 6 = 25$, and $25 \times 2.2 = 55$ pounds. $25$ is the weight in kilograms with no conversion, about $11.4$ divides by $2.2$ instead of multiplying, and $900$ multiplies $150$ by $6$.`,
      },
      {
        question: r`A child who weighs $66$ pounds is prescribed $10$ milligrams of a medicine per kilogram of body weight per day for $7$ days. Given that $1$ kilogram $= 2.2$ pounds, how many milligrams does the child take over the whole course?`,
        options: [r`$2{,}100$ milligrams`, r`$4{,}620$ milligrams`, r`$300$ milligrams`, r`$10{,}164$ milligrams`],
        correctAnswer: 0,
        explanation: r`$66 \div 2.2 = 30$ kilograms, so the child takes $30 \times 10 = 300$ milligrams a day and $300 \times 7 = 2{,}100$ over the course. $4{,}620$ uses the weight in pounds, $300$ is one day only, and $10{,}164$ multiplies the weight by $2.2$ instead of dividing.`,
      },
      {
        question: r`A patient who weighs $176$ pounds receives $4$ equal doses of $100$ milligrams of a drug each day. Given that $1$ kilogram $= 2.2$ pounds, what is the dosing rate in milligrams per kilogram per day?`,
        options: [r`$2.3$ milligrams per kilogram`, r`$1.25$ milligrams per kilogram`, r`$11$ milligrams per kilogram`, r`$5$ milligrams per kilogram`],
        correctAnswer: 3,
        explanation: r`The daily total is $4 \times 100 = 400$ milligrams and the weight is $176 \div 2.2 = 80$ kilograms, so the rate is $400 \div 80 = 5$. About $2.3$ divides by the weight in pounds, $1.25$ uses a single dose instead of the daily total, and $11$ multiplies $5$ by $2.2$ a second time.`,
      },
      {
        question: r`A cat that weighs $11$ pounds is prescribed $20$ milligrams of a medicine per kilogram of body weight per day, given in equal doses every $6$ hours. Given that $1$ kilogram $= 2.2$ pounds, how many milligrams are in each dose?`,
        options: [r`$25$ milligrams`, r`$55$ milligrams`, r`$100$ milligrams`, r`$16.7$ milligrams`],
        correctAnswer: 0,
        explanation: r`$11 \div 2.2 = 5$ kilograms, so the daily amount is $5 \times 20 = 100$ milligrams; every $6$ hours means $4$ doses a day, so each is $25$ milligrams. $55$ uses the weight in pounds, $100$ is the whole day, and about $16.7$ divides the day's amount by $6$ instead of by $4$ doses.`,
      },
    ],
  },
  [r`Something is sold only in whole units (spools, boxes, cans). How do you find the cost of a job?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A floor of $130$ square feet is to be tiled. One box of tiles covers $12$ square feet and costs $30$ dollars, and only whole boxes are sold. What is the least possible cost of the tiles?`,
        options: [r`$325$ dollars`, r`$300$ dollars`, r`$330$ dollars`, r`$360$ dollars`],
        correctAnswer: 2,
        explanation: r`$130 \div 12 \approx 10.8$, so $11$ whole boxes are needed and they cost $11 \times 30 = 330$ dollars. $325$ prices $10.8$ boxes, $300$ rounds down to $10$ boxes (which cover only $120$ square feet), and $360$ buys a box more than is needed.`,
      },
      {
        question: r`A school must take $197$ students on a trip. Each bus seats $44$ students and costs $250$ dollars to hire, and only whole buses can be hired. What is the least possible cost of the buses?`,
        options: [r`$1{,}250$ dollars`, r`$1{,}000$ dollars`, r`$1{,}119$ dollars`, r`$1{,}500$ dollars`],
        correctAnswer: 0,
        explanation: r`$197 \div 44 \approx 4.5$, so $5$ buses are needed, costing $5 \times 250 = 1{,}250$ dollars. $1{,}000$ rounds down to $4$ buses, which seat only $176$; about $1{,}119$ prices $4.48$ buses; and $1{,}500$ hires one bus too many.`,
      },
      {
        question: r`A job needs $96$ meters of rope. Rope is sold only in whole rolls of $12$ meters, and each roll costs $9$ dollars. What is the least possible cost of the rope?`,
        options: [r`$72$ dollars`, r`$81$ dollars`, r`$63$ dollars`, r`$108$ dollars`],
        correctAnswer: 0,
        explanation: r`$96 \div 12 = 8$ exactly, so $8$ rolls are enough and cost $8 \times 9 = 72$ dollars. $81$ adds a ninth roll although the division is already whole, $63$ buys only $7$ rolls ($84$ meters), and $108$ multiplies $12$ by $9$.`,
      },
      {
        question: r`A baker needs $45$ grams of yeast for each of $14$ batches of bread. Yeast is sold only in whole $250$-gram packs that cost $4$ dollars each. What is the least possible cost of the yeast?`,
        options: [r`$12$ dollars`, r`$8$ dollars`, r`$10.08$ dollars`, r`$16$ dollars`],
        correctAnswer: 0,
        explanation: r`The baker needs $45 \times 14 = 630$ grams, and $630 \div 250 = 2.52$, so $3$ packs are needed for $12$ dollars. $8$ dollars buys $2$ packs, only $500$ grams; $10.08$ prices $2.52$ packs; and $16$ buys a pack more than is needed.`,
      },
      {
        question: r`A wall of $450$ square feet needs two coats of paint. One can covers $350$ square feet and costs $32$ dollars, and only whole cans are sold. What is the least possible cost of the paint?`,
        options: [r`$64$ dollars`, r`$82.29$ dollars`, r`$128$ dollars`, r`$96$ dollars`],
        correctAnswer: 3,
        explanation: r`Two coats cover $900$ square feet, and $900 \div 350 \approx 2.57$, so $3$ cans are needed for $3 \times 32 = 96$ dollars. $64$ buys $2$ cans, enough for one coat only; $82.29$ prices $2.57$ cans; and $128$ rounds each coat up separately and buys $4$ cans.`,
      },
      {
        question: r`A room needs $50$ feet of molding. Molding is sold only in whole $8$-foot pieces that cost $6.50$ dollars each. What is the least possible cost of the molding?`,
        options: [r`$45.50$ dollars`, r`$39.00$ dollars`, r`$40.63$ dollars`, r`$52.00$ dollars`],
        correctAnswer: 0,
        explanation: r`$50 \div 8 = 6.25$, so $7$ pieces are needed and they cost $7 \times 6.50 = 45.50$ dollars. $39.00$ rounds down to $6$ pieces, only $48$ feet; $40.63$ prices $6.25$ pieces; and $52.00$ buys a piece more than is needed.`,
      },
    ],
  },
  [r`A map scale is $1$ inch $= 12$ miles. How do you go between map and real distances?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A straight highway is drawn on a map with a scale of $1$ inch $= 12$ miles. Along it, a rest stop is $3.5$ inches from the state line and a toll plaza is $11$ inches from the state line, both on the same side. What is the real distance from the rest stop to the toll plaza?`,
        options: [r`$174$ miles`, r`$7.5$ miles`, r`$0.625$ miles`, r`$90$ miles`],
        correctAnswer: 3,
        explanation: r`The two points are $11 - 3.5 = 7.5$ inches apart on the map, and $\frac{1}{12} = \frac{7.5}{x}$ gives $x = 90$ miles. $174$ adds the two map distances before scaling, $7.5$ is the map distance with no scaling, and $0.625$ divides by $12$ (the map-from-real direction).`,
      },
      {
        question: r`A wall chart uses a scale of $1$ centimeter $= 25$ kilometers. One canal is really $340$ kilometers long and another is really $215$ kilometers long. How much longer is the first canal than the second on the chart?`,
        options: [r`$3{,}125$ centimeters`, r`$125$ centimeters`, r`$22.2$ centimeters`, r`$5$ centimeters`],
        correctAnswer: 3,
        explanation: r`The real difference is $340 - 215 = 125$ kilometers, and $\frac{1}{25} = \frac{x}{125}$ gives $x = 5$ centimeters. $3{,}125$ multiplies by $25$ instead of dividing, $125$ is the real difference with no scaling, and $22.2$ scales the sum of the two lengths.`,
      },
      {
        question: r`On a trail map, $2$ inches represents $15$ miles. Two shelters are $9$ inches apart on the map. What is the real distance between the shelters?`,
        options: [r`$135$ miles`, r`$67.5$ miles`, r`$1.2$ miles`, r`$22$ miles`],
        correctAnswer: 1,
        explanation: r`Inches over miles on both sides: $\frac{2}{15} = \frac{9}{x}$, so $2x = 135$ and $x = 67.5$ miles. $135$ forgets that $15$ miles goes with $2$ inches, not $1$; $1.2$ flips one ratio ($2 \times 9 \div 15$); and $22$ adds the extra $7$ inches to $15$.`,
      },
      {
        question: r`Two towns that are really $84$ miles apart are $3.5$ inches apart on a map. On this map, $1$ inch represents how many miles?`,
        options: [r`$294$ miles`, r`$0.04$ miles`, r`$80.5$ miles`, r`$24$ miles`],
        correctAnswer: 3,
        explanation: r`Same order on both sides: $\frac{3.5}{84} = \frac{1}{x}$, so $x = 84 \div 3.5 = 24$ miles. $294$ multiplies the two numbers, about $0.04$ divides inches by miles, and $80.5$ subtracts them.`,
      },
      {
        question: r`A map is drawn at a scale of $1 : 50{,}000$, so $1$ centimeter on the map is $50{,}000$ centimeters on the ground. Two bridges are $6$ centimeters apart on the map. Given that $1$ kilometer $= 100{,}000$ centimeters, what is the real distance between them?`,
        options: [r`$30$ kilometers`, r`$300$ kilometers`, r`$0.3$ kilometers`, r`$3$ kilometers`],
        correctAnswer: 3,
        explanation: r`$6 \times 50{,}000 = 300{,}000$ centimeters on the ground, and $300{,}000 \div 100{,}000 = 3$ kilometers. $30$ and $300$ divide by too small a power of ten when changing centimeters to kilometers, and $0.3$ divides by one power of ten too many.`,
      },
      {
        question: r`A route on a map with a scale of $1$ inch $= 12$ miles has two legs, measuring $2.25$ inches and $4.25$ inches. What is the real length of the whole route?`,
        options: [r`$6.5$ miles`, r`$0.54$ miles`, r`$78$ miles`, r`$114.75$ miles`],
        correctAnswer: 2,
        explanation: r`The route is $2.25 + 4.25 = 6.5$ inches on the map, and $6.5 \times 12 = 78$ miles. $6.5$ is the map length with no scaling, about $0.54$ divides by $12$ instead of multiplying, and $114.75$ multiplies the two legs together before scaling.`,
      },
    ],
  },
  [r`A figure is scaled by a factor of $k$. What happens to its lengths, its area and its volume?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A blueprint is drawn at a scale of $1$ inch $= 6$ feet. A room covers $5$ square inches on the blueprint. What is the real area of the room?`,
        options: [r`$30$ square feet`, r`$180$ square feet`, r`$1{,}080$ square feet`, r`$60$ square feet`],
        correctAnswer: 1,
        explanation: r`Areas scale by the square of the length factor: $1$ square inch is $6^{2} = 36$ square feet, so $5 \times 36 = 180$ square feet. $30$ uses the factor $6$ only once, $1{,}080$ uses $6^{3}$ as for a volume, and $60$ doubles $6$ instead of squaring it.`,
      },
      {
        question: r`A logo is enlarged so that every length is $2.5$ times as long as on the original. The original logo has an area of $12$ square centimeters. What is the area of the enlarged logo?`,
        options: [r`$30$ square centimeters`, r`$187.5$ square centimeters`, r`$60$ square centimeters`, r`$75$ square centimeters`],
        correctAnswer: 3,
        explanation: r`Area multiplies by $k^{2} = 2.5^{2} = 6.25$, so the new area is $12 \times 6.25 = 75$ square centimeters. $30$ multiplies by $k$ only, $187.5$ uses $k^{3}$ as for a volume, and $60$ doubles $k$ to $5$ instead of squaring it.`,
      },
      {
        question: r`A statue has the same shape as its model, and every length on the statue is $4$ times the matching length on the model. The model has a volume of $30$ cubic inches. What is the volume of the statue?`,
        options: [r`$1{,}920$ cubic inches`, r`$120$ cubic inches`, r`$480$ cubic inches`, r`$360$ cubic inches`],
        correctAnswer: 0,
        explanation: r`Volume multiplies by $k^{3} = 4^{3} = 64$, so the statue's volume is $30 \times 64 = 1{,}920$ cubic inches. $120$ multiplies by $k$ only, $480$ uses $k^{2}$ as for an area, and $360$ triples $k$ to $12$ instead of cubing it.`,
      },
      {
        question: r`Two water tanks have the same shape, and the large tank holds $27$ times as much water as the small tank. The small tank is $20$ centimeters tall. How tall is the large tank?`,
        options: [r`$540$ centimeters`, r`$180$ centimeters`, r`$104$ centimeters`, r`$60$ centimeters`],
        correctAnswer: 3,
        explanation: r`Volume multiplies by $k^{3}$, so $k^{3} = 27$ and $k = 3$; the height is a length, so it is $20 \times 3 = 60$ centimeters. $540$ multiplies the height by the volume factor, $180$ multiplies it by $k^{2} = 9$, and about $104$ takes a square root of $27$ instead of a cube root.`,
      },
      {
        question: r`A poster is reduced on a copier so that every length is $0.5$ times its original length. The original poster has an area of $600$ square centimeters. What is the area of the copy?`,
        options: [r`$300$ square centimeters`, r`$75$ square centimeters`, r`$150$ square centimeters`, r`$2{,}400$ square centimeters`],
        correctAnswer: 2,
        explanation: r`Area multiplies by $k^{2} = 0.5^{2} = 0.25$, so the copy's area is $600 \times 0.25 = 150$ square centimeters. $300$ multiplies by $k$ only, $75$ uses $k^{3}$ as for a volume, and $2{,}400$ scales the area up by $4$ instead of down.`,
      },
      {
        question: r`Two gift boxes have the same shape, and the large box has $64$ times the volume of the small box. Wrapping the small box takes $50$ square centimeters of paper to cover its surface exactly. How much paper covers the surface of the large box exactly?`,
        options: [r`$3{,}200$ square centimeters`, r`$200$ square centimeters`, r`$800$ square centimeters`, r`$400$ square centimeters`],
        correctAnswer: 2,
        explanation: r`Volume multiplies by $k^{3} = 64$, so $k = 4$, and surface area multiplies by $k^{2} = 16$: $50 \times 16 = 800$ square centimeters. $3{,}200$ uses the volume factor for the area, $200$ uses $k$ only, and $400$ takes the square root of $64$ as the area factor.`,
      },
    ],
  },
  [r`A pole and a tree cast shadows at the same time. How do you find the tree's height?`]: {
    kind: 'calc',
    more: [
      {
        question: r`At the same moment on level ground, a person $1.8$ meters tall casts a $1.2$-meter shadow and a building casts a $30$-meter shadow. How tall is the building?`,
        options: [r`$45$ meters`, r`$20$ meters`, r`$30.6$ meters`, r`$64.8$ meters`],
        correctAnswer: 0,
        explanation: r`Height over shadow is the same for both: $\frac{1.8}{1.2} = \frac{h}{30}$, so $h = 1.5 \times 30 = 45$ meters. $20$ uses shadow over height for the person, $30.6$ adds the $0.6$-meter difference to the shadow, and $64.8$ multiplies all three numbers.`,
      },
      {
        question: r`At the same moment on level ground, a vertical $8$-foot pole casts a $10$-foot shadow. How long is the shadow of a vertical tree that is $28$ feet tall?`,
        options: [r`$22.4$ feet`, r`$35$ feet`, r`$30$ feet`, r`$2.9$ feet`],
        correctAnswer: 1,
        explanation: r`Height over shadow matches: $\frac{8}{10} = \frac{28}{s}$, so $8s = 280$ and $s = 35$ feet. $22.4$ flips the pole's ratio and makes the shadow shorter than the tree, $30$ adds the pole's $2$-foot difference, and about $2.9$ is $8 \times 10 \div 28$.`,
      },
      {
        question: r`At the same moment on level ground, a vertical $60$-foot tower casts a $25$-foot shadow and a vertical fence post casts a $5$-foot shadow. How tall is the fence post?`,
        options: [r`$2.1$ feet`, r`$40$ feet`, r`$300$ feet`, r`$12$ feet`],
        correctAnswer: 3,
        explanation: r`Height over shadow matches: $\frac{60}{25} = \frac{h}{5}$, so $h = 60 \times 5 \div 25 = 12$ feet. About $2.1$ uses the tower's shadow over its height, $40$ subtracts the $20$-foot difference in shadows from $60$, and $300$ multiplies $60$ by $5$ without dividing.`,
      },
      {
        question: r`At the same moment on level ground, a vertical pole $150$ centimeters tall casts a $2$-meter shadow and a vertical tree casts a $12$-meter shadow. How tall is the tree, in meters?`,
        options: [r`$900$ meters`, r`$16$ meters`, r`$11.5$ meters`, r`$9$ meters`],
        correctAnswer: 3,
        explanation: r`Match the units first: the pole is $1.5$ meters, and $\frac{1.5}{2} = \frac{h}{12}$ gives $h = 9$ meters. $900$ leaves the pole in centimeters, $16$ uses shadow over height for the pole, and $11.5$ subtracts the pole's half-meter difference from the tree's shadow.`,
      },
      {
        question: r`At the same moment on level ground, a vertical $6$-foot post casts a $9$-foot shadow. A vertical flagpole casts a shadow that is $21$ feet longer than the post's shadow. How tall is the flagpole?`,
        options: [r`$14$ feet`, r`$45$ feet`, r`$27$ feet`, r`$20$ feet`],
        correctAnswer: 3,
        explanation: r`The flagpole's shadow is $9 + 21 = 30$ feet, and $\frac{6}{9} = \frac{h}{30}$ gives $h = 20$ feet. $14$ uses $21$ feet as the whole shadow, $45$ uses shadow over height for the post, and $27$ adds $21$ to the post's height.`,
      },
      {
        question: r`At the same moment on level ground, a vertical $40$-foot tree casts a $16$-foot shadow. How long is the shadow of a person who is $5.5$ feet tall and standing upright?`,
        options: [r`$13.75$ feet`, r`$21.5$ feet`, r`$2.2$ feet`, r`$7.3$ feet`],
        correctAnswer: 2,
        explanation: r`Shadow over height is $\frac{16}{40} = 0.4$ for both, so the person's shadow is $0.4 \times 5.5 = 2.2$ feet. $13.75$ multiplies by height over shadow ($2.5$), $21.5$ adds the person's height to the tree's shadow, and about $7.3$ is only the ratio of the two heights.`,
      },
    ],
  },
  [r`A machine fills bottles at a steady rate, each bottle holds a set amount, and the liquid has a price per liter. How do you chain these?`]: {
    kind: 'calc',
    more: [
      {
        question: r`An oven line bakes $40$ loaves per hour. Each loaf uses $0.6$ kilograms of flour, and flour costs $1.50$ dollars per kilogram. What is the cost of the flour the line uses each hour?`,
        options: [r`$24$ dollars per hour`, r`$36$ dollars per hour`, r`$100$ dollars per hour`, r`$16$ dollars per hour`],
        correctAnswer: 1,
        explanation: r`Loaves per hour $\times$ kilograms per loaf $\times$ dollars per kilogram: $40 \times 0.6 \times 1.50 = 36$ dollars per hour. $24$ is kilograms of flour per hour with no price, $100$ divides by $0.6$ instead of multiplying, and $16$ divides by the price.`,
      },
      {
        question: r`A printer makes $25$ flyers per minute. Each flyer uses $0.2$ milliliters of ink, and ink costs $0.40$ dollars per milliliter. After how many minutes of printing has the printer used $90$ dollars of ink?`,
        options: [r`$18$ minutes`, r`$45$ minutes`, r`$180$ minutes`, r`$36$ minutes`],
        correctAnswer: 1,
        explanation: r`The ink costs $25 \times 0.2 \times 0.40 = 2$ dollars per minute, so $90$ dollars lasts $90 \div 2 = 45$ minutes. $18$ leaves the price out of the chain ($90 \div 5$), $180$ multiplies $90$ by $2$, and $36$ multiplies $90$ by $0.40$.`,
      },
      {
        question: r`A press stamps $15$ lids per minute. Each lid uses $12$ grams of aluminum, and aluminum costs $2$ dollars per kilogram. What is the cost of the aluminum the press uses in $1$ hour?`,
        options: [r`$21{,}600$ dollars`, r`$21.60$ dollars`, r`$0.36$ dollars`, r`$360$ dollars`],
        correctAnswer: 1,
        explanation: r`In an hour the press makes $15 \times 60 = 900$ lids, using $900 \times 12 = 10{,}800$ grams, which is $10.8$ kilograms and costs $10.8 \times 2 = 21.60$ dollars. $21{,}600$ never changes grams to kilograms, $0.36$ is the cost for one minute, and $360$ multiplies $15 \times 12 \times 2$ with no time or unit conversion.`,
      },
      {
        question: r`A machine fills $30$ jars per minute, and each jar holds $0.25$ liters of honey. In $20$ minutes the machine uses honey worth $900$ dollars. What is the price of the honey per liter?`,
        options: [r`$45$ dollars per liter`, r`$120$ dollars per liter`, r`$6$ dollars per liter`, r`$1.50$ dollars per liter`],
        correctAnswer: 2,
        explanation: r`The machine uses $30 \times 0.25 = 7.5$ liters per minute, so $150$ liters in $20$ minutes, and $900 \div 150 = 6$ dollars per liter. $45$ is dollars per minute, $120$ divides by one minute's honey only, and $1.50$ divides by the $600$ jars instead of by liters.`,
      },
      {
        question: r`A delivery van covers $30$ kilometers in each hour of work. It uses $0.08$ liters of fuel per kilometer, and fuel costs $1.50$ dollars per liter. What is the cost of the fuel for a $5$-hour shift?`,
        options: [r`$18$ dollars`, r`$12$ dollars`, r`$3.60$ dollars`, r`$2{,}812.50$ dollars`],
        correctAnswer: 0,
        explanation: r`Kilometers per hour $\times$ liters per kilometer $\times$ dollars per liter $= 30 \times 0.08 \times 1.50 = 3.60$ dollars per hour, and $5$ hours cost $18$ dollars. $12$ is the liters used with no price, $3.60$ is one hour only, and $2{,}812.50$ divides by $0.08$ instead of multiplying.`,
      },
      {
        question: r`A cafe sells $45$ cups of coffee per hour. Each cup uses $16$ grams of beans, and beans cost $25$ dollars per kilogram. After how many hours of sales has the cafe used $90$ dollars of beans?`,
        options: [r`$5$ hours`, r`$0.005$ hours`, r`$2$ hours`, r`$80$ hours`],
        correctAnswer: 0,
        explanation: r`Each hour uses $45 \times 16 = 720$ grams, or $0.72$ kilograms, costing $0.72 \times 25 = 18$ dollars, so $90 \div 18 = 5$ hours. $0.005$ never changes grams to kilograms, $2$ divides $90$ by the $45$ cups, and $80$ divides the $3{,}600$ grams that $90$ dollars buys by $45$, ignoring the grams per cup.`,
      },
    ],
  },
}
