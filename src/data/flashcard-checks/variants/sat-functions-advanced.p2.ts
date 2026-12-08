import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-functions-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A chain includes a unit conversion (for example $1$ inch $= 2.54$ centimeters) and you must go back from a cost to the original unit`]: {
    kind: 'calc',
    more: [
      {
        question: r`A fence company charges $2.50$ dollars per foot plus a flat $40$ dollars. Its records list lengths in inches, using $1$ foot $= 12$ inches. One job cost $190$ dollars. How many inches of fence were built?`,
        options: [r`$5$`, r`$60$`, r`$720$`, r`$912$`],
        correctAnswer: 2,
        explanation: r`Remove the fee: $190 - 40 = 150$ dollars, and $150 \div 2.50 = 60$ feet. An inch is shorter than a foot, so the count of inches is larger: $60 \times 12 = 720$. The value $60$ is the feet, and $5$ divides by $12$, which fails the size check. The value $912$ keeps the fee in.`,
      },
      {
        question: r`A shipper charges $1.50$ dollars per kilogram plus a flat $8$ dollars. Weights are logged in pounds, using $1$ kilogram $= 2.2$ pounds. One shipment cost $68$ dollars. How many pounds did it weigh?`,
        options: [r`$18.2$`, r`$40$`, r`$99.7$`, r`$88$`],
        correctAnswer: 3,
        explanation: r`Remove the fee: $68 - 8 = 60$ dollars, and $60 \div 1.50 = 40$ kilograms. A pound is lighter than a kilogram, so the count of pounds is larger: $40 \times 2.2 = 88$. The value $40$ is the kilograms, and $18.2$ divides by $2.2$, which fails the size check. The value $99.7$ keeps the fee in.`,
      },
      {
        question: r`A call service charges $0.05$ dollars per second plus a flat $3$ dollars per call. Its bills list call lengths in minutes. One call cost $39$ dollars. How many minutes long was the call?`,
        options: [r`$12$`, r`$13$`, r`$720$`, r`$43{,}200$`],
        correctAnswer: 0,
        explanation: r`Remove the flat amount: $39 - 3 = 36$ dollars, and $36 \div 0.05 = 720$ seconds. A minute is longer than a second, so divide: $720 \div 60 = 12$ minutes. The value $720$ is the seconds, and $43{,}200$ multiplies, which fails the size check. The value $13$ keeps the $3$ dollars in.`,
      },
      {
        question: r`A lab pays $0.02$ dollars per milliliter of solvent plus a $5$-dollar handling charge. Its orders are written in liters. One order cost $65$ dollars. How many liters were ordered?`,
        options: [r`$3.25$`, r`$3$`, r`$3{,}000$`, r`$60$`],
        correctAnswer: 1,
        explanation: r`Remove the handling charge: $65 - 5 = 60$ dollars, and $60 \div 0.02 = 3{,}000$ milliliters, which is $3$ liters. The value $3{,}000$ is the milliliters, before the conversion. The value $60$ is the dollars of solvent, and $3.25$ keeps the handling charge in.`,
      },
      {
        question: r`A recording room costs $1.20$ dollars per minute plus a $25$-dollar booking charge. Sessions are logged in hours. One session cost $313$ dollars. How many hours long was it?`,
        options: [r`$4.35$`, r`$240$`, r`$14{,}400$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`Remove the booking charge: $313 - 25 = 288$ dollars, and $288 \div 1.20 = 240$ minutes, which is $240 \div 60 = 4$ hours. The value $240$ is the minutes. Multiplying by $60$ gives $14{,}400$, which fails the size check because hours are longer than minutes, and $4.35$ keeps the charge in.`,
      },
      {
        question: r`A rope seller charges $0.30$ dollars per foot plus a flat $6$ dollars per order. A customer orders $50$ yards of rope, and $1$ yard $= 3$ feet. What does the order cost, in dollars?`,
        options: [r`$51$`, r`$45$`, r`$21$`, r`$11$`],
        correctAnswer: 0,
        explanation: r`Convert first: $50$ yards is $150$ feet. Then $0.30 \times 150 = 45$ dollars, plus the flat $6$, is $51$ dollars. The value $45$ leaves off the flat amount. The value $21$ prices $50$ yards as if they were feet, and $11$ divides by $3$ where it had to multiply.`,
      },
    ],
  },
  [r`Two functions are given by tables. You are told $p(f(k)) = 5$ and asked for $f(p(k))$.`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two shuffling rules act on the numbers $1$ to $4$. Rule $f$ sends $1 \to 2$, $2 \to 4$, $3 \to 1$, $4 \to 3$. Rule $p$ sends $1 \to 4$, $2 \to 3$, $3 \to 1$, $4 \to 2$. If $p(f(k)) = 2$, what is $f(p(k))$?`,
        options: [r`$1$`, r`$2$`, r`$3$`, r`$4$`],
        correctAnswer: 0,
        explanation: r`Outer rule first: $p(4) = 2$, so $f(k) = 4$, and $f(2) = 4$ gives $k = 2$. In the other order, $p(2) = 3$ and $f(3) = 1$. The value $4$ is $f(k)$ and $3$ is $p(k)$, each one step short. The value $2$ is $k$ itself.`,
      },
      {
        question: r`Two relabeling rules act on the numbers $1$ to $5$. Rule $g$ sends $1 \to 4$, $2 \to 1$, $3 \to 5$, $4 \to 3$, $5 \to 2$. Rule $h$ sends $1 \to 5$, $2 \to 3$, $3 \to 2$, $4 \to 1$, $5 \to 4$. If $h(g(k)) = 1$, what is $g(h(k))$?`,
        options: [r`$4$`, r`$5$`, r`$2$`, r`$1$`],
        correctAnswer: 2,
        explanation: r`Outer rule first: $h(4) = 1$, so $g(k) = 4$, and $g(1) = 4$ gives $k = 1$. In the other order, $h(1) = 5$ and $g(5) = 2$. The value $4$ is $g(k)$ and $5$ is $h(k)$, each one step short. The value $1$ is $k$ itself.`,
      },
      {
        question: r`Two locker-swap rules act on lockers $1$ to $5$. Rule $f$ sends $1 \to 2$, $2 \to 3$, $3 \to 5$, $4 \to 1$, $5 \to 4$. Rule $p$ sends $1 \to 5$, $2 \to 1$, $3 \to 4$, $4 \to 2$, $5 \to 3$. If $p(f(k)) = 5$, what is $f(p(k))$?`,
        options: [r`$1$`, r`$2$`, r`$4$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`Outer rule first: $p(1) = 5$, so $f(k) = 1$, and $f(4) = 1$ gives $k = 4$. In the other order, $p(4) = 2$ and $f(2) = 3$. The value $1$ is $f(k)$ and $2$ is $p(k)$, each one step short. The value $4$ is $k$ itself.`,
      },
      {
        question: r`Two card-dealing rules act on seats $1$ to $6$. Rule $f$ sends $1 \to 3$, $2 \to 6$, $3 \to 2$, $4 \to 5$, $5 \to 1$, $6 \to 4$. Rule $p$ sends $1 \to 4$, $2 \to 5$, $3 \to 6$, $4 \to 2$, $5 \to 3$, $6 \to 1$. If $p(f(k)) = 6$, what is $f(p(k))$?`,
        options: [r`$3$`, r`$5$`, r`$4$`, r`$1$`],
        correctAnswer: 1,
        explanation: r`Outer rule first: $p(3) = 6$, so $f(k) = 3$, and $f(1) = 3$ gives $k = 1$. In the other order, $p(1) = 4$ and $f(4) = 5$. The value $3$ is $f(k)$ and $4$ is $p(k)$, each one step short. The value $1$ is $k$ itself.`,
      },
      {
        question: r`A dial chart $f$ lists $f(2) = 8$, $f(4) = 2$, $f(6) = 4$ and $f(8) = 6$. A mirror rule is $p(x) = 10 - x$. If $p(f(k)) = 2$, what is $f(p(k))$?`,
        options: [r`$2$`, r`$4$`, r`$8$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`Outer rule first: $10 - f(k) = 2$ gives $f(k) = 8$, and $f(2) = 8$ gives $k = 2$. In the other order, $p(2) = 8$ and $f(8) = 6$. The value $8$ is both $f(k)$ and $p(k)$, one step short, and $2$ is $k$ itself. The value $4$ comes from reading $f(k) = 2$, which gives $k = 4$ and then $f(p(4)) = f(6)$.`,
      },
      {
        question: r`Two routing rules act on the codes $10$, $20$, $30$ and $40$. Rule $f$ sends $10 \to 30$, $20 \to 40$, $30 \to 20$, $40 \to 10$. Rule $p$ sends $10 \to 10$, $20 \to 30$, $30 \to 20$, $40 \to 40$. If $p(f(k)) = 30$, what is $f(p(k))$?`,
        options: [r`$40$`, r`$10$`, r`$30$`, r`$20$`],
        correctAnswer: 0,
        explanation: r`Outer rule first: $p(20) = 30$, so $f(k) = 20$, and $f(30) = 20$ gives $k = 30$. In the other order, $p(30) = 20$ and $f(20) = 40$. The value $20$ is both $f(k)$ and $p(k)$, one step short, and $30$ is $k$ itself. The value $10$ is the remaining code and is not reached in either order.`,
      },
    ],
  },
  [r`The point $(8, 3)$ is on the graph of $f$. Which point must be on the graph of $g(x) = f(2x) + 5$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The point $(9, 4)$ is on the curve $y = f(x)$. Which point must be on the curve $y = g(x)$, where $g(x) = f(3x) - 1$?`,
        options: [r`$(27, 3)$`, r`$(3, 4)$`, r`$(3, 3)$`, r`$(9, 3)$`],
        correctAnswer: 2,
        explanation: r`The inside must equal $9$: $3x = 9$, so $x = 3$, and $g(3) = 4 - 1 = 3$. The point is $(3, 3)$. The point $(27, 3)$ multiplies the $x$-coordinate by $3$, but $f(3x)$ is a compression. The point $(3, 4)$ forgets the shift down and $(9, 3)$ forgets the compression.`,
      },
      {
        question: r`The point $(6, -5)$ is on the curve $y = f(x)$. A new curve $g$ is made by widening the curve of $f$ to twice its width, measured from the $y$-axis, and then raising it $4$ units. Which point must be on the curve of $g$?`,
        options: [r`$(12, -1)$`, r`$(3, -1)$`, r`$(6, -1)$`, r`$(12, -5)$`],
        correctAnswer: 0,
        explanation: r`Widening by a factor of $2$ doubles every $x$-coordinate, so $6$ becomes $12$, and raising by $4$ turns $-5$ into $-1$: the point is $(12, -1)$. As a rule, $g(x) = f\left(\frac{x}{2}\right) + 4$. The point $(3, -1)$ narrows the curve, $(6, -1)$ forgets the widening and $(12, -5)$ forgets the raise.`,
      },
      {
        question: r`The point $(5, 2)$ is on the curve $y = f(x)$. Which point must be on the curve $y = g(x)$, where $g(x) = f(x + 4) - 3$?`,
        options: [r`$(9, -1)$`, r`$(1, -1)$`, r`$(1, 5)$`, r`$(9, 5)$`],
        correctAnswer: 1,
        explanation: r`The inside must equal $5$: $x + 4 = 5$, so $x = 1$, and $g(1) = 2 - 3 = -1$. The point is $(1, -1)$. The point $(9, -1)$ moves right, but adding inside moves the curve left. The point $(1, 5)$ adds $3$ where it had to subtract, and $(9, 5)$ gets both directions wrong.`,
      },
      {
        question: r`The point $(4, 6)$ is on the curve $y = f(x)$. Which point must be on the curve $y = g(x)$, where $g(x) = -f(2x)$?`,
        options: [r`$(8, -6)$`, r`$(-2, 6)$`, r`$(2, 6)$`, r`$(2, -6)$`],
        correctAnswer: 3,
        explanation: r`The inside must equal $4$: $2x = 4$, so $x = 2$, and $g(2) = -f(4) = -6$. The point is $(2, -6)$. The point $(8, -6)$ doubles the $x$-coordinate, but $f(2x)$ halves it. The point $(2, 6)$ forgets the negative outside, and $(-2, 6)$ puts the negative on $x$, where it does not belong.`,
      },
      {
        question: r`The point $(3, 10)$ is on the curve $y = g(x)$, where $g(x) = f(4x) + 2$. Which point must be on the curve $y = f(x)$?`,
        options: [r`$(12, 12)$`, r`$(12, 8)$`, r`$(0.75, 8)$`, r`$(3, 8)$`],
        correctAnswer: 1,
        explanation: r`From $g(3) = 10$: $f(4 \times 3) + 2 = 10$, so $f(12) = 8$ and the point is $(12, 8)$. The point $(12, 12)$ adds the $2$ where it had to be removed. The point $(0.75, 8)$ divides the $x$-coordinate by $4$, the wrong direction when going back to $f$, and $(3, 8)$ ignores the $4$ inside.`,
      },
      {
        question: r`The curve $y = f(x)$ crosses the $x$-axis at $x = 12$ and nowhere else. Where does the curve $y = f\left(\frac{x}{3}\right)$ cross the $x$-axis?`,
        options: [r`$x = 4$`, r`$x = 12$`, r`$x = 15$`, r`$x = 36$`],
        correctAnswer: 3,
        explanation: r`The new curve is zero when the inside equals $12$: $\frac{x}{3} = 12$, so $x = 36$. Dividing $x$ by $3$ inside stretches the curve away from the $y$-axis. The value $4$ compresses when it should stretch, $12$ leaves the curve unchanged, and $15$ treats the $3$ as a shift.`,
      },
    ],
  },
  [r`$u(d)$ gives the kilowatt-hours a shop uses in $d$ days, and $c(e)$ gives the cost of $e$ kilowatt-hours. Which composition gives the cost for $D$ days, and how do you decide?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The function $b(w)$ gives the number of bricks a mason lays in $w$ hours, and $m(n)$ gives the bags of mortar needed for $n$ bricks. What does $m(b(6))$ represent?`,
        options: [r`The bricks that can be laid with the mortar in $6$ bags`, r`The bags of mortar needed for the bricks laid in $6$ hours`, r`The hours needed to lay bricks that use $6$ bags of mortar`, r`The bags of mortar needed to lay a wall of only $6$ bricks`],
        correctAnswer: 1,
        explanation: r`The inner function takes the $6$, and $b$ accepts hours, so $b(6)$ is the bricks laid in $6$ hours. Then $m$ turns those bricks into bags of mortar. Reading the $6$ as bags runs the chain backward, and "a wall of $6$ bricks" is $m(6)$, which skips the inner function.`,
      },
      {
        question: r`The function $d(h)$ gives the kilometers a truck covers in $h$ hours, $f(k)$ gives the liters of fuel burned over $k$ kilometers, and $c(v)$ gives the cost, in dollars, of $v$ liters. Which expression gives the fuel cost of driving for $H$ hours?`,
        options: [r`$c(f(d(H)))$`, r`$d(f(c(H)))$`, r`$f(c(d(H)))$`, r`$c(d(f(H)))$`],
        correctAnswer: 0,
        explanation: r`You have hours, so the innermost function must accept hours: $d(H)$ is kilometers. Then $f$ turns kilometers into liters, and $c$ turns liters into dollars: $c(f(d(H)))$. Each other order feeds some function the wrong units, such as hours into $c$ or $f$, or dollars into $f$.`,
      },
    ],
  },
  [r`Two linear rules are chained and the question asks how much the final output CHANGES when the input changes. What is the fast route?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A spring stretches $S(m) = 0.4m + 2$ centimeters under a mass of $m$ grams, and a pointer turns $A(S) = 15S$ degrees when the stretch is $S$ centimeters. The mass rises from $10$ grams to $35$ grams. By how many degrees does the pointer's angle increase?`,
        options: [r`$10$`, r`$25$`, r`$150$`, r`$240$`],
        correctAnswer: 2,
        explanation: r`Only the slopes matter in a change: $0.4 \times 15 = 6$ degrees per gram, and $6 \times 25 = 150$ degrees. The value $25$ is the change in grams and $10$ is the change in centimeters, one link short. The value $240$ is the angle at $35$ grams, a reading and not a change.`,
      },
      {
        question: r`A courier is paid $P(d) = 1.2d + 30$ dollars for a week with $d$ kilometers driven, and sets aside $T(P) = 0.25P - 5$ dollars of that pay for tax. The distance rises from $100$ kilometers one week to $300$ the next. By how many dollars does the amount set aside increase?`,
        options: [r`$60$`, r`$92.5$`, r`$200$`, r`$240$`],
        correctAnswer: 0,
        explanation: r`Only the slopes matter in a change: $1.2 \times 0.25 = 0.3$ dollars set aside per kilometer, and $0.3 \times 200 = 60$ dollars. The value $200$ is the change in kilometers and $240$ is the change in pay, one link short. The value $92.5$ is the amount set aside in the second week, not the increase.`,
      },
      {
        question: r`A tank holds $V(t) = 500 - 20t$ liters $t$ minutes after a valve opens, and the pressure at its base is $P(V) = 0.4V + 12$ kilopascals when it holds $V$ liters. By how many kilopascals does the pressure fall between $t = 5$ and $t = 15$?`,
        options: [r`$10$`, r`$92$`, r`$200$`, r`$80$`],
        correctAnswer: 3,
        explanation: r`Only the slopes matter in a change: the tank loses $20$ liters per minute, which is $20 \times 0.4 = 8$ kilopascals per minute, and $8 \times 10 = 80$. The value $200$ is the liters lost, one link short, and $10$ is the minutes. The value $92$ is the pressure at $t = 15$, a reading and not a change.`,
      },
      {
        question: r`A box of $n$ books weighs $W(n) = 0.5n + 2$ kilograms, and shipping a box of $W$ kilograms costs $C(W) = 4W + 3$ dollars. Adding books to a box raised its shipping cost by $44$ dollars. How many books were added?`,
        options: [r`$88$`, r`$22$`, r`$11$`, r`$20.5$`],
        correctAnswer: 1,
        explanation: r`Only the slopes matter in a change: each book adds $0.5 \times 4 = 2$ dollars, so $44 \div 2 = 22$ books. The value $11$ is the added kilograms, $44 \div 4$, one link short. The value $20.5$ subtracts the constant $3$ first, but constants cancel in a change, and $88$ multiplies by $2$.`,
      },
      {
        question: r`A kiln at dial setting $s$ reaches $T(s) = 40s + 100$ degrees, and its sensor then reads $v(T) = \frac{T}{20} + 1.5$ volts. The dial is turned from setting $3$ to setting $8$. By how many volts does the sensor reading rise?`,
        options: [r`$16.5$`, r`$5$`, r`$200$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`Only the slopes matter in a change: $\frac{40}{20} = 2$ volts per setting, and $2 \times 5 = 10$ volts. The value $5$ is the change in the setting and $200$ is the change in degrees. The value $16.5$ feeds the change of $5$ through both full rules, which wrongly applies the constants $100$ and $1.5$.`,
      },
      {
        question: r`A gym with $m$ members washes $t(m) = 3m + 50$ towels per day, and washing $t$ towels costs $L(t) = 0.2t + 8$ dollars per day. Membership grows from $120$ to $170$. By how many dollars does the laundry cost for a $7$-day week increase?`,
        options: [r`$30$`, r`$150$`, r`$210$`, r`$50$`],
        correctAnswer: 2,
        explanation: r`Only the slopes matter in a change: each member adds $3 \times 0.2 = 0.6$ dollars per day, so $50$ members add $30$ dollars per day and $30 \times 7 = 210$ dollars per week. The value $30$ is the daily increase, one step short. The value $150$ is the added towels per day and $50$ is the added members.`,
      },
    ],
  },
  [r`A percent discount or fee sits inside a chain and you know the amount AFTER it. How do you undo it?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A plumber charges $P(h) = 50 + 60h$ dollars for a job of $h$ hours. A loyalty discount takes $15\%$ off whatever the plumber charges. After the discount, a customer paid $297.50$ dollars. How many hours did the job take?`,
        options: [r`$4.125$`, r`$5$`, r`$32.2$`, r`$350$`],
        correctAnswer: 1,
        explanation: r`The customer pays $85\%$: $0.85(50 + 60h) = 297.50$, so $50 + 60h = 350$ and $h = 5$. The value $350$ is the full charge in dollars. Ignoring the discount and solving $50 + 60h = 297.50$ gives $4.125$, and dividing by $0.15$, the part taken off, gives about $32.2$.`,
      },
      {
        question: r`A money app converts dollars to yen at $150$ yen per dollar and then deducts a fee of $2\%$ of the yen. A sender wants the recipient to get exactly $29{,}400$ yen. How many dollars must be sent?`,
        options: [r`$192.08$`, r`$196$`, r`$200$`, r`$199.92$`],
        correctAnswer: 2,
        explanation: r`Each dollar delivers $150 \times 0.98 = 147$ yen, so $29{,}400 \div 147 = 200$ dollars. The value $196$ ignores the fee, $29{,}400 \div 150$. Adding $2\%$ to $196$ gives $199.92$, but adding the percent back does not undo a deduction, and $192.08$ takes the fee off the dollars a second time.`,
      },
      {
        question: r`A caterer charges $C(n) = 80 + 12n$ dollars for $n$ guests, and a $10\%$ service charge is then added to the bill. The total with the service charge was $286$ dollars. How many guests were served?`,
        options: [r`$260$`, r`$17.2$`, r`$14.8$`, r`$15$`],
        correctAnswer: 3,
        explanation: r`The total is $110\%$ of the bill: $1.1(80 + 12n) = 286$, so $80 + 12n = 260$ and $n = 15$. The value $260$ is the bill before the service charge. Ignoring the charge and solving $80 + 12n = 286$ gives about $17.2$, and taking $10\%$ off $286$ where a division by $1.1$ was needed gives about $14.8$.`,
      },
      {
        question: r`An artist sells prints for $25$ dollars each through a gallery that keeps $40\%$ of every sale. How many prints must be sold for the artist to receive $1{,}200$ dollars?`,
        options: [r`$48$`, r`$67.2$`, r`$80$`, r`$120$`],
        correctAnswer: 2,
        explanation: r`The artist keeps $60\%$ of each sale, which is $0.6 \times 25 = 15$ dollars, so $1{,}200 \div 15 = 80$ prints. The value $48$ ignores the gallery's share. The value $120$ uses the $40\%$ the gallery takes, $10$ dollars per print, and $67.2$ adds $40\%$ to the target, which does not undo the deduction.`,
      },
      {
        question: r`A shop sets a jacket's list price from its wholesale cost $w$, in dollars, by $L(w) = 2w + 20$. During a sale, $30\%$ is taken off the list price, and the jacket sells for $84$ dollars. What is the wholesale cost, in dollars?`,
        options: [r`$50$`, r`$32$`, r`$120$`, r`$130$`],
        correctAnswer: 0,
        explanation: r`The sale price is $70\%$ of the list price: $0.7L = 84$, so $L = 120$. Then $2w + 20 = 120$ gives $w = 50$. The value $120$ is the list price, one link early. Ignoring the sale gives $2w + 20 = 84$ and $32$, and dividing by $0.3$, the part taken off, gives $130$.`,
      },
      {
        question: r`A parking lot charges $G(h) = 6 + 3h$ dollars for $h$ hours. Pass holders get $25\%$ off whatever the lot charges. A pass holder paid $18$ dollars. How many hours was the car parked?`,
        options: [r`$4$`, r`$22$`, r`$24$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`The pass holder pays $75\%$: $0.75(6 + 3h) = 18$, so $6 + 3h = 24$ and $h = 6$. The value $24$ is the full charge in dollars. Ignoring the pass and solving $6 + 3h = 18$ gives $4$, and dividing by $0.25$, the part taken off, gives $22$.`,
      },
    ],
  },
  [r`Your algebra is finished, but the question says EACH, ROUND TRIP, EXCEEDS or HOW MANY MORE, or names a different unit than the rule`]: {
    kind: 'calc',
    more: [
      {
        question: r`A printer uses $i(p) = \frac{p}{40}$ milliliters of ink to print $p$ pages, and ink costs $2$ dollars per milliliter. An office prints $600$ pages a week for $4$ weeks, and the ink cost is split equally among $3$ departments. What does EACH department pay, in dollars?`,
        options: [r`$10$`, r`$40$`, r`$60$`, r`$120$`],
        correctAnswer: 1,
        explanation: r`The office prints $2{,}400$ pages, which use $60$ milliliters and cost $120$ dollars, so each department pays $120 \div 3 = 40$ dollars. The value $120$ is the total, before the split. The value $60$ is the milliliters of ink, and $10$ is each department's share for a single week.`,
      },
      {
        question: r`A pump adds $w(t) = 45t$ liters of water to a pool in $t$ minutes. The pool needs $9{,}000$ liters in all, and the pump has already run for $2.5$ hours. HOW MANY MORE liters does the pool need?`,
        options: [r`$6{,}750$`, r`$112.5$`, r`$8{,}887.5$`, r`$2{,}250$`],
        correctAnswer: 3,
        explanation: r`The rule takes minutes, so $2.5$ hours is $150$ minutes and the pump has added $45 \times 150 = 6{,}750$ liters. The pool still needs $9{,}000 - 6{,}750 = 2{,}250$ liters. The value $6{,}750$ is what has been added, one subtraction short. Putting $2.5$ into the rule gives $112.5$, and $8{,}887.5$ subtracts that from the total.`,
      },
      {
        question: r`A snail travels $d(t) = 0.8t$ centimeters in $t$ seconds. How many METERS does it travel in $5$ minutes?`,
        options: [r`$0.04$`, r`$4$`, r`$2.4$`, r`$240$`],
        correctAnswer: 2,
        explanation: r`The rule takes seconds, so use $t = 300$: $0.8 \times 300 = 240$ centimeters, which is $2.4$ meters. The value $240$ is the distance in centimeters, one conversion short. Putting $5$ into the rule gives $4$, and converting that to meters gives $0.04$.`,
      },
      {
        question: r`A ferry burns $f(k) = 3k$ liters of fuel to travel $k$ kilometers, and fuel costs $2$ dollars per liter. An island is $15$ kilometers away. Six passengers split the fuel cost of one ROUND TRIP equally. What does each passenger pay, in dollars?`,
        options: [r`$30$`, r`$15$`, r`$90$`, r`$180$`],
        correctAnswer: 0,
        explanation: r`A round trip is $30$ kilometers, which burns $90$ liters and costs $180$ dollars, so each of the $6$ passengers pays $30$ dollars. The value $180$ is the total, before the split, and $90$ is the liters. The value $15$ counts the trip one way.`,
      },
      {
        question: r`A phone plan bills $c(g) = 12 + 4g$ dollars in a month with $g$ gigabytes of data. A user who planned to spend $50$ dollars used $11$ gigabytes. By how many dollars does the bill EXCEED the planned amount?`,
        options: [r`$6$`, r`$9.5$`, r`$44$`, r`$56$`],
        correctAnswer: 0,
        explanation: r`The bill is $12 + 4(11) = 56$ dollars, which exceeds the planned $50$ dollars by $6$. The value $56$ is the bill itself, one subtraction short. The value $44$ leaves off the $12$-dollar base, and $9.5$ is the gigabytes that $50$ dollars would cover.`,
      },
      {
        question: r`A baker needs $s(n) = 250n$ grams of dough for $n$ loaves. The baker mixes the dough for $12$ loaves and then divides all of it into $40$ equal rolls. How many grams of dough are in EACH roll?`,
        options: [r`$6.25$`, r`$250$`, r`$75$`, r`$3{,}000$`],
        correctAnswer: 2,
        explanation: r`The dough for $12$ loaves is $250 \times 12 = 3{,}000$ grams, and $3{,}000 \div 40 = 75$ grams per roll. The value $3{,}000$ is the total, before the split. The value $250$ is the dough for one loaf, and $6.25$ divides one loaf's dough among the $40$ rolls.`,
      },
    ],
  },
  [r`Every link in a chain is a plain rate (boxes per minute, kilograms per box, dollars per kilogram). What is the fast route?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A machine fills $30$ bags per minute. Each bag holds $2.5$ kilograms of soil, and soil costs $0.80$ dollars per kilogram. How many bags use exactly $1{,}000$ dollars of soil?`,
        options: [r`$16.7$`, r`$400$`, r`$500$`, r`$1{,}250$`],
        correctAnswer: 2,
        explanation: r`One bag costs $2.5 \times 0.80 = 2$ dollars, so $1{,}000 \div 2 = 500$ bags. The filling rate is not needed. The value $1{,}250$ is the kilograms of soil and $16.7$ is the minutes of filling. Dividing the dollars by the kilograms per bag gives $400$.`,
      },
      {
        question: r`A dispenser pours $6$ cups per minute. Each cup holds $0.25$ liter of syrup, and syrup costs $4$ dollars per liter. How many minutes of pouring use exactly $90$ dollars of syrup?`,
        options: [r`$15$`, r`$22.5$`, r`$90$`, r`$60$`],
        correctAnswer: 0,
        explanation: r`All three rates are needed here: $6 \times 0.25 \times 4 = 6$ dollars per minute, so $90 \div 6 = 15$ minutes. The value $90$ is the number of cups, since each cup costs $1$ dollar, and $22.5$ is the liters. The value $60$ divides by the cup rate and then multiplies by the price.`,
      },
      {
        question: r`A loom weaves $4$ scarves per hour. Each scarf uses $150$ grams of yarn, and yarn costs $0.06$ dollars per gram. What is the cost of the yarn, in dollars, for an $8$-hour shift?`,
        options: [r`$36$`, r`$72$`, r`$4{,}800$`, r`$288$`],
        correctAnswer: 3,
        explanation: r`Collapse the rates: $4 \times 150 \times 0.06 = 36$ dollars per hour, and $36 \times 8 = 288$ dollars. The value $36$ is the cost for one hour. The value $4{,}800$ is the grams of yarn, and $72$ prices only $8$ scarves, one per hour.`,
      },
      {
        question: r`A pump moves $20$ liters of water per minute. An additive is mixed in at $5$ milliliters per liter of water, and the additive costs $0.04$ dollars per milliliter. How many liters of water are pumped while $60$ dollars of additive is used?`,
        options: [r`$15$`, r`$300$`, r`$1{,}500$`, r`$12$`],
        correctAnswer: 1,
        explanation: r`Each liter of water uses $5 \times 0.04 = 0.20$ dollars of additive, so $60 \div 0.20 = 300$ liters. The pumping rate is not needed. The value $1{,}500$ is the milliliters of additive and $15$ is the minutes of pumping. Dividing the dollars by the milliliters per liter gives $12$.`,
      },
      {
        question: r`A bakery line turns out $12$ trays per hour. Each tray holds $20$ rolls, and each roll uses $0.15$ dollars of flour. What is the cost of the flour, in dollars, for one hour?`,
        options: [r`$1.8$`, r`$3$`, r`$36$`, r`$240$`],
        correctAnswer: 2,
        explanation: r`Collapse the rates: $12 \times 20 \times 0.15 = 36$ dollars per hour. The value $240$ is the rolls per hour, one link short. The value $3$ is the flour cost of a single tray, and $1.8$ leaves out the $20$ rolls per tray.`,
      },
      {
        question: r`A juicer presses $9$ oranges per minute. Each orange gives $0.1$ liter of juice, and the juice sells for $5$ dollars per liter. How many oranges are needed for $120$ dollars of juice?`,
        options: [r`$240$`, r`$24$`, r`$26.7$`, r`$1{,}200$`],
        correctAnswer: 0,
        explanation: r`One orange gives $0.1 \times 5 = 0.50$ dollars of juice, so $120 \div 0.50 = 240$ oranges. The pressing rate is not needed. The value $24$ is the liters of juice and $26.7$ is the minutes of pressing. Dividing the dollars by the liters per orange gives $1{,}200$.`,
      },
    ],
  },
  [r`A chain leads to an inequality and the question asks for the first whole value giving FEWER than (or MORE than) a target`]: {
    kind: 'calc',
    more: [
      {
        question: r`With $n$ ovens on, a bakery fills its morning orders in $T(n) = \frac{420}{n}$ minutes. In week $w$ after opening, the bakery has $n(w) = 5 + w$ ovens on. In which week are the orders first filled in FEWER than $35$ minutes?`,
        options: [r`$7$`, r`$8$`, r`$12$`, r`$13$`],
        correctAnswer: 1,
        explanation: r`The time is under $35$ when $\frac{420}{5 + w} < 35$, so $5 + w > 12$ and $w > 7$. The first whole week past the boundary is $8$. In week $7$ the time is exactly $35$ minutes, which is not fewer. The value $12$ is the ovens at the boundary and $13$ is the ovens in week $8$.`,
      },
      {
        question: r`A channel has $F(v) = 200 + 50v$ followers after $v$ videos, and it earns $P(F) = 0.02F$ dollars per day when it has $F$ followers. After how many videos are the daily earnings first MORE than $30$ dollars?`,
        options: [r`$26$`, r`$30$`, r`$1{,}500$`, r`$27$`],
        correctAnswer: 3,
        explanation: r`Earnings pass $30$ dollars when $F > 1{,}500$, so $200 + 50v > 1{,}500$ and $v > 26$. The first whole number past the boundary is $27$. At $26$ videos the earnings are exactly $30$ dollars, which is not more. The value $1{,}500$ is the followers at the boundary, and $30$ leaves out the starting $200$ followers.`,
      },
      {
        question: r`A locksmith charges $c(m) = 15 + 5m$ dollars for a call that lasts $m$ minutes. After how many whole minutes is the charge first AT LEAST $60$ dollars?`,
        options: [r`$8$`, r`$9$`, r`$10$`, r`$12$`],
        correctAnswer: 1,
        explanation: r`The charge is at least $60$ when $15 + 5m \ge 60$, so $m \ge 9$. "At least" includes the boundary, so the answer is $9$, where the charge is exactly $60$ dollars. Stepping past to $10$ is right only for "more than". The value $12$ leaves out the $15$-dollar base, and $8$ gives only $55$ dollars.`,
      },
      {
        question: r`A phone's battery level is $B(t) = 90 - 4t$ percent after $t$ hours of use, and its remaining standby time is $S(B) = 0.5B$ hours at level $B$ percent. After how many whole hours of use is the standby time first FEWER than $15$ hours?`,
        options: [r`$14$`, r`$15$`, r`$16$`, r`$30$`],
        correctAnswer: 2,
        explanation: r`Standby is under $15$ when $B < 30$, so $90 - 4t < 30$ and $t > 15$. The first whole hour past the boundary is $16$. At $15$ hours the standby time is exactly $15$ hours, which is not fewer. The value $30$ is the battery level at the boundary, and $14$ steps the wrong way from it.`,
      },
      {
        question: r`With $w$ workers, a harvest takes $D(w) = \frac{96}{w}$ days. In year $y$, where $y$ is a whole number from $1$ to $8$, a farm has $w(y) = 20 - 2y$ workers. What is the last year in which the harvest takes FEWER than $8$ days?`,
        options: [r`$3$`, r`$4$`, r`$5$`, r`$12$`],
        correctAnswer: 0,
        explanation: r`The harvest is under $8$ days when $\frac{96}{20 - 2y} < 8$, so $20 - 2y > 12$ and $y < 4$. The last such year is $3$. In year $4$ the harvest takes exactly $8$ days, which is not fewer. The value $12$ is the workers at the boundary, and $5$ comes from not reversing the inequality when dividing by $-2$.`,
      },
      {
        question: r`A theater sells $s(d) = 40 + 5d$ seats on day $d$ of a $10$-day run, and its revenue is $R(s) = 18s$ dollars on a day with $s$ seats sold. On how many days of the run is the revenue MORE than $1{,}260$ dollars?`,
        options: [r`$6$`, r`$5$`, r`$7$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`Revenue passes $1{,}260$ when $s > 70$, so $40 + 5d > 70$ and $d > 6$. That is days $7$, $8$, $9$ and $10$, which is $4$ days. Counting day $6$, where revenue is exactly $1{,}260$ dollars, gives $5$. The value $6$ is the boundary day and $7$ is the first day that qualifies, not a count.`,
      },
    ],
  },
  [r`One link of a chain is not linear, for example area $A = s^{2}$ between a side length and the paint used`]: {
    kind: 'calc',
    more: [
      {
        question: r`A circular oil patch has radius $r(t) = 2t$ meters $t$ minutes after a spill, and a circle of radius $r$ has area $A(r) = \pi r^{2}$ square meters. After how many minutes is the area of the patch $400\pi$ square meters?`,
        options: [r`$10$`, r`$20$`, r`$100$`, r`$200$`],
        correctAnswer: 0,
        explanation: r`Divide by $\pi$ first: $r^{2} = 400$, so $r = 20$ meters, and $2t = 20$ gives $t = 10$ minutes. The value $20$ is the radius, one link early. Halving $400$ where a square root was needed gives $200$, and halving again for the $2t$ gives $100$.`,
      },
      {
        question: r`A square patio has side $s(n) = 4n$ feet after $n$ days of work. Its area is $A(s) = s^{2}$ square feet, and sealing an area of $A$ square feet takes $S(A) = 0.25A$ liters of sealant. After how many days does the patio need $100$ liters of sealant?`,
        options: [r`$20$`, r`$50$`, r`$5$`, r`$400$`],
        correctAnswer: 2,
        explanation: r`Last link first: $0.25A = 100$ gives $A = 400$. Then $s^{2} = 400$ gives $s = 20$, and $4n = 20$ gives $n = 5$. The values $400$ and $20$ are the two steps on the way. Halving $400$ where a square root was needed gives $200$, and $200 \div 4 = 50$.`,
      },
      {
        question: r`A square banner has side $s(d) = 3d$ centimeters after $d$ days of weaving, and a banner of side $s$ has used $I(s) = 0.1s^{2}$ grams of dye. The dye used by day $8$ is how many times the dye used by day $4$?`,
        options: [r`$2$`, r`$8$`, r`$16$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`From day $4$ to day $8$ the side doubles, from $12$ to $24$ centimeters, and the dye grows with the square of the side: $2^{2} = 4$ times. Check: $0.1(24)^{2} = 57.6$ and $0.1(12)^{2} = 14.4$. The value $2$ assumes the dye grows in proportion to the days, and $8$ and $16$ use a cube and a fourth power.`,
      },
      {
        question: r`A square solar field has side $s(n) = 5n$ meters after $n$ rows are installed. Its area is $A(s) = s^{2}$ square meters, and a field of area $A$ produces $P(A) = 0.2A$ kilowatts. How many kilowatts does the field produce after $6$ rows?`,
        options: [r`$12$`, r`$180$`, r`$6$`, r`$900$`],
        correctAnswer: 1,
        explanation: r`Forward through the chain: $s = 30$ meters, $A = 30^{2} = 900$ square meters, and $P = 0.2 \times 900 = 180$ kilowatts. The value $900$ is the area, one link short. The value $6$ skips the squaring, $0.2 \times 30$, and $12$ doubles $30$ where it had to be squared.`,
      },
      {
        question: r`A crystal cube has edge $e(h) = 2h$ millimeters after $h$ hours. A cube of edge $e$ has volume $V(e) = e^{3}$ cubic millimeters, and a crystal of volume $V$ has mass $M(V) = 3V$ milligrams. After how many hours is the mass $648$ milligrams?`,
        options: [r`$3$`, r`$6$`, r`$36$`, r`$216$`],
        correctAnswer: 0,
        explanation: r`Last link first: $3V = 648$ gives $V = 216$. Then $e^{3} = 216$ gives $e = 6$, and $2h = 6$ gives $h = 3$. The values $216$ and $6$ are the two steps on the way. Dividing $216$ by $3$ where a cube root was needed gives $72$, and $72 \div 2 = 36$.`,
      },
      {
        question: r`A square photo print has side $s(k) = 10k$ centimeters at zoom setting $k$. Its area is $A(s) = s^{2}$ square centimeters, and a print of area $A$ costs $C(A) = 0.02A$ dollars. Which zoom setting gives a print that costs $98$ dollars?`,
        options: [r`$245$`, r`$70$`, r`$4{,}900$`, r`$7$`],
        correctAnswer: 3,
        explanation: r`Last link first: $0.02A = 98$ gives $A = 4{,}900$. Then $s^{2} = 4{,}900$ gives $s = 70$, and $10k = 70$ gives $k = 7$. The values $4{,}900$ and $70$ are the two steps on the way. Halving $4{,}900$ where a square root was needed gives $2{,}450$, and $2{,}450 \div 10 = 245$.`,
      },
    ],
  },
}
