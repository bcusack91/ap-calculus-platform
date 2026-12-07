import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-systems-of-equations`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`When should you use substitution vs. elimination to solve a system?`]: {
    question: r`A system consists of $x = 2y - 5$ and $3x + 4y = 25$. Which equation is the correct result of the most direct first step toward solving it?`,
    options: [r`$3x + 4(2y - 5) = 25$`, r`$3(2y - 5) + 4y = 25$`, r`$3(2y) - 5 + 4y = 25$`, r`$2y - 5 + 4y = 25$`],
    correctAnswer: 1,
    explanation: r`Because $x$ is already isolated, substitute $2y - 5$ for $x$ in the other equation: $3(2y - 5) + 4y = 25$. Putting the expression in place of $y$ substitutes for the wrong variable, $3(2y) - 5$ fails to multiply the whole expression by 3, and $2y - 5 + 4y$ drops the coefficient 3 altogether.`,
  },
  [r`How can you tell if a system of equations has no solution by looking at the equations?`]: {
    question: r`Which equation has a graph that shares no point with the graph of $y = \frac{2}{3}x - 4$?`,
    options: [r`$2x - 3y = 12$`, r`$2x + 3y = 6$`, r`$3x + 2y = 6$`, r`$2x - 3y = 6$`],
    correctAnswer: 3,
    explanation: r`Sharing no point (no solution) needs the same slope and a different $y$-intercept. $2x - 3y = 6$ is $y = \frac{2}{3}x - 2$: parallel to the given line, so they never meet. $2x - 3y = 12$ is the given line itself (infinitely many solutions), and the other two have slopes $-\frac{2}{3}$ and $-\frac{3}{2}$, so each crosses the given line once.`,
  },
  [r`What is the fastest way to find $x + y$ when given two equations?`]: {
    question: r`If $7x + 4y = 50$ and $2x + 5y = 31$, what is the value of $x + y$?`,
    options: [r`$9$`, r`$81$`, r`$19$`, r`$4.5$`],
    correctAnswer: 0,
    explanation: r`Adding the equations gives $9x + 9y = 81$, and dividing by 9 gives $x + y = 9$. The answer $81$ stops before dividing, $19$ comes from subtracting the equations (that gives $5x - y$, not $x + y$), and $4.5$ divides $81$ by $18$ instead of $9$.`,
  },
  [r`How do you know if a system has infinitely many solutions?`]: {
    question: r`A student graphs $y = \frac{3}{4}x - 2$ and $3x - 4y = 8$ on the same axes. Which description of the graphs and of the points they share is correct?`,
    options: [r`Two parallel lines, so no common points at all`, r`Two crossing lines, so exactly one common point`, r`One shared line, so infinitely many common points`, r`Two crossing lines, so exactly two common points`],
    correctAnswer: 2,
    explanation: r`Solving $3x - 4y = 8$ for $y$ gives $y = \frac{3}{4}x - 2$, the same equation as the first, so the graphs are one line and every point on it satisfies both equations (infinitely many solutions). Parallel lines would need different $y$-intercepts, one solution would need different slopes, and two distinct lines can never meet in exactly two points.`,
  },
  [r`On the SAT, how do you handle a system where one equation has fractions?`]: {
    question: r`A system includes the equation $\frac{x}{4} + \frac{y}{6} = 2$. Which equation is equivalent to it after the fractions are cleared?`,
    options: [r`$3x + 2y = 24$`, r`$3x + 2y = 2$`, r`$2x + 3y = 24$`, r`$4x + 6y = 24$`],
    correctAnswer: 0,
    explanation: r`Multiply every term by the common denominator 12: $12 \cdot \frac{x}{4} = 3x$, $12 \cdot \frac{y}{6} = 2y$ and $12 \cdot 2 = 24$. The equation $3x + 2y = 2$ forgets to multiply the right side, $2x + 3y = 24$ attaches the multipliers to the wrong variables, and $4x + 6y = 24$ uses the denominators themselves as coefficients.`,
  },
  [r`What does the intersection point of two lines represent?`]: {
    question: r`A graph shows the total cost, in dollars, of two streaming plans against the number of months subscribed. The two lines cross at the point $(6, 90)$. What does this point mean?`,
    options: [r`After 90 months, each plan has cost 6 dollars in total.`, r`After 6 months, each plan has cost 90 dollars in total.`, r`After 6 months, the plans together have cost 90 dollars.`, r`After 6 months, the plans differ in cost by 90 dollars.`],
    correctAnswer: 1,
    explanation: r`The crossing point satisfies both equations at once: at $x = 6$ months, both lines have the same $y$-value, 90 dollars. Reading it as 90 months and 6 dollars swaps the coordinates, and a $y$-value on these lines is one plan's total, not the sum of the two plans or the gap between them (the gap is zero there).`,
  },
  [r`In a system word problem, how do you set up the equations?`]: {
    question: r`At a fair, a ride ticket costs 3 dollars more than a game ticket. Five ride tickets and two game tickets cost 43 dollars in total. If $r$ is the price of a ride ticket and $g$ is the price of a game ticket, which system models this?`,
    options: [r`$g = r + 3$ and $5r + 2g = 43$`, r`$r = g + 3$ and $2r + 5g = 43$`, r`$r + g = 3$ and $5r + 2g = 43$`, r`$r = g + 3$ and $5r + 2g = 43$`],
    correctAnswer: 3,
    explanation: r`There are two relationships: the ride ticket is the game ticket plus 3, so $r = g + 3$, and the purchase totals $5r + 2g = 43$. Writing $g = r + 3$ makes the game ticket the dearer one, $2r + 5g$ attaches the counts to the wrong tickets, and $r + g = 3$ reads \"3 dollars more\" as a sum.`,
  },
  [r`How do you solve a system by substitution?`]: {
    question: r`If $y = 3x - 2$ and $5x - 2y = -5$, what is the value of $x$?`,
    options: [r`$1$`, r`$25$`, r`$9$`, r`$-9$`],
    correctAnswer: 2,
    explanation: r`Substitute: $5x - 2(3x - 2) = -5$ becomes $5x - 6x + 4 = -5$, so $-x = -9$ and $x = 9$ (then $y = 25$, and $45 - 50 = -5$ checks). The answer $1$ comes from writing $-4$ instead of $+4$ when distributing the $-2$, $25$ is the value of $y$, and $-9$ loses the sign in the last step.`,
  },
  [r`How do you solve a system by elimination when no coefficients match?`]: {
    question: r`To solve $3x + 4y = 10$ and $5x - 6y = 4$, a student multiplies the first equation by 3 and the second by 2, then adds the results. Which equation should the student get?`,
    options: [r`$19x = 38$`, r`$19x = 14$`, r`$8x = 14$`, r`$-x = 22$`],
    correctAnswer: 0,
    explanation: r`The multiplied equations are $9x + 12y = 30$ and $10x - 12y = 8$; adding eliminates $y$ and gives $19x = 38$. The equation $19x = 14$ multiplies the left sides but not the right sides, $8x = 14$ adds the original equations (which does not remove $y$), and $-x = 22$ subtracts instead of adding, which also leaves $y$ in.`,
  },
  [r`A system has NO solution and one coefficient is an unknown constant. How do you find it?`]: {
    question: r`In the $xy$-plane, the graphs of $6x + ky = 5$ and $-2x + 3y = 1$ never meet, where $k$ is a constant. What is the value of $k$?`,
    options: [r`$9$`, r`$-9$`, r`$-1$`, r`$15$`],
    correctAnswer: 1,
    explanation: r`Lines that never meet mean no solution, so the left sides must be multiples. Since $6 = -3(-2)$, the multiplier is $-3$ and $k = -3(3) = -9$; the right sides give $-3 \neq 5$, confirming the lines are distinct. The answer $9$ drops the sign of the multiplier, $-1$ divides 3 by $-3$ instead of multiplying, and $15$ scales by the ratio of the constants instead of the $x$-coefficients.`,
  },
  [r`A system has infinitely many solutions and TWO constants are unknown. How do you find them?`]: {
    question: r`Every point on the line $12x - 20y = 28$ is also a solution of $3x + py = q$, where $p$ and $q$ are constants. What is the value of $q - p$?`,
    options: [r`$2$`, r`$-12$`, r`$12$`, r`$192$`],
    correctAnswer: 2,
    explanation: r`The equations describe the same line, so one is an exact multiple of the other. Since $3 = \frac{1}{4}(12)$, $p = \frac{1}{4}(-20) = -5$ and $q = \frac{1}{4}(28) = 7$, so $q - p = 7 - (-5) = 12$. The answer $2$ is $q + p$, $-12$ is $p - q$, and $192$ multiplies by 4 instead of dividing ($p = -80$, $q = 112$).`,
  },
  [r`A word problem gives a total count and a total value for two kinds of item. What two equations do you write?`]: {
    question: r`A parking garage holds only cars, with 4 wheels each, and motorcycles, with 2 wheels each. There are 40 vehicles and 136 wheels in all. How many more cars than motorcycles are in the garage?`,
    options: [r`$12$`, r`$28$`, r`$34$`, r`$16$`],
    correctAnswer: 3,
    explanation: r`Count equation: $c + m = 40$. Wheel equation: $4c + 2m = 136$. Substituting $m = 40 - c$ gives $2c + 80 = 136$, so $c = 28$ and $m = 12$; the difference is $16$. The answer $28$ is the number of cars, $12$ is the number of motorcycles, and $34$ divides all the wheels by 4 as if every vehicle were a car.`,
  },
  [r`How do you find $x^2 - y^2$ from a system without solving for $x$ and $y$ separately?`]: {
    question: r`If $3x + 2y = 17$ and $2x + 3y = 13$, what is the value of $x^2 - y^2$?`,
    options: [r`$24$`, r`$10$`, r`$16$`, r`$26$`],
    correctAnswer: 0,
    explanation: r`Adding gives $5x + 5y = 30$, so $x + y = 6$; subtracting gives $x - y = 4$. Then $x^2 - y^2 = (x + y)(x - y) = 24$. The answer $10$ adds $6$ and $4$ instead of multiplying, $16$ is $(x - y)^2$, and $26$ is $x^2 + y^2$ for $x = 5$, $y = 1$.`,
  },
}
