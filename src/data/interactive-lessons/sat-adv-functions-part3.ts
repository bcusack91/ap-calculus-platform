export const lessonData = {
  topicSlug: 'sat-functions-advanced',
  sections: [
    {
      id: 'fn-adv-p3-intro',
      type: 'text' as const,
      content: `# Functions: Timed Drill

**Part 3 of 3 — Four Questions at Full Difficulty**

Work at about **90 seconds per question**, the realistic budget for a hard Module 2 function item. Use the same routine each time:

1. **Ten seconds:** write the chain with units, or the transformed rule.
2. **Sixty seconds:** compute, labeling every value you find with its units.
3. **Twenty seconds:** reread the final sentence and confirm your number has the units it asks for.

If your value is among the choices in the wrong units, the chain is right and one link is left.`
    },
    {
      id: 'fn-adv-p3-q5',
      type: 'quiz' as const,
      question: 'The graph of $y = f(x)$ passes through the point $(12, -4)$. The graph of $y = g(x)$ is produced by compressing the graph of $f$ horizontally toward the $y$-axis by a factor of $3$, then translating the result $5$ units down, and then reflecting that result across the $x$-axis. Which point must lie on the graph of $g$?',
      options: [
        '$(4, -9)$',
        '$(4, -1)$',
        '$(36, 9)$',
        '$(4, 9)$'
      ],
      correctAnswer: 3,
      explanation: 'The compression and shift give $y = f(3x) - 5$, and the reflection negates all of it: $g(x) = -f(3x) + 5$. Using $f(12) = -4$ needs $3x = 12$, so $x = 4$ and $g(4) = 4 + 5 = 9$. $(4, -9)$ forgets the reflection, $(4, -1)$ reflects only the $f$ term and leaves the shift as $-5$, and $(36, 9)$ stretches when it should compress.'
    },
    {
      id: 'fn-adv-p3-q8',
      type: 'quiz' as const,
      question: 'A lab that runs $n$ samples in a week uses $r(n) = 8n + 40$ milliliters of reagent, where the $40$ milliliters are for calibration. The reagent comes only in sealed $250$-milliliter vials that cost $\\$65$ each, and an opened vial is discarded at the end of the week. What is the cost of the reagent, in dollars, for a week in which the lab runs $75$ samples?',
      options: [
        '$130$',
        '$166.40$',
        '$195$',
        '$640$'
      ],
      correctAnswer: 2,
      explanation: 'The week needs $r(75) = 8(75) + 40 = 640$ milliliters, which is $640 \\div 250 = 2.56$ vials, so the lab must open $3$ vials and the cost is $3 \\times 65 = 195$ dollars. $130$ rounds down to $2$ vials, which hold only $500$ milliliters. $166.40$ pays for $2.56$ vials, which cannot be bought, and $640$ is the milliliters of reagent, not a cost.'
    },
    {
      id: 'fn-adv-p3-q6',
      type: 'quiz' as const,
      question: 'A utility estimates that a household of $p$ people uses $g(p) = 55p + 30$ gallons of water per day, and that a day on which $w$ gallons are used costs $c(w) = 0.004w + 1.10$ dollars. A household grows from $3$ people to $5$ people. By how many dollars does its estimated water cost for a $30$-day month increase?',
      options: [
        '$0.44$',
        '$13.20$',
        '$69.60$',
        '$110$'
      ],
      correctAnswer: 1,
      explanation: 'Two more people add $55 \\times 2 = 110$ gallons per day, which adds $0.004 \\times 110 = 0.44$ dollars per day, and over $30$ days that is $0.44 \\times 30 = 13.20$ dollars. The constants $30$ and $1.10$ cancel in a change. $0.44$ is the daily increase, one step short, $110$ is the increase in gallons, and $69.60$ is the whole monthly cost for $5$ people, not the increase.'
    },
    {
      id: 'fn-adv-p3-q7',
      type: 'quiz' as const,
      question: 'A square mural is painted outward from its center so that its side length, in feet, after $d$ days is $s(d) = 1.5d$. The area of a square with side $s$ is $A(s) = s^{2}$ square feet, and painting $A$ square feet uses $P(A) = 0.08A$ liters of paint. The total paint used reaches $18$ liters on one day and $72$ liters on a later day. How many days apart are these two days?',
      options: [
        '$10$',
        '$15$',
        '$20$',
        '$30$'
      ],
      correctAnswer: 0,
      explanation: 'For $18$ liters: $0.08A = 18$ gives $A = 225$, so $s = 15$ and $d = 10$. For $72$ liters: $A = 900$, so $s = 30$ and $d = 20$, and the days are $20 - 10 = 10$ apart. $20$ is the later day itself, not the gap, and $15$ is the difference of the two side lengths in feet. $30$ assumes paint grows in proportion to time, so that four times the paint takes $40$ days, but paint grows with the square of the time.'
    }
  ]
};
