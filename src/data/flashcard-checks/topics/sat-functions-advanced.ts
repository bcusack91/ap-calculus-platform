import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-functions-advanced`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`A machine's rate (items per minute) and a cost function of the number of items are given, and the question asks for MINUTES`]: {
    question: r`A labeling machine applies $30$ labels per minute. The function $f(n) = 0.02n + 9$ gives the cost, in dollars, of a run of $n$ labels, where the $9$ dollars is a set-up charge. One run cost $27$ dollars. For how many minutes did the machine run?`,
    options: [r`$0.6$`, r`$30$`, r`$45$`, r`$900$`],
    correctAnswer: 1,
    explanation: r`The chain is minutes to labels to dollars. Solving $0.02n + 9 = 27$ gives $n = 900$ labels, and $900 \div 30 = 30$ minutes. The value $900$ is the number of labels, one link early. The value $45$ keeps the set-up charge in, $27 \div 0.02 \div 30$, and $0.6$ divides the $18$ dollars by the label rate.`,
  },
  [r`A linear cost model $f(x) = mx + b$ in context, and you need x from a given total`]: {
    question: r`A kayak rental costs $f(x) = 14x + 20$ dollars for $x$ hours, where the $20$ dollars is a fixed launch fee. A group paid $104$ dollars. For how many hours did the group rent?`,
    options: [r`$6$`, r`$7.4$`, r`$8.9$`, r`$84$`],
    correctAnswer: 0,
    explanation: r`Remove the fee first: $104 - 20 = 84$, and $84 \div 14 = 6$ hours. The value $7.4$ divides the whole $104$ by $14$ with the fee still in it. The value $84$ is the amount left after the fee, in dollars, and $8.9$ adds the fee where it had to be subtracted.`,
  },
  [r`$f$ is given by a table, $g$ by a formula, and the equation is $f(g(x)) = k$. Where do you start?`]: {
    question: r`A lookup chart for the rule $f$ lists these pairs: $f(1) = 7$, $f(2) = 4$, $f(3) = 9$, $f(4) = 2$ and $f(5) = 6$. A second rule doubles a number and takes away $7$: $g(x) = 2x - 7$. Which number $x$ makes $f(g(x)) = 9$?`,
    options: [r`$3$`, r`$8$`, r`$-1$`, r`$5$`],
    correctAnswer: 3,
    explanation: r`Start with the outer rule: $f(3) = 9$, so $g(x) = 3$. Then $2x - 7 = 3$ gives $x = 5$. The value $3$ is $g(x)$, reported one step early, and $-1$ is $g(3)$, the formula applied forward when it had to be undone. Ignoring the chart and solving $2x - 7 = 9$ gives $8$.`,
  },
  [r`$g(x) = f(4x) + 1$, $f$ is given by a table, and you need $x$ for a given $g$-value`]: {
    question: r`A sensor's calibration chart lists $f(0) = 3$, $f(5) = 8$, $f(10) = 6$, $f(15) = 1$ and $f(20) = 11$. The corrected reading is $g(x) = f(5x) - 2$. Which input $x$ gives a corrected reading of $g(x) = 4$?`,
    options: [r`$1.2$`, r`$10$`, r`$2$`, r`$50$`],
    correctAnswer: 2,
    explanation: r`Peel the outside: $f(5x) - 2 = 4$ gives $f(5x) = 6$. The chart has $f(10) = 6$, so $5x = 10$ and $x = 2$. The value $10$ is the chart input, which is $5x$ and not $x$, and $50$ multiplies by $5$ where a division was needed. Solving $5x - 2 = 4$ without the chart gives $1.2$.`,
  },
  [r`Graph is translated, then reflected across the $x$-axis`]: {
    question: r`A curve $y = f(x)$ contains $(2, 7)$. The curve is shifted $4$ to the left and $3$ down, and the shifted curve is then flipped over the $x$-axis. The final curve is $y = g(x)$. What is $g(-2)$?`,
    options: [r`$4$`, r`$-10$`, r`$-4$`, r`$10$`],
    correctAnswer: 2,
    explanation: r`The shift gives $y = f(x + 4) - 3$, and the flip negates all of it: $g(x) = -f(x + 4) + 3$. So $g(-2) = -f(2) + 3 = -7 + 3 = -4$. The value $4$ is $f(2) - 3$ with the flip forgotten, and $-10$ negates only the $f$ term and keeps the shift as $-3$. The value $10$ is $7 + 3$, with no flip and the sign of the shift changed.`,
  },
  [r`A second machine starts LATER than the first and, at every corresponding age, its output is a fixed percent higher. How do you write it from the first one's function?`]: {
    question: r`The function $n(t)$ gives the number of parts a press has stamped $t$ hours after it starts. A second press starts $3$ hours later and, after any given running time, has stamped $25\%$ more parts than the first press had after the same running time. Which function gives the second press's count $t$ hours after the first press started?`,
    options: [r`$1.25n(t - 3)$`, r`$1.25n(t + 3)$`, r`$n(1.25t - 3)$`, r`$1.25n(t) - 3$`],
    correctAnswer: 0,
    explanation: r`At time $t$ the second press has run for $t - 3$ hours, so the input is smaller, and $25\%$ more scales the output by $1.25$: $1.25n(t - 3)$. Using $t + 3$ treats the later starter as having run longer. Putting $1.25$ inside applies the percent to the time, and $1.25n(t) - 3$ turns a $3$-hour delay into $3$ parts.`,
  },
  [r`Two functions chain a quantity to hours and hours to dollars, and you are given a BUDGET in dollars.`]: {
    question: r`Engraving $n$ plaques takes $h(n) = 0.5n + 2$ hours, and $t$ hours of labor cost $c(t) = 40t$ dollars. The labor budget is $710$ dollars. What is the greatest number of plaques that can be engraved without going over the budget?`,
    options: [r`$35$`, r`$32$`, r`$17$`, r`$31$`],
    correctAnswer: 3,
    explanation: r`Backward: $40t = 710$ gives $t = 17.75$ hours, and $0.5n + 2 = 17.75$ gives $n = 31.5$, so the greatest whole number is $31$. Rounding up to $32$ costs $720$ dollars, which is over the budget. The value $17$ is the whole hours the budget buys, and $35$ leaves out the $2$ set-up hours.`,
  },
  [r`A table gives values of $f$, and $g(x) = f(x - 3)$. You must find $g(8)$.`]: {
    question: r`A bus timetable rule $f$ has the entries $f(2) = 9$, $f(4) = 5$, $f(6) = 12$, $f(8) = 3$ and $f(10) = 7$. A second route runs on the delayed rule $g(x) = f(x - 4)$. What is $g(10)$?`,
    options: [r`$6$`, r`$12$`, r`$7$`, r`$3$`],
    correctAnswer: 1,
    explanation: r`Evaluate the inside first: $g(10) = f(10 - 4) = f(6) = 12$. The value $6$ is the inner value, not an output of $f$. The value $7$ is $f(10)$ with the shift ignored, and $3$ is $f(10) - 4$, which moves the shift outside the function.`,
  },
  [r`A supply is sold only in whole packs, and the amount needed comes out to a fractional number of packs`]: {
    question: r`Staining a fence takes $2.5$ liters of stain per panel, and the fence has $23$ panels. The stain is sold only in sealed $4$-liter cans that cost $18$ dollars each. What is the cost of the stain, in dollars?`,
    options: [r`$270$`, r`$252$`, r`$258.75$`, r`$57.50$`],
    correctAnswer: 0,
    explanation: r`The fence needs $2.5 \times 23 = 57.5$ liters, which is $57.5 \div 4 = 14.375$ cans, so $15$ cans must be bought: $15 \times 18 = 270$ dollars. Buying $14$ cans costs $252$ dollars and leaves the job short. The value $258.75$ pays for $14.375$ cans, which cannot be bought, and $57.50$ is the liters needed.`,
  },
  [r`What does $g(f(a)) - g(f(b))$ represent when $f$ turns area into gallons, $g$ turns gallons into dollars, and neither is said to be proportional?`]: {
    question: r`The function $t(n)$ gives the minutes of machine time needed to cut $n$ boards, and $e(m)$ gives the energy cost, in dollars, of $m$ minutes of machine time. Neither function is assumed to be proportional. What does $e(t(500)) - e(t(320))$ represent?`,
    options: [r`The extra machine time, in minutes, to cut $500$ boards rather than $320$`, r`The energy cost, in dollars, of cutting one batch of exactly $180$ boards`, r`The extra energy cost, in dollars, of cutting $500$ boards rather than $320$`, r`The energy cost, in dollars, per board for each of the $180$ added boards`],
    correctAnswer: 2,
    explanation: r`Each of $t(500)$ and $t(320)$ is a number of minutes, and $e$ turns each into dollars, so the difference is the extra energy cost of cutting $500$ boards rather than $320$. The extra machine time is $t(500) - t(320)$, one link short. The cost of a batch of $180$ boards is $e(t(180))$, which matches only when both functions are proportional, and a per-board cost would need a division.`,
  },
  [r`A chain includes a unit conversion (for example $1$ inch $= 2.54$ centimeters) and you must go back from a cost to the original unit`]: {
    question: r`A cable supplier charges $0.40$ dollars per foot plus a flat $12$ dollars per order. Orders are recorded in yards, using $1$ yard $= 3$ feet. One order cost $72$ dollars. How many yards of cable were ordered?`,
    options: [r`$150$`, r`$60$`, r`$450$`, r`$50$`],
    correctAnswer: 3,
    explanation: r`Remove the fee: $72 - 12 = 60$ dollars, and $60 \div 0.40 = 150$ feet. A yard is longer than a foot, so divide: $150 \div 3 = 50$ yards. The value $150$ is the length in feet, and $450$ converts the wrong way. The value $60$ keeps the fee in: $72 \div 0.40 \div 3$.`,
  },
  [r`Two functions are given by tables. You are told $p(f(k)) = 5$ and asked for $f(p(k))$.`]: {
    question: r`Two shuffling rules act on the numbers $1$ to $5$. Rule $f$ sends $1 \to 3$, $2 \to 5$, $3 \to 1$, $4 \to 2$, $5 \to 4$. Rule $p$ sends $1 \to 2$, $2 \to 4$, $3 \to 5$, $4 \to 1$, $5 \to 3$. If $p(f(k)) = 2$, what is $f(p(k))$?`,
    options: [r`$1$`, r`$4$`, r`$5$`, r`$3$`],
    correctAnswer: 1,
    explanation: r`Outer rule first: $p(1) = 2$, so $f(k) = 1$, and $f(3) = 1$ gives $k = 3$. In the other order, $p(3) = 5$ and $f(5) = 4$. The value $1$ is $f(k)$ and $5$ is $p(k)$, each one step short. The value $3$ is $k$ itself, and it is also what you get by reading the condition in the wrong order.`,
  },
  [r`The point $(8, 3)$ is on the graph of $f$. Which point must be on the graph of $g(x) = f(2x) + 5$?`]: {
    question: r`The point $(10, -2)$ is on the graph of $y = f(x)$. Which point must be on the graph of $y = g(x)$, where $g(x) = f\left(\frac{x}{2}\right) + 6$?`,
    options: [r`$(5, 4)$`, r`$(20, 4)$`, r`$(10, 4)$`, r`$(20, -2)$`],
    correctAnswer: 1,
    explanation: r`To use $f(10) = -2$ the inside must equal $10$: $\frac{x}{2} = 10$, so $x = 20$, and $g(20) = -2 + 6 = 4$. The point $(5, 4)$ halves the $x$-coordinate, but dividing $x$ by $2$ inside is a stretch. The point $(10, 4)$ forgets the stretch and $(20, -2)$ forgets the shift up.`,
  },
  [r`$u(d)$ gives the kilowatt-hours a shop uses in $d$ days, and $c(e)$ gives the cost of $e$ kilowatt-hours. Which composition gives the cost for $D$ days, and how do you decide?`]: {
    question: r`The function $r(s)$ gives the number of rooms a hotel crew cleans in $s$ shifts, and $t(n)$ gives the number of towels needed for $n$ rooms. The crew works $S$ shifts. Which expression gives the number of towels needed?`,
    options: [r`$r(t(S))$`, r`$r(S) + t(S)$`, r`$t(S) \cdot r(S)$`, r`$t(r(S))$`],
    correctAnswer: 3,
    explanation: r`You have shifts, and $r$ is the function that accepts shifts, so it goes inside; $t$ outputs towels, so it goes outside: $t(r(S))$. The expression $r(t(S))$ feeds shifts into a function that expects rooms. The sum and the product both combine two outputs, and each also treats $S$ shifts as rooms inside $t$.`,
  },
  [r`Two linear rules are chained and the question asks how much the final output CHANGES when the input changes. What is the fast route?`]: {
    question: r`A printer takes $T(p) = 3p + 10$ seconds to print a job of $p$ pages, and a job that runs for $T$ seconds uses $E(T) = \frac{T}{5}$ watt-hours of energy. A job grows from $20$ pages to $50$ pages. By how many watt-hours does the energy used increase?`,
    options: [r`$18$`, r`$30$`, r`$32$`, r`$90$`],
    correctAnswer: 0,
    explanation: r`In a change only the slopes matter: $\frac{3}{5} = 0.6$ watt-hours per page, and $0.6 \times 30 = 18$. The value $30$ is the change in pages and $90$ is the change in seconds, one link short. The value $32$ is the energy for the $50$-page job, a reading and not a change.`,
  },
  [r`A percent discount or fee sits inside a chain and you know the amount AFTER it. How do you undo it?`]: {
    question: r`A phone repair shop charges $R(h) = 30 + 40h$ dollars for a repair that takes $h$ hours. A coupon takes $10\%$ off whatever the shop charges. After the coupon, a customer paid $171$ dollars. How many hours did the repair take?`,
    options: [r`$3.525$`, r`$42$`, r`$4$`, r`$190$`],
    correctAnswer: 2,
    explanation: r`The customer pays $90\%$: $0.9(30 + 40h) = 171$, so $30 + 40h = 190$ and $h = 4$. The value $190$ is the full charge in dollars. Ignoring the coupon and solving $30 + 40h = 171$ gives $3.525$, and dividing by $0.1$, the part taken off, gives $42$.`,
  },
  [r`Your algebra is finished, but the question says EACH, ROUND TRIP, EXCEEDS or HOW MANY MORE, or names a different unit than the rule`]: {
    question: r`A delivery truck uses $g(m) = \frac{m}{12}$ gallons of fuel to travel $m$ miles, and fuel costs $3$ dollars per gallon. The truck's route is $36$ miles each way, and it makes $4$ round trips a week. What is the weekly fuel cost, in dollars?`,
    options: [r`$72$`, r`$24$`, r`$36$`, r`$288$`],
    correctAnswer: 0,
    explanation: r`A round trip is $72$ miles, so the week is $72 \times 4 = 288$ miles, which is $288 \div 12 = 24$ gallons and $24 \times 3 = 72$ dollars. The value $36$ counts each trip one way. The value $24$ is the gallons and $288$ is the miles, both steps on the way.`,
  },
  [r`Every link in a chain is a plain rate (boxes per minute, kilograms per box, dollars per kilogram). What is the fast route?`]: {
    question: r`A press stamps $40$ coasters per minute. Each coaster uses $0.05$ kilogram of cork, and cork costs $8$ dollars per kilogram. How many coasters use exactly $600$ dollars of cork?`,
    options: [r`$75$`, r`$37.5$`, r`$12{,}000$`, r`$1{,}500$`],
    correctAnswer: 3,
    explanation: r`One coaster costs $0.05 \times 8 = 0.40$ dollars, so $600 \div 0.40 = 1{,}500$ coasters. The stamping rate is not needed. The value $75$ is the kilograms of cork and $37.5$ is the minutes of stamping. Dividing the dollars by the kilograms per coaster gives $12{,}000$.`,
  },
  [r`A chain leads to an inequality and the question asks for the first whole value giving FEWER than (or MORE than) a target`]: {
    question: r`A tank holds $v(t) = 120 + 30t$ liters of water $t$ minutes after a pump starts, and the depth of the water is $D(v) = \frac{v}{50}$ centimeters when the tank holds $v$ liters. After how many whole minutes is the depth first MORE than $9$ centimeters?`,
    options: [r`$11$`, r`$12$`, r`$15$`, r`$450$`],
    correctAnswer: 1,
    explanation: r`The depth exceeds $9$ when $\frac{120 + 30t}{50} > 9$, so $120 + 30t > 450$ and $t > 11$. The first whole minute past the boundary is $12$. At $11$ minutes the depth is exactly $9$ centimeters, which is not more than $9$. The value $450$ is the liters at the boundary, and $15$ leaves out the $120$ liters already in the tank.`,
  },
  [r`One link of a chain is not linear, for example area $A = s^{2}$ between a side length and the paint used`]: {
    question: r`A square garden bed has side $s(w) = 3w$ feet after $w$ weeks of digging. Its area is $A(s) = s^{2}$ square feet, and a bed of area $A$ needs $M(A) = 0.5A$ pounds of mulch. After how many weeks does the bed need $162$ pounds of mulch?`,
    options: [r`$18$`, r`$54$`, r`$6$`, r`$324$`],
    correctAnswer: 2,
    explanation: r`Undo the last link first: $0.5A = 162$ gives $A = 324$. Then $s^{2} = 324$ gives $s = 18$, and $3w = 18$ gives $w = 6$. The values $324$ and $18$ are the two steps on the way. Halving $324$ where a square root was needed gives $162$, and $162 \div 3 = 54$.`,
  },
}
