export const lessonData = {
  topicSlug: 'sat-linear-equations-inequalities-advanced',
  sections: [
    {
      id: 'advlei3-drill',
      type: 'text' as const,
      content: `# Timed Drill: Linear Equations & Inequalities

**Part 3 of 3 — Four Questions, Full Difficulty**

Target pace: **75 seconds per question**.

1. Read the **final sentence first**, so you know the quantity asked before you touch the set-up.
2. After solving, take 5 seconds to ask whether your number is the quantity asked or a step on the way.
3. Where there are tiers, fees or a limit, check the integer on each side of your cutoff.

Start the clock.`
    },
    {
      id: 'advlei3-q1',
      type: 'quiz' as const,
      question: `In the equation $c(3x - 5) = 12x + d$, $c$ and $d$ are constants and the equation is true for all values of $x$. What is the value of $d - c$?`,
      options: ['$-24$', '$-20$', '$-16$', '$4$'],
      correctAnswer: 0,
      explanation: `Expanding gives $3cx - 5c = 12x + d$. True for all $x$ means the coefficients match ($3c = 12$, so $c = 4$) and the constants match ($d = -5c = -20$). Then $d - c = -20 - 4 = -24$. $-20$ is $d$ alone, $4$ is $c$ alone, and $-16$ is $d + c$.`
    },
    {
      id: 'advlei3-q2',
      type: 'quiz' as const,
      question: `A kiln repair service charges a flat visit fee plus a fixed amount per hour. A $2$-hour repair costs $\\$171$ and a $5$-hour repair costs $\\$330$. What does a $9$-hour repair cost?`,
      options: ['$\\$477$', '$\\$542$', '$\\$594$', '$\\$769.50$'],
      correctAnswer: 1,
      explanation: `The hourly amount is $\\frac{330 - 171}{5 - 2} = 53$ dollars, so the visit fee is $171 - 106 = 65$ dollars and a $9$-hour repair costs $65 + 9(53) = 542$ dollars. $477$ is the hourly charge without the fee. $594$ and $769.50$ scale the $5$-hour and $2$-hour prices in proportion, which fails because the fee is paid only once.`
    },
    {
      id: 'advlei3-q3',
      type: 'quiz' as const,
      question: `A plant stall sells ferns for $\\$4.00$ each and cacti for $\\$2.50$ each. One morning the number of cacti sold was $6$ more than twice the number of ferns sold, and total revenue was $\\$258$. How much revenue came from cacti?`,
      options: ['$\\$42$', '$\\$60$', '$\\$108$', '$\\$150$'],
      correctAnswer: 3,
      explanation: `Let $f$ be the number of ferns, so cacti number $2f + 6$. Then $4f + 2.5(2f + 6) = 258$ gives $9f = 243$ and $f = 27$. Cacti: $60$, so cactus revenue is $60 \\times 2.50 = 150$ dollars. $60$ is the number of cacti, not dollars, $108$ is the fern revenue, and $42$ is the difference between the two revenues.`
    },
    {
      id: 'advlei3-q4',
      type: 'quiz' as const,
      question: `A laundry co-op charges $\\$20$ a month, which includes $5$ loads. Each additional load up to a total of $15$ loads costs $\\$3$, and each load beyond $15$ costs $\\$2$. One member's bill for a month was $\\$64$. How many loads did the member do that month?`,
      options: ['$7$', '$17$', '$22$', '$27$'],
      correctAnswer: 2,
      explanation: `At $15$ loads the bill is $20 + 10(3) = 50$ dollars. The remaining $14$ dollars pays for $14 \\div 2 = 7$ loads beyond $15$, so the member did $22$ loads. $7$ is only the loads in the last tier, $17$ adds back the $10$ middle loads but not the $5$ included ones, and $27$ prices every load after the fifth at $2$ dollars.`
    }
  ]
};
