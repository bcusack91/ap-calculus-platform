export const actMathPacingPart2Data = {
  topicSlug: 'act-math-pacing-strategy-act',
  sections: [
    {
      id: 'mps2-backsolve',
      type: 'text' as const,
      content: `# Math Strategy & Pacing

**Part 2 of 3 — Backsolving and Plugging In Numbers**

One of the four choices is correct, so you can often test them instead of writing algebra.

### Backsolving

**Use it when** the choices are plain numbers and the question asks for one value.

1. Label what the choices stand for.
2. Start with a **middle** value and run it through every condition in the problem.
3. If it fails, decide whether you need a bigger or a smaller value. One test often removes two choices.

**Worked example.** A theater sold 50 tickets for 460 dollars. Adult tickets cost 12 dollars and child tickets cost 7 dollars. How many adult tickets were sold? Choices: 14, 18, 22, 28.

- Test 18 adult tickets: $18(12) = 216$, and the other 32 tickets bring $32(7) = 224$. Total 440, too low.
- More adult tickets raise the total, so 14 is out as well. Test 22: $22(12) + 28(7) = 264 + 196 = 460$.

The answer is 22. The choice 28 is the number of child tickets, a partial answer.

### Equations you cannot trust

Backsolving tests the **original** equation, so it catches the **extraneous solutions** that appear when you square both sides.

**Worked example.** What is the solution set of $\\sqrt{x + 12} = x$? Choices: $\\{-3\\}$, $\\{4\\}$, $\\{-3, 4\\}$, $\\{3, -4\\}$.

- $x = 4$: $\\sqrt{16} = 4$. It works.
- $x = -3$: $\\sqrt{9} = 3$, not $-3$. It fails.

The answer is $\\{4\\}$. Squaring gives $x^2 - x - 12 = 0$ with roots 4 and $-3$, and only the check removes $-3$. Testing choices also handles equations algebra cannot solve, such as $2^x = 3x + 4$.

**Trap:** testing a choice against only one condition.`,
    },
    {
      id: 'mps2-q1',
      type: 'quiz' as const,
      question: 'The length of a rectangle is 5 inches more than its width, and the area of the rectangle is 84 square inches. What is the width of the rectangle, in inches?',
      options: ['4', '6', '7', '12'],
      correctAnswer: 2,
      explanation: 'Test 7: the length is $7 + 5 = 12$ and the area is $7 \\times 12 = 84$, so the width is 7. 12 is the length, not the width. A width of 6 gives $6 \\times 11 = 66$ and a width of 4 gives $4 \\times 9 = 36$; both are factors of 84, but neither is paired with a length 5 inches greater.',
    },
    {
      id: 'mps2-q2',
      type: 'quiz' as const,
      question: 'The digits of a two-digit number have a sum of 12. When the digits are reversed, the new number is 36 less than the original number. What is the original number?',
      options: ['48', '57', '75', '84'],
      correctAnswer: 3,
      explanation: 'Every choice has digits that sum to 12, so test the second condition. Reversing 84 gives 48, and $84 - 48 = 36$, so the original number is 84. 48 is the reversed number: reversing it makes the number 36 greater, not less. Reversing 75 lowers it by only 18, and reversing 57 raises it.',
    },
    {
      id: 'mps2-plugin',
      type: 'text' as const,
      content: `### Plugging in numbers

**Use it when** the choices contain variables, the question says "in terms of", a percent problem gives no starting amount, or the question asks which expression is greatest, least, or must be true.

1. Pick easy numbers that obey the conditions. Avoid 0, 1 and numbers already in the problem, and give different variables different values.
2. Work the problem with your numbers. Circle the result: it is your **target**.
3. Put the same numbers into **all four** choices. If two choices hit the target, pick new numbers and retest those two.

**Worked example.** A car uses $g$ gallons of fuel to travel $m$ miles. Fuel costs $d$ dollars per gallon. What is the cost, in dollars, of the fuel for a trip of $k$ miles? Choices: $\\frac{gkd}{m}$, $\\frac{mkd}{g}$, $\\frac{gd}{mk}$, $\\frac{mk}{gd}$.

- Pick $g = 2$, $m = 50$, $d = 4$, $k = 100$. Then 100 miles takes 4 gallons, which cost **16** dollars.
- $\\frac{gkd}{m} = \\frac{800}{50} = 16$. The others give 10,000, 0.0016 and 625.

Only $\\frac{gkd}{m}$ hits the target. The same method checks equivalent expressions: put $x = 3$ into $(x + 2)^2 - (x - 2)^2$ to get $25 - 1 = 24$, and of the choices $8$, $8x$, $2x^2 + 8$ and $0$, only $8x$ equals 24.

### Percents: start at 100

**Worked example.** A price is raised 20% and then cut 20%. What is the overall change? Start at 100: up to 120, then down 24 to 96, a **4% decrease**. Percent changes do not simply add or cancel.

### Greatest, least, must be true

If $0 < x < 1$, which is greatest: $x$, $x^2$, $x^3$ or $\\sqrt{x}$? Pick $x = \\frac{1}{4}$: the values are 0.25, 0.0625, about 0.016, and 0.5, so $\\sqrt{x}$ is greatest. For "must be true", try a negative, a fraction and a large number to break each choice.

**Trap:** stopping at the first choice that matches.`,
    },
    {
      id: 'mps2-q3',
      type: 'quiz' as const,
      question: "Lena is $y$ years old. Her age is 4 years more than twice her brother's age. In terms of $y$, how old will her brother be in 6 years?",
      options: ['$\\frac{y + 8}{2}$', '$\\frac{y - 4}{2}$', '$2y + 10$', '$\\frac{y + 2}{2}$'],
      correctAnswer: 0,
      explanation: 'Pick $y = 20$: twice the brother\'s age is 16, so he is 8 now and will be 14 in 6 years, and $\\frac{20 + 8}{2} = 14$. $\\frac{y - 4}{2} = 8$ is his age now, a partial answer. $\\frac{y + 2}{2} = 11$ adds the 6 before dividing by 2, and $2y + 10 = 50$ reverses the relationship by doubling the age of Lena.',
    },
    {
      id: 'mps2-q4',
      type: 'quiz' as const,
      question: 'Jo spends $\\frac{1}{4}$ of her paycheck on rent and then spends $\\frac{2}{3}$ of what remains on other bills. What fraction of her paycheck is left?',
      options: ['$\\frac{1}{12}$', '$\\frac{1}{6}$', '$\\frac{1}{4}$', '$\\frac{1}{2}$'],
      correctAnswer: 2,
      explanation: 'Pick a paycheck of 120 dollars: rent takes 30, leaving 90, and bills take $\\frac{2}{3}$ of 90, which is 60, so 30 is left and $\\frac{30}{120} = \\frac{1}{4}$. $\\frac{1}{12}$ subtracts both fractions from 1 as if the $\\frac{2}{3}$ were taken of the whole paycheck. $\\frac{1}{2}$ is the fraction spent on the other bills, and $\\frac{1}{6}$ multiplies the two given fractions.',
    },
  ],
}
