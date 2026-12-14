import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-exponents-roots-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`For powers of the same base, when do you add, subtract, or multiply the exponents? Simplify $x^3 \cdot x^5$, $\frac{x^9}{x^4}$ and $(x^3)^4$.`]: {
    kind: 'calc',
    more: [
      {
        question: r`A seed tray holds $p^{5}$ rows with $p^{3}$ seeds in each row, where $p > 1$. How many seeds does the tray hold?`,
        options: [r`$p^{8}$`, r`$p^{15}$`, r`$p^{2}$`, r`$p^{5/3}$`],
        correctAnswer: 0,
        explanation: r`The total is rows times seeds per row, and multiplying powers of the same base adds the exponents: $p^{5+3} = p^8$. $p^{15}$ multiplies the exponents, which is the rule for a power of a power. $p^{2}$ subtracts them, the rule for dividing, and $p^{5/3}$ divides them, which no rule does.`,
      },
      {
        question: r`For nonzero $m$, the expression $(m^{6})^{5}$ is divided by $m^{10}$. What single power of $m$ is the quotient?`,
        options: [r`$m^{1}$`, r`$m^{3}$`, r`$m^{40}$`, r`$m^{20}$`],
        correctAnswer: 3,
        explanation: r`The power of a power multiplies, $(m^6)^5 = m^{30}$, and dividing subtracts: $m^{30-10} = m^{20}$. $m^{1}$ adds $6 + 5$ to get $m^{11}$ before subtracting. $m^{3}$ divides 30 by 10 instead of subtracting, and $m^{40}$ adds the 10 instead of subtracting it.`,
      },
      {
        question: r`A memory card holds $2^{30}$ bytes, and each song file uses $2^{12}$ bytes. How many song files can the card hold?`,
        options: [r`$2^{18}$`, r`$2^{42}$`, r`$2^{2.5}$`, r`$1^{18}$`],
        correctAnswer: 0,
        explanation: r`The number of files is the quotient $\frac{2^{30}}{2^{12}}$, and dividing powers of the same base subtracts the exponents: $2^{18}$. $2^{42}$ adds the exponents, as if multiplying. $2^{2.5}$ divides 30 by 12, and $1^{18}$ also divides the bases, but the base stays 2.`,
      },
      {
        question: r`For all real $k$, which expression is equivalent to the product $(k^{2})^{3} \cdot (k^{3})^{2}$?`,
        options: [r`$k^{10}$`, r`$k^{12}$`, r`$k^{36}$`, r`$2k^{6}$`],
        correctAnswer: 1,
        explanation: r`Each power of a power multiplies: $(k^2)^3 = k^6$ and $(k^3)^2 = k^6$. Multiplying those adds the exponents: $k^{6+6} = k^{12}$. $k^{10}$ adds inside each power of a power ($2 + 3$ twice), $k^{36}$ multiplies $6 \cdot 6$ at the last step, and $2k^{6}$ treats the product as the sum $k^6 + k^6$.`,
      },
      {
        question: r`For nonzero $w$, the numerator $w^{3} \cdot w^{8}$ is divided by the denominator $w^{2} \cdot w$. What single power of $w$ results?`,
        options: [r`$w^{9}$`, r`$w^{21}$`, r`$w^{8}$`, r`$w^{11/3}$`],
        correctAnswer: 2,
        explanation: r`Add within the numerator, $w^{11}$, and within the denominator, $w^{2} \cdot w^{1} = w^3$. Then subtract: $w^{11-3} = w^8$. $w^{9}$ forgets that the lone $w$ is $w^1$, $w^{21}$ multiplies $3 \cdot 8$ in the numerator, and $w^{11/3}$ divides 11 by 3 instead of subtracting.`,
      },
      {
        question: r`Using exponent rules, evaluate $\frac{10^{3} \cdot 10^{5}}{(10^{2})^{3}}$ as an ordinary number or power of ten.`,
        options: [r`$1{,}000$`, r`$10^{9}$`, r`$10^{-2}$`, r`$100$`],
        correctAnswer: 3,
        explanation: r`The numerator is $10^{3+5} = 10^8$ and the denominator is $10^{2 \cdot 3} = 10^6$, so the value is $10^{8-6} = 10^2 = 100$. $1{,}000$ adds $2 + 3$ in the denominator. $10^{9}$ multiplies $3 \cdot 5$ in the numerator, and $10^{-2}$ subtracts in the wrong order ($6 - 8$).`,
      },
    ],
  },
  [r`Simplify $(2x^3)^4$. What happens to the coefficient, and which two wrong answers should you avoid?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A square rug has sides of length $4n^{3}$ feet. Which expression gives the area of the rug, in square feet?`,
        options: [r`$4n^{6}$`, r`$8n^{6}$`, r`$16n^{5}$`, r`$16n^{6}$`],
        correctAnswer: 3,
        explanation: r`The area is $(4n^3)^2$, and the outside power goes to both factors: $4^2 = 16$ and $(n^3)^2 = n^6$. $4n^{6}$ leaves the 4 out of the power, and $8n^{6}$ multiplies 4 by 2 instead of squaring it. $16n^{5}$ adds the exponents 3 and 2 instead of multiplying them.`,
      },
      {
        question: r`For all real $a$, which expression is equivalent to $(-2a^{5})^{3}$, where the negative sign is inside the parentheses?`,
        options: [r`$-2a^{15}$`, r`$-6a^{15}$`, r`$-8a^{15}$`, r`$8a^{15}$`],
        correctAnswer: 2,
        explanation: r`The cube goes to every factor, including $-2$: $(-2)^3 = -8$ and $(a^5)^3 = a^{15}$. $-2a^{15}$ leaves the coefficient out of the power, and $-6a^{15}$ multiplies $-2$ by 3 instead of cubing it. $8a^{15}$ loses the sign, but an odd power of a negative number is negative.`,
      },
      {
        question: r`Squaring the monomial $3x^{2}y^{4}$ gives which expression, for all real $x$ and $y$?`,
        options: [r`$3x^{4}y^{8}$`, r`$9x^{4}y^{8}$`, r`$6x^{4}y^{8}$`, r`$9x^{4}y^{6}$`],
        correctAnswer: 1,
        explanation: r`The square applies to all three factors: $3^2 = 9$, $(x^2)^2 = x^4$ and $(y^4)^2 = y^8$. $3x^{4}y^{8}$ leaves the 3 unsquared, and $6x^{4}y^{8}$ doubles it instead. $9x^{4}y^{6}$ adds 2 to the exponent of $y$ instead of multiplying by 2.`,
      },
      {
        question: r`Raise the fraction $\frac{2p^{3}}{q}$ to the fourth power, where $q \neq 0$. Which result is correct?`,
        options: [r`$\frac{2p^{12}}{q^{4}}$`, r`$\frac{16p^{12}}{q}$`, r`$\frac{16p^{12}}{q^{4}}$`, r`$\frac{8p^{12}}{q^{4}}$`],
        correctAnswer: 2,
        explanation: r`A power outside a fraction goes to every factor on top and on the bottom: $2^4 = 16$, $(p^3)^4 = p^{12}$ and $q^4$. $\frac{2p^{12}}{q^{4}}$ leaves the 2 out, and $\frac{8p^{12}}{q^{4}}$ computes $2 \cdot 4$ instead of $2^4$. $\frac{16p^{12}}{q}$ forgets to raise the denominator to the power.`,
      },
      {
        question: r`For all real $r$, the product $(2r^{2})^{3} \cdot (3r)^{2}$ simplifies to which expression?`,
        options: [r`$72r^{8}$`, r`$6r^{8}$`, r`$36r^{8}$`, r`$72r^{12}$`],
        correctAnswer: 0,
        explanation: r`Apply each outside power to every factor: $(2r^2)^3 = 8r^6$ and $(3r)^2 = 9r^2$. Multiplying gives $72r^{8}$. $6r^{8}$ never raises the coefficients, $36r^{8}$ multiplies $2 \cdot 3$ and $3 \cdot 2$ instead of cubing and squaring, and $72r^{12}$ multiplies the exponents 6 and 2 instead of adding.`,
      },
      {
        question: r`For nonzero $c$, the expression $(5c^{2})^{2}$ is divided by $5c$. Which expression is the result?`,
        options: [r`$c^{3}$`, r`$5c^{3}$`, r`$2c^{3}$`, r`$20c^{3}$`],
        correctAnswer: 1,
        explanation: r`Square both factors first: $(5c^2)^2 = 25c^4$. Then divide: $25 \div 5 = 5$ and $c^{4-1} = c^3$, giving $5c^3$. $c^{3}$ leaves the 5 unsquared, so the 5s cancel, and $2c^{3}$ doubles the 5 instead of squaring it. $20c^{3}$ subtracts the coefficients instead of dividing.`,
      },
    ],
  },
  [r`How do you simplify $\frac{9^5}{3^4}$, and how do you find $k$ if $(x^k)^3 \cdot x^2 = x^{20}$ for all $x$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Written as a single power of 2, the quotient $\frac{8^{3}}{4^{2}}$ equals which of the following?`,
        options: [r`$2^{5}$`, r`$2^{1}$`, r`$2^{13}$`, r`$2^{7}$`],
        correctAnswer: 0,
        explanation: r`Match the bases: $8^3 = (2^3)^3 = 2^9$ and $4^2 = (2^2)^2 = 2^4$, so the quotient is $2^{9-4} = 2^5$. $2^{1}$ subtracts $3 - 2$ without matching the bases, and $2^{13}$ adds the exponents. $2^{7}$ rewrites $4^2$ as $2^2$, forgetting the power on 4.`,
      },
      {
        question: r`Matching exponents, find the missing exponent $a$ that makes $x^{4} \cdot (x^{a})^{3} = x^{19}$ true for every positive $x$.`,
        options: [r`$5$`, r`$12$`, r`$15$`, r`$\frac{23}{3}$`],
        correctAnswer: 0,
        explanation: r`The left side is $x^{4 + 3a}$, so the exponents must agree: $4 + 3a = 19$, $3a = 15$ and $a = 5$. $12$ adds $a + 3$ instead of multiplying, solving $4 + a + 3 = 19$. $15$ stops before dividing by 3, and $\frac{23}{3}$ moves the 4 across without changing its sign.`,
      },
      {
        question: r`Rewrite both sides with base 2 to solve $4^{x} = 8$. What is the value of $x$?`,
        options: [r`$\frac{3}{2}$`, r`$\frac{2}{3}$`, r`$2$`, r`$3$`],
        correctAnswer: 0,
        explanation: r`With base 2, $4^x = 2^{2x}$ and $8 = 2^3$, so $2x = 3$ and $x = \frac{3}{2}$. Check: $4^{3/2} = 2^3 = 8$. $\frac{2}{3}$ divides the wrong way, $2$ divides 8 by 4, and $3$ forgets that $4 = 2^2$ on the left.`,
      },
      {
        question: r`If $\frac{25^{3} \cdot 5}{125^{2}} = 5^{k}$, what is the value of $k$?`,
        options: [r`$0$`, r`$2$`, r`$1$`, r`$13$`],
        correctAnswer: 2,
        explanation: r`Match the bases: $25^3 = 5^6$, the lone 5 is $5^1$, and $125^2 = 5^6$. So $5^{6+1-6} = 5^1$ and $k = 1$. $0$ forgets that the lone 5 counts as $5^1$, $2$ rewrites $125^2$ as $5^5$ by adding $3 + 2$, and $13$ adds the denominator's exponent instead of subtracting it.`,
      },
      {
        question: r`For all nonzero $x$, $\frac{x^{2n}}{x^{5}} = (x^{3})^{3}$. Find the value of $n$ by matching exponents.`,
        options: [r`$7$`, r`$2$`, r`$5.5$`, r`$4.5$`],
        correctAnswer: 0,
        explanation: r`The left side is $x^{2n-5}$ and the right side is $x^9$, so $2n - 5 = 9$, $2n = 14$ and $n = 7$. $5.5$ adds the exponents on the right ($3 + 3 = 6$), and $4.5$ ignores the denominator. $2$ moves the 5 across without changing its sign, solving $2n = 4$.`,
      },
      {
        question: r`A biologist records a count as $16^{3}$ and wants it as a power of 2. Which power of 2 is it?`,
        options: [r`$2^{7}$`, r`$2^{48}$`, r`$2^{12}$`, r`$2^{24}$`],
        correctAnswer: 2,
        explanation: r`Since $16 = 2^4$, $16^3 = (2^4)^3 = 2^{12}$. $2^{7}$ adds $4 + 3$ instead of multiplying, and $2^{48}$ multiplies the base 16 by 3. $2^{24}$ writes 16 as $2^8$, halving 16 instead of finding the power of 2 that equals it.`,
      },
    ],
  },
  [r`What is $2^5 + 2^5$ as a single power of 2? Can $x^3 + x^5$ or $x^3 + x^3$ be combined?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two equal terms are added in $2^{9} + 2^{9}$. Written as one power, what is the sum?`,
        options: [r`$2^{18}$`, r`$4^{9}$`, r`$2^{10}$`, r`$4^{18}$`],
        correctAnswer: 2,
        explanation: r`Two copies of $2^9$ is $2 \cdot 2^9 = 2^{1+9} = 2^{10}$. $2^{18}$ adds the exponents, which is the rule for multiplying, not adding. $4^{9}$ adds the bases, and $4^{18}$ makes both mistakes.`,
      },
      {
        question: r`For all real $x$, which expression is equivalent to the sum $x^{4} + x^{4} + x^{4}$?`,
        options: [r`$3x^{4}$`, r`$x^{12}$`, r`$3x^{12}$`, r`$x^{7}$`],
        correctAnswer: 0,
        explanation: r`These are like terms, so add the coefficients: three copies of $x^4$ is $3x^4$. $x^{12}$ treats the sum as the product $x^4 \cdot x^4 \cdot x^4$, and $3x^{12}$ mixes the two ideas. $x^{7}$ adds the count of terms to the exponent.`,
      },
      {
        question: r`An astronomer adds ten copies of $10^{6}$ together. Which power equals the total?`,
        options: [r`$10^{60}$`, r`$10^{7}$`, r`$100^{6}$`, r`$10^{16}$`],
        correctAnswer: 1,
        explanation: r`Ten copies of $10^6$ is $10 \cdot 10^6 = 10^{1+6} = 10^7$. $10^{60}$ multiplies the exponent by the number of copies, which would describe a product of ten factors. $100^{6}$ adds the bases, and $10^{16}$ adds 10 to the exponent.`,
      },
      {
        question: r`For all real $x$, the like terms in $3x^{4} + 2x^{4}$ combine to give which expression?`,
        options: [r`$5x^{4}$`, r`$5x^{8}$`, r`$6x^{8}$`, r`$6x^{4}$`],
        correctAnswer: 0,
        explanation: r`Adding like terms adds the coefficients and keeps the power: $3x^4 + 2x^4 = 5x^4$. $5x^{8}$ also adds the exponents, which only happens when multiplying. $6x^{8}$ is the product $3x^4 \cdot 2x^4$, and $6x^{4}$ multiplies the coefficients while keeping the power.`,
      },
      {
        question: r`Rewrite each term with base 2: if $8^{5} + 8^{5} = 2^{m}$, what is the value of $m$?`,
        options: [r`$30$`, r`$16$`, r`$15$`, r`$10$`],
        correctAnswer: 1,
        explanation: r`Each term is $8^5 = 2^{15}$, and two copies of $2^{15}$ is $2 \cdot 2^{15} = 2^{16}$, so $m = 16$. $30$ adds the exponents as if multiplying, and $15$ forgets that there are two copies. $10$ adds $5 + 5$ without first rewriting 8 as $2^3$.`,
      },
      {
        question: r`A difference of two powers of 3, $3^{10} - 3^{9}$, is equal to which expression?`,
        options: [r`$3^{1}$`, r`$3^{9}$`, r`$2 \cdot 3^{10}$`, r`$2 \cdot 3^{9}$`],
        correctAnswer: 3,
        explanation: r`Write $3^{10}$ as three copies of $3^9$: $3 \cdot 3^9 - 1 \cdot 3^9 = 2 \cdot 3^9$. $3^{1}$ subtracts the exponents, which is the rule for dividing. $3^{9}$ treats $3^{10}$ as only two copies of $3^9$, and $2 \cdot 3^{10}$ keeps the wrong power.`,
      },
    ],
  },
  [r`What is $4^{-2}$, and how do you rewrite $\frac{x^{-3}}{y^{-2}}$ and $5x^{-2}$ with positive exponents?`]: {
    kind: 'calc',
    more: [
      {
        question: r`For nonzero $x$, which expression is equivalent to $\frac{3}{x^{-2}}$ written without negative exponents?`,
        options: [r`$\frac{1}{3x^{2}}$`, r`$3x^{2}$`, r`$-3x^{2}$`, r`$\frac{3}{x^{2}}$`],
        correctAnswer: 1,
        explanation: r`A factor with a negative exponent crosses the fraction bar and its exponent turns positive, so $x^{-2}$ in the denominator becomes $x^2$ in the numerator: $3x^2$. $\frac{1}{3x^{2}}$ moves the 3 as well, and $\frac{3}{x^{2}}$ drops the sign without moving the factor. $-3x^{2}$ reads the negative exponent as a negative number.`,
      },
      {
        question: r`For nonzero $x$, the whole product $2x$ is raised to the power $-3$. Which expression is equivalent to $(2x)^{-3}$?`,
        options: [r`$\frac{2}{x^{3}}$`, r`$-8x^{3}$`, r`$\frac{1}{8x^{3}}$`, r`$\frac{8}{x^{3}}$`],
        correctAnswer: 2,
        explanation: r`Here the exponent belongs to the whole product, so the whole product moves: $\frac{1}{(2x)^3} = \frac{1}{8x^3}$. $\frac{2}{x^{3}}$ treats it as $2x^{-3}$, where only $x$ carries the exponent. $\frac{8}{x^{3}}$ cubes the 2 but leaves it on top, and $-8x^{3}$ reads the negative exponent as a negative sign.`,
      },
      {
        question: r`Using reciprocals, find the value of the quotient $\frac{4^{-1}}{2^{-3}}$.`,
        options: [r`$\frac{1}{2}$`, r`$2$`, r`$\frac{1}{32}$`, r`$-2$`],
        correctAnswer: 1,
        explanation: r`$4^{-1} = \frac{1}{4}$ and $2^{-3} = \frac{1}{8}$, so the quotient is $\frac{1}{4} \div \frac{1}{8} = 2$. Equivalently, both factors cross the bar: $\frac{2^3}{4} = 2$. $\frac{1}{2}$ flips the quotient, $\frac{1}{32}$ multiplies the two reciprocals instead of dividing, and $-2$ treats the negative exponents as negative signs.`,
      },
      {
        question: r`For nonzero $x$ and $y$, simplify $\frac{10x^{3}y^{-2}}{2x^{-1}y^{4}}$ so that every exponent is positive.`,
        options: [r`$\frac{5x^{2}}{y^{6}}$`, r`$\frac{5x^{4}}{y^{6}}$`, r`$5x^{4}y^{2}$`, r`$\frac{8x^{4}}{y^{6}}$`],
        correctAnswer: 1,
        explanation: r`Numbers: $10 \div 2 = 5$. For $x$: $3 - (-1) = 4$. For $y$: $-2 - 4 = -6$, so $y^6$ goes in the denominator: $\frac{5x^4}{y^6}$. $\frac{5x^{2}}{y^{6}}$ computes $3 + (-1)$, $5x^{4}y^{2}$ computes $-2 + 4$ for $y$, and $\frac{8x^{4}}{y^{6}}$ subtracts the coefficients.`,
      },
      {
        question: r`Recall that a zero exponent gives 1. What is the value of $7^{0} - 7^{-1}$?`,
        options: [r`$-\frac{1}{7}$`, r`$8$`, r`$\frac{6}{7}$`, r`$-6$`],
        correctAnswer: 2,
        explanation: r`$7^0 = 1$ and $7^{-1} = \frac{1}{7}$, so the value is $1 - \frac{1}{7} = \frac{6}{7}$. $-\frac{1}{7}$ treats $7^0$ as 0. $8$ reads $7^{-1}$ as $-7$, a negative number instead of a reciprocal, and $-6$ ignores the negative exponent, subtracting 7 itself.`,
      },
      {
        question: r`A 64-gram sample of a substance shrinks so that after $h$ hours, $64 \cdot 2^{-h}$ grams remain. How many grams remain after 3 hours?`,
        options: [r`$-512$`, r`$512$`, r`$8$`, r`$-384$`],
        correctAnswer: 2,
        explanation: r`$2^{-3} = \frac{1}{8}$, so $64 \cdot \frac{1}{8} = 8$ grams. $-512$ reads $2^{-3}$ as $-8$, and $512$ drops the negative sign altogether. $-384$ multiplies 64 by $2 \cdot (-3) = -6$. A mass cannot be negative, which rules out two of these at once.`,
      },
    ],
  },
  [r`What are $(-3)^2$ and $-3^2$, and when is a power of a negative base negative?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Compare a negative base with a negated power: what is the value of $(-2)^{4} - 2^{4}$?`,
        options: [r`$32$`, r`$0$`, r`$-32$`, r`$-16$`],
        correctAnswer: 1,
        explanation: r`$(-2)^4 = 16$ because the power is even, and $2^4 = 16$, so the difference is 0. $-32$ makes $(-2)^4$ negative, and $32$ makes the subtracted $2^4$ negative. $-16$ multiplies by 4 instead of raising to the 4th power.`,
      },
      {
        question: r`Watch the parentheses: what is the value of $-4^{2} + (-4)^{3}$?`,
        options: [r`$-48$`, r`$48$`, r`$-80$`, r`$80$`],
        correctAnswer: 2,
        explanation: r`Without parentheses, $-4^2 = -16$. With them, $(-4)^3 = -64$ because the power is odd. The sum is $-16 + (-64) = -80$. $-48$ reads $-4^2$ as 16, $48$ makes the odd power positive, and $80$ makes both mistakes.`,
      },
      {
        question: r`When $x = -3$, what is the value of the expression $-x^{2}$?`,
        options: [r`$9$`, r`$-9$`, r`$6$`, r`$-6$`],
        correctAnswer: 1,
        explanation: r`Square first, then apply the negative sign: $x^2 = (-3)^2 = 9$, so $-x^2 = -9$. $9$ treats $-x^2$ as $(-x)^2$. $6$ and $-6$ multiply by 2 instead of squaring.`,
      },
      {
        question: r`Substitute $x = -2$ into $x^{3} - x^{2}$. What value results?`,
        options: [r`$-12$`, r`$-4$`, r`$4$`, r`$12$`],
        correctAnswer: 0,
        explanation: r`$(-2)^3 = -8$ (odd power) and $(-2)^2 = 4$ (even power), so $-8 - 4 = -12$. $-4$ makes the square negative, giving $-8 + 4$. $4$ makes the cube positive, giving $8 - 4$, and $12$ makes both mistakes.`,
      },
      {
        question: r`Only one of these powers of a negative base is a negative number. Which one?`,
        options: [r`$(-2)^{5}$`, r`$(-2)^{6}$`, r`$(-3)^{4}$`, r`$(-1)^{12}$`],
        correctAnswer: 0,
        explanation: r`A negative base gives a negative result only for an odd power, and 5 is the only odd exponent: $(-2)^5 = -32$. $(-2)^{6} = 64$, $(-3)^{4} = 81$ and $(-1)^{12} = 1$ all have even exponents, so they are positive.`,
      },
      {
        question: r`Using the even and odd power rule, find the value of $(-1)^{15} + (-1)^{16} - 1^{17}$.`,
        options: [r`$1$`, r`$-3$`, r`$-1$`, r`$3$`],
        correctAnswer: 2,
        explanation: r`$(-1)^{15} = -1$ (odd), $(-1)^{16} = 1$ (even) and $1^{17} = 1$, so the value is $-1 + 1 - 1 = -1$. $1$ makes the odd power positive, and $-3$ makes the even power negative. $3$ adds the last term instead of subtracting it and makes every power positive.`,
      },
    ],
  },
  [r`Simplify $\sqrt{72}$, and $\sqrt{18x^6y^3}$ for positive $x$ and $y$. What do you pull out of the radical?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A square courtyard covers 200 square meters. In simplest radical form, how long is one side of the courtyard, in meters?`,
        options: [r`$100\sqrt{2}$`, r`$2\sqrt{10}$`, r`$100$`, r`$10\sqrt{2}$`],
        correctAnswer: 3,
        explanation: r`The side is $\sqrt{200}$. The largest perfect-square factor is 100, so $\sqrt{200} = \sqrt{100} \cdot \sqrt{2} = 10\sqrt{2}$. $100\sqrt{2}$ pulls out 100 itself instead of its root, $2\sqrt{10}$ swaps the outside and inside numbers, and $100$ halves 200 instead of taking a root.`,
      },
      {
        question: r`For positive $k$, the radical $\sqrt{18k^{2}}$ equals $12\sqrt{2}$. What is the value of $k$?`,
        options: [r`$4$`, r`$\frac{4}{3}$`, r`$2$`, r`$2\sqrt{2}$`],
        correctAnswer: 0,
        explanation: r`Simplify: $\sqrt{18k^2} = \sqrt{9k^2} \cdot \sqrt{2} = 3k\sqrt{2}$. Then $3k = 12$, so $k = 4$. $\frac{4}{3}$ pulls out 9 instead of its root 3. $2$ leaves $k^2$ outside without halving its exponent ($3k^2 = 12$), and $2\sqrt{2}$ squares 12 but not $\sqrt{2}$, solving $18k^2 = 144$.`,
      },
      {
        question: r`In simplest radical form, $\sqrt{n} = 5\sqrt{3}$. Working backward, what is the value of $n$?`,
        options: [r`$75$`, r`$15$`, r`$45$`, r`$225$`],
        correctAnswer: 0,
        explanation: r`Square the outside number to move it back inside: $5\sqrt{3} = \sqrt{25 \cdot 3} = \sqrt{75}$, so $n = 75$. $15$ multiplies 5 by 3 without squaring the 5, and $45$ swaps the numbers ($3\sqrt{5} = \sqrt{45}$). $225$ squares both numbers, $(5 \cdot 3)^2$.`,
      },
      {
        question: r`For positive $t$, which expression is the simplest radical form of $\sqrt{45t^{3}}$?`,
        options: [r`$3t\sqrt{5t}$`, r`$9t\sqrt{5t}$`, r`$3t\sqrt{5}$`, r`$5t\sqrt{3t}$`],
        correctAnswer: 0,
        explanation: r`Split off the perfect squares: $\sqrt{9t^2} \cdot \sqrt{5t} = 3t\sqrt{5t}$. $9t\sqrt{5t}$ pulls out 9 instead of its root 3, and $3t\sqrt{5}$ loses the leftover $t$ under the radical. $5t\sqrt{3t}$ swaps the 3 and the 5.`,
      },
      {
        question: r`When $\sqrt{252}$ is fully simplified to the form $a\sqrt{b}$ with positive integers, which number is left under the radical as $b$?`,
        options: [r`$28$`, r`$63$`, r`$7$`, r`$126$`],
        correctAnswer: 2,
        explanation: r`The largest perfect-square factor of 252 is 36, so $\sqrt{252} = 6\sqrt{7}$ and $b = 7$. $63$ stops after pulling out only 4 ($2\sqrt{63}$), and $28$ stops after pulling out only 9 ($3\sqrt{28}$); both still have a square factor inside. $126$ halves 252.`,
      },
      {
        question: r`For positive $a$, an odd power sits under the root in $\sqrt{a^{9}}$. Which expression is its simplest radical form?`,
        options: [r`$a^{3}\sqrt{a}$`, r`$a^{7}\sqrt{a}$`, r`$a^{4}\sqrt{a}$`, r`$a^{8}\sqrt{a}$`],
        correctAnswer: 2,
        explanation: r`Split $a^9$ into the even power $a^8$ and one leftover $a$: $\sqrt{a^8} \cdot \sqrt{a} = a^4\sqrt{a}$. $a^{8}\sqrt{a}$ forgets to halve the exponent of the square, $a^{7}\sqrt{a}$ subtracts 2 instead of halving, and $a^{3}\sqrt{a}$ divides 9 by 3 as if taking a cube root.`,
      },
    ],
  },
  [r`Simplify $\sqrt{48} + \sqrt{27} - \sqrt{3}$ and $(2\sqrt{6})(5\sqrt{3})$. When can radicals be added, and how are they multiplied?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A garden path has two straight pieces with lengths $\sqrt{50}$ and $\sqrt{18}$ meters. What is the total length of the path, in meters?`,
        options: [r`$2\sqrt{17}$`, r`$8\sqrt{2}$`, r`$15\sqrt{2}$`, r`$8\sqrt{4}$`],
        correctAnswer: 1,
        explanation: r`Simplify each piece: $\sqrt{50} = 5\sqrt{2}$ and $\sqrt{18} = 3\sqrt{2}$. Same inside, so add the outsides: $8\sqrt{2}$. $2\sqrt{17}$ adds under the radical ($\sqrt{68}$), which is not allowed. $15\sqrt{2}$ multiplies 5 by 3, and $8\sqrt{4}$ also adds the insides.`,
      },
      {
        question: r`Multiply and simplify fully: what does the product $(4\sqrt{3})(2\sqrt{6})$ equal?`,
        options: [r`$24$`, r`$18\sqrt{2}$`, r`$72\sqrt{2}$`, r`$24\sqrt{2}$`],
        correctAnswer: 3,
        explanation: r`Outside times outside and inside times inside: $8\sqrt{18}$. Then $\sqrt{18} = 3\sqrt{2}$, so the product is $24\sqrt{2}$. $24$ adds the insides ($8\sqrt{9}$), and $18\sqrt{2}$ adds the outsides ($6\sqrt{18}$). $72\sqrt{2}$ pulls 9 out of $\sqrt{18}$ instead of its root 3.`,
      },
      {
        question: r`Combine the radicals in $3\sqrt{8} - \sqrt{2} + \sqrt{32}$. Which expression is the result?`,
        options: [r`$6\sqrt{2}$`, r`$11\sqrt{2}$`, r`$9\sqrt{2}$`, r`$3\sqrt{38}$`],
        correctAnswer: 2,
        explanation: r`Simplify first: $3\sqrt{8} = 3 \cdot 2\sqrt{2} = 6\sqrt{2}$ and $\sqrt{32} = 4\sqrt{2}$. Then $6\sqrt{2} - \sqrt{2} + 4\sqrt{2} = 9\sqrt{2}$. $6\sqrt{2}$ drops the 2 that comes out of $\sqrt{8}$, $11\sqrt{2}$ adds the $\sqrt{2}$ instead of subtracting it, and $3\sqrt{38}$ combines the insides.`,
      },
      {
        question: r`A rectangle is $2\sqrt{15}$ inches long and $\sqrt{5}$ inches wide. What is its area, in square inches?`,
        options: [r`$4\sqrt{5}$`, r`$50\sqrt{3}$`, r`$5\sqrt{6}$`, r`$10\sqrt{3}$`],
        correctAnswer: 3,
        explanation: r`Area is length times width: $2\sqrt{15 \cdot 5} = 2\sqrt{75} = 2 \cdot 5\sqrt{3} = 10\sqrt{3}$. $4\sqrt{5}$ adds the insides ($2\sqrt{20}$), and $50\sqrt{3}$ pulls 25 out of $\sqrt{75}$ instead of its root 5. $5\sqrt{6}$ moves the outside 2 inside without squaring it, giving $\sqrt{150}$.`,
      },
      {
        question: r`Simplify the radical $\sqrt{36 + 64}$ to a whole number.`,
        options: [r`$14$`, r`$10$`, r`$100$`, r`$48$`],
        correctAnswer: 1,
        explanation: r`Add inside the radical first: $\sqrt{100} = 10$. A square root cannot be split over a sum, so $\sqrt{36} + \sqrt{64} = 14$ is wrong. $100$ never takes the root, and $48$ multiplies $6 \cdot 8$.`,
      },
      {
        question: r`Simplify each term first, then combine: what does $5\sqrt{12} - 2\sqrt{27}$ equal?`,
        options: [r`$4\sqrt{3}$`, r`$16\sqrt{3}$`, r`$2\sqrt{3}$`, r`$-\sqrt{3}$`],
        correctAnswer: 0,
        explanation: r`$5\sqrt{12} = 5 \cdot 2\sqrt{3} = 10\sqrt{3}$ and $2\sqrt{27} = 2 \cdot 3\sqrt{3} = 6\sqrt{3}$, so the difference is $4\sqrt{3}$. $16\sqrt{3}$ adds instead of subtracting. $2\sqrt{3}$ pulls out 4 and 9 instead of 2 and 3 ($20\sqrt{3} - 18\sqrt{3}$), and $-\sqrt{3}$ drops the outside 5 and 2.`,
      },
    ],
  },
  [r`A square has sides of length $\sqrt{12} + \sqrt{3}$ inches. What is its area, and which two steps avoid the traps?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Simplify the side first, then square: what is the value of $(\sqrt{8} + \sqrt{2})^{2}$?`,
        options: [r`$18$`, r`$10$`, r`$9$`, r`$6$`],
        correctAnswer: 0,
        explanation: r`$\sqrt{8} = 2\sqrt{2}$, so the sum is $3\sqrt{2}$, and $(3\sqrt{2})^2 = 9 \cdot 2 = 18$. $10$ squares each term separately ($8 + 2$), which is not how a sum is squared. $9$ squares only the 3, and $6$ multiplies 3 by 2 without squaring.`,
      },
      {
        question: r`A square sign is $2\sqrt{5} + \sqrt{20}$ feet on each side. Find its area in square feet.`,
        options: [r`$40$`, r`$16$`, r`$20$`, r`$80$`],
        correctAnswer: 3,
        explanation: r`$\sqrt{20} = 2\sqrt{5}$, so the side is $4\sqrt{5}$, and the area is $(4\sqrt{5})^2 = 16 \cdot 5 = 80$. $40$ squares each term separately ($20 + 20$). $16$ squares only the 4, and $20$ squares only the $\sqrt{5}$.`,
      },
      {
        question: r`A circle has a radius of $5\sqrt{2}$ centimeters. Using $A = \pi r^{2}$, what is its area, in square centimeters?`,
        options: [r`$50\pi$`, r`$10\pi$`, r`$25\pi$`, r`$100\pi$`],
        correctAnswer: 0,
        explanation: r`Square both parts of the radius: $(5\sqrt{2})^2 = 25 \cdot 2 = 50$, so the area is $50\pi$. $25\pi$ squares only the 5, and $10\pi$ multiplies 5 by 2 without squaring. $100\pi$ squares the product $5 \cdot 2$.`,
      },
      {
        question: r`Each side of a square window is $\sqrt{75} - \sqrt{27}$ inches. What is the area of the window, in square inches?`,
        options: [r`$48$`, r`$4$`, r`$12$`, r`$6$`],
        correctAnswer: 2,
        explanation: r`$\sqrt{75} = 5\sqrt{3}$ and $\sqrt{27} = 3\sqrt{3}$, so the side is $2\sqrt{3}$ and the area is $4 \cdot 3 = 12$. $48$ squares each term separately ($75 - 27$). $4$ squares only the 2, and $6$ multiplies 2 by 3 without squaring the 2.`,
      },
      {
        question: r`A cube has edges of length $\sqrt{2} + \sqrt{8}$ centimeters. What is the volume of the cube, in cubic centimeters?`,
        options: [r`$27\sqrt{2}$`, r`$54\sqrt{2}$`, r`$54$`, r`$18\sqrt{2}$`],
        correctAnswer: 1,
        explanation: r`Simplify the edge: $\sqrt{8} = 2\sqrt{2}$, so the edge is $3\sqrt{2}$. Cube both parts: $27 \cdot (\sqrt{2})^3 = 27 \cdot 2\sqrt{2} = 54\sqrt{2}$. $27\sqrt{2}$ cubes only the 3, and $54$ treats $(\sqrt{2})^3$ as 2. $18\sqrt{2}$ cubes each term separately ($2\sqrt{2} + 16\sqrt{2}$).`,
      },
      {
        question: r`A rectangle's width is $\sqrt{3} + \sqrt{12}$ meters, and its length is twice its width. What is its area, in square meters?`,
        options: [r`$30$`, r`$54$`, r`$18$`, r`$108$`],
        correctAnswer: 1,
        explanation: r`The width simplifies to $\sqrt{3} + 2\sqrt{3} = 3\sqrt{3}$ and the length is $6\sqrt{3}$, so the area is $18 \cdot 3 = 54$. $30$ squares the terms separately, $2(3 + 12)$. $18$ multiplies the outside numbers but forgets $\sqrt{3} \cdot \sqrt{3} = 3$, and $108$ squares the length alone, $(6\sqrt{3})^2$.`,
      },
    ],
  },
  [r`What does $x^{m/n}$ mean? Evaluate $27^{2/3}$ and $16^{-3/4}$.`]: {
    kind: 'calc',
    more: [
      {
        question: r`The denominator of the exponent is the root. What is the value of $32^{2/5}$?`,
        options: [r`$12.8$`, r`$2$`, r`$\frac{1}{4}$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`Take the fifth root first, $\sqrt[5]{32} = 2$, then square: $2^2 = 4$. $12.8$ multiplies 32 by $\frac{2}{5}$. $2$ stops at the root without applying the power, and $\frac{1}{4}$ takes a reciprocal that only a negative exponent calls for.`,
      },
      {
        question: r`A negative fractional exponent appears in $9^{-3/2}$. What is its value?`,
        options: [r`$\frac{1}{3}$`, r`$\frac{1}{729}$`, r`$-27$`, r`$\frac{1}{27}$`],
        correctAnswer: 3,
        explanation: r`Square root first, $\sqrt{9} = 3$, then cube, $27$, then the negative sign gives the reciprocal: $\frac{1}{27}$. $\frac{1}{3}$ stops at the root, and $\frac{1}{729}$ cubes 9 without taking the root. $-27$ reads the negative exponent as a negative number.`,
      },
      {
        question: r`In a simplified model, a planet's orbit time in years is $T = a^{3/2}$, where $a$ is its distance from its star. What is $T$ when $a = 4$?`,
        options: [r`$6$`, r`$64$`, r`$8$`, r`$2.52$`],
        correctAnswer: 2,
        explanation: r`The denominator 2 means a square root and the numerator 3 means a cube: $\sqrt{4} = 2$ and $2^3 = 8$. $6$ multiplies 4 by $\frac{3}{2}$, and $64$ cubes 4 without taking the root. $2.52$ swaps the jobs, taking the cube root of $4^2 = 16$.`,
      },
      {
        question: r`For positive $x$, which power of $x$ is the same as the radical $\sqrt[5]{x^{2}}$?`,
        options: [r`$x^{5/2}$`, r`$x^{10}$`, r`$x^{3}$`, r`$x^{2/5}$`],
        correctAnswer: 3,
        explanation: r`The root becomes the denominator and the power inside becomes the numerator: $\sqrt[5]{x^2} = x^{2/5}$. $x^{5/2}$ swaps the jobs, putting the root on top. $x^{10}$ multiplies 2 by 5, and $x^{3}$ subtracts 2 from 5.`,
      },
      {
        question: r`Cube roots of negative numbers exist. What is the value of $(-27)^{2/3}$?`,
        options: [r`$-9$`, r`$-18$`, r`$9$`, r`$18$`],
        correctAnswer: 2,
        explanation: r`Cube root first: $\sqrt[3]{-27} = -3$. Then square: $(-3)^2 = 9$. $-9$ forgets that squaring a negative number gives a positive result. $-18$ multiplies $-27$ by $\frac{2}{3}$, and $18$ does the same while dropping the sign.`,
      },
      {
        question: r`Applying both the root and the reciprocal, what is the value of $125^{-1/3}$?`,
        options: [r`$\frac{1}{5}$`, r`$-5$`, r`$5$`, r`$-\frac{125}{3}$`],
        correctAnswer: 0,
        explanation: r`The cube root of 125 is 5, and the negative exponent gives the reciprocal: $\frac{1}{5}$. $-5$ reads the negative sign as making the answer negative, and $5$ ignores it. $-\frac{125}{3}$ multiplies 125 by $-\frac{1}{3}$ instead of taking a root.`,
      },
    ],
  },
  [r`For positive $x$, $\sqrt[4]{x^3} \cdot \sqrt{x} = x^k$. How do you find $k$, and how do you solve $x^{2/3} = 9$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`For positive $x$, rewrite each radical in $\sqrt{x^{3}} \cdot \sqrt{x^{5}}$ as a power. Which single power of $x$ is the product?`,
        options: [r`$x^{8}$`, r`$x^{4}$`, r`$x^{15/4}$`, r`$x^{15/2}$`],
        correctAnswer: 1,
        explanation: r`$\sqrt{x^3} = x^{3/2}$ and $\sqrt{x^5} = x^{5/2}$, and multiplying adds: $x^{8/2} = x^4$. $x^{8}$ adds the exponents but forgets the square root. $x^{15/4}$ multiplies $\frac{3}{2} \cdot \frac{5}{2}$, and $x^{15/2}$ multiplies the insides, 3 times 5.`,
      },
      {
        question: r`Solve for positive $x$ by raising both sides to the reciprocal power: $x^{2/5} = 4$.`,
        options: [r`$32$`, r`$10$`, r`$1.6$`, r`$1{,}024$`],
        correctAnswer: 0,
        explanation: r`Raise both sides to the $\frac{5}{2}$ power: $x = 4^{5/2} = (\sqrt{4})^5 = 2^5 = 32$. Check: $32^{2/5} = 2^2 = 4$. $10$ multiplies 4 by $\frac{5}{2}$, and $1.6$ multiplies 4 by $\frac{2}{5}$. $1{,}024$ is $4^5$, which skips the square root.`,
      },
      {
        question: r`For positive $x$, a root sits inside a root in $\sqrt{x\sqrt{x}}$. Which single power of $x$ is it?`,
        options: [r`$x^{3/4}$`, r`$x^{3/2}$`, r`$x^{1/4}$`, r`$x^{2}$`],
        correctAnswer: 0,
        explanation: r`Inside, $x \cdot x^{1/2} = x^{3/2}$. The outer square root multiplies the exponent by $\frac{1}{2}$: $x^{3/4}$. $x^{3/2}$ forgets the outer root, and $x^{1/4}$ loses the factor $x$, keeping only the two roots. $x^{2}$ adds the outer $\frac{1}{2}$ instead of multiplying by it.`,
      },
      {
        question: r`A negative fractional exponent must be undone. For positive $x$, solve $x^{-1/2} = \frac{1}{6}$.`,
        options: [r`$\frac{1}{36}$`, r`$\sqrt{6}$`, r`$-36$`, r`$36$`],
        correctAnswer: 3,
        explanation: r`Raise both sides to the reciprocal power, $-2$: $x = \left(\frac{1}{6}\right)^{-2} = 6^2 = 36$. Check: $36^{-1/2} = \frac{1}{6}$. $\frac{1}{36}$ squares without flipping, and $-36$ reads the $-2$ as a negative sign. $\sqrt{6}$ raises to the $\frac{1}{2}$ power instead of the reciprocal.`,
      },
      {
        question: r`For positive $x$, simplify $(x^{3/4})^{2} \cdot x^{-1/2}$ to a single power of $x$.`,
        options: [r`$x^{2}$`, r`$x^{1}$`, r`$x^{9/4}$`, r`$x^{-3/4}$`],
        correctAnswer: 1,
        explanation: r`The power of a power multiplies, $(x^{3/4})^2 = x^{3/2}$, and multiplying adds: $\frac{3}{2} - \frac{1}{2} = 1$. $x^{2}$ adds $\frac{1}{2}$ instead of subtracting it. $x^{9/4}$ adds 2 to $\frac{3}{4}$ instead of multiplying, and $x^{-3/4}$ multiplies $\frac{3}{2}$ by $-\frac{1}{2}$ instead of adding.`,
      },
      {
        question: r`Isolate the power first, then undo it: if $4x^{3/2} = 32$ for positive $x$, what is $x$?`,
        options: [r`$12$`, r`$64$`, r`$\frac{16}{3}$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`Divide by 4: $x^{3/2} = 8$. Raise to the $\frac{2}{3}$ power: $x = 8^{2/3} = (\sqrt[3]{8})^2 = 4$. Check: $4 \cdot 4^{3/2} = 4 \cdot 8 = 32$. $12$ multiplies 8 by $\frac{3}{2}$, $\frac{16}{3}$ multiplies 8 by $\frac{2}{3}$, and $64$ squares 8 without taking the cube root.`,
      },
    ],
  },
  [r`Between which two integers is $\sqrt{70}$, and how do you compare $3\sqrt{5}$ with $4\sqrt{3}$ without a calculator?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A square plot of land has an area of 110 square meters. Its side length, in meters, is between which two consecutive whole numbers?`,
        options: [r`10 and 11`, r`11 and 12`, r`55 and 56`, r`4 and 5`],
        correctAnswer: 0,
        explanation: r`The side is $\sqrt{110}$. Since $10^2 = 100$ and $11^2 = 121$, and 110 is between them, the side is between 10 and 11. 11 and 12 would need an area above 121. 55 and 56 halves 110, and 4 and 5 traps 110 between the cubes 64 and 125.`,
      },
      {
        question: r`Rounded to the nearest whole number, $\sqrt{200}$ is which value?`,
        options: [r`$15$`, r`$100$`, r`$6$`, r`$14$`],
        correctAnswer: 3,
        explanation: r`$14^2 = 196$ and $15^2 = 225$, and 200 is much closer to 196, so $\sqrt{200}$ rounds to 14. $15$ is the upper neighbor, but 225 is 25 away from 200 while 196 is only 4 away. $100$ halves 200, and $6$ is about the cube root.`,
      },
      {
        question: r`Cube roots of negative numbers are negative. Between which two consecutive integers is $\sqrt[3]{-30}$?`,
        options: [r`$-6$ and $-5$`, r`$-4$ and $-3$`, r`$3$ and $4$`, r`$-11$ and $-10$`],
        correctAnswer: 1,
        explanation: r`$(-3)^3 = -27$ and $(-4)^3 = -64$, and $-30$ is between them, so the cube root is between $-4$ and $-3$. $-6$ and $-5$ uses squares (25 and 36) instead of cubes. $3$ and $4$ drops the sign, and $-11$ and $-10$ divides $-30$ by 3.`,
      },
      {
        question: r`Without a calculator, square each number to rank them. Which of these four values is the least?`,
        options: [r`$\sqrt{97}$`, r`$4\sqrt{6}$`, r`$7\sqrt{2}$`, r`$3\sqrt{11}$`],
        correctAnswer: 1,
        explanation: r`Squaring gives $16 \cdot 6 = 96$, $97$, $49 \cdot 2 = 98$ and $9 \cdot 11 = 99$, so $4\sqrt{6}$ is the least. $\sqrt{97}$ has the smallest number outside and $7\sqrt{2}$ the smallest number inside, but neither alone decides the size. $3\sqrt{11}$ is the greatest of the four.`,
      },
      {
        question: r`For a positive integer $n$, $6 < \sqrt{n} < 7$. Which of the following could be the value of $n$?`,
        options: [r`$30$`, r`$40$`, r`$50$`, r`$13$`],
        correctAnswer: 1,
        explanation: r`Square every part: $36 < n < 49$, and 40 is the only choice in that range. $30$ is below 36, so $\sqrt{30}$ is less than 6, and $50$ is above 49. $13$ adds 6 and 7 instead of squaring them.`,
      },
      {
        question: r`Squaring helps compare a radical with whole numbers. Which of the following values is between 9 and 10?`,
        options: [r`$4\sqrt{5}$`, r`$3\sqrt{10}$`, r`$5\sqrt{3}$`, r`$2\sqrt{26}$`],
        correctAnswer: 1,
        explanation: r`A value between 9 and 10 squares to between 81 and 100. $3\sqrt{10}$ squares to 90, so it qualifies. $4\sqrt{5}$ squares to 80 and $5\sqrt{3}$ to 75, both below 81, and $2\sqrt{26}$ squares to 104, above 100.`,
      },
    ],
  },
  [r`Write 149,600,000 and 0.00052 in scientific notation. What do you count, and what is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The Moon is about 384,400 kilometers from Earth. Which of the following expresses this distance, in kilometers, in scientific notation?`,
        options: [r`$3.844 \times 10^{5}$`, r`$3.844 \times 10^{2}$`, r`$3.844 \times 10^{6}$`, r`$3.844 \times 10^{-5}$`],
        correctAnswer: 0,
        explanation: r`The decimal point moves 5 places left to sit after the 3, and the number is large, so the exponent is positive 5. $3.844 \times 10^{2}$ counts only the two zeros, and $3.844 \times 10^{6}$ counts all six digits. A negative exponent would describe a number less than 1.`,
      },
      {
        question: r`A light-year is about $9.46 \times 10^{12}$ kilometers. Written out in full, how many zeros follow the digits 946?`,
        options: [r`$12$`, r`$11$`, r`$13$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`The exponent 12 counts decimal moves to the right. Two of those moves pass over the digits 4 and 6, so 10 zeros remain: 9,460,000,000,000. $12$ treats the exponent as a count of zeros, $11$ subtracts only one digit, and $13$ is the total number of digits.`,
      },
      {
        question: r`A medicine dose is 0.00405 gram. Which of the following expresses this mass, in grams, in scientific notation?`,
        options: [r`$4.05 \times 10^{-3}$`, r`$4.05 \times 10^{-2}$`, r`$4.05 \times 10^{-5}$`, r`$4.05 \times 10^{3}$`],
        correctAnswer: 0,
        explanation: r`The decimal point moves 3 places right to sit after the 4, and the number is less than 1, so the exponent is $-3$. $4.05 \times 10^{-2}$ counts the two zeros after the decimal point, and $4.05 \times 10^{-5}$ counts every digit after it. $4.05 \times 10^{3}$ is 4,050, a large number.`,
      },
      {
        question: r`Written as an ordinary whole number, how many digits does $7.2 \times 10^{8}$ have?`,
        options: [r`$8$`, r`$10$`, r`$9$`, r`$7$`],
        correctAnswer: 2,
        explanation: r`Moving the decimal point 8 places right gives 720,000,000, which has 9 digits: the 7 plus the 8 places after it. $8$ counts only the moves, $10$ adds both digits of 7.2 to the exponent, and $7$ counts only the zeros.`,
      },
      {
        question: r`A census lists a state's population as 6,020,000. Which of the following is equal to this number?`,
        options: [r`$6.02 \times 10^{5}$`, r`$6.02 \times 10^{4}$`, r`$602 \times 10^{5}$`, r`$6.02 \times 10^{6}$`],
        correctAnswer: 3,
        explanation: r`The decimal point moves 6 places left to sit after the 6, so the number is $6.02 \times 10^6$. $6.02 \times 10^{5}$ is one move short, and $6.02 \times 10^{4}$ counts the four zeros instead of the moves. $602 \times 10^{5}$ is 60,200,000, ten times too large.`,
      },
      {
        question: r`Green light has a wavelength of $5.5 \times 10^{-7}$ meter. Written as a decimal, how many zeros sit between the decimal point and the first 5?`,
        options: [r`$7$`, r`$6$`, r`$5$`, r`$8$`],
        correctAnswer: 1,
        explanation: r`Moving the decimal point 7 places left gives 0.00000055: the seventh place holds the first 5, so 6 zeros come before it. $7$ treats the exponent as a count of zeros, and $8$ counts every digit after the decimal point. $5$ subtracts one for each digit of 5.5.`,
      },
    ],
  },
  [r`Which is greater, $2 \times 10^7$ or $9 \times 10^6$? How do you compare numbers in scientific notation?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Four dust particles have the masses below, in grams. Which mass is the least?`,
        options: [r`$3 \times 10^{-4}$`, r`$2.5 \times 10^{-3}$`, r`$8 \times 10^{-5}$`, r`$0.0006$`],
        correctAnswer: 2,
        explanation: r`Compare exponents first: $0.0006 = 6 \times 10^{-4}$, so the exponents are $-5$, $-4$, $-3$ and $-4$, and $-5$ is the smallest. As decimals: 0.00008, 0.0003, 0.0025 and 0.0006. $2.5 \times 10^{-3}$ has the smallest front number but the largest exponent, and $3 \times 10^{-4}$ is almost four times $8 \times 10^{-5}$.`,
      },
      {
        question: r`Three shipments weigh $52 \times 10^{2}$, $4.1 \times 10^{3}$ and $0.45 \times 10^{4}$ kilograms. Which list orders them from least to greatest?`,
        options: [r`$52 \times 10^{2}$, $4.1 \times 10^{3}$, $0.45 \times 10^{4}$`, r`$0.45 \times 10^{4}$, $4.1 \times 10^{3}$, $52 \times 10^{2}$`, r`$4.1 \times 10^{3}$, $0.45 \times 10^{4}$, $52 \times 10^{2}$`, r`$4.1 \times 10^{3}$, $52 \times 10^{2}$, $0.45 \times 10^{4}$`],
        correctAnswer: 2,
        explanation: r`Fix each front number: $5.2 \times 10^3$, $4.1 \times 10^3$ and $4.5 \times 10^3$, that is 5,200, 4,100 and 4,500. So the order is 4,100, then 4,500, then 5,200. Ordering by the exponents as written puts $52 \times 10^{2}$ first, and ordering by front numbers puts $0.45 \times 10^{4}$ first. The last list swaps the two largest.`,
      },
      {
        question: r`A city reports several counts, not all in proper scientific notation. Which count is greater than one million?`,
        options: [r`$9.9 \times 10^{5}$`, r`$95 \times 10^{4}$`, r`$1000 \times 10^{2}$`, r`$0.12 \times 10^{7}$`],
        correctAnswer: 3,
        explanation: r`One million is $1 \times 10^6$. $0.12 \times 10^{7} = 1.2 \times 10^6$, which is greater. $9.9 \times 10^{5}$ is 990,000, $95 \times 10^{4}$ is 950,000, and $1000 \times 10^{2}$ is 100,000; their large front numbers do not make up for the smaller power of ten.`,
      },
      {
        question: r`Which of the following numbers lies between 0.001 and 0.01?`,
        options: [r`$5 \times 10^{-2}$`, r`$5 \times 10^{-4}$`, r`$50 \times 10^{-5}$`, r`$5 \times 10^{-3}$`],
        correctAnswer: 3,
        explanation: r`$0.001 = 10^{-3}$ and $0.01 = 10^{-2}$, so the number needs exponent $-3$ in proper form: $5 \times 10^{-3} = 0.005$. $5 \times 10^{-2} = 0.05$ is too large, and $5 \times 10^{-4} = 0.0005$ is too small. $50 \times 10^{-5}$ is also 0.0005, since it is $5 \times 10^{-4}$.`,
      },
      {
        question: r`Four particles have the masses below, in grams. After fixing every front number, which mass is the least?`,
        options: [r`$40 \times 10^{-10}$`, r`$2.5 \times 10^{-9}$`, r`$0.3 \times 10^{-8}$`, r`$0.28 \times 10^{-8}$`],
        correctAnswer: 1,
        explanation: r`In proper form the masses are $2.5 \times 10^{-9}$, $4 \times 10^{-9}$, $3 \times 10^{-9}$ and $2.8 \times 10^{-9}$. All share the exponent $-9$, so compare front numbers: 2.5 is least. $40 \times 10^{-10}$ only looks least because of its written exponent, and $0.28 \times 10^{-8}$ only because of its front number.`,
      },
      {
        question: r`How many of the numbers $4.9 \times 10^{7}$, $0.6 \times 10^{7}$, $52 \times 10^{5}$ and $499 \times 10^{4}$ are greater than $5 \times 10^{6}$?`,
        options: [r`$2$`, r`$4$`, r`$1$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`In proper form they are $4.9 \times 10^7$, $6 \times 10^6$, $5.2 \times 10^6$ and $4.99 \times 10^6$. The first three exceed $5 \times 10^6$, so the count is 3. $2$ counts only the numbers written with exponent 7, $4$ includes $499 \times 10^{4}$ because its front number is large, and $1$ counts only $4.9 \times 10^{7}$.`,
      },
    ],
  },
  [r`Compute $(3 \times 10^4)(5 \times 10^7)$ and $\frac{8.4 \times 10^9}{2 \times 10^3}$ in scientific notation. What final step is easy to forget?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A factory makes $4 \times 10^{5}$ screws, and each screw has a mass of $3 \times 10^{-3}$ kilogram. What is the total mass of the screws, in kilograms?`,
        options: [r`$1.2 \times 10^{2}$`, r`$1.2 \times 10^{1}$`, r`$1.2 \times 10^{-14}$`, r`$1.2 \times 10^{3}$`],
        correctAnswer: 3,
        explanation: r`Multiply the front numbers and add the exponents: $12 \times 10^{5 + (-3)} = 12 \times 10^2$, which is $1.2 \times 10^3$. $1.2 \times 10^{2}$ changes 12 to 1.2 without raising the exponent, and $1.2 \times 10^{1}$ lowers it instead. $1.2 \times 10^{-14}$ multiplies the exponents.`,
      },
      {
        question: r`A country grows $1.2 \times 10^{10}$ kilograms of rice for $4 \times 10^{7}$ people. How many kilograms is that per person?`,
        options: [r`$3 \times 10^{3}$`, r`$3 \times 10^{4}$`, r`$3 \times 10^{2}$`, r`$4.8 \times 10^{17}$`],
        correctAnswer: 2,
        explanation: r`Divide the front numbers and subtract the exponents: $1.2 \div 4 = 0.3$ and $10^{10-7} = 10^3$, giving $0.3 \times 10^3 = 3 \times 10^2$. $3 \times 10^{3}$ changes 0.3 to 3 without lowering the exponent, and $3 \times 10^{4}$ raises it instead. $4.8 \times 10^{17}$ multiplies the two numbers.`,
      },
      {
        question: r`A square computer chip has sides of $3 \times 10^{-4}$ meter. What is the area of the chip, in square meters?`,
        options: [r`$9 \times 10^{16}$`, r`$6 \times 10^{-8}$`, r`$9 \times 10^{-8}$`, r`$9 \times 10^{-6}$`],
        correctAnswer: 2,
        explanation: r`Square both parts: $3^2 = 9$ and $(10^{-4})^2 = 10^{-8}$, so the area is $9 \times 10^{-8}$. $6 \times 10^{-8}$ doubles the 3 instead of squaring it, and $9 \times 10^{-6}$ adds 2 to the exponent instead of multiplying by 2. $9 \times 10^{16}$ squares $-4$ instead of doubling it.`,
      },
      {
        question: r`A sound wave repeats every $2.5 \times 10^{-3}$ second, and its frequency is the reciprocal of that time. What is the frequency, in cycles per second?`,
        options: [r`$4 \times 10^{3}$`, r`$4 \times 10^{-4}$`, r`$4 \times 10^{2}$`, r`$2.5 \times 10^{3}$`],
        correctAnswer: 2,
        explanation: r`$\frac{1}{2.5} = 0.4$ and $\frac{1}{10^{-3}} = 10^3$, giving $0.4 \times 10^3 = 4 \times 10^2$. $4 \times 10^{3}$ changes 0.4 to 4 without lowering the exponent. $4 \times 10^{-4}$ keeps the negative exponent, and $2.5 \times 10^{3}$ flips only the exponent's sign.`,
      },
      {
        question: r`How many times as large as $1.5 \times 10^{9}$ is $6 \times 10^{12}$?`,
        options: [r`$4 \times 10^{21}$`, r`$9 \times 10^{21}$`, r`$4.5 \times 10^{3}$`, r`$4 \times 10^{3}$`],
        correctAnswer: 3,
        explanation: r`Divide: $6 \div 1.5 = 4$ and $10^{12-9} = 10^3$, so the answer is $4 \times 10^3$. $4 \times 10^{21}$ adds the exponents while dividing the front numbers, and $9 \times 10^{21}$ multiplies the two numbers. $4.5 \times 10^{3}$ subtracts the front numbers.`,
      },
      {
        question: r`A student types 9.6E8 ÷ 3E2 as $9.6 \times 10^{8}$ ÷ $3 \times 10^{2}$ with no parentheses. What is the correct value of $\frac{9.6 \times 10^{8}}{3 \times 10^{2}}$?`,
        options: [r`$3.2 \times 10^{10}$`, r`$3.2 \times 10^{6}$`, r`$3.2 \times 10^{4}$`, r`$6.6 \times 10^{6}$`],
        correctAnswer: 1,
        explanation: r`$9.6 \div 3 = 3.2$ and $10^{8-2} = 10^6$, so the value is $3.2 \times 10^6$. Without parentheses the calculator divides by 3 and then multiplies by $10^2$, giving $3.2 \times 10^{10}$. $3.2 \times 10^{4}$ divides the exponents, and $6.6 \times 10^{6}$ subtracts the front numbers.`,
      },
    ],
  },
  [r`Compute $4.2 \times 10^6 + 3 \times 10^5$. What must be true before you add the front numbers?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A library had $2.5 \times 10^{4}$ books and bought $5 \times 10^{3}$ more. How many books does it have now?`,
        options: [r`$7.5 \times 10^{4}$`, r`$7.5 \times 10^{7}$`, r`$3 \times 10^{4}$`, r`$2.55 \times 10^{4}$`],
        correctAnswer: 2,
        explanation: r`Match the powers of ten: $5 \times 10^3 = 0.5 \times 10^4$, so the total is $3 \times 10^4$ (25,000 + 5,000). $7.5 \times 10^{4}$ adds the front numbers without matching, and $7.5 \times 10^{7}$ also adds the exponents. $2.55 \times 10^{4}$ shifts the 5 one place too far.`,
      },
      {
        question: r`One city has $1.2 \times 10^{6}$ residents and a neighboring city has $8 \times 10^{5}$. What is the combined population?`,
        options: [r`$2 \times 10^{6}$`, r`$9.2 \times 10^{6}$`, r`$9.2 \times 10^{11}$`, r`$1.28 \times 10^{6}$`],
        correctAnswer: 0,
        explanation: r`Rewrite $8 \times 10^5$ as $0.8 \times 10^6$, so the total is $2.0 \times 10^6$ (1,200,000 + 800,000). $9.2 \times 10^{6}$ adds the front numbers without matching the exponents, and $9.2 \times 10^{11}$ also adds the exponents. $1.28 \times 10^{6}$ shifts the 8 one place too far.`,
      },
      {
        question: r`A lab vial holds $5 \times 10^{-3}$ liter of a solution, and $4 \times 10^{-4}$ liter is removed. How much solution is left, in liters?`,
        options: [r`$1 \times 10^{-3}$`, r`$4.6 \times 10^{-3}$`, r`$1 \times 10^{1}$`, r`$4.96 \times 10^{-3}$`],
        correctAnswer: 1,
        explanation: r`Match the powers: $4 \times 10^{-4} = 0.4 \times 10^{-3}$, so $5 - 0.4 = 4.6$ and $4.6 \times 10^{-3}$ liter remains (0.005 minus 0.0004). $1 \times 10^{-3}$ subtracts the front numbers without matching, and $1 \times 10^{1}$ also subtracts the exponents. $4.96 \times 10^{-3}$ shifts the 4 one place too far.`,
      },
      {
        question: r`Two warehouses each hold $3 \times 10^{7}$ grains of rice. How many grains do they hold together?`,
        options: [r`$6 \times 10^{14}$`, r`$9 \times 10^{14}$`, r`$3 \times 10^{8}$`, r`$6 \times 10^{7}$`],
        correctAnswer: 3,
        explanation: r`The powers already match, so add the front numbers and keep the power: $6 \times 10^7$. $6 \times 10^{14}$ adds the exponents as well, which happens only when multiplying, and $9 \times 10^{14}$ is the product. $3 \times 10^{8}$ treats doubling as multiplying by 10.`,
      },
      {
        question: r`A stadium counted $9.9 \times 10^{5}$ visitors in a season and $1 \times 10^{4}$ more at a final event. What was the total?`,
        options: [r`$1.09 \times 10^{6}$`, r`$9.91 \times 10^{5}$`, r`$1.09 \times 10^{10}$`, r`$1 \times 10^{6}$`],
        correctAnswer: 3,
        explanation: r`Match the powers: $1 \times 10^4 = 0.1 \times 10^5$, so the total is $10 \times 10^5 = 1 \times 10^6$ (990,000 + 10,000). $1.09 \times 10^{6}$ adds the front numbers without matching, and $1.09 \times 10^{10}$ also adds the exponents. $9.91 \times 10^{5}$ shifts the 1 one place too far.`,
      },
      {
        question: r`Which of the following is closest to the value of $4 \times 10^{9} - 3 \times 10^{5}$?`,
        options: [r`$1 \times 10^{9}$`, r`$1 \times 10^{4}$`, r`$3.7 \times 10^{9}$`, r`$4 \times 10^{9}$`],
        correctAnswer: 3,
        explanation: r`Match the powers: $3 \times 10^5 = 0.0003 \times 10^9$, so the difference is $3.9997 \times 10^9$, which is about $4 \times 10^9$. $1 \times 10^{9}$ subtracts the front numbers without matching, and $1 \times 10^{4}$ also subtracts the exponents. $3.7 \times 10^{9}$ treats $3 \times 10^5$ as $0.3 \times 10^9$.`,
      },
    ],
  },
}
