import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-rational-radical-expressions-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`How do you simplify $\frac{x^2 + 2x - 8}{x^2 - 16}$, and why is $\frac{x + 6}{x + 2}$ not equal to 3?`]: {
    kind: 'calc',
    more: [
      {
        question: r`For $x > 3$, the ratio of the area of one garden plot to another is $\frac{x^2 + 7x + 10}{x^2 + 2x - 15}$. Which reduced ratio is equivalent?`,
        options: [r`$\frac{x - 2}{x - 3}$`, r`$\frac{x + 2}{x - 3}$`, r`$\frac{7x + 10}{2x - 15}$`, r`$\frac{x + 2}{x + 3}$`],
        correctAnswer: 1,
        explanation: r`Factor: $\frac{(x + 5)(x + 2)}{(x + 5)(x - 3)}$, and cancel the shared factor $x + 5$ to get $\frac{x + 2}{x - 3}$. Crossing out the $x^2$ terms gives $\frac{7x + 10}{2x - 15}$, but terms never cancel. Factoring the top with a sign slip as $(x + 5)(x - 2)$ gives $\frac{x - 2}{x - 3}$, and factoring the bottom as $(x - 5)(x + 3)$, then cancelling $x + 5$ against $x - 5$, gives $\frac{x + 2}{x + 3}$.`,
      },
      {
        question: r`A box has volume $2x^3 + 8x^2$ cubic inches and a square base that is $x$ inches on each side. Which expression gives the height of the box, in inches?`,
        options: [r`$2x + 8x^2$`, r`$2x^3 + 8$`, r`$2x^2 + 8x$`, r`$2x + 8$`],
        correctAnswer: 3,
        explanation: r`Height is volume divided by base area: $\frac{2x^3 + 8x^2}{x^2} = \frac{x^2(2x + 8)}{x^2} = 2x + 8$. Every term on top is divided. Dividing only the first term gives $2x + 8x^2$, dividing only the second gives $2x^3 + 8$, and dividing by $x$ instead of $x^2$ gives $2x^2 + 8x$.`,
      },
      {
        question: r`For nonzero $a$ and $b$ with $a \neq b$, a student reduces $\frac{a^2 - ab}{ab - b^2}$ by factoring. What is the fully reduced form?`,
        options: [r`$\frac{a}{b}$`, r`$\frac{b}{a}$`, r`$-\frac{a}{b}$`, r`$-\frac{a^2}{b^2}$`],
        correctAnswer: 0,
        explanation: r`Factor: $\frac{a(a - b)}{b(a - b)}$. The factor $a - b$ appears on top and bottom, so it cancels to 1 and leaves $\frac{a}{b}$. Treating the two copies of $a - b$ as opposites adds a false negative sign, and crossing out the $ab$ terms leaves $\frac{a^2}{-b^2}$, which cancels terms. $\frac{b}{a}$ is the result turned upside down.`,
      },
      {
        question: r`A cart travels $x^2 + 9x + 14$ meters in $x + 7$ seconds, where $x > 0$. Which expression gives its average speed, in meters per second?`,
        options: [r`$x + 7$`, r`$10x + 2$`, r`$x + 2$`, r`$x + 9$`],
        correctAnswer: 2,
        explanation: r`Average speed is distance divided by time: $\frac{(x + 7)(x + 2)}{x + 7} = x + 2$. Cancelling $x + 2$ instead of the shared factor leaves $x + 7$. Dividing term by term ($\frac{x^2}{x} + 9x + \frac{14}{7}$) gives $10x + 2$, and crossing out the constant terms gives $\frac{x^2 + 9x}{x} = x + 9$. Only factors cancel.`,
      },
      {
        question: r`For $x \neq \frac{1}{3}$ and $x \neq 2$, a student reduces $\frac{3x^2 + 5x - 2}{3x^2 - 7x + 2}$ to lowest terms. Which result is correct?`,
        options: [r`$\frac{5x - 2}{2 - 7x}$`, r`$-\frac{x + 2}{x - 2}$`, r`$\frac{3x + 1}{3x - 1}$`, r`$\frac{x + 2}{x - 2}$`],
        correctAnswer: 3,
        explanation: r`Factor: $\frac{(3x - 1)(x + 2)}{(3x - 1)(x - 2)}$, then cancel $3x - 1$ to get $\frac{x + 2}{x - 2}$. Crossing out the $3x^2$ terms gives $\frac{5x - 2}{2 - 7x}$, and factoring the top with a sign slip as $(3x + 1)(x - 2)$ gives $\frac{3x + 1}{3x - 1}$. The two copies of $3x - 1$ are identical, not opposites, so no negative sign appears.`,
      },
      {
        question: r`Which of the following simplifications is correct for every $x$ at which both sides are defined?`,
        options: [r`$\frac{x + 8}{x + 4} = 2$`, r`$\frac{2x + 8}{x + 4} = 2$`, r`$\frac{x^2 + 8}{x^2 + 4} = 2$`, r`$\frac{x + 8}{4} = x + 2$`],
        correctAnswer: 1,
        explanation: r`Factor the top: $2x + 8 = 2(x + 4)$, so $\frac{2(x + 4)}{x + 4} = 2$ for every allowed $x$. In $\frac{x + 8}{x + 4}$ and $\frac{x^2 + 8}{x^2 + 4}$ the 8 and 4 are terms, so dividing them is not allowed (both equal 2 only at $x = 0$). $\frac{x + 8}{4}$ is $\frac{x}{4} + 2$, because the 4 must divide every term on top.`,
      },
    ],
  },
  [r`What do opposite factors such as $5 - x$ and $x - 5$ cancel to? Simplify $\frac{9 - x^2}{x - 3}$.`]: {
    kind: 'calc',
    more: [
      {
        question: r`For $x \neq 5$, the fraction $\frac{2x - 10}{15 - 3x}$ has the same value for every allowed $x$. What is that value?`,
        options: [r`$\frac{2}{3}$`, r`$-\frac{3}{2}$`, r`$-\frac{2}{3}$`, r`$\frac{3}{2}$`],
        correctAnswer: 2,
        explanation: r`Factor: $2x - 10 = 2(x - 5)$ and $15 - 3x = -3(x - 5)$. The opposite factors leave $-1$, so the value is $\frac{2}{-3} = -\frac{2}{3}$. Treating $5 - x$ as $x - 5$ loses the sign and gives $\frac{2}{3}$, and the two answers with $\frac{3}{2}$ turn the fraction upside down.`,
      },
      {
        question: r`For $x \neq 0$ and $x \neq 4$, a student simplifies $\frac{x^2 - 4x}{8 - 2x}$. Which result is correct?`,
        options: [r`$-\frac{x}{2}$`, r`$\frac{x}{2}$`, r`$-\frac{2}{x}$`, r`$\frac{2}{x}$`],
        correctAnswer: 0,
        explanation: r`Factor: $\frac{x(x - 4)}{2(4 - x)}$. Since $4 - x = -(x - 4)$, the binomials cancel to $-1$ and leave $-\frac{x}{2}$. Treating $4 - x$ as equal to $x - 4$ drops the sign and gives $\frac{x}{2}$. The answers with $x$ on the bottom flip the fraction, with or without the sign.`,
      },
      {
        question: r`Wherever it is defined, the expression $\frac{25 - x^2}{x^2 - 3x - 10}$ equals which simpler expression?`,
        options: [r`$\frac{x + 5}{x + 2}$`, r`$-\frac{25}{3x + 10}$`, r`$\frac{5 - x}{x - 2}$`, r`$-\frac{x + 5}{x + 2}$`],
        correctAnswer: 3,
        explanation: r`Factor: $\frac{(5 - x)(5 + x)}{(x - 5)(x + 2)}$. The opposites $5 - x$ and $x - 5$ cancel to $-1$, leaving $-\frac{x + 5}{x + 2}$. Missing the $-1$ gives $\frac{x + 5}{x + 2}$, and crossing out the $x^2$ terms gives $\frac{25}{-3x - 10}$. Factoring the bottom with a sign slip as $(x + 5)(x - 2)$ leads to $\frac{5 - x}{x - 2}$.`,
      },
      {
        question: r`For nonzero $x$ and $y$ with $x \neq y$, which expression is a simplified form of $\frac{y^2 - xy}{x^2 - xy}$?`,
        options: [r`$\frac{y}{x}$`, r`$-\frac{y}{x}$`, r`$-\frac{x}{y}$`, r`$\frac{x}{y}$`],
        correctAnswer: 1,
        explanation: r`Factor: $\frac{y(y - x)}{x(x - y)}$. The factors $y - x$ and $x - y$ are opposites, so they cancel to $-1$ and leave $-\frac{y}{x}$. Cancelling them as if they were equal gives $\frac{y}{x}$, and the two answers with $\frac{x}{y}$ put the leftover factors on the wrong sides.`,
      },
      {
        question: r`For all $x$ where it is defined, what is the product $\frac{x - 3}{x + 1} \cdot \frac{x^2 - 1}{6 - 2x}$ in simplest form?`,
        options: [r`$\frac{x - 1}{2}$`, r`$1 - x$`, r`$\frac{1 - x}{2}$`, r`$\frac{x + 1}{2}$`],
        correctAnswer: 2,
        explanation: r`Factor: $\frac{x - 3}{x + 1} \cdot \frac{(x - 1)(x + 1)}{-2(x - 3)}$. Cancel $x + 1$, and the opposites give $-1$ with the 2 left over: $-\frac{x - 1}{2} = \frac{1 - x}{2}$. Missing the sign gives $\frac{x - 1}{2}$, and writing $6 - 2x$ as just $-(x - 3)$ loses the 2 and gives $1 - x$. Keeping $x + 1$ instead of $x - 1$ gives $\frac{x + 1}{2}$.`,
      },
      {
        question: r`Wherever it is defined, the quotient $\frac{x^2 - 4}{x} \div \frac{2 - x}{3x}$ simplifies to which expression?`,
        options: [r`$-3x - 6$`, r`$3x + 6$`, r`$-3(x - 2)$`, r`$-3x^2 - 6x$`],
        correctAnswer: 0,
        explanation: r`Flip the second fraction: $\frac{(x - 2)(x + 2)}{x} \cdot \frac{3x}{-(x - 2)}$. The $x$ cancels, the opposites leave $-1$, and the result is $-3(x + 2) = -3x - 6$. Missing the $-1$ gives $3x + 6$, and cancelling $x + 2$ against $2 - x$ as if they were opposites gives $-3(x - 2)$. Forgetting to cancel the $x$ gives $-3x^2 - 6x$.`,
      },
    ],
  },
  [r`For what values of $x$ is $\frac{x + 1}{x^2 - 3x - 10}$ undefined, and which two traps should you avoid?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The bottom of $\frac{x^2 - 1}{x^2 + 4}$ is set equal to 0 to find the excluded values. How many real numbers are excluded?`,
        options: [r`none`, r`one`, r`two`, r`four`],
        correctAnswer: 0,
        explanation: r`The expression is undefined only where $x^2 + 4 = 0$, but $x^2 + 4$ is at least 4 for every real $x$, so no real number is excluded. Two comes from the zeros of the top, $\pm 1$, where the expression just equals 0, or from solving $x^2 = 4$ by dropping the sign. One and four come from taking a root of $-4$ or counting the top and bottom together.`,
      },
      {
        question: r`The bottom of the fraction $\frac{x + 1}{x^2 + kx + 12}$ equals 0 when $x = -3$. Find $k$ first. Which other input also makes the bottom 0?`,
        options: [r`$4$`, r`$-1$`, r`$-4$`, r`$7$`],
        correctAnswer: 2,
        explanation: r`Since $x = -3$ makes the bottom 0, $9 - 3k + 12 = 0$, so $k = 7$. Then $x^2 + 7x + 12 = (x + 3)(x + 4)$, which is also 0 at $x = -4$. The value 4 has the sign wrong, $-1$ is the zero of the top (where the expression equals 0), and 7 is $k$, not a value of $x$.`,
      },
      {
        question: r`The product $\frac{x}{x - 3} \cdot \frac{x - 3}{x + 8}$ simplifies to $\frac{x}{x + 8}$. Which values of $x$ are excluded from the original product?`,
        options: [r`$-8$ only`, r`$3$ and $-8$`, r`$0$ and $3$`, r`$-3$ and $8$`],
        correctAnswer: 1,
        explanation: r`Exclusions come from the original denominators, $x - 3$ and $x + 8$, so $x = 3$ and $x = -8$. Reading them from the simplified form loses the cancelled factor and leaves $-8$ only. The value 0 makes a top 0, which is allowed, and $-3$ and 8 have the signs wrong.`,
      },
      {
        question: r`A physics model uses $f(x) = \frac{6}{2x^2 - 8}$. Which inputs must be left out of its domain because $f$ is undefined there?`,
        options: [r`$2$ only`, r`$-4$ and $4$`, r`$4$ only`, r`$-2$ and $2$`],
        correctAnswer: 3,
        explanation: r`Set the denominator equal to 0: $2x^2 - 8 = 0$ gives $x^2 = 4$, so $x = 2$ or $x = -2$. Keeping only the positive root gives 2 only. Stopping at $x^2 = 4$ and reading the 4 gives the two answers that use 4.`,
      },
      {
        question: r`A student simplifies $\frac{x^2 - 25}{x + 5}$ to $x - 5$ and says the expression is defined for every real number. Which values actually make the original undefined?`,
        options: [r`$-5$ only`, r`$5$ only`, r`$-5$ and $5$`, r`no value`],
        correctAnswer: 0,
        explanation: r`The original denominator $x + 5$ is 0 at $x = -5$, so the original is undefined there even though $x - 5$ is not. Saying no value comes from checking the simplified form. The value 5 makes the top 0, which is allowed, so listing it is wrong.`,
      },
      {
        question: r`Set the denominator of $\frac{x + 6}{4x^2 - 9}$ equal to 0. Which inputs give that expression no value?`,
        options: [r`$\frac{3}{2}$ only`, r`$-\frac{9}{4}$ and $\frac{9}{4}$`, r`$-\frac{3}{2}$ and $\frac{3}{2}$`, r`$-\frac{2}{3}$ and $\frac{2}{3}$`],
        correctAnswer: 2,
        explanation: r`$4x^2 - 9 = (2x - 3)(2x + 3) = 0$ gives $x = \frac{3}{2}$ or $x = -\frac{3}{2}$. Keeping only the positive root gives $\frac{3}{2}$ only, and stopping at $x^2 = \frac{9}{4}$ gives the answer with $\frac{9}{4}$. Dividing the wrong way gives $\pm\frac{2}{3}$. The zero of the top, $-6$, is not excluded.`,
      },
    ],
  },
  [r`How do you multiply or divide rational expressions? Simplify $\frac{x^2 - 1}{x + 5} \div \frac{x - 1}{2x + 10}$.`]: {
    kind: 'calc',
    more: [
      {
        question: r`A pump moves $\frac{x + 2}{3}$ liters per second for $\frac{6}{x^2 - 4}$ seconds, where $x > 2$. Volume is rate times time. Which expression gives the volume pumped, in liters?`,
        options: [r`$\frac{2}{x + 2}$`, r`$\frac{2}{x - 2}$`, r`$\frac{x - 2}{2}$`, r`$\frac{18}{x - 2}$`],
        correctAnswer: 1,
        explanation: r`Multiply and factor: $\frac{x + 2}{3} \cdot \frac{6}{(x - 2)(x + 2)}$. Cancel $x + 2$, and $\frac{6}{3} = 2$, leaving $\frac{2}{x - 2}$. Cancelling $x - 2$ instead gives $\frac{2}{x + 2}$, and flipping the result gives $\frac{x - 2}{2}$. Multiplying 6 by 3 instead of dividing gives $\frac{18}{x - 2}$.`,
      },
      {
        question: r`For $x \neq 0$ and $x \neq -2$, which expression equals $\dfrac{\frac{3x}{x + 2}}{\frac{9}{x^2 + 2x}}$?`,
        options: [r`$\frac{x^2}{3}$`, r`$\frac{3}{x^2}$`, r`$\frac{x}{3}$`, r`$\frac{27}{(x + 2)^2}$`],
        correctAnswer: 0,
        explanation: r`Keep the top fraction and flip the bottom one: $\frac{3x}{x + 2} \cdot \frac{x(x + 2)}{9}$. Cancel $x + 2$ to get $\frac{3x^2}{9} = \frac{x^2}{3}$. Flipping the top fraction instead gives the reciprocal $\frac{3}{x^2}$, and losing the $x$ factored from $x^2 + 2x$ gives $\frac{x}{3}$. Multiplying straight across without flipping gives $\frac{27}{(x + 2)^2}$.`,
      },
      {
        question: r`A drone flies $\frac{x^2 + x - 6}{2x}$ miles at a speed of $\frac{x - 2}{4x^2}$ miles per minute. Time is distance divided by speed. Which expression gives the time, in minutes?`,
        options: [r`$2x(x - 2)$`, r`$\frac{1}{2x(x + 3)}$`, r`$2(x + 3)$`, r`$2x(x + 3)$`],
        correctAnswer: 3,
        explanation: r`Keep, flip, multiply: $\frac{(x + 3)(x - 2)}{2x} \cdot \frac{4x^2}{x - 2}$. Cancel $x - 2$, and $\frac{4x^2}{2x} = 2x$, leaving $2x(x + 3)$. Cancelling the wrong binomial gives $2x(x - 2)$, and flipping the first fraction instead gives $\frac{1}{2x(x + 3)}$. Reducing $\frac{4x^2}{2x}$ to 2 gives $2(x + 3)$.`,
      },
      {
        question: r`For all $x$ where it is defined, the product $\frac{x + 1}{x - 4} \cdot \frac{x^2 - 16}{x^2 + 2x + 1}$ simplifies to which expression?`,
        options: [r`$\frac{x - 4}{x + 1}$`, r`$\frac{x + 1}{x + 4}$`, r`$\frac{x + 4}{x + 1}$`, r`$\frac{x + 4}{x - 1}$`],
        correctAnswer: 2,
        explanation: r`Factor: $\frac{x + 1}{x - 4} \cdot \frac{(x - 4)(x + 4)}{(x + 1)(x + 1)}$. Cancel $x - 4$ and one $x + 1$ to get $\frac{x + 4}{x + 1}$. Factoring $x^2 + 2x + 1$ as $(x + 1)(x - 1)$ gives $\frac{x + 4}{x - 1}$. Keeping $x - 4$ instead of $x + 4$ gives $\frac{x - 4}{x + 1}$, and $\frac{x + 1}{x + 4}$ is the answer turned upside down.`,
      },
      {
        question: r`Which expression equals $\frac{2x + 6}{x - 5} \div \frac{x^2 - 9}{x^2 - 25}$ at every $x$ where both are defined?`,
        options: [r`$\frac{x - 3}{2(x + 5)}$`, r`$\frac{2(x + 5)}{x - 3}$`, r`$\frac{2(x + 5)}{x + 3}$`, r`$\frac{x + 5}{x - 3}$`],
        correctAnswer: 1,
        explanation: r`Flip the second fraction and factor: $\frac{2(x + 3)}{x - 5} \cdot \frac{(x - 5)(x + 5)}{(x - 3)(x + 3)}$. Cancel $x + 3$ and $x - 5$ to get $\frac{2(x + 5)}{x - 3}$. Flipping the first fraction instead gives the reciprocal, and cancelling $x - 3$ instead of $x + 3$ gives $\frac{2(x + 5)}{x + 3}$. Losing the 2 factored from $2x + 6$ gives $\frac{x + 5}{x - 3}$.`,
      },
      {
        question: r`A sample has a mass of $\frac{8a^2}{b}$ grams and a volume of $\frac{2a}{b^3}$ cubic centimeters. Density is mass divided by volume. Which expression gives its density?`,
        options: [r`$4ab^2$`, r`$\frac{1}{4ab^2}$`, r`$4a^3b^2$`, r`$4ab^4$`],
        correctAnswer: 0,
        explanation: r`Divide by flipping the second fraction: $\frac{8a^2}{b} \cdot \frac{b^3}{2a} = \frac{8a^2b^3}{2ab} = 4ab^2$. Flipping the first fraction instead gives the reciprocal $\frac{1}{4ab^2}$, and multiplying the powers of $a$ instead of dividing them gives $4a^3b^2$. Adding the exponents of $b$ instead of subtracting gives $4ab^4$.`,
      },
    ],
  },
  [r`You are stuck on a rational question. The choices are either expressions in $x$ or plain numbers that might solve an equation. What is the fallback move for each?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Substituting $x = 2$ into $\frac{x^2 + x - 2}{x^2 - 1}$ gives $\frac{4}{3}$. Which answer choice also gives $\frac{4}{3}$ at $x = 2$ and so survives the check?`,
        options: [r`$\frac{x + 2}{x - 1}$`, r`$\frac{x - 2}{x + 1}$`, r`$\frac{x + 1}{x + 2}$`, r`$\frac{x + 2}{x + 1}$`],
        correctAnswer: 3,
        explanation: r`At $x = 2$, $\frac{x + 2}{x + 1} = \frac{4}{3}$, matching the original, and factoring confirms it: $\frac{(x + 2)(x - 1)}{(x - 1)(x + 1)}$. The other choices give $\frac{4}{1} = 4$, $\frac{0}{3} = 0$ and $\frac{3}{4}$ at $x = 2$, so the picked number rules each of them out.`,
      },
      {
        question: r`Backsolving, a student tests the choices $-2$, $2$, $3$ and $4$ in $\frac{6}{x} + \frac{x}{2} = 4$. Which choice makes both sides equal?`,
        options: [r`$-2$`, r`$3$`, r`$2$`, r`$4$`],
        correctAnswer: 2,
        explanation: r`At $x = 2$: $\frac{6}{2} + \frac{2}{2} = 3 + 1 = 4$, so it works. At $x = 3$ the left side is $2 + 1.5 = 3.5$, at $x = 4$ it is $1.5 + 2 = 3.5$, and at $x = -2$ it is $-3 - 1 = -4$, so none of those makes both sides equal.`,
      },
    ],
  },
  [r`How do you add $\frac{2}{x + 3} + \frac{5}{x}$, and what common denominator do you use for $\frac{3}{2x} + \frac{1}{6x}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Ana can paint a room in $x$ hours and Ben in $x + 1$ hours, so together they paint $\frac{1}{x} + \frac{1}{x + 1}$ of the room per hour. Which single fraction is this rate?`,
        options: [r`$\frac{2}{2x + 1}$`, r`$\frac{2}{x(x + 1)}$`, r`$\frac{2x + 1}{x(x + 1)}$`, r`$\frac{2x + 1}{x^2 + 1}$`],
        correctAnswer: 2,
        explanation: r`Over $x(x + 1)$: $\frac{x + 1}{x(x + 1)} + \frac{x}{x(x + 1)} = \frac{2x + 1}{x(x + 1)}$. Adding tops and bottoms gives $\frac{2}{2x + 1}$, and putting $1 + 1$ over the common denominator skips rewriting the tops. Expanding $x(x + 1)$ as $x^2 + 1$ forgets to multiply the 1 by $x$.`,
      },
      {
        question: r`For $x \neq 0$, the sum $\frac{3}{x^2} + \frac{2}{x}$ can use $x^2$ as its common denominator. Which single fraction is the sum?`,
        options: [r`$\frac{2x + 3}{x^2}$`, r`$\frac{5}{x^2}$`, r`$\frac{5}{x^2 + x}$`, r`$\frac{3x + 2}{x^2}$`],
        correctAnswer: 0,
        explanation: r`The common denominator is $x^2$, not $x^3$: $\frac{2}{x} = \frac{2x}{x^2}$, so the sum is $\frac{2x + 3}{x^2}$. Putting $3 + 2$ over $x^2$ gives $\frac{5}{x^2}$, and adding tops and bottoms gives $\frac{5}{x^2 + x}$. Multiplying the 3 by $x$ instead of the 2 gives $\frac{3x + 2}{x^2}$.`,
      },
      {
        question: r`For positive lengths $a$ and $b$, the ratio $\frac{a}{b}$ is added to its reciprocal $\frac{b}{a}$. Which single fraction is the sum?`,
        options: [r`$\frac{a + b}{ab}$`, r`$\frac{(a + b)^2}{ab}$`, r`$\frac{a + b}{b + a}$`, r`$\frac{a^2 + b^2}{ab}$`],
        correctAnswer: 3,
        explanation: r`Over $ab$: $\frac{a \cdot a}{ab} + \frac{b \cdot b}{ab} = \frac{a^2 + b^2}{ab}$. Putting $a + b$ over $ab$ skips multiplying each top, and adding tops and bottoms gives $\frac{a + b}{b + a}$, which is just 1. $(a + b)^2$ is $a^2 + 2ab + b^2$, so it adds an extra $2ab$.`,
      },
      {
        question: r`A whole number is added to a fraction. For $x \neq 1$, which single fraction equals $2 + \frac{3}{x - 1}$?`,
        options: [r`$\frac{5}{x - 1}$`, r`$\frac{2x + 1}{x - 1}$`, r`$\frac{2x + 3}{x - 1}$`, r`$\frac{2x + 5}{x - 1}$`],
        correctAnswer: 1,
        explanation: r`Write 2 over the same denominator: $\frac{2(x - 1)}{x - 1} = \frac{2x - 2}{x - 1}$. Adding gives $\frac{2x - 2 + 3}{x - 1} = \frac{2x + 1}{x - 1}$. Adding $2 + 3$ without rewriting gives $\frac{5}{x - 1}$, writing $2(x - 1)$ as $2x$ gives $\frac{2x + 3}{x - 1}$, and writing it as $2x + 2$ gives $\frac{2x + 5}{x - 1}$.`,
      },
      {
        question: r`Three pipes fill a tank alone in $2x$, $3x$ and $6x$ hours, so together they fill $\frac{1}{2x} + \frac{1}{3x} + \frac{1}{6x}$ of it per hour. What is this combined rate?`,
        options: [r`$\frac{3}{11x}$`, r`$\frac{1}{36x^3}$`, r`$\frac{1}{x}$`, r`$\frac{1}{2x}$`],
        correctAnswer: 2,
        explanation: r`The least common denominator is $6x$: $\frac{3}{6x} + \frac{2}{6x} + \frac{1}{6x} = \frac{6}{6x} = \frac{1}{x}$. Adding tops and bottoms gives $\frac{3}{11x}$, and putting $1 + 1 + 1$ over $6x$ without rewriting gives $\frac{3}{6x} = \frac{1}{2x}$. Multiplying the fractions instead of adding gives $\frac{1}{36x^3}$.`,
      },
      {
        question: r`A student adds $\frac{x}{x - 2} + \frac{2}{x + 2}$ using the common denominator $x^2 - 4$. Which result is correct?`,
        options: [r`$\frac{x + 2}{2x}$`, r`$\frac{x + 2}{x^2 - 4}$`, r`$\frac{x^2 + 4x + 4}{x^2 - 4}$`, r`$\frac{x^2 + 4x - 4}{x^2 - 4}$`],
        correctAnswer: 3,
        explanation: r`The numerator is $x(x + 2) + 2(x - 2) = x^2 + 2x + 2x - 4 = x^2 + 4x - 4$. Writing $2(x - 2)$ as $2x + 4$ gives $x^2 + 4x + 4$. Putting $x + 2$ over $x^2 - 4$ skips rewriting the tops, and adding tops and bottoms gives $\frac{x + 2}{2x}$.`,
      },
    ],
  },
  [r`Simplify $\frac{4}{x - 1} - \frac{3}{x + 2}$. Where does the most common sign error happen?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The fractions in $\frac{5}{x} - \frac{x - 3}{x}$ already share a denominator. For $x \neq 0$, what is the difference?`,
        options: [r`$\frac{2 - x}{x}$`, r`$\frac{8 - x}{x}$`, r`$\frac{x + 2}{x}$`, r`$\frac{x - 8}{x}$`],
        correctAnswer: 1,
        explanation: r`Put the second top in parentheses: $5 - (x - 3) = 5 - x + 3 = 8 - x$, so the difference is $\frac{8 - x}{x}$. Letting the minus reach only the $x$ gives $5 - x - 3 = 2 - x$. Adding the tops gives $x + 2$, and subtracting in the wrong order gives $x - 8$.`,
      },
      {
        question: r`Written over the denominator $x^2 - 4$, the difference $\frac{3}{x - 2} - \frac{x + 1}{x^2 - 4}$ has what numerator?`,
        options: [r`$2x + 7$`, r`$4x + 7$`, r`$2 - x$`, r`$2x + 5$`],
        correctAnswer: 3,
        explanation: r`Rewrite the first fraction: $\frac{3(x + 2)}{x^2 - 4}$. The numerator is $3(x + 2) - (x + 1) = 3x + 6 - x - 1 = 2x + 5$. Writing $-x + 1$ gives $2x + 7$, adding the fractions gives $4x + 7$, and using the 3 without rewriting it gives $3 - x - 1 = 2 - x$.`,
      },
      {
        question: r`Two runners finish a lap in $a$ and $b$ minutes, with $a < b$. The faster runner gains $\frac{1}{a} - \frac{1}{b}$ laps per minute on the slower one. Which single fraction is this?`,
        options: [r`$\frac{b - a}{ab}$`, r`$\frac{a - b}{ab}$`, r`$\frac{1}{a - b}$`, r`$\frac{a + b}{ab}$`],
        correctAnswer: 0,
        explanation: r`Over $ab$: $\frac{b}{ab} - \frac{a}{ab} = \frac{b - a}{ab}$, which is positive because $b > a$. Writing $a - b$ on top multiplies each 1 by the wrong letter, and $\frac{a + b}{ab}$ adds instead of subtracting. Subtracting the bottoms gives $\frac{1}{a - b}$, which is not how fractions combine.`,
      },
      {
        question: r`For all allowed $x$, $\frac{5}{x + 1} - \frac{2}{x - 1} = \frac{Ax + B}{x^2 - 1}$, where $A$ and $B$ are constants. What is the value of $B$?`,
        options: [r`$-3$`, r`$7$`, r`$-7$`, r`$3$`],
        correctAnswer: 2,
        explanation: r`The numerator is $5(x - 1) - 2(x + 1) = 5x - 5 - 2x - 2 = 3x - 7$, so $B = -7$. Letting the minus reach only the $2x$ gives $3x - 3$ and $B = -3$. Multiplying each top by its own denominator gives $3x + 7$ and $B = 7$, and 3 is the value of $A$.`,
      },
      {
        question: r`A student finds the difference $\frac{2x + 1}{x - 3} - \frac{x - 2}{x - 3}$ for $x \neq 3$. Which answer is correct?`,
        options: [r`$\frac{x + 3}{x - 3}$`, r`$\frac{x - 1}{x - 3}$`, r`$\frac{3x - 1}{x - 3}$`, r`$\frac{-x - 3}{x - 3}$`],
        correctAnswer: 0,
        explanation: r`The bottoms match, so subtract the tops with parentheses: $(2x + 1) - (x - 2) = 2x + 1 - x + 2 = x + 3$. Writing $-2$ instead of $+2$ gives $x - 1$, adding the tops gives $3x - 1$, and subtracting in the wrong order gives $-x - 3$.`,
      },
      {
        question: r`Over the common denominator $x(x - 2)$, which single fraction equals $\frac{x}{x - 2} - \frac{x + 2}{x}$?`,
        options: [r`$-\frac{4}{x(x - 2)}$`, r`$\frac{2x^2 - 4}{x(x - 2)}$`, r`$\frac{4}{x(x - 2)}$`, r`$\frac{4}{x^2 - 2}$`],
        correctAnswer: 2,
        explanation: r`The numerator is $x \cdot x - (x + 2)(x - 2) = x^2 - (x^2 - 4) = 4$, so the result is $\frac{4}{x(x - 2)}$. Dropping the parentheses gives $x^2 - x^2 - 4 = -4$. Adding instead gives $2x^2 - 4$, and expanding $x(x - 2)$ as $x^2 - 2$ gives $\frac{4}{x^2 - 2}$.`,
      },
    ],
  },
  [r`How do you simplify a big fraction with small fractions inside it, such as $\dfrac{1 + \frac{3}{x}}{1 - \frac{9}{x^2}}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Clear the small fractions in $\dfrac{\frac{1}{x} - \frac{1}{4}}{x - 4}$ by multiplying its top and bottom by $4x$. For $x \neq 0$ and $x \neq 4$, what does it reduce to?`,
        options: [r`$\frac{1}{4x}$`, r`$-\frac{1}{4x}$`, r`$-\frac{x}{4}$`, r`$\frac{4 - x}{4x}$`],
        correctAnswer: 1,
        explanation: r`Multiply top and bottom by $4x$: $\frac{4 - x}{4x(x - 4)}$. Since $4 - x = -(x - 4)$, this is $-\frac{1}{4x}$. Treating $4 - x$ as $x - 4$ gives $\frac{1}{4x}$, and simplifying only the top while dropping the bottom gives $\frac{4 - x}{4x}$. $-\frac{x}{4}$ is the answer turned upside down.`,
      },
      {
        question: r`For $x \neq 0$ and $x \neq -2$, a student simplifies $\dfrac{x - \frac{4}{x}}{1 + \frac{2}{x}}$. Which result is correct?`,
        options: [r`$x - 2$`, r`$x + 2$`, r`$\frac{x - 4}{3}$`, r`$\frac{1}{x - 2}$`],
        correctAnswer: 0,
        explanation: r`Multiply every term, top and bottom, by $x$: $\frac{x^2 - 4}{x + 2} = \frac{(x - 2)(x + 2)}{x + 2} = x - 2$. Multiplying only the small fractions leaves the plain $x$ and 1 alone and gives $\frac{x - 4}{3}$. Cancelling the wrong factor gives $x + 2$, and dividing the wrong way gives $\frac{1}{x - 2}$.`,
      },
      {
        question: r`For $x \neq 0$ and $x \neq 3$, a student clears the small fractions in $\dfrac{\frac{2}{3} + \frac{1}{x}}{\frac{1}{3} - \frac{1}{x}}$. Which result is correct?`,
        options: [r`$\frac{x - 3}{2x + 3}$`, r`$\frac{2x + 3}{x + 3}$`, r`$\frac{2x + 3}{x - 3}$`, r`$\frac{2x + 3}{3 - x}$`],
        correctAnswer: 2,
        explanation: r`The common denominator of all the small fractions is $3x$. Multiplying gives top $2x + 3$ and bottom $x - 3$, so the result is $\frac{2x + 3}{x - 3}$. A sign slip on the bottom gives $x + 3$, and subtracting in the wrong order gives $3 - x$. $\frac{x - 3}{2x + 3}$ is the answer turned upside down.`,
      },
      {
        question: r`A big fraction has small fractions in both its top and bottom: $\dfrac{1 - \frac{1}{x^2}}{1 - \frac{1}{x}}$. For $x \neq 0$ and $x \neq 1$, what single expression remains after clearing them?`,
        options: [r`$\frac{x - 1}{x}$`, r`$x + 1$`, r`$\frac{1}{x}$`, r`$\frac{x + 1}{x}$`],
        correctAnswer: 3,
        explanation: r`Multiply top and bottom by $x^2$: $\frac{x^2 - 1}{x^2 - x} = \frac{(x - 1)(x + 1)}{x(x - 1)} = \frac{x + 1}{x}$. Multiplying the bottom by only $x$ gives $\frac{x^2 - 1}{x - 1} = x + 1$. Crossing out the 1s gives $\frac{1}{x}$, but they are terms, and cancelling the wrong factor gives $\frac{x - 1}{x}$.`,
      },
      {
        question: r`For positive $a$ and $b$, multiply the top and bottom of $\dfrac{\frac{a}{b} - \frac{b}{a}}{\frac{1}{a} + \frac{1}{b}}$ by $ab$ and reduce. What is left?`,
        options: [r`$a + b$`, r`$a - b$`, r`$b - a$`, r`$\frac{1}{a - b}$`],
        correctAnswer: 1,
        explanation: r`Multiply top and bottom by $ab$: $\frac{a^2 - b^2}{b + a} = \frac{(a - b)(a + b)}{a + b} = a - b$. Cancelling $a - b$ instead leaves $a + b$, and subtracting in the wrong order gives $b - a$. $\frac{1}{a - b}$ is the answer turned upside down.`,
      },
      {
        question: r`For $x \neq 0$, $x \neq 3$ and $x \neq -3$, which expression equals $\dfrac{x + \frac{9}{x}}{x - \frac{9}{x}}$?`,
        options: [r`$\frac{x + 3}{x - 3}$`, r`$\frac{x^2 - 9}{x^2 + 9}$`, r`$\frac{x + 9}{x - 9}$`, r`$\frac{x^2 + 9}{x^2 - 9}$`],
        correctAnswer: 3,
        explanation: r`Multiply every term by $x$: the top becomes $x^2 + 9$ and the bottom $x^2 - 9$. Multiplying only the small fractions leaves the plain $x$ terms and gives $\frac{x + 9}{x - 9}$. $x^2 + 9$ is not $(x + 3)(x - 3)$, so cancelling to $\frac{x + 3}{x - 3}$ is wrong, and $\frac{x^2 - 9}{x^2 + 9}$ is upside down.`,
      },
    ],
  },
  [r`How do you solve an equation with $x$ in a denominator, such as $\frac{3}{x + 2} = \frac{5}{x + 6}$ or $\frac{1}{x} + \frac{1}{3} = \frac{5}{6}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Multiply every term by the common denominator to solve $\frac{6}{x} - \frac{1}{2} = \frac{1}{x}$. What is $x$?`,
        options: [r`$10$`, r`$11$`, r`$-10$`, r`$14$`],
        correctAnswer: 0,
        explanation: r`Multiply every term by $2x$: $12 - x = 2$, so $x = 10$. Check: $\frac{6}{10} - \frac{1}{2} = \frac{1}{10}$. Forgetting to multiply the right side gives $12 - x = 1$ and 11. A sign slip on the middle term gives $12 + x = 2$ and $-10$, and adding 2 to 12 instead of subtracting gives 14.`,
      },
      {
        question: r`A club has $b$ boys and $b + 12$ girls, and the ratio of boys to girls is $\frac{b}{b + 12} = \frac{3}{5}$. How many boys are in the club?`,
        options: [r`6`, r`18`, r`30`, r`36`],
        correctAnswer: 1,
        explanation: r`Cross-multiply: $5b = 3(b + 12) = 3b + 36$, so $2b = 36$ and $b = 18$. Check: $\frac{18}{30} = \frac{3}{5}$. Failing to distribute ($5b = 3b + 12$) gives 6, and 30 is the number of girls. Stopping at $2b = 36$ gives 36.`,
      },
      {
        question: r`Cross-multiplying $\frac{x}{2} = \frac{8}{x}$ leads to a quadratic. What are all real solutions of the original equation?`,
        options: [r`$4$ only`, r`$-16$ and $16$`, r`$-4$ and $4$`, r`$-2$ and $2$`],
        correctAnswer: 2,
        explanation: r`Cross-multiply: $x^2 = 16$, so $x = 4$ or $x = -4$, and neither makes a denominator 0. Check: $\frac{-4}{2} = -2 = \frac{8}{-4}$. Keeping only the positive root gives 4 only, and stopping at $x^2 = 16$ gives $\pm 16$. Dividing 8 by 2 instead of multiplying gives $x^2 = 4$ and $\pm 2$.`,
      },
      {
        question: r`To solve $\frac{1}{x - 2} + \frac{1}{2} = \frac{3}{x - 2}$, a student multiplies every term by $2(x - 2)$. What is the solution?`,
        options: [r`$3$`, r`$2$`, r`$4$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`Multiplying every term gives $2 + (x - 2) = 6$, so $x = 6$. Check: $\frac{1}{4} + \frac{1}{2} = \frac{3}{4}$. Forgetting to multiply the right side by 2 gives $x = 3$, and stopping at $x - 2 = 4$ gives 4. A sign slip, $2 + x + 2 = 6$, gives 2, which would make the denominators 0.`,
      },
      {
        question: r`A 10-liter solution contains 3 liters of acid. After $x$ liters of water are added, acid makes up $\frac{1}{5}$ of the mixture, so $\frac{3}{10 + x} = \frac{1}{5}$. How much water was added?`,
        options: [r`15 liters`, r`0.6 liters`, r`5 liters`, r`2 liters`],
        correctAnswer: 2,
        explanation: r`Cross-multiply: $3 \cdot 5 = 1 \cdot (10 + x)$, so $10 + x = 15$ and $x = 5$ liters. Stopping at $10 + x = 15$ gives 15 liters, which is the new total volume. Multiplying 3 by $\frac{1}{5}$ gives 0.6, and taking $\frac{1}{5}$ of the original 10 liters gives 2 liters.`,
      },
      {
        question: r`For constants $a$, $b$ and $c$ with $c \neq b$, solve $\frac{a}{x} + b = c$ for $x$.`,
        options: [r`$\frac{c - b}{a}$`, r`$\frac{a}{c - b}$`, r`$\frac{a}{c} - b$`, r`$\frac{a}{b - c}$`],
        correctAnswer: 1,
        explanation: r`Subtract $b$: $\frac{a}{x} = c - b$. Multiply both sides by $x$ and divide by $c - b$: $x = \frac{a}{c - b}$. $\frac{c - b}{a}$ is $\frac{1}{x}$, not $x$, and $\frac{a}{b - c}$ subtracts in the wrong order. $\frac{a}{c} - b$ divides by $c$ before moving $b$, which is not allowed.`,
      },
    ],
  },
  [r`If $\frac{1}{T} = \frac{1}{a} + \frac{1}{b}$, what is $T$ in terms of $a$ and $b$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two pipes together fill a tank in 4 hours, and pipe A alone takes 6 hours, so $\frac{1}{4} = \frac{1}{6} + \frac{1}{b}$, where $b$ is pipe B's time alone. What is $b$?`,
        options: [r`12 hours`, r`2 hours`, r`10 hours`, r`5 hours`],
        correctAnswer: 0,
        explanation: r`Isolate the reciprocal: $\frac{1}{b} = \frac{1}{4} - \frac{1}{6} = \frac{3}{12} - \frac{2}{12} = \frac{1}{12}$, then flip: $b = 12$ hours. Subtracting the times gives 2 hours and adding them gives 10 hours. Averaging 4 and 6 gives 5 hours.`,
      },
      {
        question: r`For a thin lens, $\frac{1}{f} = \frac{1}{p} + \frac{1}{q}$. An object 30 cm away forms an image 15 cm away. What is the focal length $f$?`,
        options: [r`45 cm`, r`0.1 cm`, r`10 cm`, r`22.5 cm`],
        correctAnswer: 2,
        explanation: r`Add first: $\frac{1}{f} = \frac{1}{30} + \frac{2}{30} = \frac{3}{30} = \frac{1}{10}$, then flip: $f = 10$ cm. Check with $\frac{pq}{p + q} = \frac{450}{45} = 10$. Flipping each piece gives $30 + 15 = 45$, stopping before the flip gives 0.1, and averaging gives 22.5.`,
      },
      {
        question: r`Resistors of 4, 6 and 12 ohms are connected in parallel, so $\frac{1}{R} = \frac{1}{4} + \frac{1}{6} + \frac{1}{12}$. What is the total resistance $R$?`,
        options: [r`22 ohms`, r`2 ohms`, r`0.5 ohms`, r`about 13 ohms`],
        correctAnswer: 1,
        explanation: r`Over 12: $\frac{1}{R} = \frac{3}{12} + \frac{2}{12} + \frac{1}{12} = \frac{6}{12} = \frac{1}{2}$, so $R = 2$ ohms. Adding the resistances gives 22, and stopping before the flip gives 0.5. Stretching the two-resistor shortcut to $\frac{4 \cdot 6 \cdot 12}{4 + 6 + 12} = \frac{288}{22}$ gives about 13, which is wrong for three resistors.`,
      },
      {
        question: r`One printer finishes a job in 20 minutes and another in 30 minutes. Working together, they take $T$ minutes, where $\frac{1}{T} = \frac{1}{20} + \frac{1}{30}$. What is $T$?`,
        options: [r`50 minutes`, r`25 minutes`, r`5 minutes`, r`12 minutes`],
        correctAnswer: 3,
        explanation: r`Over 60: $\frac{1}{T} = \frac{3}{60} + \frac{2}{60} = \frac{5}{60} = \frac{1}{12}$, so $T = 12$ minutes. Adding the times gives 50 and averaging gives 25, but working together must be faster than either printer alone. Reading the numerator of $\frac{5}{60}$ gives 5.`,
      },
      {
        question: r`If $\frac{1}{T} = \frac{1}{a} + \frac{1}{b}$ and both $a$ and $b$ are doubled, what happens to $T$?`,
        options: [r`It doubles.`, r`It is halved.`, r`It is multiplied by 4.`, r`It stays the same.`],
        correctAnswer: 0,
        explanation: r`$T = \frac{ab}{a + b}$. With $2a$ and $2b$: $\frac{4ab}{2a + 2b} = \frac{4ab}{2(a + b)} = 2 \cdot \frac{ab}{a + b}$, so $T$ doubles. Doubling only the product gives a factor of 4, and thinking the reciprocals cancel the change gives "stays the same". Halving comes from treating $T$ like $\frac{1}{a} + \frac{1}{b}$, which is $\frac{1}{T}$.`,
      },
      {
        question: r`Two resistors of $a$ ohms and $2a$ ohms are connected in parallel, so $\frac{1}{T} = \frac{1}{2a} + \frac{1}{a}$. Which expression gives $T$?`,
        options: [r`$3a$`, r`$\frac{2a}{3}$`, r`$\frac{3}{2a}$`, r`$\frac{3a}{2}$`],
        correctAnswer: 1,
        explanation: r`Add first: $\frac{1}{T} = \frac{1}{2a} + \frac{2}{2a} = \frac{3}{2a}$, then flip: $T = \frac{2a}{3}$. Stopping before the flip gives $\frac{3}{2a}$, and flipping each piece gives $2a + a = 3a$. Averaging the two resistances gives $\frac{3a}{2}$.`,
      },
    ],
  },
  [r`Solving $\frac{x^2}{x - 4} = \frac{16}{x - 4}$ gives $x = 4$ or $x = -4$. Which do you keep, and why?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student solves $\frac{3x}{x + 2} = 1 - \frac{6}{x + 2}$ by multiplying every term by $x + 2$. What is the solution set of the original equation?`,
        options: [r`$x = -2$`, r`$x = 2$`, r`No solution`, r`$x = -4$`],
        correctAnswer: 2,
        explanation: r`Multiplying gives $3x = (x + 2) - 6$, so $2x = -4$ and $x = -2$. But $x = -2$ makes $x + 2 = 0$, so it is extraneous and the equation has no solution. Reporting $-2$ skips the check, and $-4$ stops at $2x = -4$. Writing $x + 2$ as $x - 2$ leads to $x = -4$ or, with a final sign slip, 2.`,
      },
      {
        question: r`A rational equation has denominators $x - 1$ and $x + 4$. Clearing them gives $(x - 1)(x + 6) = 0$. Which statement about the original equation is true?`,
        options: [r`Only $x = 1$ is a solution`, r`Both values are solutions`, r`There is no solution`, r`Only $x = -6$ is a solution`],
        correctAnswer: 3,
        explanation: r`The cleared equation gives $x = 1$ or $x = -6$. The value 1 makes the denominator $x - 1$ equal 0, so it is extraneous, while $-6$ makes neither denominator 0 and stays. Keeping both skips the check, keeping only 1 throws out the wrong value, and "no solution" throws out a value that works.`,
      },
    ],
  },
  [r`What are the four steps for solving a radical equation such as $\sqrt{2x + 1} - 3 = 2$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Isolate the radical first, then square: if $2\sqrt{x + 3} + 1 = 9$, what is the value of $x$?`,
        options: [r`$1$`, r`$13$`, r`$61$`, r`$29$`],
        correctAnswer: 1,
        explanation: r`Subtract 1 and divide by 2: $\sqrt{x + 3} = 4$. Square: $x + 3 = 16$, so $x = 13$. Forgetting to square gives $x + 3 = 4$ and 1, and skipping the division by 2 gives $\sqrt{x + 3} = 8$ and 61. Squaring $2\sqrt{x + 3}$ as $2(x + 3)$ gives $2(x + 3) = 64$ and 29.`,
      },
      {
        question: r`Both sides of $\sqrt{3x - 4} = \sqrt{x + 6}$ are radicals. After squaring and solving, what value of $x$ checks?`,
        options: [r`$5$`, r`$10$`, r`$1$`, r`$-5$`],
        correctAnswer: 0,
        explanation: r`Square both sides: $3x - 4 = x + 6$, so $2x = 10$ and $x = 5$. Check: $\sqrt{11} = \sqrt{11}$. Stopping at $2x = 10$ gives 10. Moving the $-4$ the wrong way ($2x = 6 - 4$) gives 1, and $-5$ comes from sign slips on both constants.`,
      },
      {
        question: r`The speed $v$, in meters per second, of a wave in water $d$ meters deep is about $v = \sqrt{10d}$. At what depth is the speed 20 meters per second?`,
        options: [r`2 meters`, r`4 meters`, r`40 meters`, r`400 meters`],
        correctAnswer: 2,
        explanation: r`The radical is already alone, so square: $10d = 400$, and $d = 40$ meters. Check: $\sqrt{400} = 20$. Forgetting to square gives $10d = 20$ and 2, and squaring the 10 as well gives $100d = 400$ and 4. Stopping at $10d = 400$ without dividing gives 400.`,
      },
      {
        question: r`If $5 - \sqrt{x - 2} = 1$, what is the value of $x$?`,
        options: [r`$6$`, r`$26$`, r`$14$`, r`$18$`],
        correctAnswer: 3,
        explanation: r`Isolate the radical: $\sqrt{x - 2} = 4$. Square: $x - 2 = 16$, so $x = 18$. Check: $5 - 4 = 1$. Forgetting to square gives 6, and squaring each piece before isolating ($25 - (x - 2) = 1$) gives 26. Subtracting 2 instead of adding gives 14.`,
      },
      {
        question: r`A square patio has an area of $A$ square feet, so each side is $\sqrt{A}$ feet. Adding 3 feet to a side makes it 10 feet, so $\sqrt{A} + 3 = 10$. What is $A$?`,
        options: [r`49 square feet`, r`7 square feet`, r`91 square feet`, r`169 square feet`],
        correctAnswer: 0,
        explanation: r`Isolate the radical: $\sqrt{A} = 7$. Square: $A = 49$ square feet. Stopping at $\sqrt{A} = 7$ gives 7, and squaring each piece before isolating ($A + 9 = 100$) gives 91. Adding 3 instead of subtracting gives $\sqrt{A} = 13$ and 169.`,
      },
      {
        question: r`A radical holds a fraction: if $\sqrt{\frac{x}{3}} - 1 = 3$, what is the value of $x$?`,
        options: [r`$12$`, r`$30$`, r`$48$`, r`$16$`],
        correctAnswer: 2,
        explanation: r`Add 1: $\sqrt{\frac{x}{3}} = 4$. Square: $\frac{x}{3} = 16$, so $x = 48$. Forgetting to square gives $\frac{x}{3} = 4$ and 12, and squaring before isolating ($\frac{x}{3} - 1 = 9$) gives 30. Stopping at $\frac{x}{3} = 16$ without multiplying by 3 gives 16.`,
      },
    ],
  },
  [r`Squaring $\sqrt{x + 7} = x + 1$ gives $x = 2$ or $x = -3$. Why must you check, and does $\sqrt{x} = -4$ have a solution?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student squares both sides of $x - 2 = \sqrt{x}$ and gets $x = 1$ and $x = 4$. Which of these values solve the original equation?`,
        options: [r`$1$ only`, r`neither value`, r`$4$ only`, r`$1$ and $4$`],
        correctAnswer: 2,
        explanation: r`Check each in the original. At $x = 4$: $4 - 2 = 2$ and $\sqrt{4} = 2$, so it works. At $x = 1$: $1 - 2 = -1$ but $\sqrt{1} = 1$, so it is extraneous. Keeping both skips the check, and keeping only 1 throws out the wrong value.`,
      },
      {
        question: r`Squaring $\sqrt{x + 6} = x - 6$ gives $x = 3$ or $x = 10$. Which value is extraneous, and why?`,
        options: [r`$x = 3$, since it makes $x - 6$ negative`, r`$x = 10$, since it makes $x - 6$ positive`, r`$x = 3$, since it makes $x + 6$ negative`, r`Neither, since both solve the squared form`],
        correctAnswer: 0,
        explanation: r`A square root is never negative, so the right side $x - 6$ must be at least 0. At $x = 3$ it is $-3$, while $\sqrt{9} = 3$, so 3 is extraneous; at $x = 10$, $\sqrt{16} = 4 = 10 - 6$. At $x = 3$ the inside $x + 6$ is 9, not negative, and solving the squared form is not enough without the check.`,
      },
    ],
  },
  [r`How do you rationalize the denominators of $\frac{6}{\sqrt{3}}$ and $\frac{4}{3 - \sqrt{5}}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Which expression equals $\frac{5}{2\sqrt{5}}$ and has no root in its denominator?`,
        options: [r`$\frac{\sqrt{5}}{2}$`, r`$\frac{5\sqrt{5}}{2}$`, r`$\frac{\sqrt{5}}{10}$`, r`$\frac{2}{\sqrt{5}}$`],
        correctAnswer: 0,
        explanation: r`Multiply top and bottom by $\sqrt{5}$: $\frac{5\sqrt{5}}{2 \cdot 5} = \frac{5\sqrt{5}}{10} = \frac{\sqrt{5}}{2}$. Forgetting that $\sqrt{5} \cdot \sqrt{5} = 5$ in the bottom gives $\frac{5\sqrt{5}}{2}$, and dropping the 5 on top gives $\frac{\sqrt{5}}{10}$. $\frac{2}{\sqrt{5}}$ flips the fraction and still has a root in the bottom.`,
      },
      {
        question: r`A student multiplies the top and bottom of $\frac{\sqrt{2}}{\sqrt{2} - 1}$ by a conjugate. What is the simplified result?`,
        options: [r`$2 - \sqrt{2}$`, r`$\sqrt{2} + 1$`, r`$2 + \sqrt{2}$`, r`$\frac{2 + \sqrt{2}}{3}$`],
        correctAnswer: 2,
        explanation: r`Multiply by $\sqrt{2} + 1$: the bottom is $2 - 1 = 1$ and the top is $\sqrt{2}(\sqrt{2} + 1) = 2 + \sqrt{2}$. Forgetting to multiply the top's $\sqrt{2}$ gives $\sqrt{2} + 1$, and writing the bottom as $2 + 1 = 3$ gives $\frac{2 + \sqrt{2}}{3}$. Multiplying the top by $\sqrt{2} - 1$ instead of the conjugate gives $2 - \sqrt{2}$.`,
      },
      {
        question: r`For $x \geq 0$ and $x \neq 1$, which expression equals $\frac{1}{\sqrt{x} + 1}$ with no root in the denominator?`,
        options: [r`$\frac{\sqrt{x} + 1}{x - 1}$`, r`$\frac{\sqrt{x} - 1}{x - 1}$`, r`$\frac{\sqrt{x} - 1}{x + 1}$`, r`$\frac{\sqrt{x} - 1}{x^2 - 1}$`],
        correctAnswer: 1,
        explanation: r`Multiply top and bottom by the conjugate $\sqrt{x} - 1$: the bottom is $(\sqrt{x})^2 - 1 = x - 1$, so the result is $\frac{\sqrt{x} - 1}{x - 1}$. Keeping the original sign on top gives $\frac{\sqrt{x} + 1}{x - 1}$, and adding in the bottom gives $x + 1$. Squaring $\sqrt{x}$ as $x^2$ gives $x^2 - 1$.`,
      },
      {
        question: r`Rewrite $\frac{10}{\sqrt{7} + \sqrt{2}}$ so that no root remains in its denominator. Which expression results?`,
        options: [r`$2\sqrt{7} + 2\sqrt{2}$`, r`$\frac{10\sqrt{7} - 10\sqrt{2}}{9}$`, r`$10\sqrt{7} - 10\sqrt{2}$`, r`$2\sqrt{7} - 2\sqrt{2}$`],
        correctAnswer: 3,
        explanation: r`Multiply by the conjugate $\sqrt{7} - \sqrt{2}$: the bottom is $7 - 2 = 5$, so the result is $\frac{10(\sqrt{7} - \sqrt{2})}{5} = 2\sqrt{7} - 2\sqrt{2}$. Writing the bottom as $7 + 2 = 9$ gives the answer over 9, and forgetting to divide by 5 gives $10\sqrt{7} - 10\sqrt{2}$. Keeping the original sign gives $2\sqrt{7} + 2\sqrt{2}$.`,
      },
      {
        question: r`To rationalize $\frac{3}{2\sqrt{3} - 1}$, a student multiplies the top and bottom by the conjugate. What number does the denominator become?`,
        options: [r`$5$`, r`$11$`, r`$13$`, r`$7$`],
        correctAnswer: 1,
        explanation: r`The bottom becomes a difference of squares: $(2\sqrt{3})^2 - 1^2 = 4 \cdot 3 - 1 = 11$. Squaring $2\sqrt{3}$ as $2 \cdot 3 = 6$ gives $6 - 1 = 5$ or, adding, 7. Adding the squares instead of subtracting gives $12 + 1 = 13$.`,
      },
      {
        question: r`For $x > 0$, which expression equals $\frac{6x}{\sqrt{3x}}$ with no root in the denominator?`,
        options: [r`$2\sqrt{3x}$`, r`$6\sqrt{3x}$`, r`$2x\sqrt{3x}$`, r`$\frac{\sqrt{3x}}{2}$`],
        correctAnswer: 0,
        explanation: r`Multiply top and bottom by $\sqrt{3x}$: $\frac{6x\sqrt{3x}}{3x} = 2\sqrt{3x}$. Forgetting to divide by the new bottom gives $6\sqrt{3x}$, and dividing by 3 but not by $x$ gives $2x\sqrt{3x}$. $\frac{\sqrt{3x}}{2}$ divides the wrong way.`,
      },
    ],
  },
  [r`Where are the vertical asymptotes of $f(x) = \frac{3x^2 - 12}{x^2 - x - 6}$, and what happens at $x = -2$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A function arrives already factored: $f(x) = \frac{(x + 1)(x - 4)}{(x - 4)(x + 3)(x - 2)}$. Which values of $x$ give vertical asymptotes rather than holes?`,
        options: [r`$x = -3$, $x = 2$, and $x = 4$`, r`$x = -3$ and $x = 2$`, r`$x = 3$ and $x = -2$`, r`$x = -1$ and $x = 4$`],
        correctAnswer: 1,
        explanation: r`The factor $x - 4$ cancels, so $x = 4$ is a hole, not an asymptote. The factors left on the bottom, $x + 3$ and $x - 2$, give $x = -3$ and $x = 2$. Including 4 misses the cancellation, $x = 3$ and $x = -2$ have the signs wrong, and $-1$ and 4 are zeros of the top.`,
      },
      {
        question: r`For $g(x) = \frac{x^2 + x}{x^2 - 1}$, where are the graph's hole and its vertical asymptote?`,
        options: [r`hole at $x = -1$, asymptote $x = 1$`, r`hole at $x = 1$, asymptote $x = -1$`, r`hole at $x = 0$, asymptote $x = 1$`, r`no hole, asymptotes $x = \pm 1$`],
        correctAnswer: 0,
        explanation: r`Factor: $\frac{x(x + 1)}{(x - 1)(x + 1)}$. The factor $x + 1$ cancels, making a hole at $x = -1$, and the remaining $x - 1$ gives the asymptote $x = 1$. Swapping them reverses which factor cancels, $x = 0$ is the zero of the top (an $x$-intercept), and listing both zeros of the bottom misses the cancellation.`,
      },
      {
        question: r`Which vertical lines does the curve $f(x) = \frac{2x + 6}{x^2 + 3x}$ approach without ever reaching them?`,
        options: [r`$x = -3$ only`, r`$x = 0$ and $x = -3$`, r`$x = 3$ only`, r`$x = 0$ only`],
        correctAnswer: 3,
        explanation: r`Factor: $\frac{2(x + 3)}{x(x + 3)}$. The factor $x + 3$ cancels, so $x = -3$ is a hole, and the remaining factor $x$ gives the one vertical asymptote $x = 0$, the $y$-axis. Listing $-3$ misses the cancellation, and $x = 3$ has the sign wrong.`,
      },
      {
        question: r`The graph of $y = \frac{x^2 - 9}{x - 3}$ looks like a straight line with one point missing. What are the coordinates of that hole?`,
        options: [r`$(3, 0)$`, r`$(-3, 0)$`, r`$(3, 6)$`, r`$(6, 3)$`],
        correctAnswer: 2,
        explanation: r`Factor and cancel: $\frac{(x - 3)(x + 3)}{x - 3} = x + 3$ for $x \neq 3$. The hole is at $x = 3$, and its height is the simplified value $3 + 3 = 6$, so the point is $(3, 6)$. $(-3, 0)$ is the $x$-intercept, $(3, 0)$ guesses a height of 0, and $(6, 3)$ swaps the coordinates.`,
      },
      {
        question: r`A rational function has vertical asymptotes at $x = -1$ and $x = 4$ and no holes. Which equation could it be?`,
        options: [r`$y = \frac{x}{(x - 1)(x + 4)}$`, r`$y = \frac{x}{(x + 1)(x - 4)}$`, r`$y = \frac{(x + 1)(x - 4)}{x}$`, r`$y = \frac{x - 4}{(x + 1)(x - 4)}$`],
        correctAnswer: 1,
        explanation: r`The bottom $(x + 1)(x - 4)$ is 0 at $x = -1$ and $x = 4$, and neither factor cancels with the top $x$. Using $(x - 1)(x + 4)$ gives asymptotes at 1 and $-4$. With the factors on top, the only asymptote is $x = 0$, and a top of $x - 4$ cancels, leaving a hole at 4 instead of an asymptote.`,
      },
      {
        question: r`The denominator of $y = \frac{x + 2}{x^2 + 9}$ is set equal to 0 to look for vertical asymptotes. What does this find?`,
        options: [r`$x = -3$ and $x = 3$`, r`$x = -2$ only`, r`$x = -9$ only`, r`no vertical asymptote`],
        correctAnswer: 3,
        explanation: r`$x^2 + 9 = 0$ has no real solution, because $x^2 + 9$ is at least 9, so the graph has no vertical asymptote. $\pm 3$ treats $x^2 + 9$ like $x^2 - 9$, and $-2$ is the zero of the top, an $x$-intercept. $-9$ solves $x + 9 = 0$, dropping the square.`,
      },
    ],
  },
  [r`How do you find the horizontal asymptote of a rational function, and what are the asymptotes of $y = \frac{5}{x + 4} - 1$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The top and bottom of $f(x) = \frac{3x^2 - 2x}{6x^2 + 5}$ have the same highest power. Which line is the horizontal asymptote?`,
        options: [r`$y = \frac{1}{2}$`, r`$y = 2$`, r`$y = 0$`, r`$y = -\frac{2}{5}$`],
        correctAnswer: 0,
        explanation: r`With equal highest powers, the asymptote is the ratio of the leading coefficients: $y = \frac{3}{6} = \frac{1}{2}$. Dividing the wrong way gives $y = 2$, and $y = 0$ applies only when the bottom has the higher power. $-\frac{2}{5}$ divides the next coefficients instead of the leading ones.`,
      },
      {
        question: r`Shifting $y = \frac{3}{x}$ right 2 units and up 5 units gives $y = \frac{3}{x - 2} + 5$. Which pair of lines does the shifted graph approach?`,
        options: [r`$x = -2$ and $y = 5$`, r`$x = 5$ and $y = 2$`, r`$x = 2$ and $y = 5$`, r`$x = 2$ and $y = 3$`],
        correctAnswer: 2,
        explanation: r`In $y = \frac{a}{x - h} + k$, the asymptotes are $x = h$ and $y = k$, so here $x = 2$ and $y = 5$. Reading $h$ as $-2$ gets the sign wrong, and $x = 5$ and $y = 2$ swaps the two lines. Using the numerator 3 as the horizontal asymptote mixes up $a$ and $k$.`,
      },
      {
        question: r`The graph of $g(x) = \frac{x^2 + 1}{x - 3}$ is drawn far to the left and right. Which describes its horizontal asymptote?`,
        options: [r`the line $y = 0$`, r`no horizontal asymptote`, r`the line $y = 1$`, r`the line $y = -\frac{1}{3}$`],
        correctAnswer: 1,
        explanation: r`The top has the higher power ($x^2$ against $x$), so the graph keeps growing and has no horizontal asymptote. $y = 0$ is the rule for a higher power on the bottom, and $y = 1$ divides the leading coefficients as if the powers were equal. $-\frac{1}{3}$ is the ratio of the constants, which is only $g(0)$.`,
      },
      {
        question: r`For a constant $a$, the curve $y = \frac{ax - 3}{2x + 1}$ levels off at height 4 far to the left and right. Find $a$.`,
        options: [r`$2$`, r`$4$`, r`$6$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`The powers are equal, so the asymptote is $y = \frac{a}{2}$. Setting $\frac{a}{2} = 4$ gives $a = 8$. Dividing 4 by 2 instead of multiplying gives 2, ignoring the bottom's coefficient gives 4, and adding 2 to 4 gives 6.`,
      },
      {
        question: r`A sketch shows a curve that shoots up and down beside the line $x = -3$ and levels off at height 2. Which equation could produce this sketch?`,
        options: [r`$y = \frac{1}{x + 3} + 2$`, r`$y = \frac{1}{x - 3} + 2$`, r`$y = \frac{1}{x + 2} - 3$`, r`$y = \frac{1}{x - 2} + 3$`],
        correctAnswer: 0,
        explanation: r`In $y = \frac{a}{x - h} + k$, the vertical asymptote is $x = h$ and the horizontal one is $y = k$. Here $h = -3$, so the bottom is $x + 3$, and $k = 2$. $\frac{1}{x - 3} + 2$ has the vertical asymptote at 3, and the two equations with 2 in the bottom swap the roles of the numbers.`,
      },
      {
        question: r`On a calculator, $f(x) = \frac{8x + 3}{2x - 1}$ is evaluated at $x = 1{,}000$ and $x = 10{,}000$. The outputs get close to which number?`,
        options: [r`$8$`, r`$4$`, r`$-3$`, r`$2$`],
        correctAnswer: 1,
        explanation: r`The powers are equal, so the graph levels off at the ratio of the leading coefficients, $\frac{8}{2} = 4$. For example, $f(1{,}000) = \frac{8{,}003}{1{,}999} \approx 4.003$. Using only the top's coefficient gives 8, using only the bottom's gives 2, and $-3$ is $f(0)$.`,
      },
    ],
  },
}
