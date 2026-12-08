export const lessonData = {
  topicSlug: 'sat-systems-linear-equations-advanced',
  sections: [
    {
      id: 'advsys3-drill',
      type: 'text' as const,
      content: `# Timed Drill: Systems of Linear Equations

**Part 3 of 3 — Four Questions, Full Difficulty**

Target pace: **75 seconds per question**.

1. Asked for a combination? **Add or subtract the whole equations first.**
2. A constant to find? **Take the factor from the known pair, apply it, mind the sign.**
3. Word problem? **Name the unit, the subject and the form of the final ask** before you solve.`
    },
    {
      id: 'advsys3-q1',
      type: 'quiz' as const,
      question: 'If $7x + 3y = 72$ and $3x + 7y = 48$, what is the value of $x - y$?',
      options: ['$3$', '$6$', '$12$', '$24$'],
      correctAnswer: 1,
      explanation: 'Subtracting the second equation from the first gives $4x - 4y = 24$, so $x - y = 6$. $24$ is the value before dividing by $4$, and $12$ is $x + y$, the result of adding instead ($10x + 10y = 120$). $3$ is $y$ alone, since the full solution is $x = 9$ and $y = 3$.'
    },
    {
      id: 'advsys3-q2',
      type: 'quiz' as const,
      question: 'A museum shop sells prints for $\\$15$ each and postcards for $\\$2$ each. Last week the number of postcards sold was $6$ times the number of prints sold, and sales of the two items totaled $\\$1{,}134$. What was the total number of prints and postcards sold?',
      options: ['$42$', '$48$', '$252$', '$294$'],
      correctAnswer: 3,
      explanation: 'With $c = 6p$, the sales are $15p + 2(6p) = 27p = 1{,}134$, so $p = 42$ prints and $c = 252$ postcards, a total of $294$ items. $42$ counts only the prints and $252$ only the postcards. $48$ adds $6$ to the number of prints instead of multiplying by it.'
    },
    {
      id: 'advsys3-q3',
      type: 'quiz' as const,
      question: 'The system $9x + 6y = 21$ and $ax + by = 7$ has infinitely many solutions, where $a$ and $b$ are constants. What is the value of $a + b$?',
      options: ['$2$', '$3$', '$5$', '$15$'],
      correctAnswer: 2,
      explanation: 'The constants give the factor: $7 = 21 \\cdot \\frac{1}{3}$, so the second equation is one-third of the first. Then $a = 3$ and $b = 2$, and $a + b = 5$. $3$ is $a$ alone and $2$ is $b$ alone, and $15$ adds the coefficients $9$ and $6$ without scaling them.'
    },
    {
      id: 'advsys3-q4',
      type: 'quiz' as const,
      question: 'Streaming service A charges $\\$60$ for a device plus $\\$9$ per month. Service B charges $\\$24$ for a device plus $\\$12$ per month. At the point when the total amount paid to A exceeds the total paid to B by exactly $\\$15$, what is the total amount paid to B?',
      options: ['$\\$7$', '$\\$108$', '$\\$123$', '$\\$231$'],
      correctAnswer: 1,
      explanation: 'After $m$ months the totals are $60 + 9m$ and $24 + 12m$. Setting $(60 + 9m) - (24 + 12m) = 15$ gives $36 - 3m = 15$, so $m = 7$, and B has been paid $24 + 12(7) = 108$ dollars. $\\$123$ is the total paid to A, the other service, $\\$7$ is the number of months, and $\\$231$ is the two totals added.'
    }
  ]
};
