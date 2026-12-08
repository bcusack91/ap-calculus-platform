export const lessonData = {
  topicSlug: 'sat-nonlinear-equations-functions-advanced',
  sections: [
    {
      id: 'na3-drill-intro',
      type: 'text' as const,
      content: `# Nonlinear Equations & Functions: Timed Drill

**Part 3 of 3 — Four Questions at Full Difficulty**

Budget about **75 seconds per question**. Opening moves: tangency or "no common point" means the discriminant; a radical means note the sign the other side must have; an absolute value means isolate it, and flip if you divide by a negative; a stepped rate means price each piece separately. Before clicking, confirm that your number is the quantity asked for: coordinate, parameter, length, count, or total.`
    },
    {
      id: 'na3-q1',
      type: 'quiz' as const,
      question: 'A parabola $y = a(x + 2)^{2} - 3$ passes through $(0, 5)$. The line $y = -4x + b$ is tangent to the parabola. What is the value of $b$?',
      options: [
        '$-13$',
        '$-3$',
        '$-1$',
        '$2$'
      ],
      correctAnswer: 0,
      explanation: 'First $a$: $5 = a(2)^{2} - 3$ gives $a = 2$, so $y = 2x^{2} + 8x + 5$. Tangency: $2x^{2} + 12x + (5 - b) = 0$ has discriminant $144 - 8(5 - b) = 0$, so $5 - b = 18$ and $b = -13$. The tangent point is $(-3, -1)$, and both coordinates are planted: $-3$ is its $x$-coordinate and $-1$ is its $y$-coordinate. $2$ is the value of $a$.'
    },
    {
      id: 'na3-q2',
      type: 'quiz' as const,
      question: 'The equation $\\sqrt{x + 39} - \\sqrt{x} = 3$ has exactly one solution. For that solution, what is the value of $x + \\sqrt{x + 39}$?',
      options: [
        '$8$',
        '$25$',
        '$30$',
        '$33$'
      ],
      correctAnswer: 3,
      explanation: 'Isolate and square: $\\sqrt{x + 39} = 3 + \\sqrt{x}$ gives $x + 39 = 9 + 6\\sqrt{x} + x$, so $\\sqrt{x} = 5$ and $x = 25$. Then $\\sqrt{x + 39} = \\sqrt{64} = 8$ (and $8 - 5 = 3$ checks), so the value is $25 + 8 = 33$. $25$ is $x$ alone and $8$ is the radical alone. $30$ adds $\\sqrt{x} = 5$ instead of $\\sqrt{x + 39}$.'
    },
    {
      id: 'na3-q3',
      type: 'quiz' as const,
      question: 'A solar panel\'s output, in watts, is modeled by $W = 320 - 16|a - 35|$, where $a$ is the tilt angle of the panel, in degrees. For how many integer values of $a$ is the output greater than $208$ watts?',
      options: [
        '$7$',
        '$13$',
        '$14$',
        '$15$'
      ],
      correctAnswer: 1,
      explanation: 'Require $320 - 16|a - 35| > 208$, so $-16|a - 35| > -112$, and dividing by $-16$ flips it: $|a - 35| < 7$, which is $28 < a < 42$. The integers $29$ through $41$ number $41 - 29 + 1 = 13$. $15$ includes $28$ and $42$, where the output is exactly $208$ and not greater. $14$ is the length of the interval, and $7$ is the half-width.'
    },
    {
      id: 'na3-q4',
      type: 'quiz' as const,
      question: 'A rehearsal studio bills a band $\\$55$ per hour for the first $8$ hours it books in a month and $\\$35$ per hour for every hour after that. One month the band\'s bill was $\\$790$. If the studio had billed $\\$55$ per hour for all of the band\'s hours, how much greater, in dollars, would the bill have been?',
      options: [
        '$200$',
        '$350$',
        '$440$',
        '$990$'
      ],
      correctAnswer: 0,
      explanation: 'The first $8$ hours cost $8(55) = 440$, and the remaining $790 - 440 = 350$ dollars at $35$ per hour is $10$ more hours, so the band booked $18$ hours. At $55$ for every hour the bill is $18(55) = 990$, which is $990 - 790 = 200$ more. $990$ is the new bill, not the increase. $440$ is the cost of the first tier and $350$ is the cost of the second. Shortcut: each of the $10$ later hours costs $20$ more.'
    }
  ]
};
