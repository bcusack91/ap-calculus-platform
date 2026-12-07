import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-polynomial-rational-expressions`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Can you cancel terms (things being added) in a rational expression?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A student writes four simplifications. Which one is valid for every value of $x$ at which both sides are defined?`,
        options: [r`$\frac{5+(x+2)}{5+(x-9)} = \frac{x+2}{x-9}$`, r`$\frac{5x+2}{5x-9} = \frac{x+2}{x-9}$`, r`$\frac{5(x+2)}{5(x-9)} = \frac{x+2}{x-9}$`, r`$\frac{x^{5}+2}{x^{5}-9} = \frac{x+2}{x-9}$`],
        correctAnswer: 2,
        explanation: r`Only a common FACTOR cancels. In $\frac{5(x+2)}{5(x-9)}$ the $5$ multiplies the whole top and the whole bottom, so it cancels. In the other three the $5$ is added, multiplies only one term, or is an exponent, so nothing cancels.`,
      },
      {
        question: r`A student claims that $\frac{x+4}{x+8}$ reduces to $\frac{1}{2}$ by crossing out the $x$'s. What is the actual value of $\frac{x+4}{x+8}$ when $x = 2$?`,
        options: [r`$\frac{3}{5}$`, r`$\frac{1}{2}$`, r`$\frac{3}{4}$`, r`$\frac{1}{3}$`],
        correctAnswer: 0,
        explanation: r`Substitute: $\frac{2+4}{2+8} = \frac{6}{10} = \frac{3}{5}$. The $x$'s are terms, not factors, so crossing them out (which gives $\frac{1}{2}$) is not allowed. $\frac{3}{4}$ comes from dividing the $4$ into the $8$, and $\frac{1}{3}$ from subtracting $4$ from the top and the bottom.`,
      },
      {
        question: r`For $x \neq 4$ and $x \neq -1$, a student wants to reduce $\frac{(x-4)(x+6)}{(x-4)(x+1)}$ as far as possible. Which result is correct?`,
        options: [r`$\frac{x-4}{x+1}$`, r`$\frac{x+6}{x+1}$`, r`$\frac{x+6}{x-4}$`, r`$6$`],
        correctAnswer: 1,
        explanation: r`The factor $(x-4)$ multiplies the whole top and the whole bottom, so it cancels and leaves $\frac{x+6}{x+1}$. Going on to cross out the $x$'s to get $6$ is wrong because $x$ is a term there, not a factor. The other two results cancel the wrong factor.`,
      },
      {
        question: r`Three of these expressions can be reduced by canceling a common factor. Which one is already in simplest form?`,
        options: [r`$\frac{8x}{4x}$`, r`$\frac{8(x+1)}{4(x+1)}$`, r`$\frac{x^{2}+8x}{x^{2}+4x}$`, r`$\frac{x+8}{x+4}$`],
        correctAnswer: 3,
        explanation: r`In $\frac{x+8}{x+4}$ the top and the bottom share no factor: $x$, $8$ and $4$ are terms being added, so nothing cancels. $\frac{8x}{4x}$ reduces to $2$, $\frac{8(x+1)}{4(x+1)}$ reduces to $2$, and $\frac{x^{2}+8x}{x^{2}+4x} = \frac{x(x+8)}{x(x+4)}$ loses a factor of $x$.`,
      },
      {
        question: r`Two fractions are $A = \frac{4 \cdot 9}{4 \cdot 15}$ and $B = \frac{4 + 9}{4 + 15}$. Which statement gives both in lowest terms?`,
        options: [r`$A = \frac{3}{5}$ and $B = \frac{3}{5}$`, r`$A = \frac{13}{19}$ and $B = \frac{3}{5}$`, r`$A = \frac{3}{5}$ and $B = \frac{13}{19}$`, r`$A = \frac{5}{11}$ and $B = \frac{13}{19}$`],
        correctAnswer: 2,
        explanation: r`In $A$ the $4$ is a factor of the top and the bottom, so it cancels: $\frac{9}{15} = \frac{3}{5}$. In $B$ the $4$ is added, so it cannot cancel: $B = \frac{13}{19}$. Giving $B = \frac{3}{5}$ cancels a term, swapping the two values mixes them up, and $\frac{5}{11}$ comes from subtracting $4$ instead of dividing by it.`,
      },
      {
        question: r`The expression $\frac{(x+1)\,k}{(x+6)(x-2)}$ reduces to $\frac{x+1}{x+6}$ wherever both are defined. Which expression is $k$?`,
        options: [r`$x - 2$`, r`$x + 6$`, r`$x + 1$`, r`$2 - x$`],
        correctAnswer: 0,
        explanation: r`For $(x-2)$ to disappear from the bottom, the top must contain the same factor, so $k = x - 2$. With $k = 2 - x$ the result would be $-\frac{x+1}{x+6}$, because $2 - x$ is the opposite of $x - 2$. $x+6$ and $x+1$ do not match the factor that has to cancel.`,
      },
    ],
  },
  [r`What is an extraneous solution?`]: {
    kind: 'concept',
    more: [
      {
        question: r`While solving $\frac{x^{2}-4x}{x-7} = \frac{21}{x-7}$, a student multiplies both sides by $x-7$ and finds $x = 7$ and $x = -3$. Which statement describes these two values?`,
        options: [r`$x = -3$ is extraneous; $x = 7$ is a solution`, r`Both values are solutions of the equation`, r`$x = 7$ is extraneous; $x = -3$ is a solution`, r`Both values are extraneous; no solution`],
        correctAnswer: 2,
        explanation: r`At $x = 7$ the denominator $x - 7$ is zero, so the original equation is undefined there and $x = 7$ is extraneous. At $x = -3$ both sides equal $\frac{21}{-10}$, so it is a true solution. The other statements skip the check or apply it to the wrong value.`,
      },
      {
        question: r`For which equation is $x = 2$ an extraneous solution, that is, a value the algebra produces that fails in the original equation?`,
        options: [r`$\frac{x^{2}}{x-2} = \frac{4}{x-2}$`, r`$\frac{x^{2}}{x+2} = \frac{4}{x+2}$`, r`$\frac{x}{x-4} = \frac{2}{x-4}$`, r`$\frac{2x}{x-1} = \frac{4}{x-1}$`],
        correctAnswer: 0,
        explanation: r`Multiplying $\frac{x^{2}}{x-2} = \frac{4}{x-2}$ by $x-2$ gives $x^{2} = 4$, so $x = 2$ or $x = -2$, but $x = 2$ makes the denominator zero and must be thrown out. In each of the other equations the denominator is not zero at $x = 2$, so $x = 2$ is a genuine solution there.`,
      },
    ],
  },
  [r`How do you add two fractions with different denominators?`]: {
    kind: 'calc',
    more: [
      {
        question: r`For $x \neq 0$, which single fraction is equal to $\frac{3}{x} + \frac{5}{2}$?`,
        options: [r`$\frac{5x+6}{2x}$`, r`$\frac{8}{x+2}$`, r`$\frac{8}{2x}$`, r`$\frac{3x+10}{2x}$`],
        correctAnswer: 0,
        explanation: r`The LCD is $2x$: $\frac{3}{x} = \frac{6}{2x}$ and $\frac{5}{2} = \frac{5x}{2x}$, so the sum is $\frac{5x+6}{2x}$. $\frac{8}{x+2}$ adds tops and bottoms, $\frac{8}{2x}$ adds the tops without converting them, and $\frac{3x+10}{2x}$ multiplies each top by its own denominator instead of the other one.`,
      },
      {
        question: r`A recipe uses $\frac{5}{6}$ cup of milk and $\frac{3}{8}$ cup of cream. How many cups of liquid is that in total?`,
        options: [r`$\frac{4}{7}$`, r`$\frac{1}{3}$`, r`$\frac{29}{48}$`, r`$\frac{29}{24}$`],
        correctAnswer: 3,
        explanation: r`The LCD of $6$ and $8$ is $24$: $\frac{5}{6} = \frac{20}{24}$ and $\frac{3}{8} = \frac{9}{24}$, so the total is $\frac{29}{24}$. $\frac{4}{7}$ adds tops and bottoms ($\frac{8}{14}$), $\frac{1}{3}$ puts the unconverted sum $8$ over $24$, and $\frac{29}{48}$ uses the wrong denominator for the converted numerators.`,
      },
      {
        question: r`For $x \neq 1$ and $x \neq -3$, which single fraction is equal to $\frac{4}{x-1} + \frac{2}{x+3}$?`,
        options: [r`$\frac{6x+2}{(x-1)(x+3)}$`, r`$\frac{6}{(x-1)(x+3)}$`, r`$\frac{6x+10}{(x-1)(x+3)}$`, r`$\frac{6}{2x+2}$`],
        correctAnswer: 2,
        explanation: r`The LCD is $(x-1)(x+3)$. The numerators become $4(x+3) + 2(x-1) = 4x + 12 + 2x - 2 = 6x + 10$. $6x+2$ multiplies each top by its own denominator, a plain $6$ over the LCD adds the tops without converting, and $\frac{6}{2x+2}$ adds tops and bottoms.`,
      },
      {
        question: r`A student subtracts two fractions whose denominators are $2x$ and $3x$. For $x \neq 0$, which single fraction is the difference $\frac{7}{2x} - \frac{1}{3x}$?`,
        options: [r`$\frac{19}{6x^{2}}$`, r`$\frac{19}{6x}$`, r`$\frac{1}{x}$`, r`$-\frac{6}{x}$`],
        correctAnswer: 1,
        explanation: r`The LCD of $2x$ and $3x$ is $6x$: $\frac{21}{6x} - \frac{2}{6x} = \frac{19}{6x}$. $\frac{19}{6x^{2}}$ uses $6x^{2}$ as the denominator without adjusting the tops, $\frac{1}{x}$ puts $7 - 1 = 6$ over $6x$, and $-\frac{6}{x}$ subtracts tops and bottoms separately.`,
      },
      {
        question: r`For nonzero numbers $a$ and $b$, which single fraction is equal to $\frac{3}{a} + \frac{2}{b}$?`,
        options: [r`$\frac{3a+2b}{ab}$`, r`$\frac{5}{a+b}$`, r`$\frac{5}{ab}$`, r`$\frac{2a+3b}{ab}$`],
        correctAnswer: 3,
        explanation: r`The LCD is $ab$: $\frac{3}{a} = \frac{3b}{ab}$ and $\frac{2}{b} = \frac{2a}{ab}$, so the sum is $\frac{2a+3b}{ab}$. $\frac{3a+2b}{ab}$ multiplies each top by its own denominator, $\frac{5}{a+b}$ adds tops and bottoms, and $\frac{5}{ab}$ adds the tops without converting them.`,
      },
      {
        question: r`For $x \neq 2$, a student needs to write $1 + \frac{3}{x-2}$ as one fraction. Which result is correct?`,
        options: [r`$\frac{4}{x-2}$`, r`$\frac{x+3}{x-2}$`, r`$\frac{x+1}{x-2}$`, r`$\frac{4}{x-1}$`],
        correctAnswer: 2,
        explanation: r`Write $1$ with the common denominator: $1 = \frac{x-2}{x-2}$. Then the sum is $\frac{x-2+3}{x-2} = \frac{x+1}{x-2}$. $\frac{4}{x-2}$ adds $1$ to the top only, $\frac{x+3}{x-2}$ writes $1$ as $\frac{x}{x-2}$, and $\frac{4}{x-1}$ adds $1$ to both the top and the bottom.`,
      },
    ],
  },
  [r`How do you divide rational expressions?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A pump fills $\frac{5}{6}$ of a tank in $\frac{10}{9}$ hours at a steady rate. What fraction of the tank does it fill per hour ($\frac{5}{6} \div \frac{10}{9}$)?`,
        options: [r`$\frac{4}{3}$`, r`$\frac{25}{27}$`, r`$\frac{27}{25}$`, r`$\frac{3}{4}$`],
        correctAnswer: 3,
        explanation: r`Multiply by the reciprocal of the second fraction: $\frac{5}{6} \times \frac{9}{10} = \frac{45}{60} = \frac{3}{4}$. $\frac{4}{3}$ flips the first fraction instead of the second, $\frac{25}{27}$ multiplies without flipping, and $\frac{27}{25}$ flips both.`,
      },
      {
        question: r`For $x \neq 0$, what is $\frac{x^{2}}{6} \div \frac{x}{9}$ in simplest form?`,
        options: [r`$\frac{2}{3x}$`, r`$\frac{x^{3}}{54}$`, r`$\frac{3x}{2}$`, r`$\frac{2x}{3}$`],
        correctAnswer: 2,
        explanation: r`Flip the second fraction and multiply: $\frac{x^{2}}{6} \times \frac{9}{x} = \frac{9x^{2}}{6x} = \frac{3x}{2}$. $\frac{2}{3x}$ flips the first fraction instead, $\frac{x^{3}}{54}$ multiplies without flipping, and $\frac{2x}{3}$ reduces $\frac{9}{6}$ upside down.`,
      },
      {
        question: r`For $x \neq 0$ and $x \neq -2$, what is $\frac{x^{2}-4}{x} \div \frac{x+2}{3x}$ in simplest form?`,
        options: [r`$3(x-2)$`, r`$3(x+2)$`, r`$\frac{x-2}{3}$`, r`$\frac{1}{3(x-2)}$`],
        correctAnswer: 0,
        explanation: r`Flip and factor: $\frac{(x-2)(x+2)}{x} \times \frac{3x}{x+2}$. The factors $(x+2)$ and $x$ cancel, leaving $3(x-2)$. $3(x+2)$ cancels the wrong factor, $\frac{x-2}{3}$ leaves the $3$ on the bottom, and $\frac{1}{3(x-2)}$ flips the first fraction instead of the second.`,
      },
      {
        question: r`Which multiplication is equivalent to $\frac{2x}{x+7} \div \frac{x-1}{4}$ wherever both are defined?`,
        options: [r`$\frac{2x}{x+7} \times \frac{4}{x-1}$`, r`$\frac{x+7}{2x} \times \frac{x-1}{4}$`, r`$\frac{x+7}{2x} \times \frac{4}{x-1}$`, r`$\frac{2x}{x+7} \times \frac{x-1}{4}$`],
        correctAnswer: 0,
        explanation: r`Dividing by a fraction means multiplying by its reciprocal, and only the SECOND fraction is flipped: $\frac{2x}{x+7} \times \frac{4}{x-1}$. The others flip the first fraction, flip both, or flip neither.`,
      },
      {
        question: r`For $x \neq -5$, what is $\frac{x+5}{4} \div (x+5)$ in simplest form? (Write $x+5$ as $\frac{x+5}{1}$ first.)`,
        options: [r`$\frac{(x+5)^{2}}{4}$`, r`$4$`, r`$\frac{4}{(x+5)^{2}}$`, r`$\frac{1}{4}$`],
        correctAnswer: 3,
        explanation: r`The reciprocal of $\frac{x+5}{1}$ is $\frac{1}{x+5}$, so the quotient is $\frac{x+5}{4} \times \frac{1}{x+5} = \frac{1}{4}$. $\frac{(x+5)^{2}}{4}$ multiplies without flipping, $4$ flips the first fraction instead, and $\frac{4}{(x+5)^{2}}$ flips the wrong one and then fails to cancel.`,
      },
      {
        question: r`For $x \neq 0$, the complex fraction $\dfrac{\frac{4}{x}}{\frac{6}{x^{3}}}$ means $\frac{4}{x} \div \frac{6}{x^{3}}$. What is it in simplest form?`,
        options: [r`$\frac{3}{2x^{2}}$`, r`$\frac{24}{x^{4}}$`, r`$\frac{2x^{2}}{3}$`, r`$\frac{2x^{4}}{3}$`],
        correctAnswer: 2,
        explanation: r`Multiply by the reciprocal: $\frac{4}{x} \times \frac{x^{3}}{6} = \frac{4x^{3}}{6x} = \frac{2x^{2}}{3}$. $\frac{3}{2x^{2}}$ flips the first fraction instead of the second, $\frac{24}{x^{4}}$ multiplies without flipping, and $\frac{2x^{4}}{3}$ adds the exponents where they should be subtracted.`,
      },
    ],
  },
  [r`When is a rational expression equal to zero?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the complete solution of the equation $\frac{x^{2}-9}{x-3} = 0$?`,
        options: [r`$x = 3$ only`, r`$x = 3$ and $x = -3$`, r`$x = 9$ only`, r`$x = -3$ only`],
        correctAnswer: 3,
        explanation: r`The numerator $x^{2} - 9 = (x-3)(x+3)$ is zero at $x = 3$ and $x = -3$, but $x = 3$ also makes the denominator zero, so only $x = -3$ works. Keeping $x = 3$ ignores the denominator, and $x = 9$ comes from not taking the square root.`,
      },
      {
        question: r`For which value of $x$ is $\frac{2x-10}{x^{2}+1}$ equal to zero? (The denominator $x^{2}+1$ is never zero.)`,
        options: [r`$x = -5$`, r`$x = 10$`, r`$x = 5$`, r`$x = 0$`],
        correctAnswer: 2,
        explanation: r`A fraction is zero when its numerator is zero: $2x - 10 = 0$ gives $x = 5$. $x = -5$ has the wrong sign, $x = 10$ forgets to divide by $2$, and at $x = 0$ the value is $\frac{-10}{1} = -10$, not zero.`,
      },
      {
        question: r`The graph of $y = \frac{x^{2}-5x+4}{x+6}$ in the $xy$-plane meets the $x$-axis wherever $y = 0$. At which values of $x$ does this happen?`,
        options: [r`$x = -1$ and $x = -4$`, r`$x = -6$ only`, r`$x = 1$, $x = 4$ and $x = -6$`, r`$x = 1$ and $x = 4$`],
        correctAnswer: 3,
        explanation: r`Set the numerator to zero: $x^{2} - 5x + 4 = (x-1)(x-4) = 0$, so $x = 1$ or $x = 4$, and the denominator is not zero at either. $x = -6$ makes the denominator zero, where $y$ is undefined, not zero. The negative pair has the signs of the factors backwards.`,
      },
      {
        question: r`For a constant $k$, the expression $\frac{3x+k}{x-2}$ equals zero when $x = -4$. What is the value of $k$?`,
        options: [r`$12$`, r`$-12$`, r`$4$`, r`$-6$`],
        correctAnswer: 0,
        explanation: r`The numerator must be zero at $x = -4$: $3(-4) + k = 0$, so $k = 12$ (the denominator is $-6$ there, not zero). $-12$ has the sign backwards, $4$ forgets the coefficient $3$, and $-6$ is the value of the denominator at $x = -4$.`,
      },
      {
        question: r`A shop's profit per item, in dollars, when it sells $n$ items is $P(n) = \frac{40n-600}{n+5}$ for $n \geq 0$. For how many items is the profit per item exactly zero?`,
        options: [r`$5$`, r`$15$`, r`$120$`, r`$560$`],
        correctAnswer: 1,
        explanation: r`The fraction is zero when its numerator is zero: $40n - 600 = 0$ gives $n = 15$, and the denominator is $20$ there. $5$ comes from the denominator, $120$ is the size of $P(0) = -120$, and $560$ subtracts $40$ from $600$ instead of dividing.`,
      },
      {
        question: r`Exactly one of these expressions has the value $0$ when $x = 2$. Which one is it?`,
        options: [r`$\frac{x+2}{x-2}$`, r`$\frac{x-2}{x+2}$`, r`$\frac{x^{2}-4}{x-2}$`, r`$\frac{2}{x-2}$`],
        correctAnswer: 1,
        explanation: r`At $x = 2$, $\frac{x-2}{x+2} = \frac{0}{4} = 0$: the numerator is zero and the denominator is not. The other three all have a denominator of zero at $x = 2$, so they are undefined there, even $\frac{x^{2}-4}{x-2}$, whose numerator is also zero.`,
      },
    ],
  },
  [r`After simplifying $\frac{(x-3)(x+2)}{(x-3)(x+5)}$ to $\frac{x+2}{x+5}$, is $x = 3$ in the domain?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A function is defined by $f(x) = \frac{x^{2}-4}{x-2}$, which a student simplifies to $x + 2$. Which statement about $f(2)$ is true?`,
        options: [r`$f(2)$ equals $4$`, r`$f(2)$ has no value`, r`$f(2)$ equals $0$`, r`$f(2)$ equals $2$`],
        correctAnswer: 1,
        explanation: r`At $x = 2$ the original denominator $x - 2$ is zero, so $f(2)$ is undefined even though the simplified form $x + 2$ would give $4$. The restriction from the original expression still applies. $0$ comes from looking at the numerator alone.`,
      },
      {
        question: r`For most values of $x$, $\frac{x(x-8)}{x(x+3)}$ reduces to $\frac{x-8}{x+3}$. Which values of $x$ are NOT in the domain of the original expression?`,
        options: [r`$x = 0$ and $x = -3$`, r`$x = -3$ only`, r`$x = 8$ and $x = -3$`, r`$x = 0$ and $x = 3$`],
        correctAnswer: 0,
        explanation: r`The original denominator $x(x+3)$ is zero at $x = 0$ and $x = -3$, and both stay excluded after the $x$ is canceled. Listing only $x = -3$ reads the restriction off the simplified form, $x = 8$ is a zero of the numerator, and $x = 3$ has the wrong sign.`,
      },
      {
        question: r`The expression $\frac{x^{2}+7x+10}{x^{2}-25}$ simplifies to $\frac{x+2}{x-5}$. For which values of $x$ is the original expression undefined?`,
        options: [r`$x = 5$ and $x = -5$`, r`$x = 5$ only`, r`$x = -2$ and $x = 5$`, r`$x = -2$ and $x = -5$`],
        correctAnswer: 0,
        explanation: r`The original denominator is $x^{2} - 25 = (x-5)(x+5)$, zero at $x = 5$ and $x = -5$. Canceling $(x+5)$ does not put $x = -5$ back in the domain. $x = 5$ only uses the simplified form, and $x = -2$ is a zero of the numerator.`,
      },
      {
        question: r`For which real values of $x$ do $\frac{(x-9)(x+1)}{(x-9)(x-4)}$ and $\frac{x+1}{x-4}$ both have a value, and the same value?`,
        options: [r`All $x$ except $4$`, r`All $x$ except $9$`, r`All $x$ except $9$ and $4$`, r`All $x$ except $-1$ and $4$`],
        correctAnswer: 2,
        explanation: r`The first expression is undefined at $x = 9$ and $x = 4$, where its denominator is zero; everywhere else it equals $\frac{x+1}{x-4}$. Excluding only $4$ forgets the canceled factor, excluding only $9$ forgets the factor that remains, and $-1$ is a zero of the numerator.`,
      },
      {
        question: r`A function is defined by $g(x) = \frac{x^{2}-6x}{x^{3}-36x}$, which reduces to $\frac{1}{x+6}$. How many real numbers are NOT in the domain of $g$?`,
        options: [r`$1$`, r`$2$`, r`$3$`, r`$0$`],
        correctAnswer: 2,
        explanation: r`The original denominator is $x^{3} - 36x = x(x-6)(x+6)$, zero at $x = 0$, $x = 6$ and $x = -6$, so three numbers are excluded. Counting $1$ uses only the simplified form $\frac{1}{x+6}$, and $2$ misses the factor $x$.`,
      },
      {
        question: r`A student simplifies $\frac{3x-12}{x^{2}-4x}$ to $\frac{3}{x}$. Which values of $x$ must still be excluded for the two expressions to be equal?`,
        options: [r`$x = 0$ only`, r`$x = 0$ and $x = 4$`, r`$x = 4$ only`, r`$x = 0$ and $x = -4$`],
        correctAnswer: 1,
        explanation: r`The original denominator is $x^{2} - 4x = x(x-4)$, zero at $x = 0$ and $x = 4$. The factor $(x-4)$ cancels, but $x = 4$ is still not allowed in the original. $x = 0$ only reads the simplified form, and $x = -4$ has the wrong sign.`,
      },
    ],
  },
  [r`How do you solve a rational equation?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the solution of $\frac{4}{x-1} = \frac{6}{x+2}$?`,
        options: [r`$x = 1$`, r`$x = -8$`, r`$x = 7$`, r`$x = \frac{3}{2}$`],
        correctAnswer: 2,
        explanation: r`Multiply both sides by the LCD $(x-1)(x+2)$: $4(x+2) = 6(x-1)$, so $4x + 8 = 6x - 6$ and $x = 7$. Check: $\frac{4}{6} = \frac{6}{9}$. $x = 1$ is a sign slip that also makes a denominator zero, $x = -8$ multiplies each top by its own denominator, and $\frac{3}{2}$ forgets to distribute.`,
      },
      {
        question: r`What value of $x$ satisfies $\frac{x}{3} + \frac{x}{6} = 4$?`,
        options: [r`$x = 18$`, r`$x = 8$`, r`$x = \frac{4}{3}$`, r`$x = 12$`],
        correctAnswer: 1,
        explanation: r`Multiply every term by the LCD $6$: $2x + x = 24$, so $x = 8$. $x = 18$ adds the fractions as $\frac{2x}{9}$, $x = \frac{4}{3}$ forgets to multiply the right side by $6$, and $x = 12$ uses only the first fraction.`,
      },
      {
        question: r`What is the complete solution of $\frac{x}{x-2} + \frac{1}{x} = \frac{4}{x(x-2)}$?`,
        options: [r`$x = -3$ only`, r`$x = 2$ only`, r`$x = -3$ and $x = 2$`, r`$x = 3$ only`],
        correctAnswer: 0,
        explanation: r`Multiply every term by the LCD $x(x-2)$: $x^{2} + (x - 2) = 4$, so $x^{2} + x - 6 = (x+3)(x-2) = 0$. $x = 2$ makes a denominator zero, so it is extraneous and only $x = -3$ remains. Keeping $x = 2$ skips the check, and $x = 3$ has the wrong sign.`,
      },
      {
        question: r`Two printers working together finish a job in $4$ hours. One alone takes $6$ hours and the other alone takes $x$ hours, so $\frac{1}{6} + \frac{1}{x} = \frac{1}{4}$. What is $x$?`,
        options: [r`$2$`, r`$10$`, r`$2.4$`, r`$12$`],
        correctAnswer: 3,
        explanation: r`Multiply every term by the LCD $12x$: $2x + 12 = 3x$, so $x = 12$. Check: $\frac{1}{6} + \frac{1}{12} = \frac{3}{12} = \frac{1}{4}$. $2$ and $10$ subtract or add the times $6$ and $4$ directly, and $2.4$ is $\frac{6 \cdot 4}{6 + 4}$.`,
      },
      {
        question: r`What is the solution of $\frac{x+4}{x} = 3 - \frac{2}{x}$?`,
        options: [r`$x = 3$`, r`$x = 1$`, r`$x = -3$`, r`$x = 6$`],
        correctAnswer: 0,
        explanation: r`Multiply every term by $x$: $x + 4 = 3x - 2$, so $2x = 6$ and $x = 3$. Check: $\frac{7}{3} = 3 - \frac{2}{3}$. $x = 1$ changes $-2$ to $+2$, $x = -3$ forgets to multiply the $3$ by $x$, and $x = 6$ forgets to divide by $2$.`,
      },
      {
        question: r`What are all the solutions of $x + \frac{12}{x} = 7$?`,
        options: [r`$x = -3$ and $x = -4$`, r`$x = 2$ and $x = 6$`, r`$x = 1$ and $x = 12$`, r`$x = 3$ and $x = 4$`],
        correctAnswer: 3,
        explanation: r`Multiply every term by $x$: $x^{2} + 12 = 7x$, so $x^{2} - 7x + 12 = (x-3)(x-4) = 0$. Both $x = 3$ and $x = 4$ check, since neither is zero. The negative pair has the signs of the factors backwards, and the other pairs multiply to $12$ but do not add to $7$.`,
      },
    ],
  },
  [r`What is a rational expression, and what is the first step in simplifying one?`]: {
    kind: 'calc',
    more: [
      {
        question: r`For $x \neq 2$ and $x \neq -2$, what is $\frac{x^{2}+2x-8}{x^{2}-4}$ in simplest form?`,
        options: [r`$\frac{x-4}{x+2}$`, r`$\frac{x+4}{x-2}$`, r`$\frac{x+4}{x+2}$`, r`$\frac{4-x}{2}$`],
        correctAnswer: 2,
        explanation: r`Factor first: $\frac{(x+4)(x-2)}{(x-2)(x+2)}$, then cancel $(x-2)$ to get $\frac{x+4}{x+2}$. $\frac{x-4}{x+2}$ factors the top with the wrong signs, $\frac{x+4}{x-2}$ cancels the wrong factor, and $\frac{4-x}{2}$ crosses out the $x^{2}$ terms without factoring.`,
      },
      {
        question: r`For $x \neq 3$ and $x \neq -3$, which expression is equal to $\frac{x^{2}-6x+9}{x^{2}-9}$?`,
        options: [r`$\frac{x+3}{x-3}$`, r`$\frac{x-3}{x+3}$`, r`$\frac{1}{x+3}$`, r`$\frac{2x-3}{3}$`],
        correctAnswer: 1,
        explanation: r`Factor: $\frac{(x-3)(x-3)}{(x-3)(x+3)}$. One factor of $(x-3)$ cancels, leaving $\frac{x-3}{x+3}$. $\frac{1}{x+3}$ cancels both factors on top against one on the bottom, $\frac{x+3}{x-3}$ is upside down, and $\frac{2x-3}{3}$ crosses out the $x^{2}$ terms without factoring.`,
      },
      {
        question: r`What is the value of $\frac{x^{2}+5x+6}{x^{2}+3x+2}$ when $x = 98$? (Factor and reduce before substituting.)`,
        options: [r`$\frac{101}{99}$`, r`$\frac{99}{101}$`, r`$\frac{5}{3}$`, r`$3$`],
        correctAnswer: 0,
        explanation: r`Factor: $\frac{(x+2)(x+3)}{(x+1)(x+2)} = \frac{x+3}{x+1}$, which is $\frac{101}{99}$ at $x = 98$. $\frac{99}{101}$ is upside down. $\frac{5}{3}$ and $3$ come from crossing out terms ($\frac{5x}{3x}$ or $\frac{6}{2}$) instead of factoring.`,
      },
      {
        question: r`For $x \neq 2$ and $x \neq -3$, what is $\frac{2x^{2}-18}{x^{2}+x-6}$ in simplest form?`,
        options: [r`$\frac{2(x+3)}{x-2}$`, r`$\frac{2(x-3)}{x-2}$`, r`$\frac{2(x-3)}{x+2}$`, r`$\frac{x-3}{x-2}$`],
        correctAnswer: 1,
        explanation: r`Factor completely: $\frac{2(x-3)(x+3)}{(x+3)(x-2)}$, then cancel $(x+3)$ to get $\frac{2(x-3)}{x-2}$. $\frac{2(x+3)}{x-2}$ cancels the wrong factor, $\frac{2(x-3)}{x+2}$ factors the bottom with the wrong signs, and $\frac{x-3}{x-2}$ loses the $2$.`,
      },
      {
        question: r`A student factors the top and the bottom of $\frac{x^{2}-3x-10}{x^{2}-4x-5}$ in order to reduce it. Which factor do they share and cancel?`,
        options: [r`$x + 5$`, r`$x + 2$`, r`$x - 5$`, r`$x^{2}$`],
        correctAnswer: 2,
        explanation: r`The top is $(x-5)(x+2)$ and the bottom is $(x-5)(x+1)$, so the shared factor is $x - 5$ and the result is $\frac{x+2}{x+1}$. $x + 5$ has the wrong sign, $x + 2$ is in the top only, and $x^{2}$ is a term, not a factor, so it cannot cancel.`,
      },
      {
        question: r`For $x > 0$, the ratio of the areas of two rectangles is $\frac{x^{2}+9x+20}{x^{2}+4x}$. Which expression is this ratio in simplest form?`,
        options: [r`$\frac{x+4}{x}$`, r`$\frac{x+5}{x+4}$`, r`$\frac{9x+20}{4x}$`, r`$\frac{x+5}{x}$`],
        correctAnswer: 3,
        explanation: r`Factor: $\frac{(x+4)(x+5)}{x(x+4)}$, then cancel $(x+4)$ to get $\frac{x+5}{x}$. $\frac{x+4}{x}$ and $\frac{x+5}{x+4}$ cancel the wrong factor, and $\frac{9x+20}{4x}$ crosses out the $x^{2}$ terms, which are not factors.`,
      },
    ],
  },
  [r`How do you simplify a fraction of monomials such as $\frac{6x^{3}}{15x}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`For $x \neq 0$, what is $\frac{10x^{6}}{4x^{2}}$ in simplest form?`,
        options: [r`$\frac{5x^{4}}{2}$`, r`$\frac{5x^{3}}{2}$`, r`$\frac{5x^{8}}{2}$`, r`$\frac{2x^{4}}{5}$`],
        correctAnswer: 0,
        explanation: r`Divide $10$ and $4$ by $2$ and subtract the exponents: $x^{6} \div x^{2} = x^{4}$, giving $\frac{5x^{4}}{2}$. $x^{3}$ divides the exponents, $x^{8}$ adds them, and $\frac{2x^{4}}{5}$ turns the number part upside down.`,
      },
      {
        question: r`For $x \neq 0$, which expression is equal to $\frac{9x^{2}}{21x^{5}}$?`,
        options: [r`$\frac{3x^{3}}{7}$`, r`$\frac{3}{7x^{3}}$`, r`$\frac{3}{7x^{7}}$`, r`$\frac{7}{3x^{3}}$`],
        correctAnswer: 1,
        explanation: r`Divide $9$ and $21$ by $3$, and cancel $x^{2}$ from $x^{5}$, leaving $x^{3}$ on the bottom: $\frac{3}{7x^{3}}$. $\frac{3x^{3}}{7}$ leaves the power on the top, $x^{7}$ adds the exponents, and $\frac{7}{3x^{3}}$ turns the number part upside down.`,
      },
      {
        question: r`For nonzero $a$ and $b$, what is $\frac{14a^{3}b}{35ab^{4}}$ in simplest form?`,
        options: [r`$\frac{2a^{3}}{5b^{4}}$`, r`$\frac{2a^{2}b^{3}}{5}$`, r`$\frac{2a^{4}}{5b^{5}}$`, r`$\frac{2a^{2}}{5b^{3}}$`],
        correctAnswer: 3,
        explanation: r`Divide $14$ and $35$ by $7$, then cancel one $a$ and one $b$: $a^{3} \div a = a^{2}$ on top and $b^{4} \div b = b^{3}$ on the bottom. $\frac{2a^{3}}{5b^{4}}$ only reduces the numbers, $\frac{2a^{2}b^{3}}{5}$ puts the $b$'s on the wrong side, and $\frac{2a^{4}}{5b^{5}}$ adds exponents.`,
      },
      {
        question: r`What is the value of $\frac{24x^{4}}{16x^{3}}$ when $x = 6$? (Reduce the fraction before substituting.)`,
        options: [r`$4$`, r`$9$`, r`$54$`, r`$\frac{1}{4}$`],
        correctAnswer: 1,
        explanation: r`Reduce: $\frac{24x^{4}}{16x^{3}} = \frac{3x}{2}$, which is $\frac{18}{2} = 9$ at $x = 6$. $4$ comes from $\frac{2x}{3}$ (number part upside down), $54$ from $\frac{3x^{2}}{2}$ (one power too many), and $\frac{1}{4}$ from $\frac{3}{2x}$ ($x$ left on the bottom).`,
      },
      {
        question: r`A cart travels $20t^{3}$ meters in $8t$ seconds, where $t > 0$. Which expression gives its average speed (distance divided by time) in meters per second?`,
        options: [r`$\frac{5t^{3}}{2}$`, r`$\frac{2t^{2}}{5}$`, r`$\frac{5t^{2}}{2}$`, r`$\frac{5t^{4}}{2}$`],
        correctAnswer: 2,
        explanation: r`Divide $20$ and $8$ by $4$ and subtract exponents: $t^{3} \div t = t^{2}$, so the speed is $\frac{5t^{2}}{2}$. $t^{3}$ forgets to cancel the $t$, $\frac{2t^{2}}{5}$ turns the number part upside down, and $t^{4}$ adds the exponents.`,
      },
      {
        question: r`For $x \neq 0$ and a constant $k$, the fraction $\frac{kx^{7}}{18x^{3}}$ simplifies to $\frac{5x^{4}}{6}$. What is the value of $k$?`,
        options: [r`$3$`, r`$90$`, r`$15$`, r`$30$`],
        correctAnswer: 2,
        explanation: r`The number parts must match: $\frac{k}{18} = \frac{5}{6}$, so $k = 15$ (check: $15$ and $18$ divided by $3$ give $5$ and $6$). $3$ is only the common factor that was canceled, $90$ is $5 \times 18$, and $30$ is $5 \times 6$.`,
      },
    ],
  },
  [r`What does $\frac{a - b}{b - a}$ simplify to?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The numerator and the denominator of $\frac{4(x-9)}{9-x}$ contain binomials that are opposites. For $x \neq 9$, which number does the fraction reduce to?`,
        options: [r`$-4$`, r`$4$`, r`$-\frac{1}{4}$`, r`$\frac{1}{4}$`],
        correctAnswer: 0,
        explanation: r`$9 - x = -(x - 9)$, so the fraction is $\frac{4(x-9)}{-(x-9)} = -4$. $4$ treats the opposites as equal, and the two fractions put the $4$ on the bottom.`,
      },
      {
        question: r`A student cancels in $\frac{6-2x}{x-3}$ and gets $2$. For $x \neq 3$, what is the correct value of the expression?`,
        options: [r`$-1$`, r`$6$`, r`$-6$`, r`$-2$`],
        correctAnswer: 3,
        explanation: r`Factor the top: $6 - 2x = -2(x - 3)$, so $\frac{-2(x-3)}{x-3} = -2$. The student's $2$ drops the minus sign that comes from $3 - x = -(x - 3)$. $-1$ loses the factor $2$, and $6$ and $-6$ come from crossing out terms.`,
      },
      {
        question: r`For $x \neq 2$, which number is equal to $\frac{5(2-x)}{15(x-2)}$?`,
        options: [r`$\frac{1}{3}$`, r`$-\frac{1}{3}$`, r`$-3$`, r`$3$`],
        correctAnswer: 1,
        explanation: r`$2 - x = -(x - 2)$, so the fraction is $\frac{-5(x-2)}{15(x-2)} = -\frac{5}{15} = -\frac{1}{3}$. $\frac{1}{3}$ drops the minus sign, and $-3$ and $3$ reduce $\frac{5}{15}$ upside down.`,
      },
      {
        question: r`The square $(a-b)^{2}$ is divided by $b-a$, where $a \neq b$. Which expression is the quotient $\frac{(a-b)^{2}}{b-a}$ equal to?`,
        options: [r`$b - a$`, r`$a - b$`, r`$-1$`, r`$a + b$`],
        correctAnswer: 0,
        explanation: r`Write $(a-b)^{2} = (a-b)(a-b)$. One factor over $b - a$ is $-1$, leaving $-(a - b) = b - a$. $a - b$ drops the minus sign, $-1$ cancels both factors, and $a + b$ confuses the square with a difference of squares.`,
      },
      {
        question: r`Two numbers $p$ and $q$ satisfy $p - q = 12$. What is the value of $\frac{3(q-p)}{p-q}$?`,
        options: [r`$3$`, r`$-3$`, r`$-36$`, r`$36$`],
        correctAnswer: 1,
        explanation: r`$q - p = -(p - q)$, so the fraction is $\frac{-3(p-q)}{p-q} = -3$ (numerically $\frac{3(-12)}{12}$). $3$ treats $q - p$ as equal to $p - q$, and $-36$ and $36$ work out the top but forget to divide by $12$.`,
      },
      {
        question: r`For $x \neq 7$ and $x \neq -2$, what is the product $\frac{7-x}{x+2} \cdot \frac{x+2}{2(x-7)}$ in simplest form?`,
        options: [r`$\frac{1}{2}$`, r`$-2$`, r`$2$`, r`$-\frac{1}{2}$`],
        correctAnswer: 3,
        explanation: r`The factors $(x+2)$ cancel, leaving $\frac{7-x}{2(x-7)}$. Since $7 - x = -(x - 7)$, this is $-\frac{1}{2}$. $\frac{1}{2}$ drops the minus sign, and $-2$ and $2$ move the $2$ to the top.`,
      },
    ],
  },
  [r`A numerator has a common factor, as in $\frac{3x + 12}{x + 4}$. How do you simplify?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Which expression is equal to $\frac{8x+12}{4}$ for every value of $x$?`,
        options: [r`$2x + 12$`, r`$8x + 3$`, r`$2x + 3$`, r`$2x + 48$`],
        correctAnswer: 2,
        explanation: r`Factor the top first: $\frac{4(2x+3)}{4} = 2x + 3$. The $4$ must divide BOTH terms. $2x + 12$ divides only the $8x$, $8x + 3$ divides only the $12$, and $2x + 48$ divides one term and multiplies the other.`,
      },
      {
        question: r`For $x \neq 7$, what is $\frac{x^{2}-7x}{3x-21}$ in simplest form?`,
        options: [r`$\frac{x-7}{3}$`, r`$\frac{x^{2}}{3}$`, r`$\frac{3}{x}$`, r`$\frac{x}{3}$`],
        correctAnswer: 3,
        explanation: r`Factor both: $\frac{x(x-7)}{3(x-7)}$, then cancel $(x-7)$ to get $\frac{x}{3}$. $\frac{x-7}{3}$ cancels the $x$ instead of $(x-7)$, $\frac{x^{2}}{3}$ crosses out the terms $7x$ and $21$ without factoring, and $\frac{3}{x}$ is upside down.`,
      },
      {
        question: r`For $b \neq -5$, what is $\frac{ab+5a}{2b+10}$ in simplest form?`,
        options: [r`$\frac{b}{2}$`, r`$\frac{a+5}{2}$`, r`$\frac{2}{a}$`, r`$\frac{a}{2}$`],
        correctAnswer: 3,
        explanation: r`Factor both: $\frac{a(b+5)}{2(b+5)}$, then cancel $(b+5)$ to get $\frac{a}{2}$. $\frac{b}{2}$ keeps the wrong letter, $\frac{a+5}{2}$ crosses out the $b$ terms before factoring, and $\frac{2}{a}$ is upside down.`,
      },
      {
        question: r`For $x \neq 0$, which expression is equal to $\frac{10x^{2}-15x}{5x}$?`,
        options: [r`$2x - 3$`, r`$2x - 15$`, r`$10x - 3$`, r`$2x^{2} - 3$`],
        correctAnswer: 0,
        explanation: r`Factor the top: $\frac{5x(2x-3)}{5x} = 2x - 3$. Both terms must be divided by $5x$. $2x - 15$ and $10x - 3$ each divide only one term, and $2x^{2} - 3$ divides the first term by $5$ but not by $x$.`,
      },
      {
        question: r`For $x \neq 0$ and $x \neq -4$, what is $\frac{x^{3}+4x^{2}}{x^{2}+4x}$ in simplest form?`,
        options: [r`$2x$`, r`$x$`, r`$x^{2}$`, r`$x + 4$`],
        correctAnswer: 1,
        explanation: r`Factor both: $\frac{x^{2}(x+4)}{x(x+4)}$. Cancel $(x+4)$ and one $x$ to get $x$. $2x$ divides term by term ($\frac{x^{3}}{x^{2}} + \frac{4x^{2}}{4x}$), which is not allowed, $x^{2}$ forgets the $x$ in the bottom, and $x + 4$ cancels the wrong factor.`,
      },
      {
        question: r`For $x \neq 5$ and $x \neq -5$, what is $\frac{3x+15}{x^{2}-25}$ in simplest form?`,
        options: [r`$\frac{3}{x+5}$`, r`$\frac{3}{x-5}$`, r`$-\frac{3}{5}$`, r`$\frac{x+5}{x-5}$`],
        correctAnswer: 1,
        explanation: r`Factor both: $\frac{3(x+5)}{(x-5)(x+5)}$, then cancel $(x+5)$ to get $\frac{3}{x-5}$. $\frac{3}{x+5}$ cancels the wrong factor, $-\frac{3}{5}$ crosses out terms and reduces $\frac{15}{-25}$, and $\frac{x+5}{x-5}$ loses the $3$ and keeps the canceled factor.`,
      },
    ],
  },
  [r`For what values is a rational expression undefined?`]: {
    kind: 'calc',
    more: [
      {
        question: r`For which value of $x$ does $\frac{x+4}{2x-10}$ have no value, because its denominator is zero?`,
        options: [r`$x = -4$`, r`$x = -5$`, r`$x = 10$`, r`$x = 5$`],
        correctAnswer: 3,
        explanation: r`Set the denominator to zero: $2x - 10 = 0$ gives $x = 5$. $x = -4$ is where the numerator is zero (the value there is $0$, which is defined), $x = -5$ has the wrong sign, and $x = 10$ forgets to divide by $2$.`,
      },
      {
        question: r`At which values of $x$ is the expression $\frac{x-3}{x^{2}+8x}$ not defined?`,
        options: [r`$x = 3$ only`, r`$x = 0$ and $x = -8$`, r`$x = -8$ only`, r`$x = 0$ and $x = 8$`],
        correctAnswer: 1,
        explanation: r`Factor the denominator: $x^{2} + 8x = x(x+8)$, which is zero at $x = 0$ and $x = -8$. $x = 3$ is the zero of the numerator, $x = -8$ only misses the factor $x$, and $x = 8$ has the wrong sign.`,
      },
      {
        question: r`A function is defined by $f(x) = \frac{7}{x^{2}-6x+9}$. Which input or inputs must be left out of its domain?`,
        options: [r`$x = 3$ only`, r`$x = -3$ only`, r`$x = 3$ and $x = -3$`, r`$x = 9$ only`],
        correctAnswer: 0,
        explanation: r`Factor the denominator: $x^{2} - 6x + 9 = (x-3)^{2}$, which is zero only at $x = 3$. $x = -3$ has the wrong sign, the pair $3$ and $-3$ treats the denominator as $x^{2} - 9$, and $x = 9$ reads off the constant term.`,
      },
      {
        question: r`For how many real values of $x$ is the expression $\frac{x^{2}-1}{x^{2}+4}$ undefined?`,
        options: [r`$1$`, r`$2$`, r`$0$`, r`$4$`],
        correctAnswer: 2,
        explanation: r`The expression is undefined only where $x^{2} + 4 = 0$, and $x^{2} + 4$ is at least $4$ for every real $x$, so there are no such values. Answering $2$ counts the zeros of the numerator ($x = 1$ and $x = -1$) or treats the denominator as $x^{2} - 4$.`,
      },
      {
        question: r`For a constant $k$, the expression $\frac{x+1}{3x+k}$ is undefined when $x = 4$. What is the value of $k$?`,
        options: [r`$12$`, r`$-4$`, r`$-1$`, r`$-12$`],
        correctAnswer: 3,
        explanation: r`The denominator must be zero at $x = 4$: $3(4) + k = 0$, so $k = -12$. $12$ has the sign backwards, $-4$ forgets the coefficient $3$, and $-1$ comes from the numerator, whose zero does not make the expression undefined.`,
      },
      {
        question: r`The numerator of $\frac{2x+6}{x^{2}-x-12}$ is zero at $x = -3$. At which values of $x$ is the expression undefined?`,
        options: [r`$x = 4$ only`, r`$x = 4$ and $x = -3$`, r`$x = -3$ only`, r`$x = -4$ and $x = 3$`],
        correctAnswer: 1,
        explanation: r`Factor the denominator: $x^{2} - x - 12 = (x-4)(x+3)$, zero at $x = 4$ and $x = -3$. At $x = -3$ the expression is $\frac{0}{0}$, which is still undefined, so it cannot be dropped. $x = -4$ and $x = 3$ have the signs of the factors backwards.`,
      },
    ],
  },
}
