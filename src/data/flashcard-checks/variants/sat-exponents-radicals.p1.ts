import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-exponents-radicals`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What are the five key exponent rules?`]: {
    kind: 'calc',
    more: [
      {
        question: r`For $a \neq 0$, the expression $\frac{(a^{3})^{4}}{a^{5} \cdot a^{2}}$ can be written as $a^{k}$. What is the value of $k$?`,
        options: [r`$0$`, r`$5$`, r`$2$`, r`$19$`],
        correctAnswer: 1,
        explanation: r`The power rule gives $(a^{3})^{4} = a^{12}$ and the product rule gives $a^{5} \cdot a^{2} = a^{7}$, so the quotient is $a^{12-7} = a^{5}$. A result of $0$ adds $3 + 4$ on top, $2$ multiplies $5 \cdot 2$ on the bottom, and $19$ adds every exponent.`,
      },
      {
        question: r`What is the value of $\frac{2^{9} \cdot 2^{-4}}{2^{3}}$?`,
        options: [r`$256$`, r`$1024$`, r`$4$`, r`$2$`],
        correctAnswer: 2,
        explanation: r`Add exponents for the product and subtract for the quotient: $9 + (-4) - 3 = 2$, so the value is $2^{2} = 4$. $256$ adds the bottom exponent instead of subtracting it, $1024$ treats $-4$ as $+4$, and $2$ is the exponent, not the value.`,
      },
      {
        question: r`What is the value of $\left(3^{0} + 3^{-2}\right) \cdot 3^{2}$?`,
        options: [r`$1$`, r`$-72$`, r`$9$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`$3^{0} = 1$ and $3^{-2} = \frac{1}{9}$, so the product is $\left(1 + \frac{1}{9}\right) \cdot 9 = 9 + 1 = 10$. $1$ comes from taking $3^{0}$ as $0$, $-72$ from taking $3^{-2}$ as $-9$, and $9$ from dropping the $3^{-2}$ term.`,
      },
      {
        question: r`For $m > 1$, $(m^{2})^{k} \cdot m^{6} = m^{20}$. What is the value of $k$?`,
        options: [r`$7$`, r`$12$`, r`$14$`, r`$13$`],
        correctAnswer: 0,
        explanation: r`The power rule gives $m^{2k}$ and the product rule adds $6$, so $2k + 6 = 20$ and $k = 7$. $12$ adds the exponents $2 + k + 6$ instead of multiplying $2$ by $k$, $14$ stops at $2k = 14$, and $13$ adds $6$ to $20$ instead of subtracting it.`,
      },
      {
        question: r`A drive that stores $2^{40}$ bytes is divided into equal blocks of $2^{12}$ bytes each. How many blocks does the drive hold?`,
        options: [r`$2^{52}$`, r`$2^{480}$`, r`$2^{28}$`, r`$1^{28}$`],
        correctAnswer: 2,
        explanation: r`The number of blocks is $\frac{2^{40}}{2^{12}} = 2^{40-12} = 2^{28}$, because a quotient of like bases subtracts exponents. $2^{52}$ adds the exponents, $2^{480}$ multiplies them, and $1^{28}$ wrongly divides the bases as well.`,
      },
      {
        question: r`For nonzero $x$ and $y$, which expression is equivalent to $\frac{6x^{5}y^{0}}{2x^{2}}$?`,
        options: [r`$3x^{7}$`, r`$4x^{3}$`, r`$3x^{3}$`, r`$3x^{3}y$`],
        correctAnswer: 2,
        explanation: r`Since $y^{0} = 1$, the expression is $\frac{6x^{5}}{2x^{2}} = 3x^{5-2} = 3x^{3}$. $3x^{7}$ adds the exponents, $4x^{3}$ subtracts the coefficients instead of dividing them, and $3x^{3}y$ treats $y^{0}$ as $y$.`,
      },
    ],
  },
  [r`How do you convert between radical and exponential notation?`]: {
    kind: 'calc',
    more: [
      {
        question: r`For $x > 0$, which radical is equivalent to $x^{4/7}$?`,
        options: [r`$\sqrt[4]{x^{7}}$`, r`$\sqrt[7]{x^{4}}$`, r`$\sqrt[3]{x^{4}}$`, r`$\sqrt[28]{x}$`],
        correctAnswer: 1,
        explanation: r`The denominator of the exponent is the index and the numerator is the power, so $x^{4/7} = \sqrt[7]{x^{4}}$. The fourth root of $x^{7}$ swaps the two, the cube root comes from subtracting $7 - 4$, and the index $28$ comes from multiplying them.`,
      },
      {
        question: r`For $a > 0$, $\sqrt[4]{a^{6}} = a^{k}$. What is the value of $k$?`,
        options: [r`$\frac{2}{3}$`, r`$24$`, r`$\frac{3}{2}$`, r`$2$`],
        correctAnswer: 2,
        explanation: r`The index $4$ becomes the denominator: $\sqrt[4]{a^{6}} = a^{6/4} = a^{3/2}$. The value $\frac{2}{3}$ puts the index on top, $24$ multiplies $4$ by $6$, and $2$ subtracts $6 - 4$.`,
      },
      {
        question: r`For $x > 0$, $\sqrt{x} \cdot \sqrt[3]{x} = x^{k}$. What is the value of $k$?`,
        options: [r`$\frac{5}{6}$`, r`$\frac{1}{6}$`, r`$\frac{2}{5}$`, r`$\frac{6}{5}$`],
        correctAnswer: 0,
        explanation: r`Write each radical as a power: $x^{1/2} \cdot x^{1/3} = x^{1/2 + 1/3} = x^{5/6}$. The value $\frac{1}{6}$ multiplies the exponents, $\frac{2}{5}$ adds tops and bottoms separately, and $\frac{6}{5}$ is the correct fraction turned upside down.`,
      },
      {
        question: r`What is the value of $\sqrt[3]{2^{12}}$?`,
        options: [r`$16$`, r`$512$`, r`$64$`, r`$4$`],
        correctAnswer: 0,
        explanation: r`$\sqrt[3]{2^{12}} = 2^{12/3} = 2^{4} = 16$. $512$ is $2^{9}$, from subtracting the index, $64$ is $2^{6}$, from using a square root, and $4$ is the new exponent rather than the value.`,
      },
      {
        question: r`For $x > 0$, which power of $x$ is equivalent to $\frac{1}{\sqrt[3]{x^{2}}}$?`,
        options: [r`$x^{-3/2}$`, r`$x^{2/3}$`, r`$x^{3/2}$`, r`$x^{-2/3}$`],
        correctAnswer: 3,
        explanation: r`$\sqrt[3]{x^{2}} = x^{2/3}$ because the index is the denominator, and the reciprocal makes the exponent negative: $x^{-2/3}$. The exponents with $\frac{3}{2}$ put the index on top, and the positive exponents ignore the reciprocal.`,
      },
      {
        question: r`A square has an area of $t^{7}$ square inches, where $t > 0$. Which expression gives the side length of the square, in inches?`,
        options: [r`$t^{2/7}$`, r`$t^{14}$`, r`$t^{5}$`, r`$t^{7/2}$`],
        correctAnswer: 3,
        explanation: r`The side is $\sqrt{t^{7}}$, and a square root has index $2$, so it equals $t^{7/2}$. $t^{2/7}$ puts the index on top, $t^{14}$ multiplies by $2$ instead of dividing, and $t^{5}$ subtracts $2$.`,
      },
    ],
  },
  [r`What does $x^{-3}$ equal?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the value of $2^{-2} + 2^{-3}$?`,
        options: [r`$-\frac{3}{8}$`, r`$\frac{1}{32}$`, r`$\frac{3}{8}$`, r`$-12$`],
        correctAnswer: 2,
        explanation: r`Each negative exponent is a reciprocal: $\frac{1}{4} + \frac{1}{8} = \frac{3}{8}$. The negative results treat the exponent as making the value negative ($-4 - 8 = -12$), and $\frac{1}{32}$ adds the exponents as if the powers were multiplied.`,
      },
      {
        question: r`If $x = 10$, what is the value of $3x^{-2}$?`,
        options: [r`$\frac{3}{100}$`, r`$\frac{1}{900}$`, r`$-300$`, r`$-\frac{3}{100}$`],
        correctAnswer: 0,
        explanation: r`The exponent applies to $x$ only, so $3x^{-2} = \frac{3}{x^{2}} = \frac{3}{100}$. $\frac{1}{900}$ applies the exponent to $3x$, and both negative values come from thinking a negative exponent makes the result negative.`,
      },
      {
        question: r`For $x \neq 0$, which expression is equivalent to $\frac{7}{x^{4}}$?`,
        options: [r`$-7x^{4}$`, r`$7x^{1/4}$`, r`$7x^{-4}$`, r`$7^{-4}x$`],
        correctAnswer: 2,
        explanation: r`A power in the denominator is a negative exponent: $\frac{7}{x^{4}} = 7 \cdot x^{-4}$. $-7x^{4}$ turns the reciprocal into a negative sign, $7x^{1/4}$ confuses a reciprocal with a root, and $7^{-4}x$ puts the exponent on the wrong factor.`,
      },
      {
        question: r`The brightness of a lamp at a distance of $d$ meters is modeled by $B = 180d^{-2}$. What is $B$ when $d = 3$?`,
        options: [r`$30$`, r`$-1620$`, r`$-1080$`, r`$20$`],
        correctAnswer: 3,
        explanation: r`$d^{-2} = \frac{1}{d^{2}} = \frac{1}{9}$, so $B = \frac{180}{9} = 20$. $30$ divides by $3 \cdot 2$ instead of $3^{2}$, $-1620$ computes $-180 \cdot 9$, and $-1080$ multiplies $180$ by $3 \cdot (-2)$.`,
      },
      {
        question: r`A quantity is given by $y = kx^{-3}$, where $k$ is a positive constant and $x > 0$. If $x$ is doubled, $y$ is multiplied by what factor?`,
        options: [r`$\frac{1}{6}$`, r`$-8$`, r`$8$`, r`$\frac{1}{8}$`],
        correctAnswer: 3,
        explanation: r`Replacing $x$ with $2x$ multiplies $y$ by $2^{-3} = \frac{1}{2^{3}} = \frac{1}{8}$. $8$ ignores the reciprocal, $-8$ turns the negative exponent into a negative sign, and $\frac{1}{6}$ multiplies $2$ by $3$ instead of cubing.`,
      },
      {
        question: r`What is the value of $(-2)^{-3}$?`,
        options: [r`$-\frac{1}{8}$`, r`$\frac{1}{8}$`, r`$8$`, r`$-8$`],
        correctAnswer: 0,
        explanation: r`The negative exponent means reciprocal: $(-2)^{-3} = \frac{1}{(-2)^{3}} = \frac{1}{-8} = -\frac{1}{8}$. The sign comes from the odd power of the negative base, not from the exponent. $\frac{1}{8}$ loses that sign, and $8$ and $-8$ skip the reciprocal.`,
      },
    ],
  },
  [r`How do you solve $4^x = 8$ using same-base method?`]: {
    kind: 'calc',
    more: [
      {
        question: r`If $9^{x} = 27$, what is the value of $x$?`,
        options: [r`$\frac{2}{3}$`, r`$3$`, r`$18$`, r`$\frac{3}{2}$`],
        correctAnswer: 3,
        explanation: r`Write both sides as powers of $3$: $3^{2x} = 3^{3}$, so $2x = 3$ and $x = \frac{3}{2}$. $\frac{2}{3}$ inverts the ratio of the exponents, $3$ divides $27$ by $9$, and $18$ subtracts $9$ from $27$.`,
      },
      {
        question: r`If $25^{x} = 125^{x-1}$, what is the value of $x$?`,
        options: [r`$3$`, r`$1$`, r`$-3$`, r`$2$`],
        correctAnswer: 0,
        explanation: r`With base $5$: $5^{2x} = 5^{3(x-1)}$, so $2x = 3x - 3$ and $x = 3$. $1$ comes from $2x = 3x - 1$ (the $3$ was not distributed), $-3$ is a sign slip, and $2$ comes from adding $3$ to the exponent instead of multiplying.`,
      },
      {
        question: r`If $16^{x} = \frac{1}{8}$, what is the value of $x$?`,
        options: [r`$\frac{3}{4}$`, r`$-\frac{4}{3}$`, r`$-\frac{3}{4}$`, r`$-2$`],
        correctAnswer: 2,
        explanation: r`With base $2$: $16^{x} = 2^{4x}$ and $\frac{1}{8} = 2^{-3}$, so $4x = -3$ and $x = -\frac{3}{4}$. $\frac{3}{4}$ drops the negative exponent of the reciprocal, $-\frac{4}{3}$ inverts the ratio, and $-2$ just divides $16$ by $8$.`,
      },
      {
        question: r`A fund's value is $27^{d}$ times its starting value after $d$ decades. After how many decades is the fund worth $81$ times its starting value?`,
        options: [r`$\frac{3}{4}$`, r`$3$`, r`$54$`, r`$\frac{4}{3}$`],
        correctAnswer: 3,
        explanation: r`Solve $27^{d} = 81$ with base $3$: $3^{3d} = 3^{4}$, so $3d = 4$ and $d = \frac{4}{3}$. $\frac{3}{4}$ inverts the exponents, $3$ divides $81$ by $27$, and $54$ subtracts $27$ from $81$.`,
      },
      {
        question: r`If $2^{3x+1} = 4^{x+3}$, what is the value of $x$?`,
        options: [r`$5$`, r`$2$`, r`$1$`, r`$7$`],
        correctAnswer: 0,
        explanation: r`Rewrite $4^{x+3}$ as $2^{2(x+3)} = 2^{2x+6}$. Then $3x + 1 = 2x + 6$, so $x = 5$. $2$ comes from $2x + 3$ (the $2$ was not distributed), $1$ sets $3x + 1 = x + 3$ without changing the base, and $7$ adds $1$ to $6$ instead of subtracting.`,
      },
      {
        question: r`If $\left(\frac{1}{4}\right)^{x} = 32$, what is the value of $x$?`,
        options: [r`$\frac{5}{2}$`, r`$-\frac{2}{5}$`, r`$-8$`, r`$-\frac{5}{2}$`],
        correctAnswer: 3,
        explanation: r`With base $2$: $\frac{1}{4} = 2^{-2}$, so $2^{-2x} = 2^{5}$, giving $-2x = 5$ and $x = -\frac{5}{2}$. $\frac{5}{2}$ treats $\frac{1}{4}$ as $2^{2}$, $-\frac{2}{5}$ inverts the ratio, and $-8$ divides $32$ by $4$.`,
      },
    ],
  },
  [r`How do you rationalize the denominator of $\frac{5}{\sqrt{3}}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Which of the following is equal to $\frac{10}{\sqrt{5}}$ and has a rational denominator?`,
        options: [r`$10\sqrt{5}$`, r`$5\sqrt{2}$`, r`$2\sqrt{5}$`, r`$2\sqrt{10}$`],
        correctAnswer: 2,
        explanation: r`Multiply top and bottom by $\sqrt{5}$: $\frac{10\sqrt{5}}{5} = 2\sqrt{5}$. $10\sqrt{5}$ multiplies the top but never divides by $5$, $5\sqrt{2}$ swaps the two numbers, and $2\sqrt{10}$ leaves the $10$ under the radical.`,
      },
      {
        question: r`When the denominator is rationalized, $\frac{6}{\sqrt{2}}$ can be written as $k\sqrt{2}$. What is the value of $k$?`,
        options: [r`$6$`, r`$12$`, r`$4$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`$\frac{6}{\sqrt{2}} \cdot \frac{\sqrt{2}}{\sqrt{2}} = \frac{6\sqrt{2}}{2} = 3\sqrt{2}$, so $k = 3$. $6$ forgets to divide by the new denominator $2$, $12$ multiplies by $2$ instead, and $4$ subtracts $2$ from $6$.`,
      },
      {
        question: r`Which of the following is equal to $\frac{3}{\sqrt{7}}$?`,
        options: [r`$\frac{3\sqrt{7}}{49}$`, r`$\frac{3\sqrt{7}}{7}$`, r`$\frac{\sqrt{21}}{7}$`, r`$\frac{7\sqrt{3}}{3}$`],
        correctAnswer: 1,
        explanation: r`Multiply top and bottom by $\sqrt{7}$: the top is $3\sqrt{7}$ and the bottom is $\sqrt{7} \cdot \sqrt{7} = 7$. A denominator of $49$ squares $7$ instead of $\sqrt{7}$, $\sqrt{21}$ pulls the $3$ under the radical, and $\frac{7\sqrt{3}}{3}$ swaps the roles of $3$ and $7$.`,
      },
      {
        question: r`What is $\frac{4}{\sqrt{8}}$ written in simplest form with no radical in the denominator?`,
        options: [r`$2\sqrt{2}$`, r`$4\sqrt{2}$`, r`$\sqrt{2}$`, r`$8\sqrt{2}$`],
        correctAnswer: 2,
        explanation: r`Multiply top and bottom by $\sqrt{8}$: $\frac{4\sqrt{8}}{8} = \frac{\sqrt{8}}{2} = \frac{2\sqrt{2}}{2} = \sqrt{2}$. $2\sqrt{2}$ is $\sqrt{8}$ without the division by $2$, and $8\sqrt{2}$ is $4\sqrt{8}$ without the division by $8$; $4\sqrt{2}$ only halves that.`,
      },
      {
        question: r`A rectangle has an area of $15$ square centimeters and a width of $\sqrt{5}$ centimeters. What is its length, in centimeters?`,
        options: [r`$3\sqrt{5}$`, r`$15\sqrt{5}$`, r`$5\sqrt{3}$`, r`$\sqrt{10}$`],
        correctAnswer: 0,
        explanation: r`Length is area over width: $\frac{15}{\sqrt{5}} = \frac{15\sqrt{5}}{5} = 3\sqrt{5}$. $15\sqrt{5}$ multiplies by $\sqrt{5}$ without dividing by $5$, $5\sqrt{3}$ swaps the numbers, and $\sqrt{10}$ subtracts $5$ from $15$.`,
      },
      {
        question: r`Which of the following is equal to $\frac{9}{2\sqrt{3}}$?`,
        options: [r`$\frac{9\sqrt{3}}{2}$`, r`$\frac{3\sqrt{3}}{4}$`, r`$\frac{3\sqrt{3}}{2}$`, r`$\frac{2\sqrt{3}}{3}$`],
        correctAnswer: 2,
        explanation: r`Multiply top and bottom by $\sqrt{3}$: $\frac{9\sqrt{3}}{2 \cdot 3} = \frac{9\sqrt{3}}{6} = \frac{3\sqrt{3}}{2}$. $\frac{9\sqrt{3}}{2}$ leaves out the $3$ made by $\sqrt{3} \cdot \sqrt{3}$, $\frac{3\sqrt{3}}{4}$ uses a denominator of $12$, and $\frac{2\sqrt{3}}{3}$ is upside down.`,
      },
    ],
  },
  [r`What is $\sqrt{a} \cdot \sqrt{b}$ equal to?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the value of $\sqrt{2} \cdot \sqrt{32}$?`,
        options: [r`$64$`, r`$8$`, r`$16$`, r`$\sqrt{34}$`],
        correctAnswer: 1,
        explanation: r`Multiply under one radical: $\sqrt{2 \cdot 32} = \sqrt{64} = 8$. $64$ forgets to take the root, $16$ halves $32$ instead, and $\sqrt{34}$ adds the radicands, which is not a rule.`,
      },
      {
        question: r`What is the value of $\frac{\sqrt{75}}{\sqrt{3}}$?`,
        options: [r`$25$`, r`$\sqrt{72}$`, r`$5\sqrt{3}$`, r`$5$`],
        correctAnswer: 3,
        explanation: r`Divide under one radical: $\sqrt{\frac{75}{3}} = \sqrt{25} = 5$. $25$ forgets the root, $\sqrt{72}$ subtracts the radicands, and $5\sqrt{3}$ simplifies $\sqrt{75}$ but never divides by $\sqrt{3}$.`,
      },
      {
        question: r`Which of the following is equal to $\sqrt{6} \cdot \sqrt{10}$?`,
        options: [r`$4\sqrt{15}$`, r`$2\sqrt{15}$`, r`$60$`, r`$4$`],
        correctAnswer: 1,
        explanation: r`$\sqrt{6} \cdot \sqrt{10} = \sqrt{60} = \sqrt{4 \cdot 15} = 2\sqrt{15}$. $4\sqrt{15}$ pulls out $4$ without taking its root, $60$ drops the radical, and $4$ is $\sqrt{16}$ from adding the radicands.`,
      },
      {
        question: r`If $\sqrt{5} \cdot \sqrt{k} = 10$, where $k > 0$, what is the value of $k$?`,
        options: [r`$20$`, r`$2$`, r`$4$`, r`$95$`],
        correctAnswer: 0,
        explanation: r`$\sqrt{5k} = 10$, so $5k = 100$ and $k = 20$. $2$ sets $5k = 10$ without squaring, $4$ squares $\frac{10}{5}$, and $95$ comes from adding the radicands to get $5 + k = 100$.`,
      },
      {
        question: r`A right triangle has legs of length $\sqrt{10}$ and $\sqrt{40}$ meters. What is its area, in square meters?`,
        options: [r`$20$`, r`$10$`, r`$200$`, r`$25$`],
        correctAnswer: 1,
        explanation: r`Area is $\frac{1}{2} \cdot \sqrt{10} \cdot \sqrt{40} = \frac{1}{2}\sqrt{400} = \frac{1}{2}(20) = 10$. $20$ leaves out the $\frac{1}{2}$, $200$ halves $400$ without taking the root, and $25$ halves the sum $10 + 40$.`,
      },
      {
        question: r`What is the value of $3\sqrt{2} \cdot 4\sqrt{8}$?`,
        options: [r`$192$`, r`$48$`, r`$28$`, r`$12\sqrt{10}$`],
        correctAnswer: 1,
        explanation: r`Multiply the outside numbers and the radicands: $12\sqrt{16} = 12 \cdot 4 = 48$. $192$ multiplies by $16$ without the root, $28$ adds $3 + 4$ before multiplying by $4$, and $12\sqrt{10}$ adds the radicands.`,
      },
    ],
  },
  [r`Simplify $(x^2y^3)^4$.`]: {
    kind: 'calc',
    more: [
      {
        question: r`For positive $x$ and $y$ with $x \neq 1$, $(x^{k}y^{2})^{5} = x^{20}y^{10}$. What is the value of $k$?`,
        options: [r`$15$`, r`$100$`, r`$4$`, r`$25$`],
        correctAnswer: 2,
        explanation: r`The outside exponent multiplies each inside exponent, so $5k = 20$ and $k = 4$. $15$ comes from adding ($k + 5 = 20$), $100$ multiplies $20$ by $5$, and $25$ adds $5$ to $20$.`,
      },
      {
        question: r`A cube has an edge length of $3p^{2}q^{4}$, where $p$ and $q$ are positive. Which expression gives the volume of the cube?`,
        options: [r`$9p^{6}q^{12}$`, r`$27p^{5}q^{7}$`, r`$3p^{6}q^{12}$`, r`$27p^{6}q^{12}$`],
        correctAnswer: 3,
        explanation: r`Volume is $(3p^{2}q^{4})^{3} = 3^{3}p^{2 \cdot 3}q^{4 \cdot 3} = 27p^{6}q^{12}$. A coefficient of $9$ multiplies $3$ by $3$ instead of cubing, a coefficient of $3$ leaves it uncubed, and $27p^{5}q^{7}$ adds $3$ to each exponent.`,
      },
      {
        question: r`For $y \neq 0$, which expression is equivalent to $\left(\frac{x^{3}}{y^{2}}\right)^{4}$?`,
        options: [r`$\frac{x^{7}}{y^{6}}$`, r`$\frac{x^{12}}{y^{8}}$`, r`$\frac{x^{12}}{y^{2}}$`, r`$\frac{x^{81}}{y^{16}}$`],
        correctAnswer: 1,
        explanation: r`The outside exponent multiplies each inside exponent, top and bottom: $x^{3 \cdot 4}$ over $y^{2 \cdot 4}$. $\frac{x^{7}}{y^{6}}$ adds $4$, $\frac{x^{12}}{y^{2}}$ leaves the denominator alone, and $\frac{x^{81}}{y^{16}}$ raises each exponent to the fourth power.`,
      },
      {
        question: r`Which expression is equivalent to $(-2a^{2}b)^{3}$?`,
        options: [r`$-6a^{6}b^{3}$`, r`$-2a^{6}b^{3}$`, r`$-8a^{6}b^{3}$`, r`$-8a^{5}b^{4}$`],
        correctAnswer: 2,
        explanation: r`Cube every factor: $(-2)^{3} = -8$, $(a^{2})^{3} = a^{6}$, and $b^{3}$. A coefficient of $-6$ multiplies $-2$ by $3$, a coefficient of $-2$ leaves it uncubed, and $a^{5}b^{4}$ adds $3$ to the exponents instead of multiplying.`,
      },
      {
        question: r`If $x^{2}y^{3} = 5$, what is the value of $x^{6}y^{9}$?`,
        options: [r`$15$`, r`$125$`, r`$25$`, r`$243$`],
        correctAnswer: 1,
        explanation: r`$x^{6}y^{9} = (x^{2}y^{3})^{3} = 5^{3} = 125$, because cubing multiplies each exponent by $3$. $15$ multiplies $5$ by $3$, $25$ squares instead of cubing, and $243$ is $3^{5}$ with the base and exponent swapped.`,
      },
      {
        question: r`Which expression is equivalent to $(5x^{4}y)^{2}$?`,
        options: [r`$10x^{8}y^{2}$`, r`$25x^{8}y^{2}$`, r`$25x^{6}y^{2}$`, r`$25x^{16}y$`],
        correctAnswer: 1,
        explanation: r`Square every factor: $5^{2} = 25$, $(x^{4})^{2} = x^{8}$, and $y^{2}$. $10x^{8}y^{2}$ doubles the $5$ instead of squaring it, $25x^{6}y^{2}$ adds $2$ to the exponent of $x$, and $25x^{16}y$ squares the exponent $4$ and leaves $y$ unsquared.`,
      },
    ],
  },
  [r`How do you evaluate a fraction raised to a negative exponent, such as $\left(\frac{2}{5}\right)^{-3}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the value of $\left(\frac{2}{3}\right)^{-3}$?`,
        options: [r`$\frac{8}{27}$`, r`$\frac{27}{8}$`, r`$-\frac{8}{27}$`, r`$-2$`],
        correctAnswer: 1,
        explanation: r`Flip the fraction and make the exponent positive: $\left(\frac{3}{2}\right)^{3} = \frac{27}{8}$. $\frac{8}{27}$ cubes without flipping, $-\frac{8}{27}$ also makes the result negative, and $-2$ multiplies $\frac{2}{3}$ by $-3$.`,
      },
      {
        question: r`A scale drawing uses the factor $\left(\frac{1}{5}\right)^{-2}$. What is the value of this factor?`,
        options: [r`$\frac{1}{25}$`, r`$25$`, r`$-25$`, r`$-\frac{2}{5}$`],
        correctAnswer: 1,
        explanation: r`Flip the fraction and make the exponent positive: $\left(\frac{5}{1}\right)^{2} = 25$. $\frac{1}{25}$ squares without flipping, $-25$ adds a negative sign that a negative exponent never gives, and $-\frac{2}{5}$ multiplies by $-2$.`,
      },
      {
        question: r`What is the value of $\frac{12}{2^{-2}}$?`,
        options: [r`$3$`, r`$-3$`, r`$-48$`, r`$48$`],
        correctAnswer: 3,
        explanation: r`A negative exponent moves the factor across the fraction bar: $\frac{12}{2^{-2}} = 12 \cdot 2^{2} = 48$. $3$ leaves $2^{2}$ in the denominator, and the negative values wrongly read $2^{-2}$ as $-4$ or attach a negative sign.`,
      },
      {
        question: r`For nonzero $x$ and $y$, which expression is equivalent to $\frac{x^{-2}}{y^{-5}}$?`,
        options: [r`$\frac{x^{2}}{y^{5}}$`, r`$-\frac{x^{2}}{y^{5}}$`, r`$\frac{1}{x^{2}y^{5}}$`, r`$\frac{y^{5}}{x^{2}}$`],
        correctAnswer: 3,
        explanation: r`Each factor with a negative exponent crosses the fraction bar: $x^{-2}$ moves down as $x^{2}$ and $y^{-5}$ moves up as $y^{5}$. $\frac{x^{2}}{y^{5}}$ only drops the signs, the negative version adds a sign, and $\frac{1}{x^{2}y^{5}}$ moves only $x$.`,
      },
      {
        question: r`What is the value of $50 \cdot \left(\frac{5}{2}\right)^{-2}$?`,
        options: [r`$-8$`, r`$-250$`, r`$8$`, r`$20$`],
        correctAnswer: 2,
        explanation: r`$\left(\frac{5}{2}\right)^{-2} = \left(\frac{2}{5}\right)^{2} = \frac{4}{25}$, and $50 \cdot \frac{4}{25} = 8$. $-8$ adds a negative sign, $-250$ multiplies $\frac{5}{2}$ by $-2$, and $20$ flips the fraction but never squares it.`,
      },
      {
        question: r`If $\left(\frac{a}{3}\right)^{-2} = \frac{9}{49}$ and $a > 0$, what is the value of $a$?`,
        options: [r`$49$`, r`$\frac{9}{7}$`, r`$7$`, r`$\frac{1}{7}$`],
        correctAnswer: 2,
        explanation: r`Flip the fraction: $\left(\frac{3}{a}\right)^{2} = \frac{9}{a^{2}} = \frac{9}{49}$, so $a^{2} = 49$ and $a = 7$. $49$ forgets the square root, $\frac{9}{7}$ comes from squaring without flipping ($\frac{a^{2}}{9} = \frac{9}{49}$), and $\frac{1}{7}$ flips the answer too.`,
      },
    ],
  },
  [r`Does an exponent distribute over a sum? What is $(x + y)^{2}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The expression $(x + 5)^{2}$ is rewritten as $x^{2} + bx + 25$. What is the value of $b$?`,
        options: [r`$0$`, r`$10$`, r`$5$`, r`$25$`],
        correctAnswer: 1,
        explanation: r`$(x + 5)^{2} = x^{2} + 2(5)x + 25$, so $b = 10$. $0$ distributes the exponent over the sum and loses the middle term, $5$ forgets to double it, and $25$ repeats the constant.`,
      },
      {
        question: r`Two numbers $a$ and $b$ satisfy $a + b = 6$ and $a^{2} + b^{2} = 20$. What is the value of $ab$?`,
        options: [r`$16$`, r`$28$`, r`$8$`, r`$13$`],
        correctAnswer: 2,
        explanation: r`$(a + b)^{2} = a^{2} + 2ab + b^{2}$, so $36 = 20 + 2ab$ and $ab = 8$. $16$ forgets to halve $2ab$, $28$ adds $36 + 20$ before halving, and $13$ never squares the $6$.`,
      },
      {
        question: r`Which expression is equivalent to $(3x)^{2} + (x + 3)^{2}$?`,
        options: [r`$10x^{2} + 6x + 9$`, r`$4x^{2} + 6x + 9$`, r`$10x^{2} + 9$`, r`$10x^{2} + 3x + 9$`],
        correctAnswer: 0,
        explanation: r`The exponent distributes over the product, $(3x)^{2} = 9x^{2}$, but the sum needs a middle term: $(x + 3)^{2} = x^{2} + 6x + 9$. The total is $10x^{2} + 6x + 9$. $4x^{2}$ leaves the $3$ unsquared, and the others drop or halve the $6x$.`,
      },
      {
        question: r`Each side of a square of side $x$ centimeters is lengthened by $4$ centimeters. By how many square centimeters does the area increase?`,
        options: [r`$4x + 16$`, r`$8x + 16$`, r`$8x + 4$`, r`$2x + 16$`],
        correctAnswer: 1,
        explanation: r`The new area is $(x + 4)^{2} = x^{2} + 8x + 16$, so the increase over $x^{2}$ is $8x + 16$. The middle term is $2 \cdot 4 \cdot x$: the versions with $4x$ or $2x$ get it wrong, and $8x + 4$ leaves the $4$ unsquared.`,
      },
      {
        question: r`If $(2x + 3)^{2} = ax^{2} + bx + c$ for all $x$, what is the value of $a + b + c$?`,
        options: [r`$13$`, r`$19$`, r`$17$`, r`$25$`],
        correctAnswer: 3,
        explanation: r`$(2x + 3)^{2} = 4x^{2} + 12x + 9$, so $a + b + c = 4 + 12 + 9 = 25$. $13$ has no middle term, $19$ uses $6x$ without doubling, and $17$ leaves $2$ and $3$ unsquared.`,
      },
      {
        question: r`Two numbers $x$ and $y$ satisfy $x - y = 4$ and $xy = 6$. What is the value of $x^{2} + y^{2}$?`,
        options: [r`$28$`, r`$16$`, r`$4$`, r`$22$`],
        correctAnswer: 0,
        explanation: r`$(x - y)^{2} = x^{2} - 2xy + y^{2}$, so $16 = x^{2} + y^{2} - 12$ and $x^{2} + y^{2} = 28$. $16$ treats $(x - y)^{2}$ as the answer with no middle term, $4$ subtracts $12$ instead of adding, and $22$ adds $xy$ only once.`,
      },
    ],
  },
  [r`What is the difference between $(-3)^{2}$ and $-3^{2}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the value of $-2^{4} + (-2)^{4}$?`,
        options: [r`$32$`, r`$-32$`, r`$-16$`, r`$0$`],
        correctAnswer: 3,
        explanation: r`$-2^{4} = -(2^{4}) = -16$ and $(-2)^{4} = 16$, so the sum is $0$. $32$ takes both terms as $+16$, $-32$ takes both as $-16$, and $-16$ is the first term alone.`,
      },
      {
        question: r`If $x = -4$, what is the value of $-x^{2}$?`,
        options: [r`$-16$`, r`$16$`, r`$8$`, r`$-8$`],
        correctAnswer: 0,
        explanation: r`Square first, then attach the negative: $x^{2} = (-4)^{2} = 16$, so $-x^{2} = -16$. $16$ lets the two negatives cancel, which they do not because the exponent acts before the leading sign, and $\pm 8$ doubles instead of squaring.`,
      },
      {
        question: r`What is the value of $(-2)^{3} \cdot (-3)^{2}$?`,
        options: [r`$72$`, r`$-36$`, r`$-72$`, r`$36$`],
        correctAnswer: 2,
        explanation: r`An odd power of a negative base stays negative and an even power is positive: $(-8)(9) = -72$. $72$ makes both powers positive, and $\pm 36$ multiplies base by exponent ($6 \cdot 6$) instead of taking powers.`,
      },
      {
        question: r`The function $f$ is defined by $f(x) = -x^{2} + 10$. What is the value of $f(-3)$?`,
        options: [r`$1$`, r`$19$`, r`$16$`, r`$4$`],
        correctAnswer: 0,
        explanation: r`$f(-3) = -(-3)^{2} + 10 = -9 + 10 = 1$: square first, then apply the leading negative. $19$ takes $-x^{2}$ as $+9$, and $16$ and $4$ double the $3$ instead of squaring it.`,
      },
      {
        question: r`Which of the following expressions has a value of $16$?`,
        options: [r`$(-4)^{2}$`, r`$-4^{2}$`, r`$-2^{4}$`, r`$(-2)^{5}$`],
        correctAnswer: 0,
        explanation: r`With the negative inside the parentheses, $(-4)^{2} = (-4)(-4) = 16$. Without parentheses the exponent applies to the number only, so $-4^{2}$ and $-2^{4}$ both equal $-16$, and the odd power $(-2)^{5}$ is $-32$.`,
      },
      {
        question: r`What is the value of $-2^{2} - (-5)^{2}$?`,
        options: [r`$-21$`, r`$21$`, r`$-29$`, r`$29$`],
        correctAnswer: 2,
        explanation: r`$-2^{2} = -4$ and $(-5)^{2} = 25$, so the value is $-4 - 25 = -29$. $-21$ takes $-2^{2}$ as $+4$, $21$ takes $-(-5)^{2}$ as $+25$, and $29$ makes both terms positive.`,
      },
    ],
  },
  [r`Powers of the same base are ADDED, as in $2^{x+2} + 2^{x}$. How do you combine them?`]: {
    kind: 'calc',
    more: [
      {
        question: r`If $2^{x+3} + 2^{x} = 72$, what is the value of $x$?`,
        options: [r`$8$`, r`$6$`, r`$9$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`Factor out $2^{x}$: $2^{x}(2^{3} + 1) = 9 \cdot 2^{x} = 72$, so $2^{x} = 8$ and $x = 3$. $8$ is $2^{x}$, not $x$, $6$ is $x + 3$, and $9$ is the factor in front of $2^{x}$.`,
      },
      {
        question: r`For every value of $x$, $3^{x+2} - 3^{x} = k \cdot 3^{x}$. What is the value of $k$?`,
        options: [r`$9$`, r`$8$`, r`$2$`, r`$6$`],
        correctAnswer: 1,
        explanation: r`Factor out $3^{x}$: $3^{x}(3^{2} - 1) = 8 \cdot 3^{x}$, so $k = 8$. $9$ forgets the $-1$ left by the second term, $2$ subtracts the exponents, and $6$ takes $3^{2}$ as $3 \cdot 2$.`,
      },
      {
        question: r`If $2^{x+1} + 2^{x} = 48$, what is the value of $2^{x+2}$?`,
        options: [r`$16$`, r`$32$`, r`$64$`, r`$6$`],
        correctAnswer: 2,
        explanation: r`$2^{x}(2 + 1) = 3 \cdot 2^{x} = 48$, so $2^{x} = 16$ and $2^{x+2} = 4 \cdot 16 = 64$. $16$ stops at $2^{x}$, $32$ is $2^{x+1}$, and $6$ is the exponent $x + 2$.`,
      },
      {
        question: r`If $4^{x+1} + 4^{x} = 80$, what is the value of $4^{x-1}$?`,
        options: [r`$16$`, r`$2$`, r`$4$`, r`$20$`],
        correctAnswer: 2,
        explanation: r`$4^{x}(4 + 1) = 5 \cdot 4^{x} = 80$, so $4^{x} = 16$ and $4^{x-1} = \frac{16}{4} = 4$. $16$ stops at $4^{x}$, $2$ is the value of $x$, and $20$ divides $80$ by $4$ instead of $5$.`,
      },
      {
        question: r`For every integer $n$, which expression is equivalent to $3^{n+1} + 3^{n+1} + 3^{n+1}$?`,
        options: [r`$3^{3n+3}$`, r`$9^{n+1}$`, r`$27^{n+1}$`, r`$3^{n+2}$`],
        correctAnswer: 3,
        explanation: r`Three equal terms give $3 \cdot 3^{n+1} = 3^{n+2}$; exponents add only in this multiplication. $3^{3n+3}$ adds the exponents of added powers, and $9^{n+1}$ and $27^{n+1}$ combine the bases instead.`,
      },
      {
        question: r`If $10^{x+2} - 10^{x} = 9900$, what is the value of $10^{x+1}$?`,
        options: [r`$100$`, r`$990$`, r`$110$`, r`$1000$`],
        correctAnswer: 3,
        explanation: r`$10^{x}(10^{2} - 1) = 99 \cdot 10^{x} = 9900$, so $10^{x} = 100$ and $10^{x+1} = 1000$. $100$ stops at $10^{x}$, $990$ just divides $9900$ by $10$, and $110$ uses a factor of $90$ instead of $99$.`,
      },
    ],
  },
  [r`How do you simplify a quotient such as $\frac{5^{n+1} - 5^{n}}{5^{n-1}}$ that should not depend on $n$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`For every integer $n$, what is the value of $\frac{2^{n+2} + 2^{n}}{2^{n-1}}$?`,
        options: [r`$5$`, r`$\frac{5}{2}$`, r`$10$`, r`$6$`],
        correctAnswer: 2,
        explanation: r`The top is $2^{n}(4 + 1) = 5 \cdot 2^{n}$ and the bottom is $\frac{2^{n}}{2}$, so the value is $5 \cdot 2 = 10$. $5$ forgets the $2$ from the bottom, $\frac{5}{2}$ divides by it instead of multiplying, and $6$ takes the top factor as $2^{2} + 2$.`,
      },
      {
        question: r`For every integer $n$, the expression $\frac{4^{n+1} - 4^{n}}{4^{n-1}}$ equals the same constant. What is the constant?`,
        options: [r`$12$`, r`$3$`, r`$16$`, r`$\frac{3}{4}$`],
        correctAnswer: 0,
        explanation: r`The top is $4^{n}(4 - 1) = 3 \cdot 4^{n}$ and the bottom is $\frac{4^{n}}{4}$, so the value is $3 \cdot 4 = 12$. $3$ forgets the $4$ from the bottom, $\frac{3}{4}$ divides by it, and $16$ forgets the $-1$ in the top factor.`,
      },
      {
        question: r`For every integer $n$, what is the value of $\frac{3^{n+1} + 3^{n}}{3^{n+2}}$?`,
        options: [r`$36$`, r`$\frac{4}{9}$`, r`$4$`, r`$\frac{4}{3}$`],
        correctAnswer: 1,
        explanation: r`The top is $3^{n}(3 + 1) = 4 \cdot 3^{n}$ and the bottom is $9 \cdot 3^{n}$, so the value is $\frac{4}{9}$. $36$ multiplies by $9$ instead of dividing, $4$ ignores the $9$ from the bottom, and $\frac{4}{3}$ uses $3$ in place of $3^{2}$.`,
      },
      {
        question: r`For every integer $n$, what is the value of $\frac{10^{n+1} - 10^{n}}{10^{n-2}}$?`,
        options: [r`$900$`, r`$90$`, r`$9$`, r`$0.09$`],
        correctAnswer: 0,
        explanation: r`The top is $10^{n}(10 - 1) = 9 \cdot 10^{n}$ and the bottom is $\frac{10^{n}}{100}$, so the value is $9 \cdot 100 = 900$. $9$ forgets the $100$ from the bottom, $90$ uses $10$ instead of $10^{2}$, and $0.09$ divides by $100$.`,
      },
      {
        question: r`For every integer $n$, what is the value of $\frac{3^{n+3} - 3^{n+1}}{3^{n}}$?`,
        options: [r`$9$`, r`$24$`, r`$8$`, r`$72$`],
        correctAnswer: 1,
        explanation: r`The top is $3^{n}(3^{3} - 3) = 24 \cdot 3^{n}$, and dividing by $3^{n}$ leaves $24$. $9$ subtracts the exponents of the two top terms to get $3^{2}$, $8$ divides by an extra $3$, and $72$ multiplies by an extra $3$.`,
      },
      {
        question: r`For a certain integer $k$, $\frac{2^{n+k} + 2^{n}}{2^{n-1}} = 18$ for every integer $n$. What is the value of $k$?`,
        options: [r`$3$`, r`$8$`, r`$9$`, r`$4$`],
        correctAnswer: 0,
        explanation: r`The top is $2^{n}(2^{k} + 1)$ and the bottom is $\frac{2^{n}}{2}$, so $2(2^{k} + 1) = 18$, giving $2^{k} = 8$ and $k = 3$. $8$ is $2^{k}$, $9$ is $2^{k} + 1$, and $4$ comes from subtracting the $2$ from $18$ to get $2^{k} = 16$.`,
      },
    ],
  },
  [r`What is $8^{2/3}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the value of $27^{2/3}$?`,
        options: [r`$18$`, r`$9$`, r`$6$`, r`$3$`],
        correctAnswer: 1,
        explanation: r`Root first, then power: $\sqrt[3]{27} = 3$ and $3^{2} = 9$. $18$ multiplies $27$ by $\frac{2}{3}$, $6$ doubles the root instead of squaring it, and $3$ stops at the cube root.`,
      },
      {
        question: r`What is the value of $32^{3/5}$?`,
        options: [r`$2$`, r`$6$`, r`$4$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`The denominator is the root: $\sqrt[5]{32} = 2$, and the numerator is the power: $2^{3} = 8$. $2$ stops at the root, $6$ multiplies the root by $3$, and $4$ squares the root instead of cubing it.`,
      },
      {
        question: r`What is the value of $25^{3/2}$?`,
        options: [r`$125$`, r`$15$`, r`$75$`, r`$5$`],
        correctAnswer: 0,
        explanation: r`$\sqrt{25} = 5$ and $5^{3} = 125$. $15$ multiplies the root by $3$ instead of cubing, $75$ multiplies $25$ by $3$ and never takes the root, and $5$ stops at the root.`,
      },
      {
        question: r`What is the value of $4^{5/2}$?`,
        options: [r`$10$`, r`$20$`, r`$1024$`, r`$32$`],
        correctAnswer: 3,
        explanation: r`$\sqrt{4} = 2$ and $2^{5} = 32$. $10$ multiplies $4$ by $\frac{5}{2}$, $20$ multiplies $4$ by $5$, and $1024$ is $4^{5}$ with the square root never taken.`,
      },
      {
        question: r`A cube has a volume of $125$ cubic inches, so the area of one face is $125^{2/3}$ square inches. What is the area of one face, in square inches?`,
        options: [r`$25$`, r`$5$`, r`$10$`, r`$250$`],
        correctAnswer: 0,
        explanation: r`$\sqrt[3]{125} = 5$ is the edge, and $5^{2} = 25$ is the area of a face. $5$ stops at the cube root, $10$ doubles it instead of squaring, and $250$ doubles $125$ without taking any root.`,
      },
      {
        question: r`If $x^{3/4} = 8$ and $x > 0$, what is the value of $x$?`,
        options: [r`$6$`, r`$16$`, r`$4$`, r`$2$`],
        correctAnswer: 1,
        explanation: r`Raise both sides to the $\frac{4}{3}$ power: $x = 8^{4/3} = \left(\sqrt[3]{8}\right)^{4} = 2^{4} = 16$. Check: $16^{3/4} = 2^{3} = 8$. $6$ multiplies $8$ by $\frac{3}{4}$, $2$ stops at the cube root, and $4$ only squares it.`,
      },
    ],
  },
  [r`How do you simplify $\sqrt{50}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A student simplifies $\sqrt{48}$ by pulling out the largest perfect-square factor. What is the result?`,
        options: [r`$4\sqrt{3}$`, r`$16\sqrt{3}$`, r`$8\sqrt{6}$`, r`$2\sqrt{24}$`],
        correctAnswer: 0,
        explanation: r`The largest perfect-square factor of $48$ is $16$: $\sqrt{16 \cdot 3} = 4\sqrt{3}$. $16\sqrt{3}$ pulls out $16$ without taking its root, and $8\sqrt{6}$ and $2\sqrt{24}$ split $48$ into factors but take no root at all.`,
      },
      {
        question: r`The number $\sqrt{98}$ can be written as $k\sqrt{2}$, where $k$ is an integer. What is the value of $k$?`,
        options: [r`$49$`, r`$7$`, r`$14$`, r`$96$`],
        correctAnswer: 1,
        explanation: r`$\sqrt{98} = \sqrt{49 \cdot 2} = 7\sqrt{2}$, so $k = 7$. $49$ is the perfect-square factor before its root is taken, $14$ doubles the $7$, and $96$ subtracts $2$ from $98$.`,
      },
      {
        question: r`Fully simplified, $\sqrt{180}$ equals which of the following?`,
        options: [r`$36\sqrt{5}$`, r`$5\sqrt{6}$`, r`$18\sqrt{10}$`, r`$6\sqrt{5}$`],
        correctAnswer: 3,
        explanation: r`The largest perfect-square factor of $180$ is $36$: $\sqrt{36 \cdot 5} = 6\sqrt{5}$. $36\sqrt{5}$ does not take the root of $36$, $5\sqrt{6}$ swaps the numbers, and $18\sqrt{10}$ splits $180$ as $18 \cdot 10$ with no root taken.`,
      },
      {
        question: r`The hypotenuse $c$ of a right triangle with legs of $4$ and $8$ feet satisfies $c^{2} = 80$. What is $c$, in feet, in simplest radical form?`,
        options: [r`$16\sqrt{5}$`, r`$2\sqrt{10}$`, r`$4\sqrt{5}$`, r`$8\sqrt{10}$`],
        correctAnswer: 2,
        explanation: r`$c = \sqrt{80} = \sqrt{16 \cdot 5} = 4\sqrt{5}$. $16\sqrt{5}$ does not take the root of $16$, $8\sqrt{10}$ splits $80$ as $8 \cdot 10$ with no root taken, and $2\sqrt{10}$ is $\sqrt{40}$, from halving $80$.`,
      },
      {
        question: r`Each term of $\sqrt{12} + \sqrt{27}$ is simplified and the like terms are combined. What is the result?`,
        options: [r`$5\sqrt{3}$`, r`$13\sqrt{3}$`, r`$5\sqrt{6}$`, r`$\sqrt{39}$`],
        correctAnswer: 0,
        explanation: r`Simplify each: $\sqrt{4 \cdot 3} = 2\sqrt{3}$ and $\sqrt{9 \cdot 3} = 3\sqrt{3}$, which add to $5\sqrt{3}$. $13\sqrt{3}$ adds $4 + 9$ without taking roots, $5\sqrt{6}$ also adds the radicands, and $\sqrt{39}$ adds $12 + 27$ under one radical.`,
      },
      {
        question: r`If $\sqrt{n} = 3\sqrt{7}$, what is the value of $n$?`,
        options: [r`$21$`, r`$63$`, r`$147$`, r`$441$`],
        correctAnswer: 1,
        explanation: r`The $3$ outside came from a factor of $3^{2} = 9$ inside, so $n = 9 \cdot 7 = 63$. $21$ puts the $3$ back unsquared, $147$ squares the $7$ instead of the $3$, and $441$ squares both.`,
      },
    ],
  },
}
