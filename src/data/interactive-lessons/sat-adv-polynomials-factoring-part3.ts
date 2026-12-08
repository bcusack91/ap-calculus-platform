export const lessonData = {
  topicSlug: 'sat-polynomials-factoring-advanced',
  sections: [
    {
      id: 'pa3-drill-intro',
      type: 'text' as const,
      content: `# Polynomials & Factoring: Timed Drill

**Part 3 of 3 — Four Questions at Full Difficulty**

Budget about **75 seconds per question**. Opening moves: a named factor means substitute its zero; a remainder means evaluate, never divide; a sum or product of zeros comes from the coefficients; a sum of coefficients is a value at $x = 1$. Keep the last 10 seconds to reread which quantity, and which unit, the question wants.`
    },
    {
      id: 'pa3-q1',
      type: 'quiz' as const,
      question: 'The polynomial $f(x) = 2x^{3} + px^{2} + qx + r$ has zeros $-1$, $3$, and $\\frac{1}{2}$. What is the value of $p + q + r$?',
      options: [
        '$-6$',
        '$-5$',
        '$-4$',
        '$-3$'
      ],
      correctAnswer: 0,
      explanation: 'In factored form $f(x) = 2(x + 1)(x - 3)\\left(x - \\frac{1}{2}\\right)$, so $f(1) = 2(2)(-2)\\left(\\frac{1}{2}\\right) = -4$. Since $f(1) = 2 + p + q + r$, the sum is $-6$ (the expansion is $2x^{3} - 5x^{2} - 4x + 3$). $-4$ is $f(1)$ with the leading $2$ not subtracted; $-5$ is $p$ alone; $-3$ leaves the leading coefficient out of the factored form.'
    },
    {
      id: 'pa3-q2',
      type: 'quiz' as const,
      question: 'One zero of $P(x) = 2x^{3} - x^{2} - 13x - 6$ is $x = 3$. What is the sum of the squares of the other two zeros?',
      options: [
        '$-\\frac{5}{2}$',
        '$\\frac{9}{4}$',
        '$\\frac{17}{4}$',
        '$\\frac{25}{4}$'
      ],
      correctAnswer: 2,
      explanation: 'Dividing by $x - 3$ leaves $2x^{2} + 5x + 2 = (2x + 1)(x + 2)$, so the other zeros are $-\\frac{1}{2}$ and $-2$, and $\\frac{1}{4} + 4 = \\frac{17}{4}$. $-\\frac{5}{2}$ is the sum of those zeros, not of their squares; $\\frac{25}{4}$ squares the sum instead of summing the squares; $\\frac{9}{4}$ is the square of their difference.'
    },
    {
      id: 'pa3-q3',
      type: 'quiz' as const,
      question: 'For $P(x) = x^{3} + ax^{2} + bx + 6$, the binomial $x - 2$ is a factor, and the remainder when $P(x)$ is divided by $x + 1$ is $18$. What is the value of $P(-2)$?',
      options: [
        '$-11$',
        '$2$',
        '$18$',
        '$28$'
      ],
      correctAnswer: 3,
      explanation: '$P(2) = 0$ gives $8 + 4a + 2b + 6 = 0$, so $2a + b = -7$. $P(-1) = 18$ gives $-1 + a - b + 6 = 18$, so $a - b = 13$. Adding, $3a = 6$, so $a = 2$ and $b = -11$, and $P(-2) = -8 + 8 + 22 + 6 = 28$. $2$ and $-11$ are the two coefficients found on the way, and $18$ is the given remainder, which is $P(-1)$.'
    },
    {
      id: 'pa3-q4',
      type: 'quiz' as const,
      question: 'For a positive constant $n$, the binomial $x + n$ is a factor of $x^{3} + 2nx^{2} + n^{2}x + 2n - 6$. What is the sum of the distinct zeros of the polynomial?',
      options: [
        '$-6$',
        '$-3$',
        '$0$',
        '$3$'
      ],
      correctAnswer: 1,
      explanation: 'Substituting $x = -n$ gives $-n^{3} + 2n^{3} - n^{3} + 2n - 6 = 2n - 6 = 0$, so $n = 3$. The polynomial is $x^{3} + 6x^{2} + 9x = x(x + 3)^{2}$, with distinct zeros $0$ and $-3$, which sum to $-3$. $-6$ counts the repeated zero twice (it is what $-\\frac{b}{a}$ gives); $3$ is $n$; $0$ is one zero alone.'
    }
  ]
};
