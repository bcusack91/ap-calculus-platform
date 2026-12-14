// PENDING (Dec 2026 overhaul, W8b): written, validated and blind-solved, but NOT registered. This AP topic has no
// other card checks, so registering it would make the daily card check required for just these few cards. To go live:
// move this file to src/data/flashcard-checks/topics/ and run scripts/flashcard-checks/register.ts.
import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `ap-exam-review-calcab`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`For "use a Riemann sum to approximate $\int_0^4 f(x) dx$ using values from a table at $x = 0, 1, 2, 4$": the subintervals have widths:`]: {
    question: r`A table gives $g(0) = 5$, $g(2) = 1$, $g(3) = 4$ and $g(7) = 2$. Using the three subintervals the table defines, what is the left Riemann sum approximation of $\int_0^7 g(x)\,dx$?`,
    options: [r`$27$`, r`$10$`, r`$14$`, r`$41$`],
    correctAnswer: 0,
    explanation: r`The widths are the gaps between the given x-values: 2, 1 and 4. The left sum is $5(2) + 1(1) + 4(4) = 10 + 1 + 16 = 27$. "10" assumes every width is 1, "14" uses right endpoints ($1(2) + 4(1) + 2(4)$), and "41" uses the x-values 2, 3 and 7 as the widths.`,
  },
}
