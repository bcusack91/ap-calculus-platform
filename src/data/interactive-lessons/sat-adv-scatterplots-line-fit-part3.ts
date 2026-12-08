export const lessonData = {
  topicSlug: 'sat-scatterplots-line-fit-advanced',
  sections: [
    {
      id: 'scat-adv-p3-intro',
      type: 'text' as const,
      content: `# Scatterplots & Line of Fit: Timed Drill

**Part 3 of 3 — Four Items at Test Pace**

Allow about **80 seconds each**. In the first 10 seconds, name the archetype: residual, interpretation, prediction, two models, or an influential point. Before you confirm an answer, reread the last sentence of the question and check three things: the sign, the units, and whether the number you have is the final value or a step on the way to it.`
    },
    {
      id: 'scat-adv-p3-q1',
      type: 'quiz' as const,
      question: `A line of best fit relating the number of minutes $x$ a kiln has been heating to its temperature $y$, in degrees Celsius, has slope $1.6$ and passes through the point $(25, 70)$. For one reading taken at $x = 40$, the residual is $-2.5$. What was the actual temperature, in degrees Celsius, for that reading?`,
      options: [
        `$91.5$`,
        `$94.0$`,
        `$96.5$`,
        `$131.5$`
      ],
      correctAnswer: 0,
      explanation: `The predicted value at $x = 40$ is $70 + 1.6(40 - 25) = 94$. Actual equals predicted plus residual: $94 + (-2.5) = 91.5$. $94.0$ is the prediction, $96.5$ adds $2.5$ as if the residual were positive, and $131.5$ treats $70$ as the $y$-intercept ($1.6 \\cdot 40 + 70 - 2.5$).`
    },
    {
      id: 'scat-adv-p3-q2',
      type: 'quiz' as const,
      question: `For two blocks of ice left in the sun, the lines of best fit relating the number of minutes $t$ since noon to the remaining mass $m$, in kilograms, are $m = 96 - 3.2t$ for Block 1 and $m = 90 - 2.5t$ for Block 2. At the moment when Block 1's predicted mass reaches $32$ kilograms, what is Block 2's predicted mass, in kilograms?`,
      options: [
        `$20$`,
        `$32$`,
        `$40$`,
        `$58$`
      ],
      correctAnswer: 2,
      explanation: `Block 1 reaches $32$ kilograms when $96 - 3.2t = 32$, so $t = 20$. At that time Block 2 has $90 - 2.5(20) = 40$ kilograms. $20$ is the time and not a mass, $32$ assumes the two blocks match at that moment, and $58$ subtracts the $32$ from Block 2's starting mass.`
    },
    {
      id: 'scat-adv-p3-q3',
      type: 'quiz' as const,
      question: `A grocery store models the checkout time $T$, in minutes, for an order of $g$ items with the line of best fit $T = 0.3g + 4.5$. The orders used to build the model had from $8$ to $60$ items. Which of the following is the best interpretation of the number $4.5$ in this context?`,
      options: [
        `Each added item is predicted to add 4.5 minutes to the checkout time, for orders of 8 to 60 items.`,
        `The predicted checkout time for an order of 0 items is 4.5 minutes, but 0 is outside the data's range.`,
        `The shortest checkout time recorded for any order in the data was 4.5 minutes, for an order of 8 items.`,
        `The predicted checkout time is 0 minutes for an order of 4.5 items, but that is outside the data's range.`
      ],
      correctAnswer: 1,
      explanation: `$4.5$ is the $y$-intercept: the value of $T$ when $g = 0$. Because the data ran from $8$ to $60$ items, that value is an extrapolation and not an observed time. The per-item choice describes the slope, which is $0.3$. The model's value at $8$ items is $6.9$ minutes, not $4.5$, and a line of best fit does not report recorded times in any case.`
    },
    {
      id: 'scat-adv-p3-q4',
      type: 'quiz' as const,
      question: `A club's line of best fit relating $t$, the number of years since $2012$, to its number of members $N$ is $N = 85t + 340$. According to the model, the number of members in $2024$ is how many times the number of members in $2016$?`,
      options: [
        `$2.0$`,
        `$3.0$`,
        `$4.0$`,
        `$680$`
      ],
      correctAnswer: 0,
      explanation: `$2024$ is $t = 12$, so $N = 85(12) + 340 = 1{,}360$. $2016$ is $t = 4$, so $N = 85(4) + 340 = 680$. The ratio is $1{,}360 \\div 680 = 2.0$. $3.0$ is the ratio of the years, $12 \\div 4$, which ignores the $340$. $4.0$ compares $2024$ with $2012$ instead of $2016$, and $680$ is a difference, not a ratio.`
    }
  ]
}
