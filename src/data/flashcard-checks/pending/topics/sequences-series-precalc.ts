// PENDING (Dec 2026 overhaul, W8b): written, validated and blind-solved, but NOT registered. This AP topic has no
// other card checks, so registering it would make the daily card check required for just these few cards. To go live:
// move this file to src/data/flashcard-checks/topics/ and run scripts/flashcard-checks/register.ts.
import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sequences-series-precalc`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`How is an arithmetic sequence related to a linear function?`]: {
    question: r`An arithmetic sequence has $a_2 = 11$ and $a_6 = 31$. Which linear function $f$ satisfies $f(n) = a_n$ for every whole number $n$?`,
    options: [r`$f(x) = 5x + 1$`, r`$f(x) = 5x + 11$`, r`$f(x) = 4x + 3$`, r`$f(x) = 5x + 6$`],
    correctAnswer: 0,
    explanation: r`The slope is the common difference: $\frac{31 - 11}{6 - 2} = 5$. Then $f(0) = a_0 = 11 - 2(5) = 1$, so $f(x) = 5x + 1$. "5x + 11" uses $a_2$ as the intercept, "5x + 6" uses $a_1$ as the intercept, and "4x + 3" divides the rise 20 by 5 terms instead of 4 steps.`,
  },
  [r`How is a geometric sequence related to an exponential function?`]: {
    question: r`The terms $g_2 = 5$ and $g_4 = 80$ of a geometric sequence lie on the graph of $f(x) = a \cdot b^x$ with $b > 0$. What is the base $b$?`,
    options: [r`$16$`, r`$37.5$`, r`$8$`, r`$4$`],
    correctAnswer: 3,
    explanation: r`Two steps multiply by $b^2$, so $b^2 = \frac{80}{5} = 16$ and $b = 4$. "16" forgets that the gap is two steps, "8" halves 16 as if the steps added, and "37.5" is the linear slope $\frac{80 - 5}{2}$, which treats the sequence as arithmetic.`,
  },
}
