import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-polynomials-factoring-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A polynomial's graph crosses the $x$-axis at $-2$ and $5$ and touches it without crossing at $1$. Which factored form fits?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A cubic's graph has exactly two $x$-intercepts. It passes through the $x$-axis at $x = -3$ and bounces back off the axis at $x = 2$. Which description of the cubic's linear factors is correct?`,
        options: [r`$(x + 3)$ is squared and $(x - 2)$ appears once`, r`$(x + 2)$ is squared and $(x - 3)$ appears once`, r`$(x - 2)$ is squared and $(x + 3)$ appears once`, r`$(x - 2)$ and $(x + 3)$ each appear only once`],
        correctAnswer: 2,
        explanation: r`A bounce needs an even power, so the factor for the intercept at $2$, which is $(x - 2)$, is squared, and the crossing at $-3$ gives $(x + 3)$ to the first power: $(x + 3)(x - 2)^{2}$ is a cubic. Squaring $(x + 3)$ puts the bounce at the wrong intercept, and $(x + 2)$ with $(x - 3)$ reads the signs of the intercepts as written. With each factor to the first power the graph would cross at both intercepts and the polynomial would only be quadratic.`,
      },
      {
        question: r`The graph of $y = (x - 5)(x + 1)^{2}$ bounces off the $x$-axis at $x = -1$. If the exponent on $(x + 1)$ is changed from $2$ to $3$, what happens to the graph at $x = -1$?`,
        options: [r`It now crosses the $x$-axis at $x = -1$`, r`It still bounces off the $x$-axis at $x = -1$`, r`It no longer meets the $x$-axis at $x = -1$`, r`It now crosses the $x$-axis at $x = 1$`],
        correctAnswer: 0,
        explanation: r`An odd power on a factor makes the graph pass through the axis, so with $(x + 1)^{3}$ the graph crosses at $x = -1$. It does not keep bouncing, because only even powers turn the graph back. The intercept stays at $-1$, since the factor is still $(x + 1)$; it neither disappears nor moves to $x = 1$, which is the sign-read error.`,
      },
    ],
  },
  [r`For a positive constant $n$, $x - n$ is a factor of a cubic in which $n$ appears in several coefficients. What is the first move, and which value is never the answer?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Once $n$ is known, with $n > 0$ and $x - n$ dividing $x^{3} - 2nx^{2} + n^{2}x + 2n - 8$ exactly, what number does the polynomial give at $x = 1$?`,
        options: [r`$4$`, r`$9$`, r`$0$`, r`$1$`],
        correctAnswer: 1,
        explanation: r`At $x = n$ the polynomial is $n^{3} - 2n^{3} + n^{3} + 2n - 8 = 2n - 8$, so $n = 4$ and the polynomial is $x^{3} - 8x^{2} + 16x$. At $x = 1$ it gives $1 - 8 + 16 = 9$. The value $4$ is $n$, $0$ is the value at $x = n$, and $1$ keeps the $-8$ but drops the $2n$ from the constant term.`,
      },
      {
        question: r`For a positive number $n$, the cubic $x^{3} + 2nx^{2} - 3n^{2}x + n - 2$ has $x - n$ as a factor. Add the two zeros of the cubic that are not $0$. What is the total?`,
        options: [r`$2$`, r`$4$`, r`$-12$`, r`$-4$`],
        correctAnswer: 3,
        explanation: r`Substituting $x = n$ gives $n^{3} + 2n^{3} - 3n^{3} + n - 2 = n - 2$, so $n = 2$ and the cubic is $x^{3} + 4x^{2} - 12x = x(x + 6)(x - 2)$. The nonzero zeros are $-6$ and $2$, which add to $-4$. The value $2$ is $n$, $4$ is the sign slip, and $-12$ is the product of those zeros, not their sum.`,
      },
      {
        question: r`The binomial $x + n$, with $n > 0$, divides $x^{3} + 4nx^{2} + 3n^{2}x + 3n - 6$ evenly. Using that $n$, what do all three zeros of the cubic add up to?`,
        options: [r`$2$`, r`$-2$`, r`$-8$`, r`$8$`],
        correctAnswer: 2,
        explanation: r`The zero of $x + n$ is $-n$, and substituting gives $-n^{3} + 4n^{3} - 3n^{3} + 3n - 6 = 3n - 6$, so $n = 2$. The cubic is $x^{3} + 8x^{2} + 12x = x(x + 2)(x + 6)$, whose zeros add to $-8$. The value $2$ is $n$, $-2$ is only the zero $-n$, and $8$ is the sign error.`,
      },
      {
        question: r`Suppose $2x^{3} - nx^{2} - n^{2}x + 4n - 12$ is divisible by $x - n$ for a positive constant $n$. What is the negative zero of the resulting cubic?`,
        options: [r`$3$`, r`$-3$`, r`$\frac{3}{2}$`, r`$-\frac{3}{2}$`],
        correctAnswer: 3,
        explanation: r`At $x = n$: $2n^{3} - n^{3} - n^{3} + 4n - 12 = 4n - 12$, so $n = 3$ and the cubic is $2x^{3} - 3x^{2} - 9x = x(2x + 3)(x - 3)$. The negative zero comes from $2x + 3 = 0$, so it is $-\frac{3}{2}$. The value $3$ is $n$, $-3$ forgets to divide by the coefficient $2$, and $\frac{3}{2}$ flips the sign.`,
      },
      {
        question: r`For some positive $n$, the factor theorem says $x - n$ goes into $x^{3} - nx^{2} + 4x - 2n - 4$ with nothing left over. What remainder does that cubic leave on division by $x - 1$?`,
        options: [r`$-5$`, r`$2$`, r`$0$`, r`$7$`],
        correctAnswer: 0,
        explanation: r`Substituting $x = n$ gives $n^{3} - n^{3} + 4n - 2n - 4 = 2n - 4$, so $n = 2$ and the cubic is $x^{3} - 2x^{2} + 4x - 8$. The remainder on division by $x - 1$ is its value at $1$: $1 - 2 + 4 - 8 = -5$. The value $2$ is $n$, $0$ assumes $x - 1$ is also a factor, and $7$ uses $n = -2$.`,
      },
      {
        question: r`A positive constant $n$ makes $x - n$ a factor of $3x^{3} - 3nx^{2} + 5x - 20$. After you find $n$, what is the sum of all four coefficients of the cubic?`,
        options: [r`$4$`, r`$0$`, r`$-24$`, r`$24$`],
        correctAnswer: 2,
        explanation: r`At $x = n$ the cubic terms cancel: $3n^{3} - 3n^{3} + 5n - 20 = 0$, so $n = 4$ and the cubic is $3x^{3} - 12x^{2} + 5x - 20$. Its coefficients add to $3 - 12 + 5 - 20 = -24$. The value $4$ is $n$, $0$ is the value at $x = n$, and $24$ is the sign error.`,
      },
    ],
  },
  [r`"When $4x^{3} - 5x^{2} + kx - 6$ is divided by $x - 1$, the remainder is $3$. Find $k$."`]: {
    kind: 'calc',
    more: [
      {
        question: r`A cubic $x^{3} + kx^{2} - 2x + 5$ leaves a remainder of $13$ after division by $x - 2$. Solve for the constant $k$.`,
        options: [r`$1$`, r`$-\frac{9}{4}$`, r`$3$`, r`$13$`],
        correctAnswer: 0,
        explanation: r`The remainder is the value at $x = 2$: $8 + 4k - 4 + 5 = 4k + 9 = 13$, so $k = 1$. Setting $4k + 9$ equal to $0$ by habit gives $-\frac{9}{4}$. Evaluating at $x = -2$ gives $4k + 1 = 13$ and the value $3$, and $13$ is the remainder repeated.`,
      },
      {
        question: r`Dividing $3x^{3} - 2x^{2} + kx + 4$ by $x + 2$ leaves $-6$ over. What constant $k$ makes this happen?`,
        options: [r`$-14$`, r`$-13$`, r`$-6$`, r`$-11$`],
        correctAnswer: 3,
        explanation: r`Evaluate at $x = -2$: $-24 - 8 - 2k + 4 = -28 - 2k$, and $-28 - 2k = -6$ gives $k = -11$. Setting the value equal to $0$ gives $-14$. Evaluating at $x = 2$ gives $20 + 2k = -6$, which is $-13$, and $-6$ is the remainder copied as the answer.`,
      },
      {
        question: r`Only the constant term of $2x^{3} + x^{2} - 5x + k$ is unknown. On division by $x - 1$ the polynomial leaves $4$. What is $k$?`,
        options: [r`$2$`, r`$0$`, r`$6$`, r`$4$`],
        correctAnswer: 2,
        explanation: r`The remainder is the value at $1$: $2 + 1 - 5 + k = k - 2$, and $k - 2 = 4$ gives $k = 6$. Treating $x - 1$ as a factor gives $k - 2 = 0$ and $2$. Evaluating at $x = -1$ gives $k + 4 = 4$ and $0$, and $4$ is the remainder itself.`,
      },
      {
        question: r`The leading coefficient of $kx^{3} - 4x^{2} + x + 3$ is unknown. Its remainder after division by $x - 2$ is $9$. What is the value of $k$?`,
        options: [r`$\frac{11}{8}$`, r`$\frac{5}{2}$`, r`$-3$`, r`$9$`],
        correctAnswer: 1,
        explanation: r`At $x = 2$ the polynomial is $8k - 16 + 2 + 3 = 8k - 11$, and $8k - 11 = 9$ gives $8k = 20$, so $k = \frac{5}{2}$. Setting $8k - 11 = 0$ gives $\frac{11}{8}$. Evaluating at $x = -2$ gives $-8k - 15 = 9$, which is $-3$, and $9$ is the stated remainder.`,
      },
      {
        question: r`The quartic $x^{4} - 3x^{2} + kx - 2$ leaves $-7$ when it is divided by $x + 1$. Find the constant $k$.`,
        options: [r`$3$`, r`$-4$`, r`$-3$`, r`$-7$`],
        correctAnswer: 0,
        explanation: r`At $x = -1$: $1 - 3 - k - 2 = -4 - k$, and $-4 - k = -7$ gives $k = 3$. Setting $-4 - k = 0$ out of habit gives $-4$. Evaluating at $x = 1$ gives $k - 4 = -7$, which is $-3$, and $-7$ is the remainder echoed back.`,
      },
      {
        question: r`For $P(x) = x^{3} + kx - 10$, the remainder theorem gives $20$ as the remainder on division by $x - 5$. Determine $k$.`,
        options: [r`$-23$`, r`$-19$`, r`$-31$`, r`$20$`],
        correctAnswer: 1,
        explanation: r`At $x = 5$: $125 + 5k - 10 = 115 + 5k$, and $115 + 5k = 20$ gives $5k = -95$, so $k = -19$. Setting the value equal to $0$ gives $5k = -115$ and $-23$. Evaluating at $x = -5$ gives $-135 - 5k = 20$, which is $-31$, and $20$ is the remainder itself.`,
      },
    ],
  },
  [r`A table shows $p(-1) = 0$, $p(2) = 5$, and $p(4) = 0$ for a polynomial $p$. What must be true?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A polynomial $q$ has the factors $x - 5$ and $2x + 1$, and $q(3) = 8$. Which entry must appear in a table of values of $q$?`,
        options: [r`$q(-0.5) = 0$`, r`$q(0.5) = 0$`, r`$q(-5) = 0$`, r`$q(3) = 0$`],
        correctAnswer: 0,
        explanation: r`The factor $2x + 1$ is zero at $x = -0.5$, so $q(-0.5) = 0$; the factor $x - 5$ gives $q(5) = 0$, not $q(-5) = 0$. The entry $q(0.5) = 0$ flips the sign of the zero of $2x + 1$. The entry $q(3) = 0$ contradicts the given $q(3) = 8$, which only says that $8$ is the remainder on division by $x - 3$.`,
      },
      {
        question: r`For a polynomial $h$, a table lists $h(-2) = 0$, $h(3) = 7$ and $h(5) = 0$. Which statement must be true?`,
        options: [r`$x - 3$ is a factor of $h(x)$ with quotient $7$`, r`$x - 2$ and $x - 5$ are both factors of $h(x)$`, r`Dividing $h(x)$ by $x - 3$ leaves remainder $7$`, r`$x + 5$ and $x + 2$ are both factors of $h(x)$`],
        correctAnswer: 2,
        explanation: r`A nonzero value in the table is a remainder: $h(3) = 7$ means division by $x - 3$ leaves $7$. Since $h(3)$ is not $0$, $x - 3$ is not a factor. The zeros $-2$ and $5$ give the factors $x + 2$ and $x - 5$, so the pair $x - 2$, $x - 5$ misreads one sign and the pair $x + 5$, $x + 2$ misreads the other.`,
      },
    ],
  },
  [r`A student lists the zeros of $f(x) = x(2x + 5)(x - 4)$ as $0$, $\frac{5}{2}$, and $-4$`]: {
    kind: 'calc',
    more: [
      {
        question: r`The function $g(x) = (2x - 7)(x + 3)$ is graphed in the $xy$-plane. Add the $x$-coordinates of its two $x$-intercepts. What is the result?`,
        options: [r`$-\frac{1}{2}$`, r`$4$`, r`$-\frac{13}{2}$`, r`$\frac{1}{2}$`],
        correctAnswer: 3,
        explanation: r`Setting each factor equal to zero gives $x = \frac{7}{2}$ and $x = -3$, which add to $\frac{1}{2}$. Flipping both signs gives $-\frac{7}{2} + 3 = -\frac{1}{2}$. Using $7$ without dividing by $2$ gives $4$, and flipping only the first zero gives $-\frac{13}{2}$.`,
      },
      {
        question: r`For $h(x) = x(5x + 2)(x - 3)$, how far apart are the greatest and the least zeros of $h$?`,
        options: [r`$3$`, r`$\frac{17}{5}$`, r`$5$`, r`$\frac{13}{5}$`],
        correctAnswer: 1,
        explanation: r`The zeros are $0$, $-\frac{2}{5}$ and $3$, so the greatest minus the least is $3 - \left(-\frac{2}{5}\right) = \frac{17}{5}$. Reading the zero of $5x + 2$ as $+\frac{2}{5}$ makes $0$ the least zero and gives $3$. Ignoring the coefficient $5$ gives a zero of $-2$ and a gap of $5$, and $\frac{13}{5}$ subtracts $\frac{2}{5}$ from $3$ instead of adding it.`,
      },
      {
        question: r`A student must state the negative solution of $(4x + 3)(x - 2) = 0$. What should it be?`,
        options: [r`$-3$`, r`$-\frac{4}{3}$`, r`$\frac{3}{4}$`, r`$-\frac{3}{4}$`],
        correctAnswer: 3,
        explanation: r`The factor $4x + 3$ is zero when $x = -\frac{3}{4}$, and the other solution, $2$, is positive. The value $-3$ forgets to divide by $4$, $-\frac{4}{3}$ divides the wrong way, and $\frac{3}{4}$ keeps the sign of the constant as written.`,
      },
      {
        question: r`Multiply together all the zeros of $k(x) = (2x + 1)(3x - 2)(x + 4)$. What product results?`,
        options: [r`$-\frac{4}{3}$`, r`$\frac{4}{3}$`, r`$8$`, r`$-8$`],
        correctAnswer: 1,
        explanation: r`The zeros are $-\frac{1}{2}$, $\frac{2}{3}$ and $-4$, and $\left(-\frac{1}{2}\right)\left(\frac{2}{3}\right)(-4) = \frac{4}{3}$. Reading every sign as written gives $\frac{1}{2}$, $-\frac{2}{3}$ and $4$, with product $-\frac{4}{3}$. Ignoring the coefficients gives $(-1)(2)(-4) = 8$, and $-8$ both ignores the coefficients and reads the signs as written.`,
      },
      {
        question: r`What do the three $x$-intercepts of $y = (4x - 1)(x + 3)(2x - 3)$ add up to?`,
        options: [r`$\frac{5}{4}$`, r`$1$`, r`$-\frac{5}{4}$`, r`$\frac{19}{4}$`],
        correctAnswer: 2,
        explanation: r`The intercepts are $\frac{1}{4}$, $-3$ and $\frac{3}{2}$, and $\frac{1}{4} - \frac{12}{4} + \frac{6}{4} = -\frac{5}{4}$. Flipping every sign gives $\frac{5}{4}$. Dropping the coefficients gives $1 - 3 + 3 = 1$, and reading only $-3$ as $+3$ gives $\frac{19}{4}$.`,
      },
      {
        question: r`How many positive zeros does $m(x) = (3x + 6)(2x - 1)(x + 4)$ have?`,
        options: [r`$1$`, r`$2$`, r`$3$`, r`$0$`],
        correctAnswer: 0,
        explanation: r`The zeros are $-2$, $\frac{1}{2}$ and $-4$, so only $\frac{1}{2}$ is positive. Reading each sign as written gives $2$, $-\frac{1}{2}$ and $4$, two positive values. Counting every factor gives $3$, and $0$ misses that $2x - 1$ has a positive zero.`,
      },
    ],
  },
  [r`A model's nonzero zeros are $x = 3$ and $x = 7$, where $x$ is in hundreds of chairs. The question asks for the positive difference between those levels in chairs. What is the answer, and which values are planted?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A bike maker's cost model is $C(x) = x(x - 5)(x - 8)$, with $x$ measured in hundreds of bikes. Besides $x = 0$, the model is zero at two output levels. How many bikes apart are those levels?`,
        options: [r`$300$`, r`$3$`, r`$800$`, r`$1{,}300$`],
        correctAnswer: 0,
        explanation: r`The nonzero zeros are $5$ and $8$ hundred bikes, which are $3$ hundred, or $300$ bikes, apart. The value $3$ is left in hundreds, $800$ is one level rather than a gap, and $1{,}300$ is the sum of the levels in bikes.`,
      },
      {
        question: r`A bottling plant models net output as $N(x) = 3x(x - 2)(x - 11)$, where $x$ is in thousands of bottles. Find the average of the two positive levels where $N(x) = 0$, in bottles.`,
        options: [r`$6.5$`, r`$13{,}000$`, r`$6{,}500$`, r`$9{,}000$`],
        correctAnswer: 2,
        explanation: r`The positive zeros are $2$ and $11$ thousand bottles, and their average is $6.5$ thousand, or $6{,}500$ bottles. The value $6.5$ is left in thousands, $13{,}000$ is the sum rather than the average, and $9{,}000$ is the difference of the levels.`,
      },
      {
        question: r`A printer's model is $f(x) = x^{3} - 9x^{2} + 14x$, where $x$ counts hundreds of posters. Apart from $x = 0$, the model equals zero at two levels. What is the gap between them, in posters?`,
        options: [r`$5$`, r`$500$`, r`$700$`, r`$900$`],
        correctAnswer: 1,
        explanation: r`Factoring gives $x(x - 2)(x - 7)$, so the levels are $2$ and $7$ hundred posters, a gap of $500$ posters. The value $5$ is the gap in hundreds, $700$ is the larger level, and $900$ is the sum of the levels in posters.`,
      },
      {
        question: r`A school club's model is $g(x) = x(x - 4)(x - 9)$, where $x$ is in tens of students. Excluding $x = 0$, the model is zero at two enrollments. By how many students do they differ?`,
        options: [r`$50$`, r`$5$`, r`$90$`, r`$130$`],
        correctAnswer: 0,
        explanation: r`The zeros $4$ and $9$ are in tens, so they are $40$ and $90$ students, which differ by $50$. The value $5$ is left in tens, $90$ is one enrollment, and $130$ is the sum of the two enrollments.`,
      },
      {
        question: r`A shop's weekly profit is $P(x) = -(x - 2)(x - 8)$ thousand dollars, where $x$ is the price of an item in dollars. What is the greatest weekly profit, in dollars?`,
        options: [r`$9$`, r`$5{,}000$`, r`$9{,}000$`, r`$900$`],
        correctAnswer: 2,
        explanation: r`The vertex is midway between the zeros, at $x = 5$, where $P = -(3)(-3) = 9$ thousand dollars, which is $9{,}000$ dollars. The value $9$ is left in thousands, $5{,}000$ converts the price that gives the maximum rather than the profit, and $900$ converts as if the unit were hundreds.`,
      },
      {
        question: r`A road crew models leftover gravel by $D(x) = x(x - 1)(x - 6)$, where $x$ is in hundreds of meters of road. Add the two nonzero zeros of the model, in meters.`,
        options: [r`$7$`, r`$500$`, r`$600$`, r`$700$`],
        correctAnswer: 3,
        explanation: r`The nonzero zeros are $1$ and $6$ hundred meters, which add to $7$ hundred, or $700$ meters. The value $7$ is left in hundreds, $500$ is the difference of the zeros, and $600$ is the larger zero alone.`,
      },
    ],
  },
  [r`Which zeros of $81x^{4} - 1$ are real, and why are there only two?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Subtract the smaller real solution of $16x^{4} - 1 = 0$ from the larger one. What is the result?`,
        options: [r`$1$`, r`$\frac{1}{2}$`, r`$\frac{1}{4}$`, r`$0$`],
        correctAnswer: 0,
        explanation: r`Factor twice: $(4x^{2} - 1)(4x^{2} + 1) = (2x - 1)(2x + 1)(4x^{2} + 1)$. The factor $4x^{2} + 1$ is never zero, so the real solutions are $\pm\frac{1}{2}$, which differ by $1$. The value $\frac{1}{2}$ is one solution, $\frac{1}{4}$ is the value of $x^{2}$, and $0$ is the sum of the solutions.`,
      },
      {
        question: r`In the $xy$-plane, at how many points does the graph of $y = x^{4} - 81$ meet the $x$-axis?`,
        options: [r`$4$`, r`$3$`, r`$2$`, r`$1$`],
        correctAnswer: 2,
        explanation: r`Factoring gives $(x^{2} - 9)(x^{2} + 9) = (x - 3)(x + 3)(x^{2} + 9)$, and $x^{2} + 9$ is never zero, so the graph meets the axis only at $x = 3$ and $x = -3$. The count $4$ treats $x^{2} + 9$ as if it had two real zeros, $3$ counts each of the three factors once, and $1$ forgets the negative square root.`,
      },
      {
        question: r`Add the squares of the real roots of $x^{4} - 256 = 0$. What total do you get?`,
        options: [r`$16$`, r`$32$`, r`$0$`, r`$8$`],
        correctAnswer: 1,
        explanation: r`Since $x^{4} - 256 = (x^{2} - 16)(x^{2} + 16)$ and $x^{2} + 16$ is never zero, the real roots are $4$ and $-4$. Each square is $16$, so the total is $32$. The value $16$ counts only one root, $0$ adds the roots themselves, and $8$ adds their sizes without squaring.`,
      },
      {
        question: r`Which number is the largest real zero of $p(x) = 81x^{4} - 16$?`,
        options: [r`$\frac{4}{9}$`, r`$\frac{2}{3}$`, r`$\frac{3}{2}$`, r`$\frac{16}{81}$`],
        correctAnswer: 1,
        explanation: r`Factor: $(9x^{2} - 4)(9x^{2} + 4) = (3x - 2)(3x + 2)(9x^{2} + 4)$. Only $3x - 2$ and $3x + 2$ give real zeros, so the largest is $\frac{2}{3}$. The value $\frac{4}{9}$ is $x^{2}$ with the last square root not taken, $\frac{3}{2}$ inverts the fraction, and $\frac{16}{81}$ never takes a square root at all.`,
      },
      {
        question: r`The equation $16x^{4} - 625 = 0$ has exactly two real solutions. How far apart are they on the number line?`,
        options: [r`$\frac{5}{2}$`, r`$\frac{25}{4}$`, r`$5$`, r`$0$`],
        correctAnswer: 2,
        explanation: r`Factor: $(4x^{2} - 25)(4x^{2} + 25)$, and only $4x^{2} - 25 = 0$ has real solutions, $\pm\frac{5}{2}$. They are $\frac{5}{2} - \left(-\frac{5}{2}\right) = 5$ apart. The value $\frac{5}{2}$ is one solution, $\frac{25}{4}$ is the value of $x^{2}$, and $0$ is the sum of the solutions.`,
      },
      {
        question: r`The graph of $y = 256 - x^{4}$ crosses the $x$-axis at two points. What is the distance between them?`,
        options: [r`$4$`, r`$8$`, r`$16$`, r`$0$`],
        correctAnswer: 1,
        explanation: r`Write $256 - x^{4} = (16 - x^{2})(16 + x^{2})$. The factor $16 + x^{2}$ is never zero, so the intercepts are $x = 4$ and $x = -4$, which are $8$ apart. The value $4$ is one intercept, $16$ stops at the value of $x^{2}$, and $0$ is the sum of the intercepts.`,
      },
    ],
  },
  [r`For $x \ne 5$, $\frac{x^{3} - 125}{x - 5}$ equals a quadratic. Which pattern gives that quadratic without dividing, and what is it?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The fraction $\frac{x^{3} - 64}{x - 4}$, for $x \ne 4$, reduces to a quadratic $g(x)$ by a factoring pattern. What is $g(2)$?`,
        options: [r`$12$`, r`$28$`, r`$20$`, r`$4$`],
        correctAnswer: 1,
        explanation: r`A difference of cubes gives $x^{3} - 64 = (x - 4)(x^{2} + 4x + 16)$, so $g(x) = x^{2} + 4x + 16$ and $g(2) = 4 + 8 + 16 = 28$. The value $12$ uses the sum-of-cubes sign, $x^{2} - 4x + 16$. The value $20$ drops the middle term, and $4$ uses $(x - 4)^{2}$.`,
      },
      {
        question: r`Factoring $8x^{3} + 1$ as a sum of cubes gives $(2x + 1)$ times a quadratic. What is the coefficient of $x$ in that quadratic?`,
        options: [r`$2$`, r`$-1$`, r`$4$`, r`$-2$`],
        correctAnswer: 3,
        explanation: r`With $a = 2x$ and $b = 1$, $a^{3} + b^{3} = (a + b)(a^{2} - ab + b^{2})$ gives $4x^{2} - 2x + 1$, so the coefficient is $-2$. The value $2$ uses the difference-of-cubes sign. The value $-1$ forgets that $a = 2x$, and $4$ is the coefficient of $x^{2}$.`,
      },
      {
        question: r`Canceling the common factor in $\frac{x^{3} - 1}{x - 1}$, with $x \ne 1$, leaves a quadratic $g$. What is the smallest output of $g$?`,
        options: [r`$-\frac{1}{2}$`, r`$1$`, r`$3$`, r`$\frac{3}{4}$`],
        correctAnswer: 3,
        explanation: r`The pattern gives $g(x) = x^{2} + x + 1 = \left(x + \frac{1}{2}\right)^{2} + \frac{3}{4}$, so the least value is $\frac{3}{4}$. The value $-\frac{1}{2}$ is where that least value occurs, $1$ is $g(0)$, and $3$ is $g(1)$, the value at the excluded input.`,
      },
      {
        question: r`After canceling a common factor, $\frac{x^{3} + 125}{x + 5}$ becomes a quadratic $g(x)$ for $x \ne -5$. Evaluate $g(5)$.`,
        options: [r`$75$`, r`$50$`, r`$25$`, r`$100$`],
        correctAnswer: 2,
        explanation: r`A sum of cubes gives $x^{3} + 125 = (x + 5)(x^{2} - 5x + 25)$, so $g(5) = 25 - 25 + 25 = 25$. The value $75$ uses $+5x$, the difference-of-cubes sign. The value $50$ drops the middle term, and $100$ uses $(x + 5)^{2}$.`,
      },
      {
        question: r`The binomial $3x - 2$ divides $27x^{3} - 8$, leaving a quadratic $Q(x)$. What is $Q(1)$?`,
        options: [r`$7$`, r`$13$`, r`$25$`, r`$19$`],
        correctAnswer: 3,
        explanation: r`With $a = 3x$ and $b = 2$, $a^{3} - b^{3} = (a - b)(a^{2} + ab + b^{2})$ gives $Q(x) = 9x^{2} + 6x + 4$, so $Q(1) = 19$. The value $7$ uses $-6x$, the sum-of-cubes sign. The value $13$ drops the middle term, and $25$ uses $(3x + 2)^{2}$.`,
      },
      {
        question: r`A quadratic $h$ satisfies $h(x) = \frac{x^{3} + 216}{x + 6}$ whenever $x \ne -6$. What is the minimum value of $h$?`,
        options: [r`$3$`, r`$36$`, r`$108$`, r`$27$`],
        correctAnswer: 3,
        explanation: r`A sum of cubes gives $h(x) = x^{2} - 6x + 36 = (x - 3)^{2} + 27$, so the minimum value is $27$. The value $3$ is where the minimum occurs, $36$ is $h(0)$, and $108$ is the quadratic at the excluded input $-6$.`,
      },
    ],
  },
  [r`After dividing a known zero out of a cubic, you are left with a quadratic and are asked for the sum of the reciprocals of its two zeros. What is the fast route?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Given that $x = -1$ is a root of $x^{3} - x^{2} - 10x - 8$, let $r$ and $s$ be its other two roots. Compute $\frac{1}{r} + \frac{1}{s}$.`,
        options: [r`$-\frac{1}{4}$`, r`$\frac{1}{4}$`, r`$2$`, r`$-4$`],
        correctAnswer: 0,
        explanation: r`Dividing by $x + 1$ leaves $x^{2} - 2x - 8$, so $r + s = 2$ and $rs = -8$, and $\frac{r + s}{rs} = \frac{2}{-8} = -\frac{1}{4}$. The value $\frac{1}{4}$ drops the sign of the product, $2$ is the sum of the roots themselves, and $-4$ is the product over the sum.`,
      },
      {
        question: r`The cubic $x^{3} - 6x^{2} + 11x - 6$ is zero at $x = 1$. Call its remaining zeros $r$ and $s$. What does $\frac{1}{r} + \frac{1}{s}$ equal?`,
        options: [r`$-\frac{5}{6}$`, r`$5$`, r`$\frac{5}{6}$`, r`$\frac{6}{5}$`],
        correctAnswer: 2,
        explanation: r`Removing the factor $x - 1$ leaves $x^{2} - 5x + 6$, with sum $5$ and product $6$, so the reciprocals add to $\frac{5}{6}$. The value $-\frac{5}{6}$ is a sign slip on the sum, $5$ stops at the sum of the zeros, and $\frac{6}{5}$ divides the product by the sum.`,
      },
      {
        question: r`For $2x^{3} - 3x^{2} - 11x + 6$, the number $3$ is a root. If $r$ and $s$ are the two other roots, find $\frac{1}{r} + \frac{1}{s}$.`,
        options: [r`$-\frac{3}{2}$`, r`$\frac{2}{3}$`, r`$\frac{3}{2}$`, r`$-1$`],
        correctAnswer: 2,
        explanation: r`Dividing by $x - 3$ leaves $2x^{2} + 3x - 2$, so $r + s = -\frac{3}{2}$ and $rs = -1$, and $\frac{-3/2}{-1} = \frac{3}{2}$. The value $-\frac{3}{2}$ is the sum of the roots themselves, $\frac{2}{3}$ inverts the fraction, and $-1$ is the product alone.`,
      },
      {
        question: r`One root of $x^{3} + 4x^{2} + x - 6$ is $x = -2$. With $r$ and $s$ as the other roots, what is the value of $\frac{1}{r} + \frac{1}{s}$?`,
        options: [r`$-\frac{2}{3}$`, r`$-2$`, r`$\frac{3}{2}$`, r`$\frac{2}{3}$`],
        correctAnswer: 3,
        explanation: r`Dividing by $x + 2$ leaves $x^{2} + 2x - 3$, so $r + s = -2$ and $rs = -3$, giving $\frac{-2}{-3} = \frac{2}{3}$. The value $-\frac{2}{3}$ loses one of the two negative signs, $-2$ is the sum of the roots, and $\frac{3}{2}$ is the fraction upside down.`,
      },
      {
        question: r`The polynomial $x^{3} + 3x^{2} - 6x - 8$ has $x = 2$ as a solution of $p(x) = 0$. For the two remaining solutions $r$ and $s$, compute $\frac{1}{r} + \frac{1}{s}$.`,
        options: [r`$-\frac{5}{4}$`, r`$\frac{5}{4}$`, r`$-5$`, r`$-\frac{4}{5}$`],
        correctAnswer: 0,
        explanation: r`Dividing by $x - 2$ leaves $x^{2} + 5x + 4$, with sum $-5$ and product $4$, so the reciprocals add to $-\frac{5}{4}$. The value $\frac{5}{4}$ drops the sign of the sum, $-5$ is the sum of the solutions themselves, and $-\frac{4}{5}$ divides the product by the sum.`,
      },
      {
        question: r`Synthetic division by $x - 2$ shows that $2$ is a zero of $2x^{3} + x^{2} - 13x + 6$. If $r$ and $s$ are the zeros of the quotient, what is $\frac{1}{r} + \frac{1}{s}$?`,
        options: [r`$-\frac{5}{3}$`, r`$\frac{5}{3}$`, r`$-\frac{5}{2}$`, r`$\frac{3}{5}$`],
        correctAnswer: 1,
        explanation: r`The quotient is $2x^{2} + 5x - 3$, so $r + s = -\frac{5}{2}$ and $rs = -\frac{3}{2}$, and $\frac{-5/2}{-3/2} = \frac{5}{3}$. As a check, the zeros are $\frac{1}{2}$ and $-3$, and $2 - \frac{1}{3} = \frac{5}{3}$. The value $-\frac{5}{3}$ loses a sign, $-\frac{5}{2}$ is the sum of the zeros, and $\frac{3}{5}$ is upside down.`,
      },
    ],
  },
  [r`An item asks for an expression equivalent to $\frac{x^{2} + 5x + 9}{x + 2}$. How do you get it, and what are the traps?`]: {
    kind: 'calc',
    more: [
      {
        question: r`For $x \ne -1$, which form is equivalent to $\frac{x^{2} + 3x - 1}{x + 1}$?`,
        options: [r`$x + 2 - \frac{3}{x + 1}$`, r`$x + 2 + \frac{3}{x + 1}$`, r`$x + 2 - \frac{1}{x + 1}$`, r`$x + 3 - \frac{3}{x + 1}$`],
        correctAnswer: 0,
        explanation: r`Since $(x + 1)(x + 2) = x^{2} + 3x + 2$, the numerator is $(x + 1)(x + 2) - 3$, which gives $x + 2 - \frac{3}{x + 1}$. A check: the numerator at $x = -1$ is $1 - 3 - 1 = -3$. The other forms flip the sign of the remainder, use the constant $-1$ as the remainder, or keep $3$ from the middle coefficient as the constant of the quotient.`,
      },
      {
        question: r`Rewrite $\frac{2x^{2} - x + 4}{x - 1}$, for $x \ne 1$, as a linear expression plus a fraction. Which result is correct?`,
        options: [r`$2x + 1 + \frac{4}{x - 1}$`, r`$2x - 1 + \frac{5}{x - 1}$`, r`$2x + 1 + \frac{5}{x}$`, r`$2x + 1 + \frac{5}{x - 1}$`],
        correctAnswer: 3,
        explanation: r`Since $(x - 1)(2x + 1) = 2x^{2} - x - 1$, the numerator is $(x - 1)(2x + 1) + 5$, so the result is $2x + 1 + \frac{5}{x - 1}$; the remainder theorem agrees, since the numerator at $x = 1$ is $5$. Using $4$ treats the constant term as the remainder, $2x - 1$ is a sign slip in the quotient, and putting $5$ over $x$ uses the wrong denominator.`,
      },
      {
        question: r`For $x \ne 4$, $\frac{x^{2} - 6x + 2}{x - 4} = x + a + \frac{b}{x - 4}$, where $a$ and $b$ are constants. What is $b$?`,
        options: [r`$2$`, r`$-6$`, r`$-2$`, r`$6$`],
        correctAnswer: 1,
        explanation: r`The remainder $b$ is the numerator at $x = 4$: $16 - 24 + 2 = -6$. Indeed $(x - 4)(x - 2) = x^{2} - 6x + 8$, and $2 - 8 = -6$. The value $2$ is the numerator's constant term, $-2$ is $a$, and $6$ is the sign slip.`,
      },
      {
        question: r`The identity $\frac{3x^{2} + 5x + 1}{x + 2} = 3x + a + \frac{b}{x + 2}$ holds for all $x \ne -2$. What is $a + b$?`,
        options: [r`$3$`, r`$2$`, r`$-1$`, r`$4$`],
        correctAnswer: 1,
        explanation: r`Since $(x + 2)(3x - 1) = 3x^{2} + 5x - 2$, the numerator is $(x + 2)(3x - 1) + 3$, so $a = -1$ and $b = 3$, and $a + b = 2$. The remainder agrees with the numerator at $x = -2$: $12 - 10 + 1 = 3$. The value $3$ is $b$ alone, $-1$ is $a$ alone, and $4$ is $b - a$.`,
      },
      {
        question: r`Which expression equals $\frac{x^{2} + 4x}{x - 2}$ for every $x \ne 2$?`,
        options: [r`$x + 6 - \frac{12}{x - 2}$`, r`$x + 2 + \frac{12}{x - 2}$`, r`$x + 6 + \frac{12}{x}$`, r`$x + 6 + \frac{12}{x - 2}$`],
        correctAnswer: 3,
        explanation: r`Since $(x - 2)(x + 6) = x^{2} + 4x - 12$, the numerator is $(x - 2)(x + 6) + 12$, which gives $x + 6 + \frac{12}{x - 2}$; the numerator at $x = 2$ is $12$, as the remainder theorem says. The other forms flip the sign of the remainder, build the quotient as $x + 2$ by changing the sign of the divisor's constant, or put the remainder over $x$.`,
      },
      {
        question: r`For $x \ne 3$, $\frac{x^{2} - x + 1}{x - 3}$ is written as $x + a + \frac{b}{x - 3}$. Find $a - b$.`,
        options: [r`$-5$`, r`$9$`, r`$5$`, r`$-6$`],
        correctAnswer: 0,
        explanation: r`Since $(x - 3)(x + 2) = x^{2} - x - 6$, the numerator is $(x - 3)(x + 2) + 7$, so $a = 2$ and $b = 7$, and $a - b = -5$. The value $9$ is $a + b$ and $5$ is $b - a$. The value $-6$ uses the numerator's constant $1$ in place of the remainder $7$, which is the numerator at $x = 3$.`,
      },
    ],
  },
}
