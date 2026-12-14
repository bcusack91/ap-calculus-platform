// PENDING (Dec 2026 overhaul, W8b): written, validated and blind-solved, but NOT registered. This AP topic has no
// other card checks, so registering it would make the daily card check required for just these few cards. To go live:
// move this file to src/data/flashcard-checks/variants/ and run scripts/flashcard-checks/register.ts.
import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sequences-series-precalc`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`How is an arithmetic sequence related to a linear function?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A gym charges a sign-up fee plus the same fee each month, so the total paid forms an arithmetic sequence. The total is 95 dollars after month 3 and 220 dollars after month 8. What is the total after month 12, in dollars?`,
        options: [r`$380$`, r`$320$`, r`$330$`, r`$300$`],
        correctAnswer: 1,
        explanation: r`The common difference is $\frac{220 - 95}{8 - 3} = 25$ dollars per month, so month 12 is $220 + 4(25) = 320$. "380" scales 95 by 4 and "330" scales 220 by $\frac{12}{8}$, both treating the total as proportional to the month. "300" is $25 \times 12$, which leaves out the sign-up fee $a_0 = 20$.`,
      },
      {
        question: r`In a theater, row 5 has 26 seats and row 12 has 47 seats, and the number of seats grows by the same amount from each row to the next. How many seats are added per row?`,
        options: [r`$21$`, r`$3.5$`, r`$3$`, r`$7$`],
        correctAnswer: 2,
        explanation: r`The seat counts are an arithmetic sequence, so the slope is $\frac{47 - 26}{12 - 5} = \frac{21}{7} = 3$ seats per row. "21" is the total change with no division, "3.5" divides by 6 by counting the rows strictly between, and "7" is the number of steps, not the change per step.`,
      },
      {
        question: r`The arithmetic sequence $a_0, a_1, a_2, \dots$ is the linear function $f(x) = 4x - 9$ evaluated at whole numbers. Which list gives its first four terms?`,
        options: [
          r`$-5, -1, 3, 7, \dots$`,
          r`$4, -5, -14, -23, \dots$`,
          r`$-9, -36, -144, -576, \dots$`,
          r`$-9, -5, -1, 3, \dots$`,
        ],
        correctAnswer: 3,
        explanation: r`The intercept $-9$ is $a_0$ and the slope 4 is the common difference, so the terms are $-9, -5, -1, 3$. The list starting at $-5$ begins at $a_1$, the list starting at 4 swaps slope and intercept, and the list that multiplies by 4 treats the slope as a common ratio.`,
      },
      {
        question: r`The points $(2, 17)$ and $(7, 2)$ lie on the line $y = f(x)$, and the arithmetic sequence $a_n = f(n)$ uses that line. What is $a_{10}$?`,
        options: [r`$-7$`, r`$-10$`, r`$11$`, r`$-13$`],
        correctAnswer: 0,
        explanation: r`The common difference is the slope $\frac{2 - 17}{7 - 2} = -3$, so $a_{10} = a_7 + 3(-3) = 2 - 9 = -7$. "−10" takes 4 steps from $a_7$ instead of 3, "11" uses a slope of $+3$, and "−13" treats 17 as $a_0$ instead of $a_2$.`,
      },
      {
        question: r`A candle's height is measured once an hour and forms an arithmetic sequence: 18 cm after hour 2 and 12 cm after hour 5. What is the slope of the matching linear function, in millimeters per hour?`,
        options: [r`$-2$ mm per hour`, r`$-20$ mm per hour`, r`$-0.2$ mm per hour`, r`$-60$ mm per hour`],
        correctAnswer: 1,
        explanation: r`The slope is $\frac{12 - 18}{5 - 2} = -2$ cm per hour, and 1 cm = 10 mm, so it is $-20$ mm per hour. "−2 mm per hour" skips the unit conversion, "−0.2 mm per hour" converts the wrong way, and "−60 mm per hour" converts the total drop of 6 cm without dividing by 3 hours.`,
      },
      {
        question: r`A tree's height is recorded once a year and grows linearly: 7 m in year 3 and 9 m in year 8. If the pattern continues, how tall is it in year 13?`,
        options: [r`$19$ m`, r`$9.4$ m`, r`$11$ m`, r`$12.2$ m`],
        correctAnswer: 2,
        explanation: r`The heights are an arithmetic sequence: five years add 2 m, so the common difference is 0.4 m per year and year 13 gives $9 + 5(0.4) = 11$ m. "19 m" takes the difference as 2 m per year, "9.4 m" adds only one year, and "12.2 m" treats 7 m as the year-0 height and computes $7 + 13(0.4)$.`,
      },
    ],
  },
  [r`How is a geometric sequence related to an exponential function?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A video's daily views triple each day, and it had 450 views on day 2. Which exponential function $f$ gives the views $f(n)$ on day $n$?`,
        options: [r`$f(x) = 50 \cdot 3^x$`, r`$f(x) = 450 \cdot 3^x$`, r`$f(x) = 150 \cdot 3^x$`, r`$f(x) = 3 \cdot 50^x$`],
        correctAnswer: 0,
        explanation: r`The base is the common ratio 3, and the starting value is $f(0) = \frac{450}{3^2} = 50$, so $f(x) = 50 \cdot 3^x$. $450 \cdot 3^x$ uses day 2 as the starting value, $150 \cdot 3^x$ steps back only one day, and $3 \cdot 50^x$ swaps the base and the coefficient.`,
      },
      {
        question: r`A colony's population, in thousands, is counted each day and forms a geometric sequence: 24 on day 3 and 96 on day 5. If the pattern continues, what is it on day 8?`,
        options: [r`$204$`, r`$768$`, r`$384$`, r`$1536$`],
        correctAnswer: 1,
        explanation: r`Two steps multiply by $r^2 = \frac{96}{24} = 4$, so $r = 2$ and day 8 gives $96 \cdot 2^3 = 768$ thousand. "204" adds a common difference of 36 three times, as if the sequence were arithmetic, "384" stops at day 7, and "1536" goes on to day 9.`,
      },
      {
        question: r`A ball first bounces to 256 cm, and each bounce reaches 25% less height than the one before. Calling the first height $g_0$, what is $g_3$?`,
        options: [r`$64$ cm`, r`$4$ cm`, r`$108$ cm`, r`$144$ cm`],
        correctAnswer: 2,
        explanation: r`Losing 25% each time means a common ratio of 0.75, so $g_3 = 256 \cdot \left(\frac{3}{4}\right)^3 = 256 \cdot \frac{27}{64} = 108$ cm. "64 cm" subtracts 64 cm three times as if the sequence were arithmetic, "4 cm" uses 0.25 as the ratio, and "144 cm" is $g_2$.`,
      },
      {
        question: r`The terms $g_1 = -6$ and $g_4 = 162$ belong to a geometric sequence whose common ratio is negative. Working backward one step, what is $g_0$?`,
        options: [r`$-2$`, r`$18$`, r`$-3$`, r`$2$`],
        correctAnswer: 3,
        explanation: r`Three steps multiply by $r^3 = \frac{162}{-6} = -27$, so $r = -3$ and $g_0 = \frac{g_1}{r} = \frac{-6}{-3} = 2$. "−2" uses $r = 3$, "18" multiplies by $r$ instead of dividing to step backward, and "−3" is the common ratio itself.`,
      },
      {
        question: r`A decaying sample's count rate, measured once an hour, forms a geometric sequence: $4.0 \times 10^6$ counts per minute at hour 0 and $4.0 \times 10^4$ at hour 2. What is the count rate at hour 5?`,
        options: [r`$4.0 \times 10^{1}$`, r`$4.0 \times 10^{-4}$`, r`$4.0 \times 10^{2}$`, r`$4.0 \times 10^{11}$`],
        correctAnswer: 0,
        explanation: r`Two hours multiply by $r^2 = 10^{-2}$, so $r = 10^{-1}$ per hour and hour 5 gives $4.0 \times 10^6 \times 10^{-5} = 4.0 \times 10^{1}$. "4.0 × 10⁻⁴" uses $10^{-2}$ as the hourly ratio, "4.0 × 10²" stops at hour 4, and "4.0 × 10¹¹" multiplies by 10 each hour instead of dividing.`,
      },
      {
        question: r`A geometric sequence with positive terms follows $f(x) = 7 \cdot b^x$, and $\dfrac{g_6}{g_2} = 81$. What is $\dfrac{g_3}{g_1}$?`,
        options: [r`$3$`, r`$9$`, r`$27$`, r`$40.5$`],
        correctAnswer: 1,
        explanation: r`Four steps multiply by $b^4 = 81$, so $b = 3$, and two steps multiply by $b^2 = 9$; the 7 cancels in every ratio. "3" is the base alone, "27" takes three steps, and "40.5" halves 81 as if the change over steps added instead of multiplied.`,
      },
    ],
  },
}
