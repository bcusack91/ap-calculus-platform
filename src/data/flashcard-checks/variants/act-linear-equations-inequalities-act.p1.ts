import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-linear-equations-inequalities-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What are the four moves that solve any linear equation, such as $4(2x - 3) - 5 = 3x + 18$, and in what order?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Work $2(3x + 1) - 4 = 4x + 12$ through the four moves: distribute, combine, collect, divide. What is $x$?`,
        options: [r`$7$`, r`$7.5$`, r`$5$`, r`$1.4$`],
        correctAnswer: 0,
        explanation: r`Distribute: $6x + 2 - 4 = 4x + 12$. Combine: $6x - 2 = 4x + 12$. Collect, $2x = 14$, and divide: $x = 7$. The value 7.5 doubles only the $3x$, 5 moves the $-2$ across without changing its sign, and 1.4 adds $4x$ to the left side where it should be subtracted.`,
      },
      {
        question: r`Distributing first, then combining like terms, which number solves $4(x + 3) - x = 5x + 2$?`,
        options: [r`$0.5$`, r`$-5$`, r`$-7$`, r`$5$`],
        correctAnswer: 3,
        explanation: r`Distribute: $4x + 12 - x = 5x + 2$. Combine: $3x + 12 = 5x + 2$. Collect: $10 = 2x$, so $x = 5$. The value 0.5 multiplies only the $x$ by 4, $-7$ adds 12 to the right side where it should be subtracted, and $-5$ loses the sign in the last division.`,
      },
      {
        question: r`Clearing the decimal by distributing, what value of $x$ balances $0.5(6x - 4) + 3 = 2x + 11$?`,
        options: [r`$12$`, r`$10$`, r`$3$`, r`$2$`],
        correctAnswer: 1,
        explanation: r`Distribute: $3x - 2 + 3 = 2x + 11$, so $3x + 1 = 2x + 11$ and $x = 10$. The value 12 halves only the $6x$ and keeps the $-4$. The value 3 ignores the 0.5 altogether, and 2 adds $2x$ to the left side where it should be subtracted.`,
      },
      {
        question: r`Backsolving, a student substitutes each choice into $9 - 2(4 - x) = 5x - 26$. Which choice makes both sides equal?`,
        options: [r`$3$`, r`$6$`, r`$9$`, r`$12$`],
        correctAnswer: 2,
        explanation: r`With $x = 9$ the left side is $9 - 2(-5) = 19$ and the right side is $45 - 26 = 19$, so the sides match; solving confirms it, since $1 + 2x = 5x - 26$ gives $27 = 3x$. The other choices leave the sides unequal: 3 gives 7 and $-11$, 6 gives 13 and 4, and 12 gives 25 and 34.`,
      },
      {
        question: r`Which value of $x$ makes the two sides of $6 - (x + 4) = 3(x + 2)$ equal?`,
        options: [r`$1$`, r`$-1$`, r`$0$`, r`$2$`],
        correctAnswer: 1,
        explanation: r`Distribute both sides: $6 - x - 4 = 3x + 6$, so $2 - x = 3x + 6$, $-4 = 4x$ and $x = -1$. The value 1 writes $-(x + 4)$ as $-x + 4$, 0 writes $3(x + 2)$ as $3x + 2$, and 2 makes both of those mistakes.`,
      },
      {
        question: r`Two sets of parentheses appear in $3(2x - 5) - 2(x - 1) = 11$. After distributing both, what is $x$?`,
        options: [r`$7$`, r`$3.5$`, r`$3$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`Distribute: $6x - 15 - 2x + 2 = 11$. Combine: $4x - 13 = 11$, so $4x = 24$ and $x = 6$. The value 7 writes $-2(x - 1)$ as $-2x - 2$, 3.5 multiplies only the $2x$ by 3, and 3 combines $6x - 2x$ as $8x$.`,
      },
    ],
  },
  [r`Distribute the $-2$ in $7 - 2(x - 4)$. What does the expression become?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A negative sits in front of the parentheses in $20 - 4(x - 3) = 12$. What is $x$?`,
        options: [r`$-1$`, r`$3.75$`, r`$5$`, r`$1.25$`],
        correctAnswer: 2,
        explanation: r`The $-4$ multiplies both terms: $20 - 4x + 12 = 12$, so $32 - 4x = 12$, $-4x = -20$ and $x = 5$. Writing $-4x - 12$ gives $8 - 4x = 12$ and $-1$. Subtracting $20 - 4$ first gives $16(x - 3) = 12$ and 3.75, and multiplying only the $x$ gives $17 - 4x = 12$ and 1.25.`,
      },
      {
        question: r`Which expression is equivalent to $5 - 2(3 - 4x)$ once the parentheses are cleared?`,
        options: [r`$8x - 1$`, r`$-8x - 1$`, r`$9 - 12x$`, r`$-4x - 1$`],
        correctAnswer: 0,
        explanation: r`The $-2$ multiplies both terms: $-2 \cdot 3 = -6$ and $-2 \cdot (-4x) = +8x$, so $5 - 6 + 8x = 8x - 1$. $-8x - 1$ never carries the negative to the $-4x$. $-4x - 1$ multiplies only the 3, and $9 - 12x$ subtracts $5 - 2$ first.`,
      },
      {
        question: r`A student subtracts $(3x - 5)$ from $(7x + 2)$. What is the simplified result?`,
        options: [r`$4x - 3$`, r`$10x - 3$`, r`$10x + 7$`, r`$4x + 7$`],
        correctAnswer: 3,
        explanation: r`Subtracting the group means distributing $-1$ to both terms: $7x + 2 - 3x + 5 = 4x + 7$. $4x - 3$ subtracts the $3x$ but not the $-5$, so the negative never reached the 5. $10x - 3$ adds the $3x$ instead, and $10x + 7$ gets the constant right but adds the $x$-terms.`,
      },
      {
        question: r`Find the $x$ that satisfies $3 - 5(2 - x) = 3x + 5$, distributing with care.`,
        options: [r`$-1.5$`, r`$6$`, r`$-3$`, r`$-9$`],
        correctAnswer: 1,
        explanation: r`The $-5$ multiplies both terms: $3 - 10 + 5x = 3x + 5$, so $5x - 7 = 3x + 5$, $2x = 12$ and $x = 6$. Writing $-10 - 5x$ gives $-7 - 5x = 3x + 5$ and $-1.5$. Multiplying only the 2 gives $-7 - x = 3x + 5$ and $-3$, and subtracting $3 - 5$ first gives $-2(2 - x) = 3x + 5$ and $-9$.`,
      },
      {
        question: r`Leah simplifies $-3(2x - 7) + 4x$ and gets $-2x - 21$. What should the result have been?`,
        options: [r`$-2x + 21$`, r`$-10x + 21$`, r`$-2x - 7$`, r`$10x - 21$`],
        correctAnswer: 0,
        explanation: r`The $-3$ multiplies both terms, giving $-6x + 21$, and adding $4x$ gives $-2x + 21$. Leah's $-21$ treats $-3 \cdot (-7)$ as negative. $-2x - 7$ multiplies only the $2x$, $10x - 21$ distributes $+3$ instead of $-3$, and $-10x + 21$ subtracts the $4x$ instead of adding it.`,
      },
      {
        question: r`What is the value of $12 - 2(5 - x)$ when $x = -4$?`,
        options: [r`$10$`, r`$90$`, r`$-6$`, r`$6$`],
        correctAnswer: 2,
        explanation: r`Distribute: $12 - 10 + 2x = 2 + 2x$, and with $x = -4$ that is $2 - 8 = -6$ (directly: $12 - 2 \cdot 9 = -6$). The value 10 writes $-2(5 - x)$ as $-10 - 2x$, 6 multiplies only the 5 by $-2$, and 90 subtracts $12 - 2$ before multiplying.`,
      },
    ],
  },
  [r`You solve an equation and get $x = 6$, but the last line asks for the value of $5x$. What is the answer, and what is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`If $2(x + 3) = 22$, what is the value of $x + 3$?`,
        options: [r`$8$`, r`$11$`, r`$22$`, r`$16$`],
        correctAnswer: 1,
        explanation: r`Divide both sides by 2: $x + 3 = 11$, which is already the expression asked for (and $x = 8$). The choice 8 is $x$ itself, 22 is $2(x + 3)$, and 16 is $2x$.`,
      },
      {
        question: r`A puzzle states that $5n - 8 = 3n + 10$ and asks for the number $2n + 1$. What number answers the puzzle?`,
        options: [r`$9$`, r`$18$`, r`$19$`, r`$3$`],
        correctAnswer: 2,
        explanation: r`Collect terms: $2n = 18$, so $n = 9$ and $2n + 1 = 19$. The choice 9 is $n$, the value solved for rather than the one asked for, and 18 is $2n$ without the $+1$. Subtracting 8 from 10 gives $2n = 2$, $n = 1$ and 3.`,
      },
      {
        question: r`A rectangle's length is 5 cm more than its width $x$, and its perimeter is 50 cm. How long, in centimeters, is the rectangle?`,
        options: [r`$15$`, r`$10$`, r`$12.5$`, r`$25$`],
        correctAnswer: 0,
        explanation: r`The perimeter gives $2(x + 5) + 2x = 50$, so $4x + 10 = 50$ and $x = 10$. The question asks for the length, $x + 5 = 15$. The choice 10 is the width, 12.5 is $50 \div 4$ without the 10, and 25 is half the perimeter.`,
      },
      {
        question: r`If $4 - 3x = 19$, what does $x - 2$ equal?`,
        options: [r`$-5$`, r`$3$`, r`$-3$`, r`$-7$`],
        correctAnswer: 3,
        explanation: r`Subtract 4: $-3x = 15$, so $x = -5$ and $x - 2 = -7$. The choice $-5$ is $x$ itself, $-3$ adds 2 where the expression subtracts it, and 3 comes from $x = 5$, which loses the sign when dividing by $-3$.`,
      },
      {
        question: r`Two angles are supplementary, so their measures add to $180^{\circ}$. They measure $(3x + 10)^{\circ}$ and $(x + 30)^{\circ}$. What is the measure of the larger angle?`,
        options: [r`$35^{\circ}$`, r`$65^{\circ}$`, r`$115^{\circ}$`, r`$105^{\circ}$`],
        correctAnswer: 2,
        explanation: r`Add the measures: $4x + 40 = 180$, so $x = 35$, and the larger angle is $3(35) + 10 = 115^{\circ}$. $35^{\circ}$ is $x$, not an angle, $65^{\circ}$ is the smaller angle, and $105^{\circ}$ is $3x$ without the $+10$.`,
      },
      {
        question: r`If $\frac{x}{3} + 2 = 7$, what is the value of $\frac{x}{5}$?`,
        options: [r`$3$`, r`$15$`, r`$5$`, r`$5.4$`],
        correctAnswer: 0,
        explanation: r`Subtract 2: $\frac{x}{3} = 5$, so $x = 15$ and $\frac{x}{5} = 3$. The choice 15 is $x$ and 5 is $\frac{x}{3}$, the line before. Adding 2 instead gives $\frac{x}{3} = 9$, $x = 27$ and 5.4.`,
      },
    ],
  },
  [r`How do you clear the fractions in $\frac{x}{4} + \frac{x}{6} = 10$, and in $\frac{x + 3}{5} = \frac{x - 1}{3}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A hiker covers one third of a trail before lunch and one quarter of it after lunch, 14 km in all. With $\frac{x}{3} + \frac{x}{4} = 14$, how long is the trail?`,
        options: [r`2 km`, r`49 km`, r`168 km`, r`24 km`],
        correctAnswer: 3,
        explanation: r`Multiply every term by 12, the 14 too: $4x + 3x = 168$, so $7x = 168$ and $x = 24$ km. 2 km multiplies only the fractions and leaves $7x = 14$. 168 km stops before dividing by 7, and 49 km adds the fractions as $\frac{2x}{7}$.`,
      },
      {
        question: r`Multiplying through by the LCD, solve $\frac{2x}{5} - 1 = \frac{x}{2}$. What is $x$?`,
        options: [r`$-1$`, r`$-10$`, r`$10$`, r`$-5$`],
        correctAnswer: 1,
        explanation: r`The LCD is 10, and every term is multiplied: $4x - 10 = 5x$, so $x = -10$ (check: $-4 - 1 = -5$). Leaving the 1 unmultiplied gives $4x - 1 = 5x$ and $-1$. Multiplying the 1 by 5 only gives $-5$, and 10 loses the sign when collecting.`,
      },
      {
        question: r`Which $x$ makes the proportion $\frac{x + 1}{2} = \frac{2x - 3}{3}$ true?`,
        options: [r`$4$`, r`$2.75$`, r`$9$`, r`$3$`],
        correctAnswer: 2,
        explanation: r`Cross-multiply with parentheses: $3(x + 1) = 2(2x - 3)$, so $3x + 3 = 4x - 6$ and $x = 9$ (check: $\frac{10}{2} = 5 = \frac{15}{3}$). Dropping the parentheses gives $3x + 1 = 4x - 3$ and 4. Multiplying each numerator by its own denominator gives $2x + 2 = 6x - 9$ and 2.75, and 3 comes from collecting the constants as $-6 + 3$.`,
      },
      {
        question: r`Two-fifths of a number is 6 more than one-fourth of it: $\frac{2x}{5} = \frac{x}{4} + 6$. What is the number?`,
        options: [r`$40$`, r`$2$`, r`$120$`, r`$20$`],
        correctAnswer: 0,
        explanation: r`Multiply every term by 20: $8x = 5x + 120$, so $3x = 120$ and $x = 40$ (check: $16 = 10 + 6$). Leaving the 6 unmultiplied gives $3x = 6$ and 2. The value 120 stops before dividing by 3, and 20 is the LCD, not the number.`,
      },
      {
        question: r`Clear the fractions in $\frac{x - 4}{3} + 2 = \frac{x}{2}$. What value of $x$ results?`,
        options: [r`$-6$`, r`$8$`, r`$-4$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`Multiply every term by 6: $2(x - 4) + 12 = 3x$, so $2x - 8 + 12 = 3x$ and $x = 4$ (check: $0 + 2 = 2$). Leaving the 2 unmultiplied gives $2x - 6 = 3x$ and $-6$. Dropping the parentheses gives $2x - 4 + 12 = 3x$ and 8, and $-4$ loses the sign at the end.`,
      },
      {
        question: r`One hose fills a pool in 6 hours and another in 3 hours. Together they fill it in $x$ hours, where $\frac{x}{6} + \frac{x}{3} = 1$. What is $x$?`,
        options: [r`20 minutes`, r`2 hours`, r`4.5 hours`, r`9 hours`],
        correctAnswer: 1,
        explanation: r`Multiply every term by 6, the 1 too: $x + 2x = 6$, so $x = 2$ hours. Leaving the 1 unmultiplied gives $3x = 1$, a third of an hour or 20 minutes. 4.5 hours averages the two times and 9 hours adds them, but two hoses together must beat the faster one.`,
      },
    ],
  },
  [r`After distributing, an equation reads $ax + b = cx + d$. When does it have no solution, exactly one, or infinitely many?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The constant $k$ makes $3(2x - 4) + x = 7x + k$ true for every real $x$. What is $k$?`,
        options: [r`$-12$`, r`$-4$`, r`$12$`, r`$7$`],
        correctAnswer: 0,
        explanation: r`Simplify the left side: $6x - 12 + x = 7x - 12$. Infinitely many solutions need the same coefficients and the same constants, so $k = -12$. $-4$ forgets to multiply the 4 by 3, 12 drops the negative, and 7 matches the coefficient of $x$ rather than the constant.`,
      },
      {
        question: r`Simplify both sides of $4(x - 2) + 3 = 2(2x + 1) - 7$. How many solutions does the equation have?`,
        options: [r`No solution`, r`Only $x = 0$`, r`Infinitely many`, r`Only $x = 5$`],
        correctAnswer: 2,
        explanation: r`The left side is $4x - 5$ and the right side is $4x + 2 - 7 = 4x - 5$. The sides are identical, so every $x$ works. 'No solution' comes from writing $2(2x + 1)$ as $4x + 1$, which gives $-5 = -6$. Answering $x = 0$ or $x = 5$ treats the cancelling of $x$ as if it produced a value.`,
      },
      {
        question: r`Plan A costs 15 dollars plus 4 dollars a month. Plan B costs $4(m + 3)$ dollars for $m$ months. For how many months do the two plans cost the same?`,
        options: [r`For exactly 3 months`, r`For no number of months`, r`For exactly 12 months`, r`For every number of months`],
        correctAnswer: 1,
        explanation: r`Set the costs equal: $15 + 4m = 4m + 12$. The $m$-terms match and the constants differ, which leaves the false statement $15 = 12$, so the plans are never equal (Plan A always costs 3 dollars more). 'Exactly 3' is that difference, 'exactly 12' is Plan B's constant, and 'every number' would need equal constants too.`,
      },
      {
        question: r`In $2(kx - 3) = 8x + c$, the constants $k$ and $c$ are chosen so the equation has no solution. Which pair could they be?`,
        options: [r`$k = 4$ and $c = -6$`, r`$k = 8$ and $c = 6$`, r`$k = 2$ and $c = 1$`, r`$k = 4$ and $c = 6$`],
        correctAnswer: 3,
        explanation: r`Distribute: $2kx - 6 = 8x + c$. No solution needs equal $x$-coefficients, $2k = 8$ so $k = 4$, and different constants, $c \neq -6$; the pair $k = 4$, $c = 6$ leaves $-6 = 6$. With $c = -6$ the sides are identical (infinitely many solutions). $k = 8$ forgets to distribute the 2 to $kx$, and $k = 2$ gives different coefficients, so each of those has exactly one solution.`,
      },
      {
        question: r`For what value of $d$ is $\frac{1}{2}(8x - 6) = 4x + d$ an identity, true for all $x$?`,
        options: [r`$-3$`, r`$-6$`, r`$3$`, r`$-12$`],
        correctAnswer: 0,
        explanation: r`Distribute the $\frac{1}{2}$ to both terms: $4x - 3 = 4x + d$, so $d = -3$ makes the sides identical. $-6$ halves only the $8x$, 3 drops the negative, and $-12$ multiplies the $-6$ by 2 instead of halving it.`,
      },
      {
        question: r`Choose the constant $p$ so that every real number solves $5x - p(x + 2) = 3x - 4$.`,
        options: [r`$8$`, r`$-2$`, r`$2$`, r`$3$`],
        correctAnswer: 2,
        explanation: r`Distribute: $5x - px - 2p = 3x - 4$, so the left side is $(5 - p)x - 2p$. Matching coefficients needs $5 - p = 3$, so $p = 2$, and then the constants match too: $-2p = -4$. The value 8 adds 5 and 3, $-2$ has the sign reversed, and 3 copies the coefficient on the right.`,
      },
    ],
  },
  [r`Solve the perimeter formula $P = 2L + 2W$ for $W$. What is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Rearrange $y = \frac{3}{4}x - 6$ so that $x$ stands alone. Which expression equals $x$?`,
        options: [r`$\frac{4}{3}y + 6$`, r`$\frac{3}{4}(y + 6)$`, r`$\frac{4}{3}(y + 6)$`, r`$\frac{4}{3}(y - 6)$`],
        correctAnswer: 2,
        explanation: r`Add 6 first: $y + 6 = \frac{3}{4}x$. Then multiply the whole side by $\frac{4}{3}$: $x = \frac{4}{3}(y + 6)$ (check: $x = 8$ gives $y = 0$, and $\frac{4}{3}(6) = 8$). $\frac{4}{3}y + 6$ multiplies only one term, $\frac{3}{4}(y + 6)$ applies the fraction instead of undoing it, and $y - 6$ moves the 6 across without changing its sign.`,
      },
      {
        question: r`A pyramid's volume is $V = \frac{1}{3}Bh$. A pyramid has volume 60 cubic meters and base area 20 square meters. What is its height?`,
        options: [r`3 m`, r`1 m`, r`180 m`, r`9 m`],
        correctAnswer: 3,
        explanation: r`Substitute, then undo the fraction: $60 = \frac{1}{3}(20)h$, so $180 = 20h$ and $h = 9$ m. 3 m divides 60 by 20 and ignores the $\frac{1}{3}$, 1 m divides by 3 where it should multiply, and 180 m stops before dividing by the base area.`,
      },
      {
        question: r`An isosceles triangle has perimeter $P = 2s + b$, where $s$ is each leg and $b$ is the base. If $P = 31$ cm and $b = 9$ cm, how long is each leg?`,
        options: [r`11 cm`, r`22 cm`, r`6.5 cm`, r`20 cm`],
        correctAnswer: 0,
        explanation: r`Subtract the base, then divide the whole side by 2: $2s = 22$, so $s = 11$ cm. 22 cm stops before dividing, 6.5 cm divides only the 31 by 2 and then subtracts 9, and 20 cm adds the base where it should be subtracted.`,
      },
      {
        question: r`Acceleration is $a = \frac{v - u}{t}$. Which expression gives the final velocity $v$?`,
        options: [r`$at - u$`, r`$at + u$`, r`$\frac{a}{t} + u$`, r`$a(t + u)$`],
        correctAnswer: 1,
        explanation: r`Multiply both sides by $t$ to undo the fraction: $at = v - u$. Then add $u$: $v = at + u$. $at - u$ moves $u$ across without changing its sign, $\frac{a}{t} + u$ divides by $t$ where it should multiply, and $a(t + u)$ adds $u$ inside before multiplying.`,
      },
      {
        question: r`A bank pays $I = Prt$ on a deposit. Rearrange the formula to isolate the yearly rate $r$.`,
        options: [r`$IPt$`, r`$\frac{Pt}{I}$`, r`$I - Pt$`, r`$\frac{I}{Pt}$`],
        correctAnswer: 3,
        explanation: r`$r$ is multiplied by $P$ and by $t$, so divide both sides by $Pt$: $r = \frac{I}{Pt}$ (check: $P = 100$, $r = 0.05$ and $t = 2$ give $I = 10$, and $\frac{10}{200} = 0.05$). $IPt$ multiplies where it should divide, $\frac{Pt}{I}$ is the right answer upside down, and $I - Pt$ treats the multiplication as an addition.`,
      },
      {
        question: r`A group buys $n$ tickets at $p$ dollars each, plus a 5-dollar service charge per ticket and a flat 12-dollar booking fee, so $C = n(p + 5) + 12$. Which expression gives $p$?`,
        options: [r`$\frac{C - 17}{n}$`, r`$\frac{C - 12}{n} - 5$`, r`$\frac{C - 12}{n + 5}$`, r`$\frac{C}{n} - 17$`],
        correctAnswer: 1,
        explanation: r`Undo the steps in reverse order: subtract 12 to get $C - 12 = n(p + 5)$, divide the whole side by $n$ to get $\frac{C - 12}{n} = p + 5$, then subtract 5. $\frac{C - 17}{n}$ subtracts the 5 before dividing, so it charges the service fee only once, and $\frac{C}{n} - 17$ divides only the $C$. $\frac{C - 12}{n + 5}$ treats $n(p + 5)$ as if $p$ were multiplied by $n + 5$.`,
      },
    ],
  },
  [r`If $ax + 3 = bx + 11$, how do you solve for $x$ when it appears in two terms?`]: {
    kind: 'calc',
    more: [
      {
        question: r`For a constant $k \neq 3$, which expression gives the $x$ that solves $3x + 2 = kx + 9$?`,
        options: [r`$\frac{7}{k - 3}$`, r`$\frac{7}{3 - k}$`, r`$\frac{11}{3 - k}$`, r`$\frac{7}{3 + k}$`],
        correctAnswer: 1,
        explanation: r`Collect: $3x - kx = 9 - 2$. Factor: $x(3 - k) = 7$, so $x = \frac{7}{3 - k}$ (with $k = 2$: $3x + 2 = 2x + 9$ gives $x = 7$). $\frac{7}{k - 3}$ changes the sign of one side only, $\frac{11}{3 - k}$ adds 2 to 9 where it should subtract, and $3 + k$ underneath adds $kx$ where it should be subtracted.`,
      },
      {
        question: r`Plugging $x = 5$ into $ax + 6 = 2x + 21$ makes the two sides balance. Find the constant $a$.`,
        options: [r`$5$`, r`$3.4$`, r`$7.4$`, r`$3$`],
        correctAnswer: 0,
        explanation: r`Substitute $x = 5$: $5a + 6 = 10 + 21$, so $5a = 25$ and $a = 5$. (In general $x(a - 2) = 15$, so $a - 2 = 3$.) The value 3 stops at $a - 2$, 3.4 forgets to multiply the 2 by 5, and 7.4 adds the 6 to 31 where it should subtract.`,
      },
      {
        question: r`Rewrite $\frac{x}{x + 4} = m$, where $m \neq 1$, so that $x$ is isolated.`,
        options: [r`$\frac{4m}{m - 1}$`, r`$\frac{4}{1 - m}$`, r`$\frac{4m}{1 + m}$`, r`$\frac{4m}{1 - m}$`],
        correctAnswer: 3,
        explanation: r`Multiply by $x + 4$: $x = mx + 4m$. Collect: $x - mx = 4m$. Factor: $x(1 - m) = 4m$, so $x = \frac{4m}{1 - m}$ (with $m = \frac{1}{2}$, $x = 4$ and $\frac{4}{8} = \frac{1}{2}$). $\frac{4m}{m - 1}$ changes one side's sign, $\frac{4}{1 - m}$ multiplies only $x$ by $m$, and $1 + m$ adds $mx$ where it should be subtracted.`,
      },
      {
        question: r`The ribbon $T$ needed to wrap a gift box is $T = 2W + hW$, where $W$ is the box width. Which expression gives $W$ in terms of $T$ and $h$?`,
        options: [r`$\frac{T - h}{2}$`, r`$\frac{T}{2h}$`, r`$\frac{T}{2 + h}$`, r`$\frac{T - 2}{h}$`],
        correctAnswer: 2,
        explanation: r`$W$ appears in two terms, so factor it out: $T = W(2 + h)$, and divide: $W = \frac{T}{2 + h}$ (check: $W = 3$ and $h = 4$ give $T = 18$, and $\frac{18}{6} = 3$). $\frac{T - h}{2}$ and $\frac{T - 2}{h}$ each treat one product as an addition. $\frac{T}{2h}$ multiplies the two coefficients where they should be added.`,
      },
      {
        question: r`A formula reads $3r - a = br + 2a$, with $b \neq 3$. Which expression gives $r$ by itself?`,
        options: [r`$\frac{3a}{3 - b}$`, r`$\frac{a}{3 - b}$`, r`$\frac{3a}{3 + b}$`, r`$\frac{3a}{b - 3}$`],
        correctAnswer: 0,
        explanation: r`Collect the $r$-terms on the left and the $a$-terms on the right: $3r - br = 2a + a = 3a$. Factor: $r(3 - b) = 3a$, so $r = \frac{3a}{3 - b}$. $\frac{a}{3 - b}$ moves the $-a$ across without changing its sign, $3 + b$ adds $br$ where it should be subtracted, and $\frac{3a}{b - 3}$ changes the sign of one side only.`,
      },
      {
        question: r`Bea starts 6 miles ahead and walks at 3 miles per hour. Cal starts behind and bikes at $v$ miles per hour, with $v > 3$. Cal catches Bea after $t$ hours, where $6 + 3t = vt$. Which expression gives $t$?`,
        options: [r`$\frac{6}{v + 3}$`, r`$\frac{6}{3 - v}$`, r`$\frac{9}{v}$`, r`$\frac{6}{v - 3}$`],
        correctAnswer: 3,
        explanation: r`Collect the $t$-terms: $vt - 3t = 6$. Factor: $t(v - 3) = 6$, so $t = \frac{6}{v - 3}$ (with $v = 9$, Cal gains 6 miles an hour and needs 1 hour). $\frac{6}{3 - v}$ changes one side's sign and is negative for $v > 3$. $\frac{6}{v + 3}$ adds the speeds, and $\frac{9}{v}$ adds 6 and $3t$ as if they were like terms.`,
      },
    ],
  },
  [r`Solve $5 - 3x \le 17$. When does the inequality sign reverse?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What are all the values of $x$ for which $-\frac{x}{2} + 3 \ge 7$?`,
        options: [r`$x \ge -8$`, r`$x \le -20$`, r`$x \ge 8$`, r`$x \le -8$`],
        correctAnswer: 3,
        explanation: r`Subtract 3: $-\frac{x}{2} \ge 4$. Multiplying by $-2$ reverses the sign: $x \le -8$ (test $x = -10$: $5 + 3 = 8 \ge 7$). $x \ge -8$ forgets the reversal, $x \ge 8$ drops both the negative and the reversal, and $x \le -20$ adds 3 to 7 where it should subtract.`,
      },
      {
        question: r`A weather balloon reads $68 - 4h$ degrees at a height of $h$ kilometers. At what heights is the reading below 20 degrees?`,
        options: [r`$h < 12$`, r`$h > 12$`, r`$h > 22$`, r`$h < 22$`],
        correctAnswer: 1,
        explanation: r`Solve $68 - 4h < 20$: subtract 68 to get $-4h < -48$, then divide by $-4$ and reverse the sign: $h > 12$. That fits the story, since the air gets colder as the balloon rises. $h < 12$ forgets the reversal, and both choices with 22 add 68 and 20 where they should subtract.`,
      },
      {
        question: r`Which inequality is the solution of $3(x - 2) \le 5x + 4$?`,
        options: [r`$x \le -5$`, r`$x \ge -3$`, r`$x \ge -5$`, r`$x \ge 5$`],
        correctAnswer: 2,
        explanation: r`Distribute: $3x - 6 \le 5x + 4$. Collect: $-2x \le 10$, and dividing by $-2$ reverses the sign: $x \ge -5$ (test $x = 0$: $-6 \le 4$ is true). $x \le -5$ forgets the reversal, $x \ge 5$ loses the negative, and $x \ge -3$ multiplies only the $x$ by 3.`,
      },
      {
        question: r`Of these numbers, which one makes $4 - 5x > 19$ a true statement?`,
        options: [r`$-4$`, r`$-3$`, r`$-2$`, r`$3$`],
        correctAnswer: 0,
        explanation: r`Solve: $-5x > 15$, and dividing by $-5$ reverses the sign, so $x < -3$. Only $-4$ is less than $-3$: $4 + 20 = 24 > 19$. $-3$ is the endpoint, which a strict sign leaves out ($19 > 19$ is false), and $-2$ and 3 fit the unreversed $x > -3$.`,
      },
      {
        question: r`A student divides both sides of $-6x \le 42$ by $-6$. Which result, with its reason, is right?`,
        options: [r`$x \le -7$; no reversal is needed`, r`$x \le 7$; the negatives cancel`, r`$x \ge -7$; the sign must reverse`, r`$x \ge 7$; the sign must reverse`],
        correctAnswer: 2,
        explanation: r`Dividing by a negative number reverses the inequality: $-6x \le 42$ becomes $x \ge -7$ (test $x = 0$: $0 \le 42$ is true, and 0 is at least $-7$). Keeping $\le$ ignores the rule, and both choices with 7 lose the negative in $42 \div (-6) = -7$.`,
      },
      {
        question: r`A phone at 90% charge loses 6% per hour of streaming. For which numbers of hours $h$ is the charge still at least 30%?`,
        options: [r`$h \ge 10$`, r`$h \le 10$`, r`$h \le 20$`, r`$h \le 15$`],
        correctAnswer: 1,
        explanation: r`Write $90 - 6h \ge 30$, so $-6h \ge -60$, and dividing by $-6$ reverses the sign: $h \le 10$. $h \ge 10$ forgets the reversal, $h \le 20$ adds 30 to 90 where it should subtract, and $h \le 15$ divides 90 by 6 and ignores the 30.`,
      },
    ],
  },
  [r`How do you graph $x \ge -4$ on a number line, and which words signal $\le$ and $\ge$?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A number line shows an open circle at 60 with shading to the left. Which description of a speed $s$ matches this graph?`,
        options: [r`The speed is at most 60`, r`The speed is more than 60`, r`The speed is less than 60`, r`The speed is at least 60`],
        correctAnswer: 2,
        explanation: r`An open circle leaves 60 out, and shading to the left means smaller values, so the graph is $s < 60$: 'less than 60'. 'At most 60' would need a closed circle, since it allows 60 itself. 'More than' and 'at least' shade to the right.`,
      },
      {
        question: r`A league rule allows no more than 12 players $p$ on a team's roster. Which inequality and graph match the rule?`,
        options: [r`$p \le 12$: closed circle, shaded left`, r`$p < 12$: open circle, shaded left`, r`$p \ge 12$: closed circle, shaded right`, r`$p > 12$: open circle, shaded right`],
        correctAnswer: 0,
        explanation: r`'No more than 12' allows 12 itself and everything below, so $p \le 12$, drawn with a closed circle at 12 and shading to the left. $p < 12$ would ban a roster of exactly 12. The two choices shaded right describe rosters of at least or more than 12, the opposite of the rule.`,
      },
    ],
  },
  [r`A garage charges 6 dollars to enter plus 2.50 dollars per hour, and Kai has 30 dollars. Solving gives $h \le 9.6$. What is the greatest whole number of hours?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Omar's taxi ride costs 3 dollars at pickup and 2.50 dollars for every mile. With 40 dollars, how many whole miles can Omar ride, at most?`,
        options: [r`$14$`, r`$15$`, r`$16$`, r`$17$`],
        correctAnswer: 0,
        explanation: r`Write $3 + 2.5m \le 40$, so $2.5m \le 37$ and $m \le 14.8$. Round down to 14: a 15th mile would bring the fare to 40.50 dollars. 16 divides 40 by 2.50 without the pickup charge, and 17 adds the 3 dollars to the budget.`,
      },
      {
        question: r`A club has raised 150 dollars and needs at least 500. It sells candles for 8 dollars each. What is the least number of candles it must sell?`,
        options: [r`$43$`, r`$63$`, r`$82$`, r`$44$`],
        correctAnswer: 3,
        explanation: r`Write $150 + 8c \ge 500$, so $8c \ge 350$ and $c \ge 43.75$. For a least number, round UP to 44: 43 candles would bring the total to only 494 dollars. 63 ignores the 150 already raised ($500 \div 8$, rounded up), and 82 adds the 150 to the goal.`,
      },
      {
        question: r`A phone plan charges 12 dollars a month plus 0.15 dollars per text. Jun's monthly bill must not go over 30 dollars. What is the greatest number of texts Jun can send?`,
        options: [r`$119$`, r`$120$`, r`$200$`, r`$280$`],
        correctAnswer: 1,
        explanation: r`Write $12 + 0.15t \le 30$, so $0.15t \le 18$ and $t \le 120$ exactly. 'Must not go over' allows the limit itself, so 120 texts (a bill of exactly 30 dollars) is fine and there is nothing to round. 119 steps down when no rounding was needed, 200 ignores the monthly charge, and 280 adds it to the limit.`,
      },
      {
        question: r`A library copier takes 2.40 dollars to unlock for the day, then 6 cents a page. Ana has 5 dollars. How many pages can Ana copy, at most?`,
        options: [r`$44$`, r`$83$`, r`$43$`, r`$123$`],
        correctAnswer: 2,
        explanation: r`Work in dollars: 6 cents is 0.06 dollars, so $2.40 + 0.06p \le 5$ gives $0.06p \le 2.60$ and $p \le 43.3$. Round down to 43: 44 pages would cost 5.04 dollars. 83 ignores the unlock fee, and 123 adds the fee to the budget.`,
      },
      {
        question: r`A one-day van rental costs 30 dollars plus 0.40 dollars per mile. The budget for the day is 75 dollars. What is the greatest whole number of miles that fits?`,
        options: [r`$113$`, r`$112$`, r`$187$`, r`$262$`],
        correctAnswer: 1,
        explanation: r`Write $30 + 0.4m \le 75$, so $0.4m \le 45$ and $m \le 112.5$. Round down to 112: 113 miles would cost 75.20 dollars. 187 divides 75 by 0.40 without the daily charge, and 262 adds the charge to the budget.`,
      },
      {
        question: r`A trampoline park charges a 9-dollar entry fee plus 4.50 dollars per half hour. Jada has 60 dollars. What is the greatest whole number of hours Jada can stay?`,
        options: [r`$6$`, r`$11$`, r`$13$`, r`$5$`],
        correctAnswer: 3,
        explanation: r`An hour is two half hours and costs 9 dollars, so $9 + 9h \le 60$, $9h \le 51$ and $h \le 5.67$. Round down to 5 hours: 6 hours would cost 63 dollars. 11 counts half hours, not hours, and 13 divides 60 by 4.50, ignoring both the fee and the unit.`,
      },
    ],
  },
  [r`What are the solutions of $2|x - 3| - 4 = 10$, and what must you do before splitting into two cases?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Add together both values of $x$ that satisfy $4|x - 2| + 3 = 23$. What total results?`,
        options: [r`$7$`, r`$4$`, r`$2.5$`, r`$10$`],
        correctAnswer: 1,
        explanation: r`Isolate first: $4|x - 2| = 20$, so $|x - 2| = 5$. Then $x = 7$ or $x = -3$, and the total is 4. 7 uses only the first case, 10 drops the negative sign on $-3$, and 2.5 comes from splitting before isolating: $4(x - 2) + 3 = -23$ gives $-4.5$, and $7 + (-4.5) = 2.5$.`,
      },
      {
        question: r`What is the positive solution of $\frac{|x + 3|}{2} - 1 = 4$?`,
        options: [r`$2$`, r`$5$`, r`$7$`, r`$13$`],
        correctAnswer: 2,
        explanation: r`Isolate the absolute value: add 1 to get $\frac{|x + 3|}{2} = 5$, then multiply by 2 to get $|x + 3| = 10$. So $x + 3 = 10$ gives $x = 7$ (the other case gives $-13$). 2 skips the multiplication by 2, 5 skips adding the 1, and 13 drops the sign of $-13$.`,
      },
      {
        question: r`Which pair of values solves $10 - 2|x + 4| = 4$?`,
        options: [r`$x = -1$ or $x = -7$`, r`$x = 1$ or $x = 7$`, r`$x = 3$ or $x = -11$`, r`$x = -1$ only`],
        correctAnswer: 0,
        explanation: r`Isolate the absolute value: $-2|x + 4| = -6$, so $|x + 4| = 3$. Then $x + 4 = 3$ gives $-1$ and $x + 4 = -3$ gives $-7$. The pair 3 and $-11$ adds 4 to 10 and gets $|x + 4| = 7$. The pair 1 and 7 solves $|x - 4| = 3$, and '$-1$ only' stops after one case.`,
      },
      {
        question: r`A gauge reading $r$ satisfies $3|r - 50| = 12$. Which readings are possible?`,
        options: [r`$r = 38$ or $r = 62$`, r`$r = 54$ only`, r`$r = -4$ or $r = 4$`, r`$r = 46$ or $r = 54$`],
        correctAnswer: 3,
        explanation: r`Divide by 3 to isolate: $|r - 50| = 4$, so $r - 50 = 4$ or $r - 50 = -4$, giving 54 or 46. The pair 38 and 62 skips the division by 3, '54 only' stops after one case, and $\pm 4$ are the values of $r - 50$, not of $r$.`,
      },
      {
        question: r`The two solutions of $5|2x - 1| - 7 = 38$ are how far apart on the number line?`,
        options: [r`$1$`, r`$18$`, r`$9$`, r`$45$`],
        correctAnswer: 2,
        explanation: r`Isolate: $5|2x - 1| = 45$, so $|2x - 1| = 9$. Then $2x = 10$ gives $x = 5$ and $2x = -8$ gives $x = -4$, which are $5 - (-4) = 9$ apart. 1 adds the solutions instead, 18 is the gap between the values of $2x$, and 45 skips the division by 5.`,
      },
      {
        question: r`Which pair lists all solutions of $|0.5x + 2| + 6 = 9$?`,
        options: [r`$x = 2$ or $x = -10$`, r`$x = 2$ or $x = -2$`, r`$x = 14$ or $x = -22$`, r`$x = 0.5$ or $x = -2.5$`],
        correctAnswer: 0,
        explanation: r`Subtract 6 first: $|0.5x + 2| = 3$. Then $0.5x = 1$ gives $x = 2$ and $0.5x = -5$ gives $x = -10$. The pair 14 and $-22$ skips the subtraction of 6, the pair 0.5 and $-2.5$ multiplies by 0.5 where it should divide, and 2 and $-2$ puts a sign on the first answer without solving the second case.`,
      },
    ],
  },
  [r`After isolating, an absolute value equals a positive number, 0, or a negative number. How many solutions does each case have?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Only one of these absolute value equations is satisfied by a single value of $x$. Which one?`,
        options: [r`$|x - 2| + 5 = 3$`, r`$|x - 2| - 5 = 3$`, r`$2|x| + 1 = 9$`, r`$|x - 2| + 5 = 5$`],
        correctAnswer: 3,
        explanation: r`Isolate each absolute value. $|x - 2| + 5 = 5$ gives $|x - 2| = 0$, so $x = 2$ is its only solution. $|x - 2| + 5 = 3$ gives $-2$, so it has none, while $|x - 2| - 5 = 3$ gives 8 and $2|x| + 1 = 9$ gives $|x| = 4$, two solutions each.`,
      },
      {
        question: r`Picture $|x - 4|$ isolated on one side of $|x - 4| + k = 6$. Which condition on the constant $k$ leaves the equation with no solution at all?`,
        options: [r`$k < 6$`, r`$k > 6$`, r`$k = 6$`, r`$k < -6$`],
        correctAnswer: 1,
        explanation: r`Isolating gives $|x - 4| = 6 - k$. There is no solution when the right side is negative, which happens when $k > 6$. $k < 6$ makes the right side positive (two solutions), and $k = 6$ makes it 0 (one solution). $k < -6$ makes the right side larger than 12, still positive.`,
      },
    ],
  },
  [r`Why must you check both case answers of $|x + 3| = 2x$ in the original equation?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the sum of every value that truly solves $|2x - 1| = x + 4$?`,
        options: [r`$5$`, r`$-1$`, r`$4$`, r`$6$`],
        correctAnswer: 2,
        explanation: r`Case 1, $2x - 1 = x + 4$, gives $x = 5$, and $|9| = 9 = 5 + 4$ checks. Case 2, $2x - 1 = -(x + 4)$, gives $3x = -3$ and $x = -1$, and $|-3| = 3 = -1 + 4$ also checks, so the sum is 4. 5 throws out $-1$ by habit without checking, $-1$ throws out 5, and 6 drops the sign of $-1$.`,
      },
      {
        question: r`Solving $|x - 5| = 2x + 2$ by cases gives two candidates. Which candidate fails the check in the original equation?`,
        options: [r`$x = -7$`, r`$x = 1$`, r`Neither one`, r`Both of them`],
        correctAnswer: 0,
        explanation: r`Case 1, $x - 5 = 2x + 2$, gives $x = -7$, but then the right side is $2(-7) + 2 = -12$, which an absolute value cannot equal. Case 2, $x - 5 = -(2x + 2)$, gives $x = 1$, and $|-4| = 4 = 2 + 2$ checks. So only $x = -7$ is extraneous; 'neither one' skips the check and 'both of them' misses that $x = 1$ works.`,
      },
      {
        question: r`A number's distance from 12 on the number line equals 3 times the number: $|x - 12| = 3x$. Which set holds every such number?`,
        options: [r`$\{-6, 3\}$`, r`$\{-6\}$`, r`$\{-3, 3\}$`, r`$\{3\}$`],
        correctAnswer: 3,
        explanation: r`Case 1, $x - 12 = 3x$, gives $x = -6$, but $3(-6) = -18$ is negative, so it is extraneous. Case 2, $x - 12 = -3x$, gives $x = 3$, and $|-9| = 9 = 3(3)$ checks. $\{-6, 3\}$ skips the check, $\{-6\}$ keeps the wrong case, and $\{-3, 3\}$ assumes the solutions are opposites.`,
      },
      {
        question: r`Only one number survives the check in $|x + 9| = 2x + 3$. Which is it?`,
        options: [r`$-4$`, r`$6$`, r`$4$`, r`$-2$`],
        correctAnswer: 1,
        explanation: r`Case 1, $x + 9 = 2x + 3$, gives $x = 6$, and $|15| = 15 = 2(6) + 3$ checks. Case 2, $x + 9 = -2x - 3$, gives $x = -4$, but the right side would be $-5$, so $-4$ is extraneous. 4 drops that sign, and $-2$ comes from writing $-(2x + 3)$ as $-2x + 3$.`,
      },
      {
        question: r`Test both case answers of $|2x + 3| = 9 - x$ in the original equation. What is the solution set?`,
        options: [r`$\{-12, 2\}$`, r`$\{2\}$`, r`$\{-12\}$`, r`$\{-2, 2\}$`],
        correctAnswer: 0,
        explanation: r`Case 1, $2x + 3 = 9 - x$, gives $x = 2$, and $|7| = 7 = 9 - 2$ checks. Case 2, $2x + 3 = -(9 - x)$, gives $x = -12$, and $|-21| = 21 = 9 + 12$ also checks, because the right side stays positive. The check can keep both answers: $\{2\}$ and $\{-12\}$ each throw out a valid solution, and $\{-2, 2\}$ assumes opposites.`,
      },
      {
        question: r`Which value of $x$ makes $|x - 3| = -2x$ true?`,
        options: [r`$1$`, r`$3$`, r`$-3$`, r`$-1$`],
        correctAnswer: 2,
        explanation: r`Case 1, $x - 3 = -2x$, gives $x = 1$, but the right side would be $-2$, so 1 is extraneous. Case 2, $x - 3 = 2x$, gives $x = -3$, and $|-6| = 6 = -2(-3)$ checks. 3 and $-1$ drop the signs of $-3$ and 1.`,
      },
    ],
  },
  [r`Solve the compound inequality $-5 < 2x + 1 \le 9$. What happens to the signs if you divide by a negative?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Count the integers $x$ for which $-7 \le 4x + 1 < 13$ holds.`,
        options: [r`$5$`, r`$6$`, r`$4$`, r`$20$`],
        correctAnswer: 0,
        explanation: r`Subtract 1 from all three parts: $-8 \le 4x < 12$. Divide all three by 4: $-2 \le x < 3$, which holds $-2, -1, 0, 1, 2$, five integers. 6 counts 3, which the strict sign leaves out, and 4 leaves out $-2$, which is included. 20 counts the integers from $-8$ to 11 before dividing by 4.`,
      },
      {
        question: r`A lab keeps a room between 50 and 77 degrees Fahrenheit, inclusive: $50 \le \frac{9}{5}C + 32 \le 77$. Which range of Celsius readings $C$ does that allow?`,
        options: [r`$18 \le C \le 45$`, r`$10 \le C \le 25$`, r`$32.4 \le C \le 81$`, r`$10 \le C \le 77$`],
        correctAnswer: 1,
        explanation: r`Subtract 32 from all three parts: $18 \le \frac{9}{5}C \le 45$. Multiply all three by $\frac{5}{9}$: $10 \le C \le 25$. $18 \le C \le 45$ stops before undoing the fraction, $32.4 \le C \le 81$ multiplies by $\frac{9}{5}$ instead of its reciprocal, and $10 \le C \le 77$ works on only the left part.`,
      },
      {
        question: r`Which describes every $x$ for which $1 < \frac{6 - x}{2} \le 4$?`,
        options: [r`$-2 < x \le 4$`, r`$-4 < x \le 2$`, r`$2 \le x < 5$`, r`$-2 \le x < 4$`],
        correctAnswer: 3,
        explanation: r`Multiply all three parts by 2: $2 < 6 - x \le 8$. Subtract 6: $-4 < -x \le 2$. Multiply by $-1$ and reverse both signs: $4 > x \ge -2$, so $-2 \le x < 4$. $-2 < x \le 4$ leaves each symbol on its old end, $-4 < x \le 2$ drops the negative without reversing, and $2 \le x < 5$ forgets to multiply the outer parts by 2.`,
      },
      {
        question: r`A taxi fare is $5 + 2m$ dollars for $m$ miles. Rides that cost from 15 to 31 dollars, inclusive, cover what distances?`,
        options: [r`$10 \le m \le 26$`, r`$7.5 \le m \le 15.5$`, r`$5 \le m \le 13$`, r`$10 \le m \le 18$`],
        correctAnswer: 2,
        explanation: r`Write $15 \le 5 + 2m \le 31$ and subtract 5 from all three parts: $10 \le 2m \le 26$. Divide all three by 2: $5 \le m \le 13$. $10 \le m \le 26$ stops before dividing, $7.5 \le m \le 15.5$ divides without subtracting the 5, and $10 \le m \le 18$ adds 5 where it should subtract.`,
      },
      {
        question: r`Among the integers that make $-12 < 3 - 5x \le 18$ true, which is the largest?`,
        options: [r`$3$`, r`$-3$`, r`$-2$`, r`$2$`],
        correctAnswer: 3,
        explanation: r`Subtract 3 from all three parts: $-15 < -5x \le 15$. Divide by $-5$ and reverse both signs: $3 > x \ge -3$, so $-3 \le x < 3$ and the largest integer is 2. 3 comes from leaving the symbols on their old ends ($-3 < x \le 3$), which would also make $-2$ the smallest. $-3$ is the least integer in the set, not the largest.`,
      },
      {
        question: r`Which interval gives every solution of $-2 \le \frac{x}{3} - 1 < 1$?`,
        options: [r`$-9 \le x < 0$`, r`$-3 \le x < 6$`, r`$-1 \le x < 2$`, r`$-3 < x \le 6$`],
        correctAnswer: 1,
        explanation: r`Add 1 to all three parts: $-1 \le \frac{x}{3} < 2$. Multiply all three by 3: $-3 \le x < 6$. $-9 \le x < 0$ subtracts 1 where it should add, $-1 \le x < 2$ stops before multiplying by 3, and $-3 < x \le 6$ swaps which end is included.`,
      },
    ],
  },
  [r`Rewrite $|x - 4| \le 3$ and $|2x + 1| > 5$ without absolute value bars.`]: {
    kind: 'calc',
    more: [
      {
        question: r`List every integer that makes $|2x - 1| \le 7$ true. How long is the list?`,
        options: [r`$7$`, r`$6$`, r`$15$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`'Less than or equal' means between: $-7 \le 2x - 1 \le 7$, so $-6 \le 2x \le 8$ and $-3 \le x \le 4$. The list is $-3$ through 4, eight integers. 7 subtracts the endpoints instead of counting them, 6 leaves out both endpoints as if the sign were strict, and 15 counts the values of $2x - 1$ from $-7$ to 7.`,
      },
      {
        question: r`Without the bars, what does $|5 - x| \ge 2$ say about $x$?`,
        options: [r`$3 \le x \le 7$`, r`$x \le -7$ or $x \ge -3$`, r`$x \le 3$ or $x \ge 7$`, r`$x \ge 3$ or $x \le 7$`],
        correctAnswer: 2,
        explanation: r`'Greater than or equal' means two outside pieces: $5 - x \ge 2$ gives $x \le 3$, and $5 - x \le -2$ gives $x \ge 7$. $3 \le x \le 7$ is the 'between' form, which belongs to $|5 - x| \le 2$. '$x \ge 3$ or $x \le 7$' includes every number, and the pair with $-7$ and $-3$ treats $5 - x$ as $x + 5$.`,
      },
      {
        question: r`Which inequality has a number-line graph made of two rays pointing away from each other, with a gap between them?`,
        options: [r`$|x - 1| > 4$`, r`$|x - 1| < 4$`, r`$|x - 1| \le 4$`, r`$-4 < x - 1 < 4$`],
        correctAnswer: 0,
        explanation: r`A 'greater than' absolute value splits into two outside pieces: $|x - 1| > 4$ means $x < -3$ or $x > 5$, two rays with a gap from $-3$ to 5. $|x - 1| < 4$ and $|x - 1| \le 4$ are 'between' forms, a single segment. $-4 < x - 1 < 4$ is that same segment written as a chain.`,
      },
      {
        question: r`Of the 21 integers from $-10$ to 10, inclusive, how many fail the inequality $|x| > 3$?`,
        options: [r`$5$`, r`$7$`, r`$14$`, r`$6$`],
        correctAnswer: 1,
        explanation: r`The integers that fail $|x| > 3$ are those with $|x| \le 3$: $-3$ through 3, which is 7 of them. 14 counts the integers that pass, 6 subtracts $3 - (-3)$ instead of counting, and 5 also drops $-3$ and 3, which fail $|x| > 3$ because $3 > 3$ is false.`,
      },
      {
        question: r`Which of these $x$-values keeps $|3x + 6|$ at or below 9?`,
        options: [r`$-6$`, r`$2$`, r`$-5$`, r`$3$`],
        correctAnswer: 2,
        explanation: r`'Less than or equal' means between: $-9 \le 3x + 6 \le 9$, so $-15 \le 3x \le 3$ and $-5 \le x \le 1$. Only $-5$ is in that interval, as an included endpoint: $|-15 + 6| = 9$. The values $-6$, 2 and 3 lie outside, where $|3x + 6|$ is 12, 12 and 15.`,
      },
      {
        question: r`What are all the solutions of $|x - 2| > 6$, written without bars?`,
        options: [r`$x < -4$ or $x > 8$`, r`$-4 < x < 8$`, r`$x < -8$ or $x > 4$`, r`$x < -6$ or $x > 6$`],
        correctAnswer: 0,
        explanation: r`Two outside pieces: $x - 2 > 6$ gives $x > 8$, and $x - 2 < -6$ gives $x < -4$. $-4 < x < 8$ is the 'between' set, which solves $|x - 2| < 6$. The pair with $-8$ and 4 solves $|x + 2| > 6$, and the pair with $\pm 6$ ignores the 2.`,
      },
    ],
  },
  [r`A scale accepts packages from 12 to 20 ounces, inclusive. How do you write the accepted weights $w$ as an absolute value inequality?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Pool water is safe when its pH, $p$, lies from 6.5 to 8.5 with both ends allowed. Which absolute value inequality captures the safe readings?`,
        options: [r`$|p - 1| \le 7.5$`, r`$|p - 7.5| \le 1$`, r`$|p - 7.5| \le 2$`, r`$|p - 6.5| \le 2$`],
        correctAnswer: 1,
        explanation: r`The center is the midpoint, $\frac{6.5 + 8.5}{2} = 7.5$, and the distance is half the width, $\frac{8.5 - 6.5}{2} = 1$, so $|p - 7.5| \le 1$. Using the full width 2 allows 5.5 to 9.5. Centering at 6.5 allows 4.5 to 8.5, and $|p - 1| \le 7.5$ swaps the center and the distance.`,
      },
      {
        question: r`A machined bolt passes only if its length $L$, in millimeters, satisfies $|L - 40| \le 0.5$. What is the longest bolt that passes?`,
        options: [r`40.5 mm`, r`41 mm`, r`39.5 mm`, r`40.25 mm`],
        correctAnswer: 0,
        explanation: r`$|L - 40| \le 0.5$ means $L$ is within 0.5 mm of 40, so $39.5 \le L \le 40.5$ and the longest is 40.5 mm. 39.5 mm is the shortest bolt that passes. 41 mm adds the full width of the range, 1 mm, instead of half of it, and 40.25 mm halves the 0.5 again.`,
      },
      {
        question: r`A shipper rejects any box that is more than 3 kg away from 15 kg. Which inequality describes the weights $w$ of rejected boxes?`,
        options: [r`$|w - 15| < 3$`, r`$|w - 3| > 15$`, r`$|w - 15| > 3$`, r`$|w - 15| > 6$`],
        correctAnswer: 2,
        explanation: r`'More than 3 kg away from 15' is a distance greater than 3 from the center 15: $|w - 15| > 3$, which means $w < 12$ or $w > 18$. $|w - 15| < 3$ describes the boxes that are accepted. $|w - 3| > 15$ swaps the center and the distance, and 6 doubles the allowed distance.`,
      },
      {
        question: r`A vaccine is kept in a fridge set to hold it from 2 to 8 degrees Celsius, inclusive. Using its storage temperature $t$, which absolute value statement matches?`,
        options: [r`$|t - 3| \le 5$`, r`$|t - 2| \le 6$`, r`$|t - 5| \le 6$`, r`$|t - 5| \le 3$`],
        correctAnswer: 3,
        explanation: r`The center is $\frac{2 + 8}{2} = 5$ and the distance is $\frac{8 - 2}{2} = 3$, so $|t - 5| \le 3$ (check: $|8 - 5| = 3$). $|t - 5| \le 6$ uses the full width, which allows $-1$ to 11. $|t - 2| \le 6$ centers at an endpoint, and $|t - 3| \le 5$ swaps the center and the distance.`,
      },
      {
        question: r`A runner's target pace is from 7 minutes 30 seconds to 8 minutes 30 seconds per mile, inclusive. With the pace $p$ in seconds, which inequality matches the target?`,
        options: [r`$|p - 480| \le 60$`, r`$|p - 480| \le 30$`, r`$|p - 8| \le 30$`, r`$|p - 450| \le 60$`],
        correctAnswer: 1,
        explanation: r`Convert to seconds: 450 to 510. The center is $\frac{450 + 510}{2} = 480$ and the distance is $\frac{510 - 450}{2} = 30$, so $|p - 480| \le 30$. $|p - 480| \le 60$ uses the full width, $|p - 450| \le 60$ centers at an endpoint, and $|p - 8| \le 30$ mixes minutes for the center with seconds for the distance.`,
      },
      {
        question: r`Exam scores $s$ that satisfy $|s - 72| \le 4.5$ earn a B. How many points wide is the B range?`,
        options: [r`9 points`, r`4.5 points`, r`2.25 points`, r`76.5 points`],
        correctAnswer: 0,
        explanation: r`The range runs from $72 - 4.5 = 67.5$ to $72 + 4.5 = 76.5$, so it is $76.5 - 67.5 = 9$ points wide: twice the distance in the inequality. 4.5 points is only half the width, 2.25 points halves it again, and 76.5 is the top of the range, not its width.`,
      },
    ],
  },
}
