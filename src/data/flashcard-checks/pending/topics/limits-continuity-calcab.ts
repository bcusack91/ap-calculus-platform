// PENDING (Dec 2026 overhaul, W8b): written, validated and blind-solved, but NOT registered. This AP topic has no
// other card checks, so registering it would make the daily card check required for just these few cards. To go live:
// move this file to src/data/flashcard-checks/topics/ and run scripts/flashcard-checks/register.ts.
import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `limits-continuity-calcab`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`"Limit equals $+\infty$": does the limit exist?`]: {
    question: r`A student finds that $\dfrac{5}{(x-2)^2}$ grows without bound from both sides of $x = 2$ and writes $\lim_{x \to 2} \dfrac{5}{(x-2)^2} = +\infty$. How is this limit judged on the AP exam?`,
    options: [
      r`It does not exist: $+\infty$ only describes unbounded growth`,
      r`It exists, because both one-sided limits equal $+\infty$`,
      r`It does not exist, because the one-sided limits disagree`,
      r`It exists and equals $5$, the value of the numerator`,
    ],
    correctAnswer: 0,
    explanation: r`Writing $+\infty$ records how the function behaves at the vertical asymptote $x = 2$, but no real number is approached, so the limit does not exist. Both one-sided limits really are $+\infty$, so "the one-sided limits disagree" gives the wrong reason, and agreeing sides do not make an infinite limit exist. The value 5 ignores that the denominator goes to 0.`,
  },
  [r`Rational function as $x \to \infty$: degree(num) = degree(den)`]: {
    question: r`What is $\lim_{x \to \infty} \dfrac{6x^2 - x + 4}{2 - 3x^2}$?`,
    options: [r`$3$`, r`$-2$`, r`$2$`, r`$0$`],
    correctAnswer: 1,
    explanation: r`Both degrees are 2, so the limit is the ratio of the leading coefficients: $\frac{6}{-3} = -2$. "2" drops the minus sign on $-3x^2$, "3" divides by the constant 2 because it is written first, and "0" is the answer only when the denominator has the higher degree.`,
  },
}
