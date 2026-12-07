export const satProbSolvDataPart5Data = {
  topicSlug: 'sat-problem-solving-data-sat',
  sections: [
    {
      id: 'psd5-intro',
      type: 'text' as const,
      content: `# Scatterplots & Line of Best Fit

**Part 5 of 7 — Interpreting Trends and Making Predictions**

### Making Predictions

Substitute into the line of best fit. To go the other way, set the equation equal to the value you want and solve for $x$.

### Interpolation vs. Extrapolation

- **Interpolation:** predicting INSIDE the range of the data. Usually reliable.
- **Extrapolation:** predicting OUTSIDE the range of the data. Risky: the pattern may not continue.

### Worked Example 1 — Predict, Then Solve Backward

**A line of best fit is $y = 2.5x + 12$.**

| Question | Work | Answer |
|----------|------|--------|
| Predicted $y$ when $x = 8$ | $2.5(8) + 12$ | $32$ |
| The $x$ for which the line predicts $47$ | $2.5x + 12 = 47$ | $x = 14$ |

### Worked Example 2 — A Change, and the Slope in Other Units

**A machine's water use is modeled by $v = 12.5h + 3$, with $v$ in liters and $h$ in hours.**

| Question | Work | Answer |
|----------|------|--------|
| Change in predicted $v$ when $h$ goes up by $4$ | $12.5 \\times 4$ | $50$ liters |
| The slope in milliliters per hour | $12.5 \\times 1000$ | $12{,}500$ |
| Difference between predictions at $h = 10$ and $h = 6$ | $12.5 \\times (10 - 6)$ | $50$ liters |

> **SAT Tip:** The difference between two predictions is the slope times the difference in $x$. The intercept cancels, so you never need it.

### Worked Example 3 — "Years Since" Models

**The number of registered electric vehicles in a city is modeled by $E = 600t + 400$, where $t$ is the number of years since $2010$. In what year does the model first predict more than $4{,}000$ vehicles?**

| Step | Work |
|------|------|
| Set up | $600t + 400 > 4000$ |
| Solve | $t > 6$ |
| First whole year past $6$ | $t = 7$, the year $2017$ |

> **SAT Tip:** $t$ is years SINCE the start year, so add it to that year. The intercept, $400$, is the predicted value in $2010$ itself.`
    },
    {
      id: 'psd5-q1',
      type: 'quiz' as const,
      question: 'A scatterplot shows hours studied (x) vs. test score (y) with line of best fit y = 5.2x + 42. A student who studied 8 hours scored 90. What is the residual?',
      options: [
        '6.4',
        '-6.4',
        '48',
        '83.6'
      ],
      correctAnswer: 0,
      explanation: 'Predicted score = 5.2(8) + 42 = 41.6 + 42 = 83.6. Actual score = 90. Residual = actual − predicted = 90 − 83.6 = 6.4. Positive residual means the student scored above the predicted value.'
    },
    {
      id: 'psd5-quiz1b',
      type: 'multiple-choice' as const,
      content: '**Using the Model** 🎯',
      exercise: {
        questions: [
          {
            question: 'A line of best fit is $y = 3.5x + 20$. For what value of $x$ does the line predict $y = 62$?',
            options: ['$12$', '$237$', '$23.4$', '$42$'],
            correctAnswer: 0,
            explanation: 'Set $3.5x + 20 = 62$, so $3.5x = 42$ and $x = 12$. $237$ substitutes $62$ for $x$ instead of $y$; $42$ stops one step early.'
          },
          {
            question: 'A model built from data with $x$ between 10 and 40 is used to predict $y$ at $x = 95$. This prediction is best described as:',
            options: ['An extrapolation, so it may be unreliable', 'An interpolation, so it is reliable', 'A residual, so it measures error', 'An outlier, so it should be removed'],
            correctAnswer: 0,
            explanation: '$95$ is far outside the range of the data, so the prediction is an extrapolation: the pattern may not continue there.'
          }
        ]
      }
    },
    {
      id: 'psd5-text2',
      type: 'text' as const,
      content: `### Outliers

An **outlier** is a point that falls far from the general pattern of the scatterplot.

| Where the outlier is | Effect on the line of best fit | Effect on the association |
|----------------------|--------------------------------|---------------------------|
| At a far-left or far-right $x$, off the pattern | Pulls that end of the line toward itself, so the SLOPE changes | Weaker |
| Near the middle $x$-values, far above or below | Slides the whole line up or down a little; slope barely changes | Weaker |
| Removed from the data | The line returns to the pattern of the rest | Stronger |

### Worked Example 3 — An Outlier at the End

**A scatterplot of $20$ points shows a positive linear association. A new point is added at the largest $x$-value, far BELOW the pattern. What happens to the slope of the line of best fit?**

The right end of the line is pulled down, so the slope decreases (the line is less steep), and the association is weaker.

### Worked Example 4 — A Line Through Two Points

**A line of best fit passes through $(2, 30)$ and $(10, 54)$. Find the residual of the data point $(6, 45)$.**

| Step | Work |
|------|------|
| Slope | $\\frac{54 - 30}{10 - 2} = 3$ |
| Equation | $y - 30 = 3(x - 2)$ → $y = 3x + 24$ |
| Predicted at $x = 6$ | $3(6) + 24 = 42$ |
| Residual | actual $-$ predicted $= 45 - 42 = 3$ |

### Worked Example 5 — Two Points at the Same $x$

**The line of best fit is $y = 4x + 10$. One data point with $x = 5$ has a residual of $3$. A second data point with $x = 5$ has $y = 26$. What is its residual?**

| Step | Work |
|------|------|
| Predicted at $x = 5$ | $4(5) + 10 = 30$ |
| First point | $30 + 3 = 33$ (not needed for the answer) |
| Second point's residual | $26 - 30 = -4$ |

### Worked Example 6 — Which Model Fits Better?

**Model A has residuals $3, -2, 4, -3$. Model B has residuals $1, -1, 0.5, -1.5$.**

Model B fits better: its residuals are smaller in SIZE, so its predictions are closer to the data. Do not add the residuals: positives and negatives cancel, and a sum near zero says nothing about fit.

### When Two Lines of Best Fit Predict the Same Value

Set the two equations equal. For $c = 100 - 8h$ and $c = 90 - 6h$: $100 - 8h = 90 - 6h$, so $h = 5$.`
    },
    {
      id: 'psd5-quiz2',
      type: 'multiple-choice' as const,
      content: '**Advanced Scatterplot Problems** 🎯',
      exercise: {
        questions: [
          {
            question: 'A line of best fit is $y = -2.1x + 95$. What does the slope mean in context if $x$ = hours of TV and $y$ = test score?',
            options: ['For each additional hour of TV, the predicted test score decreases by 2.1 points', 'For each additional hour of TV, the predicted test score increases by 2.1 points', 'For each additional hour of TV, every student\'s score drops by exactly 2.1 points', 'For each additional point of test score, predicted TV time falls by 2.1 hours'],
            correctAnswer: 0,
            explanation: 'Slope $= -2.1$ means for each 1-unit increase in $x$ (hour of TV), $y$ (score) decreases by 2.1. It\'s a predicted/estimated change, not exact for every student.'
          },
          {
            question: 'A residual plot for a linear model shows a clear U-shaped curve. This suggests:',
            options: ['A nonlinear model would fit these data better', 'The linear model already fits the data well', 'The data set contains too many outliers', 'The two variables have no association'],
            correctAnswer: 0,
            explanation: 'Patterned residuals (U-shape, curves) indicate the model type is wrong. A quadratic or other nonlinear model would better capture the pattern.'
          },
          {
            question: 'In scatterplot A, the points lie very close to a line of best fit with slope $0.5$. In scatterplot B, the points are widely scattered around a line of best fit with slope $4$. Which statement is true?',
            options: ['The association in A is stronger than in B', 'The association in B is stronger than in A', 'The association in A is as strong as in B', 'Neither scatterplot shows any association'],
            correctAnswer: 0,
            explanation: 'Strength measures how closely the points follow the trend, not how steep the line is. The points in A hug their line, so A shows a strong association; the points in B are widely scattered, so B shows a weak one. Both lines have positive slopes, so both scatterplots show some positive association.'
          }
        ]
      }
    },
    {
      id: 'psd5-dropdown',
      type: 'dropdown-select' as const,
      content: '**Scatterplot Interpretation** — Select the correct answer.',
      exercise: {
        dropdowns: [
          'Positive residual means actual value is [above|below|on|unrelated to] the line',
          'Extrapolation predicts [outside|within|at the center of|exactly at] the data range',
          'Points lying close to a falling line show a [strong negative|weak negative|strong positive|no] association',
          'Curved residual pattern suggests [wrong model type|good fit|no association|outliers]'
        ],
        correctAnswers: ['above', 'outside', 'strong negative', 'wrong model type'],
        hint1: 'Residual = actual − predicted. Positive means actual is higher.',
        hint2: 'Extrapolation goes beyond what the data covers.',
        hint3: 'Close to the line = strong. Falling from left to right = negative.',
        explanation: 'Positive residual → above the line. Extrapolation → outside data range (unreliable). Points close to a falling line → strong negative. Curved residuals → model doesn\'t capture the pattern.'
      }
    },
    {
      id: 'psd5-summary',
      type: 'text' as const,
      content: `## Key Takeaways — Predictions and Outliers

| Idea | What to remember |
|---|---|
| Prediction | Substitute; to go backward, set equal and solve |
| Extrapolation | Outside the data range: risky |
| Residual | actual $-$ predicted; positive means the point is above the line |
| Outlier at the end | Changes the slope |
| Better model | Smaller residuals in size; no pattern in the residual plot |`
    }
  ]
};
