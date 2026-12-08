export const lessonData = {
  topicSlug: 'sat-linear-inequalities-graphs-advanced',
  sections: [
    {
      id: 'advlig3-drill',
      type: 'text' as const,
      content: `# Timed Drill: Linear Inequalities & Graphs

**Part 3 of 3 — Four Questions, Full Difficulty**

Target pace: **75 seconds per question**. Before you start each one:

1. Count the conditions. Every one must be used or shown not to matter.
2. A goal rounds up and a cap rounds down. A strict inequality excludes its boundary.
3. Read the last sentence again: least or greatest, one quantity or the total, a value or a count.`
    },
    {
      id: 'advlig3-q1',
      type: 'quiz' as const,
      question: `A technician performs inspections that take $22$ minutes each during a $7$-hour shift that includes two required $20$-minute breaks. Policy requires at least $12$ and at most $20$ inspections per shift. What is the greatest number of inspections the technician can complete in one shift?`,
      options: ['$17$', '$18$', '$19$', '$20$'],
      correctAnswer: 0,
      explanation: `Working time is $7(60) - 2(20) = 380$ minutes, and $380 \\div 22 = 17.27$, so the technician completes $17$ inspections, which is within the policy range. $18$ rounds up and would need $396$ minutes. $19$ is $420 \\div 22$ rounded down, which ignores the breaks, and $20$ is the policy cap, which the clock does not allow.`
    },
    {
      id: 'advlig3-q2',
      type: 'quiz' as const,
      question: `A florist makes $b$ bouquets and $w$ wreaths. She can make at most $60$ items in total. Each bouquet uses $5$ roses and each wreath uses $8$ roses, and at most $400$ roses are available. She must make at least $15$ wreaths. Which system of inequalities represents these conditions?`,
      options: [
        '$b + w \\le 60$, $8b + 5w \\le 400$, $w \\ge 15$',
        '$b + w \\le 60$, $5b + 8w \\le 400$, $w \\le 15$',
        '$b + w \\le 60$, $5b + 8w \\le 400$, $w \\ge 15$',
        '$b + w \\ge 60$, $5b + 8w \\le 400$, $w \\ge 15$'
      ],
      correctAnswer: 2,
      explanation: `At most $60$ items gives $b + w \\le 60$, roses at $5$ per bouquet and $8$ per wreath give $5b + 8w \\le 400$, and at least $15$ wreaths gives $w \\ge 15$. The system with $8b + 5w$ swaps the rose counts between the two products. The one with $w \\le 15$ turns the minimum into a maximum, and the one with $b + w \\ge 60$ turns the item cap into a minimum.`
    },
    {
      id: 'advlig3-q3',
      type: 'quiz' as const,
      question: 'The point $(a, 7)$ is a solution to the system $y < 5x - 3$ and $y \\ge -x + 9$. What is the least possible integer value of $a$?',
      options: ['$2$', '$3$', '$9$', '$10$'],
      correctAnswer: 1,
      explanation: `Substituting $y = 7$ gives $7 < 5a - 3$, so $a > 2$, and $7 \\ge -a + 9$, so $a \\ge 2$. Both must hold, and the strict inequality excludes $2$, so the least integer is $3$. $2$ is that excluded boundary value. $10$ is the unfinished step $5a > 10$, and $9$ is a constant copied from the second inequality.`
    },
    {
      id: 'advlig3-q4',
      type: 'quiz' as const,
      question: `A warehouse begins a sale with $2{,}400$ units in stock and ships $65$ units per hour. The manager wants the stock at the end of shipping to be at least $500$ units and no more than $1{,}050$ units. What is the least whole number of hours of shipping that meets both conditions?`,
      options: [`$17$`, `$20$`, `$21$`, `$29$`],
      correctAnswer: 2,
      explanation: `The condition is $500 \\le 2{,}400 - 65t \\le 1{,}050$, which gives $1{,}350 \\le 65t \\le 1{,}900$ and $20.77 \\le t \\le 29.23$. The least whole number is $21$, leaving $1{,}035$ units. $20$ rounds down and leaves $1{,}100$ units, above the upper limit. $29$ is the greatest whole number of hours, and $17$ comes from dividing $1{,}050$ by $65$ and rounding up, without subtracting from the starting stock.`
    }
  ]
};
