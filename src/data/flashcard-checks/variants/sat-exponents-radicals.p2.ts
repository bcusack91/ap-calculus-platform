import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-exponents-radicals`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`How do you rationalize a denominator with two terms, such as $\frac{2}{3 + \sqrt{2}}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Which of the following is equal to $\frac{6}{3 - \sqrt{3}}$?`,
        options: [r`$3 - \sqrt{3}$`, r`$18 + 6\sqrt{3}$`, r`$3 + \sqrt{3}$`, r`$3 + 6\sqrt{3}$`],
        correctAnswer: 2,
        explanation: r`Multiply top and bottom by the conjugate $3 + \sqrt{3}$: the bottom is $9 - 3 = 6$ and the top is $6(3 + \sqrt{3})$, so the result is $3 + \sqrt{3}$. $3 - \sqrt{3}$ keeps the wrong sign, $18 + 6\sqrt{3}$ forgets the new denominator, and $3 + 6\sqrt{3}$ divides only one term of the top by $6$.`,
      },
      {
        question: r`A fraction is written as $\frac{4}{\sqrt{5} + 1}$. After the denominator is rationalized and the result is fully reduced, what is the fraction equal to?`,
        options: [r`$\sqrt{5} + 1$`, r`$\sqrt{5} - 1$`, r`$4\sqrt{5} - 4$`, r`$\sqrt{5} - 4$`],
        correctAnswer: 1,
        explanation: r`The conjugate is $\sqrt{5} - 1$, and the bottom becomes $5 - 1 = 4$. The top is $4(\sqrt{5} - 1)$, and dividing every term by $4$ leaves $\sqrt{5} - 1$. $4\sqrt{5} - 4$ leaves out the denominator, $\sqrt{5} - 4$ divides only the first term, and $\sqrt{5} + 1$ has the sign of the original denominator.`,
      },
      {
        question: r`Which of the following is equal to $\frac{3}{5 - \sqrt{2}}$ with a rational denominator?`,
        options: [r`$\frac{15 - 3\sqrt{2}}{23}$`, r`$\frac{15 + 3\sqrt{2}}{27}$`, r`$\frac{15 + 3\sqrt{2}}{23}$`, r`$\frac{15 + 3\sqrt{2}}{3}$`],
        correctAnswer: 2,
        explanation: r`Multiply top and bottom by $5 + \sqrt{2}$. The bottom is $5^{2} - (\sqrt{2})^{2} = 25 - 2 = 23$ and the top is $15 + 3\sqrt{2}$. A denominator of $27$ adds the squares, a denominator of $3$ uses $5 - 2$ without squaring the $5$, and $15 - 3\sqrt{2}$ multiplies by the original denominator instead of its conjugate.`,
      },
      {
        question: r`To rationalize $\frac{7}{6 + \sqrt{11}}$, the top and bottom are multiplied by the conjugate of the denominator. What is the new denominator?`,
        options: [r`$47$`, r`$14$`, r`$-25$`, r`$25$`],
        correctAnswer: 3,
        explanation: r`$(6 + \sqrt{11})(6 - \sqrt{11}) = 6^{2} - (\sqrt{11})^{2} = 36 - 11 = 25$. Adding the squares gives $47$, doubling $11$ instead of squaring its root gives $36 - 22 = 14$, and subtracting in the wrong order gives $-25$.`,
      },
      {
        question: r`A rectangle has an area of $14$ square meters and a width of $3 + \sqrt{2}$ meters. What is its length, in meters?`,
        options: [r`$6 - 2\sqrt{2}$`, r`$6 + 2\sqrt{2}$`, r`$42 - 14\sqrt{2}$`, r`$6 - \sqrt{2}$`],
        correctAnswer: 0,
        explanation: r`Length is $\frac{14}{3 + \sqrt{2}}$. Multiplying top and bottom by $3 - \sqrt{2}$ gives $\frac{14(3 - \sqrt{2})}{9 - 2} = 2(3 - \sqrt{2}) = 6 - 2\sqrt{2}$. $42 - 14\sqrt{2}$ never divides by $7$, $6 - \sqrt{2}$ divides only the first term by $7$, and $6 + 2\sqrt{2}$ uses the wrong sign.`,
      },
      {
        question: r`Which of the following is equal to $\frac{\sqrt{3}}{2 - \sqrt{3}}$?`,
        options: [r`$2\sqrt{3} - 3$`, r`$2\sqrt{3} + 9$`, r`$\frac{2\sqrt{3} + 3}{7}$`, r`$2\sqrt{3} + 3$`],
        correctAnswer: 3,
        explanation: r`Multiply top and bottom by $2 + \sqrt{3}$. The bottom is $4 - 3 = 1$ and the top is $\sqrt{3}(2 + \sqrt{3}) = 2\sqrt{3} + 3$. $2\sqrt{3} - 3$ multiplies by $2 - \sqrt{3}$, $2\sqrt{3} + 9$ takes $\sqrt{3} \cdot \sqrt{3}$ as $9$, and a denominator of $7$ adds $4 + 3$ instead of subtracting.`,
      },
    ],
  },
  [r`How do you write $\frac{1}{\sqrt{x}}$ and $x\sqrt{x}$ as single powers of $x$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`For $x > 0$, which single power of $x$ is equal to $x^{2}\sqrt{x}$?`,
        options: [r`$x^{5/2}$`, r`$x^{1}$`, r`$x^{3/2}$`, r`$x^{4}$`],
        correctAnswer: 0,
        explanation: r`$\sqrt{x} = x^{1/2}$, and multiplying adds exponents: $2 + \frac{1}{2} = \frac{5}{2}$. $x^{1}$ multiplies the exponents, $x^{3/2}$ subtracts them, and $x^{4}$ divides $2$ by $\frac{1}{2}$.`,
      },
      {
        question: r`For $x > 0$, the expression $\frac{x^{3}}{\sqrt[4]{x}}$ is rewritten as one power of $x$. What is the result?`,
        options: [r`$x^{11/4}$`, r`$x^{13/4}$`, r`$x^{3/4}$`, r`$x^{12}$`],
        correctAnswer: 0,
        explanation: r`$\sqrt[4]{x} = x^{1/4}$, and dividing subtracts exponents: $3 - \frac{1}{4} = \frac{11}{4}$. $x^{13/4}$ adds the exponents, $x^{3/4}$ multiplies them, and $x^{12}$ divides $3$ by $\frac{1}{4}$.`,
      },
      {
        question: r`For $x > 0$, which of the following is equal to $\frac{x}{\sqrt[3]{x}}$?`,
        options: [r`$x^{4/3}$`, r`$x^{3}$`, r`$x^{2/3}$`, r`$x^{-2/3}$`],
        correctAnswer: 2,
        explanation: r`$\sqrt[3]{x} = x^{1/3}$, so the quotient is $x^{1 - 1/3} = x^{2/3}$. $x^{4/3}$ adds the exponents as if multiplying, $x^{-2/3}$ subtracts in the wrong order, and $x^{3}$ divides $1$ by $\frac{1}{3}$.`,
      },
      {
        question: r`For $x > 0$, $\frac{1}{x^{2}\sqrt{x}} = x^{k}$ for a constant $k$. What is the value of $k$?`,
        options: [r`$\frac{5}{2}$`, r`$-\frac{3}{2}$`, r`$-\frac{5}{2}$`, r`$-1$`],
        correctAnswer: 2,
        explanation: r`The denominator is $x^{2} \cdot x^{1/2} = x^{5/2}$, and a power in the denominator takes a negative exponent, so $k = -\frac{5}{2}$. $\frac{5}{2}$ forgets the reciprocal, $-\frac{3}{2}$ subtracts $\frac{1}{2}$ from $2$, and $-1$ multiplies $2$ by $\frac{1}{2}$.`,
      },
      {
        question: r`For $x > 0$, the product $\sqrt{x} \cdot \sqrt[3]{x}$ can be written as a single power of $x$. Which power is it?`,
        options: [r`$x^{5/6}$`, r`$x^{1/6}$`, r`$x^{2/5}$`, r`$x^{1/5}$`],
        correctAnswer: 0,
        explanation: r`The product is $x^{1/2} \cdot x^{1/3}$, and $\frac{1}{2} + \frac{1}{3} = \frac{5}{6}$. $x^{1/6}$ multiplies the exponents, $x^{2/5}$ adds tops and bottoms separately, and $x^{1/5}$ adds the two root indexes.`,
      },
      {
        question: r`For $x > 0$, which of the following expressions is equal to $x^{-4/3}$?`,
        options: [r`$\frac{\sqrt[3]{x}}{x}$`, r`$\frac{1}{\sqrt[4]{x^{3}}}$`, r`$\frac{1}{x\sqrt[3]{x}}$`, r`$-x\sqrt[3]{x}$`],
        correctAnswer: 2,
        explanation: r`$x\sqrt[3]{x} = x^{1 + 1/3} = x^{4/3}$, and its reciprocal is $x^{-4/3}$. $\frac{\sqrt[3]{x}}{x}$ is $x^{1/3 - 1} = x^{-2/3}$, $\frac{1}{\sqrt[4]{x^{3}}}$ is $x^{-3/4}$, and $-x\sqrt[3]{x}$ treats the negative exponent as a negative sign.`,
      },
    ],
  },
  [r`How do you apply a fractional exponent to a term with a coefficient, such as $(32x^{10})^{2/5}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`For $x > 0$, which of the following is equal to $(27x^{6})^{2/3}$?`,
        options: [r`$27x^{4}$`, r`$18x^{4}$`, r`$9x^{4}$`, r`$9x^{9}$`],
        correctAnswer: 2,
        explanation: r`$27^{2/3} = (\sqrt[3]{27})^{2} = 3^{2} = 9$ and $(x^{6})^{2/3} = x^{4}$, so the result is $9x^{4}$. $27x^{4}$ leaves the coefficient alone, $18x^{4}$ multiplies $27$ by $\frac{2}{3}$, and $9x^{9}$ multiplies the exponent $6$ by $\frac{3}{2}$.`,
      },
      {
        question: r`For $y > 0$, the expression $(81y^{8})^{3/4}$ is simplified. What is the result?`,
        options: [r`$81y^{6}$`, r`$27y^{6}$`, r`$\frac{243}{4}y^{6}$`, r`$9y^{6}$`],
        correctAnswer: 1,
        explanation: r`$81^{3/4} = (\sqrt[4]{81})^{3} = 3^{3} = 27$ and $(y^{8})^{3/4} = y^{6}$. $81y^{6}$ never applies the exponent to the coefficient, $\frac{243}{4}y^{6}$ multiplies $81$ by $\frac{3}{4}$, and $9y^{6}$ only takes a square root of $81$.`,
      },
      {
        question: r`For $x > 0$, which of the following is equal to $(25x^{4})^{-1/2}$?`,
        options: [r`$-5x^{2}$`, r`$\frac{1}{5x^{2}}$`, r`$\frac{25}{x^{2}}$`, r`$\frac{1}{5x^{8}}$`],
        correctAnswer: 1,
        explanation: r`The negative exponent is a reciprocal: $\frac{1}{(25x^{4})^{1/2}} = \frac{1}{5x^{2}}$. $-5x^{2}$ turns the negative exponent into a negative sign, $\frac{25}{x^{2}}$ leaves the coefficient $25$ untouched, and $\frac{1}{5x^{8}}$ divides the exponent $4$ by $\frac{1}{2}$.`,
      },
      {
        question: r`For positive $a$ and $b$, which of the following is equal to $(8a^{3}b^{6})^{4/3}$?`,
        options: [r`$8a^{4}b^{8}$`, r`$32a^{4}b^{8}$`, r`$16a^{4}b^{8}$`, r`$16a^{4}b^{6}$`],
        correctAnswer: 2,
        explanation: r`$8^{4/3} = (\sqrt[3]{8})^{4} = 2^{4} = 16$, $(a^{3})^{4/3} = a^{4}$ and $(b^{6})^{4/3} = b^{8}$. A coefficient of $8$ is left untouched, $32$ comes from $8 \cdot 4$, and $b^{6}$ means the exponent was never applied to $b$.`,
      },
      {
        question: r`For $x > 0$, $(cx^{6})^{3/2} = 64x^{9}$, where $c$ is a positive constant. What is the value of $c$?`,
        options: [r`$64$`, r`$16$`, r`$512$`, r`$\frac{128}{3}$`],
        correctAnswer: 1,
        explanation: r`The exponent applies to $c$ too, so $c^{3/2} = 64$ and $c = 64^{2/3} = (\sqrt[3]{64})^{2} = 16$. Check: $16^{3/2} = 4^{3} = 64$. $64$ assumes the coefficient is unchanged, $512$ is $64^{3/2}$, and $\frac{128}{3}$ multiplies $64$ by $\frac{2}{3}$.`,
      },
      {
        question: r`For $x > 0$, the side of a square is $(4x^{6})^{5/2}$ units long. Which of the following is equal to this length?`,
        options: [r`$4x^{15}$`, r`$32x^{15}$`, r`$10x^{15}$`, r`$1024x^{15}$`],
        correctAnswer: 1,
        explanation: r`$4^{5/2} = (\sqrt{4})^{5} = 2^{5} = 32$ and $(x^{6})^{5/2} = x^{15}$. $4x^{15}$ leaves the coefficient alone, $10x^{15}$ multiplies $4$ by $\frac{5}{2}$, and $1024x^{15}$ raises $4$ to the fifth power without taking the square root.`,
      },
    ],
  },
  [r`How do you simplify a cube root with variables, such as $\sqrt[3]{40a^{5}}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`For $x > 0$, with every perfect cube pulled out, what does $\sqrt[3]{16x^{4}}$ become?`,
        options: [r`$2x^{2}\sqrt[3]{2}$`, r`$8x\sqrt[3]{2x}$`, r`$2x\sqrt[3]{2x}$`, r`$4x\sqrt[3]{x}$`],
        correctAnswer: 2,
        explanation: r`$16 = 8 \cdot 2$ and $x^{4} = x^{3} \cdot x$, so $2x$ comes out and $2x$ stays inside. $2x^{2}\sqrt[3]{2}$ halves the exponent as for a square root, $8x\sqrt[3]{2x}$ brings out $8$ instead of its cube root, and $4x\sqrt[3]{x}$ takes the square root of $16$.`,
      },
      {
        question: r`For $b > 0$, which of the following is the simplified form of $\sqrt[3]{81b^{8}}$?`,
        options: [r`$27b^{2}\sqrt[3]{3b^{2}}$`, r`$3b^{4}\sqrt[3]{3}$`, r`$3b^{2}\sqrt[3]{9b^{2}}$`, r`$3b^{2}\sqrt[3]{3b^{2}}$`],
        correctAnswer: 3,
        explanation: r`$81 = 27 \cdot 3$ and $b^{8} = b^{6} \cdot b^{2}$, so $\sqrt[3]{27b^{6}} = 3b^{2}$ comes out and $3b^{2}$ stays. A coefficient of $27$ forgets to take the cube root, $b^{4}$ outside halves the exponent as for a square root, and $9b^{2}$ inside splits $81$ wrongly.`,
      },
      {
        question: r`For $m > 0$, the expression $\sqrt[3]{250m^{10}}$ is written in simplest radical form. What is the result?`,
        options: [r`$5m^{5}\sqrt[3]{2}$`, r`$125m^{3}\sqrt[3]{2m}$`, r`$5m^{3}\sqrt[3]{2m}$`, r`$5m^{3}\sqrt[3]{10m}$`],
        correctAnswer: 2,
        explanation: r`$250 = 125 \cdot 2$ and $m^{10} = m^{9} \cdot m$, so $5m^{3}$ comes out and $2m$ stays inside. $m^{5}$ outside halves the exponent as for a square root, $125$ outside forgets the cube root, and $10m$ inside splits $250$ as $25 \cdot 10$.`,
      },
      {
        question: r`For $y > 0$, $\sqrt[3]{ky^{5}}$ simplifies to $2y\sqrt[3]{7y^{2}}$, where $k$ is a positive integer. What is the value of $k$?`,
        options: [r`$56$`, r`$14$`, r`$28$`, r`$42$`],
        correctAnswer: 0,
        explanation: r`Moving $2y$ back inside a cube root cubes it: $2^{3} \cdot 7 = 56$, and $y^{3} \cdot y^{2} = y^{5}$ checks. $14$ puts the $2$ back without cubing, $28$ squares it as for a square root, and $42$ multiplies $2$ by $3$ instead of cubing.`,
      },
      {
        question: r`For positive $p$ and $q$, which of the following is equal to $\sqrt[3]{32p^{6}q^{4}}$?`,
        options: [r`$2p^{3}q^{2}\sqrt[3]{4}$`, r`$2p^{2}q\sqrt[3]{4q}$`, r`$8p^{2}q\sqrt[3]{4q}$`, r`$4p^{2}q\sqrt[3]{2q}$`],
        correctAnswer: 1,
        explanation: r`$32 = 8 \cdot 4$, $p^{6} = (p^{2})^{3}$ and $q^{4} = q^{3} \cdot q$, so $2p^{2}q$ comes out and $4q$ stays. $2p^{3}q^{2}\sqrt[3]{4}$ halves the exponents as for a square root, a coefficient of $8$ skips the cube root, and a coefficient of $4$ takes the square root of $16$.`,
      },
      {
        question: r`A student rewrites $\sqrt[3]{108a^{11}}$, where $a > 0$, by taking every perfect cube outside the radical. What should the student get?`,
        options: [r`$3a^{3}\sqrt[3]{4a^{2}}$`, r`$3a^{5}\sqrt[3]{4a}$`, r`$27a^{3}\sqrt[3]{4a^{2}}$`, r`$6a^{3}\sqrt[3]{3a^{2}}$`],
        correctAnswer: 0,
        explanation: r`$108 = 27 \cdot 4$ and $a^{11} = a^{9} \cdot a^{2}$, so $3a^{3}$ comes out and $4a^{2}$ stays. $a^{5}$ outside takes exponents out in pairs, a coefficient of $27$ forgets the cube root, and a coefficient of $6$ pulls out the square factor $36$.`,
      },
    ],
  },
  [r`How do you simplify a radical inside a radical, such as $\sqrt{3\sqrt[3]{3}}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Which single power of $5$ is equal to $\sqrt{5\sqrt{5}}$?`,
        options: [r`$5^{3/4}$`, r`$5^{1/4}$`, r`$5^{3/2}$`, r`$5^{1}$`],
        correctAnswer: 0,
        explanation: r`Inside, $5 \cdot 5^{1/2} = 5^{3/2}$; the outer square root halves the exponent to $\frac{3}{4}$. $5^{1/4}$ only multiplies the two halves, $5^{3/2}$ forgets the outer root, and $5^{1}$ adds $\frac{1}{2} + \frac{1}{2}$.`,
      },
      {
        question: r`The number $\sqrt[3]{2\sqrt[3]{2}}$ can be written as $2^{k}$. What single power of $2$ is it?`,
        options: [r`$2^{4/9}$`, r`$2^{1/9}$`, r`$2^{4/3}$`, r`$2^{2/3}$`],
        correctAnswer: 0,
        explanation: r`Inside, $2 \cdot 2^{1/3} = 2^{4/3}$; the outer cube root divides the exponent by $3$, giving $2^{4/9}$. $2^{1/9}$ leaves out the factor of $2$ under the outer root, $2^{4/3}$ stops before the outer root, and $2^{2/3}$ adds $\frac{1}{3} + \frac{1}{3}$.`,
      },
      {
        question: r`For $x > 0$, which single power of $x$ is equal to $\sqrt[4]{x\sqrt{x}}$?`,
        options: [r`$x^{1/8}$`, r`$x^{3/2}$`, r`$x^{3/8}$`, r`$x^{6}$`],
        correctAnswer: 2,
        explanation: r`Inside, $x \cdot x^{1/2} = x^{3/2}$; the fourth root divides the exponent by $4$: $\frac{3}{2} \div 4 = \frac{3}{8}$. $x^{1/8}$ ignores the factor of $x$, $x^{3/2}$ stops before the outer root, and $x^{6}$ multiplies by $4$ instead of dividing.`,
      },
      {
        question: r`For $x > 0$, the expression $\sqrt{x^{3}\sqrt{x}}$ is written as one power of $x$. What is it?`,
        options: [r`$x^{3/4}$`, r`$x^{7/4}$`, r`$x^{7/2}$`, r`$x^{5/4}$`],
        correctAnswer: 1,
        explanation: r`Inside, $x^{3} \cdot x^{1/2} = x^{7/2}$; the outer square root halves it to $x^{7/4}$. $x^{3/4}$ multiplies $3$ by both halves, $x^{7/2}$ forgets the outer root, and $x^{5/4}$ applies both roots to $x^{3}$ but only the outer root to the inner $x$.`,
      },
      {
        question: r`What is the value of $\sqrt{27\sqrt[3]{27}}$?`,
        options: [r`$81$`, r`$3\sqrt{3}$`, r`$3$`, r`$9$`],
        correctAnswer: 3,
        explanation: r`From the inside out: $\sqrt[3]{27} = 3$, then $27 \cdot 3 = 81$, and $\sqrt{81} = 9$. With exponents, $27^{4/3 \cdot 1/2} = 27^{2/3} = 9$. $81$ stops before the outer root, $3\sqrt{3}$ is $\sqrt{27}$ with the inner radical dropped, and $3$ is only the inner cube root.`,
      },
      {
        question: r`For $a > 0$, $\sqrt[3]{a^{2}\sqrt{a}} = a^{k}$. What is the value of $k$?`,
        options: [r`$\frac{5}{6}$`, r`$\frac{1}{3}$`, r`$\frac{5}{2}$`, r`$\frac{15}{2}$`],
        correctAnswer: 0,
        explanation: r`Inside, $a^{2} \cdot a^{1/2} = a^{5/2}$; the cube root divides by $3$, so $k = \frac{5}{6}$. $\frac{1}{3}$ multiplies $2 \cdot \frac{1}{2} \cdot \frac{1}{3}$, $\frac{5}{2}$ stops before the cube root, and $\frac{15}{2}$ multiplies by $3$ instead of dividing.`,
      },
    ],
  },
  [r`You reach $y^{-1/2} = 3$ while solving. What is $y$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`An equation simplifies to $y^{-1/2} = 4$, where $y > 0$. What is the value of $y$?`,
        options: [r`$16$`, r`$-16$`, r`$\frac{1}{4}$`, r`$\frac{1}{16}$`],
        correctAnswer: 3,
        explanation: r`The negative exponent is a reciprocal: $y^{1/2} = \frac{1}{4}$, and squaring gives $y = \frac{1}{16}$. $16$ ignores the negative sign in the exponent, $-16$ turns it into a negative number, and $\frac{1}{4}$ stops before squaring.`,
      },
      {
        question: r`If $t^{-1/3} = 2$, what is the value of $t$?`,
        options: [r`$8$`, r`$-8$`, r`$\frac{1}{8}$`, r`$\frac{1}{6}$`],
        correctAnswer: 2,
        explanation: r`Take the reciprocal first: $t^{1/3} = \frac{1}{2}$. Cubing gives $t = \frac{1}{8}$. $8$ ignores the negative exponent, $-8$ treats it as a negative sign, and $\frac{1}{6}$ multiplies $2$ by $3$ instead of cubing.`,
      },
      {
        question: r`A student reaches $y^{-1/2} = \frac{1}{6}$ while solving, where $y > 0$. What is $y$?`,
        options: [r`$\frac{1}{36}$`, r`$12$`, r`$\frac{1}{12}$`, r`$36$`],
        correctAnswer: 3,
        explanation: r`The reciprocal of both sides gives $y^{1/2} = 6$, and squaring gives $y = 36$. $\frac{1}{36}$ squares without taking the reciprocal, and $12$ and $\frac{1}{12}$ double instead of squaring.`,
      },
      {
        question: r`If $3m^{-1/2} = 21$ and $m > 0$, what is the value of $m$?`,
        options: [r`$\frac{1}{49}$`, r`$49$`, r`$\frac{1}{7}$`, r`$\frac{1}{441}$`],
        correctAnswer: 0,
        explanation: r`Divide by $3$: $m^{-1/2} = 7$, so $m^{1/2} = \frac{1}{7}$ and $m = \frac{1}{49}$. $49$ ignores the negative exponent, $\frac{1}{7}$ stops before squaring, and $\frac{1}{441}$ never divides by the coefficient $3$.`,
      },
      {
        question: r`While isolating a variable, a student reaches the line $x^{-3/2} = 8$, where $x > 0$. Which number is $x$?`,
        options: [r`$4$`, r`$\frac{1}{64}$`, r`$\frac{1}{2}$`, r`$\frac{1}{4}$`],
        correctAnswer: 3,
        explanation: r`The reciprocal gives $x^{3/2} = \frac{1}{8}$. Raise both sides to the $\frac{2}{3}$ power: $x = \left(\sqrt[3]{\frac{1}{8}}\right)^{2} = \frac{1}{4}$. $4$ ignores the negative exponent, $\frac{1}{2}$ takes the cube root but never squares, and $\frac{1}{64}$ squares $\frac{1}{8}$ without the cube root.`,
      },
      {
        question: r`If $p^{-1/2} = 10$ and $p > 0$, what is the value of $300p$?`,
        options: [r`$30{,}000$`, r`$30$`, r`$3$`, r`$3{,}000$`],
        correctAnswer: 2,
        explanation: r`$p^{1/2} = \frac{1}{10}$, so $p = \frac{1}{100}$ and $300p = 3$. $30{,}000$ uses $p = 100$ from ignoring the negative exponent, $30$ uses $p = \frac{1}{10}$ without squaring, and $3{,}000$ uses $p = 10$.`,
      },
    ],
  },
  [r`What are the two requirements for a number written in scientific notation, $a \times 10^{n}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A stadium sold $620{,}000$ tickets in one season. Which of the following shows that number in scientific notation?`,
        options: [r`$62 \times 10^{4}$`, r`$6.2 \times 10^{-5}$`, r`$6.2 \times 10^{5}$`, r`$6.2 \times 10^{6}$`],
        correctAnswer: 2,
        explanation: r`The decimal point moves $5$ places to leave $6.2$, and a large number has a positive exponent. $62 \times 10^{4}$ has the right value but its front number is not below $10$, $6.2 \times 10^{-5}$ is a tiny number, and $6.2 \times 10^{6}$ counts one place too many.`,
      },
      {
        question: r`Which of the following numbers is NOT written correctly in scientific notation?`,
        options: [r`$3.0 \times 10^{8}$`, r`$9.99 \times 10^{-2}$`, r`$1.0 \times 10^{-7}$`, r`$12.5 \times 10^{3}$`],
        correctAnswer: 3,
        explanation: r`The front number must be at least $1$ and less than $10$, and $12.5$ is not; it should be $1.25 \times 10^{4}$. The other three have front numbers $3.0$, $9.99$ and $1.0$, all in range, and integer exponents; a negative exponent is allowed.`,
      },
      {
        question: r`A thread is $0.000075$ meters thick. Which of the following shows this thickness in scientific notation?`,
        options: [r`$7.5 \times 10^{-4}$`, r`$75 \times 10^{-6}$`, r`$7.5 \times 10^{5}$`, r`$7.5 \times 10^{-5}$`],
        correctAnswer: 3,
        explanation: r`The decimal point moves $5$ places right to leave $7.5$, and a small number has a negative exponent. $7.5 \times 10^{-4}$ counts only the zeros after the point, $75 \times 10^{-6}$ has a front number that is not below $10$, and $7.5 \times 10^{5}$ is a large number.`,
      },
      {
        question: r`A calculation ends with $0.36 \times 10^{5}$. Which of the following is the same number in proper scientific notation?`,
        options: [r`$3.6 \times 10^{6}$`, r`$3.6 \times 10^{4}$`, r`$36 \times 10^{3}$`, r`$3.6 \times 10^{-4}$`],
        correctAnswer: 1,
        explanation: r`Making the front number $10$ times larger ($0.36$ to $3.6$) means lowering the exponent by one: $3.6 \times 10^{4} = 36{,}000$. $3.6 \times 10^{6}$ moves the exponent the wrong way, $36 \times 10^{3}$ has a front number of $10$ or more, and $3.6 \times 10^{-4}$ changes the sign of the exponent.`,
      },
      {
        question: r`A measurement is recorded as $450 \times 10^{-6}$ meters. Which of the following is the same length in proper scientific notation?`,
        options: [r`$4.5 \times 10^{-4}$`, r`$4.5 \times 10^{-8}$`, r`$4.5 \times 10^{-6}$`, r`$45 \times 10^{-5}$`],
        correctAnswer: 0,
        explanation: r`$450 = 4.5 \times 10^{2}$, so the number is $4.5 \times 10^{-6 + 2} = 4.5 \times 10^{-4}$. $4.5 \times 10^{-8}$ moves the exponent the wrong way, $4.5 \times 10^{-6}$ changes the front number without changing the exponent, and $45 \times 10^{-5}$ still has a front number of $10$ or more.`,
      },
      {
        question: r`The distance $93{,}000{,}000$ miles is written in scientific notation as $9.3 \times 10^{n}$. What is the value of $n$?`,
        options: [r`$7$`, r`$6$`, r`$8$`, r`$-7$`],
        correctAnswer: 0,
        explanation: r`The decimal point moves $7$ places left to leave $9.3$, so $n = 7$ ($10^{7}$ is ten million, and $9.3$ of them is $93$ million). $6$ counts only the zeros, $8$ counts every digit, and $-7$ would describe a number far below $1$.`,
      },
    ],
  },
  [r`How do you multiply or divide two numbers in scientific notation?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A machine stamps $2.5 \times 10^{3}$ sheets per day, and each sheet holds $6 \times 10^{4}$ dots. How many dots does the machine stamp per day?`,
        options: [r`$1.5 \times 10^{6}$`, r`$1.5 \times 10^{8}$`, r`$1.5 \times 10^{13}$`, r`$8.5 \times 10^{7}$`],
        correctAnswer: 1,
        explanation: r`$2.5 \times 6 = 15$ and $10^{3} \cdot 10^{4} = 10^{7}$, so the product is $15 \times 10^{7} = 1.5 \times 10^{8}$. $1.5 \times 10^{6}$ lowers the exponent when the decimal moves left, $1.5 \times 10^{13}$ multiplies the exponents, and $8.5 \times 10^{7}$ adds the front numbers.`,
      },
      {
        question: r`A chain of $6 \times 10^{3}$ stores earns a total of $3 \times 10^{8}$ dollars in a year. What is the average amount earned per store, in dollars?`,
        options: [r`$5 \times 10^{5}$`, r`$5 \times 10^{6}$`, r`$5 \times 10^{4}$`, r`$2 \times 10^{-5}$`],
        correctAnswer: 2,
        explanation: r`$\frac{3}{6} = 0.5$ and $10^{8 - 3} = 10^{5}$, so the quotient is $0.5 \times 10^{5} = 5 \times 10^{4}$. $5 \times 10^{5}$ changes $0.5$ to $5$ without lowering the exponent, $5 \times 10^{6}$ raises it instead, and $2 \times 10^{-5}$ divides the stores by the dollars.`,
      },
      {
        question: r`A drop of dye has a volume of $8 \times 10^{-3}$ liters, and pigment makes up a fraction $5 \times 10^{-4}$ of that volume. How many liters of pigment are in the drop?`,
        options: [r`$4 \times 10^{-8}$`, r`$4 \times 10^{13}$`, r`$1.3 \times 10^{-6}$`, r`$4 \times 10^{-6}$`],
        correctAnswer: 3,
        explanation: r`$8 \times 5 = 40$ and $10^{-3} \cdot 10^{-4} = 10^{-7}$, so the product is $40 \times 10^{-7} = 4 \times 10^{-6}$. $4 \times 10^{-8}$ moves the exponent the wrong way, $4 \times 10^{13}$ multiplies the exponents to get $12$, and $1.3 \times 10^{-6}$ adds $8 + 5$.`,
      },
      {
        question: r`A tank holds $9 \times 10^{5}$ liters of a solution that is poured into vials of $4.5 \times 10^{-2}$ liters each. How many vials can be filled?`,
        options: [r`$2 \times 10^{3}$`, r`$2 \times 10^{-7}$`, r`$4.5 \times 10^{7}$`, r`$2 \times 10^{7}$`],
        correctAnswer: 3,
        explanation: r`$\frac{9}{4.5} = 2$ and the exponents subtract: $5 - (-2) = 7$, so $2 \times 10^{7}$ vials. $2 \times 10^{3}$ computes $5 - 2$ and loses the negative sign, $2 \times 10^{-7}$ subtracts in the wrong order, and $4.5 \times 10^{7}$ subtracts the front numbers.`,
      },
      {
        question: r`A rectangular chip measures $4 \times 10^{-3}$ meters by $7 \times 10^{-2}$ meters. What is its area, in square meters?`,
        options: [r`$2.8 \times 10^{-4}$`, r`$2.8 \times 10^{-6}$`, r`$1.1 \times 10^{-4}$`, r`$2.8 \times 10^{7}$`],
        correctAnswer: 0,
        explanation: r`$4 \times 7 = 28$ and $10^{-3} \cdot 10^{-2} = 10^{-5}$, so the area is $28 \times 10^{-5} = 2.8 \times 10^{-4}$. $2.8 \times 10^{-6}$ lowers the exponent instead of raising it, $1.1 \times 10^{-4}$ adds $4 + 7$, and $2.8 \times 10^{7}$ multiplies the exponents to get $6$.`,
      },
      {
        question: r`A drive stores $1.2 \times 10^{10}$ bytes in files of $4 \times 10^{6}$ bytes each, with no space left over. How many files are on the drive?`,
        options: [r`$3 \times 10^{4}$`, r`$3 \times 10^{5}$`, r`$4.8 \times 10^{16}$`, r`$3 \times 10^{3}$`],
        correctAnswer: 3,
        explanation: r`$\frac{1.2}{4} = 0.3$ and $10^{10 - 6} = 10^{4}$, so the quotient is $0.3 \times 10^{4} = 3 \times 10^{3}$. $3 \times 10^{4}$ changes $0.3$ to $3$ without lowering the exponent, $3 \times 10^{5}$ raises it instead, and $4.8 \times 10^{16}$ multiplies the two numbers.`,
      },
    ],
  },
  [r`How do you add or subtract numbers in scientific notation?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A warehouse holds $4.8 \times 10^{6}$ boxes, and a shipment adds $5 \times 10^{5}$ more. How many boxes does it hold now?`,
        options: [r`$5.3 \times 10^{6}$`, r`$9.8 \times 10^{6}$`, r`$9.8 \times 10^{11}$`, r`$4.85 \times 10^{6}$`],
        correctAnswer: 0,
        explanation: r`Match the exponents: $5 \times 10^{5} = 0.5 \times 10^{6}$, and $4.8 + 0.5 = 5.3$. $9.8 \times 10^{6}$ adds $4.8 + 5$ directly, $9.8 \times 10^{11}$ also adds the exponents, and $4.85 \times 10^{6}$ shifts the decimal one place too far.`,
      },
      {
        question: r`A reservoir holds $7.5 \times 10^{4}$ liters of water, and $5 \times 10^{3}$ liters are drained. How many liters remain?`,
        options: [r`$2.5 \times 10^{4}$`, r`$7 \times 10^{4}$`, r`$2.5 \times 10^{1}$`, r`$7.45 \times 10^{4}$`],
        correctAnswer: 1,
        explanation: r`$5 \times 10^{3} = 0.5 \times 10^{4}$, and $7.5 - 0.5 = 7$, so the result is $7 \times 10^{4}$ ($75{,}000 - 5{,}000 = 70{,}000$). $2.5 \times 10^{4}$ subtracts $7.5 - 5$ directly, $2.5 \times 10^{1}$ also subtracts the exponents, and $7.45 \times 10^{4}$ rewrites the second number as $0.05 \times 10^{4}$.`,
      },
      {
        question: r`One wire is $2 \times 10^{-3}$ meters thick and its coating adds $4 \times 10^{-4}$ meters. What is the total thickness, in meters?`,
        options: [r`$6 \times 10^{-4}$`, r`$6 \times 10^{-7}$`, r`$2.4 \times 10^{-3}$`, r`$2.04 \times 10^{-3}$`],
        correctAnswer: 2,
        explanation: r`$4 \times 10^{-4} = 0.4 \times 10^{-3}$, and $2 + 0.4 = 2.4$, so the total is $2.4 \times 10^{-3}$ ($0.002 + 0.0004$). $6 \times 10^{-4}$ adds $2 + 4$ directly, $6 \times 10^{-7}$ also adds the exponents, and $2.04 \times 10^{-3}$ shifts the decimal one place too far.`,
      },
      {
        question: r`A city of $9.6 \times 10^{7}$ people gains $8 \times 10^{6}$ more. What is the new population, in scientific notation?`,
        options: [r`$1.76 \times 10^{8}$`, r`$1.04 \times 10^{8}$`, r`$1.04 \times 10^{6}$`, r`$9.68 \times 10^{7}$`],
        correctAnswer: 1,
        explanation: r`$8 \times 10^{6} = 0.8 \times 10^{7}$, and $9.6 + 0.8 = 10.4$. Then $10.4 \times 10^{7} = 1.04 \times 10^{8}$. $1.76 \times 10^{8}$ adds $9.6 + 8$ directly, $1.04 \times 10^{6}$ lowers the exponent when the decimal moves left, and $9.68 \times 10^{7}$ uses $0.08$ instead of $0.8$.`,
      },
      {
        question: r`A film is $3.2 \times 10^{-5}$ meters thick. Polishing removes $2 \times 10^{-6}$ meters. What thickness remains, in meters?`,
        options: [r`$1.2 \times 10^{-5}$`, r`$1.2 \times 10^{1}$`, r`$3.18 \times 10^{-5}$`, r`$3 \times 10^{-5}$`],
        correctAnswer: 3,
        explanation: r`$2 \times 10^{-6} = 0.2 \times 10^{-5}$, and $3.2 - 0.2 = 3$, so $3 \times 10^{-5}$ meters remain. $1.2 \times 10^{-5}$ subtracts $3.2 - 2$ directly, $1.2 \times 10^{1}$ also subtracts the exponents, and $3.18 \times 10^{-5}$ uses $0.02$ instead of $0.2$.`,
      },
      {
        question: r`A student wants to add $5.4 \times 10^{6} + 3 \times 10^{4}$ by matching the exponents first. Which rewriting of the sum is correct?`,
        options: [r`$5.4 \times 10^{6} + 0.03 \times 10^{6}$`, r`$5.4 \times 10^{6} + 0.3 \times 10^{6}$`, r`$5.4 \times 10^{6} + 300 \times 10^{6}$`, r`$5.4 \times 10^{6} + 30 \times 10^{6}$`],
        correctAnswer: 0,
        explanation: r`Raising the exponent from $4$ to $6$ means moving the decimal two places left: $3 \times 10^{4} = 0.03 \times 10^{6}$ (both are $30{,}000$). $0.3 \times 10^{6}$ moves it only one place, and $300 \times 10^{6}$ and $30 \times 10^{6}$ move it right, which makes the number larger.`,
      },
    ],
  },
  [r`A scientific-notation question gives a rate per hour and asks for the rate per second (or gives grams and asks about kilograms). What comes first?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A factory makes $1.8 \times 10^{5}$ bolts per hour at a steady rate. There are $3.6 \times 10^{3}$ seconds in an hour. How many bolts does it make per second?`,
        options: [r`$3 \times 10^{3}$`, r`$5 \times 10^{1}$`, r`$6.48 \times 10^{8}$`, r`$5 \times 10^{2}$`],
        correctAnswer: 1,
        explanation: r`Per second is per hour divided by the seconds in an hour: $\frac{1.8 \times 10^{5}}{3.6 \times 10^{3}} = 0.5 \times 10^{2} = 5 \times 10^{1}$. $3 \times 10^{3}$ is the rate per minute, $6.48 \times 10^{8}$ multiplies instead of dividing, and $5 \times 10^{2}$ changes $0.5$ to $5$ without lowering the exponent.`,
      },
      {
        question: r`A bag holds $4.5 \times 10^{-2}$ kilograms of sand, and one grain has a mass of $1.5 \times 10^{-3}$ grams. One kilogram is $10^{3}$ grams. About how many grains are in the bag?`,
        options: [r`$3 \times 10^{4}$`, r`$3 \times 10^{1}$`, r`$3 \times 10^{-2}$`, r`$3 \times 10^{7}$`],
        correctAnswer: 0,
        explanation: r`Convert first: $4.5 \times 10^{-2}$ kilograms is $4.5 \times 10^{1}$ grams. Then $\frac{4.5 \times 10^{1}}{1.5 \times 10^{-3}} = 3 \times 10^{4}$. $3 \times 10^{1}$ divides with no conversion, $3 \times 10^{-2}$ divides by $10^{3}$ instead of multiplying, and $3 \times 10^{7}$ converts twice.`,
      },
      {
        question: r`A pump delivers $8 \times 10^{-2}$ liters of fluid per second at a steady rate. There are $3.6 \times 10^{3}$ seconds in an hour. How many liters does it deliver per hour?`,
        options: [r`$4.8 \times 10^{0}$`, r`$2.2 \times 10^{-5}$`, r`$2.88 \times 10^{2}$`, r`$2.88 \times 10^{0}$`],
        correctAnswer: 2,
        explanation: r`An hour has more seconds, so multiply: $(8 \times 10^{-2})(3.6 \times 10^{3}) = 28.8 \times 10^{1} = 2.88 \times 10^{2}$. $4.8 \times 10^{0}$ is the amount per minute, $2.2 \times 10^{-5}$ divides instead of multiplying, and $2.88 \times 10^{0}$ lowers the exponent when the decimal moves left.`,
      },
      {
        question: r`A motor turns $9 \times 10^{4}$ times per minute. A minute is $60$ seconds. How many times does the motor turn per second?`,
        options: [r`$1.5 \times 10^{3}$`, r`$5.4 \times 10^{6}$`, r`$2.5 \times 10^{1}$`, r`$1.5 \times 10^{4}$`],
        correctAnswer: 0,
        explanation: r`$\frac{9 \times 10^{4}}{6 \times 10^{1}} = 1.5 \times 10^{3}$, or $90{,}000 \div 60 = 1{,}500$. $5.4 \times 10^{6}$ multiplies by $60$, $2.5 \times 10^{1}$ divides by $3{,}600$ as if the rate were per hour, and $1.5 \times 10^{4}$ drops the power of ten in $60$.`,
      },
      {
        question: r`A probe travels at a steady $1.5 \times 10^{4}$ meters per second. One kilometer is $10^{3}$ meters. How many kilometers does the probe travel in $2 \times 10^{2}$ seconds?`,
        options: [r`$3 \times 10^{6}$`, r`$3 \times 10^{3}$`, r`$3 \times 10^{9}$`, r`$7.5 \times 10^{1}$`],
        correctAnswer: 1,
        explanation: r`Distance is $(1.5 \times 10^{4})(2 \times 10^{2}) = 3 \times 10^{6}$ meters, and dividing by $10^{3}$ gives $3 \times 10^{3}$ kilometers. $3 \times 10^{6}$ is the distance in meters, $3 \times 10^{9}$ multiplies by $10^{3}$, and $7.5 \times 10^{1}$ divides the speed by the time.`,
      },
      {
        question: r`A river carries $2.5 \times 10^{2}$ cubic meters of water past a bridge each second. One day is $8.64 \times 10^{4}$ seconds. How many cubic meters pass the bridge in one day?`,
        options: [r`$9 \times 10^{5}$`, r`$1.5 \times 10^{4}$`, r`$2.16 \times 10^{7}$`, r`$2.16 \times 10^{5}$`],
        correctAnswer: 2,
        explanation: r`$(2.5 \times 10^{2})(8.64 \times 10^{4}) = 21.6 \times 10^{6} = 2.16 \times 10^{7}$. $9 \times 10^{5}$ is the amount in one hour ($3.6 \times 10^{3}$ seconds), $1.5 \times 10^{4}$ is the amount in one minute, and $2.16 \times 10^{5}$ lowers the exponent when the decimal moves left.`,
      },
    ],
  },
  [r`How do you solve an exponential equation whose base is a fraction, such as $\left(\frac{1}{2}\right)^{x} = 4^{x-3}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What value of $x$ satisfies $\left(\frac{1}{5}\right)^{x} = 25^{x-9}$?`,
        options: [r`$18$`, r`$6$`, r`$-6$`, r`$9$`],
        correctAnswer: 1,
        explanation: r`Write both sides in base $5$: $5^{-x} = 5^{2x-18}$, so $-x = 2x - 18$ and $x = 6$. $18$ writes $\frac{1}{5}$ as $5^{1}$ and solves $x = 2x - 18$, $-6$ has a sign slip in the last step, and $9$ only makes the right-hand exponent zero.`,
      },
      {
        question: r`If $4^{x} = \frac{1}{8}$, what is the value of $x$?`,
        options: [r`$-\frac{3}{2}$`, r`$\frac{3}{2}$`, r`$-2$`, r`$-3$`],
        correctAnswer: 0,
        explanation: r`In base $2$: $2^{2x} = 2^{-3}$, so $2x = -3$ and $x = -\frac{3}{2}$. $\frac{3}{2}$ forgets that a reciprocal is a negative exponent, $-2$ divides $8$ by $4$, and $-3$ is the exponent for base $2$ before dividing by $2$.`,
      },
      {
        question: r`What value of $x$ satisfies $\left(\frac{1}{2}\right)^{x+1} = 8^{x-3}$?`,
        options: [r`$5$`, r`$2$`, r`$\frac{5}{2}$`, r`$-2$`],
        correctAnswer: 1,
        explanation: r`In base $2$: $2^{-(x+1)} = 2^{3x-9}$, so $-x - 1 = 3x - 9$, $4x = 8$ and $x = 2$. $5$ leaves out the negative sign and solves $x + 1 = 3x - 9$, $\frac{5}{2}$ applies the negative to $x$ only ($-x + 1 = 3x - 9$), and $-2$ is a sign slip at the end.`,
      },
      {
        question: r`If $\left(\frac{1}{27}\right)^{x} = 9^{x+5}$, what is the value of $x$?`,
        options: [r`$10$`, r`$2$`, r`$-2$`, r`$-10$`],
        correctAnswer: 2,
        explanation: r`In base $3$: $3^{-3x} = 3^{2x+10}$, so $-3x = 2x + 10$ and $x = -2$. Check: $27^{2} = 729 = 9^{3}$. $10$ drops the negative and solves $3x = 2x + 10$, $2$ loses the sign at the end, and $-10$ subtracts $2x$ from $-3x$ to get $-x$.`,
      },
      {
        question: r`What value of $x$ satisfies $7^{3x} = \left(\frac{1}{49}\right)^{x-10}$?`,
        options: [r`$4$`, r`$-20$`, r`$20$`, r`$-4$`],
        correctAnswer: 0,
        explanation: r`$\frac{1}{49} = 7^{-2}$, so the right side is $7^{-2x+20}$. Then $3x = -2x + 20$ and $x = 4$. $-20$ writes $\frac{1}{49}$ as $7^{2}$ and solves $3x = 2x - 20$, $20$ applies the negative to only the constant ($3x = 2x + 20$), and $-4$ is a sign slip at the end.`,
      },
      {
        question: r`If $\left(\frac{1}{4}\right)^{x} = 2^{x-9}$, what is the value of $2^{x}$?`,
        options: [r`$8$`, r`$3$`, r`$\frac{1}{512}$`, r`$64$`],
        correctAnswer: 0,
        explanation: r`$\frac{1}{4} = 2^{-2}$, so $-2x = x - 9$ and $x = 3$; then $2^{3} = 8$. $3$ is $x$, not $2^{x}$; $\frac{1}{512}$ comes from dropping the negative ($2x = x - 9$, $x = -9$); and $64$ is $4^{x}$.`,
      },
    ],
  },
  [r`If $2^{a} = 5$, how do you find $2^{3a}$ or $2^{a+3}$ without finding $a$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`If $5^{m} = 3$, what is the value of $5^{2m}$?`,
        options: [r`$6$`, r`$28$`, r`$75$`, r`$9$`],
        correctAnswer: 3,
        explanation: r`A product in the exponent is a power of a power: $5^{2m} = (5^{m})^{2} = 3^{2} = 9$. $6$ doubles $3$, $28$ adds $3 + 25$, and $75$ is $3 \cdot 25$, the value of $5^{m+2}$.`,
      },
      {
        question: r`If $2^{n} = 7$, what is the value of $2^{n+2}$?`,
        options: [r`$49$`, r`$28$`, r`$11$`, r`$14$`],
        correctAnswer: 1,
        explanation: r`A sum in the exponent is a product of powers: $2^{n+2} = 2^{n} \cdot 2^{2} = 7 \cdot 4 = 28$. $49$ squares $7$, which is $2^{2n}$; $11$ adds $7 + 4$; and $14$ multiplies $7$ by $2$ instead of by $2^{2}$.`,
      },
      {
        question: r`If $3^{p} = 12$, what is the value of $3^{p-1}$?`,
        options: [r`$11$`, r`$4$`, r`$36$`, r`$9$`],
        correctAnswer: 1,
        explanation: r`A difference in the exponent is a quotient of powers: $3^{p-1} = \frac{3^{p}}{3} = \frac{12}{3} = 4$. $11$ subtracts $1$, $36$ multiplies by $3$ (that is $3^{p+1}$), and $9$ subtracts $3$.`,
      },
      {
        question: r`If $10^{c} = 2$, what is the value of $10^{3c}$?`,
        options: [r`$6$`, r`$8$`, r`$2{,}000$`, r`$30$`],
        correctAnswer: 1,
        explanation: r`$10^{3c} = (10^{c})^{3} = 2^{3} = 8$. $6$ multiplies $2$ by $3$, $2{,}000$ is $2 \cdot 10^{3}$, the value of $10^{c+3}$, and $30$ multiplies the exponent's $3$ by the base $10$.`,
      },
      {
        question: r`If $2^{a} = 3$ and $2^{b} = 5$, what is the value of $2^{a+b}$?`,
        options: [r`$8$`, r`$30$`, r`$243$`, r`$15$`],
        correctAnswer: 3,
        explanation: r`$2^{a+b} = 2^{a} \cdot 2^{b} = 3 \cdot 5 = 15$. $8$ adds $3 + 5$, $30$ brings in an extra factor of $2$, and $243$ is $3^{5}$, which treats the sum of exponents as a power of a power.`,
      },
      {
        question: r`If $6^{x} = 12$, what is the value of $6^{2x-1}$?`,
        options: [r`$143$`, r`$23$`, r`$864$`, r`$24$`],
        correctAnswer: 3,
        explanation: r`$6^{2x-1} = \frac{(6^{x})^{2}}{6} = \frac{144}{6} = 24$. $143$ squares and then subtracts $1$, $23$ doubles and subtracts $1$, and $864$ multiplies $144$ by $6$, which is $6^{2x+1}$.`,
      },
    ],
  },
  [r`Both sides of an equation are powers of the same base, but an exponent contains $x^{2}$, as in $3^{x^{2}} \cdot 3^{5} = (3^{x})^{6}$. What do you do?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The equation $5^{x^{2}} \cdot 5^{6} = (5^{x})^{7}$ has two solutions. What is the greater of the two solutions?`,
        options: [r`$1$`, r`$7$`, r`$5$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`Equal bases give $x^{2} + 6 = 7x$, so $x^{2} - 7x + 6 = 0$ and $(x - 1)(x - 6) = 0$. The solutions are $1$ and $6$, and the greater is $6$. $1$ is the smaller solution, $7$ is their sum, and $5$ is their difference.`,
      },
      {
        question: r`What is the positive solution of $\frac{3^{x^{2}}}{3^{10}} = (3^{x})^{3}$?`,
        options: [r`$5$`, r`$2$`, r`$10$`, r`$3$`],
        correctAnswer: 0,
        explanation: r`Equal bases give $x^{2} - 10 = 3x$, so $x^{2} - 3x - 10 = 0$ and $(x - 5)(x + 2) = 0$. The positive solution is $5$. $2$ is the other solution with its sign dropped, $10$ is the constant term, and $3$ is the sum of the two solutions.`,
      },
      {
        question: r`Consider $7^{x^{2}} = (7^{x})^{3} \cdot 7^{28}$. Setting the exponents equal gives a quadratic whose roots are $p$ and $q$, with $p > q$. What is $p - q$?`,
        options: [r`$3$`, r`$28$`, r`$11$`, r`$7$`],
        correctAnswer: 2,
        explanation: r`Equal bases give $x^{2} = 3x + 28$, so $x^{2} - 3x - 28 = 0$ and $(x - 7)(x + 4) = 0$. The solutions are $7$ and $-4$, which differ by $11$. $3$ is their sum, $7$ is one solution, and $28$ is the constant with no factoring done.`,
      },
      {
        question: r`A student solves $4^{x^{2}} \cdot 4^{15} = (4^{x})^{8}$ by writing each side as one power of $4$ and setting the exponents equal. Which quadratic equation results?`,
        options: [r`$x^{2} + 8x + 15 = 0$`, r`$15x^{2} - 8x = 0$`, r`$x^{2} - 8x - 15 = 0$`, r`$x^{2} - 8x + 15 = 0$`],
        correctAnswer: 3,
        explanation: r`The left side is $4^{x^{2}+15}$ (multiplying adds exponents) and the right is $4^{8x}$ (a power of a power multiplies), so $x^{2} + 15 = 8x$, or $x^{2} - 8x + 15 = 0$. $15x^{2} - 8x = 0$ multiplies the exponents on the left, and the other two have a sign slip in moving terms across.`,
      },
      {
        question: r`What is the sum of the two solutions of $2^{x^{2}} \cdot 2^{3x} = 2^{18}$?`,
        options: [r`$3$`, r`$-18$`, r`$-3$`, r`$9$`],
        correctAnswer: 2,
        explanation: r`Equal bases give $x^{2} + 3x = 18$, so $x^{2} + 3x - 18 = 0$ and $(x + 6)(x - 3) = 0$. The solutions are $-6$ and $3$, with sum $-3$. $3$ is only the positive solution, $-18$ is the product of the solutions, and $9$ is their difference.`,
      },
      {
        question: r`The equation $10^{x^{2}} \cdot 10^{8} = (10^{x})^{9}$ has two solutions. What is the product of the two solutions?`,
        options: [r`$9$`, r`$8$`, r`$7$`, r`$-8$`],
        correctAnswer: 1,
        explanation: r`Equal bases give $x^{2} + 8 = 9x$, so $x^{2} - 9x + 8 = 0$ and $(x - 1)(x - 8) = 0$. The solutions are $1$ and $8$, with product $8$. $9$ is their sum, $7$ is their difference, and $-8$ has a sign slip on the constant.`,
      },
    ],
  },
  [r`What are the growth factor and the decay factor for a percent change each period?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A town of $500$ people grows by $20\%$ each year. What is the population after $2$ years?`,
        options: [r`$700$`, r`$600$`, r`$320$`, r`$720$`],
        correctAnswer: 3,
        explanation: r`The growth factor is $1.20$, applied twice: $500(1.2)^{2} = 500(1.44) = 720$. $700$ adds $20\%$ of the original twice, $600$ is the population after one year, and $320$ uses the decay factor $0.80$.`,
      },
      {
        question: r`A lake holds $1{,}200$ fish, and the number falls by $8\%$ each month. Which expression gives the number of fish after $t$ months?`,
        options: [r`$1{,}200(0.08)^{t}$`, r`$1{,}200(0.92)^{t}$`, r`$1{,}200(1.08)^{t}$`, r`$1{,}200(0.80)^{t}$`],
        correctAnswer: 1,
        explanation: r`A decay of $8\%$ leaves $92\%$ each month, so the factor is $1 - 0.08 = 0.92$. A base of $0.08$ keeps only $8\%$ each month, $1.08$ is growth of $8\%$, and $0.80$ is a loss of $20\%$.`,
      },
      {
        question: r`The value of an account, in dollars, after $t$ years is $V = 3{,}000(1.035)^{t}$. By what percent does the value grow each year?`,
        options: [r`$35\%$`, r`$0.035\%$`, r`$103.5\%$`, r`$3.5\%$`],
        correctAnswer: 3,
        explanation: r`The base is $1 + r = 1.035$, so $r = 0.035$, which is $3.5\%$. $35\%$ misplaces the decimal, $0.035\%$ forgets to convert the decimal to a percent, and $103.5\%$ reads the whole factor as the rate.`,
      },
      {
        question: r`The number of bees in a hive after $t$ weeks is modeled by $P = 900(0.6)^{t}$. By what percent does the number of bees decrease each week?`,
        options: [r`$60\%$`, r`$6\%$`, r`$0.4\%$`, r`$40\%$`],
        correctAnswer: 3,
        explanation: r`The base is $1 - r = 0.6$, so $r = 0.4$: a $40\%$ decrease each week. $60\%$ is the part that remains, not the part lost; $6\%$ misreads the decimal; and $0.4\%$ forgets to convert the decimal to a percent.`,
      },
      {
        question: r`A machine is bought for $2{,}000$ dollars and loses $10\%$ of its value each year. What is its value, in dollars, after $2$ years?`,
        options: [r`$1{,}600$`, r`$1{,}620$`, r`$1{,}800$`, r`$2{,}420$`],
        correctAnswer: 1,
        explanation: r`The decay factor is $0.90$, applied twice: $2{,}000(0.9)^{2} = 2{,}000(0.81) = 1{,}620$. $1{,}600$ subtracts $10\%$ of the original twice, $1{,}800$ is the value after one year, and $2{,}420$ uses the growth factor $1.10$.`,
      },
      {
        question: r`A dish starts with $80$ bacteria, and the count grows by $50\%$ each hour. How many bacteria are in the dish after $3$ hours?`,
        options: [r`$200$`, r`$10$`, r`$270$`, r`$180$`],
        correctAnswer: 2,
        explanation: r`The growth factor is $1.5$: $80 \to 120 \to 180 \to 270$, or $80(1.5)^{3} = 270$. $200$ adds $40$ three times, $10$ uses a factor of $0.5$, and $180$ is the count after only two hours.`,
      },
    ],
  },
}
