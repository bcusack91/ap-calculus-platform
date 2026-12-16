import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-linear-equations-solving`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`When does a one-variable equation like $3(x + 2) = 3x + k$ have no solution, and when does it have infinitely many?`]: {
    question: r`A teacher writes $7(x - 2) + 3 = 7x + k$ on the board, where $k$ is a fixed number she has not chosen yet. Which statement about her choice of $k$ is right?`,
    options: [
      r`No solution when $k = -11$; infinitely many otherwise`,
      r`Infinitely many when $k = -11$; no solution otherwise`,
      r`Infinitely many when $k = 1$; no solution otherwise`,
      r`Infinitely many when $k = 11$; no solution otherwise`,
    ],
    correctAnswer: 1,
    explanation: r`The left side is $7x - 14 + 3 = 7x - 11$, so the $x$-terms cancel and $-11 = k$ is left. That is true only when $k = -11$ (every $x$ works) and false for any other $k$ (no solution). "No solution when $k = -11$" swaps the two cases, $k = 1$ comes from not multiplying $7$ by $-2$, and $k = 11$ drops the negative sign.`,
  },
  [r`What is the order of steps for solving a linear equation such as $3(x + 5) + 4 = 31$?`]: {
    question: r`A student solves $2(x - 7) + 5 = 19$ in four steps. Step 1: $2x - 7 + 5 = 19$. Step 2: $2x - 2 = 19$. Step 3: $2x = 21$. Step 4: $x = 10.5$. Where is the first error?`,
    options: [
      r`Step 1: the $2$ was not multiplied by $-7$`,
      r`Step 2: $-7 + 5$ was combined incorrectly`,
      r`Step 3: the $2$ was moved with the wrong sign`,
      r`Step 4: $21$ should be multiplied by $2$`,
    ],
    correctAnswer: 0,
    explanation: r`Distributing gives $2x - 14 + 5 = 19$, so Step 1 is wrong because the $2$ never reached the $-7$. The later steps follow correctly from that wrong line: $-7 + 5$ is $-2$, adding $2$ to $19$ gives $21$, and dividing by $2$ gives $10.5$. The correct work is $2x - 9 = 19$, so $2x = 28$ and $x = 14$.`,
  },
  [r`How do you solve an equation with the variable on both sides, such as $5x - 9 = 2x + 12$?`]: {
    question: r`Which value of $x$ makes the equation $7 - 2x = 4x + 16$ a true statement?`,
    options: [r`$\frac{3}{2}$`, r`$-\frac{9}{2}$`, r`$-\frac{3}{2}$`, r`$\frac{23}{6}$`],
    correctAnswer: 2,
    explanation: r`Add $2x$ to both sides: $7 = 6x + 16$. Subtract $16$: $-9 = 6x$, so $x = -\frac{3}{2}$, and both sides equal $10$. The positive $\frac{3}{2}$ loses the sign of $-9$, $-\frac{9}{2}$ comes from combining the variable terms as $2x$ instead of $6x$, and $\frac{23}{6}$ adds $16$ to $7$ instead of subtracting it.`,
  },
  [r`What is the fastest way to solve an equation that contains fractions?`]: {
    question: r`To clear the fractions in $\frac{x}{3} + \frac{x + 1}{4} = 2$, both sides are multiplied by $12$. Which equation is the correct result?`,
    options: [
      r`$4x + 3(x + 1) = 2$`,
      r`$3x + 4(x + 1) = 24$`,
      r`$4x + 3x + 1 = 24$`,
      r`$4x + 3(x + 1) = 24$`,
    ],
    correctAnswer: 3,
    explanation: r`Every term is multiplied by $12$: $\frac{x}{3}$ becomes $4x$, $\frac{x + 1}{4}$ becomes $3(x + 1)$ and $2$ becomes $24$. Leaving the right side as $2$ forgets the term that has no fraction. Writing $3x + 4(x + 1)$ swaps the two multipliers, and $4x + 3x + 1$ multiplies only the $x$ in the numerator $x + 1$ by $3$.`,
  },
  [r`The question gives $6x + 5 = 29$ and asks for $6x$. What should you do?`]: {
    question: r`Given that $5x + 6 = 61$, what number does $5x - 20$ equal?`,
    options: [r`$35$`, r`$11$`, r`$55$`, r`$41$`],
    correctAnswer: 0,
    explanation: r`Subtract $6$ to get $5x = 55$, then subtract $20$: $5x - 20 = 35$. There is no need to find $x$ at all. The value $11$ is $x$ itself, $55$ is $5x$ before the $20$ is subtracted, and $41$ subtracts $20$ from $61$ without first removing the $6$.`,
  },
  [r`After simplifying a linear equation, how can you tell how many solutions it has?`]: {
    question: r`Which statement correctly describes the solutions of the equation $6x - 2(3x - 5) = 10$?`,
    options: [
      r`No solution, since $-10 = 10$ is false`,
      r`Every $x$ works, since $10 = 10$ is true`,
      r`Exactly one solution, which is $x = 0$`,
      r`Exactly one solution, which is $x = 10$`,
    ],
    correctAnswer: 1,
    explanation: r`Distributing $-2$ gives $6x - 6x + 10 = 10$, so the $x$-terms cancel and the true statement $10 = 10$ is left: every value of $x$ is a solution. Getting $-10 = 10$ comes from multiplying $-2$ by $-5$ and writing $-10$. The single answers $x = 0$ and $x = 10$ treat a cancelled variable as if it still had one value.`,
  },
  [r`An equation with an unknown constant, such as $4x + 9 = a(2x - 3) + 1$, has NO solution. How do you find the constant?`]: {
    question: r`A puzzle card shows $kx + 12 = 2(3x - 5) + x$ and says that no number $x$ makes it a true statement. What must the fixed number $k$ be?`,
    options: [r`$6$`, r`$3$`, r`$7$`, r`$5$`],
    correctAnswer: 2,
    explanation: r`The right side is $6x - 10 + x = 7x - 10$. No solution needs equal $x$-coefficients, so $k = 7$, and the constants $12$ and $-10$ are different, which leaves a false statement. The value $6$ ignores the extra $x$, $3$ adds $2$ and $1$ without distributing, and $5$ subtracts the extra $x$ instead of adding it.`,
  },
  [r`An equation such as $a(3x + 2) = 15x + b$ is true for ALL values of $x$. How do you find $a$ and $b$?`]: {
    question: r`For every number $x$, the two sides of $3(ax + 4) - 2x = 10x + b$ are equal. What must the fixed numbers $a$ and $b$ be?`,
    options: [
      r`$a = 4$ and $b = 4$`,
      r`$a = 12$ and $b = 12$`,
      r`$a = 8$ and $b = 12$`,
      r`$a = 4$ and $b = 12$`,
    ],
    correctAnswer: 3,
    explanation: r`The left side is $(3a - 2)x + 12$. Matching $x$-coefficients gives $3a - 2 = 10$, so $a = 4$, and matching constants gives $b = 12$. Taking $b = 4$ forgets to multiply the $4$ by $3$. Taking $a = 12$ adds $2$ to $10$ but never divides by $3$, and $a = 8$ subtracts $2$ from $10$ and never divides by $3$.`,
  },
  [r`How do you check whether two linear expressions are equivalent?`]: {
    question: r`A student simplifies $3(2x - 5) - 4(x - 2)$ by distributing and then combining like terms. Which result is right?`,
    options: [r`$2x - 23$`, r`$2x - 7$`, r`$2x - 3$`, r`$10x - 7$`],
    correctAnswer: 1,
    explanation: r`Distribute both: $6x - 15 - 4x + 8$, which combines to $2x - 7$. The expression $2x - 23$ multiplies $-4$ by $-2$ and writes $-8$. The expression $2x - 3$ never multiplies the $-5$ and $-2$ by the numbers outside, and $10x - 7$ adds $4x$ when it should be subtracted.`,
  },
  [r`How do you solve a formula for one of its variables, such as $A = \frac{1}{2}bh$ for $h$?`]: {
    question: r`The sum $S$ of a list of $n$ evenly spaced numbers with first number $a$ and last number $l$ is $S = \frac{n(a + l)}{2}$. Which equation gives $l$ in terms of the other letters?`,
    options: [
      r`$l = \frac{2S}{n} - a$`,
      r`$l = \frac{2S - a}{n}$`,
      r`$l = \frac{S}{2n} - a$`,
      r`$l = 2Sn - a$`,
    ],
    correctAnswer: 0,
    explanation: r`Undo the operations in reverse order: multiply by $2$ to get $2S = n(a + l)$, divide by $n$ to get $\frac{2S}{n} = a + l$, then subtract $a$. Subtracting $a$ before dividing by $n$ gives $\frac{2S - a}{n}$, which is wrong because $a$ is inside the parentheses. Using $\frac{S}{2n}$ divides by $2$ instead of multiplying, and $2Sn$ multiplies by $n$ instead of dividing.`,
  },
  [r`How do you solve $F = \frac{9}{5}C + 32$ for $C$?`]: {
    question: r`The total cost $T$, in dollars, of a repair that takes $h$ hours is $T = \frac{7}{2}h + 40$. Which equation gives $h$ in terms of $T$?`,
    options: [
      r`$h = \frac{2}{7}T - 40$`,
      r`$h = \frac{7}{2}(T - 40)$`,
      r`$h = \frac{2}{7}(T + 40)$`,
      r`$h = \frac{2}{7}(T - 40)$`,
    ],
    correctAnswer: 3,
    explanation: r`Subtract $40$ first: $T - 40 = \frac{7}{2}h$. Then multiply by the reciprocal $\frac{2}{7}$, which gives $h = \frac{2}{7}(T - 40)$. Without the parentheses the $40$ is never multiplied by $\frac{2}{7}$. Keeping $\frac{7}{2}$ multiplies when the step should undo the multiplication, and $T + 40$ adds the $40$ when it should be subtracted.`,
  },
  [r`A question asks you to solve an equation and then evaluate an expression such as $x^2 - x$. What is the trap?`]: {
    question: r`A number $x$ satisfies $5x - 8 = 2x + 10$. What does $x^2 + x$ work out to?`,
    options: [r`$6$`, r`$18$`, r`$42$`, r`$36$`],
    correctAnswer: 2,
    explanation: r`Solve first: $3x = 18$, so $x = 6$. Then substitute into the expression asked for: $6^2 + 6 = 42$. The value $6$ stops at $x$, $36$ squares $x$ but forgets to add $x$, and $18$ doubles $6$ instead of squaring it before adding $6$.`,
  },
}
