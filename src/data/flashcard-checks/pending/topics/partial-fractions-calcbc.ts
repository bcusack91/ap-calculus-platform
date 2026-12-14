// PENDING (Dec 2026 overhaul, W8b): written, validated and blind-solved, but NOT registered. This AP topic has no
// other card checks, so registering it would make the daily card check required for just these few cards. To go live:
// move this file to src/data/flashcard-checks/topics/ and run scripts/flashcard-checks/register.ts.
import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `partial-fractions-calcbc`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`$\displaystyle\int \frac{5x + 3}{(x+1)(x+2)}\,dx$: after partial-fraction decomposition $\frac{5x+3}{(x+1)(x+2)} = \frac{A}{x+1}+\frac{B}{x+2}$, find $A$:`]: {
    question: r`To integrate $\dfrac{7x + 1}{(x+1)(x-2)}$, write it as $\dfrac{A}{x+1} + \dfrac{B}{x-2}$. What is $A$?`,
    options: [r`$-2$`, r`$-6$`, r`$2$`, r`$5$`],
    correctAnswer: 2,
    explanation: r`Clear denominators: $7x + 1 = A(x - 2) + B(x + 1)$. Setting $x = -1$ gives $-6 = A(-3)$, so $A = 2$. "−6" forgets to divide by $x - 2 = -3$, "−2" divides by $+3$, and "5" is $B$, found by setting $x = 2$ ($15 = 3B$).`,
  },
  [r`$\displaystyle\int \frac{x}{(x-1)(x+3)}\,dx$: using partial fractions, $\frac{x}{(x-1)(x+3)} = \frac{A}{x-1}+\frac{B}{x+3}$. Find $B$:`]: {
    question: r`To integrate $\dfrac{2x}{(x+2)(x-4)}$, write it as $\dfrac{A}{x+2} + \dfrac{B}{x-4}$. What is $B$?`,
    options: [r`$\frac{2}{3}$`, r`$\frac{4}{3}$`, r`$8$`, r`$-\frac{4}{3}$`],
    correctAnswer: 1,
    explanation: r`Clear denominators: $2x = A(x - 4) + B(x + 2)$. Setting $x = 4$ gives $8 = 6B$, so $B = \frac{4}{3}$. "8" forgets to divide by $x + 2 = 6$, "−4/3" makes a sign slip, and "2/3" is $A$, found by setting $x = -2$ ($-4 = -6A$).`,
  },
}
