import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-exponential-graphs-models`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`How can you tell from a table whether a relationship is linear or exponential?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A table lists $x = 1, 2, 3, 4$ with the outputs $y = 96, 48, 24, 12$ in that order. If the same pattern continues, what is the value of $y$ when $x = 6$?`,
        options: [r`$-84$`, r`$6$`, r`$3$`, r`$0$`],
        correctAnswer: 2,
        explanation: r`Each output is half of the one before it, so the pattern is exponential with ratio $\frac{1}{2}$: $x = 5$ gives $6$ and $x = 6$ gives $3$. $6$ stops one step early, $-84$ subtracts $48$ at each step as if the table were linear, and $0$ assumes a halving pattern runs out.`,
      },
      {
        question: r`Four tables each list outputs for $x = 0, 1, 2, 3$ in that order. Which list of outputs shows $y$ as an exponential function of $x$?`,
        options: [r`$2, 6, 18, 54$`, r`$2, 6, 10, 14$`, r`$2, 6, 12, 20$`, r`$54, 36, 18, 0$`],
        correctAnswer: 0,
        explanation: r`In $2, 6, 18, 54$ every output is $3$ times the one before, and a constant ratio means exponential. $2, 6, 10, 14$ and $54, 36, 18, 0$ have constant differences ($+4$ and $-18$), so they are linear. In $2, 6, 12, 20$ neither the differences nor the ratios are constant.`,
      },
      {
        question: r`The amount of water left in a leaking tank, in liters, is recorded at the end of each day: $250$, $200$, $160$, $128$. If the pattern in these four values continues, how many liters are left at the end of the next day?`,
        options: [r`$96$`, r`$78$`, r`$100$`, r`$102.4$`],
        correctAnswer: 3,
        explanation: r`The differences ($50$, $40$, $32$) are not constant, but each value is $0.8$ times the one before, so the pattern is exponential: $128 \times 0.8 = 102.4$. $96$ subtracts the last difference of $32$ again, $78$ subtracts the first difference of $50$, and $100$ is only a rough guess.`,
      },
      {
        question: r`Four tables each list outputs for $x = 1, 2, 3, 4$ in that order. Which list of outputs shows $y$ as a linear function of $x$?`,
        options: [r`$81, 54, 36, 24$`, r`$81, 54, 27, 0$`, r`$81, 27, 9, 3$`, r`$81, 72, 64, 57$`],
        correctAnswer: 1,
        explanation: r`In $81, 54, 27, 0$ the output drops by $27$ at every step, and a constant difference means linear. $81, 54, 36, 24$ and $81, 27, 9, 3$ have constant ratios ($\frac{2}{3}$ and $\frac{1}{3}$), so they are exponential. In $81, 72, 64, 57$ the drops are $9$, $8$, $7$, which are not constant.`,
      },
      {
        question: r`A table has four rows: $(0, 5)$, $(1, 10)$, $(2, 20)$ and $(4, 80)$. Note that the last row skips $x = 3$. Which description fits all four rows?`,
        options: [
          r`Exponential: $y$ is doubled each time $x$ goes up by $1$`,
          r`Linear: $y$ goes up by $5$ each time $x$ goes up by $1$`,
          r`Neither: the last ratio is $4$ and the others are $2$`,
          r`Linear: $y$ goes up by $15$ each time $x$ goes up by $1$`,
        ],
        correctAnswer: 0,
        explanation: r`Compare equal steps in $x$. From $x = 2$ to $x = 4$ is two steps, and doubling twice turns $20$ into $80$, so every row fits $y = 5 \cdot 2^{x}$. Calling it "neither" compares a two-step ratio with one-step ratios. Adding $5$ per step fails at $(2, 20)$, and adding $15$ per step fails at $(1, 10)$.`,
      },
      {
        question: r`A table lists $x = 0, 1, 2, 3$ with the outputs $y = 12, 30, 48, 66$ in that order. If the same pattern continues, what is the value of $y$ when $x = 5$?`,
        options: [r`$84$`, r`$90$`, r`$412.5$`, r`$102$`],
        correctAnswer: 3,
        explanation: r`The output goes up by $18$ at every step, so the pattern is linear: $y = 12 + 18(5) = 102$. $84$ is the value at $x = 4$, $90$ is $18 \times 5$ without the starting $12$, and $412.5$ multiplies $66$ by the first ratio $2.5$ twice, although the ratios are not constant.`,
      },
    ],
  },
  [r`As $t \to \infty$ in exponential decay $y = a(b)^t$ where $0 < b < 1$, what happens?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The value of a machine is modeled by $y = 600(0.9)^{t}$ dollars after $t$ years. A student claims that the model gives a value of exactly $0$ dollars at some time $t$. Which response is correct?`,
        options: [
          r`Yes: the value is $0$ after $10$ years, since $10$ losses of $10$ percent make $100$ percent`,
          r`No: multiplying a positive value by $0.9$ always leaves a positive value`,
          r`No: the value levels off at $0.9$ dollars and never falls below that`,
          r`Yes: the value is $0$ when $t = 600$, since it drops a little each year`,
        ],
        correctAnswer: 1,
        explanation: r`Each year the value is multiplied by $0.9$, and $0.9$ times a positive number is still positive, so the value gets close to $0$ without ever equaling it. Ten losses of $10$ percent do not add up to $100$ percent because each loss is taken from a smaller value. The base $0.9$ is the yearly multiplier, not a level the value settles at.`,
      },
      {
        question: r`Which statement describes the graph of $y = 12\left(\frac{1}{3}\right)^{x}$ as $x$ takes larger and larger positive values?`,
        options: [
          r`It falls, crosses the $x$-axis at $x = 12$, and keeps going down`,
          r`It falls toward the line $y = \frac{1}{3}$ and stays above that line`,
          r`It falls toward the $x$-axis and stays above it without touching`,
          r`It falls to the $x$-axis, touches it at $x = 36$, and stays there`,
        ],
        correctAnswer: 2,
        explanation: r`With a base between $0$ and $1$, the outputs keep shrinking toward $0$ but stay positive, so the $x$-axis ($y = 0$) is a horizontal asymptote that the graph never touches. The graph cannot cross or land on the axis, and the base $\frac{1}{3}$ is the multiplier, not the height the graph levels off at.`,
      },
    ],
  },
  [r`What is the $y$-intercept of $y = a \cdot b^{x}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The number of bacteria in a flask is modeled by $N = 250 \cdot 3^{t}$, where $t$ is the number of hours since the flask was filled. How many bacteria were in the flask when it was filled?`,
        options: [r`$250$`, r`$750$`, r`$3$`, r`$0$`],
        correctAnswer: 0,
        explanation: r`At $t = 0$ the power $3^{0}$ equals $1$, so $N = 250 \cdot 1 = 250$. $750$ is the count after one hour, $3$ is the base (the hourly multiplier), and $0$ comes from treating $3^{0}$ as $0$.`,
      },
      {
        question: r`The graph of $y = a \cdot 3^{x}$ has its $y$-intercept at $(0, 4)$. For what value of $x$ does $y$ equal $108$?`,
        options: [r`$27$`, r`$9$`, r`$3$`, r`$36$`],
        correctAnswer: 2,
        explanation: r`The $y$-intercept gives $a = 4$, so $4 \cdot 3^{x} = 108$, which means $3^{x} = 27$ and $x = 3$. $27$ is the value of $3^{x}$, not of $x$. $9$ divides $27$ by $3$ instead of finding the exponent, and $36$ is $108 \div 3$.`,
      },
      {
        question: r`Which of these equations has a graph that crosses the $y$-axis at the point $(0, 7)$?`,
        options: [r`$y = 3 \cdot 7^{x}$`, r`$y = 3^{x} + 7$`, r`$y = 3^{x + 7}$`, r`$y = 7 \cdot 3^{x}$`],
        correctAnswer: 3,
        explanation: r`Set $x = 0$: $7 \cdot 3^{0} = 7 \cdot 1 = 7$. For $y = 3 \cdot 7^{x}$ the intercept is $3$, because the intercept is the coefficient, not the base. $y = 3^{x} + 7$ gives $1 + 7 = 8$, and $y = 3^{x + 7}$ gives $3^{7}$.`,
      },
      {
        question: r`Consider $f(x) = 6 \cdot 2^{x}$ and $g(x) = 2 \cdot 6^{x}$. How much greater is the $y$-intercept of the graph of $f$ than the $y$-intercept of the graph of $g$?`,
        options: [r`$0$`, r`$4$`, r`$8$`, r`$3$`],
        correctAnswer: 1,
        explanation: r`At $x = 0$ each power equals $1$, so the intercepts are the coefficients: $6$ for $f$ and $2$ for $g$, a difference of $4$. $0$ compares the values at $x = 1$, where both equal $12$. $8$ adds the intercepts and $3$ divides them.`,
      },
      {
        question: r`The value of a laptop is modeled by $V = 1200(0.85)^{t}$ dollars, where $t$ is the number of years since it was bought. Which statement gives the $y$-intercept of the graph of the model and its meaning?`,
        options: [
          r`$(0, 0.85)$: the laptop was worth 0.85 dollars when it was bought`,
          r`$(0, 1020)$: the laptop was worth 1,020 dollars when it was bought`,
          r`$(0, 1200)$: the laptop was worth 1,200 dollars when it was bought`,
          r`$(1200, 0)$: the laptop is worth 0 dollars 1,200 years after it was bought`,
        ],
        correctAnswer: 2,
        explanation: r`At $t = 0$, $(0.85)^{0} = 1$, so $V = 1200$: the starting value is 1,200 dollars. $0.85$ is the yearly multiplier, not a value in dollars. 1,020 dollars is the value after one year, and $(1200, 0)$ swaps the coordinates into a point the graph never reaches.`,
      },
      {
        question: r`The graph of $y = 0.5 \cdot 10^{x}$ crosses the $y$-axis at which of these points?`,
        options: [r`$(0, 0.5)$`, r`$(0, 5)$`, r`$(0, 1)$`, r`$(0, 10)$`],
        correctAnswer: 0,
        explanation: r`At $x = 0$, $10^{0} = 1$, so $y = 0.5 \cdot 1 = 0.5$. $(0, 5)$ multiplies $0.5$ by $10$, which is the value at $x = 1$. $(0, 1)$ gives only the value of $10^{0}$ and drops the coefficient, and $(0, 10)$ uses the base.`,
      },
    ],
  },
  [r`For $y = a \cdot b^{x}$ with $a > 0$, how does the base tell you whether the graph rises or falls?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which statement correctly describes the graph of $y = 3(1.02)^{x}$ as $x$ increases?`,
        options: [
          r`It falls, because the base $1.02$ is so close to $1$`,
          r`It is flat, because the base $1.02$ rounds to $1$`,
          r`It falls, because $0.02$ is between $0$ and $1$`,
          r`It rises, because the base $1.02$ is greater than $1$`,
        ],
        correctAnswer: 3,
        explanation: r`The base is $1.02$, and any base greater than $1$ means growth, however small the excess over $1$: each step multiplies $y$ by $1.02$. Only a base of exactly $1$ would give a flat graph. The number to compare with $1$ is the whole base $1.02$, not the $0.02$.`,
      },
      {
        question: r`The graph of $y = 2 \cdot b^{x}$ rises as $x$ increases. The base $b$ is then replaced by $\frac{1}{b}$. What does the new graph do as $x$ increases?`,
        options: [
          r`It rises faster than before`,
          r`It falls and levels off toward $0$`,
          r`It falls and drops below $0$`,
          r`It becomes a horizontal line`,
        ],
        correctAnswer: 1,
        explanation: r`A rising graph means $b > 1$, so $\frac{1}{b}$ is between $0$ and $1$, which is decay: the graph falls and levels off toward $0$. It cannot drop below $0$ because a positive number times a positive power stays positive, and it would be horizontal only if the base were $1$.`,
      },
    ],
  },
  [r`What are the horizontal asymptote and the $y$-intercept of $y = a \cdot b^{x} + k$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A metal part is taken out of an oven, and its temperature in degrees Celsius after $t$ minutes is modeled by $T = 150(0.8)^{t} + 25$. What temperature does the part approach as time goes on?`,
        options: [r`$175$`, r`$25$`, r`$0$`, r`$150$`],
        correctAnswer: 1,
        explanation: r`As $t$ grows, $150(0.8)^{t}$ shrinks toward $0$, so $T$ approaches the asymptote $T = 25$. $175$ is the starting temperature $150 + 25$, $0$ ignores the shift of $25$, and $150$ is the coefficient, which is how far above $25$ the part starts.`,
      },
      {
        question: r`The number of fish in a pond $t$ years after it was stocked is modeled by $P = -600(0.5)^{t} + 900$. How many fish were in the pond when it was stocked?`,
        options: [r`$900$`, r`$600$`, r`$1{,}500$`, r`$300$`],
        correctAnswer: 3,
        explanation: r`At $t = 0$, $(0.5)^{0} = 1$, so $P = -600 + 900 = 300$: the $y$-intercept is $a + k$. $900$ is the asymptote, the level the population approaches. $600$ uses the coefficient without its sign or the shift, and $1{,}500$ adds $600$ instead of subtracting it.`,
      },
      {
        question: r`Which equation has a graph with the horizontal asymptote $y = 2$ and the $y$-intercept $7$?`,
        options: [r`$y = 5 \cdot 3^{x} + 2$`, r`$y = 7 \cdot 3^{x} + 2$`, r`$y = 2 \cdot 3^{x} + 5$`, r`$y = 5 \cdot 3^{x} + 7$`],
        correctAnswer: 0,
        explanation: r`The asymptote is $y = k$, so $k = 2$, and the intercept is $a + k = 7$, so $a = 5$. $y = 7 \cdot 3^{x} + 2$ has intercept $9$ because it treats $a$ as the intercept. $y = 2 \cdot 3^{x} + 5$ has asymptote $y = 5$, and $y = 5 \cdot 3^{x} + 7$ has asymptote $y = 7$ and intercept $12$.`,
      },
      {
        question: r`The graph of $y = 3 \cdot 2^{x} + k$ has a $y$-intercept of $10$. What is the horizontal asymptote of the graph?`,
        options: [r`$y = 10$`, r`$y = 13$`, r`$y = 7$`, r`$y = 3$`],
        correctAnswer: 2,
        explanation: r`The $y$-intercept is $a + k$, so $3 + k = 10$ and $k = 7$; the asymptote is $y = 7$. $y = 10$ uses the intercept itself as the asymptote, $y = 13$ adds $3$ instead of subtracting it, and $y = 3$ uses the coefficient.`,
      },
      {
        question: r`The graph of $y = a \cdot 4^{x} - 6$ passes through the point $(0, 2)$. What is the value of $y$ when $x = 1$?`,
        options: [r`$2$`, r`$26$`, r`$32$`, r`$8$`],
        correctAnswer: 1,
        explanation: r`At $x = 0$ the output is $a - 6 = 2$, so $a = 8$. Then $y = 8 \cdot 4 - 6 = 26$. $2$ takes $a = 2$ (reading the intercept as $a$) and gets $2 \cdot 4 - 6$. $32$ leaves off the $-6$, and $8$ is the value of $a$, not of $y$.`,
      },
      {
        question: r`For the graph of $y = 9\left(\frac{1}{3}\right)^{x} + 4$, how many units above the horizontal asymptote is the $y$-intercept?`,
        options: [r`$13$`, r`$4$`, r`$5$`, r`$9$`],
        correctAnswer: 3,
        explanation: r`The asymptote is $y = 4$ and the $y$-intercept is $9 + 4 = 13$, so the intercept is $13 - 4 = 9$ units above the asymptote (the value of $a$). $13$ is the intercept itself, $4$ is the height of the asymptote, and $5$ subtracts $4$ from $9$ instead of from $13$.`,
      },
    ],
  },
  [r`How do you find $y = a \cdot b^{x}$ from the points $(0, 3)$ and $(2, 12)$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The graph of $y = a \cdot b^{x}$, with $b > 0$, passes through the points $(0, 5)$ and $(3, 40)$. Which equation matches the graph?`,
        options: [r`$y = 5 \cdot 8^{x}$`, r`$y = 8 \cdot 5^{x}$`, r`$y = 5 \cdot 2^{x}$`, r`$y = 2 \cdot 5^{x}$`],
        correctAnswer: 2,
        explanation: r`The point at $x = 0$ gives $a = 5$. Then $5b^{3} = 40$, so $b^{3} = 8$ and $b = 2$. $y = 5 \cdot 8^{x}$ stops at $b^{3} = 8$ without taking the cube root, and the other two equations swap the roles of the starting value and the base.`,
      },
      {
        question: r`The depth of water in a leaking tank is modeled by $h = a \cdot b^{t}$ centimeters, where $t$ is in minutes and $b > 0$. The depth is $64$ centimeters at $t = 0$ and $16$ centimeters at $t = 2$. By what number is the depth multiplied each minute?`,
        options: [r`$0.5$`, r`$0.25$`, r`$4$`, r`$2$`],
        correctAnswer: 0,
        explanation: r`The reading at $t = 0$ gives $a = 64$. Then $64b^{2} = 16$, so $b^{2} = 0.25$ and $b = 0.5$. $0.25$ is $b^{2}$, the factor for two minutes, without the square root. $4$ and $2$ come from dividing $64$ by $16$, which inverts the ratio; the depth is falling, so the multiplier must be less than $1$.`,
      },
      {
        question: r`The graph of $y = a \cdot b^{x}$, with $b > 0$, passes through the points $(0, 2)$ and $(2, 18)$. What is the value of $y$ when $x = 4$?`,
        options: [r`$34$`, r`$36$`, r`$54$`, r`$162$`],
        correctAnswer: 3,
        explanation: r`The first point gives $a = 2$; then $2b^{2} = 18$, so $b^{2} = 9$ and $b = 3$. At $x = 4$: $2 \cdot 3^{4} = 2 \cdot 81 = 162$. $34$ continues a straight line that rises $8$ per unit, $36$ doubles $18$ because $x$ doubled, and $54$ is the value at $x = 3$.`,
      },
      {
        question: r`A colony of insects has $400$ members when a study begins and $900$ members $2$ years later. The size is modeled by $P = a \cdot b^{t}$, where $t$ is in years and $b > 0$. What is the value of $b$?`,
        options: [r`$2.25$`, r`$1.5$`, r`$250$`, r`$1.125$`],
        correctAnswer: 1,
        explanation: r`At $t = 0$, $a = 400$. Then $400b^{2} = 900$, so $b^{2} = 2.25$ and $b = 1.5$. $2.25$ is $b^{2}$, the factor for two years. $250$ is the yearly increase of a linear model, and $1.125$ halves $2.25$ instead of taking its square root.`,
      },
      {
        question: r`The graph of $y = a \cdot b^{x}$, with $b > 0$, passes through the points $(0, 9)$ and $(2, 4)$. Which equation matches the graph?`,
        options: [
          r`$y = 9\left(\frac{2}{3}\right)^{x}$`,
          r`$y = 9\left(\frac{4}{9}\right)^{x}$`,
          r`$y = 9\left(\frac{2}{9}\right)^{x}$`,
          r`$y = 4\left(\frac{2}{3}\right)^{x}$`,
        ],
        correctAnswer: 0,
        explanation: r`The point at $x = 0$ gives $a = 9$. Then $9b^{2} = 4$, so $b^{2} = \frac{4}{9}$ and $b = \frac{2}{3}$. A base of $\frac{4}{9}$ skips the square root, a base of $\frac{2}{9}$ halves $\frac{4}{9}$ instead of taking the root, and a coefficient of $4$ uses the wrong point for the starting value.`,
      },
      {
        question: r`The graph of $y = a \cdot b^{x}$, with $b > 0$, passes through the points $(0, 6)$ and $(2, 96)$. What is the value of $y$ when $x = 1$?`,
        options: [r`$51$`, r`$48$`, r`$24$`, r`$16$`],
        correctAnswer: 2,
        explanation: r`The first point gives $a = 6$; then $6b^{2} = 96$, so $b^{2} = 16$ and $b = 4$. At $x = 1$: $6 \cdot 4 = 24$. $51$ is the average of $6$ and $96$, which treats the graph as a line. $48$ is half of $96$, and $16$ is $b^{2}$, not a $y$-value.`,
      },
    ],
  },
  [r`How do you find the base $b$ of $y = a \cdot b^{x}$ when neither point is at $x = 0$, such as $(1, 6)$ and $(3, 54)$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The graph of $y = a \cdot b^{x}$, with $b > 0$, passes through the points $(1, 10)$ and $(3, 40)$. What is the value of $b$?`,
        options: [r`$4$`, r`$15$`, r`$30$`, r`$2$`],
        correctAnswer: 3,
        explanation: r`Divide the outputs: $\frac{40}{10} = b^{3 - 1}$, so $b^{2} = 4$ and $b = 2$. $4$ is $b^{2}$, the factor across two steps. $15$ and $30$ come from subtracting the outputs (with and without dividing by the two steps), which is the method for a line.`,
      },
      {
        question: r`The graph of $y = a \cdot b^{x}$, with $b > 0$, passes through the points $(2, 20)$ and $(4, 500)$. What is the value of $a$?`,
        options: [r`$4$`, r`$0.8$`, r`$20$`, r`$0.16$`],
        correctAnswer: 1,
        explanation: r`Divide the outputs: $\frac{500}{20} = b^{2}$, so $b^{2} = 25$ and $b = 5$. Then $a \cdot 5^{2} = 20$, so $a = \frac{20}{25} = 0.8$. $4$ divides $20$ by $b$ only once, $20$ treats the point at $x = 2$ as the starting value, and $0.16$ divides by $b$ three times.`,
      },
      {
        question: r`The graph of $y = a \cdot b^{x}$, with $b > 0$, passes through the points $(1, 24)$ and $(4, 3)$. Which equation matches the graph?`,
        options: [
          r`$y = 24\left(\frac{1}{2}\right)^{x}$`,
          r`$y = 48\left(\frac{1}{8}\right)^{x}$`,
          r`$y = 48\left(\frac{1}{2}\right)^{x}$`,
          r`$y = 24\left(\frac{1}{8}\right)^{x}$`,
        ],
        correctAnswer: 2,
        explanation: r`Divide the outputs: $\frac{3}{24} = b^{4 - 1}$, so $b^{3} = \frac{1}{8}$ and $b = \frac{1}{2}$. Then $a \cdot \frac{1}{2} = 24$, so $a = 48$. A base of $\frac{1}{8}$ skips the cube root, and a coefficient of $24$ treats the point at $x = 1$ as if it were at $x = 0$.`,
      },
      {
        question: r`The graph of $y = a \cdot b^{x}$, with $b > 0$, passes through the points $(2, 45)$ and $(3, 135)$. What is the $y$-intercept of the graph?`,
        options: [r`$5$`, r`$15$`, r`$22.5$`, r`$3$`],
        correctAnswer: 0,
        explanation: r`The $x$-values are one step apart, so $b = \frac{135}{45} = 3$. Then $a \cdot 3^{2} = 45$, so $a = 5$, and the $y$-intercept is $a = 5$. $15$ divides $45$ by $3$ only once (the value at $x = 1$), $22.5$ divides $45$ by the $x$-value $2$, and $3$ is the base.`,
      },
      {
        question: r`The graph of $y = a \cdot b^{x}$, with $b > 0$, passes through the points $(1, 4)$ and $(4, 108)$. What is the value of $y$ when $x = 2$?`,
        options: [r`$36$`, r`$12$`, r`$27$`, r`$16$`],
        correctAnswer: 1,
        explanation: r`Divide the outputs: $\frac{108}{4} = b^{4 - 1}$, so $b^{3} = 27$ and $b = 3$. One step on from $(1, 4)$ gives $y = 4 \cdot 3 = 12$. $36$ is the value at $x = 3$, $27$ is $b^{3}$, and $16$ squares the first output instead of multiplying it by the base.`,
      },
      {
        question: r`A bacteria count grows exponentially, following $N = a \cdot b^{t}$ with $t$ in hours. The count is $300$ at $t = 2$ and $2{,}400$ at $t = 5$. What was the count at $t = 0$?`,
        options: [r`$150$`, r`$37.5$`, r`$100$`, r`$75$`],
        correctAnswer: 3,
        explanation: r`Divide the outputs: $\frac{2400}{300} = b^{5 - 2}$, so $b^{3} = 8$ and $b = 2$. Then $a \cdot 2^{2} = 300$, so $a = 75$. $150$ divides $300$ by $2$ only once, $37.5$ divides $300$ by $8$ (three steps back instead of two), and $100$ divides $300$ by the number of hours between the readings.`,
      },
    ],
  },
  [r`In the model $P(t) = 500(1.04)^{t}$, what do $500$ and $1.04$ mean?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A club has $250$ members, and its membership rises by $8$ percent each year. In a model of the form $P(t) = a \cdot b^{t}$, with $t$ in years, what are $a$ and $b$?`,
        options: [
          r`$a = 250$ and $b = 1.08$`,
          r`$a = 250$ and $b = 0.08$`,
          r`$a = 270$ and $b = 1.08$`,
          r`$a = 250$ and $b = 8$`,
        ],
        correctAnswer: 0,
        explanation: r`$a$ is the value at $t = 0$, which is $250$, and $b$ is the growth factor $1 + 0.08 = 1.08$. A base of $0.08$ would keep only $8$ percent of the members each year, a base of $8$ would multiply the club by $8$ each year, and $270$ is the membership after one year, not at the start.`,
      },
      {
        question: r`The number of subscribers to a newsletter is modeled by $N(t) = 2000(1.10)^{t}$, where $t$ is the number of years since it began. By how many subscribers does the model grow during the second year, from $t = 1$ to $t = 2$?`,
        options: [r`$200$`, r`$420$`, r`$220$`, r`$2{,}420$`],
        correctAnswer: 2,
        explanation: r`The factor $1.10$ adds $10$ percent of the CURRENT amount each year. At $t = 1$ there are $2{,}200$ subscribers, so the second year adds $220$, giving $2{,}420$. $200$ takes $10$ percent of the original $2{,}000$ again, $420$ is the growth over both years, and $2{,}420$ is the total at $t = 2$.`,
      },
    ],
  },
  [r`Which wording signals a linear model and which signals an exponential model?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Each sentence describes how a quantity changes over time. Which one should be modeled with a linear function instead of an exponential function?`,
        options: [
          r`A colony of ants triples in size every month`,
          r`A phone loses half of its value every year`,
          r`A savings balance grows by 2 percent a month`,
          r`A pool gains 40 liters of water every minute`,
        ],
        correctAnswer: 3,
        explanation: r`Gaining 40 liters every minute is the same AMOUNT each period, which is linear. Tripling, losing half, and growing by 2 percent all change the quantity by the same FACTOR or percent each period, so those three are exponential.`,
      },
      {
        question: r`Under Plan A, a salary rises by 1,500 dollars each year. Under Plan B, a salary rises by 3 percent each year. Which statement correctly classifies the two plans?`,
        options: [
          r`A is linear and B is exponential`,
          r`A is exponential and B is linear`,
          r`A and B are both exponential`,
          r`A and B are both linear models`,
        ],
        correctAnswer: 0,
        explanation: r`Plan A adds the same amount, 1,500 dollars, every year, so it is linear. Plan B raises the salary by the same percent of its current value every year, which multiplies it by $1.03$ each time, so it is exponential. The size of the numbers does not matter; the wording "dollars each year" against "percent each year" does.`,
      },
    ],
  },
  [r`A quantity grows linearly and another grows exponentially. Which is larger in the long run?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Let $f(x) = 500x + 10{,}000$ and $g(x) = 3(1.2)^{x}$. At $x = 10$, $f(x)$ is far larger than $g(x)$. Which conclusion about larger values of $x$ is valid?`,
        options: [
          r`$f$ stays above $g$ for every $x$, since $f$ leads at $x = 10$`,
          r`$f$ stays above $g$ for every $x$, since $500$ is more than $1.2$`,
          r`$g$ passes $f$ at some larger $x$ and stays above it after that`,
          r`$g$ passes $f$ at some larger $x$, then $f$ takes the lead back`,
        ],
        correctAnswer: 2,
        explanation: r`$g$ is multiplied by $1.2$ at every step, and repeated multiplication by a factor greater than $1$ eventually passes any constant rate of increase, then pulls further ahead. A lead at $x = 10$ says nothing about the long run, and comparing $500$ with $1.2$ compares an amount added with a factor multiplied.`,
      },
      {
        question: r`Two models both start at $100$. One adds $1{,}000{,}000$ each period; the other is multiplied by $1.01$ each period. A student says the second model can never overtake the first. Is the student right?`,
        options: [
          r`Yes: a factor of $1.01$ adds too little in each period`,
          r`No: any growth factor above $1$ overtakes it eventually`,
          r`Yes: the first model has the larger rate of change`,
          r`No: the second model is ahead from the first period on`,
        ],
        correctAnswer: 1,
        explanation: r`Exponential growth with any factor greater than $1$ eventually passes every linear model, even one with a huge constant increase; it just takes many periods. The exponential model is not ahead early on: after one period it is at $101$ while the linear one is at $1{,}000{,}100$. Its increase per period keeps growing, while the linear increase stays fixed.`,
      },
    ],
  },
}
