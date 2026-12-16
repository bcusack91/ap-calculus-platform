import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-lines-slope-forms`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Slope formula?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A wheelchair ramp is drawn in the $xy$-plane as a straight segment from $(2, 1)$ to $(8, 5)$. What is the slope of the ramp?`,
        options: [r`$\frac{3}{2}$`, r`$-\frac{2}{3}$`, r`$\frac{3}{5}$`, r`$\frac{2}{3}$`],
        correctAnswer: 3,
        explanation: r`The slope is $\frac{5 - 1}{8 - 2} = \frac{4}{6} = \frac{2}{3}$. $\frac{3}{2}$ is run over rise, $-\frac{2}{3}$ subtracts the two coordinates in opposite orders, and $\frac{3}{5}$ adds the coordinates instead of subtracting them.`,
      },
      {
        question: r`A ski run is modeled in the $xy$-plane by the straight segment from $(-4, 6)$ down to $(2, -3)$. What is the slope of the ski run?`,
        options: [r`$-\frac{2}{3}$`, r`$\frac{3}{2}$`, r`$\frac{9}{2}$`, r`$-\frac{3}{2}$`],
        correctAnswer: 3,
        explanation: r`The slope is $\frac{-3 - 6}{2 - (-4)} = \frac{-9}{6} = -\frac{3}{2}$. $-\frac{2}{3}$ is run over rise, $\frac{3}{2}$ loses the negative sign, and $\frac{9}{2}$ comes from writing the run as $2 - 4$ instead of $2 - (-4)$.`,
      },
      {
        question: r`A conveyor belt is drawn on a coordinate grid as a straight segment from $(-1, 4)$ to $(a, 12)$, and it rises $2$ units for every unit it moves to the right. What is the value of $a$?`,
        options: [r`$3$`, r`$5$`, r`$15$`, r`$7$`],
        correctAnswer: 0,
        explanation: r`The rise is $12 - 4 = 8$, so $\frac{8}{a + 1} = 2$ gives $a + 1 = 4$ and $a = 3$. $5$ writes the run as $a - 1$, $15$ multiplies the rise by the slope instead of dividing, and $7$ adds the $y$-values to get the rise.`,
      },
      {
        question: r`A tank drains at a constant rate. It holds $90$ liters after $4$ minutes and $60$ liters after $10$ minutes. When volume, in liters, is graphed against time, in minutes, what is the slope of the line?`,
        options: [r`$5$`, r`$-5$`, r`$-\frac{1}{5}$`, r`$-30$`],
        correctAnswer: 1,
        explanation: r`The slope is $\frac{60 - 90}{10 - 4} = \frac{-30}{6} = -5$ liters per minute. $5$ drops the sign of a falling volume, $-\frac{1}{5}$ is the change in time over the change in volume, and $-30$ is only the change in volume.`,
      },
      {
        question: r`A car has $46$ liters of fuel after driving $100$ kilometers and $40$ liters after driving $250$ kilometers. If fuel $f$, in liters, is a linear function of distance $d$, in kilometers, what is the slope of the graph of $f$ against $d$?`,
        options: [r`$-25$`, r`$-0.04$`, r`$0.04$`, r`$-0.4$`],
        correctAnswer: 1,
        explanation: r`The slope is $\frac{40 - 46}{250 - 100} = \frac{-6}{150} = -0.04$ liters per kilometer. $-25$ divides the distance by the fuel, $0.04$ drops the negative sign, and $-0.4$ misplaces the decimal point in $6 \div 150$.`,
      },
      {
        question: r`The points $(-2, -1)$, $(1, 5)$ and $(4, c)$ all lie on one line in the $xy$-plane. What is the value of $c$?`,
        options: [r`$11$`, r`$7$`, r`$8$`, r`$13$`],
        correctAnswer: 0,
        explanation: r`The slope between the first two points is $\frac{5 - (-1)}{1 - (-2)} = \frac{6}{3} = 2$. From $x = 1$ to $x = 4$ the run is $3$, so $y$ rises by $6$ to $11$. $7$ adds the slope only once, $8$ adds the run instead of the rise, and $13$ multiplies the slope by $4$ rather than by the run of $3$.`,
      },
    ],
  },
  [r`Slope-intercept form?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A plumber's bill is modeled by $C = 65h + 40$, where $C$ is the total charge in dollars for a visit lasting $h$ hours. What does the $40$ stand for?`,
        options: [r`The amount charged for each hour of the work`, r`The number of hours in a visit of 65 dollars`, r`The total charged for a visit of just one hour`, r`The fee charged before any hours are worked`],
        correctAnswer: 3,
        explanation: r`In $y = mx + b$ the constant $b$ is the value when the input is $0$, so $40$ dollars is charged at $h = 0$. The charge for each hour is the slope, $65$. A one-hour visit costs $65 + 40 = 105$ dollars, and $40$ is not a number of hours.`,
      },
      {
        question: r`A line in the $xy$-plane crosses the $y$-axis at $(0, -3)$ and rises $2$ units for every $5$ units it moves to the right. Which of these is an equation of the line?`,
        options: [r`$y = \frac{5}{2}x - 3$`, r`$y = -3x + \frac{2}{5}$`, r`$y = \frac{2}{5}x - 3$`, r`$y = \frac{2}{5}x + 3$`],
        correctAnswer: 2,
        explanation: r`The slope is rise over run, $\frac{2}{5}$, and the $y$-intercept is $-3$, so $y = \frac{2}{5}x - 3$. A slope of $\frac{5}{2}$ is run over rise, $y = -3x + \frac{2}{5}$ swaps the slope and the intercept, and $+3$ has the wrong sign for the intercept.`,
      },
      {
        question: r`A line in the $xy$-plane has a slope of $-4$ and a $y$-intercept of $7$. What is the $y$-coordinate of the point on the line where $x = 3$?`,
        options: [r`$19$`, r`$17$`, r`$-5$`, r`$-19$`],
        correctAnswer: 2,
        explanation: r`The line is $y = -4x + 7$, so at $x = 3$, $y = -12 + 7 = -5$. $19$ uses a slope of $+4$, $17$ swaps the slope and the intercept to get $7(3) - 4$, and $-19$ subtracts the intercept instead of adding it.`,
      },
      {
        question: r`The line $y = 3x + b$ passes through the point $(2, -1)$ in the $xy$-plane. What is the value of $b$?`,
        options: [r`$-7$`, r`$5$`, r`$-1$`, r`$7$`],
        correctAnswer: 0,
        explanation: r`Substituting gives $-1 = 3(2) + b$, so $b = -1 - 6 = -7$. $5$ comes from putting $2$ in for $y$ and $-1$ in for $x$, $-1$ treats the point's $y$-coordinate as the intercept, and $7$ has the wrong sign.`,
      },
      {
        question: r`The amount of water $w$, in liters, left in a dispenser after $d$ days is modeled by $w = 12 - 0.5d$. According to the model, how does the amount of water change each day?`,
        options: [r`It falls by $0.5$ liters each day`, r`It rises by $0.5$ liters each day`, r`It falls by $12$ liters each day`, r`It rises by $12$ liters each day`],
        correctAnswer: 0,
        explanation: r`Rewritten as $w = -0.5d + 12$, the slope is $-0.5$, so the water falls by $0.5$ liters each day. A rise ignores the negative sign on the $d$ term, and $12$ is the $y$-intercept, the amount at day $0$, not a daily change.`,
      },
      {
        question: r`A line has a slope of $-3$ and crosses the $y$-axis at the same point as the line $y = 5x - 2$. Which of these is an equation of the line?`,
        options: [r`$y = -3x + 5$`, r`$y = -3x - 2$`, r`$y = 5x - 3$`, r`$y = -3x + 2$`],
        correctAnswer: 1,
        explanation: r`The line $y = 5x - 2$ has $y$-intercept $-2$, so the new line is $y = -3x - 2$. $y = -3x + 5$ takes the old slope as the intercept, $y = 5x - 3$ keeps the old slope and uses $-3$ as the intercept, and $+2$ has the wrong sign.`,
      },
    ],
  },
  [r`Point-slope form?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A line in the $xy$-plane has a slope of $-3$ and passes through $(-2, 5)$. Which of these is an equation of the line?`,
        options: [r`$y - 5 = -3(x + 2)$`, r`$y + 5 = -3(x - 2)$`, r`$y - 5 = -3(x - 2)$`, r`$y + 2 = -3(x - 5)$`],
        correctAnswer: 0,
        explanation: r`Point-slope form is $y - y_1 = m(x - x_1)$, so $y - 5 = -3(x - (-2)) = -3(x + 2)$. $y + 5 = -3(x - 2)$ flips both signs, $y - 5 = -3(x - 2)$ forgets that subtracting $-2$ gives $x + 2$, and $y + 2 = -3(x - 5)$ swaps the coordinates.`,
      },
      {
        question: r`A line is written as $y + 4 = \frac{1}{2}(x - 6)$. Which slope and point on the line can be read directly from this equation?`,
        options: [r`Slope $\frac{1}{2}$ through $(6, -4)$`, r`Slope $\frac{1}{2}$ through $(-6, 4)$`, r`Slope $\frac{1}{2}$ through $(-4, 6)$`, r`Slope $2$ through $(6, -4)$`],
        correctAnswer: 0,
        explanation: r`Matching $y - y_1 = m(x - x_1)$: $y + 4$ is $y - (-4)$, so the point is $(6, -4)$ and the slope is $\frac{1}{2}$. $(-6, 4)$ reads the signs as they appear, $(-4, 6)$ swaps the coordinates, and a slope of $2$ inverts the multiplier.`,
      },
      {
        question: r`The line $y - 1 = 4(x - 3)$ is rewritten in the form $y = mx + b$. Which of these is the result?`,
        options: [r`$y = 4x - 2$`, r`$y = 4x - 13$`, r`$y = 4x - 11$`, r`$y = 4x - 12$`],
        correctAnswer: 2,
        explanation: r`Distributing gives $y - 1 = 4x - 12$, and adding $1$ gives $y = 4x - 11$. $y = 4x - 2$ does not multiply the $3$ by $4$, $y = 4x - 13$ subtracts $1$ instead of adding it, and $y = 4x - 12$ forgets the $1$ altogether.`,
      },
      {
        question: r`A kite string is drawn on a coordinate grid as a straight segment that starts at $(2, 7)$ and climbs $3$ units for each unit it moves to the right. What is the $y$-coordinate of the string where $x = 6$?`,
        options: [r`$19$`, r`$25$`, r`$18$`, r`$11$`],
        correctAnswer: 0,
        explanation: r`From $y - 7 = 3(x - 2)$, at $x = 6$: $y - 7 = 3(4) = 12$, so $y = 19$. $25$ multiplies the slope by $6$ instead of by the change in $x$, $18$ leaves out the starting value of $7$, and $11$ adds the change in $x$ without the slope.`,
      },
      {
        question: r`Two hours into a climb, a hiker is at an elevation of $1{,}200$ meters and is gaining $150$ meters each hour. Which equation relates her elevation $E$, in meters, to the time $t$, in hours, since the climb began?`,
        options: [r`$E - 2 = 150(t - 1{,}200)$`, r`$E + 1{,}200 = 150(t + 2)$`, r`$E - 1{,}200 = 150(t + 2)$`, r`$E - 1{,}200 = 150(t - 2)$`],
        correctAnswer: 3,
        explanation: r`The known point is $(t, E) = (2, 1{,}200)$ and the slope is $150$, so $E - 1{,}200 = 150(t - 2)$. $E - 2 = 150(t - 1{,}200)$ swaps the coordinates, and the two equations with $t + 2$ have the wrong sign: at $t = 2$ they do not give $E = 1{,}200$.`,
      },
      {
        question: r`In the $xy$-plane, where does the line $y + 2 = -\frac{3}{4}(x - 8)$ cross the $y$-axis?`,
        options: [r`$(0, 6)$`, r`$(0, -8)$`, r`$(0, 4)$`, r`$(0, 8)$`],
        correctAnswer: 2,
        explanation: r`Set $x = 0$: $y + 2 = -\frac{3}{4}(-8) = 6$, so $y = 4$. $(0, 6)$ stops before subtracting the $2$, $(0, -8)$ loses the sign and uses $y + 2 = -6$, and $(0, 8)$ adds the $2$ instead of subtracting it.`,
      },
    ],
  },
  [r`Standard form of a line, and how do you read its slope and intercepts?`]: {
    kind: 'calc',
    more: [
      {
        question: r`At which point does the graph of $4x - 3y = 36$ meet the $x$-axis in the $xy$-plane?`,
        options: [r`$(0, -12)$`, r`$(9, 0)$`, r`$(-12, 0)$`, r`$(0, 9)$`],
        correctAnswer: 1,
        explanation: r`On the $x$-axis $y = 0$, so $4x = 36$ and $x = 9$: the point is $(9, 0)$. $(0, -12)$ is the $y$-intercept, $(-12, 0)$ puts that value on the wrong axis, and $(0, 9)$ puts the right value on the wrong axis.`,
      },
      {
        question: r`Along the graph of $6x + 9y = 5$ in the $xy$-plane, how does $y$ change each time $x$ increases by $1$?`,
        options: [r`$y$ decreases by $\frac{2}{3}$`, r`$y$ increases by $\frac{2}{3}$`, r`$y$ decreases by $\frac{3}{2}$`, r`$y$ increases by $\frac{5}{9}$`],
        correctAnswer: 0,
        explanation: r`The slope of $Ax + By = C$ is $-\frac{A}{B} = -\frac{6}{9} = -\frac{2}{3}$, so $y$ falls by $\frac{2}{3}$ for each $1$ in $x$. An increase drops the negative sign, $\frac{3}{2}$ uses $\frac{B}{A}$, and $\frac{5}{9}$ is the $y$-intercept, not the slope.`,
      },
      {
        question: r`The line $kx + 4y = 12$, where $k$ is a constant, has a slope of $-\frac{3}{2}$ in the $xy$-plane. What is the value of $k$?`,
        options: [r`$-6$`, r`$\frac{8}{3}$`, r`$6$`, r`$-\frac{8}{3}$`],
        correctAnswer: 2,
        explanation: r`The slope is $-\frac{A}{B} = -\frac{k}{4}$, and $-\frac{k}{4} = -\frac{3}{2}$ gives $k = 6$. $-6$ leaves out the negative sign in $-\frac{A}{B}$, and $\frac{8}{3}$ and $-\frac{8}{3}$ come from using $\frac{B}{A}$ for the slope.`,
      },
      {
        question: r`The line $2x + 3y = 18$ and the two coordinate axes enclose a triangle in the $xy$-plane. What is the area of the triangle, in square units?`,
        options: [r`$54$`, r`$27$`, r`$15$`, r`$3$`],
        correctAnswer: 1,
        explanation: r`Setting $y = 0$ gives the $x$-intercept $9$, and setting $x = 0$ gives the $y$-intercept $6$. The legs are $9$ and $6$, so the area is $\frac{1}{2}(9)(6) = 27$. $54$ forgets the $\frac{1}{2}$, $15$ adds the intercepts, and $3$ uses the coefficients $2$ and $3$ as the legs.`,
      },
      {
        question: r`The line $y = \frac{2}{3}x - 4$ is rewritten in the form $Ax + By = C$. Which of these equations is the same line?`,
        options: [r`$2x + 3y = 12$`, r`$2x - 3y = 12$`, r`$2x - 3y = -12$`, r`$3x - 2y = 12$`],
        correctAnswer: 1,
        explanation: r`Multiply by $3$: $3y = 2x - 12$, so $2x - 3y = 12$. Check: its slope is $-\frac{2}{-3} = \frac{2}{3}$ and at $x = 0$, $y = -4$. $2x + 3y = 12$ has slope $-\frac{2}{3}$, $2x - 3y = -12$ has $y$-intercept $+4$, and $3x - 2y = 12$ has slope $\frac{3}{2}$.`,
      },
      {
        question: r`The graph of $5x + 2y = -30$ is drawn in the $xy$-plane. Which choice gives the two points where it crosses the axes?`,
        options: [r`$(6, 0)$ and $(0, 15)$`, r`$(-15, 0)$ and $(0, -6)$`, r`$(-6, 0)$ and $(0, 15)$`, r`$(-6, 0)$ and $(0, -15)$`],
        correctAnswer: 3,
        explanation: r`With $y = 0$, $5x = -30$ gives $x = -6$; with $x = 0$, $2y = -30$ gives $y = -15$. The pair $(6, 0)$ and $(0, 15)$ drops both negative signs, $(-15, 0)$ and $(0, -6)$ puts each value on the wrong axis, and $(0, 15)$ has a sign error.`,
      },
    ],
  },
  [r`How do you find the equation of a line through two points?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A cable is drawn in the $xy$-plane as a straight line through $(2, 3)$ and $(6, 5)$. Which of these is an equation of the line?`,
        options: [r`$y = \frac{1}{2}x + 2$`, r`$y = 2x - 1$`, r`$y = \frac{1}{2}x + 3$`, r`$y = \frac{1}{2}x - 2$`],
        correctAnswer: 0,
        explanation: r`The slope is $\frac{5 - 3}{6 - 2} = \frac{1}{2}$, and $y - 3 = \frac{1}{2}(x - 2)$ simplifies to $y = \frac{1}{2}x + 2$. $y = 2x - 1$ inverts the slope, $+3$ uses the point's $y$-coordinate as the intercept, and $-2$ has a sign error; neither of those two lines contains $(6, 5)$.`,
      },
      {
        question: r`A line in the $xy$-plane passes through $(-3, 10)$ and $(3, -2)$. At which point does the line cross the $x$-axis?`,
        options: [r`$(4, 0)$`, r`$(-2, 0)$`, r`$(8, 0)$`, r`$(2, 0)$`],
        correctAnswer: 3,
        explanation: r`The slope is $\frac{-2 - 10}{3 - (-3)} = -2$, and $y - 10 = -2(x + 3)$ gives $y = -2x + 4$. Setting $y = 0$ gives $x = 2$. $(4, 0)$ uses the $y$-intercept value, $(-2, 0)$ has a sign error, and $(8, 0)$ multiplies $4$ by $2$ instead of dividing when solving $0 = -2x + 4$.`,
      },
      {
        question: r`A seedling grows at a constant rate. It is $14$ centimeters tall on day $3$ and $26$ centimeters tall on day $9$. Which equation gives its height $h$, in centimeters, on day $d$?`,
        options: [r`$h = 2d + 14$`, r`$h = 2d + 8$`, r`$h = 2d + 20$`, r`$h = \frac{1}{2}d + 8$`],
        correctAnswer: 1,
        explanation: r`The slope is $\frac{26 - 14}{9 - 3} = 2$, and $h - 14 = 2(d - 3)$ gives $h = 2d + 8$. $+14$ treats the day-3 height as the starting height, $+20$ adds $6$ instead of subtracting it, and $\frac{1}{2}$ is the change in days over the change in height.`,
      },
      {
        question: r`For a linear function $f$, $f(2) = 9$ and $f(5) = 3$. What is the value of $f(0)$?`,
        options: [r`$5$`, r`$11$`, r`$15$`, r`$13$`],
        correctAnswer: 3,
        explanation: r`The slope is $\frac{3 - 9}{5 - 2} = -2$, so $f(x) - 9 = -2(x - 2)$ and $f(0) = 9 + 4 = 13$. $5$ moves the wrong way from $9$, $11$ steps back only one unit of $x$ instead of two, and $15$ steps back three units.`,
      },
      {
        question: r`A ladder leaning on a wall is drawn on a coordinate grid: its top touches the wall at $(0, 6)$ and its foot rests on the ground at $(4, 0)$. Which of these equations describes the ladder?`,
        options: [r`$3x + 2y = 12$`, r`$2x + 3y = 12$`, r`$3x - 2y = 12$`, r`$3x + 2y = 6$`],
        correctAnswer: 0,
        explanation: r`The slope is $\frac{0 - 6}{4 - 0} = -\frac{3}{2}$, so $y = -\frac{3}{2}x + 6$, which is $3x + 2y = 12$. Check both points: $0 + 12 = 12$ and $12 + 0 = 12$. In $2x + 3y = 12$ the point $(0, 6)$ gives $18$, in $3x - 2y = 12$ it gives $-12$, and $3x + 2y = 6$ fails at $(4, 0)$.`,
      },
      {
        question: r`A straight road on a coordinate grid goes through $(-1, 7)$ and $(3, -5)$. Which of these equations describes the road?`,
        options: [r`$y - 7 = -3(x - 1)$`, r`$y + 5 = 3(x - 3)$`, r`$y - 7 = -\frac{1}{3}(x + 1)$`, r`$y - 7 = -3(x + 1)$`],
        correctAnswer: 3,
        explanation: r`The slope is $\frac{-5 - 7}{3 - (-1)} = \frac{-12}{4} = -3$, and using $(-1, 7)$ gives $y - 7 = -3(x + 1)$. $x - 1$ has the wrong sign for the point's $x$-coordinate, a slope of $3$ loses the negative sign, and $-\frac{1}{3}$ is run over rise.`,
      },
    ],
  },
  [r`What do you know about the slopes of parallel lines?`]: {
    kind: 'calc',
    more: [
      {
        question: r`One rail of a track lies along $y = -\frac{3}{4}x + 2$ on a coordinate grid. The other rail never meets it and goes through $(8, 1)$. Which equation describes the other rail?`,
        options: [r`$y = -\frac{3}{4}x + 1$`, r`$y = -\frac{3}{4}x + 7$`, r`$y = \frac{3}{4}x - 5$`, r`$y = -\frac{3}{4}x - 5$`],
        correctAnswer: 1,
        explanation: r`Parallel lines have equal slopes, so $y - 1 = -\frac{3}{4}(x - 8)$, which gives $y = -\frac{3}{4}x + 7$. $+1$ uses the point's $y$-coordinate as the intercept, $\frac{3}{4}x - 5$ contains the point but has the wrong slope sign, and $-5$ subtracts $6$ instead of adding it.`,
      },
      {
        question: r`In the $xy$-plane, the lines $kx + 3y = 9$ and $2x - y = 5$ are parallel, where $k$ is a constant. What is the value of $k$?`,
        options: [r`$6$`, r`$\frac{3}{2}$`, r`$-6$`, r`$-\frac{3}{2}$`],
        correctAnswer: 2,
        explanation: r`The second line is $y = 2x - 5$, slope $2$. The first has slope $-\frac{k}{3}$, and $-\frac{k}{3} = 2$ gives $k = -6$. $6$ drops the negative sign, $\frac{3}{2}$ makes the lines perpendicular instead, and $-\frac{3}{2}$ combines both slips.`,
      },
      {
        question: r`The equations $y = 2x + 6$ and $6x - 3y = c$, where $c$ is a constant, have the same slope. For which value of $c$ are they the same line rather than two parallel lines?`,
        options: [r`$18$`, r`$-18$`, r`$6$`, r`$-2$`],
        correctAnswer: 1,
        explanation: r`Solving $6x - 3y = c$ for $y$ gives $y = 2x - \frac{c}{3}$. Equal slopes with equal intercepts mean one line, so $-\frac{c}{3} = 6$ and $c = -18$; any other $c$ gives a parallel line. $18$ has a sign error, $6$ copies the intercept, and $-2$ divides $6$ by $-3$ instead of multiplying.`,
      },
      {
        question: r`Quadrilateral $ABCD$ is a parallelogram in the $xy$-plane with $A(-1, 2)$ and $B(5, 4)$. Side $DC$ is opposite side $AB$. What is the slope of side $DC$?`,
        options: [r`$3$`, r`$\frac{1}{3}$`, r`$-3$`, r`$-\frac{1}{3}$`],
        correctAnswer: 1,
        explanation: r`Opposite sides of a parallelogram are parallel, so $DC$ has the slope of $AB$: $\frac{4 - 2}{5 - (-1)} = \frac{2}{6} = \frac{1}{3}$. $3$ is run over rise, $-3$ is the slope of a perpendicular line, and $-\frac{1}{3}$ has a sign error.`,
      },
      {
        question: r`Which pair of equations has graphs in the $xy$-plane that are two different lines with no point in common?`,
        options: [r`$y = 3x + 2$ and $y = 3x - 7$`, r`$y = 3x + 2$ and $y = -3x + 2$`, r`$y = 3x + 2$ and $2y = 6x + 4$`, r`$y = 3x + 2$ and $y = \frac{1}{3}x + 2$`],
        correctAnswer: 0,
        explanation: r`Parallel lines need equal slopes and different $y$-intercepts: $y = 3x + 2$ and $y = 3x - 7$. $2y = 6x + 4$ simplifies to $y = 3x + 2$, the same line. The lines with slopes $-3$ and $\frac{1}{3}$ have different slopes, so each crosses $y = 3x + 2$ at $(0, 2)$.`,
      },
      {
        question: r`On a coordinate grid, fence $p$ runs straight from $(0, 1)$ to $(4, 9)$. Fence $q$ is straight, never meets the line of fence $p$, and goes through a post at $(-2, 3)$. At what $y$-value does the line of fence $q$ cross the $y$-axis?`,
        options: [r`$7$`, r`$1$`, r`$-1$`, r`$2$`],
        correctAnswer: 0,
        explanation: r`Fence $p$ has slope $\frac{9 - 1}{4 - 0} = 2$, so fence $q$ lies on $y - 3 = 2(x + 2)$, or $y = 2x + 7$. $1$ is the intercept of fence $p$, which parallel lines do not share, $-1$ subtracts $4$ instead of adding it, and $2$ uses the perpendicular slope $-\frac{1}{2}$.`,
      },
    ],
  },
  [r`What do you know about the slopes of perpendicular lines?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Line $\ell$ passes through $(3, 4)$ and $(7, 6)$ in the $xy$-plane. What is the slope of any line perpendicular to line $\ell$?`,
        options: [r`$2$`, r`$-\frac{1}{2}$`, r`$\frac{1}{2}$`, r`$-2$`],
        correctAnswer: 3,
        explanation: r`Line $\ell$ has slope $\frac{6 - 4}{7 - 3} = \frac{1}{2}$, and the negative reciprocal is $-2$. $2$ takes the reciprocal without changing the sign, $-\frac{1}{2}$ changes the sign without taking the reciprocal, and $\frac{1}{2}$ is the slope of a parallel line.`,
      },
      {
        question: r`In the $xy$-plane, the line $kx + 2y = 8$ is perpendicular to the line $y = \frac{2}{3}x$, where $k$ is a constant. What is the value of $k$?`,
        options: [r`$-3$`, r`$\frac{4}{3}$`, r`$3$`, r`$-\frac{4}{3}$`],
        correctAnswer: 2,
        explanation: r`A line perpendicular to slope $\frac{2}{3}$ has slope $-\frac{3}{2}$. The line $kx + 2y = 8$ has slope $-\frac{k}{2}$, so $-\frac{k}{2} = -\frac{3}{2}$ and $k = 3$. $-3$ gives slope $\frac{3}{2}$, $-\frac{4}{3}$ gives slope $\frac{2}{3}$, a parallel line, and $\frac{4}{3}$ gives slope $-\frac{2}{3}$.`,
      },
      {
        question: r`A line in the $xy$-plane is perpendicular to $y = 3x + 1$ and passes through $(6, 2)$. At which point does this line cross the $y$-axis?`,
        options: [r`$(0, 4)$`, r`$(0, 0)$`, r`$(0, 20)$`, r`$(0, -16)$`],
        correctAnswer: 0,
        explanation: r`The perpendicular slope is $-\frac{1}{3}$, so $y - 2 = -\frac{1}{3}(x - 6)$, which gives $y = -\frac{1}{3}x + 4$. $(0, 0)$ uses slope $\frac{1}{3}$, $(0, 20)$ uses slope $-3$, and $(0, -16)$ uses the parallel slope $3$.`,
      },
      {
        question: r`A triangle in the $xy$-plane has vertices $P(0, 0)$, $Q(4, 2)$ and $R(3, 4)$. Which choice correctly locates its right angle?`,
        options: [r`At $Q$: slopes $\frac{1}{2}$ and $-2$ have product $-1$`, r`At $P$: slopes $\frac{1}{2}$ and $\frac{4}{3}$ have product $-1$`, r`At $R$: slopes $-2$ and $\frac{4}{3}$ have product $-1$`, r`At $R$: slopes $2$ and $-\frac{1}{2}$ have product $-1$`],
        correctAnswer: 0,
        explanation: r`Side $PQ$ has slope $\frac{2}{4} = \frac{1}{2}$, side $QR$ has slope $\frac{4 - 2}{3 - 4} = -2$, and side $PR$ has slope $\frac{4}{3}$. Only $\frac{1}{2}$ and $-2$ multiply to $-1$, and those sides meet at $Q$. The other choices either multiply slopes whose product is not $-1$ or list slopes that are not the slopes of the sides at $R$.`,
      },
      {
        question: r`Line $m$ passes through the origin and is perpendicular to the line $2x + 5y = 10$ in the $xy$-plane. Which of these points lies on line $m$?`,
        options: [r`$(10, 4)$`, r`$(5, -2)$`, r`$(4, 10)$`, r`$(2, -5)$`],
        correctAnswer: 2,
        explanation: r`$2x + 5y = 10$ has slope $-\frac{2}{5}$, so line $m$ has slope $\frac{5}{2}$ and equation $y = \frac{5}{2}x$; $(4, 10)$ fits. $(10, 4)$ is on the line with slope $\frac{2}{5}$, $(5, -2)$ on the line with slope $-\frac{2}{5}$, and $(2, -5)$ on the line with slope $-\frac{5}{2}$.`,
      },
      {
        question: r`On a coordinate grid, street $p$ runs straight from $(1, 1)$ to $(5, 4)$. Street $q$ is straight, meets street $p$ at a right angle at $(5, 4)$, and also goes through $(2, c)$. What is the value of $c$?`,
        options: [r`$0$`, r`$\frac{25}{4}$`, r`$\frac{7}{4}$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`Street $p$ has slope $\frac{3}{4}$, so street $q$ has slope $-\frac{4}{3}$: $\frac{c - 4}{2 - 5} = -\frac{4}{3}$ gives $c - 4 = 4$ and $c = 8$. $0$ uses slope $\frac{4}{3}$, $\frac{25}{4}$ uses slope $-\frac{3}{4}$, and $\frac{7}{4}$ uses the parallel slope $\frac{3}{4}$.`,
      },
    ],
  },
  [r`What are the slopes of a horizontal line and of a vertical line?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A flagpole is drawn in the $xy$-plane as the segment from $(4, -1)$ to $(4, 6)$. Which statement about the slope of the line containing the flagpole is true?`,
        options: [r`The slope is $0$`, r`The slope is $7$`, r`The slope is undefined`, r`The slope is $\frac{1}{7}$`],
        correctAnswer: 2,
        explanation: r`Both points have $x = 4$, so the line is vertical: the run is $4 - 4 = 0$ and $\frac{7}{0}$ is undefined. A slope of $0$ belongs to a horizontal line, $7$ is only the rise, and $\frac{1}{7}$ cannot be formed because the run is $0$, not $1$.`,
      },
      {
        question: r`A shelf is drawn in the $xy$-plane as the segment from $(-3, 5)$ to $(8, 5)$. Which statement about the slope of the line containing the shelf is true?`,
        options: [r`The slope is $0$`, r`The slope is undefined`, r`The slope is $11$`, r`The slope is $\frac{5}{11}$`],
        correctAnswer: 0,
        explanation: r`Both points have $y = 5$, so the line is horizontal: the rise is $5 - 5 = 0$ and $\frac{0}{11} = 0$. An undefined slope belongs to a vertical line, $11$ is only the run, and $\frac{5}{11}$ uses a $y$-coordinate in place of the rise.`,
      },
      {
        question: r`Two nails are hammered into a board at $(-6, 2)$ and $(-6, 9)$ on a coordinate grid, and a string is pulled tight between them. Which equation describes the string?`,
        options: [r`$y = -6$`, r`$y = 7$`, r`$x = -6$`, r`$x = 7$`],
        correctAnswer: 2,
        explanation: r`Every point on the line has $x$-coordinate $-6$, so the line is vertical with equation $x = -6$. $y = -6$ is a horizontal line, and $7$ is only the difference of the $y$-coordinates, so neither $y = 7$ nor $x = 7$ contains the two points.`,
      },
      {
        question: r`A swimming lane on a coordinate grid runs in the same direction as the $x$-axis and contains a buoy at $(3, -4)$. Which equation describes the lane?`,
        options: [r`$x = 3$`, r`$y = 3$`, r`$x = -4$`, r`$y = -4$`],
        correctAnswer: 3,
        explanation: r`A line parallel to the $x$-axis is horizontal, with slope $0$, so every point has the same $y$-coordinate: $y = -4$. $x = 3$ is the vertical line through the point, and $y = 3$ and $x = -4$ attach each coordinate to the wrong variable.`,
      },
      {
        question: r`A line in the $xy$-plane is perpendicular to the line $y = 7$ and passes through $(-2, 9)$. Which of these is an equation of the line?`,
        options: [r`$y = 9$`, r`$x = 9$`, r`$x = -2$`, r`$y = -2$`],
        correctAnswer: 2,
        explanation: r`$y = 7$ is horizontal, so a perpendicular line is vertical, and the vertical line through $(-2, 9)$ is $x = -2$. $y = 9$ is parallel to $y = 7$, and $x = 9$ and $y = -2$ attach each coordinate to the wrong variable.`,
      },
      {
        question: r`A beam is drawn on a coordinate grid with its ends at $(2, k)$ and $(-4, 3k - 8)$, where $k$ is a constant. The beam is perfectly horizontal. What is the value of $k$?`,
        options: [r`$-2$`, r`$2$`, r`$\frac{8}{3}$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`A horizontal line has slope $0$, so the $y$-coordinates are equal: $k = 3k - 8$, which gives $k = 4$. $-2$ and $2$ come from sign errors in solving, such as $k + 3k - 8 = 0$, and $\frac{8}{3}$ sets $3k - 8$ equal to $0$ instead of to $k$.`,
      },
    ],
  },
  [r`How do you tell whether a point is on a line?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A machine's output follows the rule $y = 2x - 5$. The reading $(k, 7)$ fits the rule exactly, so it is on the graph of the rule. What is the value of $k$?`,
        options: [r`$6$`, r`$9$`, r`$1$`, r`$12$`],
        correctAnswer: 0,
        explanation: r`Substitute $x = k$ and $y = 7$: $7 = 2k - 5$, so $2k = 12$ and $k = 6$. $9$ puts the $7$ in for $x$, $1$ subtracts $5$ instead of adding it before dividing, and $12$ forgets to divide by $2$.`,
      },
      {
        question: r`The point $(3, -2)$ lies on the graph of exactly one of these equations in the $xy$-plane. Which one?`,
        options: [r`$4x - 3y = 6$`, r`$4x + 3y = 6$`, r`$3x + 4y = 6$`, r`$4x + 3y = 18$`],
        correctAnswer: 1,
        explanation: r`Substituting into $4x + 3y$ gives $4(3) + 3(-2) = 12 - 6 = 6$, so the point is on $4x + 3y = 6$. $4x - 3y$ gives $18$, not $6$; $3x + 4y$ gives $9 - 8 = 1$; and $4x + 3y = 18$ needs the left side to be $18$, which happens only if the sign of $-2$ is lost.`,
      },
      {
        question: r`Three of these points are on the line $y = -3x + 4$ in the $xy$-plane. Which point is NOT on the line?`,
        options: [r`$(2, -2)$`, r`$(-2, -2)$`, r`$(-1, 7)$`, r`$(3, -5)$`],
        correctAnswer: 1,
        explanation: r`At $x = -2$ the line has $y = -3(-2) + 4 = 10$, not $-2$, so $(-2, -2)$ is not on it. The others check: $-3(2) + 4 = -2$, $-3(-1) + 4 = 7$, and $-3(3) + 4 = -5$.`,
      },
      {
        question: r`The ordered pair $(-2, 5)$ satisfies $3x + ky = 4$, where $k$ is a constant, so it is on the graph of that equation. What is the value of $k$?`,
        options: [r`$-2$`, r`$-\frac{2}{5}$`, r`$\frac{11}{2}$`, r`$2$`],
        correctAnswer: 3,
        explanation: r`Substituting gives $3(-2) + 5k = 4$, so $5k = 10$ and $k = 2$. $-\frac{2}{5}$ uses $+6$ for $3(-2)$, $\frac{11}{2}$ puts $5$ in for $x$ and $-2$ in for $y$, and $-2$ has a sign error in the last step.`,
      },
      {
        question: r`A student wants to know whether the point $(8, 6)$ is on the line $y = \frac{1}{2}x + 3$. Which conclusion is correct?`,
        options: [r`On it: at $x = 8$ the line has $y = 6$`, r`Not on it: at $x = 8$ the line has $y = 7$`, r`Not on it: at $x = 8$ the line has $y = 4$`, r`On it: at $x = 6$ the line has $y = 8$`],
        correctAnswer: 1,
        explanation: r`Substituting $x = 8$ gives $y = \frac{1}{2}(8) + 3 = 7$, which is not $6$, so the point is not on the line. $y = 6$ is a miscalculation, $y = 4$ leaves out the $+3$, and using $x = 6$ with $y = 8$ swaps the coordinates and is also false, since $x = 6$ gives $y = 6$.`,
      },
      {
        question: r`The point $(-2, b)$ lies on the graph of $3x - 4y = 10$ in the $xy$-plane. What is the value of $b$?`,
        options: [r`$4$`, r`$\frac{2}{3}$`, r`$1$`, r`$-4$`],
        correctAnswer: 3,
        explanation: r`Substituting gives $3(-2) - 4b = 10$, so $-4b = 16$ and $b = -4$. $4$ loses the negative sign, $\frac{2}{3}$ puts $b$ in for $x$ and $-2$ in for $y$, and $1$ uses $+6$ for $3(-2)$.`,
      },
    ],
  },
  [r`Midpoint formula?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A bridge is drawn in the $xy$-plane as the segment from $(-4, 7)$ to $(10, -3)$. A support is placed at the midpoint of the bridge. What are the coordinates of the support?`,
        options: [r`$(7, 5)$`, r`$(6, 4)$`, r`$(3, 2)$`, r`$(7, -5)$`],
        correctAnswer: 2,
        explanation: r`Average each pair: $\frac{-4 + 10}{2} = 3$ and $\frac{7 + (-3)}{2} = 2$, so the midpoint is $(3, 2)$. $(7, 5)$ and $(7, -5)$ halve the differences of the coordinates instead of the sums, and $(6, 4)$ adds the coordinates without dividing by $2$.`,
      },
      {
        question: r`The endpoints of a diameter of a circle in the $xy$-plane are $(-5, -2)$ and $(3, 8)$. What are the coordinates of the center of the circle?`,
        options: [r`$(4, 5)$`, r`$(-2, 6)$`, r`$(1, -3)$`, r`$(-1, 3)$`],
        correctAnswer: 3,
        explanation: r`The center is the midpoint of a diameter: $\frac{-5 + 3}{2} = -1$ and $\frac{-2 + 8}{2} = 3$. $(4, 5)$ halves the differences instead of the sums, $(-2, 6)$ does not divide by $2$, and $(1, -3)$ has both signs wrong.`,
      },
      {
        question: r`Two towns sit at the $18$-kilometer and $46$-kilometer markers of a straight highway. A rest stop is built exactly halfway between them. At which kilometer marker is the rest stop?`,
        options: [r`$14$`, r`$28$`, r`$32$`, r`$64$`],
        correctAnswer: 2,
        explanation: r`The halfway point is the average of the two positions: $\frac{18 + 46}{2} = 32$. $14$ is half the distance between the towns, which is not a position, $28$ is the whole distance between them, and $64$ is the sum without dividing by $2$.`,
      },
      {
        question: r`The midpoint of segment $ST$ in the $xy$-plane is $(0, -2)$, and point $S$ is at $(6, 3)$. What are the coordinates of point $T$?`,
        options: [r`$(12, 8)$`, r`$(3, \frac{1}{2})$`, r`$(-6, 7)$`, r`$(-6, -7)$`],
        correctAnswer: 3,
        explanation: r`$\frac{6 + x}{2} = 0$ gives $x = -6$, and $\frac{3 + y}{2} = -2$ gives $y = -7$, so $T$ is $(-6, -7)$. $(12, 8)$ doubles $S$ and subtracts the midpoint, $(3, \frac{1}{2})$ is the midpoint of $S$ and the given midpoint, and $(-6, 7)$ has a sign error in $y$.`,
      },
      {
        question: r`What is the midpoint of the segment in the $xy$-plane whose endpoints are $(1, -6)$ and $(4, 9)$?`,
        options: [r`$(1.5, 7.5)$`, r`$(2.5, 1.5)$`, r`$(5, 3)$`, r`$(2.5, 7.5)$`],
        correctAnswer: 1,
        explanation: r`Average each pair: $\frac{1 + 4}{2} = 2.5$ and $\frac{-6 + 9}{2} = 1.5$. $(1.5, 7.5)$ halves the differences instead of the sums, $(5, 3)$ does not divide by $2$, and $(2.5, 7.5)$ averages $x$ correctly but halves the difference in $y$.`,
      },
      {
        question: r`The midpoint of the segment from $(a, 3)$ to $(9, b)$ in the $xy$-plane is $(5, -1)$. What are the values of $a$ and $b$?`,
        options: [r`$a = 1$ and $b = 1$`, r`$a = 7$ and $b = 1$`, r`$a = -4$ and $b = -4$`, r`$a = 1$ and $b = -5$`],
        correctAnswer: 3,
        explanation: r`$\frac{a + 9}{2} = 5$ gives $a = 1$, and $\frac{3 + b}{2} = -1$ gives $b = -5$. $b = 1$ and $a = 7$ come from averaging a given coordinate with the midpoint's coordinate, and $a = -4$, $b = -4$ subtract the coordinates once without doubling the midpoint.`,
      },
    ],
  },
  [r`Distance formula?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A zip line is drawn in the $xy$-plane as a straight segment from $(1, 2)$ to $(7, 10)$. What is the length of the zip line, in coordinate units?`,
        options: [r`$14$`, r`$10$`, r`$100$`, r`$2\sqrt{7}$`],
        correctAnswer: 1,
        explanation: r`The changes are $6$ and $8$, so $d = \sqrt{36 + 64} = \sqrt{100} = 10$. $14$ adds the changes without squaring, $100$ leaves out the square root, and $2\sqrt{7}$ subtracts the squares, $\sqrt{64 - 36}$.`,
      },
      {
        question: r`In the $xy$-plane, point $P$ is at $(-3, -1)$ and point $Q$ is at $(5, 14)$. What is the length of segment $PQ$?`,
        options: [r`$23$`, r`$7$`, r`$17$`, r`$289$`],
        correctAnswer: 2,
        explanation: r`The changes are $5 - (-3) = 8$ and $14 - (-1) = 15$, so $d = \sqrt{64 + 225} = \sqrt{289} = 17$. $23$ adds the changes without squaring, $7$ subtracts them, and $289$ leaves out the square root.`,
      },
      {
        question: r`A drone flies in a straight line from $(2, -1)$ to $(6, 3)$ on a coordinate grid. How far does it fly, in grid units?`,
        options: [r`$2\sqrt{2}$`, r`$4\sqrt{2}$`, r`$16\sqrt{2}$`, r`$8$`],
        correctAnswer: 1,
        explanation: r`The changes are $4$ and $4$, so $d = \sqrt{16 + 16} = \sqrt{32} = 4\sqrt{2}$. $2\sqrt{2}$ is $\sqrt{4 + 4}$, which forgets to square, $16\sqrt{2}$ takes $16$ out of the root without taking its square root, and $8$ adds the two changes.`,
      },
      {
        question: r`In the $xy$-plane, the distance from $(1, 3)$ to $(k, 15)$ is $13$, and $k > 1$. What is the value of $k$?`,
        options: [r`$5$`, r`$2$`, r`$6$`, r`$14$`],
        correctAnswer: 2,
        explanation: r`The vertical change is $12$, so $(k - 1)^2 + 144 = 169$, which gives $(k - 1)^2 = 25$ and, since $k > 1$, $k - 1 = 5$ and $k = 6$. $5$ is the horizontal change, not the coordinate, $2$ uses $13 - 12$ as the horizontal change, and $14$ adds the whole distance to $1$.`,
      },
      {
        question: r`A circle in the $xy$-plane has its center at $(-1, 2)$ and passes through the point $(8, 14)$. What is the radius of the circle?`,
        options: [r`$21$`, r`$3$`, r`$15$`, r`$225$`],
        correctAnswer: 2,
        explanation: r`The radius is the distance from the center to the point: the changes are $9$ and $12$, so $r = \sqrt{81 + 144} = \sqrt{225} = 15$. $21$ adds the changes, $3$ subtracts them, and $225$ leaves out the square root.`,
      },
      {
        question: r`Point $A$ is at $(6, 5)$ and point $B$ is at $(8, 2)$ in the $xy$-plane. Which point is farther from the origin, and what is its distance from the origin?`,
        options: [r`Point $A$, at a distance of $\sqrt{61}$`, r`Point $A$, at a distance of $11$`, r`Point $B$, at a distance of $10$`, r`Point $B$, at a distance of $\sqrt{68}$`],
        correctAnswer: 3,
        explanation: r`For $A$, $d = \sqrt{36 + 25} = \sqrt{61}$; for $B$, $d = \sqrt{64 + 4} = \sqrt{68}$, which is larger. $\sqrt{61}$ is the smaller distance, and $11$ and $10$ add the coordinates instead of squaring them, which also ranks the points the wrong way.`,
      },
    ],
  },
  [r`Two lines are given in standard form. How do you decide whether they are parallel, perpendicular or neither?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In the $xy$-plane, one line has equation $2x - 5y = 10$ and another has equation $5x + 2y = 4$. Which choice gives their slopes and the correct conclusion?`,
        options: [r`Perpendicular: slopes $\frac{2}{5}$ and $-\frac{5}{2}$`, r`Parallel: slopes $\frac{2}{5}$ and $\frac{2}{5}$`, r`Neither: slopes $\frac{2}{5}$ and $\frac{5}{2}$`, r`Neither: slopes $-\frac{2}{5}$ and $-\frac{5}{2}$`],
        correctAnswer: 0,
        explanation: r`Solving each for $y$: $y = \frac{2}{5}x - 2$ and $y = -\frac{5}{2}x + 2$. The slopes multiply to $-1$, so the lines are perpendicular. The other choices have sign errors in one or both slopes, or treat the swapped coefficients as equal slopes.`,
      },
      {
        question: r`Two pipes on a plan drawn in the $xy$-plane lie along $3x - 6y = 12$ and $x - 2y = 7$. Which statement about the two lines is correct?`,
        options: [r`Parallel: both slopes are $\frac{1}{2}$, intercepts differ`, r`Same line: both slopes are $\frac{1}{2}$, intercepts match`, r`Perpendicular: the slopes are $\frac{1}{2}$ and $-2$`, r`Neither: the two slopes are $\frac{1}{2}$ and $2$`],
        correctAnswer: 0,
        explanation: r`Solving for $y$: $y = \frac{1}{2}x - 2$ and $y = \frac{1}{2}x - \frac{7}{2}$. Equal slopes with different $y$-intercepts mean parallel lines. They are not the same line because $-2 \ne -\frac{7}{2}$, and the second line's slope is $\frac{1}{2}$, not $2$ or $-2$.`,
      },
      {
        question: r`A new road must meet an existing road at a right angle. On a map drawn in the $xy$-plane the existing road follows $2x - 3y = 6$. Which of these equations could describe the new road?`,
        options: [r`$2x + 3y = 5$`, r`$3x - 2y = 5$`, r`$3x + 2y = 5$`, r`$4x - 6y = 5$`],
        correctAnswer: 2,
        explanation: r`$2x - 3y = 6$ is $y = \frac{2}{3}x - 2$, slope $\frac{2}{3}$, so a perpendicular line needs slope $-\frac{3}{2}$: $3x + 2y = 5$. $2x + 3y = 5$ has slope $-\frac{2}{3}$, $3x - 2y = 5$ has slope $\frac{3}{2}$, and $4x - 6y = 5$ has slope $\frac{2}{3}$, which is parallel.`,
      },
      {
        question: r`In the $xy$-plane, how are the graphs of $2x + 6y = 12$ and $3x + 9y = 18$ related?`,
        options: [r`Parallel: slope $-\frac{1}{3}$, intercepts $12$ and $18$`, r`Parallel: slope $-\frac{1}{3}$, intercepts $2$ and $3$`, r`Same line: slope $-\frac{1}{3}$, both intercepts $2$`, r`Neither: slopes $-\frac{1}{3}$ and $-\frac{2}{3}$`],
        correctAnswer: 2,
        explanation: r`Solving for $y$: $6y = -2x + 12$ gives $y = -\frac{1}{3}x + 2$, and $9y = -3x + 18$ gives $y = -\frac{1}{3}x + 2$. Equal slopes and equal $y$-intercepts mean one line. $12$ and $18$ are the constants before dividing, and the other choices come from dividing incorrectly.`,
      },
      {
        question: r`Which of these lines is parallel to the line $5x + 2y = 8$ in the $xy$-plane?`,
        options: [r`$2x + 5y = 8$`, r`$10x + 4y = 3$`, r`$5x - 2y = 3$`, r`$2x - 5y = 3$`],
        correctAnswer: 1,
        explanation: r`$5x + 2y = 8$ has slope $-\frac{5}{2}$. $10x + 4y = 3$ also has slope $-\frac{10}{4} = -\frac{5}{2}$ with a different intercept, so it is parallel. $2x + 5y = 8$ has slope $-\frac{2}{5}$, $5x - 2y = 3$ has slope $\frac{5}{2}$, and $2x - 5y = 3$ has slope $\frac{2}{5}$, which is perpendicular.`,
      },
      {
        question: r`Two straight streets on a city map drawn in the $xy$-plane follow $6x + 4y = 7$ and $6x - 9y = 2$. Do the streets cross at a right angle?`,
        options: [r`No: the slopes are $-\frac{3}{2}$ and $-\frac{2}{3}$`, r`Yes: the slopes are $-\frac{3}{2}$ and $\frac{2}{3}$`, r`No: the slopes are $\frac{3}{2}$ and $\frac{2}{3}$`, r`No: the slopes are $-\frac{3}{2}$ and $-\frac{3}{2}$`],
        correctAnswer: 1,
        explanation: r`Solving for $y$: $y = -\frac{3}{2}x + \frac{7}{4}$ and $y = \frac{2}{3}x - \frac{2}{9}$. The product of the slopes is $-1$, so the streets are perpendicular. The other choices have sign errors, or assume that matching $6x$ terms mean equal slopes.`,
      },
    ],
  },
}
