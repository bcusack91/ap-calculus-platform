export const lessonData = {
  topicSlug: 'sat-exponential-functions-advanced',
  sections: [
    {
      id: 'ea3-drill-intro',
      type: 'text' as const,
      content: `# Exponential Functions: Timed Drill

**Part 3 of 3 — Four Questions at Full Difficulty**

Budget about **75 seconds per question**. Before computing, name the archetype: rebasing, many periods, counting doublings, threshold, comparison, or one period's change. Decide whether the answer should sit above or below the linear figure. Set up the expression by hand, use the calculator only for the power, and reread the last sentence before you choose.`
    },
    {
      id: 'ea3-q1',
      type: 'quiz' as const,
      question: 'The charge on a capacitor, in microcoulombs, is modeled by $Q(t) = 80(0.5)^{t/5}$, where $t$ is the number of seconds after a switch is opened. By what percent does the charge decrease during any $2$-second interval, to the nearest tenth of a percent?',
      options: [
        '$12.9\\%$',
        '$20.0\\%$',
        '$24.2\\%$',
        '$75.8\\%$'
      ],
      correctAnswer: 2,
      explanation: 'Over $2$ seconds the exponent rises by $\\frac{2}{5}$, so the charge is multiplied by $(0.5)^{0.4} \\approx 0.758$, a decrease of about $24.2\\%$. $75.8\\%$ is the share of the charge that remains. $20.0\\%$ is two-fifths of the $50\\%$ lost in $5$ seconds, a linear split, and $12.9\\%$ is the decrease over a single second, from $(0.5)^{0.2}$.'
    },
    {
      id: 'ea3-q2',
      type: 'quiz' as const,
      question: 'A post is shared by $6$ people, and the number of people who have shared it triples every $2$ hours. After a certain number of hours, $4{,}374$ people have shared the post. How many hours after the start had one-ninth of that number of people shared it?',
      options: [
        '$4$',
        '$8$',
        '$10$',
        '$12$'
      ],
      correctAnswer: 1,
      explanation: 'Since $4{,}374 \\div 6 = 729 = 3^{6}$, the full count takes $6$ triplings, or $12$ hours. One-ninth is $3^{2}$ smaller, so it came $2$ triplings earlier, at $4$ triplings, which is $8$ hours. $12$ is the time of the full count, and $10$ is one tripling back, when one-third had shared it. $4$ is the number of triplings, not a number of hours.'
    },
    {
      id: 'ea3-q3',
      type: 'quiz' as const,
      question: 'A town\'s population is $250$ thousand and grows $6\\%$ per year. After how many whole years does the population FIRST exceed $400$ thousand?',
      options: [
        '$8$',
        '$9$',
        '$10$',
        '$11$'
      ],
      correctAnswer: 1,
      explanation: 'Need $(1.06)^{n} > \\frac{400}{250} = 1.6$. Compute the boundary: $(1.06)^{8} \\approx 1.594$ (population $398.5$ — still under), and $(1.06)^{9} \\approx 1.689$ (population $422.4$ — over). So the first crossing is year $9$. $8$ is the last year below the threshold, the classic off-by-one; $10$ is the linear estimate $\\frac{0.6}{0.06}$, which overshoots because compounding accelerates; $11$ is one year past the crossing.'
    },
    {
      id: 'ea3-q4',
      type: 'quiz' as const,
      question: 'Two funds each start with $4{,}000$ dollars. Fund A increases by a fixed $300$ dollars each year. Fund B\'s value is modeled by $B(t) = 4{,}000(1.21)^{t/2}$ dollars after $t$ years. To the nearest dollar, by how many dollars does Fund B\'s value exceed Fund A\'s value after $5$ years?',
      options: [
        '$356$',
        '$600$',
        '$942$',
        '$6{,}442$'
      ],
      correctAnswer: 2,
      explanation: 'Fund A: $4{,}000 + 5(300) = 5{,}500$. Fund B: $4{,}000(1.21)^{2.5} = 4{,}000(1.1)^{5} \\approx 6{,}442$, so B is ahead by about $942$ dollars. $6{,}442$ is Fund B\'s value, not the difference. $356$ uses only two full two-year periods, $4{,}000(1.21)^{2} \\approx 5{,}856$, and $600$ uses simple growth of $2.5 \\times 21$ percent, which gives $6{,}100$.'
    }
  ]
};
