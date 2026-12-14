// PENDING (Dec 2026 overhaul, W8b): written, validated and blind-solved, but NOT registered. This AP topic has no
// other card checks, so registering it would make the daily card check required for just these few cards. To go live:
// move this file to src/data/flashcard-checks/variants/ and run scripts/flashcard-checks/register.ts.
import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `partial-fractions-calcbc`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`$\displaystyle\int \frac{5x + 3}{(x+1)(x+2)}\,dx$: after partial-fraction decomposition $\frac{5x+3}{(x+1)(x+2)} = \frac{A}{x+1}+\frac{B}{x+2}$, find $A$:`]: {
    kind: 'calc',
    more: [
      {
        question: r`Write $\dfrac{x + 10}{(x-2)(x+4)} = \dfrac{A}{x-2} + \dfrac{B}{x+4}$ before integrating. What is $B$?`,
        options: [r`$-1$`, r`$1$`, r`$6$`, r`$2$`],
        correctAnswer: 0,
        explanation: r`From $x + 10 = A(x + 4) + B(x - 2)$, setting $x = -4$ gives $6 = B(-6)$, so $B = -1$. "1" drops the sign of $x - 2 = -6$, "6" forgets to divide by it, and "2" is $A$ (set $x = 2$: $12 = 6A$).`,
      },
      {
        question: r`Split $\dfrac{5x - 1}{(x-1)(x+1)}$ into two simpler fractions over $x - 1$ and $x + 1$. Which antiderivative of it is correct?`,
        options: [
          r`$3\ln|x-1| + 2\ln|x+1| + C$`,
          r`$2\ln|x-1| - 3\ln|x+1| + C$`,
          r`$4\ln|x-1| - 6\ln|x+1| + C$`,
          r`$2\ln|x-1| + 3\ln|x+1| + C$`,
        ],
        correctAnswer: 3,
        explanation: r`From $5x - 1 = A(x + 1) + B(x - 1)$: $x = 1$ gives $4 = 2A$, so $A = 2$, and $x = -1$ gives $-6 = -2B$, so $B = 3$. Integrating $\frac{2}{x-1} + \frac{3}{x+1}$ gives $2\ln|x-1| + 3\ln|x+1| + C$. The answer with 3 and 2 swaps the coefficients, "4 and −6" skips dividing by $\pm 2$, and "2 and −3" loses the sign of $-2$.`,
      },
      {
        question: r`Write $\dfrac{8x + 1}{(2x+1)(x+2)} = \dfrac{A}{2x+1} + \dfrac{B}{x+2}$. What is $A$?`,
        options: [r`$-7$`, r`$-2$`, r`$2$`, r`$5$`],
        correctAnswer: 1,
        explanation: r`From $8x + 1 = A(x + 2) + B(2x + 1)$, the zero of $2x + 1$ is $x = -\frac{1}{2}$, which gives $-3 = A\left(\frac{3}{2}\right)$, so $A = -2$. "−7" plugs in $x = -1$ as if the factor were $x + 1$, "2" drops a sign, and "5" is $B$ (set $x = -2$: $-15 = -3B$).`,
      },
      {
        question: r`Solving the logistic equation $\dfrac{dP}{dt} = P(10 - P)$ needs $\dfrac{1}{P(10-P)} = \dfrac{A}{P} + \dfrac{B}{10 - P}$. What is $A$?`,
        options: [r`$10$`, r`$-0.1$`, r`$0.1$`, r`$1$`],
        correctAnswer: 2,
        explanation: r`From $1 = A(10 - P) + BP$, setting $P = 0$ gives $1 = 10A$, so $A = \frac{1}{10} = 0.1$. "10" inverts the result, "−0.1" makes a sign slip with the factor $10 - P$, and "1" forgets to divide by 10.`,
      },
      {
        question: r`Write $\dfrac{12}{x(x-2)(x+2)} = \dfrac{A}{x} + \dfrac{B}{x-2} + \dfrac{C}{x+2}$. What is $A$?`,
        options: [r`$-3$`, r`$3$`, r`$12$`, r`$1.5$`],
        correctAnswer: 0,
        explanation: r`From $12 = A(x-2)(x+2) + Bx(x+2) + Cx(x-2)$, setting $x = 0$ gives $12 = A(-2)(2) = -4A$, so $A = -3$. "3" loses the minus sign from $-2$, "12" forgets to divide by $-4$, and "1.5" is the value of $B$ and of $C$.`,
      },
      {
        question: r`Before integrating $\dfrac{x^2 + 5}{(x-1)(x-2)}$, which partial-fraction form is correct?`,
        options: [
          r`$-\frac{6}{x-1} + \frac{9}{x-2}$`,
          r`$1 + \frac{6}{x-1} - \frac{9}{x-2}$`,
          r`$x - \frac{6}{x-1} + \frac{9}{x-2}$`,
          r`$1 - \frac{6}{x-1} + \frac{9}{x-2}$`,
        ],
        correctAnswer: 3,
        explanation: r`The degrees are equal, so divide first: $\frac{x^2 + 5}{x^2 - 3x + 2} = 1 + \frac{3x + 3}{(x-1)(x-2)}$. Then $3x + 3 = A(x-2) + B(x-1)$ gives $A = -6$ at $x = 1$ and $B = 9$ at $x = 2$. The form without the 1 skips the long division, the one with $+6$ and $-9$ flips both signs, and the one starting with $x$ gets the quotient wrong.`,
      },
    ],
  },
  [r`$\displaystyle\int \frac{x}{(x-1)(x+3)}\,dx$: using partial fractions, $\frac{x}{(x-1)(x+3)} = \frac{A}{x-1}+\frac{B}{x+3}$. Find $B$:`]: {
    kind: 'calc',
    more: [
      {
        question: r`Write $\dfrac{x - 9}{(x+1)(x-3)} = \dfrac{A}{x+1} + \dfrac{B}{x-3}$. What is $A$?`,
        options: [r`$-\frac{3}{2}$`, r`$-\frac{5}{2}$`, r`$-10$`, r`$\frac{5}{2}$`],
        correctAnswer: 3,
        explanation: r`From $x - 9 = A(x - 3) + B(x + 1)$, setting $x = -1$ gives $-10 = -4A$, so $A = \frac{5}{2}$. "−5/2" loses the sign of $-4$, "−10" forgets to divide by it, and "−3/2" is $B$ (set $x = 3$: $-6 = 4B$).`,
      },
      {
        question: r`Split $y = \dfrac{2}{x(x+2)}$ into two simpler fractions, then find the exact area under its graph between $x = 1$ and $x = 3$.`,
        options: [r`$\ln\frac{9}{5}$`, r`$\ln\frac{5}{9}$`, r`$2\ln\frac{9}{5}$`, r`$\ln 3$`],
        correctAnswer: 0,
        explanation: r`From $2 = A(x + 2) + Bx$: $A = 1$ at $x = 0$ and $B = -1$ at $x = -2$, so the integral is $\left[\ln x - \ln(x + 2)\right]_1^3 = \ln\frac{3}{5} - \ln\frac{1}{3} = \ln\frac{9}{5}$. "ln(5/9)" flips the sign of $B$ or the limits, "2 ln(9/5)" keeps the 2 after it was already used for $A$ and $B$, and "ln 3" integrates only the $\frac{1}{x}$ term.`,
      },
      {
        question: r`Write $\dfrac{x + 6}{x^2 + 5x + 6}$ in partial fractions. What is the coefficient over the factor $x + 3$?`,
        options: [r`$3$`, r`$4$`, r`$-3$`, r`$1.8$`],
        correctAnswer: 2,
        explanation: r`Factor: $x^2 + 5x + 6 = (x + 2)(x + 3)$, and $x + 6 = A(x + 3) + B(x + 2)$. Setting $x = -3$ gives $3 = B(-1)$, so $B = -3$. "3" drops the sign of $-1$, "4" is the coefficient over $x + 2$, and "1.8" plugs in $x = 3$ (giving $\frac{9}{5}$) instead of the zero $x = -3$.`,
      },
      {
        question: r`For $\dfrac{4x - 2}{(x-1)(x+1)} = \dfrac{A}{x-1} + \dfrac{B}{x+1}$, a student equates coefficients in $4x - 2 = A(x+1) + B(x-1)$. What value of $B$ does this give?`,
        options: [r`$1$`, r`$3$`, r`$-3$`, r`$2$`],
        correctAnswer: 1,
        explanation: r`Matching coefficients gives $A + B = 4$ and $A - B = -2$, so $A = 1$ and $B = 3$ (check: $x = -1$ gives $-6 = -2B$). "1" is $A$, or comes from writing $A - B = 2$; "−3" is a sign slip; and "2" just splits the 4 evenly between $A$ and $B$.`,
      },
      {
        question: r`Write $\dfrac{3x^2 + 3}{x(x-2)(x+1)} = \dfrac{A}{x} + \dfrac{B}{x-2} + \dfrac{C}{x+1}$. What is $C$?`,
        options: [r`$2$`, r`$6$`, r`$-2$`, r`$2.5$`],
        correctAnswer: 0,
        explanation: r`Setting $x = -1$ in $3x^2 + 3 = A(x-2)(x+1) + Bx(x+1) + Cx(x-2)$ gives $6 = C(-1)(-3) = 3C$, so $C = 2$. "6" forgets to divide by 3, "−2" treats $(-1)(-3)$ as negative, and "2.5" is $B$ (set $x = 2$: $15 = 6B$).`,
      },
      {
        question: r`For a constant $k$, $\dfrac{x + k}{(x-1)(x+3)} = \dfrac{A}{x-1} + \dfrac{B}{x+3}$ with $B = 2$. What is $k$?`,
        options: [r`$11$`, r`$-5$`, r`$7$`, r`$-11$`],
        correctAnswer: 1,
        explanation: r`Setting $x = -3$ in $x + k = A(x + 3) + B(x - 1)$ gives $k - 3 = -4B = -8$, so $k = -5$. "11" uses $+4$ instead of $-4$, "−11" evaluates $x + k$ at $x = -3$ as $k + 3$, and "7" sets $A = 2$ instead ($1 + k = 4 \cdot 2$).`,
      },
    ],
  },
}
