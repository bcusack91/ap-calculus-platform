import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-lines-slope-forms`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Slope formula?`]: {
    question: r`For a linear function $f$, $f(-3) = 1$ and $f(5) = 7$. What is the slope of the graph of $y = f(x)$ in the $xy$-plane?`,
    options: [r`$\frac{4}{3}$`, r`$-\frac{3}{4}$`, r`$\frac{3}{4}$`, r`$3$`],
    correctAnswer: 2,
    explanation: r`The graph passes through $(-3, 1)$ and $(5, 7)$, so the slope is $\frac{7 - 1}{5 - (-3)} = \frac{6}{8} = \frac{3}{4}$. The value $\frac{4}{3}$ puts the change in $x$ on top, and $-\frac{3}{4}$ subtracts the coordinates in opposite orders. The value $3$ computes the run as $5 - 3 = 2$, which loses the negative sign on $-3$.`,
  },
  [r`Slope-intercept form?`]: {
    question: r`A candle is $20$ centimeters tall when it is lit and gets $1.5$ centimeters shorter every hour. Which equation gives its height $h$, in centimeters, $t$ hours after it is lit?`,
    options: [
      r`$h = -1.5t + 20$`,
      r`$h = 1.5t + 20$`,
      r`$h = -20t + 1.5$`,
      r`$h = 20t - 1.5$`,
    ],
    correctAnswer: 0,
    explanation: r`The starting height $20$ is the value at $t = 0$, so it is the intercept $b$, and the change per hour, $-1.5$, is the slope $m$. A slope of $+1.5$ would make the candle grow. The two equations with $20t$ swap the roles of the starting value and the rate.`,
  },
  [r`Point-slope form?`]: {
    question: r`A straight path on a coordinate grid has slope $2$ and contains $(4, -3)$. Which of these describes the path?`,
    options: [
      r`$y - 3 = 2(x + 4)$`,
      r`$y + 3 = 2(x - 4)$`,
      r`$y - 4 = 2(x + 3)$`,
      r`$y + 3 = 2(x + 4)$`,
    ],
    correctAnswer: 1,
    explanation: r`With $x_1 = 4$ and $y_1 = -3$, the form $y - y_1 = m(x - x_1)$ gives $y - (-3) = 2(x - 4)$, which is $y + 3 = 2(x - 4)$. Writing $y - 3 = 2(x + 4)$ flips both signs, and $y + 3 = 2(x + 4)$ flips the sign of the $x$-coordinate only. Writing $y - 4 = 2(x + 3)$ swaps the two coordinates.`,
  },
  [r`Standard form of a line, and how do you read its slope and intercepts?`]: {
    question: r`Which description of the slope and the $y$-intercept is correct for the line $5x - 2y = 20$ in the $xy$-plane?`,
    options: [
      r`Slope $-\frac{5}{2}$ and $y$-intercept $(0, -10)$`,
      r`Slope $\frac{5}{2}$ and $y$-intercept $(0, 10)$`,
      r`Slope $\frac{2}{5}$ and $y$-intercept $(0, 4)$`,
      r`Slope $\frac{5}{2}$ and $y$-intercept $(0, -10)$`,
    ],
    correctAnswer: 3,
    explanation: r`The slope is $-\frac{A}{B} = -\frac{5}{-2} = \frac{5}{2}$, and setting $x = 0$ gives $-2y = 20$, so $y = -10$. A slope of $-\frac{5}{2}$ ignores that $B$ is negative, and $(0, 10)$ makes the same sign slip in the intercept. The choice with $\frac{2}{5}$ and $4$ inverts the slope and uses the $x$-intercept value, since $y = 0$ gives $x = 4$.`,
  },
  [r`How do you find the equation of a line through two points?`]: {
    question: r`A drone flies along a straight path on a coordinate grid from $(-2, 5)$ to $(2, -3)$. Which of these describes its path?`,
    options: [
      r`$y = -2x + 1$`,
      r`$y = 2x + 9$`,
      r`$y = -2x + 5$`,
      r`$y = -\frac{1}{2}x + 4$`,
    ],
    correctAnswer: 0,
    explanation: r`The slope is $\frac{-3 - 5}{2 - (-2)} = \frac{-8}{4} = -2$. Point-slope form with $(-2, 5)$ gives $y - 5 = -2(x + 2)$, so $y = -2x + 1$, and $(2, -3)$ checks: $-4 + 1 = -3$. The equation $y = 2x + 9$ has the slope's sign flipped, $y = -2x + 5$ uses a point's $y$-coordinate as the intercept, and the slope $-\frac{1}{2}$ is run over rise.`,
  },
  [r`What do you know about the slopes of parallel lines?`]: {
    question: r`Line $k$ is the graph of $y = 3x - 5$ in the $xy$-plane. The graph of which of these never meets line $k$?`,
    options: [
      r`$6x - 2y = 10$`,
      r`$x + 3y = 6$`,
      r`$6x - 2y = 8$`,
      r`$3x + y = 5$`,
    ],
    correctAnswer: 2,
    explanation: r`Two lines never meet only when they are parallel: equal slopes and different $y$-intercepts. Solving $6x - 2y = 8$ for $y$ gives $y = 3x - 4$, which has slope $3$ and a different intercept. The equation $6x - 2y = 10$ becomes $y = 3x - 5$, which is line $k$ itself, so it meets $k$ everywhere. The lines $x + 3y = 6$ (slope $-\frac{1}{3}$) and $3x + y = 5$ (slope $-3$) each cross $k$ once.`,
  },
  [r`What do you know about the slopes of perpendicular lines?`]: {
    question: r`Road $p$ is straight and has slope $-\frac{5}{2}$ on a coordinate grid. Straight road $q$ crosses it at a right angle and goes through $(10, 1)$. Which of these describes road $q$?`,
    options: [
      r`$y = -\frac{2}{5}x + 5$`,
      r`$y = \frac{2}{5}x - 3$`,
      r`$y = \frac{5}{2}x - 24$`,
      r`$y = -\frac{5}{2}x + 26$`,
    ],
    correctAnswer: 1,
    explanation: r`The perpendicular slope is the negative reciprocal of $-\frac{5}{2}$, which is $\frac{2}{5}$, and $y - 1 = \frac{2}{5}(x - 10)$ gives $y = \frac{2}{5}x - 3$. All four choices pass through $(10, 1)$, so only the slope decides. The slope $-\frac{2}{5}$ takes the reciprocal but keeps the sign, $\frac{5}{2}$ changes the sign but does not take the reciprocal, and $-\frac{5}{2}$ is parallel to road $p$.`,
  },
  [r`What are the slopes of a horizontal line and of a vertical line?`]: {
    question: r`A straight fence on a coordinate grid runs along $x = 3$. A second straight fence meets it at a right angle and goes through $(5, -2)$. Which of these describes the second fence?`,
    options: [r`$x = 5$`, r`$x = -2$`, r`$y = 5$`, r`$y = -2$`],
    correctAnswer: 3,
    explanation: r`The line $x = 3$ is vertical, so anything at a right angle to it is horizontal, with slope $0$ and an equation of the form $y = c$. Passing through $(5, -2)$ makes it $y = -2$. The line $x = 5$ is vertical too, so it is parallel to $x = 3$. The choices $x = -2$ and $y = 5$ use the wrong coordinate of the point.`,
  },
  [r`How do you tell whether a point is on a line?`]: {
    question: r`The graph of $3x - 2y = 12$ is drawn in the $xy$-plane. Which of these ordered pairs is on the graph?`,
    options: [r`$(2, -3)$`, r`$(2, 3)$`, r`$(-3, 2)$`, r`$(3, -2)$`],
    correctAnswer: 0,
    explanation: r`Substitute each point. For $(2, -3)$: $3(2) - 2(-3) = 6 + 6 = 12$, so it is on the line. For $(2, 3)$ the left side is $6 - 6 = 0$, for $(-3, 2)$ it is $-9 - 4 = -13$, and for $(3, -2)$ it is $9 + 4 = 13$. Those come from dropping a negative sign or swapping the coordinates.`,
  },
  [r`Midpoint formula?`]: {
    question: r`Point $M(3, -1)$ is the midpoint of the segment from point $A(-2, 4)$ to point $B$. What are the coordinates of point $B$?`,
    options: [r`$(5, -5)$`, r`$(-7, 9)$`, r`$(8, -6)$`, r`$(1, 3)$`],
    correctAnswer: 2,
    explanation: r`The midpoint averages the endpoints, so $\frac{-2 + x}{2} = 3$ gives $x = 8$ and $\frac{4 + y}{2} = -1$ gives $y = -6$. The point $(5, -5)$ is only the change from $A$ to $M$, not the endpoint. The point $(-7, 9)$ steps from $A$ in the wrong direction, and $(1, 3)$ just adds the coordinates of $A$ and $M$.`,
  },
  [r`Distance formula?`]: {
    question: r`On a map drawn in the $xy$-plane, a campsite is at $(-2, 3)$ and a lake is at $(10, -2)$. What is the straight-line distance between them, in coordinate units?`,
    options: [r`$17$`, r`$7$`, r`$12$`, r`$13$`],
    correctAnswer: 3,
    explanation: r`The horizontal change is $10 - (-2) = 12$ and the vertical change is $-2 - 3 = -5$, so $d = \sqrt{12^2 + 5^2} = \sqrt{169} = 13$. The value $17$ adds the two changes without squaring, and $7$ subtracts them. The value $12$ is only the horizontal change and ignores the vertical change.`,
  },
  [r`Two lines are given in standard form. How do you decide whether they are parallel, perpendicular or neither?`]: {
    question: r`In the $xy$-plane, one line has equation $3x + 4y = 12$ and another has equation $4x + 3y = 12$. Which choice gives their slopes and the correct conclusion?`,
    options: [
      r`Parallel: slopes $-\frac{3}{4}$ and $-\frac{3}{4}$`,
      r`Neither: slopes $-\frac{3}{4}$ and $-\frac{4}{3}$`,
      r`Perpendicular: slopes $-\frac{3}{4}$ and $\frac{4}{3}$`,
      r`Perpendicular: slopes $\frac{3}{4}$ and $-\frac{4}{3}$`,
    ],
    correctAnswer: 1,
    explanation: r`Solving for $y$ gives $y = -\frac{3}{4}x + 3$ and $y = -\frac{4}{3}x + 4$. The slopes are not equal, and their product is $+1$, not $-1$, so the lines are neither parallel nor perpendicular. Calling them parallel compares the numbers $3$, $4$ and $12$ without finding slopes. The perpendicular choices each lose a negative sign on one slope; reciprocal slopes need opposite signs to be perpendicular.`,
  },
}
