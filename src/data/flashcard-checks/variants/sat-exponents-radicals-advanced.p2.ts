import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-exponents-radicals-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`An expression like $\left(\frac{125a^{-9}}{64b^{6}}\right)^{-2/3}$: what are the four steps, each with its own distractor?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Take $m > 0$ and $n > 0$. Once the negative outer exponent has been dealt with, $\left(\frac{8m^{-6}}{125n^{3}}\right)^{-2/3}$ becomes which fraction?`,
        options: [r`$\frac{25m^{4}n^{2}}{4}$`, r`$\frac{4m^{4}n^{2}}{25}$`, r`$\frac{25n^{2}}{4m^{4}}$`, r`$\frac{125m^{4}n^{2}}{8}$`],
        correctAnswer: 0,
        explanation: r`The negative outer exponent flips the fraction and $m^{-6}$ moves up as $m^{6}$, giving $\left(\frac{125m^{6}n^{3}}{8}\right)^{2/3} = \frac{25m^{4}n^{2}}{4}$, since $125^{2/3} = 25$ and $8^{2/3} = 4$. The version with $\frac{4}{25}$ never flipped the coefficients, the one with $m^{4}$ underneath left the negative exponent in place, and $\frac{125}{8}$ leaves the coefficients without the exponent applied.`,
      },
      {
        question: r`For positive $p$ and $q$, $\left(\frac{32p^{-10}}{243q^{5}}\right)^{-3/5} = c\,p^{6}q^{3}$ for a constant $c$. What is the value of $c$?`,
        options: [r`$\frac{8}{27}$`, r`$\frac{243}{32}$`, r`$\frac{27}{8}$`, r`$\frac{9}{4}$`],
        correctAnswer: 2,
        explanation: r`Flipping for the negative exponent puts $243$ over $32$, and the exponent $\frac{3}{5}$ means fifth root then cube: $243^{3/5} = 3^{3} = 27$ and $32^{3/5} = 2^{3} = 8$, so $c = \frac{27}{8}$. $\frac{8}{27}$ forgets to flip the coefficients, $\frac{243}{32}$ flips but never applies the exponent to them, and $\frac{9}{4}$ squares the fifth roots instead of cubing them.`,
      },
      {
        question: r`For $x > 0$, the expression $\left(\frac{x^{-2}}{16x^{6}}\right)^{-1/4}$ simplifies to which of the following?`,
        options: [r`$2x$`, r`$2x^{2}$`, r`$16x^{2}$`, r`$4x^{2}$`],
        correctAnswer: 1,
        explanation: r`Inside, $\frac{x^{-2}}{x^{6}} = x^{-8}$, so the fraction is $\frac{1}{16x^{8}}$; the exponent $-\frac{1}{4}$ flips it and takes a fourth root: $(16x^{8})^{1/4} = 2x^{2}$. $2x$ comes from combining the powers of $x$ as $x^{4}$ instead of $x^{8}$, $16x^{2}$ leaves the coefficient without the root, and $4x^{2}$ takes a square root of $16$ instead of a fourth root.`,
      },
      {
        question: r`What is the value of the numerical expression $\left(\frac{16}{625}\right)^{-3/4}$?`,
        options: [r`$\frac{8}{125}$`, r`$-\frac{125}{8}$`, r`$\frac{25}{4}$`, r`$\frac{125}{8}$`],
        correctAnswer: 3,
        explanation: r`The negative exponent flips the fraction to $\frac{625}{16}$; then take the fourth root ($\frac{5}{2}$) and cube it to get $\frac{125}{8}$. $\frac{8}{125}$ skips the flip, $-\frac{125}{8}$ treats a negative exponent as a negative sign, and $\frac{25}{4}$ uses the exponent $\frac{1}{2}$ instead of $\frac{3}{4}$.`,
      },
      {
        question: r`The numbers $a$ and $b$ are both greater than zero. Simplify $\left(\frac{a^{-4}}{4b^{6}}\right)^{-3/2}$ completely: which result is correct?`,
        options: [r`$\frac{a^{6}b^{9}}{8}$`, r`$\frac{8b^{9}}{a^{6}}$`, r`$8a^{6}b^{9}$`, r`$6a^{6}b^{9}$`],
        correctAnswer: 2,
        explanation: r`Flip the fraction and move $a^{-4}$ across the bar: $(4a^{4}b^{6})^{3/2}$. Then $4^{3/2} = 8$, $a^{4 \cdot 3/2} = a^{6}$ and $b^{6 \cdot 3/2} = b^{9}$, giving $8a^{6}b^{9}$. The form with $8$ underneath never flipped the coefficient, the form with $a^{6}$ underneath left the negative exponent where it was, and $6$ comes from multiplying $4$ by $\frac{3}{2}$.`,
      },
      {
        question: r`The numbers $c$ and $d$ are both greater than zero, and the denominator of the fraction carries a negative exponent. What does $\left(\frac{9c^{4}}{d^{-6}}\right)^{-3/2}$ simplify to?`,
        options: [r`$\frac{1}{27c^{6}d^{9}}$`, r`$27c^{6}d^{9}$`, r`$\frac{d^{9}}{27c^{6}}$`, r`$\frac{1}{9c^{6}d^{9}}$`],
        correctAnswer: 0,
        explanation: r`Dividing by $d^{-6}$ multiplies by $d^{6}$, so the inside is $9c^{4}d^{6}$; the exponent $-\frac{3}{2}$ gives $\frac{1}{9^{3/2}c^{6}d^{9}} = \frac{1}{27c^{6}d^{9}}$. $27c^{6}d^{9}$ ignores the negative sign of the outer exponent, the form with $d^{9}$ on top treats $d^{-6}$ as $d^{6}$ in the denominator, and the form with $9$ never applies the exponent to the coefficient.`,
      },
    ],
  },
  [r`You see a product and quotient of different roots of $x$, set equal to $x^{k}$.`]: {
    kind: 'calc',
    more: [
      {
        question: r`For $x > 0$, $\frac{\sqrt[3]{x^{2}} \cdot \sqrt[4]{x}}{\sqrt{x}} = x^{k}$. What is the value of $k$?`,
        options: [r`$\frac{17}{12}$`, r`$\frac{2}{5}$`, r`$\frac{1}{3}$`, r`$\frac{5}{12}$`],
        correctAnswer: 3,
        explanation: r`As exponents this is $\frac{2}{3} + \frac{1}{4} - \frac{1}{2} = \frac{8 + 3 - 6}{12} = \frac{5}{12}$. $\frac{17}{12}$ adds the exponent of the denominator instead of subtracting it, $\frac{2}{5}$ combines numerators and denominators separately, and $\frac{1}{3}$ multiplies the two top exponents and then divides by $\frac{1}{2}$.`,
      },
      {
        question: r`For every $x > 0$, $\frac{\sqrt{x} \cdot \sqrt[5]{x^{n}}}{\sqrt[10]{x^{3}}} = x$, where $n$ is a constant. What is the value of $n$?`,
        options: [r`$1$`, r`$4$`, r`$8$`, r`$5$`],
        correctAnswer: 1,
        explanation: r`The exponents must satisfy $\frac{1}{2} + \frac{n}{5} - \frac{3}{10} = 1$, so $\frac{n}{5} = \frac{4}{5}$ and $n = 4$. Adding $\frac{3}{10}$ instead of subtracting it gives $n = 1$, reading $\frac{n}{5} = \frac{8}{10}$ as $n = 8$ skips the last step, and $n = 5$ ignores the other two radicals.`,
      },
      {
        question: r`If $\frac{\sqrt[4]{8} \cdot \sqrt{2}}{\sqrt[8]{2}} = 2^{k}$, what is the value of $k$?`,
        options: [r`$\frac{9}{8}$`, r`$\frac{11}{8}$`, r`$\frac{5}{8}$`, r`$\frac{1}{4}$`],
        correctAnswer: 0,
        explanation: r`Since $8 = 2^{3}$, the exponents are $\frac{3}{4} + \frac{1}{2} - \frac{1}{8} = \frac{6 + 4 - 1}{8} = \frac{9}{8}$. $\frac{11}{8}$ adds the exponent of the divisor, $\frac{5}{8}$ treats $\sqrt[4]{8}$ as $2^{1/4}$, and $\frac{1}{4}$ multiplies the first two exponents instead of adding them.`,
      },
      {
        question: r`For $x > 0$, let $E = \frac{\sqrt{x} \cdot \sqrt[3]{x}}{\sqrt[6]{x}}$. What is the value of $E$ when $x = 27$?`,
        options: [r`$27$`, r`$3$`, r`$9$`, r`$18$`],
        correctAnswer: 2,
        explanation: r`The exponents combine to $\frac{1}{2} + \frac{1}{3} - \frac{1}{6} = \frac{2}{3}$, so $E = 27^{2/3} = 3^{2} = 9$. Adding the divisor's exponent gives $x^{1} = 27$, stopping at the cube root gives $3$, and $18$ multiplies $27$ by $\frac{2}{3}$ instead of raising it to that power.`,
      },
      {
        question: r`For $a > 0$, $\frac{\sqrt[3]{a^{2}} \cdot \sqrt{a^{3}}}{\sqrt[4]{a}} = a^{k}$. What is the value of $k$?`,
        options: [r`$\frac{29}{12}$`, r`$\frac{3}{4}$`, r`$\frac{11}{4}$`, r`$\frac{23}{12}$`],
        correctAnswer: 3,
        explanation: r`Write $\frac{2}{3} + \frac{3}{2} - \frac{1}{4} = \frac{8 + 18 - 3}{12} = \frac{23}{12}$. $\frac{29}{12}$ adds the exponent that should be subtracted, $\frac{3}{4}$ multiplies $\frac{2}{3}$ by $\frac{3}{2}$ before subtracting, and $\frac{11}{4}$ reads $\sqrt[3]{a^{2}}$ as $a^{3/2}$ with the fraction upside down.`,
      },
      {
        question: r`Solve the equation $\frac{\sqrt{x} \cdot \sqrt[4]{x}}{\sqrt[12]{x}} = 4$ for $x > 0$. Which number is the solution?`,
        options: [r`$64$`, r`$8$`, r`$6$`, r`$16$`],
        correctAnswer: 1,
        explanation: r`The left side is $x^{1/2 + 1/4 - 1/12} = x^{8/12} = x^{2/3}$, so $x = 4^{3/2} = 8$. $64$ cubes $4$ without taking the square root, $6$ multiplies $4$ by $\frac{3}{2}$, and $16$ uses only the factor $\sqrt{x} = 4$.`,
      },
    ],
  },
  [r`A nested radical, such as $\sqrt{5\sqrt[3]{5\sqrt{5}}}$, set equal to a single power.`]: {
    kind: 'calc',
    more: [
      {
        question: r`If $\sqrt[3]{7\sqrt{7\sqrt{7}}} = 7^{k}$, what is the value of $k$?`,
        options: [r`$\frac{3}{4}$`, r`$\frac{7}{12}$`, r`$\frac{7}{4}$`, r`$\frac{1}{12}$`],
        correctAnswer: 1,
        explanation: r`From the inside: $\frac{1}{2}$, add $1$ to get $\frac{3}{2}$, halve to $\frac{3}{4}$, add $1$ to get $\frac{7}{4}$, then divide by $3$ for $\frac{7}{12}$. $\frac{3}{4}$ and $\frac{7}{4}$ are exponents from the middle of the work, and $\frac{1}{12}$ only multiplies the root indexes and never adds $1$ for the factors of $7$.`,
      },
      {
        question: r`For $x > 0$, $\sqrt[4]{x\sqrt[3]{x^{2}}} = x^{k}$. What is the value of $k$?`,
        options: [r`$\frac{5}{3}$`, r`$\frac{1}{6}$`, r`$\frac{11}{12}$`, r`$\frac{5}{12}$`],
        correctAnswer: 3,
        explanation: r`The inner radical is $x^{2/3}$; multiplying by $x$ gives $x^{5/3}$, and the fourth root divides by $4$: $\frac{5}{12}$. $\frac{5}{3}$ stops before the outer root, $\frac{1}{6}$ forgets to add $1$ for the factor $x$, and $\frac{11}{12}$ adds $\frac{1}{4}$ to $\frac{2}{3}$ instead of working layer by layer.`,
      },
      {
        question: r`The nested radical $\sqrt{a\sqrt[3]{a}}$ equals $9$ for one number $a > 0$. Which number is it?`,
        options: [r`$81$`, r`$729$`, r`$27$`, r`$6$`],
        correctAnswer: 2,
        explanation: r`Inside out: $a^{1/3}$, times $a$ is $a^{4/3}$, and the square root gives $a^{2/3} = 9$, so $a = 9^{3/2} = 27$. $81$ uses only the outer square root, $729$ uses only the exponent $\frac{1}{3}$, and $6$ multiplies $9$ by $\frac{2}{3}$.`,
      },
      {
        question: r`If $\sqrt{2\sqrt[3]{4}} = 2^{k}$, what is the value of $k$?`,
        options: [r`$\frac{5}{6}$`, r`$\frac{2}{3}$`, r`$\frac{5}{3}$`, r`$\frac{1}{3}$`],
        correctAnswer: 0,
        explanation: r`Since $4 = 2^{2}$, the inner root is $2^{2/3}$; multiplying by $2$ gives $2^{5/3}$ and the square root halves it to $\frac{5}{6}$. $\frac{2}{3}$ treats the $4$ as a $2$, $\frac{5}{3}$ leaves the outer root undone, and $\frac{1}{3}$ never adds $1$ for the factor of $2$.`,
      },
      {
        question: r`For $x > 0$, $\sqrt{x^{3}\sqrt{x}} = x^{k}$. What is the value of $k$?`,
        options: [r`$\frac{7}{2}$`, r`$\frac{7}{4}$`, r`$\frac{3}{4}$`, r`$\frac{13}{4}$`],
        correctAnswer: 1,
        explanation: r`The inner radical is $x^{1/2}$; multiplying by $x^{3}$ adds $3$ to give $x^{7/2}$, and the outer square root halves it: $\frac{7}{4}$. $\frac{7}{2}$ is the exponent before the outer root, $\frac{3}{4}$ multiplies $3$ by the two halves, and $\frac{13}{4}$ applies the outer root to $\sqrt{x}$ only.`,
      },
      {
        question: r`If $\sqrt{3\sqrt{3\sqrt{3\sqrt{3}}}} = 3^{k}$, what is the value of $k$?`,
        options: [r`$\frac{7}{8}$`, r`$\frac{15}{8}$`, r`$\frac{15}{16}$`, r`$\frac{1}{16}$`],
        correctAnswer: 2,
        explanation: r`There are four layers: $\frac{1}{2} \to \frac{3}{2} \to \frac{3}{4} \to \frac{7}{4} \to \frac{7}{8} \to \frac{15}{8} \to \frac{15}{16}$, adding $1$ and then halving each time. $\frac{7}{8}$ stops one layer early, $\frac{15}{8}$ skips the outermost root, and $\frac{1}{16}$ halves four times without ever adding $1$.`,
      },
    ],
  },
  [r`A cube root (or higher root) of a product of a number and variables, to be written in simplest radical form`]: {
    kind: 'calc',
    more: [
      {
        question: r`Take $x > 0$ and $y > 0$. After each perfect cube is pulled out of $\sqrt[3]{135x^{5}y^{9}}$, what is the result?`,
        options: [r`$3x^{2}y^{4}\sqrt[3]{15xy}$`, r`$9xy^{3}\sqrt[3]{15x^{2}}$`, r`$3xy^{3}\sqrt[3]{5x^{2}}$`, r`$27xy^{3}\sqrt[3]{5x^{2}}$`],
        correctAnswer: 2,
        explanation: r`Split into cubes: $135 = 27 \cdot 5$, $x^{5} = x^{3} \cdot x^{2}$ and $y^{9} = (y^{3})^{3}$, so the result is $3xy^{3}\sqrt[3]{5x^{2}}$. The form with $x^{2}y^{4}$ outside takes exponents out in pairs as if the index were $2$, the form with $9$ splits $135$ as $9 \cdot 15$, and the form with $27$ brings out $27$ without taking its cube root.`,
      },
      {
        question: r`The index of the radical $\sqrt[4]{48a^{9}b^{6}}$ is $4$, and $a$ and $b$ are greater than zero. What is the expression after each perfect fourth power is pulled out?`,
        options: [r`$2a^{2}b\sqrt[4]{3ab^{2}}$`, r`$4a^{4}b^{3}\sqrt[4]{3a}$`, r`$4a^{2}b\sqrt[4]{3ab^{2}}$`, r`$16a^{2}b\sqrt[4]{3ab^{2}}$`],
        correctAnswer: 0,
        explanation: r`For a fourth root, $48 = 16 \cdot 3$ with $\sqrt[4]{16} = 2$, $a^{9} = a^{8} \cdot a$ and $b^{6} = b^{4} \cdot b^{2}$, giving $2a^{2}b\sqrt[4]{3ab^{2}}$. The form with $a^{4}b^{3}$ treats the index as $2$, the form with $4$ outside takes a square root of $16$, and the form with $16$ outside takes no root of it at all.`,
      },
      {
        question: r`For $m > 0$, $\sqrt[3]{72m^{7}}$ is written in simplest radical form. Which expression remains under the cube root?`,
        options: [r`$2m$`, r`$72m$`, r`$9m^{4}$`, r`$9m$`],
        correctAnswer: 3,
        explanation: r`Write $72 = 8 \cdot 9$ and $m^{7} = m^{6} \cdot m$, so $\sqrt[3]{72m^{7}} = 2m^{2}\sqrt[3]{9m}$ and $9m$ stays inside. $2m$ comes from the square-root split $72 = 36 \cdot 2$, $72m$ never splits the number, and $9m^{4}$ takes out only one group of three from $m^{7}$ when two groups can leave.`,
      },
      {
        question: r`A cube has a volume of $2000$ cubic centimeters. What is the length of one edge, in centimeters, in simplest radical form?`,
        options: [r`$20\sqrt[3]{5}$`, r`$10\sqrt[3]{2}$`, r`$10\sqrt[3]{20}$`, r`$100\sqrt[3]{2}$`],
        correctAnswer: 1,
        explanation: r`The edge is $\sqrt[3]{2000}$, and $2000 = 1000 \cdot 2$ with $\sqrt[3]{1000} = 10$, so the edge is $10\sqrt[3]{2}$. $20\sqrt[3]{5}$ uses the square-root split $400 \cdot 5$, $10\sqrt[3]{20}$ uses $100 \cdot 20$ as if $100$ were a perfect cube, and $100\sqrt[3]{2}$ does not take the cube root of $1000$ correctly.`,
      },
      {
        question: r`For $x > 0$, the expression $2x^{2}\sqrt[3]{5x}$ came from pulling the perfect cubes out of a single cube root. What was the original radical?`,
        options: [r`$\sqrt[3]{40x^{7}}$`, r`$\sqrt[3]{20x^{5}}$`, r`$\sqrt[3]{10x^{7}}$`, r`$\sqrt[3]{40x^{6}}$`],
        correctAnswer: 0,
        explanation: r`Going back under a cube root, the outside factor is cubed: $(2x^{2})^{3} = 8x^{6}$, and $8x^{6} \cdot 5x = 40x^{7}$. $\sqrt[3]{20x^{5}}$ squares the outside factor as if the index were $2$, $\sqrt[3]{10x^{7}}$ does not cube the $2$, and $\sqrt[3]{40x^{6}}$ adds the exponents $2 + 3$ instead of multiplying them.`,
      },
      {
        question: r`Assume $x > 0$. Two cube roots are multiplied: $\sqrt[3]{4x^{2}} \cdot \sqrt[3]{6x^{2}}$. What is the product after each perfect cube is pulled out?`,
        options: [r`$2x^{2}\sqrt[3]{6}$`, r`$2x\sqrt[3]{6x}$`, r`$8x\sqrt[3]{3x}$`, r`$2x\sqrt[3]{3x}$`],
        correctAnswer: 3,
        explanation: r`The product is $\sqrt[3]{24x^{4}}$, and $24 = 8 \cdot 3$, $x^{4} = x^{3} \cdot x$, so it equals $2x\sqrt[3]{3x}$. $2x^{2}\sqrt[3]{6}$ splits $24$ as $4 \cdot 6$ and halves the exponent as for a square root, $2x\sqrt[3]{6x}$ leaves the wrong number inside, and $8x\sqrt[3]{3x}$ brings out $8$ without taking its cube root.`,
      },
    ],
  },
  [r`After rationalizing with a conjugate, what is the most-missed step?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The fraction $\frac{10}{\sqrt{7} - \sqrt{2}}$ is rewritten so that no radical is left in its denominator. What is the result?`,
        options: [r`$2\sqrt{7} + 2\sqrt{2}$`, r`$10\sqrt{7} + 10\sqrt{2}$`, r`$2\sqrt{7} + 10\sqrt{2}$`, r`$\frac{10\sqrt{7} + 10\sqrt{2}}{9}$`],
        correctAnswer: 0,
        explanation: r`Multiplying top and bottom by $\sqrt{7} + \sqrt{2}$ gives $\frac{10(\sqrt{7} + \sqrt{2})}{7 - 2}$, and dividing BOTH terms by $5$ leaves $2\sqrt{7} + 2\sqrt{2}$. The form with two $10$s is the un-divided numerator, the mixed form divides only one term, and the form over $9$ adds $7 + 2$ in the denominator instead of subtracting.`,
      },
      {
        question: r`Rationalizing the denominator of $\frac{8}{3 + \sqrt{5}}$ produces which expression?`,
        options: [r`$24 - 8\sqrt{5}$`, r`$6 - 8\sqrt{5}$`, r`$\frac{12 - 4\sqrt{5}}{7}$`, r`$6 - 2\sqrt{5}$`],
        correctAnswer: 3,
        explanation: r`Multiply by $3 - \sqrt{5}$: the denominator is $9 - 5 = 4$, so $\frac{8(3 - \sqrt{5})}{4} = 6 - 2\sqrt{5}$. $24 - 8\sqrt{5}$ is the numerator before dividing, $6 - 8\sqrt{5}$ divides only the first term, and the fraction over $7$ uses $9 + 5 = 14$ for the denominator.`,
      },
      {
        question: r`The expression $\frac{14}{\sqrt{11} - 2}$ can be written as $a\sqrt{11} + b$, where $a$ and $b$ are integers. What is the value of $a + b$?`,
        options: [r`$42$`, r`$6$`, r`$30$`, r`$18$`],
        correctAnswer: 1,
        explanation: r`Multiplying by $\sqrt{11} + 2$ gives $\frac{14\sqrt{11} + 28}{11 - 4}$, and dividing the whole numerator by $7$ gives $2\sqrt{11} + 4$, so $a + b = 6$. $42$ uses the un-divided numerator ($14 + 28$), while $30$ and $18$ each divide only one of the two terms.`,
      },
      {
        question: r`The top and bottom of $\frac{6}{2\sqrt{3} - 3}$ are multiplied by the conjugate of the bottom, and the result is simplified fully. What is it?`,
        options: [r`$12\sqrt{3} + 18$`, r`$4\sqrt{3} + 18$`, r`$4\sqrt{3} + 6$`, r`$\frac{4\sqrt{3} + 6}{7}$`],
        correctAnswer: 2,
        explanation: r`The conjugate is $2\sqrt{3} + 3$ and the denominator becomes $(2\sqrt{3})^{2} - 3^{2} = 12 - 9 = 3$, so $\frac{6(2\sqrt{3} + 3)}{3} = 4\sqrt{3} + 6$. $12\sqrt{3} + 18$ is the numerator before dividing by $3$, $4\sqrt{3} + 18$ divides only the radical term, and the form over $7$ comes from adding $12 + 9 = 21$.`,
      },
      {
        question: r`The numerator of $\frac{\sqrt{6}}{\sqrt{6} - 2}$ is itself a radical. What does the fraction become after its denominator is rationalized?`,
        options: [r`$6 + 2\sqrt{6}$`, r`$3 + \sqrt{6}$`, r`$3 + 2\sqrt{6}$`, r`$\frac{3 + \sqrt{6}}{5}$`],
        correctAnswer: 1,
        explanation: r`Multiply by $\sqrt{6} + 2$: the numerator is $6 + 2\sqrt{6}$ and the denominator is $6 - 4 = 2$, so the result is $3 + \sqrt{6}$. $6 + 2\sqrt{6}$ is not divided at all, $3 + 2\sqrt{6}$ divides only the $6$, and the form over $5$ uses $6 + 4 = 10$ as the denominator.`,
      },
      {
        question: r`Rationalizing the denominator of $\frac{4}{1 - \sqrt{3}}$ produces which expression?`,
        options: [r`$-2 - 2\sqrt{3}$`, r`$2 + 2\sqrt{3}$`, r`$1 + \sqrt{3}$`, r`$4 + 4\sqrt{3}$`],
        correctAnswer: 0,
        explanation: r`Multiply by $1 + \sqrt{3}$: the denominator is $1 - 3 = -2$, so $\frac{4 + 4\sqrt{3}}{-2} = -2 - 2\sqrt{3}$. $2 + 2\sqrt{3}$ loses the negative sign of the difference, $1 + \sqrt{3}$ adds $1 + 3 = 4$ in the denominator, and $4 + 4\sqrt{3}$ is the un-divided numerator.`,
      },
    ],
  },
  [r`A difference (or sum) of two fractions whose denominators are conjugates, such as $\frac{1}{\sqrt{10} - 3}$ and $\frac{1}{\sqrt{10} + 3}$`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the value of $\frac{6}{\sqrt{7} - 2} - \frac{6}{\sqrt{7} + 2}$?`,
        options: [r`$0$`, r`$4\sqrt{7}$`, r`$24$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`Each denominator rationalizes to $7 - 4 = 3$, so the fractions are $2\sqrt{7} + 4$ and $2\sqrt{7} - 4$; their difference is $8$. $0$ assumes the two fractions are equal, $4\sqrt{7}$ is their sum, and $24$ forgets to divide by the $3$ from the denominator.`,
      },
      {
        question: r`What is the value of $\frac{1}{2 - \sqrt{3}} + \frac{1}{2 + \sqrt{3}}$?`,
        options: [r`$2\sqrt{3}$`, r`$0$`, r`$4$`, r`$\frac{4}{7}$`],
        correctAnswer: 2,
        explanation: r`Each denominator becomes $4 - 3 = 1$, so the fractions are $2 + \sqrt{3}$ and $2 - \sqrt{3}$, and their sum is $4$. $2\sqrt{3}$ is the difference of the two, $0$ treats them as cancelling, and $\frac{4}{7}$ uses $4 + 3$ for the denominator.`,
      },
      {
        question: r`A constant $k$ satisfies $\frac{k}{\sqrt{11} - 2} - \frac{k}{\sqrt{11} + 2} = 12$. What is the value of $k$?`,
        options: [r`$21$`, r`$3$`, r`$84$`, r`$45$`],
        correctAnswer: 0,
        explanation: r`Rationalizing gives $\frac{k(\sqrt{11} + 2)}{7} - \frac{k(\sqrt{11} - 2)}{7} = \frac{4k}{7}$, so $4k = 84$ and $k = 21$. $3$ forgets the $7$ in the denominator, $84$ stops at the value of $4k$, and $45$ uses $11 + 4 = 15$ for the denominator.`,
      },
      {
        question: r`What is the value of $\frac{5}{\sqrt{6} - 1} - \frac{5}{\sqrt{6} + 1}$?`,
        options: [r`$0$`, r`$2$`, r`$2\sqrt{6}$`, r`$10$`],
        correctAnswer: 1,
        explanation: r`Each denominator becomes $6 - 1 = 5$, which cancels the $5$ on top, leaving $(\sqrt{6} + 1) - (\sqrt{6} - 1) = 2$. $0$ assumes the fractions are equal, $2\sqrt{6}$ adds them instead of subtracting, and $10$ never divides by the $5$.`,
      },
      {
        question: r`What is the value of $\frac{2}{\sqrt{17} + 4} - \frac{2}{\sqrt{17} - 4}$?`,
        options: [r`$16$`, r`$0$`, r`$-16$`, r`$4\sqrt{17}$`],
        correctAnswer: 2,
        explanation: r`Each denominator becomes $17 - 16 = 1$, so the expression is $2(\sqrt{17} - 4) - 2(\sqrt{17} + 4) = -16$. $16$ subtracts in the opposite order, $0$ assumes the fractions are equal, and $4\sqrt{17}$ is the sum rather than the difference.`,
      },
      {
        question: r`What is the value of $\frac{3}{5 - \sqrt{22}} + \frac{3}{5 + \sqrt{22}}$?`,
        options: [r`$2\sqrt{22}$`, r`$30$`, r`$0$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`Each denominator becomes $25 - 22 = 3$, cancelling the $3$ on top, so the sum is $(5 + \sqrt{22}) + (5 - \sqrt{22}) = 10$. $2\sqrt{22}$ subtracts instead of adding, $30$ leaves out the division by $3$, and $0$ treats the two fractions as cancelling.`,
      },
    ],
  },
  [r`A sum of radicals with different radicands, sometimes divided by another radical`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the value of $\frac{\sqrt{75} + \sqrt{27} - \sqrt{12}}{\sqrt{3}}$?`,
        options: [r`$\sqrt{30}$`, r`$6$`, r`$30$`, r`$6\sqrt{3}$`],
        correctAnswer: 1,
        explanation: r`Simplify first: $5\sqrt{3} + 3\sqrt{3} - 2\sqrt{3} = 6\sqrt{3}$, and dividing by $\sqrt{3}$ leaves $6$. $\sqrt{30}$ combines the radicands under one sign ($75 + 27 - 12 = 90$, then $90 \div 3$), $30$ is that same answer with the radical dropped, and $6\sqrt{3}$ forgets the division.`,
      },
      {
        question: r`Which of the following is equal to $\sqrt{45} + \sqrt{20} - \sqrt{5}$?`,
        options: [r`$4\sqrt{5}$`, r`$\sqrt{60}$`, r`$60$`, r`$6\sqrt{5}$`],
        correctAnswer: 0,
        explanation: r`With a common radicand, $3\sqrt{5} + 2\sqrt{5} - \sqrt{5} = 4\sqrt{5}$. $\sqrt{60}$ adds and subtracts the radicands under one sign, which is not a legal move, $60$ drops the radical from that result, and $6\sqrt{5}$ adds the last term instead of subtracting it.`,
      },
      {
        question: r`What is the value of $\frac{\sqrt{80} + \sqrt{45}}{\sqrt{5}}$?`,
        options: [r`$5$`, r`$25$`, r`$7$`, r`$7\sqrt{5}$`],
        correctAnswer: 2,
        explanation: r`$\sqrt{80} = 4\sqrt{5}$ and $\sqrt{45} = 3\sqrt{5}$, so the numerator is $7\sqrt{5}$ and the quotient is $7$. Adding under one radical gives $\sqrt{125 \div 5} = 5$, $25$ is that illegal result without the root, and $7\sqrt{5}$ leaves out the division.`,
      },
      {
        question: r`If $\sqrt{18} + \sqrt{50} + \sqrt{2} = k\sqrt{2}$, what is the value of $k$?`,
        options: [r`$8$`, r`$35$`, r`$\sqrt{35}$`, r`$9$`],
        correctAnswer: 3,
        explanation: r`$\sqrt{18} = 3\sqrt{2}$ and $\sqrt{50} = 5\sqrt{2}$, and the last term counts as $1\sqrt{2}$, so $k = 3 + 5 + 1 = 9$. $8$ leaves out the lone $\sqrt{2}$, $\sqrt{35}$ comes from writing the sum as $\sqrt{70}$, and $35$ is that value with the radical dropped.`,
      },
      {
        question: r`A triangle has sides of length $\sqrt{8}$, $\sqrt{18}$ and $\sqrt{32}$ centimeters. What is its perimeter, in centimeters?`,
        options: [r`$\sqrt{58}$`, r`$58$`, r`$9$`, r`$9\sqrt{2}$`],
        correctAnswer: 3,
        explanation: r`The sides are $2\sqrt{2}$, $3\sqrt{2}$ and $4\sqrt{2}$, so the perimeter is $9\sqrt{2}$. $\sqrt{58}$ adds the radicands under one sign, $58$ drops the radical from that, and $9$ adds the coefficients but loses the $\sqrt{2}$.`,
      },
      {
        question: r`What is the value of $\frac{\sqrt{150} - \sqrt{24}}{\sqrt{6}}$?`,
        options: [r`$\sqrt{21}$`, r`$3$`, r`$21$`, r`$3\sqrt{6}$`],
        correctAnswer: 1,
        explanation: r`$\sqrt{150} = 5\sqrt{6}$ and $\sqrt{24} = 2\sqrt{6}$, so the numerator is $3\sqrt{6}$ and dividing by $\sqrt{6}$ gives $3$. $\sqrt{21}$ subtracts under one radical ($126 \div 6$), $21$ is that answer without the root, and $3\sqrt{6}$ stops before dividing.`,
      },
    ],
  },
  [r`The most common wrong answer in this entire topic: what is it, and what is the countermeasure?`]: {
    kind: 'calc',
    more: [
      {
        question: r`If $2^{x + 1} = 32$, what is the value of $3x$?`,
        options: [r`$4$`, r`$5$`, r`$12$`, r`$15$`],
        correctAnswer: 2,
        explanation: r`$32 = 2^{5}$, so $x + 1 = 5$, $x = 4$, and the requested quantity is $3x = 12$. $4$ is $x$ itself and $5$ is $x + 1$, both true intermediate values that were not asked for, and $15$ triples $5$ instead of $x$.`,
      },
      {
        question: r`If $\sqrt{x - 3} = 5$, what is the value of $x + 3$?`,
        options: [r`$28$`, r`$31$`, r`$25$`, r`$11$`],
        correctAnswer: 1,
        explanation: r`Squaring gives $x - 3 = 25$, so $x = 28$ and $x + 3 = 31$. $28$ is $x$ and $25$ is $x - 3$: correct values, but not the one requested. $11$ comes from not squaring the $5$ ($x = 8$).`,
      },
      {
        question: r`Suppose $x^{2/3} = 9$ with $x > 0$. The quantity requested is $x - 7$: what does it equal?`,
        options: [r`$27$`, r`$3$`, r`$74$`, r`$20$`],
        correctAnswer: 3,
        explanation: r`Raise both sides to the $\frac{3}{2}$ power: $x = 9^{3/2} = 27$, so $x - 7 = 20$. $27$ is $x$, the value found on the way, $3$ is $x^{1/3}$, and $74$ squares $9$ to get $81$ before subtracting $7$.`,
      },
      {
        question: r`If $\sqrt{2x} = 8$, what is the value of $\frac{x}{4}$?`,
        options: [r`$8$`, r`$32$`, r`$64$`, r`$16$`],
        correctAnswer: 0,
        explanation: r`Squaring gives $2x = 64$, so $x = 32$ and $\frac{x}{4} = 8$. $64$ is the value of $2x$ and $32$ is the value of $x$: both are genuine steps but neither is the quantity requested. $16$ divides $x$ by $2$ instead of $4$.`,
      },
      {
        question: r`If $\left(2^{a}\right)^{3} = 2^{12}$ and $b = 2^{a}$, what is the value of $b$?`,
        options: [r`$16$`, r`$4$`, r`$512$`, r`$8$`],
        correctAnswer: 0,
        explanation: r`$3a = 12$ gives $a = 4$, and the requested value is $b = 2^{4} = 16$. $4$ is $a$, the intermediate value, $512$ comes from subtracting exponents to get $a = 9$, and $8$ doubles $a$ instead of raising $2$ to the power $a$.`,
      },
      {
        question: r`Given $x > 0$ and $x^{-1/2} = \frac{1}{5}$, find $2x$, which is twice the number $x$.`,
        options: [r`$25$`, r`$5$`, r`$50$`, r`$10$`],
        correctAnswer: 2,
        explanation: r`$x^{-1/2} = \frac{1}{5}$ means $\sqrt{x} = 5$, so $x = 25$ and $2x = 50$. $25$ is $x$ and $5$ is $\sqrt{x}$, both intermediate values planted as choices, and $10$ doubles $\sqrt{x}$ instead of $x$.`,
      },
    ],
  },
  [r`A scientific-notation item converts a rate per day to a rate per second, or meters to kilometers.`]: {
    kind: 'calc',
    more: [
      {
        question: r`A pump moves $7.2 \times 10^{6}$ liters of water each hour at a constant rate. One hour is $3.6 \times 10^{3}$ seconds. What is the rate in liters per SECOND?`,
        options: [r`$2.0 \times 10^{3}$`, r`$1.2 \times 10^{5}$`, r`$2.6 \times 10^{10}$`, r`$2.0 \times 10^{9}$`],
        correctAnswer: 0,
        explanation: r`Divide: $\frac{7.2 \times 10^{6}}{3.6 \times 10^{3}} = 2.0 \times 10^{3}$ liters per second. $1.2 \times 10^{5}$ is the rate per minute, $2.6 \times 10^{10}$ multiplies by the number of seconds instead of dividing, and $2.0 \times 10^{9}$ adds the exponents when dividing.`,
      },
      {
        question: r`A satellite travels at a constant $7.5 \times 10^{3}$ meters per second. How many KILOMETERS does it travel in $4.0 \times 10^{3}$ seconds?`,
        options: [r`$3.0 \times 10^{7}$`, r`$3.0 \times 10^{10}$`, r`$3.0 \times 10^{4}$`, r`$3.0 \times 10^{5}$`],
        correctAnswer: 2,
        explanation: r`The distance is $(7.5 \times 10^{3})(4.0 \times 10^{3}) = 3.0 \times 10^{7}$ meters, and dividing by $10^{3}$ gives $3.0 \times 10^{4}$ kilometers. $3.0 \times 10^{7}$ is the un-converted count of meters, $3.0 \times 10^{10}$ multiplies by $10^{3}$ instead of dividing, and $3.0 \times 10^{5}$ uses $100$ meters per kilometer.`,
      },
      {
        question: r`A factory uses $2.16 \times 10^{9}$ joules of energy each day at a constant rate. One day is $8.64 \times 10^{4}$ seconds. What is the rate in joules per SECOND?`,
        options: [r`$1.5 \times 10^{6}$`, r`$2.5 \times 10^{4}$`, r`$9.0 \times 10^{7}$`, r`$2.5 \times 10^{13}$`],
        correctAnswer: 1,
        explanation: r`$\frac{2.16 \times 10^{9}}{8.64 \times 10^{4}} = 0.25 \times 10^{5} = 2.5 \times 10^{4}$ joules per second. $1.5 \times 10^{6}$ is the rate per minute and $9.0 \times 10^{7}$ is the rate per hour, both planted, and $2.5 \times 10^{13}$ adds the exponents instead of subtracting them.`,
      },
      {
        question: r`A sensor records $2.5 \times 10^{3}$ readings every second without stopping. One day is $8.64 \times 10^{4}$ seconds. How many readings does it record per DAY?`,
        options: [r`$9.0 \times 10^{6}$`, r`$1.5 \times 10^{5}$`, r`$2.9 \times 10^{-2}$`, r`$2.16 \times 10^{8}$`],
        correctAnswer: 3,
        explanation: r`Going from per second to per day multiplies: $(2.5 \times 10^{3})(8.64 \times 10^{4}) = 21.6 \times 10^{7} = 2.16 \times 10^{8}$. $9.0 \times 10^{6}$ is the count per hour, $1.5 \times 10^{5}$ is the count per minute, and $2.9 \times 10^{-2}$ divides by the seconds in a day instead of multiplying.`,
      },
      {
        question: r`A printer deposits $9.0 \times 10^{5}$ droplets of ink each minute at a constant rate. How many droplets does it deposit per SECOND?`,
        options: [r`$5.4 \times 10^{7}$`, r`$1.5 \times 10^{4}$`, r`$2.5 \times 10^{2}$`, r`$1.5 \times 10^{6}$`],
        correctAnswer: 1,
        explanation: r`One minute is $60$ seconds, so the rate is $\frac{9.0 \times 10^{5}}{60} = 1.5 \times 10^{4}$ per second. $5.4 \times 10^{7}$ multiplies by $60$ (the per-hour value), $2.5 \times 10^{2}$ divides by $3600$ as if the rate were per hour, and $1.5 \times 10^{6}$ moves the exponent the wrong way.`,
      },
      {
        question: r`A glacier advances $1.2 \times 10^{-2}$ kilometers each day at a constant rate. One day is $24$ hours. What is its rate in METERS per HOUR?`,
        options: [r`$5.0 \times 10^{-4}$`, r`$1.2 \times 10^{1}$`, r`$2.9 \times 10^{2}$`, r`$5.0 \times 10^{-1}$`],
        correctAnswer: 3,
        explanation: r`Convert first: $1.2 \times 10^{-2}$ kilometers is $12$ meters per day, and $12 \div 24 = 0.5 = 5.0 \times 10^{-1}$ meters per hour. $5.0 \times 10^{-4}$ is the rate in kilometers per hour, $1.2 \times 10^{1}$ is meters per day, and $2.9 \times 10^{2}$ multiplies by $24$ instead of dividing.`,
      },
    ],
  },
  [r`How many tiny objects make up a larger mass, when the two masses are given in DIFFERENT units`]: {
    kind: 'calc',
    more: [
      {
        question: r`One grain of sand has a mass of $3 \times 10^{-4}$ grams. How many such grains have a combined mass of $6$ kilograms?`,
        options: [r`$2 \times 10^{4}$`, r`$2 \times 10^{1}$`, r`$2 \times 10^{-1}$`, r`$2 \times 10^{7}$`],
        correctAnswer: 3,
        explanation: r`$6$ kilograms is $6 \times 10^{3}$ grams, and $\frac{6 \times 10^{3}}{3 \times 10^{-4}} = 2 \times 10^{7}$, because dividing by $10^{-4}$ adds $4$ to the exponent. $2 \times 10^{4}$ skips the conversion, $2 \times 10^{1}$ converts in the wrong direction ($6 \times 10^{-3}$), and $2 \times 10^{-1}$ subtracts $4$ from the exponent.`,
      },
      {
        question: r`One pollen grain has a mass of $2.5 \times 10^{-5}$ milligrams. How many such grains are in a sample with a mass of $1$ gram?`,
        options: [r`$4 \times 10^{7}$`, r`$4 \times 10^{4}$`, r`$4 \times 10^{1}$`, r`$2.5 \times 10^{-2}$`],
        correctAnswer: 0,
        explanation: r`$1$ gram is $10^{3}$ milligrams, and $\frac{10^{3}}{2.5 \times 10^{-5}} = 0.4 \times 10^{8} = 4 \times 10^{7}$. $4 \times 10^{4}$ divides $1$ by the grain mass with no conversion, $4 \times 10^{1}$ converts the gram to $10^{-3}$ milligrams, and $2.5 \times 10^{-2}$ multiplies the two masses.`,
      },
      {
        question: r`A shipment of $8 \times 10^{9}$ identical glass beads has a total mass of $2$ kilograms. What is the mass of one bead, in GRAMS?`,
        options: [r`$2.5 \times 10^{-10}$`, r`$2.5 \times 10^{-13}$`, r`$2.5 \times 10^{-7}$`, r`$4 \times 10^{6}$`],
        correctAnswer: 2,
        explanation: r`$2$ kilograms is $2 \times 10^{3}$ grams, and $\frac{2 \times 10^{3}}{8 \times 10^{9}} = 0.25 \times 10^{-6} = 2.5 \times 10^{-7}$ grams. $2.5 \times 10^{-10}$ leaves the mass in kilograms, $2.5 \times 10^{-13}$ converts the wrong way, and $4 \times 10^{6}$ divides the number of beads by the mass.`,
      },
      {
        question: r`One mist droplet has a mass of $5 \times 10^{-6}$ grams. What is the total mass, in KILOGRAMS, of $3 \times 10^{10}$ such droplets?`,
        options: [r`$1.5 \times 10^{5}$`, r`$1.5 \times 10^{2}$`, r`$1.5 \times 10^{8}$`, r`$6 \times 10^{15}$`],
        correctAnswer: 1,
        explanation: r`The total is $(5 \times 10^{-6})(3 \times 10^{10}) = 1.5 \times 10^{5}$ grams, and dividing by $10^{3}$ gives $1.5 \times 10^{2}$ kilograms. $1.5 \times 10^{5}$ is the un-converted mass in grams, $1.5 \times 10^{8}$ multiplies by $10^{3}$ instead of dividing, and $6 \times 10^{15}$ divides the count by the droplet mass.`,
      },
      {
        question: r`Each tablet contains $2 \times 10^{-2}$ milligrams of an active ingredient. How many tablets can be made from $5$ grams of the ingredient?`,
        options: [r`$2.5 \times 10^{2}$`, r`$2.5 \times 10^{-1}$`, r`$2.5 \times 10^{5}$`, r`$1 \times 10^{2}$`],
        correctAnswer: 2,
        explanation: r`$5$ grams is $5 \times 10^{3}$ milligrams, and $\frac{5 \times 10^{3}}{2 \times 10^{-2}} = 2.5 \times 10^{5}$ tablets. $2.5 \times 10^{2}$ divides with no conversion, $2.5 \times 10^{-1}$ converts grams to milligrams in the wrong direction, and $1 \times 10^{2}$ multiplies the two masses.`,
      },
      {
        question: r`One seed has a mass of $4 \times 10^{-3}$ grams. How many such seeds are in a bag whose contents have a mass of $1.2$ kilograms?`,
        options: [r`$3 \times 10^{5}$`, r`$3 \times 10^{2}$`, r`$3 \times 10^{-1}$`, r`$4.8 \times 10^{0}$`],
        correctAnswer: 0,
        explanation: r`$1.2$ kilograms is $1.2 \times 10^{3}$ grams, and $\frac{1.2 \times 10^{3}}{4 \times 10^{-3}} = 0.3 \times 10^{6} = 3 \times 10^{5}$. $3 \times 10^{2}$ uses $1.2$ with no conversion, $3 \times 10^{-1}$ converts to $1.2 \times 10^{-3}$, and $4.8 \times 10^{0}$ multiplies the masses instead of dividing.`,
      },
    ],
  },
  [r`A square is described by its DIAGONAL and the question asks for its perimeter or area`]: {
    kind: 'calc',
    more: [
      {
        question: r`A square garden plot measures $8$ meters along its diagonal. What is the area of the plot, in square meters?`,
        options: [r`$64$`, r`$32$`, r`$16\sqrt{2}$`, r`$4\sqrt{2}$`],
        correctAnswer: 1,
        explanation: r`The side is $\frac{8}{\sqrt{2}} = 4\sqrt{2}$, so the area is $(4\sqrt{2})^{2} = 32$. $64$ treats the diagonal as the side, $16\sqrt{2}$ is the perimeter (the other measure), and $4\sqrt{2}$ is only the side length.`,
      },
      {
        question: r`The diagonal of a square window is $7\sqrt{2}$ feet long. What is the area of the window, in square feet?`,
        options: [r`$98$`, r`$28$`, r`$7$`, r`$49$`],
        correctAnswer: 3,
        explanation: r`The side is $\frac{7\sqrt{2}}{\sqrt{2}} = 7$, so the area is $49$. $98$ squares the diagonal as if it were the side, $28$ is the perimeter rather than the area, and $7$ is the side length.`,
      },
      {
        question: r`A square coaster measures $4$ inches from one corner to the opposite corner. What is the perimeter of the coaster, in inches?`,
        options: [r`$8\sqrt{2}$`, r`$16$`, r`$2\sqrt{2}$`, r`$8$`],
        correctAnswer: 0,
        explanation: r`The side is $\frac{4}{\sqrt{2}} = 2\sqrt{2}$, so the perimeter is $4 \cdot 2\sqrt{2} = 8\sqrt{2}$. $16$ uses the diagonal as the side, $2\sqrt{2}$ is one side only, and $8$ is the area, the measure that was not requested.`,
      },
      {
        question: r`A square tabletop covers $72$ square centimeters. How far is it from one corner straight across to the opposite corner, in centimeters?`,
        options: [r`$6\sqrt{2}$`, r`$24\sqrt{2}$`, r`$12$`, r`$6$`],
        correctAnswer: 2,
        explanation: r`The side is $\sqrt{72} = 6\sqrt{2}$, and the diagonal is the side times $\sqrt{2}$: $6\sqrt{2} \cdot \sqrt{2} = 12$. $6\sqrt{2}$ is the side, $24\sqrt{2}$ is the perimeter, and $6$ divides the side by $\sqrt{2}$ when it should be multiplied.`,
      },
      {
        question: r`A square picture frame measures $3\sqrt{6}$ centimeters from one corner to the opposite corner. How long is the border around all four edges, in centimeters?`,
        options: [r`$3\sqrt{3}$`, r`$27$`, r`$12\sqrt{6}$`, r`$12\sqrt{3}$`],
        correctAnswer: 3,
        explanation: r`The side is $\frac{3\sqrt{6}}{\sqrt{2}} = 3\sqrt{3}$, so the perimeter is $12\sqrt{3}$. $3\sqrt{3}$ is just the side, $27$ is the area, and $12\sqrt{6}$ multiplies the diagonal by $4$ as if it were the side.`,
      },
      {
        question: r`A square has a diagonal of length $d$. Which expression gives the area of the square in terms of $d$?`,
        options: [r`$d^{2}$`, r`$\frac{d^{2}}{2}$`, r`$2d^{2}$`, r`$\frac{d^{2}}{4}$`],
        correctAnswer: 1,
        explanation: r`The side is $\frac{d}{\sqrt{2}}$, and squaring it gives an area of $\frac{d^{2}}{2}$. $d^{2}$ treats the diagonal as the side, $2d^{2}$ multiplies by $\sqrt{2}$ instead of dividing, and $\frac{d^{2}}{4}$ uses half the diagonal as the side.`,
      },
    ],
  },
}
