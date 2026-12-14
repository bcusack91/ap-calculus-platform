import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-rational-radical-expressions-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`How do you simplify $\frac{x^2 + 2x - 8}{x^2 - 16}$, and why is $\frac{x + 6}{x + 2}$ not equal to 3?`]: {
    question: r`A student rewrites $\frac{x^2 - x - 6}{x^2 + 5x + 6}$ in lowest terms. Wherever the original is defined, which result is correct?`,
    options: [r`$\frac{x - 1}{x + 5}$`, r`$\frac{x - 2}{x + 2}$`, r`$\frac{x - 3}{x + 3}$`, r`$\frac{-x - 6}{5x + 6}$`],
    correctAnswer: 2,
    explanation: r`Factor: $x^2 - x - 6 = (x - 3)(x + 2)$ and $x^2 + 5x + 6 = (x + 2)(x + 3)$. Cancel the shared factor $x + 2$ to get $\frac{x - 3}{x + 3}$. Factoring the top as $(x + 3)(x - 2)$ gives $\frac{x - 2}{x + 2}$. Crossing out the $x^2$ terms gives $\frac{-x - 6}{5x + 6}$, and crossing out the 6s gives $\frac{x - 1}{x + 5}$, but terms never cancel.`,
  },
  [r`What do opposite factors such as $5 - x$ and $x - 5$ cancel to? Simplify $\frac{9 - x^2}{x - 3}$.`]: {
    question: r`For $x \neq 4$ and $x \neq -4$, the expression $\frac{12 - 3x}{x^2 - 16}$ can be written in a simpler form. Which form is it?`,
    options: [r`$-\frac{3}{x + 4}$`, r`$\frac{3}{x + 4}$`, r`$-\frac{3}{x - 4}$`, r`$\frac{3}{x - 4}$`],
    correctAnswer: 0,
    explanation: r`Factor: $12 - 3x = -3(x - 4)$ and $x^2 - 16 = (x - 4)(x + 4)$. The $x - 4$ cancels, leaving $-\frac{3}{x + 4}$. Treating $4 - x$ as if it were $x - 4$ drops the negative sign and gives $\frac{3}{x + 4}$. Keeping $x - 4$ in the bottom instead of $x + 4$ gives the two answers with $x - 4$.`,
  },
  [r`For what values of $x$ is $\frac{x + 1}{x^2 - 3x - 10}$ undefined, and which two traps should you avoid?`]: {
    question: r`A graphing calculator is given $g(x) = \frac{x^2 - 3x - 18}{x^2 - 36}$. At which inputs does $g$ have no value?`,
    options: [r`$-6$ only`, r`$-6$ and $6$`, r`$-3$ and $6$`, r`$-6$, $-3$, and $6$`],
    correctAnswer: 1,
    explanation: r`Use the original denominator: $x^2 - 36 = (x - 6)(x + 6) = 0$ at $x = 6$ and $x = -6$. Simplifying first to $\frac{x + 3}{x + 6}$ hides the 6 and leaves $-6$ only. The top, $(x - 6)(x + 3)$, is 0 at $x = -3$, where $g$ simply equals 0, so any list that includes $-3$ is wrong.`,
  },
  [r`How do you multiply or divide rational expressions? Simplify $\frac{x^2 - 1}{x + 5} \div \frac{x - 1}{2x + 10}$.`]: {
    question: r`A student divides $\frac{2x - 8}{x + 1}$ by $\frac{x^2 - 16}{3x + 3}$. Wherever the quotient is defined, what is the simplified result?`,
    options: [r`$\frac{x + 4}{6}$`, r`$\frac{6}{x - 4}$`, r`$\frac{2}{x + 4}$`, r`$\frac{6}{x + 4}$`],
    correctAnswer: 3,
    explanation: r`Keep, flip, multiply, then factor: $\frac{2(x - 4)}{x + 1} \cdot \frac{3(x + 1)}{(x - 4)(x + 4)}$. Cancel $x - 4$ and $x + 1$ to get $\frac{6}{x + 4}$. Flipping the first fraction instead gives the reciprocal $\frac{x + 4}{6}$, and cancelling $x + 4$ instead of $x - 4$ gives $\frac{6}{x - 4}$. Dropping the 3 from $3x + 3$ gives $\frac{2}{x + 4}$.`,
  },
  [r`You are stuck on a rational question. The choices are either expressions in $x$ or plain numbers that might solve an equation. What is the fallback move for each?`]: {
    question: r`To test the answer choices for an expression equivalent to $\frac{x^2 - 9}{x^2 - 3x}$, a student will substitute one value of $x$. Which value is a poor choice for this check?`,
    options: [r`$x = 2$`, r`$x = 3$`, r`$x = 4$`, r`$x = 5$`],
    correctAnswer: 1,
    explanation: r`The test value must not make a denominator 0, and $x^2 - 3x = x(x - 3)$ is 0 at $x = 3$, so the original has no value there to compare. The values 2, 4 and 5 all give the original a value, for example $\frac{-5}{-2} = \frac{5}{2}$ at $x = 2$, so each of them works as a test.`,
  },
  [r`How do you add $\frac{2}{x + 3} + \frac{5}{x}$, and what common denominator do you use for $\frac{3}{2x} + \frac{1}{6x}$?`]: {
    question: r`For $x \neq 0$, which single fraction equals the sum $\frac{5}{4x} + \frac{1}{6x}$, written over the least common denominator?`,
    options: [r`$\frac{17}{12x}$`, r`$\frac{3}{5x}$`, r`$\frac{1}{2x}$`, r`$\frac{13}{12x}$`],
    correctAnswer: 0,
    explanation: r`The least common denominator is $12x$: $\frac{15}{12x} + \frac{2}{12x} = \frac{17}{12x}$. Adding tops and bottoms gives $\frac{6}{10x} = \frac{3}{5x}$, and putting $5 + 1$ over $12x$ without rewriting the tops gives $\frac{6}{12x} = \frac{1}{2x}$. Multiplying 5 by 2 and 1 by 3, the wrong multipliers, gives $\frac{13}{12x}$.`,
  },
  [r`Simplify $\frac{4}{x - 1} - \frac{3}{x + 2}$. Where does the most common sign error happen?`]: {
    question: r`When $\frac{6}{x + 3} - \frac{2}{x - 1}$ is written as one fraction with denominator $(x + 3)(x - 1)$, what is the numerator?`,
    options: [r`$4x$`, r`$4x + 20$`, r`$4x - 12$`, r`$8x$`],
    correctAnswer: 2,
    explanation: r`The numerator is $6(x - 1) - 2(x + 3) = 6x - 6 - 2x - 6 = 4x - 12$. Letting the minus sign reach only the $2x$ gives $6x - 6 - 2x + 6 = 4x$. Adding the second fraction gives $8x$, and multiplying each top by its own denominator gives $6(x + 3) - 2(x - 1) = 4x + 20$.`,
  },
  [r`How do you simplify a big fraction with small fractions inside it, such as $\dfrac{1 + \frac{3}{x}}{1 - \frac{9}{x^2}}$?`]: {
    question: r`A cyclist rides equal distances at speeds $a$ and $b$, and the average speed for the whole trip is $\dfrac{2}{\frac{1}{a} + \frac{1}{b}}$. Which expression is equivalent to this average speed?`,
    options: [r`$\frac{a + b}{2ab}$`, r`$\frac{2}{a + b}$`, r`$\frac{a + b}{2}$`, r`$\frac{2ab}{a + b}$`],
    correctAnswer: 3,
    explanation: r`Multiply the top and bottom of the big fraction by $ab$, the common denominator of the small fractions: $\frac{2ab}{b + a} = \frac{2ab}{a + b}$. Multiplying only the bottom by $ab$ gives $\frac{2}{a + b}$, and flipping the whole fraction gives $\frac{a + b}{2ab}$. Flipping each small fraction separately gives $\frac{a + b}{2}$, the ordinary average, which is a different value.`,
  },
  [r`How do you solve an equation with $x$ in a denominator, such as $\frac{3}{x + 2} = \frac{5}{x + 6}$ or $\frac{1}{x} + \frac{1}{3} = \frac{5}{6}$?`]: {
    question: r`A student clears the fractions in $\frac{x + 4}{x - 1} = \frac{7}{2}$ by cross-multiplying. What solution should the student get?`,
    options: [r`$-3$`, r`$3$`, r`$15$`, r`$1$`],
    correctAnswer: 1,
    explanation: r`Cross-multiply: $2(x + 4) = 7(x - 1)$, so $2x + 8 = 7x - 7$, $15 = 5x$ and $x = 3$. Stopping at $5x = 15$ gives 15, and moving the terms the wrong way ($-15 = 5x$) gives $-3$. Failing to distribute, $2x + 4 = 7x - 1$, gives 1, which would also make the denominator 0.`,
  },
  [r`If $\frac{1}{T} = \frac{1}{a} + \frac{1}{b}$, what is $T$ in terms of $a$ and $b$?`]: {
    question: r`Two resistors of 6 ohms and 12 ohms are connected in parallel, so their total resistance $R$ satisfies $\frac{1}{R} = \frac{1}{6} + \frac{1}{12}$. What is $R$?`,
    options: [r`4 ohms`, r`18 ohms`, r`9 ohms`, r`0.25 ohms`],
    correctAnswer: 0,
    explanation: r`Add first: $\frac{1}{R} = \frac{2}{12} + \frac{1}{12} = \frac{3}{12} = \frac{1}{4}$, then flip: $R = 4$ ohms. Equivalently $R = \frac{6 \cdot 12}{6 + 12} = \frac{72}{18} = 4$. Flipping each piece separately gives $6 + 12 = 18$, averaging gives 9, and stopping before the flip gives 0.25, which is $\frac{1}{R}$.`,
  },
  [r`Solving $\frac{x^2}{x - 4} = \frac{16}{x - 4}$ gives $x = 4$ or $x = -4$. Which do you keep, and why?`]: {
    question: r`A student multiplies both sides of a rational equation by $(x + 5)(x - 1)$, the product of its denominators, and finds $x = -5$ and $x = 2$. What should the student report?`,
    options: [r`$x = -5$ only`, r`both $-5$ and $2$`, r`$x = 2$ only`, r`No solution`],
    correctAnswer: 2,
    explanation: r`A solution can never make an original denominator 0. $x = -5$ makes $x + 5 = 0$, so it is extraneous, while $x = 2$ makes neither denominator 0, so it stays. Keeping both skips the check, keeping only $-5$ throws out the wrong value, and "No solution" throws out a value that works.`,
  },
  [r`What are the four steps for solving a radical equation such as $\sqrt{2x + 1} - 3 = 2$?`]: {
    question: r`An object dropped from a height of $h$ feet lands after $t = \frac{\sqrt{h}}{4}$ seconds. From what height does a dropped object take 3 seconds to land?`,
    options: [r`12 feet`, r`36 feet`, r`9 feet`, r`144 feet`],
    correctAnswer: 3,
    explanation: r`Isolate the radical first: $\frac{\sqrt{h}}{4} = 3$ gives $\sqrt{h} = 12$. Square: $h = 144$ feet. Stopping at $\sqrt{h} = 12$ gives 12 feet, and squaring the 3 but not the 4, $\frac{h}{4} = 9$, gives 36 feet. Squaring 3 and ignoring the 4 entirely gives 9 feet.`,
  },
  [r`Squaring $\sqrt{x + 7} = x + 1$ gives $x = 2$ or $x = -3$. Why must you check, and does $\sqrt{x} = -4$ have a solution?`]: {
    question: r`Isolating the root and squaring is the usual method for each of these four radical equations. For which one does the method produce a value that fails the check, leaving no solution at all?`,
    options: [r`$\sqrt{x + 2} = -3$`, r`$\sqrt{x - 2} = 3$`, r`$\sqrt{x} - 5 = -3$`, r`$\sqrt{x + 9} = 0$`],
    correctAnswer: 0,
    explanation: r`A square root is never negative, so $\sqrt{x + 2} = -3$ has no solution, even though squaring would give $x = 7$, which fails the check. $\sqrt{x - 2} = 3$ gives $x = 11$, $\sqrt{x} - 5 = -3$ gives $\sqrt{x} = 2$ and $x = 4$, and $\sqrt{x + 9} = 0$ gives $x = -9$. The minus signs in those equations do not make the root itself negative.`,
  },
  [r`How do you rationalize the denominators of $\frac{6}{\sqrt{3}}$ and $\frac{4}{3 - \sqrt{5}}$?`]: {
    question: r`Which expression equals $\frac{3}{\sqrt{6} + \sqrt{3}}$ and has no root in its denominator?`,
    options: [r`$\sqrt{6} + \sqrt{3}$`, r`$\sqrt{6} - \sqrt{3}$`, r`$\frac{\sqrt{6} - \sqrt{3}}{3}$`, r`$3\sqrt{6} - 3\sqrt{3}$`],
    correctAnswer: 1,
    explanation: r`Multiply top and bottom by the conjugate $\sqrt{6} - \sqrt{3}$: the bottom becomes $6 - 3 = 3$, so the result is $\frac{3(\sqrt{6} - \sqrt{3})}{3} = \sqrt{6} - \sqrt{3}$. Writing the bottom as $6 + 3 = 9$ gives $\frac{\sqrt{6} - \sqrt{3}}{3}$, and forgetting to divide by 3 gives $3\sqrt{6} - 3\sqrt{3}$. Keeping the original sign gives $\sqrt{6} + \sqrt{3}$.`,
  },
  [r`Where are the vertical asymptotes of $f(x) = \frac{3x^2 - 12}{x^2 - x - 6}$, and what happens at $x = -2$?`]: {
    question: r`The graph of $f(x) = \frac{x^2 - x - 2}{x^2 - 4}$ has one vertical asymptote and one hole. At what value of $x$ is the hole?`,
    options: [r`$x = -2$`, r`$x = -1$`, r`$x = 2$`, r`$x = 1$`],
    correctAnswer: 2,
    explanation: r`Factor: $\frac{(x - 2)(x + 1)}{(x - 2)(x + 2)}$. The factor $x - 2$ cancels, so $x = 2$ is a hole, and the factor $x + 2$ that remains gives the vertical asymptote $x = -2$. The value $-1$ is the $x$-intercept, a zero of the top, and 1 has the sign of that zero wrong.`,
  },
  [r`How do you find the horizontal asymptote of a rational function, and what are the asymptotes of $y = \frac{5}{x + 4} - 1$?`]: {
    question: r`As $x$ grows very large, the graph of $f(x) = \frac{4x + 1}{x^2 + 3}$ levels off. Which line is its horizontal asymptote?`,
    options: [r`$y = 4$`, r`$y = \frac{1}{3}$`, r`$y = \frac{4}{3}$`, r`$y = 0$`],
    correctAnswer: 3,
    explanation: r`The bottom has the higher power ($x^2$ against $x$), so the graph levels off at $y = 0$. Dividing the leading coefficients as if the powers were equal gives $y = 4$. The ratio of the constants, $\frac{1}{3}$, is only $f(0)$, and $\frac{4}{3}$ mixes the top's leading coefficient with the bottom's constant.`,
  },
}
