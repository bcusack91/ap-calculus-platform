export const lessonData = {
  topicSlug: 'sat-scatterplots-line-fit-advanced',
  sections: [
    {
      id: 'scat-adv-p2-traps',
      type: 'text' as const,
      content: `# Scatterplots & Line of Fit: Traps & Speed

**Part 2 of 3 — Distractor Autopsy**

The last two archetypes are where strong students lose points: two models in one item, and one unusual point that moves the line.

### Archetype 5: Two Models, One Question

Set the two expressions equal only if the question asks when they are equal. Hard items ask four different things.

### Two-Model Example 1: Same Value, and What It Is

**Gym A's membership is modeled by $m = 420 + 18t$ and Gym B's by $m = 660 + 6t$, where $t$ is in months. When are the predicted memberships equal, and what are they?**

| Step | Work |
|------|------|
| Set equal | $420 + 18t = 660 + 6t$, so $12t = 240$ and $t = 20$ |
| Value | $420 + 18(20) = 780$ |

Check in the other model: $660 + 120 = 780$. **Planted choices:** $t = 20$ paired with a wrong value such as $360$ (the intercept dropped), and $t = 10$ from adding the slopes. Both halves of the answer must be right.

### Two-Model Example 2: "First Exceed," in Calendar Years

**With $t$ a whole number of years since $2008$, Town J's library visits (in thousands) are modeled by $N = 2.4 + 0.35t$ and Town K's by $N = 4.1 + 0.15t$. In which year does J's prediction first exceed K's?**

$2.4 + 0.35t > 4.1 + 0.15t$ gives $0.2t > 1.7$, so $t > 8.5$. The first whole number past it is $t = 9$, which is $2017$. **Planted choices:** $2016$ (rounded down, when J is still behind) and $9$ left as the answer. These models give one value per year, so round up to the next whole $t$, then convert to a year.

### Two-Model Example 3: They Never Meet

**Tank 1 drains by $v = 300 - 12t$ and Tank 2 by $v = 240 - 20t$, with $t \\ge 0$ in minutes. When are the predicted volumes equal?**

$300 - 12t = 240 - 20t$ gives $8t = -60$, so $t = -7.5$. A negative time is outside the model, so the volumes are never equal for $t \\ge 0$, and Tank 2 stays below Tank 1 the whole time. You can see it without algebra: Tank 2 starts lower **and** falls faster. **Planted choice:** $7.5$ minutes, the negative sign dropped.

### Two-Model Example 4: One Model Sets the Time

**Van 1's fuel, in liters, after $h$ hours is modeled by $f = 60 - 7.5h$, and Van 2's by $f = 54 - 6h$. When Van 1's predicted fuel reaches $15$ liters, what is Van 2's?**

| Step | Work |
|------|------|
| Time from Van 1 | $60 - 7.5h = 15$, so $h = 6$ |
| Van 2 at that time | $54 - 6(6) = 18$ liters |

Nothing is set equal. **Planted choices:** $6$ (the time), $15$ (assuming the vans match), and $6.5$ (when Van 2 itself reaches $15$).`
    },
    {
      id: 'scat-adv-p2-q1',
      type: 'quiz' as const,
      question: `For two species of bamboo, the lines of best fit relating the number of days $d$ since sprouting to height $h$, in centimeters, are $h = 14 + 3.5d$ for Species A and $h = 32 + 2.0d$ for Species B, for $0 \\le d \\le 30$. According to the models, after how many days do the two species have the same predicted height, and what is that height?`,
      options: [
        `8 days, 48 centimeters`,
        `9 days, 50 centimeters`,
        `12 days, 56 centimeters`,
        `12 days, 42 centimeters`
      ],
      correctAnswer: 2,
      explanation: `Setting $14 + 3.5d = 32 + 2.0d$ gives $1.5d = 18$, so $d = 12$, and the height is $14 + 3.5(12) = 56$ centimeters (Species B agrees: $32 + 24 = 56$). The choice with $42$ centimeters has the right day but leaves out the $14$. Nine days divides the $18$-centimeter gap by Species B's slope alone, and $8$ days comes from adding the intercepts and the slopes.`
    },
    {
      id: 'scat-adv-p2-q2',
      type: 'quiz' as const,
      question: `For two streaming services, the lines of best fit relating $t$, a whole number of years since $2015$, to the number of subscribers $S$, in millions, are $S = 3.2 + 1.5t$ for Service J and $S = 9.5 + 0.8t$ for Service K. According to the models, what is the first year in which Service J's predicted number of subscribers is greater than Service K's?`,
      options: [
        `$2021$`,
        `$2023$`,
        `$2024$`,
        `$2025$`
      ],
      correctAnswer: 3,
      explanation: `$3.2 + 1.5t > 9.5 + 0.8t$ gives $0.7t > 6.3$, so $t > 9$. At $t = 9$ (the year $2024$) both models give $16.7$ million, which is equal and not greater, so the first year is $t = 10$, or $2025$. $2023$ divides $6.3$ by Service K's slope alone, and $2021$ comes from adding the intercepts and the slopes.`
    },
    {
      id: 'scat-adv-p2-influence',
      type: 'text' as const,
      content: `### Archetype 6: One Point Moves the Line

No calculation, and no figure needed. Picture the line of best fit as a rod balanced at the center of the data, the point (mean of $x$, mean of $y$). An unusual point pulls the rod toward itself. What happens depends on **where along the $x$-axis** the point sits.

- **Near the middle of the $x$-values:** the whole line shifts up or down. The slope barely changes, and the $y$-intercept moves with the shift.
- **At the far right or far left:** the line tilts. The slope changes, and the $y$-intercept moves the opposite way at the left edge of the graph.

### The Table for a Positive Association

| Unusual point that is added | Slope | $y$-intercept |
|---|---|---|
| Far right, very low | smaller | greater |
| Far right, very high | greater | smaller |
| Far left, very high | smaller | greater |
| Far left, very low | greater | smaller |
| Middle, very high | about the same | greater |
| Middle, very low | about the same | smaller |

Do not memorize it. Sketch a rising line, mark the point, and tilt or slide the line toward it. **Removing** a point reverses every entry: the line springs back.

### Influence Example 1: Adding a Point

**A scatterplot of $24$ points relating hours of sunshine to a kiosk's sales shows a positive linear association. A point is added with the greatest $x$-value in the data and a $y$-value far below all the others. How does the line of best fit change?**

Far right, very low. The right end of the line is pulled down, so the line flattens: the **slope is smaller**. A flatter line through the same center meets the $y$-axis higher: the **$y$-intercept is greater**.

**The trap:** "smaller slope and smaller $y$-intercept." A low point feels as if it should lower everything. It lowers the right end only, and the left end rises as the line pivots.

### Influence Example 2: Residual First, Then Removal

**The line of best fit relating the number of menu items $x$ at a food truck to its daily orders $y$ is $y = 3.5x + 12$. One truck has $36$ menu items, the most of any truck, and $98$ daily orders. Describe the truck relative to the model, and the effect of removing it.**

| Step | Work |
|------|------|
| Predicted | $3.5(36) + 12 = 138$ |
| Residual | $98 - 138 = -40$, so $40$ orders below the prediction |
| Position | Far right, very low: it drags the right end down |
| Remove it | The right end springs up: the slope **increases** |

**Planted:** the right gap with "decrease the slope" (that is adding, not removing), and a gap of $28$ (the $12$ left out).`
    },
    {
      id: 'scat-adv-p2-q3',
      type: 'quiz' as const,
      question: `A scatterplot shows $35$ points relating a town's elevation to its annual snowfall, and the points lie close to a line with positive slope. One more point is then added to the data set: the town with the lowest elevation in the data, whose snowfall is far below that of every other town. Compared with the original line of best fit, the new line of best fit will most likely have`,
      options: [
        `a smaller slope and a smaller y-intercept.`,
        `a smaller slope and a greater y-intercept.`,
        `a greater slope and a greater y-intercept.`,
        `a greater slope and a smaller y-intercept.`
      ],
      correctAnswer: 3,
      explanation: `The new point sits at the far left and very low, so it pulls the left end of the line down. The line tilts more steeply, which is a greater slope, and it meets the $y$-axis lower, which is a smaller $y$-intercept. A smaller slope would need the left end to rise or the right end to fall. A greater $y$-intercept would need the left end pulled up, which is the opposite of what a low point at the left does.`
    },
    {
      id: 'scat-adv-p2-q4',
      type: 'quiz' as const,
      question: `A scatterplot shows $22$ points relating the number of checkout lanes $x$ open at a store to the number of customers $y$ served per hour, and the line of best fit is $y = 2.8x + 9$. One store has $5$ lanes open, fewer than any other store, and serves $51$ customers per hour. Which of the following describes this store relative to the model and the effect of removing it from the data set?`,
      options: [
        `It lies 28 customers per hour above the predicted value, and removing it would increase the slope.`,
        `It lies 28 customers per hour above the predicted value, and removing it would decrease the slope.`,
        `It lies 37 customers per hour above the predicted value, and removing it would increase the slope.`,
        `It lies 28 customers per hour below the predicted value, and removing it would decrease the slope.`
      ],
      correctAnswer: 0,
      explanation: `The predicted value is $2.8(5) + 9 = 23$, and $51 - 23 = 28$, so the store lies $28$ above the line. A very high point at the far left holds the left end of the line up and flattens it, so removing it lets the left end drop and the slope increase. "Decrease the slope" describes adding such a point, $37$ leaves the $9$ out of the prediction, and "below" reverses the subtraction.`
    }
  ]
}
