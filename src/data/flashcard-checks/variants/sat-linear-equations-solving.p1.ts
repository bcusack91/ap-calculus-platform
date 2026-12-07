import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-linear-equations-solving`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`When does a one-variable equation like $3(x + 2) = 3x + k$ have no solution, and when does it have infinitely many?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The equation $5(x + 4) - 8 = 5x + k$ is satisfied by every number $x$. What must the fixed number $k$ be?`,
        options: [r`$k = 20$`, r`$k = 28$`, r`$k = 12$`, r`$k = -12$`],
        correctAnswer: 2,
        explanation: r`The left side is $5x + 20 - 8 = 5x + 12$, so the $x$-terms cancel and $12 = k$ is left. That is true only when $k = 12$. $20$ leaves out the $-8$, $28$ adds the $8$ instead of subtracting it, and $-12$ has the wrong sign.`,
      },
      {
        question: r`In $4(x - 3) + 2x = 6x + k$, the letter $k$ stands for a fixed number. For which values of $k$ does the equation have no solution?`,
        options: [r`Every value except $k = -12$`, r`Only the value $k = -12$`, r`Every value except $k = 12$`, r`Only the value $k = 12$`],
        correctAnswer: 0,
        explanation: r`The left side is $6x - 12$, so the $x$-terms cancel and $-12 = k$ remains. That statement is false, giving no solution, for every $k$ other than $-12$. At $k = -12$ itself the statement is true and every $x$ works, and the choices with $12$ drop the negative sign.`,
      },
      {
        question: r`A worksheet shows $8x - 2(4x - 7) = k$, where $k$ is a fixed number. Which value of $k$ gives the equation infinitely many solutions?`,
        options: [r`$-14$`, r`$7$`, r`$0$`, r`$14$`],
        correctAnswer: 3,
        explanation: r`Distribute the $-2$: $8x - 8x + 14 = k$, so $14 = k$ remains once the $x$-terms cancel. Only $k = 14$ makes that true for every $x$. $-14$ comes from not changing the sign of $-2 \times -7$, $7$ from not multiplying the $7$ at all, and $0$ would leave the false statement $14 = 0$.`,
      },
      {
        question: r`In the equation $3(2x - 1) + 4 = 6x + k$, the constant $k$ equals $1$. What is left after simplifying, and what does it mean?`,
        options: [r`$-3 = 1$ is left, so no $x$ works`, r`$1 = 1$ is left, so every $x$ works`, r`$3 = 1$ is left, so no $x$ works`, r`$6x = 0$ is left, so only $x = 0$ works`],
        correctAnswer: 1,
        explanation: r`The left side is $6x - 3 + 4 = 6x + 1$, and the right side is $6x + 1$. The $x$-terms cancel and the true statement $1 = 1$ remains, so there are infinitely many solutions. $-3 = 1$ forgets the $+4$, $3 = 1$ fails to multiply the $-1$ by $3$, and the $x$-terms do not survive to give $6x = 0$.`,
      },
      {
        question: r`A student correctly states that $10x + k = 5(2x + 3)$ has no solution. Which number can the constant $k$ NOT be?`,
        options: [r`$15$`, r`$3$`, r`$5$`, r`$-15$`],
        correctAnswer: 0,
        explanation: r`The right side is $10x + 15$, so after the $x$-terms cancel the statement $k = 15$ is left. No solution needs that statement to be false, so $k$ cannot be $15$ (that value gives infinitely many solutions). $3$, $5$ and $-15$ all leave a false statement, so each of them is possible.`,
      },
      {
        question: r`With $k = 13$, the equation $4x + k = 2(2x + 9) - 5$ is true for every $x$. What happens if $k$ is changed to $14$?`,
        options: [r`Every value of $x$ satisfies it`, r`Only $x = 1$ satisfies it`, r`No value of $x$ satisfies it`, r`Only $x = 0$ satisfies it`],
        correctAnswer: 2,
        explanation: r`The right side is $4x + 18 - 5 = 4x + 13$. With $k = 14$ the $x$-terms still cancel, leaving $14 = 13$, which is false, so there is no solution. A single solution such as $x = 1$ or $x = 0$ is impossible once the $x$-terms cancel, and every $x$ works only for $k = 13$.`,
      },
    ],
  },
  [r`What is the order of steps for solving a linear equation such as $3(x + 5) + 4 = 31$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A number $x$ satisfies $4(x - 3) + 7 = 35$. Distributing first and then combining like terms, what is $x$?`,
        options: [r`$7.5$`, r`$10$`, r`$7.75$`, r`$13.5$`],
        correctAnswer: 1,
        explanation: r`Distribute: $4x - 12 + 7 = 35$, so $4x - 5 = 35$, $4x = 40$ and $x = 10$. Check: $4(7) + 7 = 35$. $7.5$ combines $-12 + 7$ as $+5$, $7.75$ does not multiply the $-3$ by $4$, and $13.5$ combines $-12 + 7$ as $-19$.`,
      },
      {
        question: r`The first two steps in solving $5(x + 2) - 3 = 42$ are to distribute and to combine like terms. Which equation is the result?`,
        options: [r`$5x - 1 = 42$`, r`$5x + 13 = 42$`, r`$5x + 7 = 42$`, r`$5x - 5 = 42$`],
        correctAnswer: 2,
        explanation: r`Distributing gives $5x + 10 - 3 = 42$, and $10 - 3 = 7$, so $5x + 7 = 42$. $5x - 1$ does not multiply the $2$ by $5$, $5x + 13$ adds the $3$ instead of subtracting it, and $5x - 5$ wrongly multiplies the $-3$ by $5$ as well.`,
      },
      {
        question: r`A student solves $6(x + 2) - 4 = 38$. Step 1: $6x + 12 - 4 = 38$. Step 2: $6x + 8 = 38$. Step 3: $6x = 46$. Step 4: $x = \frac{46}{6}$. Where is the first error?`,
        options: [r`Step 1: the $6$ was distributed incorrectly`, r`Step 3: the $8$ was added, not subtracted`, r`Step 2: $12 - 4$ was combined incorrectly`, r`Step 4: $46$ was divided by the wrong number`],
        correctAnswer: 1,
        explanation: r`Steps 1 and 2 are right: $6(x + 2) = 6x + 12$ and $12 - 4 = 8$. To move the $8$ it must be subtracted from both sides, giving $6x = 30$ and $x = 5$, but the student added it to get $46$. Step 4 divides by the right number; it only inherits the earlier mistake.`,
      },
      {
        question: r`What value of $x$ makes $2(3x - 4) + 5 = -15$ true?`,
        options: [r`$-3$`, r`$-\frac{8}{3}$`, r`$2$`, r`$-2$`],
        correctAnswer: 3,
        explanation: r`Distribute: $6x - 8 + 5 = -15$, so $6x - 3 = -15$, $6x = -12$ and $x = -2$. Check: $2(-10) + 5 = -15$. $-3$ subtracts $3$ from $-15$ instead of adding it, $-\frac{8}{3}$ does not multiply the $-4$ by $2$, and $2$ loses the negative sign.`,
      },
      {
        question: r`Three friends each pay $x$ dollars for a ticket plus a 2 dollar fee, and the group pays 6 dollars to park, so $3(x + 2) + 6 = 48$. What is $x$?`,
        options: [r`$12$`, r`$14$`, r`$\frac{40}{3}$`, r`$16$`],
        correctAnswer: 0,
        explanation: r`Distribute: $3x + 6 + 6 = 48$, so $3x + 12 = 48$, $3x = 36$ and $x = 12$. Check: $3(14) + 6 = 48$. $14$ ignores the $+6$ for parking, $\frac{40}{3}$ does not multiply the $2$ by $3$, and $16$ just divides $48$ by $3$.`,
      },
      {
        question: r`A student solves $7(x - 1) + 3 = 24$ and gets $x = 5$. Substituting $x = 5$ into the left side gives what value, and what does that show?`,
        options: [r`$24$, so $x = 5$ is the solution`, r`$37$, so $x = 5$ is not the solution`, r`$31$, so $x = 5$ is not the solution`, r`$28$, so $x = 5$ is not the solution`],
        correctAnswer: 2,
        explanation: r`Substituting gives $7(5 - 1) + 3 = 28 + 3 = 31$, which is not $24$, so $x = 5$ fails the check (the solution is $x = 4$, from $7x - 4 = 24$). $37$ comes from $7(5) - 1 + 3$ without distributing, and $28$ leaves off the $+3$.`,
      },
    ],
  },
  [r`How do you solve an equation with the variable on both sides, such as $5x - 9 = 2x + 12$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What value of $x$ satisfies $9x - 4 = 5x + 20$?`,
        options: [r`$6$`, r`$4$`, r`$\frac{12}{7}$`, r`$-6$`],
        correctAnswer: 0,
        explanation: r`Subtract $5x$ from both sides: $4x - 4 = 20$. Add $4$: $4x = 24$, so $x = 6$. Check: $50 = 50$. $4$ subtracts the $4$ from $20$ instead of adding it, $\frac{12}{7}$ adds the variable terms to get $14x$, and $-6$ has the wrong sign.`,
      },
      {
        question: r`Collecting the variable terms on one side, what number $x$ makes $3x + 8 = 7x + 3$ a true statement?`,
        options: [r`$-\frac{5}{4}$`, r`$\frac{5}{4}$`, r`$\frac{4}{5}$`, r`$\frac{11}{4}$`],
        correctAnswer: 1,
        explanation: r`Subtract the smaller variable term, $3x$, from both sides: $8 = 4x + 3$. Subtract $3$: $5 = 4x$, so $x = \frac{5}{4}$. $-\frac{5}{4}$ is a sign slip, $\frac{4}{5}$ divides the wrong way round, and $\frac{11}{4}$ adds $3$ to $8$ instead of subtracting it.`,
      },
      {
        question: r`Find the value of $x$ for which $2x - 15 = 6x + 9$.`,
        options: [r`$6$`, r`$-3$`, r`$-\frac{3}{2}$`, r`$-6$`],
        correctAnswer: 3,
        explanation: r`Subtract $2x$ from both sides: $-15 = 4x + 9$. Subtract $9$: $-24 = 4x$, so $x = -6$. Check: $-27 = -27$. $6$ drops the negative sign, $-3$ divides $-24$ by $8$ after adding the variable terms, and $-\frac{3}{2}$ uses $9 - 15 = -6$ in place of $-15 - 9$.`,
      },
      {
        question: r`One gym plan costs 12 dollars plus 3 dollars per visit. Another costs 4 dollars plus 5 dollars per visit. For $v$ visits the costs are equal when $12 + 3v = 4 + 5v$. What is $v$?`,
        options: [r`$4$ visits`, r`$2$ visits`, r`$8$ visits`, r`$1$ visit`],
        correctAnswer: 0,
        explanation: r`Subtract $3v$ from both sides: $12 = 4 + 2v$. Subtract $4$: $8 = 2v$, so $v = 4$. Check: both plans cost 24 dollars. $2$ visits adds $12 + 4$ and divides by $3 + 5$, $8$ visits forgets to divide by $2$, and $1$ visit divides $8$ by $3 + 5$.`,
      },
      {
        question: r`To solve $11x - 6 = 4x + 29$, a student first subtracts $4x$ from both sides. Which equation should the student have next?`,
        options: [r`$15x - 6 = 29$`, r`$7x - 6 = -29$`, r`$7x + 6 = 29$`, r`$7x - 6 = 29$`],
        correctAnswer: 3,
        explanation: r`Subtracting $4x$ from each side gives $11x - 4x - 6 = 29$, which is $7x - 6 = 29$ (then $7x = 35$ and $x = 5$). $15x$ adds the variable terms, and the other two change the sign of a number that was not touched in this step.`,
      },
      {
        question: r`A number $x$ satisfies $0.5x + 10 = 2x - 2$. What is the value of $x$?`,
        options: [r`$4.8$`, r`$8$`, r`$18$`, r`$\frac{16}{3}$`],
        correctAnswer: 1,
        explanation: r`Subtract $0.5x$ from both sides: $10 = 1.5x - 2$. Add $2$: $12 = 1.5x$, so $x = 8$. Check: $14 = 14$. $4.8$ divides $12$ by $2.5$ after adding the variable terms, $18$ multiplies $12$ by $1.5$, and $\frac{16}{3}$ subtracts the $2$ to get $8 = 1.5x$.`,
      },
    ],
  },
  [r`What is the fastest way to solve an equation that contains fractions?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What value of $x$ satisfies $\frac{x}{2} + \frac{x}{5} = 14$?`,
        options: [r`$20$`, r`$2$`, r`$98$`, r`$49$`],
        correctAnswer: 0,
        explanation: r`Multiply every term by $10$: $5x + 2x = 140$, so $7x = 140$ and $x = 20$. Check: $10 + 4 = 14$. $2$ comes from not multiplying the $14$ by $10$, $98$ multiplies $14$ by $7$, and $49$ adds the fractions as $\frac{2x}{7}$.`,
      },
      {
        question: r`A number $x$ satisfies $\frac{x}{3} + 2 = \frac{x}{4} + 5$. What is $x$?`,
        options: [r`$3$`, r`$36$`, r`$84$`, r`$\frac{36}{7}$`],
        correctAnswer: 1,
        explanation: r`Multiply every term by $12$: $4x + 24 = 3x + 60$, so $x = 36$. Check: $12 + 2 = 9 + 5$. $3$ comes from leaving the $2$ and the $5$ unmultiplied, $84$ adds $24$ to $60$ instead of subtracting it, and $\frac{36}{7}$ adds the variable terms.`,
      },
      {
        question: r`Clearing the fractions first, which number $x$ satisfies $\frac{x + 2}{4} - \frac{x}{6} = 1$?`,
        options: [r`$6$`, r`$-5$`, r`$10$`, r`$18$`],
        correctAnswer: 0,
        explanation: r`Multiply every term by $12$: $3(x + 2) - 2x = 12$, so $x + 6 = 12$ and $x = 6$. Check: $2 - 1 = 1$. $-5$ leaves the $1$ unmultiplied, $10$ fails to multiply the $2$ by $3$, and $18$ adds the $6$ instead of subtracting it.`,
      },
      {
        question: r`For what value of $x$ is $\frac{2x - 1}{3} = \frac{x + 4}{2}$?`,
        options: [r`$5$`, r`$13$`, r`$\frac{11}{4}$`, r`$14$`],
        correctAnswer: 3,
        explanation: r`Multiply both sides by $6$: $2(2x - 1) = 3(x + 4)$, so $4x - 2 = 3x + 12$ and $x = 14$. Check: $\frac{27}{3} = \frac{18}{2} = 9$. $5$ does not distribute on either side, $13$ distributes only on the right, and $\frac{11}{4}$ multiplies each numerator by its own denominator.`,
      },
      {
        question: r`To solve $\frac{x}{5} + 3 = \frac{x}{2}$, a student multiplies by $10$, writes $2x + 3 = 5x$ and gets $x = 1$, which fails the check. What is the correct solution?`,
        options: [r`$30$`, r`$-10$`, r`$10$`, r`$\frac{30}{7}$`],
        correctAnswer: 2,
        explanation: r`Every term must be multiplied by $10$, including the $3$: $2x + 30 = 5x$, so $30 = 3x$ and $x = 10$. Check: $2 + 3 = 5$. $30$ forgets to divide by $3$, $-10$ is a sign slip, and $\frac{30}{7}$ adds the variable terms.`,
      },
      {
        question: r`One third of a number plus one sixth of the same number equals $9$, so $\frac{x}{3} + \frac{x}{6} = 9$. What is the number?`,
        options: [r`$3$`, r`$54$`, r`$27$`, r`$18$`],
        correctAnswer: 3,
        explanation: r`Multiply every term by $6$: $2x + x = 54$, so $3x = 54$ and $x = 18$. Check: $6 + 3 = 9$. $3$ comes from not multiplying the $9$ by $6$, $54$ stops before dividing by $3$, and $27$ uses only the $\frac{x}{3}$ term.`,
      },
    ],
  },
  [r`The question gives $6x + 5 = 29$ and asks for $6x$. What should you do?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A number $x$ satisfies $4x + 9 = 37$. What does $4x$ equal?`,
        options: [r`$28$`, r`$7$`, r`$46$`, r`$112$`],
        correctAnswer: 0,
        explanation: r`Subtract $9$ from both sides and stop: $4x = 28$. $7$ is the value of $x$, which was not asked for, $46$ adds the $9$ instead of subtracting it, and $112$ multiplies $28$ by $4$ again.`,
      },
      {
        question: r`Given that $3x - 7 = 20$, what number does $6x$ equal?`,
        options: [r`$9$`, r`$54$`, r`$27$`, r`$26$`],
        correctAnswer: 1,
        explanation: r`Add $7$: $3x = 27$. Then $6x$ is twice that, $54$. $9$ is $x$ itself, $27$ is $3x$ rather than $6x$, and $26$ comes from subtracting the $7$ to get $3x = 13$.`,
      },
      {
        question: r`The equation $2x + 6 = 30$ is true for a certain number $x$. What does $x + 3$ work out to?`,
        options: [r`$12$`, r`$24$`, r`$15$`, r`$18$`],
        correctAnswer: 2,
        explanation: r`The left side is $2(x + 3)$, so dividing both sides by $2$ gives $x + 3 = 15$ at once. $12$ is $x$ itself, $24$ is $2x$, and $18$ adds $3$ to $15$ a second time.`,
      },
      {
        question: r`For a certain number $x$, $8x - 12 = 44$. What number does $2x - 3$ equal?`,
        options: [r`$7$`, r`$14$`, r`$11$`, r`$56$`],
        correctAnswer: 2,
        explanation: r`The left side is $4(2x - 3)$, so dividing both sides by $4$ gives $2x - 3 = 11$. (Or $x = 7$, and $14 - 3 = 11$.) $7$ is $x$ itself, $14$ is $2x$ without the $-3$, and $56$ is $8x$.`,
      },
      {
        question: r`A number $x$ makes $9x + 4 = 31$ true. What is the value of $9x + 10$?`,
        options: [r`$3$`, r`$27$`, r`$13$`, r`$37$`],
        correctAnswer: 3,
        explanation: r`$9x + 10$ is $6$ more than $9x + 4$, so it equals $31 + 6 = 37$. (Or $9x = 27$, and $27 + 10 = 37$.) $3$ is $x$ itself, $27$ is $9x$ without the $10$, and $13$ is $x + 10$.`,
      },
      {
        question: r`A number $x$ satisfies $5(x + 3) = 85$. What does $x + 3$ equal?`,
        options: [r`$14$`, r`$80$`, r`$70$`, r`$17$`],
        correctAnswer: 3,
        explanation: r`Divide both sides by $5$ and stop: $x + 3 = 17$. There is no need to distribute. $14$ is $x$ itself, $80$ subtracts $5$ instead of dividing by it, and $70$ is $5x$.`,
      },
    ],
  },
  [r`After simplifying a linear equation, how can you tell how many solutions it has?`]: {
    kind: 'calc',
    more: [
      {
        question: r`After distributing on the left, what does $2(4x + 1) = 8x + 5$ turn out to show about the numbers $x$ that satisfy it?`,
        options: [r`Every $x$ works, since $8x = 8x$ is true`, r`Exactly one solution, which is $x = 3$`, r`No solution, since $2 = 5$ is false`, r`Exactly one solution, which is $x = 0$`],
        correctAnswer: 2,
        explanation: r`The left side is $8x + 2$. Subtracting $8x$ from both sides leaves $2 = 5$, a false statement, so no value of $x$ works. Matching $x$-terms alone do not make every $x$ work, because the constants differ, and with the $x$-terms gone there is no single value such as $3$ or $0$.`,
      },
      {
        question: r`Simplify $3(x + 4) = 5x + 12$. Which statement about its solutions is right?`,
        options: [r`Every $x$ works, since $12 = 12$ is true`, r`No solution, since $3 = 5$ is false`, r`No solution, since $x = 0$ is not a number`, r`Exactly one solution, which is $x = 0$`],
        correctAnswer: 3,
        explanation: r`The left side is $3x + 12$. Subtracting $3x$ and $12$ from both sides gives $0 = 2x$, so $x = 0$, a single solution. The $x$-terms do not cancel here ($3x$ against $5x$), so neither the no-solution case nor the every-$x$ case applies, and $0$ is a perfectly good solution.`,
      },
      {
        question: r`What does simplifying the equation $4(x - 2) + 1 = 4x - 7$ reveal?`,
        options: [r`Every $x$ works, since $-7 = -7$ is true`, r`No solution, since $-8 = -7$ is false`, r`Exactly one solution, which is $x = -7$`, r`Exactly one solution, which is $x = 0$`],
        correctAnswer: 0,
        explanation: r`The left side is $4x - 8 + 1 = 4x - 7$, identical to the right side. The $x$-terms cancel and the true statement $-7 = -7$ is left, so there are infinitely many solutions. $-8 = -7$ leaves out the $+1$, and a single value cannot come out once the $x$-terms cancel.`,
      },
      {
        question: r`A teacher writes three statements on the board. I: $2x + 5 = 2x - 5$. II: $3x + 1 = 3x + 1$. III: $x + 4 = 2x + 4$. For how many of the three is there no number $x$ that works?`,
        options: [r`Exactly $2$ of them`, r`Exactly $1$ of them`, r`All $3$ of them`, r`None of the three`],
        correctAnswer: 1,
        explanation: r`Only equation I has no solution: its $x$-terms cancel and $5 = -5$ is false. In II a true statement $1 = 1$ is left, so every $x$ works. In III the $x$-terms do not cancel, and $x = 0$ is its one solution.`,
      },
      {
        question: r`Only one of the four choices below is satisfied by a single number $x$ and by no other number. Which is it?`,
        options: [r`$6x + 2 = 6x + 2$`, r`$6x + 2 = 2x + 6$`, r`$6x + 2 = 6x - 2$`, r`$6x + 2 = 6x + 6$`],
        correctAnswer: 1,
        explanation: r`In $6x + 2 = 2x + 6$ the $x$-terms do not cancel: $4x = 4$, so $x = 1$ is the only solution. In the other three the $x$-terms cancel, leaving $2 = 2$ (every $x$ works), $2 = -2$ (no solution) or $2 = 6$ (no solution).`,
      },
      {
        question: r`Which of these is satisfied by every number $x$ on the number line?`,
        options: [r`$4(x + 3) = 4x + 3$`, r`$4(x + 3) = 3x + 12$`, r`$4(x + 3) = 4x + 7$`, r`$4(x + 3) = 4x + 12$`],
        correctAnswer: 3,
        explanation: r`The left side is $4x + 12$ in every case. Only $4x + 12 = 4x + 12$ leaves a true statement, $12 = 12$, after the $x$-terms cancel. Against $4x + 3$ or $4x + 7$ a false statement is left (no solution), and against $3x + 12$ the $x$-terms do not cancel, giving just $x = 0$.`,
      },
    ],
  },
  [r`An equation with an unknown constant, such as $4x + 9 = a(2x - 3) + 1$, has NO solution. How do you find the constant?`]: {
    kind: 'calc',
    more: [
      {
        question: r`For what value of the constant $a$ is there no number $x$ that satisfies $10x - 3 = a(2x + 1) + 4$?`,
        options: [r`$20$`, r`$5$`, r`$8$`, r`$-7$`],
        correctAnswer: 1,
        explanation: r`The right side is $2ax + a + 4$. No solution needs equal $x$-coefficients: $10 = 2a$, so $a = 5$. Then the constants are $-3$ and $9$, which differ, so a false statement is left. $20$ multiplies instead of dividing, $8$ subtracts $2$ from $10$, and $-7$ matches the constants instead of the $x$-coefficients.`,
      },
      {
        question: r`A quiz item states that nothing satisfies $3(kx - 2) = 12x + 5$. Which fixed number $k$ makes that happen?`,
        options: [r`$12$`, r`$36$`, r`$4$`, r`$9$`],
        correctAnswer: 2,
        explanation: r`The left side is $3kx - 6$. Setting the $x$-coefficients equal gives $3k = 12$, so $k = 4$, and the constants $-6$ and $5$ differ, leaving a false statement. $12$ forgets the $3$ outside the parentheses, $36$ multiplies by $3$ instead of dividing, and $9$ subtracts $3$ from $12$.`,
      },
      {
        question: r`A teacher picks a number $c$ so that no $x$ at all satisfies $9x - 5 = cx + 3x + 1$. Which number did she pick?`,
        options: [r`$9$`, r`$12$`, r`$3$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`Combine the right side: $(c + 3)x + 1$. The $x$-coefficients must match, so $c + 3 = 9$ and $c = 6$; the constants $-5$ and $1$ differ, so nothing satisfies the equation. $9$ ignores the $3x$ already on the right, $12$ adds the $3$ instead of subtracting it, and $3$ is the coefficient of the other term.`,
      },
      {
        question: r`No value of $x$ satisfies $\frac{1}{2}(6x + 4) = px - 7$, where $p$ is a constant. What is the value of $p$?`,
        options: [r`$6$`, r`$3$`, r`$12$`, r`$-9$`],
        correctAnswer: 1,
        explanation: r`The left side is $3x + 2$. Equal $x$-coefficients give $p = 3$, and the constants $2$ and $-7$ differ, so a false statement is left. $6$ forgets to take half of $6x$, $12$ doubles instead of halving, and $-9$ comes from working with the constants.`,
      },
      {
        question: r`For $ax + 6 = 2(4x + 3)$, a student sets $a = 8$ to match the $x$-coefficients and claims the equation then has no solution. Is the claim right?`,
        options: [r`Yes: with $a = 8$ no $x$ works`, r`No: with $a = 8$ only $x = 0$ works`, r`No: with $a = 8$ only $x = 6$ works`, r`No: with $a = 8$ every $x$ works`],
        correctAnswer: 3,
        explanation: r`The right side is $8x + 6$. With $a = 8$ both sides are $8x + 6$, so the true statement $6 = 6$ is left and every $x$ works. Matching the $x$-coefficients is only half the job: the constants must be different for there to be no solution, and here they are equal. A single solution cannot appear once the $x$-terms cancel.`,
      },
      {
        question: r`On a review sheet, $5 - 4x = k(2x + 1)$ is labelled as impossible to satisfy for any number $x$. What fixed number is $k$?`,
        options: [r`$-2$`, r`$2$`, r`$-8$`, r`$5$`],
        correctAnswer: 0,
        explanation: r`The right side is $2kx + k$. Matching $x$-coefficients gives $-4 = 2k$, so $k = -2$; the constants are then $5$ and $-2$, which differ. $2$ drops the negative sign, $-8$ multiplies instead of dividing, and $5$ matches the constants, which would not make the $x$-terms cancel.`,
      },
    ],
  },
  [r`An equation such as $a(3x + 2) = 15x + b$ is true for ALL values of $x$. How do you find $a$ and $b$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The equation $a(2x + 5) = 8x + b$ holds for every number $x$. What are the constants $a$ and $b$?`,
        options: [r`$a = 4$ and $b = 5$`, r`$a = 4$ and $b = 20$`, r`$a = 6$ and $b = 30$`, r`$a = 16$ and $b = 80$`],
        correctAnswer: 1,
        explanation: r`The left side is $2ax + 5a$. Matching $x$-coefficients gives $2a = 8$, so $a = 4$, and matching constants gives $b = 5a = 20$. $b = 5$ forgets to multiply the $5$ by $a$, $a = 6$ subtracts $2$ from $8$, and $a = 16$ multiplies instead of dividing.`,
      },
      {
        question: r`For all values of $x$, $4(x + a) = bx + 28$. Which values must the constants $a$ and $b$ have?`,
        options: [r`$a = 28$ and $b = 4$`, r`$a = 7$ and $b = 4$`, r`$a = 7$ and $b = 1$`, r`$a = 24$ and $b = 4$`],
        correctAnswer: 1,
        explanation: r`The left side is $4x + 4a$. Matching $x$-coefficients gives $b = 4$, and matching constants gives $4a = 28$, so $a = 7$. $a = 28$ forgets that $a$ is multiplied by $4$, $b = 1$ forgets that $x$ is multiplied by $4$, and $a = 24$ subtracts $4$ from $28$.`,
      },
      {
        question: r`The two sides of $a(5x - 3) = 20x + b$ are equal for every $x$, where $a$ and $b$ are constants. What is $b$?`,
        options: [r`$-12$`, r`$-3$`, r`$12$`, r`$-60$`],
        correctAnswer: 0,
        explanation: r`The left side is $5ax - 3a$. Matching $x$-coefficients gives $5a = 20$, so $a = 4$, and then $b = -3a = -12$. $-3$ forgets to multiply by $a$, $12$ loses the negative sign, and $-60$ uses $a = 20$.`,
      },
      {
        question: r`If $2(3x + a) + x = bx + 10$ for every value of $x$, what are the constants $a$ and $b$?`,
        options: [r`$a = 5$ and $b = 6$`, r`$a = 10$ and $b = 7$`, r`$a = 5$ and $b = 7$`, r`$a = 10$ and $b = 6$`],
        correctAnswer: 2,
        explanation: r`The left side is $6x + 2a + x = 7x + 2a$. Matching $x$-coefficients gives $b = 7$, and matching constants gives $2a = 10$, so $a = 5$. $b = 6$ leaves out the extra $x$, and $a = 10$ forgets that $a$ is multiplied by $2$.`,
      },
      {
        question: r`The equation $\frac{1}{3}(9x + a) = bx + 4$ is an identity: it is true whatever $x$ is. What must the constants $a$ and $b$ be?`,
        options: [r`$a = 4$ and $b = 3$`, r`$a = 12$ and $b = 9$`, r`$a = 4$ and $b = 9$`, r`$a = 12$ and $b = 3$`],
        correctAnswer: 3,
        explanation: r`The left side is $3x + \frac{a}{3}$. Matching $x$-coefficients gives $b = 3$, and matching constants gives $\frac{a}{3} = 4$, so $a = 12$. $a = 4$ forgets that $a$ is multiplied by $\frac{1}{3}$, and $b = 9$ forgets that $9x$ is.`,
      },
      {
        question: r`For every number $x$, $ax + b = 6(x - 2) + 2x$, where $a$ and $b$ are constants. What does $a - b$ equal?`,
        options: [r`$-4$`, r`$-20$`, r`$20$`, r`$18$`],
        correctAnswer: 2,
        explanation: r`The right side is $6x - 12 + 2x = 8x - 12$, so $a = 8$ and $b = -12$, and $a - b = 8 + 12 = 20$. $-4$ is $a + b$, $-20$ is $b - a$, and $18$ leaves out the $2x$ and uses $a = 6$.`,
      },
    ],
  },
  [r`How do you check whether two linear expressions are equivalent?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A rectangle has length $2x + 3$ and width $x - 1$, so its perimeter is $2(2x + 3) + 2(x - 1)$. Which expression equals the perimeter?`,
        options: [r`$6x + 4$`, r`$6x + 2$`, r`$6x + 8$`, r`$3x + 2$`],
        correctAnswer: 0,
        explanation: r`Distribute: $4x + 6 + 2x - 2$, then combine like terms: $6x + 4$. $6x + 2$ does not multiply the $3$ and the $-1$ by $2$, $6x + 8$ adds the $2$ instead of subtracting it, and $3x + 2$ adds length and width without doubling.`,
      },
      {
        question: r`Distribute and combine like terms in $4(2x - 3) - (x - 5)$. What is the result?`,
        options: [r`$7x - 17$`, r`$7x + 2$`, r`$7x - 7$`, r`$9x - 17$`],
        correctAnswer: 2,
        explanation: r`Distribute, including the $-1$: $8x - 12 - x + 5 = 7x - 7$. $7x - 17$ does not change the sign of the $-5$, $7x + 2$ does not multiply the $-3$ by $4$, and $9x - 17$ does not change the sign of either term in the second parentheses.`,
      },
      {
        question: r`Three of these expressions simplify to $6x + 12$. Which one does NOT?`,
        options: [r`$2(3x + 6)$`, r`$3(2x + 4)$`, r`$6(x + 12)$`, r`$4(x + 3) + 2x$`],
        correctAnswer: 2,
        explanation: r`$6(x + 12) = 6x + 72$, because the $6$ multiplies the $12$ as well. The others all give $6x + 12$: $2(3x + 6)$ and $3(2x + 4)$ directly, and $4(x + 3) + 2x = 4x + 12 + 2x$. Writing $6(x + 12)$ as $6x + 12$ is the forgot-the-second-term slip.`,
      },
      {
        question: r`A student claims that $2(x + 6) - 3$ is equivalent to $2x + 3$. Is the claim right?`,
        options: [r`Yes: it simplifies to $2x + 3$`, r`No: it simplifies to $2x + 9$`, r`No: it simplifies to $2x + 15$`, r`No: it simplifies to $2x - 6$`],
        correctAnswer: 1,
        explanation: r`Distribute: $2x + 12 - 3 = 2x + 9$, which is not $2x + 3$. The student did not multiply the $6$ by $2$ ($6 - 3 = 3$). $2x + 15$ adds the $3$ instead of subtracting it, and $2x - 6$ multiplies the $-3$ by $2$ and drops the $12$.`,
      },
      {
        question: r`Which expression is the simplified form of $-2(3x - 4) + 5x$?`,
        options: [r`$-x + 8$`, r`$-x - 8$`, r`$-x - 4$`, r`$-11x + 8$`],
        correctAnswer: 0,
        explanation: r`Distribute the $-2$: $-6x + 8 + 5x$, then combine: $-x + 8$. $-x - 8$ misses that $-2 \times -4$ is positive, $-x - 4$ does not multiply the $-4$ at all, and $-11x + 8$ subtracts the $5x$ instead of adding it.`,
      },
      {
        question: r`After distributing and combining like terms, $5(x + c) - 2x$ becomes $3x + 20$ for a certain fixed number $c$. What is $c$?`,
        options: [r`$20$`, r`$15$`, r`$100$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`Distribute and combine: $5x + 5c - 2x = 3x + 5c$. For this to match $3x + 20$, $5c = 20$, so $c = 4$. $20$ forgets that $c$ is multiplied by $5$, $15$ subtracts $5$ from $20$, and $100$ multiplies by $5$ instead of dividing.`,
      },
    ],
  },
  [r`How do you solve a formula for one of its variables, such as $A = \frac{1}{2}bh$ for $h$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The volume of a pyramid with base area $B$ and height $h$ is $V = \frac{1}{3}Bh$. Which equation gives $B$ in terms of $V$ and $h$?`,
        options: [r`$B = \frac{V}{3h}$`, r`$B = 3Vh$`, r`$B = \frac{3h}{V}$`, r`$B = \frac{3V}{h}$`],
        correctAnswer: 3,
        explanation: r`Multiply both sides by $3$: $3V = Bh$. Divide by $h$: $B = \frac{3V}{h}$. $\frac{V}{3h}$ divides by $3$ instead of multiplying, $3Vh$ multiplies by $h$ instead of dividing, and $\frac{3h}{V}$ is upside down.`,
      },
      {
        question: r`A line has equation $y = mx + b$ with $m \neq 0$. Which equation gives $x$ in terms of $y$, $m$ and $b$?`,
        options: [r`$x = \frac{y}{m} - b$`, r`$x = \frac{y - b}{m}$`, r`$x = \frac{y + b}{m}$`, r`$x = m(y - b)$`],
        correctAnswer: 1,
        explanation: r`Undo the operations in reverse order: subtract $b$ to get $y - b = mx$, then divide by $m$: $x = \frac{y - b}{m}$. $\frac{y}{m} - b$ divides before subtracting, so $b$ is not divided by $m$; $\frac{y + b}{m}$ adds $b$; and $m(y - b)$ multiplies instead of dividing.`,
      },
      {
        question: r`A triangle has area $A = \frac{1}{2}bh$. Solving for $h$ first, what is the height of a triangle with area $45$ square centimeters and base $6$ centimeters?`,
        options: [r`$7.5$ centimeters`, r`$3.75$ centimeters`, r`$135$ centimeters`, r`$15$ centimeters`],
        correctAnswer: 3,
        explanation: r`Solving for $h$ gives $h = \frac{2A}{b} = \frac{90}{6} = 15$ centimeters. Check: $\frac{1}{2}(6)(15) = 45$. $7.5$ leaves out the factor $2$, $3.75$ divides by $2$ instead of multiplying, and $135$ multiplies by $b$ instead of dividing.`,
      },
      {
        question: r`Simple interest is $I = Prt$, where $P$ is the amount invested, $r$ the yearly rate and $t$ the time in years, all positive. Which equation gives $r$?`,
        options: [r`$r = \frac{Pt}{I}$`, r`$r = IPt$`, r`$r = \frac{I}{Pt}$`, r`$r = \frac{It}{P}$`],
        correctAnswer: 2,
        explanation: r`$r$ is multiplied by both $P$ and $t$, so divide both sides by $Pt$: $r = \frac{I}{Pt}$. $\frac{Pt}{I}$ is upside down, $IPt$ multiplies instead of dividing, and $\frac{It}{P}$ divides by $P$ but multiplies by $t$.`,
      },
      {
        question: r`The kinetic energy of a moving object is $E = \frac{1}{2}mv^2$, where $m$ is its mass and $v$ its speed, with $v > 0$. Which equation gives $m$?`,
        options: [r`$m = \frac{2E}{v^2}$`, r`$m = \frac{E}{2v^2}$`, r`$m = 2Ev^2$`, r`$m = \frac{2E}{v}$`],
        correctAnswer: 0,
        explanation: r`Treat $v^2$ as a number. Multiply both sides by $2$: $2E = mv^2$. Divide by $v^2$: $m = \frac{2E}{v^2}$. $\frac{E}{2v^2}$ divides by $2$ instead of multiplying, $2Ev^2$ multiplies by $v^2$, and $\frac{2E}{v}$ loses the square.`,
      },
      {
        question: r`In $Ax + By = C$, the letters $A$, $B$ and $C$ are constants and $B \neq 0$. Which equation gives $y$ in terms of $x$?`,
        options: [r`$y = \frac{C + Ax}{B}$`, r`$y = \frac{C}{B} - Ax$`, r`$y = \frac{C - Ax}{B}$`, r`$y = C - \frac{Ax}{B}$`],
        correctAnswer: 2,
        explanation: r`Subtract $Ax$ from both sides: $By = C - Ax$. Then divide the whole right side by $B$: $y = \frac{C - Ax}{B}$. Adding $Ax$ has the wrong sign, and the other two divide only one of the two terms by $B$.`,
      },
    ],
  },
  [r`How do you solve $F = \frac{9}{5}C + 32$ for $C$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A taxi fare $y$, in dollars, for a trip of $x$ miles is $y = \frac{3}{4}x + 6$. Solving for $x$, how long is a trip that costs 30 dollars?`,
        options: [r`$32$ miles`, r`$34$ miles`, r`$18$ miles`, r`$28.5$ miles`],
        correctAnswer: 0,
        explanation: r`Subtract $6$ first, then multiply by $\frac{4}{3}$: $x = \frac{4}{3}(30 - 6) = \frac{4}{3}(24) = 32$ miles. $34$ multiplies $30$ by $\frac{4}{3}$ before subtracting $6$, $18$ multiplies $24$ by $\frac{3}{4}$, and $28.5$ puts $30$ in for $x$.`,
      },
      {
        question: r`A club's savings $K$, in dollars, after $m$ months are $K = \frac{5}{2}m - 10$. Which equation gives $m$ in terms of $K$?`,
        options: [r`$m = \frac{2}{5}K + 10$`, r`$m = \frac{5}{2}(K + 10)$`, r`$m = \frac{2}{5}(K - 10)$`, r`$m = \frac{2}{5}(K + 10)$`],
        correctAnswer: 3,
        explanation: r`Undo the subtraction first by adding $10$: $K + 10 = \frac{5}{2}m$. Then multiply by the reciprocal $\frac{2}{5}$: $m = \frac{2}{5}(K + 10)$. Without parentheses the $10$ is not multiplied, $\frac{5}{2}$ is not the reciprocal, and $K - 10$ repeats the subtraction instead of undoing it.`,
      },
      {
        question: r`A student rewrites $W = \frac{4}{3}t + 8$ as $t = \frac{3}{4}W - 8$. Which statement describes the error?`,
        options: [r`The $8$ must be added before multiplying by $\frac{3}{4}$`, r`The $8$ must be subtracted before multiplying by $\frac{4}{3}$`, r`The $8$ must be subtracted before multiplying by $\frac{3}{4}$`, r`The $8$ must be added before multiplying by $\frac{4}{3}$`],
        correctAnswer: 2,
        explanation: r`Subtract $8$ first: $W - 8 = \frac{4}{3}t$. Then multiply by the reciprocal $\frac{3}{4}$: $t = \frac{3}{4}(W - 8)$, with parentheses. The student multiplied first, so the $8$ was never multiplied by $\frac{3}{4}$. Adding $8$ would not undo $+8$, and $\frac{4}{3}$ is the original multiplier, not its reciprocal.`,
      },
      {
        question: r`Solving $y = \frac{2}{3}x + 4$ for $x$ and then distributing gives which equation?`,
        options: [r`$x = \frac{3}{2}y - 4$`, r`$x = \frac{3}{2}y - 6$`, r`$x = \frac{2}{3}y - 6$`, r`$x = \frac{3}{2}y + 6$`],
        correctAnswer: 1,
        explanation: r`Subtract $4$, then multiply by $\frac{3}{2}$: $x = \frac{3}{2}(y - 4) = \frac{3}{2}y - 6$, since $\frac{3}{2} \times 4 = 6$. Keeping $-4$ means the $4$ was never multiplied by $\frac{3}{2}$, $\frac{2}{3}$ is not the reciprocal, and $+6$ has the wrong sign.`,
      },
      {
        question: r`The price $P$, in dollars, of a delivery over a distance of $d$ kilometers is $P = \frac{3}{2}d + 15$. Solving for $d$, what distance has a price of 45 dollars?`,
        options: [r`$15$ kilometers`, r`$45$ kilometers`, r`$20$ kilometers`, r`$40$ kilometers`],
        correctAnswer: 2,
        explanation: r`Subtract $15$ first, then multiply by $\frac{2}{3}$: $d = \frac{2}{3}(45 - 15) = \frac{2}{3}(30) = 20$ kilometers. $15$ multiplies $45$ by $\frac{2}{3}$ before subtracting, $45$ multiplies $30$ by $\frac{3}{2}$, and $40$ adds the $15$ instead of subtracting it.`,
      },
      {
        question: r`A candle's height $h$, in millimeters, after burning for $t$ minutes is $h = 60 - \frac{3}{4}t$. Which equation gives $t$ in terms of $h$?`,
        options: [r`$t = \frac{4}{3}(60 - h)$`, r`$t = \frac{4}{3}(h - 60)$`, r`$t = \frac{3}{4}(60 - h)$`, r`$t = 60 - \frac{4}{3}h$`],
        correctAnswer: 0,
        explanation: r`Move the terms so the $t$-term is positive: $\frac{3}{4}t = 60 - h$. Multiply by the reciprocal $\frac{4}{3}$: $t = \frac{4}{3}(60 - h)$. $h - 60$ has the sign reversed, $\frac{3}{4}$ is not the reciprocal, and $60 - \frac{4}{3}h$ multiplies only one term.`,
      },
    ],
  },
  [r`A question asks you to solve an equation and then evaluate an expression such as $x^2 - x$. What is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A number $x$ satisfies $4x - 3 = 21$. What does $x^2 - 2x$ work out to?`,
        options: [r`$6$`, r`$36$`, r`$24$`, r`$48$`],
        correctAnswer: 2,
        explanation: r`Solve first: $4x = 24$, so $x = 6$. Then substitute: $6^2 - 2(6) = 36 - 12 = 24$. $6$ is $x$ itself, $36$ is $x^2$ without the $-2x$, and $48$ adds $2x$ instead of subtracting it.`,
      },
      {
        question: r`Given that $2(x + 1) = x + 9$, what is the value of $3x - 5$?`,
        options: [r`$16$`, r`$7$`, r`$21$`, r`$26$`],
        correctAnswer: 0,
        explanation: r`Solve first: $2x + 2 = x + 9$, so $x = 7$. Then $3(7) - 5 = 16$. $7$ is $x$ itself, $21$ is $3x$ without the $-5$, and $26$ adds the $5$ instead of subtracting it.`,
      },
      {
        question: r`For the number $x$ that makes $5x + 2 = 3x - 6$ true, what does $x^2 - 3$ equal?`,
        options: [r`$-4$`, r`$-19$`, r`$-11$`, r`$13$`],
        correctAnswer: 3,
        explanation: r`Solve first: $2x = -8$, so $x = -4$. Then $(-4)^2 - 3 = 16 - 3 = 13$, since squaring a negative gives a positive. $-4$ is $x$ itself, $-19$ takes the square as $-16$, and $-11$ doubles $x$ instead of squaring it.`,
      },
      {
        question: r`If $\frac{x}{3} = 4$, what is the value of $\frac{x + 6}{2}$?`,
        options: [r`$9$`, r`$12$`, r`$5$`, r`$18$`],
        correctAnswer: 0,
        explanation: r`Solve first: $x = 12$. Then $\frac{12 + 6}{2} = \frac{18}{2} = 9$. $12$ is $x$ itself, $5$ puts $4$ in place of $x$, and $18$ forgets to divide by $2$.`,
      },
      {
        question: r`A number $x$ satisfies $9 - x = 2x - 15$. What is the value of the product $x(x - 3)$?`,
        options: [r`$8$`, r`$40$`, r`$5$`, r`$88$`],
        correctAnswer: 1,
        explanation: r`Solve first: $24 = 3x$, so $x = 8$. Then $8(8 - 3) = 8 \times 5 = 40$. $8$ is $x$ itself, $5$ is only the factor $x - 3$, and $88$ uses $x + 3$ in place of $x - 3$.`,
      },
      {
        question: r`Suppose $6x = 2x + 12$. What number does $10 - x^2$ equal?`,
        options: [r`$3$`, r`$1$`, r`$19$`, r`$4$`],
        correctAnswer: 1,
        explanation: r`Solve first: $4x = 12$, so $x = 3$. Then $10 - 3^2 = 10 - 9 = 1$. $3$ is $x$ itself, $19$ adds the $9$ instead of subtracting it, and $4$ doubles $x$ instead of squaring it.`,
      },
    ],
  },
}
