// PENDING (Dec 2026 overhaul, W8b): written, validated and blind-solved, but NOT registered. This AP topic has no
// other card checks, so registering it would make the daily card check required for just these few cards. To go live:
// move this file to src/data/flashcard-checks/variants/ and run scripts/flashcard-checks/register.ts.
import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `ap-exam-review-calcab`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`For "use a Riemann sum to approximate $\int_0^4 f(x) dx$ using values from a table at $x = 0, 1, 2, 4$": the subintervals have widths:`]: {
    kind: 'calc',
    more: [
      {
        question: r`A cart's velocity is recorded at $t = 0, 4, 6, 12$ seconds as $v = 2, 5, 3, 1$ m/s. Using the table's three subintervals, what is the right Riemann sum estimate of $\int_0^{12} v(t)\,dt$?`,
        options: [r`$36$ m`, r`$50$ m`, r`$32$ m`, r`$9$ m`],
        correctAnswer: 2,
        explanation: r`The widths are 4, 2 and 6 seconds, and a right sum uses the values at the right ends: $5(4) + 3(2) + 1(6) = 20 + 6 + 6 = 32$ m. "36 m" is the left sum, "50 m" uses the times 4, 6 and 12 as widths, and "9 m" treats every width as 1.`,
      },
      {
        question: r`A table gives $h(0) = 2$, $h(1) = 4$, $h(3) = 6$ and $h(4) = 0$. Using the table's three subintervals, what is the trapezoidal sum approximation of $\int_0^4 h(x)\,dx$?`,
        options: [r`$11$`, r`$16$`, r`$32$`, r`$30$`],
        correctAnswer: 1,
        explanation: r`The widths are 1, 2 and 1, so the sum is $\frac{2+4}{2}(1) + \frac{4+6}{2}(2) + \frac{6+0}{2}(1) = 3 + 10 + 3 = 16$. "11" gives the middle trapezoid width 1, "32" forgets the factor $\frac{1}{2}$, and "30" uses the x-values 1, 3 and 4 as the widths.`,
      },
      {
        question: r`Water flows into a tank at $R(t)$ gallons per hour. Readings at $t = 0, 30, 45, 60$ minutes are $R = 6, 12, 4, 10$. Using the table's three subintervals, what is the left Riemann sum estimate of the gallons added in the hour?`,
        options: [r`$420$ gallons`, r`$9.5$ gallons`, r`$16$ gallons`, r`$7$ gallons`],
        correctAnswer: 3,
        explanation: r`The rate is per hour, so the widths must be in hours: 0.5, 0.25 and 0.25. The left sum is $6(0.5) + 12(0.25) + 4(0.25) = 3 + 3 + 1 = 7$ gallons. "420 gallons" keeps the widths in minutes, "9.5 gallons" is the right sum, and "16 gallons" uses the times 0.5, 0.75 and 1 hour as the widths.`,
      },
      {
        question: r`A table gives $f(0) = 3$, $f(2) = 5$ and $f(a) = 1$, with $2 < a < 10$. The left Riemann sum for $\int_0^{10} f(x)\,dx$ on the subintervals $[0, 2]$, $[2, a]$ and $[a, 10]$ equals $26$. What is $a$?`,
        options: [r`$a = 5$`, r`$a = 2.5$`, r`$a = 6$`, r`$a = 7$`],
        correctAnswer: 0,
        explanation: r`The widths are 2, $a - 2$ and $10 - a$, so $3(2) + 5(a - 2) + 1(10 - a) = 6 + 4a = 26$ and $a = 5$. "a = 2.5" uses $a$ itself as the middle width, "a = 6" drops the last subinterval, and "a = 7" pairs $f(2)$ with the last width and $f(a)$ with the middle one.`,
      },
      {
        question: r`A table gives $k(0) = 7$, $k(1) = 3$, $k(2) = 6$, $k(5) = 4$ and $k(8) = 9$. What is the midpoint Riemann sum for $\int_0^8 k(x)\,dx$ using the two subintervals $[0, 2]$ and $[2, 8]$?`,
        options: [r`$28$`, r`$26$`, r`$30$`, r`$23$`],
        correctAnswer: 2,
        explanation: r`The midpoints are $x = 1$ and $x = 5$, and the widths are 2 and 6, so the sum is $3(2) + 4(6) = 6 + 24 = 30$. "28" assumes two equal widths of 4, "26" swaps the widths, and "23" uses the midpoints 1 and 5 as the widths.`,
      },
      {
        question: r`A room's temperature at $t = 0, 1, 4, 6$ hours is $40, 46, 50, 52$ degrees. Using a right Riemann sum on the table's three subintervals, what is the estimated average temperature for $0 \le t \le 6$?`,
        options: [r`$47$ degrees`, r`$50$ degrees`, r`$300$ degrees`, r`$93$ degrees`],
        correctAnswer: 1,
        explanation: r`The widths are 1, 3 and 2 hours, so the right sum is $46(1) + 50(3) + 52(2) = 300$, and dividing by the interval length 6 gives 50 degrees. "300 degrees" forgets to divide by 6, "93 degrees" uses the times 1, 4 and 6 as widths, and "47 degrees" just averages the four table values.`,
      },
    ],
  },
}
