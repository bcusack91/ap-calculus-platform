export const lessonData = {
  topicSlug: 'sat-scatterplots-line-fit-advanced',
  sections: [
    {
      id: 'scat-adv-p1-intro',
      type: 'text' as const,
      content: `# Scatterplots & Line of Fit: The 700-800 Patterns

**Part 1 of 3 — The Archetypes Hard-Tier Items Are Built From**

At this tier the arithmetic is light. What is tested is whether you know exactly what a line of best fit claims, and whether your last step answers the question that was asked. Six archetypes cover the hard items. Part 1 teaches four.

### Archetype 1: The Signed Residual

$$\\text{residual} = \\text{actual} - \\text{predicted}$$

The order never changes. A point **above** the line has a positive residual, and a point **below** it has a negative one. Every hard residual item plants the same number with the opposite sign, and the predicted value itself.

### The Sign Check

Finish every residual item with one sentence in words: "the actual value is higher than the line says" or "lower than the line says." Higher means positive, lower means negative. If your number and your sentence disagree, you subtracted in the wrong order.

### Residual Example 1: Straight Computation

**A café's line of best fit relating the day's high temperature $x$, in degrees Celsius, to the number of iced drinks sold $y$ is $y = 4.5x + 32$. On a day with a high of $22$ degrees, the café sold $124$ iced drinks. What is the residual for that day?**

| Step | Work |
|------|------|
| Predicted | $4.5(22) + 32 = 131$ |
| Actual minus predicted | $124 - 131 = -7$ |

**Planted choices:** $7$ (predicted minus actual) and $131$ (the prediction, which is a step and not the answer). The café sold fewer drinks than the line says, so the sign is negative.

### Residual Example 2: Run It Backward

**The line of best fit relating a delivery's distance $k$, in kilometers, to its time $t$, in minutes, is $t = 1.4k + 6$. For one $15$-kilometer delivery, the residual is $-3.5$ minutes. What was the actual delivery time?**

| Step | Work |
|------|------|
| Predicted | $1.4(15) + 6 = 27$ |
| Actual = predicted + residual | $27 + (-3.5) = 23.5$ minutes |

**Planted choices:** $30.5$ (the negative residual added as if it were positive) and $27$ (the prediction). A negative residual means the actual value is the smaller one.

### Residual Example 3: Two Points at the Same $x$

**The line of best fit for a data set is $y = 5.2x + 7.4$. One data point with $x = 6$ has a residual of $4.1$. A second data point also has $x = 6$, and its actual $y$-value is $5.6$ less than that of the first point. What is the residual for the second point?**

Both points share one predicted value, so a gap in the actual values is the same gap in the residuals.

| Step | Work |
|------|------|
| Second residual | $4.1 - 5.6 = -1.5$ |

You never need the prediction ($38.6$). **Planted choices:** $1.5$ (sign dropped) and $9.7$ (the gap added). The same idea runs the other way: if two points at one $x$ have residuals $3$ and $-2$, their actual values differ by $5$.`
    },
    {
      id: 'scat-adv-p1-q1',
      type: 'quiz' as const,
      question: `The line of best fit relating a weather station's elevation $h$, in kilometers, to its average July temperature $T$, in degrees Celsius, is $T = 26 - 6.5h$. One station at an elevation of $2$ kilometers recorded an average July temperature of $14.6$ degrees Celsius. What is the residual for this station?`,
      options: [
        `$-1.6$`,
        `$1.6$`,
        `$13.0$`,
        `$27.6$`
      ],
      correctAnswer: 1,
      explanation: `The predicted value is $26 - 6.5(2) = 13.0$, and the residual is actual minus predicted: $14.6 - 13.0 = 1.6$. The station is warmer than the line predicts, so the residual is positive. $-1.6$ subtracts in the wrong order, $13.0$ is the predicted temperature, and $27.6$ adds the actual and predicted values.`
    },
    {
      id: 'scat-adv-p1-q2',
      type: 'quiz' as const,
      question: `For a data set relating the number of guests $n$ at a catered event to the amount of food $w$ ordered, in pounds, the line of best fit is $w = 0.75n + 18$. Two events in the data set each had $80$ guests. The residual for the first event is $6.5$ pounds, and the second event ordered $71.5$ pounds of food. How many more pounds of food did the first event order than the second?`,
      options: [
        `$0$`,
        `$6.5$`,
        `$13$`,
        `$84.5$`
      ],
      correctAnswer: 2,
      explanation: `Both events share the predicted value $0.75(80) + 18 = 78$ pounds. The first event ordered $78 + 6.5 = 84.5$ pounds, so the difference is $84.5 - 71.5 = 13$ pounds. Equivalently, the second residual is $71.5 - 78 = -6.5$, and $6.5 - (-6.5) = 13$. $0$ ignores the sign of the second residual, $6.5$ is one residual alone, and $84.5$ is the first event's order.`
    },
    {
      id: 'scat-adv-p1-build',
      type: 'text' as const,
      content: `### Archetype 2: Residuals When the Line Is Not Handed to You

The same subtraction, with a first step added: you build the prediction yourself, read it off a table, or judge a whole list of residuals.

### Build Example 1: A Line Through Two Points

**A line of best fit relating the number of weeks $x$ of typing practice to typing speed $y$, in words per minute, passes through $(3, 17.5)$ and $(11, 41.5)$. A student with $8$ weeks of practice typed $30.9$ words per minute. What is the residual for that student?**

| Step | Work |
|------|------|
| Slope | $\\frac{41.5 - 17.5}{11 - 3} = 3$ |
| Predicted at $x = 8$ | $17.5 + 3(8 - 3) = 32.5$ |
| Residual | $30.9 - 32.5 = -1.6$ |

Step from a known point: no $y$-intercept needed. **Shortcut:** at an $x$ exactly halfway between the two points, the prediction is the average of their $y$-values. Here halfway is $7$, not $8$, so the average ($29.5$) is a planted wrong prediction.

### Build Example 2: A Slope and One Point

**A line of best fit has slope $2.5$ and passes through $(12, 64)$. A data point at $x = 20$ has an actual $y$-value of $80.7$. What is its residual?**

Predicted: $64 + 2.5(20 - 12) = 84$. Residual: $80.7 - 84 = -3.3$. **Planted:** $3.3$, and $-33.3$ from treating $64$ as the $y$-intercept ($2.5 \\cdot 20 + 64 = 114$).

### Build Example 3: Greatest Magnitude in a Table

**The line of best fit is $y = 1.5x + 4$. Which point has the residual of greatest magnitude?**

| $x$ | Actual $y$ | Predicted $y$ | Residual |
|---|---|---|---|
| 2 | 8.4 | 7 | $1.4$ |
| 6 | 11.1 | 13 | $-1.9$ |
| 10 | 20.6 | 19 | $1.6$ |
| 14 | 23.5 | 25 | $-1.5$ |

Magnitude ignores the sign, so the answer is the point at $x = 6$, with residual $-1.9$. **Planted choices:** the point at $x = 10$ (the greatest residual, not the greatest magnitude) and $1.9$ at $x = 6$ (right point, sign reversed). Report the residual with its sign.

### Build Example 4: Which Model Fits Better

**Model A has residuals $1.2$, $-0.9$, $0.6$, $-1.1$, $0.8$. Model B, fit to the same data, has residuals $0.1$, $-3.8$, $0.2$, $3.6$, $-0.1$. Which fits better?**

The better fit has residuals that are smaller in magnitude overall. Sizes for A total $4.6$, and for B they total $7.8$, so Model A fits better. **Planted reasons:** "Model B, because more of its residuals are near zero" (three tiny misses do not cancel two large ones) and "Model B, because its residuals sum to zero" (positive and negative residuals cancel in any decent fit, so the plain sum says nothing).`
    },
    {
      id: 'scat-adv-p1-q3',
      type: 'quiz' as const,
      question: `A line of best fit relating the number of ads $x$ a shop runs in a month to the average number of online orders $y$ it receives per day passes through the points $(5, 48)$ and $(15, 88)$. In a month when the shop ran $12$ ads, it received an average of $73.4$ orders per day. What is the residual for that month?`,
      options: [
        `$-2.6$`,
        `$2.6$`,
        `$5.4$`,
        `$76.0$`
      ],
      correctAnswer: 0,
      explanation: `The slope is $\\frac{88 - 48}{15 - 5} = 4$, so the predicted value at $x = 12$ is $48 + 4(7) = 76$. The residual is $73.4 - 76 = -2.6$. $2.6$ subtracts in the wrong order, $5.4$ uses the average of the two given $y$-values ($68$), which is the prediction only at $x = 10$, and $76.0$ is the predicted value.`
    },
    {
      id: 'scat-adv-p1-q4',
      type: 'quiz' as const,
      question: `The table shows four points from a data set whose line of best fit is $y = 0.5x + 11$.

| $x$ | Actual $y$ |
|---|---|
| 4 | 15.2 |
| 8 | 12.3 |
| 12 | 19.4 |
| 16 | 18.1 |

Which point has the residual of greatest magnitude, and what is that residual?`,
      options: [
        `The point at $x = 12$, residual $2.4$`,
        `The point at $x = 8$, residual $2.7$`,
        `The point at $x = 8$, residual $-2.7$`,
        `The point at $x = 12$, residual $13.4$`
      ],
      correctAnswer: 2,
      explanation: `The predicted values are $13$, $15$, $17$ and $19$, so the residuals are $2.2$, $-2.7$, $2.4$ and $-0.9$. The greatest magnitude is $2.7$, at $x = 8$, and the residual keeps its sign: $-2.7$. The choice with $2.4$ picks the greatest residual instead of the greatest magnitude, $2.7$ at $x = 8$ reverses the subtraction, and $13.4$ leaves the $11$ out of the prediction.`
    },
    {
      id: 'scat-adv-p1-interpret',
      type: 'text' as const,
      content: `### Archetype 3: What Does This Number Mean?

Hard items skip the bare slope. They ask about a product, an intercept the data never reached, a slope in new units, or a ratio of two predictions.

### Interpretation Example 1: Slope Times a Span

**A courier's line of best fit relating a trip's distance $m$, in kilometers, to its cost $c$, in dollars, is $c = 1.35m + 4.2$, valid for $1 \\le m \\le 40$. What does the value $1.35(8) = 10.8$ represent?**

A rate times a span is a **change**, not a level. $10.8$ dollars is the predicted increase in cost for any $8$ additional kilometers inside the range.

**Planted choices:** "the predicted cost of an $8$-kilometer trip is $10.80$ dollars" (that level is $10.8 + 4.2 = 15$), and "cost rises $10.80$ dollars per kilometer" (the rate is still $1.35$).

### The Units Test

Before you read the choices, name the units of the number in the question. A slope is $y$-units per one $x$-unit. A slope times a span is plain $y$-units, a change. An intercept is plain $y$-units too, a level at $x = 0$. A choice whose sentence carries different units is out.

### Interpretation Example 2: An Intercept Outside the Data

**A café's daily water use $W$, in liters, is modeled by $W = 5.2n + 640$, where $n$ is the number of customers. The data ran from $n = 80$ to $n = 300$. What does $640$ mean?**

It is the predicted water use on a day with zero customers, and $n = 0$ is outside the data, so it is an extrapolation, not an observed amount. The keyed choice says both halves. **Planted choices:** "the café used $640$ liters on days with no customers" (stated as fact), "the least water use recorded," and a sentence about the slope.

### Interpretation Example 3: The Slope in Other Units

**A calf's mass $k$, in kilograms, at age $w$ weeks is modeled by $k = 4.9w + 41$. What is the slope in grams per day?**

Convert the top and the bottom separately.

| Step | Work |
|------|------|
| Kilograms to grams | $4.9 \\text{ kg} = 4{,}900 \\text{ g}$ per week |
| Per week to per day | $4{,}900 \\div 7 = 700$ grams per day |

A smaller time unit means a smaller amount per unit, so you **divide** by $7$. **Planted choices:** $34{,}300$ (multiplied by $7$) and $0.7$ (never changed kilograms to grams). The intercept plays no part.

### Interpretation Example 4: "How Many Times"

**A library's e-book loans are modeled by $L = 150t + 600$, where $t$ is the number of years since $2009$. The predicted number for $2021$ is how many times the predicted number for $2009$?**

| Step | Work |
|------|------|
| $2021$ means $t = 12$ | $150(12) + 600 = 2{,}400$ |
| $2009$ means $t = 0$ | $600$ |
| Ratio | $2{,}400 \\div 600 = 4$ |

**Planted choices:** $3$ (the increase, $1{,}800$, over $600$), $12$ (the years), and $1{,}800$ (a difference, not a ratio). If neither year is the starting year, compute both predictions in full before dividing.`
    },
    {
      id: 'scat-adv-p1-q5',
      type: 'quiz' as const,
      question: `An agronomist models a field's yield $y$, in bushels per acre, against the fertilizer applied $f$, in kilograms per acre, with the line of best fit $y = 0.6f + 85$, valid for $20 \\le f \\le 120$. Which of the following is the best interpretation of the value $0.6(40) = 24$ in this context?`,
      options: [
        `The predicted yield for a field given 40 kilograms of fertilizer per acre is 24 bushels per acre.`,
        `The predicted yield rises by 24 bushels per acre for each added kilogram of fertilizer per acre.`,
        `The predicted yield for a field given no fertilizer is 24 bushels per acre lower than 85 bushels.`,
        `The predicted yield rises by 24 bushels per acre for 40 added kilograms of fertilizer per acre.`
      ],
      correctAnswer: 3,
      explanation: `The slope $0.6$ is bushels per acre gained per added kilogram, so $0.6(40) = 24$ is the predicted change in yield across a $40$-kilogram increase within the range. It is not a level: the predicted yield at $f = 40$ is $24 + 85 = 109$. The per-kilogram choice keeps a rate after multiplying by $40$, and the no-fertilizer choice ties the number to the intercept, which is $85$.`
    },
    {
      id: 'scat-adv-p1-q6',
      type: 'quiz' as const,
      question: `A line of best fit relating the number of years $t$ since a survey began to a glacier's distance $d$, in meters, from a fixed marker is $d = 14.6t + 230$. Using $365$ days in a year, which of the following best expresses the slope of this model in centimeters per day?`,
      options: [
        `About 0.04 centimeter per day`,
        `About 4 centimeters per day`,
        `About 53 centimeters per day`,
        `About 5,329 centimeters per day`
      ],
      correctAnswer: 1,
      explanation: `The slope is $14.6$ meters per year, which is $1{,}460$ centimeters per year, and $1{,}460 \\div 365 = 4$ centimeters per day. $0.04$ divides by $365$ but never converts meters to centimeters. $5{,}329$ multiplies by $365$ with no length conversion, and $53$ multiplies by $365$ and divides by $100$, so both conversions run the wrong way.`
    },
    {
      id: 'scat-adv-p1-predict',
      type: 'text' as const,
      content: `### Archetype 4: Predicting, and Knowing When Not To

Two skills: solve the model for the input (and finish in the units asked), and judge a prediction made outside the data.

### Prediction Example 1: "First Exceed"

**A fundraiser's running total $A$, in thousands of dollars, $d$ days after it opened is modeled by $A = 1.6d + 12$. On what day will the total first exceed $75{,}000$ dollars?**

| Step | Work |
|------|------|
| Match units | $75{,}000$ dollars is $A = 75$ |
| Inequality | $1.6d + 12 > 75$, so $d > 39.375$ |
| First whole day past it | Day $40$ |

**Planted choices:** Day $39$ (rounded down, but on day $39$ the total is $74.4$, still short) and a huge day count from setting $A = 75{,}000$. "First exceed" always rounds **up**, and if the boundary lands exactly on a whole number, the totals are only equal there, so the answer is the next one.

### Prediction Example 2: Two Points, Then a Unit Change

**A line of best fit relating the number of hours $x$ a candle has burned to its height $y$, in millimeters, passes through $(3, 80)$ and $(9, 50)$. After how many minutes of burning will the predicted height reach $35$ millimeters?**

| Step | Work |
|------|------|
| Slope | $\\frac{50 - 80}{9 - 3} = -5$ millimeters per hour |
| From $(9, 50)$ down to $35$ | $15 \\div 5 = 3$ more hours, so $x = 12$ |
| Units asked | $12 \\times 60 = 720$ minutes |

**Planted choices:** $12$ (hours), $180$ (the $3$ extra hours alone, in minutes), and $540$ (the $9$ hours).

### Prediction Example 3: Extrapolation

**A model $t = 0.8d + 5$ gives commute time $t$, in minutes, from distance $d$, in kilometers, and was built from commutes of $2$ to $30$ kilometers. Someone uses it for a $150$-kilometer trip. What does it predict, and how reliable is that?**

It predicts $0.8(150) + 5 = 125$ minutes, and the prediction is unreliable because $150$ is far outside the $2$-to-$30$ range. The keyed choice has the right number **and** the caveat. **Planted choices:** the right number called reliable "because the association is strong," and a wrong number ($120$, intercept dropped) with the right caveat. A good fit inside the range says nothing about what happens beyond it.

### Prediction Example 4: An Impossible Output

**Snow depth $s$, in centimeters, $d$ days after a storm is modeled by $s = 42 - 3.5d$, from data for days $0$ through $8$. What does the model say about day $20$?**

$42 - 3.5(20) = -28$ centimeters. A negative depth is impossible, which shows the linear pattern cannot continue that far. Report the value the model gives, sign included, and then reject it. Do not "fix" it to $28$ or to $0$: the question asks what the model predicts.`
    },
    {
      id: 'scat-adv-p1-q7',
      type: 'quiz' as const,
      question: `A line of best fit relating the number of days $d$ since a bakery opened to its number of online followers $F$, in hundreds, is $F = 0.45d + 6$. According to the model, on what day will the number of followers first exceed $2{,}500$?`,
      options: [
        `Day 42`,
        `Day 43`,
        `Day 56`,
        `Day 5,543`
      ],
      correctAnswer: 1,
      explanation: `$2{,}500$ followers is $F = 25$, so $0.45d + 6 > 25$ gives $d > 42.2$, and the first whole day past that is day $43$. On day $42$ the model gives $24.9$ hundred, still short. Day $56$ drops the $6$ and solves $0.45d > 25$, and day $5{,}543$ sets $F = 2{,}500$ without converting to hundreds.`
    },
    {
      id: 'scat-adv-p1-q8',
      type: 'quiz' as const,
      question: `A line of best fit relating the week $w$ of a clearance sale to the price $p$, in dollars, of a sofa is $p = 310 - 12.5w$, built from prices in weeks $1$ through $10$. A shopper uses the model to predict the price in week $30$. Which of the following describes the prediction and its reliability?`,
      options: [
        `The model predicts 185 dollars, which is unreliable because week 30 is far outside the weeks used to build it.`,
        `The model predicts 65 dollars, which is reliable because the model was built from prices the store charged.`,
        `The model predicts -65 dollars, which is reliable because the price falls by the same amount every week.`,
        `The model predicts -65 dollars, which is impossible; week 30 is far outside the weeks used to build the model.`
      ],
      correctAnswer: 3,
      explanation: `$310 - 12.5(30) = 310 - 375 = -65$ dollars. A negative price cannot happen, and week $30$ is three times the last week in the data, so the linear pattern cannot be trusted there. $185$ comes from substituting $w = 10$, $65$ drops the negative sign, and a constant rate inside weeks $1$ through $10$ is no evidence about week $30$.`
    }
  ]
}
