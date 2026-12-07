import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-exponential-radical-equations`, keyed by the
 * card's exact front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`When solving a radical equation, why must you check your solutions?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Squaring both sides of $\sqrt{x + 1} = x - 5$ leads to $x^{2} - 11x + 24 = 0$. Which choice describes every solution of the original equation?`,
        options: [r`$x = 3$ only`, r`$x = 3$ and $x = 8$`, r`$x = 8$ only`, r`$x = -8$ only`],
        correctAnswer: 2,
        explanation: r`The quadratic factors as $(x - 8)(x - 3) = 0$. Checking in the original: $x = 8$ gives $\sqrt{9} = 3$ and $8 - 5 = 3$, which works, but $x = 3$ gives $\sqrt{4} = 2$ and $3 - 5 = -2$, which fails. So $3$ is extraneous and cannot be kept alone or alongside $8$, and $-8$ comes from reading the factor signs backwards.`,
      },
      {
        question: r`A student squares both sides of $\sqrt{3x + 4} = -4$ and gets $x = 4$. Which statement about the original equation is true?`,
        options: [
          r`$x = 4$ is extraneous, so there is no solution`,
          r`$x = 4$ checks, so it is the one solution`,
          r`$x = 4$ and $x = -4$ are both solutions`,
          r`$x = 4$ is extraneous, but $x = -4$ works`,
        ],
        correctAnswer: 0,
        explanation: r`Putting $x = 4$ back in gives $\sqrt{16} = 4$, which is not $-4$, so $4$ is extraneous, and a square root can never equal a negative number, so nothing works. Accepting $4$ skips the check, and $x = -4$ makes the radicand $3(-4) + 4 = -8$, so the left side is not even a real number there.`,
      },
      {
        question: r`Squaring both sides of $\sqrt{x} = x - 6$ leads to $x^{2} - 13x + 36 = 0$. Which number comes out of that work but does NOT satisfy the original equation?`,
        options: [r`$9$`, r`$-4$`, r`$-9$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`The quadratic factors as $(x - 4)(x - 9) = 0$. For $x = 4$, $\sqrt{4} = 2$ but $4 - 6 = -2$, so $4$ is extraneous. For $x = 9$, $\sqrt{9} = 3$ and $9 - 6 = 3$, so $9$ is a true solution. The values $-4$ and $-9$ are not roots of the quadratic at all; they come from reading the factor signs backwards.`,
      },
      {
        question: r`Solving $\sqrt{3x - 2} = x$ by squaring gives the candidates $x = 1$ and $x = 2$. What does checking them in the original equation show?`,
        options: [
          r`Only $x = 1$ works, and $x = 2$ fails`,
          r`Both $x = 1$ and $x = 2$ work`,
          r`Only $x = 2$ works, and $x = 1$ fails`,
          r`Neither $x = 1$ nor $x = 2$ works`,
        ],
        correctAnswer: 1,
        explanation: r`For $x = 1$, $\sqrt{3 - 2} = 1$, which matches. For $x = 2$, $\sqrt{6 - 2} = 2$, which also matches, so both are solutions. Squaring can add false answers but does not always do so, which is why each candidate is tested rather than one being thrown out by habit.`,
      },
      {
        question: r`Which value of $x$ satisfies the equation $\sqrt{6 - x} = x + 6$?`,
        options: [r`$-3$`, r`$-10$`, r`$3$`, r`$10$`],
        correctAnswer: 0,
        explanation: r`Squaring gives $6 - x = x^{2} + 12x + 36$, so $x^{2} + 13x + 30 = 0$ and $x = -3$ or $x = -10$. Checking: $x = -3$ gives $\sqrt{9} = 3$ and $-3 + 6 = 3$, which works, while $x = -10$ gives $\sqrt{16} = 4$ but $-10 + 6 = -4$, so it is extraneous. The values $3$ and $10$ have the signs of the roots wrong, and a negative answer is fine as long as it passes the check.`,
      },
      {
        question: r`A number $x$ satisfies $\sqrt{2x - 1} + 2 = x$. What is the value of the expression under the radical, $2x - 1$?`,
        options: [r`$1$`, r`$5$`, r`$9$`, r`$10$`],
        correctAnswer: 2,
        explanation: r`Isolate the root and square: $2x - 1 = (x - 2)^{2}$, so $x^{2} - 6x + 5 = 0$ and $x = 1$ or $x = 5$. Checking: $x = 5$ gives $\sqrt{9} + 2 = 5$, which works, but $x = 1$ gives $\sqrt{1} + 2 = 3$, not $1$. So $x = 5$ and $2x - 1 = 9$. The value $1$ uses the extraneous $x = 1$, $5$ is $x$ itself, and $10$ adds the results from both candidates.`,
      },
    ],
  },
}
