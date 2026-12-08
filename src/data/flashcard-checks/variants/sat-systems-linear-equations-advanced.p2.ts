import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-systems-linear-equations-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`No solution with fraction coefficients: $\frac{3}{5}x + \frac{1}{10}y = 4$ and $6x + ky = 7$`]: {
    kind: 'calc',
    more: [
      {
        question: r`No ordered pair $(x, y)$ satisfies both $\frac{3}{4}x + \frac{5}{8}y = 1$ and $6x + ky = 3$, where $k$ is a constant. What is the value of $k$?`,
        options: [r`$5$`, r`$8$`, r`$\frac{5}{8}$`, r`$\frac{15}{4}$`],
        correctAnswer: 0,
        explanation: r`The factor is $6 \div \frac{3}{4} = 8$, so $k = 8 \cdot \frac{5}{8} = 5$; the constants differ, since $1 \cdot 8 \ne 3$. The value $8$ is the factor, $\frac{5}{8}$ is the coefficient copied without scaling, and $\frac{15}{4}$ multiplies $\frac{5}{8}$ by $6$, the wrong number.`,
      },
      {
        question: r`In the $xy$-plane, the lines $kx + \frac{3}{2}y = 2$ and $8x + 6y = 5$ never intersect, where $k$ is a constant. What is the value of $k$?`,
        options: [r`$32$`, r`$4$`, r`$12$`, r`$2$`],
        correctAnswer: 3,
        explanation: r`The $y$-coefficients give the factor $6 \div \frac{3}{2} = 4$ from the first equation to the second, so $4k = 8$ and $k = 2$; the constants differ, since $2 \cdot 4 = 8 \ne 5$. The value $32$ multiplies $8$ by $4$ when the factor runs the other way. The value $4$ is the factor and $12$ is $8 \cdot \frac{3}{2}$.`,
      },
      {
        question: r`The equations $\frac{2}{3}x - \frac{1}{4}y = 1$ and $4x + ky = 7$ have parallel, distinct graphs, where $k$ is a constant. What is the value of $k$?`,
        options: [r`$\frac{3}{2}$`, r`$6$`, r`$-\frac{3}{2}$`, r`$-1$`],
        correctAnswer: 2,
        explanation: r`The factor is $4 \div \frac{2}{3} = 6$, so $k = 6 \cdot \left(-\frac{1}{4}\right) = -\frac{3}{2}$, and $1 \cdot 6 \ne 7$ keeps the lines distinct. The value $\frac{3}{2}$ loses the negative sign, $6$ is the factor itself, and $-1$ multiplies $-\frac{1}{4}$ by $4$ instead of by the factor.`,
      },
      {
        question: r`For what value of the constant $k$ do the lines $\frac{1}{5}x + \frac{3}{10}y = 1$ and $2x + ky = 3$ have no point in common?`,
        options: [r`$10$`, r`$3$`, r`$\frac{3}{10}$`, r`$\frac{3}{5}$`],
        correctAnswer: 1,
        explanation: r`Clearing fractions, the first equation times $10$ is $2x + 3y = 10$. The second has the same $x$-coefficient, so $k = 3$, and $10 \ne 3$ makes the lines distinct. The value $10$ is the factor, $\frac{3}{10}$ is the coefficient copied, and $\frac{3}{5}$ multiplies $\frac{3}{10}$ by $2$.`,
      },
      {
        question: r`In the $xy$-plane, the graph of $0.4x + 0.3y = 2$ is parallel to the graph of $2x + ky = 7$, where $k$ is a constant. What is the value of $k$?`,
        options: [r`$5$`, r`$0.3$`, r`$0.6$`, r`$1.5$`],
        correctAnswer: 3,
        explanation: r`The factor is $2 \div 0.4 = 5$, so $k = 5 \cdot 0.3 = 1.5$, and $2 \cdot 5 = 10 \ne 7$ keeps the lines distinct. The value $5$ is the factor, $0.3$ copies the coefficient without scaling it, and $0.6$ multiplies $0.3$ by $2$, the wrong number.`,
      },
      {
        question: r`No ordered pair $(x, y)$ satisfies both $\frac{3}{8}x + \frac{1}{4}y = 2$ and $3x + ky = c$, where $k$ and $c$ are constants. Which choice gives possible values of $k$ and $c$?`,
        options: [r`$k = 2$ and $c = 10$`, r`$k = 2$ and $c = 16$`, r`$k = 8$ and $c = 10$`, r`$k = \frac{3}{4}$ and $c = 10$`],
        correctAnswer: 0,
        explanation: r`The factor is $3 \div \frac{3}{8} = 8$, so $k$ must be $8 \cdot \frac{1}{4} = 2$ and $c$ must not be $2 \cdot 8 = 16$. With $k = 2$ and $c = 16$ the lines coincide, giving infinitely many solutions. The value $k = 8$ is the factor and $k = \frac{3}{4}$ multiplies $\frac{1}{4}$ by $3$; with either, the lines cross once.`,
      },
    ],
  },
  [r`No solution when a line is given in slope-intercept form ($y = mx + b$)`]: {
    kind: 'calc',
    more: [
      {
        question: r`The graphs of $y = \frac{3}{4}x - 2$ and $6x + ky = 5$ are parallel lines, where $k$ is a constant. What is the value of $k$?`,
        options: [r`$8$`, r`$\frac{9}{2}$`, r`$-8$`, r`$-\frac{9}{2}$`],
        correctAnswer: 2,
        explanation: r`The second line has slope $-\frac{6}{k}$, and setting $-\frac{6}{k} = \frac{3}{4}$ gives $k = -8$. Its intercept is then $-\frac{5}{8}$, not $-2$, so the lines are distinct. The value $8$ drops the negative in $-\frac{A}{B}$, and $\frac{9}{2}$ and $-\frac{9}{2}$ use $\frac{k}{6}$, the ratio upside down.`,
      },
      {
        question: r`No point lies on both $y = -\frac{3}{2}x + 4$ and $y = mx - 1$, where $m$ is a constant. What is the value of $4m - 1$?`,
        options: [r`$-\frac{3}{2}$`, r`$-7$`, r`$5$`, r`$-6$`],
        correctAnswer: 1,
        explanation: r`No solution needs equal slopes with different intercepts, and $4 \ne -1$, so $m = -\frac{3}{2}$ and $4m - 1 = -6 - 1 = -7$. The value $-\frac{3}{2}$ is the slope itself, not the ask, $5$ loses the sign of the slope, and $-6$ stops at $4m$.`,
      },
      {
        question: r`The lines $3x - 2y = 8$ and $y = mx + 4$ do not intersect, where $m$ is a constant. What is the value of $m$?`,
        options: [r`$\frac{3}{2}$`, r`$-\frac{3}{2}$`, r`$\frac{2}{3}$`, r`$-\frac{2}{3}$`],
        correctAnswer: 0,
        explanation: r`The slope is $-\frac{A}{B} = -\frac{3}{-2} = \frac{3}{2}$, and the first line's intercept is $-4$, not $4$, so the lines are parallel and distinct. The value $-\frac{3}{2}$ ignores the negative $B$, $\frac{2}{3}$ turns the ratio upside down, and $-\frac{2}{3}$ makes both mistakes.`,
      },
      {
        question: r`No ordered pair $(x, y)$ satisfies both $9x + 12y = 4$ and $y = mx + 7$, where $m$ is a constant. What is the value of $8m$?`,
        options: [r`$-\frac{3}{4}$`, r`$6$`, r`$-6$`, r`$-\frac{32}{3}$`],
        correctAnswer: 2,
        explanation: r`The first line's slope is $-\frac{9}{12} = -\frac{3}{4}$, and its intercept $\frac{1}{3}$ differs from $7$, so $m = -\frac{3}{4}$ and $8m = -6$. The value $-\frac{3}{4}$ is the slope, not the ask, $6$ drops the sign, and $-\frac{32}{3}$ uses the upside-down slope $-\frac{4}{3}$.`,
      },
      {
        question: r`In the $xy$-plane, the line $ax - 6y = 4$ is parallel to the line $y = \frac{2}{3}x + 1$, where $a$ is a constant. What is the value of $a$?`,
        options: [r`$-4$`, r`$4$`, r`$9$`, r`$\frac{2}{3}$`],
        correctAnswer: 1,
        explanation: r`The second line has slope $-\frac{a}{-6} = \frac{a}{6}$, and $\frac{a}{6} = \frac{2}{3}$ gives $a = 4$. Its intercept is then $-\frac{2}{3}$, not $1$, so the lines are distinct. The value $-4$ mishandles the negative $B$, $9$ comes from $\frac{6}{a} = \frac{2}{3}$, and $\frac{2}{3}$ is the slope itself.`,
      },
      {
        question: r`The lines $y = (k - 2)x + 5$ and $y = 7x - 1$ have no point of intersection, where $k$ is a constant. What is the value of $k$?`,
        options: [r`$7$`, r`$5$`, r`$-9$`, r`$9$`],
        correctAnswer: 3,
        explanation: r`The intercepts $5$ and $-1$ differ, so no solution needs equal slopes: $k - 2 = 7$, so $k = 9$. The value $7$ sets $k$ itself equal to the slope, $5$ subtracts $2$ when it should add, and $-9$ flips the sign of the answer.`,
      },
    ],
  },
  [r`The factor runs one way: infinitely many solutions for $ax + 10y = 25$ and $2x + 4y = c$`]: {
    kind: 'calc',
    more: [
      {
        question: r`The lines $ax - 8y = 12$ and $5x - 2y = c$ coincide, where $a$ and $c$ are constants. What is the value of $\frac{a}{c}$?`,
        options: [r`$\frac{3}{20}$`, r`$\frac{20}{3}$`, r`$\frac{5}{12}$`, r`$\frac{5}{3}$`],
        correctAnswer: 1,
        explanation: r`The second equation times $4$ gives the first, because $-2 \cdot 4 = -8$. So $a = 5 \cdot 4 = 20$ and $4c = 12$, so $c = 3$, and $\frac{a}{c} = \frac{20}{3}$. The value $\frac{3}{20}$ is upside down, $\frac{5}{12}$ uses $c = 48$ from multiplying where you should divide, and $\frac{5}{3}$ leaves $a$ unscaled.`,
      },
      {
        question: r`Every ordered pair that satisfies $2x - 3y = c$ also satisfies $ax + 9y = 6$, and the reverse is true, where $a$ and $c$ are constants. What is the value of $a - c$?`,
        options: [r`$4$`, r`$-8$`, r`$12$`, r`$-4$`],
        correctAnswer: 3,
        explanation: r`The second equation times $-3$ gives the first, because $-3 \cdot (-3) = 9$. So $a = -6$, and $-3c = 6$ gives $c = -2$, so $a - c = -4$. The value $4$ drops the negative factor, $-8$ is $a + c$, and $12$ takes $c = -18$ by multiplying $6$ where you should divide.`,
      },
      {
        question: r`In the $xy$-plane, the graphs of $3x + by = 8$ and $12x + 20y = 32$ are the same line, where $b$ is a constant. What is the value of $b$?`,
        options: [r`$80$`, r`$4$`, r`$5$`, r`$20$`],
        correctAnswer: 2,
        explanation: r`The $x$-coefficients show the second equation is $4$ times the first, and the constants agree, since $8 \cdot 4 = 32$. So $4b = 20$ and $b = 5$. The value $80$ multiplies $20$ by $4$ when the factor runs the other way, $4$ is the factor, and $20$ copies the coefficient.`,
      },
      {
        question: r`Each point on the line $4x + 2y = c$ also lies on the line $ax + 14y = 21$, where $a$ and $c$ are constants. What is the value of $a$?`,
        options: [r`$28$`, r`$\frac{4}{7}$`, r`$7$`, r`$3$`],
        correctAnswer: 0,
        explanation: r`The second equation times $7$ gives the first, because $2 \cdot 7 = 14$. So $a = 4 \cdot 7 = 28$, and $7c = 21$ gives $c = 3$. The value $\frac{4}{7}$ divides where you should multiply, $7$ is the factor itself, and $3$ is $c$, the other constant.`,
      },
      {
        question: r`The equations $ax + 4y = 6$ and $9x + 6y = c$ describe one and the same line, where $a$ and $c$ are constants. What is the value of $c - a$?`,
        options: [r`$-3$`, r`$15$`, r`$3$`, r`$-2$`],
        correctAnswer: 2,
        explanation: r`The second equation times $\frac{2}{3}$ gives the first, because $6 \cdot \frac{2}{3} = 4$. So $a = 9 \cdot \frac{2}{3} = 6$, and $\frac{2}{3}c = 6$ gives $c = 9$, so $c - a = 3$. The value $-3$ is $a - c$, $15$ is $a + c$, and $-2$ takes $c = 4$ by multiplying $6$ by $\frac{2}{3}$ instead of dividing.`,
      },
      {
        question: r`Infinitely many ordered pairs $(x, y)$ satisfy both $ax - 20y = 15$ and $3x - 4y = c$, where $a$ and $c$ are constants. What is the value of $a + c$?`,
        options: [r`$18$`, r`$90$`, r`$6$`, r`$12$`],
        correctAnswer: 0,
        explanation: r`The second equation times $5$ gives the first, because $-4 \cdot 5 = -20$. So $a = 15$, and $5c = 15$ gives $c = 3$, so $a + c = 18$. The value $90$ takes $c = 75$ by multiplying where you should divide, $6$ leaves $a = 3$ unscaled, and $12$ is $a - c$.`,
      },
    ],
  },
  [r`No solution, infinitely many solutions, or exactly one: what decides which?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In the system $2x + 3y = 4$ and $6x + 9y = c$, the constant $c$ can be any number. Which statement is true?`,
        options: [r`There is no solution for every value of $c$`, r`Exactly one solution is impossible for any $c$`, r`There are infinitely many solutions for every $c$`, r`There is exactly one solution when $c \ne 12$`],
        correctAnswer: 1,
        explanation: r`The left sides are proportional with factor $3$, so the lines are always parallel. When $c = 12$ they are the same line, and for any other $c$ they never meet, so exactly one solution cannot happen. The claims of no solution for every $c$ and of infinitely many for every $c$ each ignore one case, and $c \ne 12$ gives no solution, not one.`,
      },
      {
        question: r`Which pair of lines in the $xy$-plane crosses at exactly one point?`,
        options: [r`$2x + 5y = 3$ and $4x + 10y = 1$`, r`$2x + 5y = 3$ and $6x + 15y = 9$`, r`$2x + 5y = 3$ and $-4x - 10y = 7$`, r`$2x + 5y = 3$ and $5x + 2y = 3$`],
        correctAnswer: 3,
        explanation: r`In $2x + 5y = 3$ and $5x + 2y = 3$ the coefficients are not proportional, so the lines cross once, even though the constants match. The system with $4x + 10y = 1$ and the one with $-4x - 10y = 7$ have proportional left sides and constants that break the factor, so they have no solution. The system with $6x + 15y = 9$ is one line, with infinitely many solutions.`,
      },
    ],
  },
  [r`No shortcut: a system asks for an expression such as $x^{2} + y^{2}$`]: {
    kind: 'calc',
    more: [
      {
        question: r`If $2x + 3y = 19$ and $x - y = 2$, what is the value of $xy$?`,
        options: [r`$8$`, r`$34$`, r`$64$`, r`$15$`],
        correctAnswer: 3,
        explanation: r`Substitute $x = y + 2$: $2y + 4 + 3y = 19$, so $y = 3$ and $x = 5$, and $xy = 15$. The value $8$ is $x + y$, $34$ is $x^{2} + y^{2}$, and $64$ is $(x + y)^{2}$, each the value of a different expression from the one asked.`,
      },
      {
        question: r`If $4x - y = 10$ and $x + 2y = 7$, what is the value of $x^{2} - y^{2}$?`,
        options: [r`$13$`, r`$25$`, r`$5$`, r`$1$`],
        correctAnswer: 2,
        explanation: r`From the second equation $x = 7 - 2y$, so $28 - 8y - y = 10$, $y = 2$ and $x = 3$. Then $x^{2} - y^{2} = 9 - 4 = 5$. The value $13$ is $x^{2} + y^{2}$, $25$ is $(x + y)^{2}$, and $1$ is $x - y$.`,
      },
      {
        question: r`If $5x - 2y = 4$ and $x + y = 12$, what is the value of $\frac{y}{x}$?`,
        options: [r`$2$`, r`$\frac{1}{2}$`, r`$12$`, r`$32$`],
        correctAnswer: 0,
        explanation: r`Substitute $y = 12 - x$: $5x - 24 + 2x = 4$, so $x = 4$ and $y = 8$, and $\frac{y}{x} = \frac{8}{4} = 2$. The value $\frac{1}{2}$ is $\frac{x}{y}$, the ratio upside down, $12$ is $x + y$, and $32$ is $xy$.`,
      },
      {
        question: r`If $2x + 5y = -4$ and $3x - y = 11$, what is the value of $x^{2} + y^{2}$?`,
        options: [r`$1$`, r`$13$`, r`$5$`, r`$25$`],
        correctAnswer: 1,
        explanation: r`From the second equation $y = 3x - 11$, so $2x + 15x - 55 = -4$, $x = 3$ and $y = -2$. Then $x^{2} + y^{2} = 9 + 4 = 13$. The value $1$ is $(x + y)^{2}$, $5$ is $x^{2} - y^{2}$, and $25$ is $(x - y)^{2}$.`,
      },
      {
        question: r`If $3x + 2y = 18$ and $x - y = 1$, what is the value of $\frac{1}{x} + \frac{1}{y}$?`,
        options: [r`$\frac{7}{12}$`, r`$\frac{1}{7}$`, r`$\frac{12}{7}$`, r`$\frac{1}{12}$`],
        correctAnswer: 0,
        explanation: r`Substitute $x = y + 1$: $3y + 3 + 2y = 18$, so $y = 3$ and $x = 4$. Then $\frac{1}{4} + \frac{1}{3} = \frac{7}{12}$. The value $\frac{1}{7}$ is $\frac{1}{x + y}$, $\frac{12}{7}$ is the answer upside down, and $\frac{1}{12}$ is $\frac{1}{xy}$.`,
      },
      {
        question: r`If $4x - 3y = 6$ and $2x + y = 8$, what is the value of $x^{2} - xy$?`,
        options: [r`$15$`, r`$25$`, r`$1$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`From the second equation $y = 8 - 2x$, so $4x - 24 + 6x = 6$, $x = 3$ and $y = 2$. Then $x^{2} - xy = 9 - 6 = 3$. The value $15$ is $x^{2} + xy$, $25$ is $(x + y)^{2}$, and $1$ is $x - y$.`,
      },
    ],
  },
  [r`Two categories, a count and a weighted total: the fast route`]: {
    kind: 'calc',
    more: [
      {
        question: r`A quiz has $25$ questions, each worth $2$ points or $5$ points, for a total of $74$ points. How many questions are worth $5$ points?`,
        options: [r`$17$`, r`$24$`, r`$8$`, r`$12$`],
        correctAnswer: 2,
        explanation: r`If every question were worth $2$ points the total would be $50$. The shortfall of $24$ divided by the gap of $3$ points gives $8$ five-point questions, and $17$ are worth $2$ points. The value $17$ is the other kind, $24$ is the shortfall before dividing, and $12$ divides it by $2$ instead of by the gap.`,
      },
      {
        question: r`A theater has $30$ rows, some with $18$ seats and the rest with $24$ seats, for $618$ seats in all. How many seats are in the $24$-seat rows?`,
        options: [r`$13$`, r`$312$`, r`$306$`, r`$78$`],
        correctAnswer: 1,
        explanation: r`All $30$ rows at $18$ seats would be $540$. The shortfall of $78$ divided by the gap of $6$ gives $13$ rows of $24$, which hold $13 \cdot 24 = 312$ seats. The value $13$ is a number of rows, $306$ is the seats in the $17$ shorter rows, and $78$ is the shortfall.`,
      },
      {
        question: r`A collection holds $20$ animals, spiders with $8$ legs and beetles with $6$ legs, with $136$ legs in all. How many beetles are in the collection?`,
        options: [r`$8$`, r`$16$`, r`$17$`, r`$12$`],
        correctAnswer: 3,
        explanation: r`Pretend all $20$ are beetles: $120$ legs. The shortfall of $16$ divided by the gap of $2$ gives $8$ spiders, so there are $20 - 8 = 12$ beetles. The value $8$ is the spider count, the larger kind, $16$ is the shortfall, and $17$ divides all $136$ legs by $8$.`,
      },
      {
        question: r`A hotel has $36$ occupied rooms, double rooms holding $2$ guests and family rooms holding $5$ guests, with every room full and $117$ guests in all. How many more double rooms than family rooms are occupied?`,
        options: [r`$6$`, r`$15$`, r`$21$`, r`$33$`],
        correctAnswer: 0,
        explanation: r`All doubles would be $72$ guests, so the shortfall of $45$ divided by $3$ gives $15$ family rooms and $21$ double rooms, a difference of $6$. The values $15$ and $21$ are the two counts, and $33$ is the difference in guests, $75 - 42$, not in rooms.`,
      },
      {
        question: r`A truck carries $30$ crates, some weighing $15$ kilograms and the rest $40$ kilograms, for $700$ kilograms in all. How many $15$-kilogram crates does it carry?`,
        options: [r`$10$`, r`$15$`, r`$20$`, r`$25$`],
        correctAnswer: 2,
        explanation: r`All $15$-kilogram crates would weigh $450$ kilograms. The shortfall of $250$ divided by the gap of $25$ gives $10$ heavy crates, so there are $20$ light ones. The value $10$ is the heavy count, $15$ assumes an even split, and $25$ is the gap between the two weights.`,
      },
      {
        question: r`A florist made $32$ bouquets, some with $5$ roses and the rest with $9$ roses, using $216$ roses. How many bouquets have $9$ roses?`,
        options: [r`$18$`, r`$14$`, r`$56$`, r`$16$`],
        correctAnswer: 1,
        explanation: r`All $5$-rose bouquets would use $160$ roses. The shortfall of $56$ divided by the gap of $4$ gives $14$ nine-rose bouquets, leaving $18$ with $5$ roses. The value $18$ is the other kind, $56$ is the shortfall before dividing, and $16$ assumes an even split.`,
      },
    ],
  },
  [r`'$3$ times as many child tickets as adult tickets': which equation?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A club has $4$ times as many juniors as seniors and $85$ members in all. How many juniors does it have?`,
        options: [r`$68$`, r`$17$`, r`$81$`, r`$89$`],
        correctAnswer: 0,
        explanation: r`Juniors are the larger group, so $j = 4s$, and $4s + s = 85$ gives $s = 17$ and $j = 68$. The value $17$ is the senior count, or the junior count if the equation is reversed. The values $81$ and $89$ subtract or add the $4$ instead of using it as a multiplier.`,
      },
      {
        question: r`Each adult pass costs $5$ times as much as each child pass. $3$ adult passes and $4$ child passes cost $76$ dollars. How many dollars does one adult pass cost?`,
        options: [r`$4$`, r`$20$`, r`$24$`, r`$38$`],
        correctAnswer: 1,
        explanation: r`With $a = 5c$, the purchase is $3(5c) + 4c = 19c = 76$, so $c = 4$ and $a = 20$ dollars. The value $4$ is the child price, $24$ is one of each, and $38$ simply halves the total.`,
      },
      {
        question: r`An animal shelter houses $2.5$ times as many cats as dogs, $70$ animals in all. How many cats does it house?`,
        options: [r`$20$`, r`$28$`, r`$50$`, r`$35$`],
        correctAnswer: 2,
        explanation: r`Cats are the larger group, so $c = 2.5d$, and $3.5d = 70$ gives $d = 20$ and $c = 50$. The value $20$ is the dog count, which the reversed equation $d = 2.5c$ gives as the cats. The value $28$ is $70 \div 2.5$, and $35$ is an even split.`,
      },
      {
        question: r`A store sold $5$ times as many pens as markers. Pens cost $2$ dollars and markers $3$ dollars, and the sales totaled $260$ dollars. How many pens and markers were sold in all?`,
        options: [r`$100$`, r`$20$`, r`$80$`, r`$120$`],
        correctAnswer: 3,
        explanation: r`With $p = 5m$, the sales are $2(5m) + 3m = 13m = 260$, so $m = 20$, $p = 100$, and the total is $120$ items. The value $100$ counts only pens, $20$ only markers, and $80$ is the difference between them.`,
      },
      {
        question: r`A school trip had $3$ times as many students as teachers. Then $8$ more teachers joined, and the number of students became twice the number of teachers. How many students are on the trip?`,
        options: [r`$16$`, r`$48$`, r`$24$`, r`$32$`],
        correctAnswer: 1,
        explanation: r`With $s = 3t$ and $s = 2(t + 8)$, $3t = 2t + 16$ gives $t = 16$ and $s = 48$. The value $16$ is the original number of teachers, $24$ is the number of teachers after the others joined, and $32$ is twice the original teachers.`,
      },
      {
        question: r`A recipe uses $4$ times as many grams of flour as grams of sugar, and together they weigh $1$ kilogram. How many grams of flour does it use?`,
        options: [r`$800$`, r`$200$`, r`$250$`, r`$750$`],
        correctAnswer: 0,
        explanation: r`One kilogram is $1{,}000$ grams. With $f = 4s$, $5s = 1{,}000$ gives $s = 200$ and $f = 800$ grams. The value $200$ is the sugar, $250$ divides $1{,}000$ by $4$, and $750$ is what is left after taking $250$.`,
      },
    ],
  },
  [r`Mixture speed check: a $26$ percent blend made from a $20$ percent and a $35$ percent ingredient`]: {
    kind: 'calc',
    more: [
      {
        question: r`A $5$ percent solution and a $15$ percent solution are mixed to make $50$ liters of an $8$ percent solution. How many liters of the $5$ percent solution are used?`,
        options: [r`$15$`, r`$25$`, r`$35$`, r`$4$`],
        correctAnswer: 2,
        explanation: r`The target is $3$ from $5$ and $7$ from $15$, so the amounts are in the ratio $7 : 3$, and the $5$ percent solution gets $\frac{7}{10}$ of $50$, which is $35$ liters. The value $15$ uses the ratio the wrong way round, $25$ is an even split, and $4$ is the liters of pure solute.`,
      },
      {
        question: r`Seeds costing $3$ dollars per pound are combined with seeds costing $8$ dollars per pound into a $30$ pound mix worth $5$ dollars per pound. How many pounds of the $8$ dollar seeds go into the mix?`,
        options: [r`$18$`, r`$15$`, r`$96$`, r`$12$`],
        correctAnswer: 3,
        explanation: r`The target is $2$ from $3$ and $3$ from $8$, so the amounts are in the ratio $3 : 2$, and the $8$ dollar seeds get $\frac{2}{5}$ of $30$, which is $12$ pounds. The value $18$ is the cheaper seed, $15$ is an even split, and $96$ is the cost of the $8$ dollar seeds, not pounds.`,
      },
      {
        question: r`A $12$ percent solution and a $28$ percent solution are mixed to make a $22$ percent solution. What is the ratio of the amount of the $12$ percent solution to the amount of the $28$ percent solution?`,
        options: [r`$5 : 3$`, r`$1 : 1$`, r`$3 : 7$`, r`$3 : 5$`],
        correctAnswer: 3,
        explanation: r`The target is $10$ from $12$ and $6$ from $28$, and the amounts are in the opposite ratio, so $12$ percent to $28$ percent is $6 : 10 = 3 : 5$. The ratio $5 : 3$ forgets to flip the distances, $1 : 1$ would give $20$ percent, and $3 : 7$ compares $12$ with $28$ directly.`,
      },
      {
        question: r`A $20$ percent solution and a $60$ percent solution are combined into $120$ milliliters of a $30$ percent solution. By how many milliliters does the amount of the $20$ percent solution exceed the amount of the $60$ percent solution?`,
        options: [r`$60$`, r`$90$`, r`$30$`, r`$36$`],
        correctAnswer: 0,
        explanation: r`The target is $10$ from $20$ and $30$ from $60$, so the amounts are in the ratio $3 : 1$: $90$ and $30$ milliliters, a difference of $60$. The values $90$ and $30$ are the two amounts themselves, and $36$ is the milliliters of solute in the mix.`,
      },
      {
        question: r`Thirty liters of a $10$ percent solution are mixed with $10$ liters of a $30$ percent solution. What is the concentration of the mixture?`,
        options: [r`$20$ percent`, r`$25$ percent`, r`$15$ percent`, r`$6$ percent`],
        correctAnswer: 2,
        explanation: r`The amounts are in the ratio $3 : 1$, so the mix sits $\frac{1}{4}$ of the way from $10$ to $30$, at $15$ percent; check: $3 + 3 = 6$ liters of solute in $40$ liters. The value $20$ percent is a plain average, $25$ percent puts the weights on the wrong ingredients, and $6$ percent is the liters of solute, not a concentration.`,
      },
      {
        question: r`A shop combines $2$ dollar per pound candy with $6$ dollar per pound candy into a $24$ pound batch that sells for $4.50$ dollars per pound. How many dollars did the $6$ dollar candy in the batch cost?`,
        options: [r`$15$`, r`$90$`, r`$18$`, r`$108$`],
        correctAnswer: 1,
        explanation: r`The target is $2.50$ from $2$ and $1.50$ from $6$, so the amounts are in the ratio $1.5 : 2.5 = 3 : 5$: $9$ pounds and $15$ pounds. The $15$ pounds of $6$ dollar candy cost $90$ dollars. The value $15$ is pounds, $18$ is the cost of the cheaper candy, and $108$ is the cost of the whole mix.`,
      },
    ],
  },
  [r`Two travelers start apart and move toward each other until they meet`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two cars start $330$ miles apart and drive toward each other. They meet after $3$ hours, and one car averages $50$ miles per hour. What is the other car's average speed, in miles per hour?`,
        options: [r`$110$`, r`$55$`, r`$280$`, r`$60$`],
        correctAnswer: 3,
        explanation: r`The gap divided by the time is the sum of the speeds: $330 \div 3 = 110$, so the other car averages $110 - 50 = 60$ miles per hour. The value $110$ is the sum of the two speeds, $55$ is half of it, and $280$ subtracts the speed from the distance.`,
      },
      {
        question: r`A ferry and a barge are $360$ kilometers apart and head toward each other. The ferry's speed is $10$ kilometers per hour greater than the barge's, and they pass each other after $4$ hours. How many kilometers has the barge traveled?`,
        options: [r`$160$`, r`$200$`, r`$40$`, r`$90$`],
        correctAnswer: 0,
        explanation: r`The speeds sum to $360 \div 4 = 90$, so $r + (r + 10) = 90$ gives $r = 40$ for the barge, which travels $4 \cdot 40 = 160$ kilometers. The value $200$ is the ferry's distance, $40$ is a speed, not a distance, and $90$ is the closing speed.`,
      },
      {
        question: r`Two runners start $6$ kilometers apart and run toward each other at $10$ and $14$ kilometers per hour. How many minutes pass before they meet?`,
        options: [r`$0.25$`, r`$15$`, r`$36$`, r`$30$`],
        correctAnswer: 1,
        explanation: r`The gap closes at $24$ kilometers per hour, so they meet after $6 \div 24 = 0.25$ hours, which is $15$ minutes. The value $0.25$ is the time in hours, $36$ uses only the slower runner's speed, and $30$ uses the average speed of $12$ instead of the sum.`,
      },
      {
        question: r`Two drones start $1.2$ kilometers apart and fly straight toward each other at $8$ and $12$ meters per second. How many meters has the slower drone flown when they meet?`,
        options: [r`$720$`, r`$600$`, r`$480$`, r`$60$`],
        correctAnswer: 2,
        explanation: r`The gap is $1{,}200$ meters and closes at $20$ meters per second, so they meet after $60$ seconds, when the slower drone has flown $8 \cdot 60 = 480$ meters. The value $720$ is the faster drone's distance, $600$ is half the gap, and $60$ is the time in seconds.`,
      },
      {
        question: r`Two trains start $540$ miles apart and travel toward each other. One travels twice as fast as the other, and the trains meet $4$ hours after setting out. What is the speed of the faster train, in miles per hour?`,
        options: [r`$90$`, r`$135$`, r`$45$`, r`$360$`],
        correctAnswer: 0,
        explanation: r`The speeds sum to $540 \div 4 = 135$, and with speeds $r$ and $2r$, $3r = 135$ gives $r = 45$, so the faster train goes $90$ miles per hour. The value $135$ is the closing speed, $45$ is the slower train, and $360$ is the faster train's distance, not its speed.`,
      },
      {
        question: r`Two hikers start $32$ miles apart and walk toward each other. One hiker's pace is $2$ miles per hour quicker than the other's, and they reach each other after $4$ hours. At that moment, how many more miles has the quicker hiker covered than the slower one?`,
        options: [r`$2$`, r`$8$`, r`$20$`, r`$16$`],
        correctAnswer: 1,
        explanation: r`The speeds sum to $32 \div 4 = 8$, so they are $3$ and $5$ miles per hour, and the distances are $12$ and $20$ miles, a difference of $8$. Equivalently, the difference between their distances grows by $2$ miles each hour for $4$ hours. The value $2$ is the speed gap, $20$ is the quicker hiker's distance, and $16$ is half the starting distance.`,
      },
    ],
  },
  [r`Two quantities change at steady rates: at the moment A is exactly $20$ more than B, what do you set up, and what is planted?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Lee has $150$ dollars and adds $12$ dollars each week. Kim has $70$ dollars and adds $20$ dollars each week. At the moment Kim has exactly $16$ dollars more than Lee, how many dollars does Kim have?`,
        options: [r`$294$`, r`$270$`, r`$310$`, r`$230$`],
        correctAnswer: 2,
        explanation: r`Set $K = L + 16$: $70 + 20w = 166 + 12w$, so $8w = 96$ and $w = 12$, when Kim has $310$ dollars and Lee has $294$. The value $294$ is Lee's amount, $270$ is the amount when the two are equal, at $w = 10$, and $230$ puts the $16$ on Kim's side, the moment Lee leads.`,
      },
      {
        question: r`Phone P is at $90$ percent charge and loses $4$ percentage points per hour. Phone Q is at $60$ percent and loses $1.5$ points per hour. After how many hours is Phone P's charge exactly $5$ points below Phone Q's?`,
        options: [r`$12$`, r`$10$`, r`$34$`, r`$14$`],
        correctAnswer: 3,
        explanation: r`Set $P = Q - 5$: $90 - 4h = 55 - 1.5h$, so $2.5h = 35$ and $h = 14$, when P is at $34$ and Q at $39$. The value $12$ is when the two charges are equal, $10$ is when P is $5$ points above Q, and $34$ is P's charge, not a time.`,
      },
      {
        question: r`Company X has $400$ employees and hires $15$ more each month. Company Y has $250$ and hires $30$ more each month. At the moment X has exactly $60$ more employees than Y, how many employees do the two companies have together?`,
        options: [r`$490$`, r`$920$`, r`$430$`, r`$1{,}100$`],
        correctAnswer: 1,
        explanation: r`Set $X = Y + 60$: $400 + 15m = 310 + 30m$, so $15m = 90$ and $m = 6$, when X has $490$ and Y has $430$, which total $920$. The values $490$ and $430$ are each company alone, and $1{,}100$ is the total at $m = 10$, when the two are equal.`,
      },
      {
        question: r`A runner has $40$ kilometers left and covers $8$ kilometers per hour. A cyclist has $70$ kilometers left and covers $20$ kilometers per hour. At the moment the cyclist has exactly $6$ kilometers more left than the runner, how many kilometers does the runner have left?`,
        options: [r`$30$`, r`$20$`, r`$24$`, r`$16$`],
        correctAnswer: 2,
        explanation: r`Set $C = R + 6$: $70 - 20t = 46 - 8t$, so $12t = 24$ and $t = 2$ hours, when the runner has $24$ kilometers left and the cyclist $30$. The value $30$ is the cyclist, $20$ is the distance left when the two are equal, and $16$ puts the $6$ on the wrong side, the moment the runner has $6$ more left.`,
      },
      {
        question: r`Printer A has printed $500$ pages and prints $40$ pages per minute. Printer B has printed $800$ pages and prints $25$ pages per minute. At the moment A has printed exactly $30$ fewer pages than B, how many pages has B printed?`,
        options: [r`$1{,}250$`, r`$1{,}220$`, r`$1{,}300$`, r`$1{,}350$`],
        correctAnswer: 0,
        explanation: r`Set $A = B - 30$: $500 + 40m = 770 + 25m$, so $15m = 270$ and $m = 18$, when A has printed $1{,}220$ and B $1{,}250$. The value $1{,}220$ is Printer A, $1{,}300$ is the count when the two are equal, at $m = 20$, and $1{,}350$ puts the $30$ on the wrong side, the moment A leads by $30$.`,
      },
      {
        question: r`Barrel A holds $2$ liters of water and gains $0.5$ liter per minute. Barrel B holds $11$ liters and loses $0.25$ liter per minute. At the moment Barrel A holds exactly $1.5$ liters more than Barrel B, how many liters does Barrel B hold?`,
        options: [r`$9$`, r`$8$`, r`$8.5$`, r`$7.5$`],
        correctAnswer: 3,
        explanation: r`Set $A = B + 1.5$: $2 + 0.5t = 12.5 - 0.25t$, so $0.75t = 10.5$ and $t = 14$ minutes, when A holds $9$ liters and B holds $7.5$. The value $9$ is Barrel A, $8$ is the amount when the two are equal, at $t = 12$, and $8.5$ puts the $1.5$ on the wrong side, the moment B leads.`,
      },
    ],
  },
}
