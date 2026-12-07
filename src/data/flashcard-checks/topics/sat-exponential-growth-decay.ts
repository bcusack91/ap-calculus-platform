import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-exponential-growth-decay`: one per card, keyed by the
 * card's exact front text. Moved here with the cards when the topic was cut
 * (scripts/flashcard-checks/move-checks.ts).
 */
export const checks: Record<string, CardCheck> = {
  ["What are the growth factor and the decay factor for a percent change each period?"]: {
    question: "A club has $400$ members, and the membership falls by $25\\%$ each year. How many members does the club have after $2$ years?",
    options: ["$200$", "$25$", "$225$", "$625$"],
    correctAnswer: 2,
    explanation: "A $25\\%$ loss is a factor of $0.75$ each year, so $400(0.75)^{2} = 400 \\cdot \\frac{9}{16} = 225$. The value $200$ subtracts $100$ members twice as if the loss were linear, $25$ uses $0.25$ as the factor, and $625$ uses the growth factor $1.25$.",
  },
  ["A quantity doubles every $k$ hours, or has a half-life of $k$ years. How do you find the amount after time $t$?"]: {
    question: "A medicine has a half-life of $6$ hours in the body. If $240$ milligrams are present now, how many milligrams remain after $18$ hours?",
    options: ["$80$", "$40$", "$120$", "$30$"],
    correctAnswer: 3,
    explanation: "There are $18 \\div 6 = 3$ half-lives, so the amount is $240\\left(\\frac{1}{2}\\right)^{3} = 30$. The value $80$ divides by the number of half-lives, $40$ divides by the half-life of $6$, and $120$ halves the amount only once.",
  },
}
