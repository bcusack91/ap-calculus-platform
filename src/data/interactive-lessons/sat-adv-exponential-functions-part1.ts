export const lessonData = {
  topicSlug: 'sat-exponential-functions-advanced',
  sections: [
    {
      id: 'ea1-patterns',
      type: 'text' as const,
      content: `# Exponential Functions: The 700-800 Patterns

**Part 1 of 3 — The Archetypes Hard-Tier Items Are Built From**

Hard exponential items are about **growth factors and time units**, not about plugging into a formula. In $a \\cdot b^{n}$, $b$ is the factor for ONE period and $n$ counts periods. Every hard item changes the period, counts the periods, or compares two models.

### Archetype 1: Rebasing the Time Unit

The model states its factor for one period and the question asks about another. Convert the factor, never the percent:

- **Shorter unit: take a root.** A factor $b$ per $k$ years is $b^{1/k}$ per year.
- **Longer unit: take a power.** A factor $b$ per month is $b^{12}$ per year.

### Rebasing Example 1: To a Shorter Unit

**$P(t) = 900(1.331)^{t/3}$, with $t$ in years. By what percent does $P$ grow each year?**

Rewrite as $900\\left[(1.331)^{1/3}\\right]^{t}$. Since $(1.331)^{1/3} = 1.1$, the answer is $10\\%$.

**Planted choices:** $33.1\\%$ is the three-year growth read off the model. $11.03\\%$ is $33.1 \\div 3$, a linear split. $135.8\\%$ is $(1.331)^{3} - 1$, the conversion run backward.

### Rebasing Example 2: To a Longer Unit

**A forum's membership is $M(w) = 2{,}000(1.05)^{w}$, with $w$ in weeks. Rewritten as $M = 2{,}000 \\cdot b^{p}$, with $p$ in four-week periods, what is $b$?**

One period is $4$ weeks, so $w = 4p$ and $M = 2{,}000\\left[(1.05)^{4}\\right]^{p}$. So $b = (1.05)^{4} \\approx 1.216$.

**Planted choices:** $1.200$ adds four $5\\%$ steps. $1.012$ is $(1.05)^{1/4}$, a root where a power was needed.

### Rebasing Example 3: Write the Exponent

**A city's recycling tonnage is $80$ tons and rises $9\\%$ every $4$ years. Which expression gives the tonnage after $t$ years?**

The exponent must count four-year periods, and $t$ years contain $\\frac{t}{4}$ of them: $80(1.09)^{t/4}$. Test it: $t = 4$ must give exactly one factor of $1.09$.

**Planted choices:** $80(1.09)^{4t}$ inverts the conversion. $80(1.0225)^{t}$ divides the percent by $4$, a different and slightly faster model.

### Rebasing Example 4: From a Table

**A sample's mass is $400$ g at week $0$, $324$ g at week $2$ and $262.44$ g at week $4$. The decay is exponential. By what percent does the mass decrease each week?**

The two-week factor is $\\frac{324}{400} = 0.81$ (check: $\\frac{262.44}{324} = 0.81$). The weekly factor is $\\sqrt{0.81} = 0.9$: a $10\\%$ decrease.

**Planted choices:** $19\\%$ is the two-week decrease. $9.5\\%$ halves it. $90\\%$ is the share that remains.`
    },
    {
      id: 'ea1-q1',
      type: 'quiz' as const,
      question: 'The area of a glacier, in square kilometers, is modeled by $G(t) = 640(0.729)^{t/3}$, where $t$ is the number of years after a survey. According to the model, by what percent does the area decrease each year?',
      options: [
        '$9.03\\%$',
        '$10\\%$',
        '$27.1\\%$',
        '$90\\%$'
      ],
      correctAnswer: 1,
      explanation: 'Rewrite with a yearly base: $G(t) = 640\\left[(0.729)^{1/3}\\right]^{t}$, and $(0.729)^{1/3} = 0.9$, so the area is multiplied by $0.9$ each year, a $10\\%$ decrease. $27.1\\%$ is the decrease over each three-year period, read off the model without rebasing. $9.03\\%$ is $27.1 \\div 3$, which treats the decay as linear, and $90\\%$ is the share that remains each year.'
    },
    {
      id: 'ea1-q1b',
      type: 'quiz' as const,
      question: 'A nonprofit\'s mailing list had $2{,}000$ addresses at month $0$, $2{,}200$ at month $2$ and $2{,}420$ at month $4$, and it continues to grow exponentially. The list is modeled by $L = 2{,}000 \\cdot b^{y}$, where $y$ is the number of years after month $0$. To the nearest hundredth, what is the value of $b$?',
      options: [
        '$1.21$',
        '$1.60$',
        '$1.77$',
        '$3.14$'
      ],
      correctAnswer: 2,
      explanation: 'Each two-month step multiplies the list by $\\frac{2200}{2000} = 1.1$, and a year holds $6$ such steps, so $b = (1.1)^{6} \\approx 1.77$. $1.60$ adds six $10\\%$ steps instead of compounding them. $3.14$ is $(1.1)^{12}$, which treats $1.1$ as a monthly factor, and $1.21$ is $(1.1)^{2}$, the factor for four months.'
    },
    {
      id: 'ea1-stacking',
      type: 'text' as const,
      content: `### Archetype 2: Percent Change Over Many Periods

A rate is given for a short period and the question asks for the change over a longer stretch. Raise the factor to the number of periods, then convert back to a percent. Never multiply the percent by the number of periods.

**Direction check:** compound growth gains MORE than the linear figure. Compound decay loses LESS, because each loss comes off a smaller amount.

### Stacking Example 1: Growth

**A store-card balance grows $1.5\\%$ each month. With no payments, by what percent does it grow in one year?**

$(1.015)^{12} \\approx 1.1956$, so the growth is $19.56\\%$.

**Planted choices:** $18\\%$ is $12 \\times 1.5$, the linear figure. $1.5\\%$ is the monthly rate passed off as the yearly one.

### Stacking Example 2: Decay and the Complement

**A battery's capacity falls $2\\%$ each month. By about what percent does it fall over $2$ years?**

Factor: $(0.98)^{24} \\approx 0.616$. That is the share REMAINING. The decrease is $1 - 0.616 = 0.384$, or $38.4\\%$.

**Planted choices:** $61.6\\%$ answers the opposite question and is on every decay item. $48\\%$ is $24 \\times 2$, the linear figure, and it is too large.

### Stacking Example 3: A Fraction of a Period

**Light intensity falls $20\\%$ for each $10$ meters of depth. By about what percent does it fall over $15$ meters?**

$15$ meters is $1.5$ periods, and the exponent may be a fraction: $(0.8)^{1.5} \\approx 0.716$, a $28.4\\%$ decrease.

**Planted choices:** $30\\%$ is $1.5 \\times 20$. $20\\%$ drops the extra $5$ meters. $71.6\\%$ is the share remaining.

### Stacking Example 4: "How Many Times"

**$N(t) = 3{,}200(1.04)^{t}$, with $t$ in years after $2012$. The value in $2030$ is how many times the value in $2020$?**

$$\\frac{3{,}200(1.04)^{18}}{3{,}200(1.04)^{8}} = (1.04)^{10} \\approx 1.48$$

The starting value and the starting year both cancel. Only the gap of $10$ years matters.

**Planted choices:** $1.40$ is $1 + 10(0.04)$. $1.42$ is $(1.04)^{9}$, a miscounted gap. $6{,}483$ is the $2030$ value itself.`
    },
    {
      id: 'ea1-q2',
      type: 'quiz' as const,
      question: 'During a drought, the volume of water in a reservoir decreases by $3$ percent each week. By approximately what percent does the volume decrease over $10$ weeks?',
      options: [
        '$26.3\\%$',
        '$30.0\\%$',
        '$34.4\\%$',
        '$73.7\\%$'
      ],
      correctAnswer: 0,
      explanation: 'The weekly factor is $0.97$, and $(0.97)^{10} \\approx 0.737$, so the decrease is $1 - 0.737 = 0.263$, about $26.3\\%$. $30.0\\%$ is $10 \\times 3$, the linear figure, which is too large because each week\'s loss comes off a smaller volume. $73.7\\%$ is the share of the water that remains, and $34.4\\%$ is $(1.03)^{10} - 1$, computed with a growth factor.'
    },
    {
      id: 'ea1-q2b',
      type: 'quiz' as const,
      question: 'The number of articles on a wiki triples every $8$ months. The wiki has $1{,}200$ articles now. To the nearest hundred, how many articles will it have $12$ months from now?',
      options: [
        '$3{,}600$',
        '$6{,}200$',
        '$7{,}200$',
        '$10{,}800$'
      ],
      correctAnswer: 1,
      explanation: 'Twelve months is $\\frac{12}{8} = 1.5$ tripling periods, so the count is $1{,}200 \\cdot 3^{1.5} = 1{,}200 \\cdot 3\\sqrt{3} \\approx 6{,}235$, about $6{,}200$. $3{,}600$ stops after one full tripling, and $10{,}800$ rounds $1.5$ periods up to $2$. $7{,}200$ sits halfway between those two, a linear interpolation that exponential growth does not follow.'
    },
    {
      id: 'ea1-doublings',
      type: 'text' as const,
      content: `### Archetype 3: Counting Doublings and Halvings

When every number in the problem is a power of the same base, work in the EXPONENT. Count how many doublings, triplings or halvings separate two amounts, then multiply that count by the length of one period.

### Powers to Know on Sight

Hard items hide the count inside a number such as $512$ or $243$. Recognize it; do not multiply forward step by step.

$2^{5} = 32$, $2^{6} = 64$, $2^{7} = 128$, $2^{8} = 256$, $2^{9} = 512$, $2^{10} = 1{,}024$, $2^{11} = 2{,}048$.

$3^{3} = 27$, $3^{4} = 81$, $3^{5} = 243$, $3^{6} = 729$.

A fraction works the same way: one-quarter is two halvings, and one-ninth is two cuts to a third.

### Counting Example 1: From One Multiple to Another

**A quantity grows exponentially and is $27$ times its initial value after $12$ years. How many years after the start is it $243$ times its initial value?**

| Step | Work |
|------|------|
| Read $27$ as a power | $27 = 3^{3}$: three triplings in $12$ years |
| Tripling time | $12 \\div 3 = 4$ years |
| Read $243$ as a power | $243 = 3^{5}$: five triplings |
| Time | $5 \\times 4 = 20$ years |

**Planted choices:** $108$ is $12 \\times \\frac{243}{27}$, which treats time as proportional to the multiple. $4$ is the tripling time, a step on the way. $8$ is the time to go from $27$ times to $243$ times, counted from the wrong starting point.

### Counting Example 2: Stepping Back From a Measurement

**The pressure in a leaking tank halves every $6$ days. It is $5$ kPa on day $42$. What was it on day $18$?**

Day $18$ is $42 - 18 = 24$ days earlier, which is $4$ halvings. Going back in time, each halving becomes a doubling: $5 \\times 2^{4} = 80$ kPa.

**Planted choices:** $640$ is the pressure on day $0$ ($5 \\times 2^{7}$), the long route's intermediate. $40$ is $5 \\times 2^{3}$, which uses the $3$ halvings that fit in the first $18$ days instead of the gap between the two days.

### Counting Example 3: A Fraction of the Final Amount

**A petition has $5$ signatures, and the count doubles every $3$ days. On a certain day it reaches its goal of $2{,}560$. On what day did it have one-eighth of the goal?**

$2{,}560 \\div 5 = 512 = 2^{9}$, so the goal takes $9$ doublings, or $27$ days. One-eighth is $2^{3}$ smaller: $3$ doublings earlier, on day $27 - 9 = 18$.

**Planted choices:** $27$ is the day of the goal. $9$ is the number of doublings, not a number of days. $3.375$ is $27 \\div 8$: an eighth of the time is not an eighth of the amount.

### Counting Example 4: Between Whole Periods

**A count of $600$ triples every $4$ years. To the nearest hundred, what is it after $6$ years?**

$6$ years is $1.5$ periods: $600 \\cdot 3^{1.5} = 600 \\cdot 3\\sqrt{3} \\approx 3{,}118$, about $3{,}100$.

**Planted choices:** $1{,}800$ stops at one tripling. $5{,}400$ rounds up to two. $3{,}600$ is halfway between them, but the amount is not halfway there at the halfway time.`
    },
    {
      id: 'ea1-q3',
      type: 'quiz' as const,
      question: 'A quantity decays exponentially and is $\\frac{1}{9}$ of its initial value after $10$ hours. According to the same model, how many hours after the start is the quantity $\\frac{1}{243}$ of its initial value?',
      options: [
        '$5$',
        '$15$',
        '$270$',
        '$25$'
      ],
      correctAnswer: 3,
      explanation: 'Since $9 = 3^{2}$, the quantity has been cut to a third twice in $10$ hours, so each cut takes $5$ hours. Because $243 = 3^{5}$, reaching $\\frac{1}{243}$ takes $5$ cuts, or $25$ hours. $5$ is the length of one period, a step on the way, and $15$ counts only the $3$ cuts from $\\frac{1}{9}$ to $\\frac{1}{243}$ instead of counting from the start. $270$ is $10 \\times \\frac{243}{9}$, which treats time as proportional to the ratio.'
    },
    {
      id: 'ea1-q3b',
      type: 'quiz' as const,
      question: 'The mass of a decaying sample halves every $14$ days. The sample has a mass of $12$ grams on day $70$ of an experiment. On which day of the experiment did the sample have a mass of $96$ grams?',
      options: [
        '$3$',
        '$28$',
        '$42$',
        '$112$'
      ],
      correctAnswer: 1,
      explanation: 'Because $96 \\div 12 = 8 = 2^{3}$, the $96$-gram reading came $3$ halvings before day $70$, which is $3 \\times 14 = 42$ days earlier: day $70 - 42 = 28$. $42$ is the number of days between the two readings, not the day itself, and $3$ is the number of halvings. $112$ steps $42$ days forward from day $70$, but the mass is smaller, not larger, on later days.'
    },
    {
      id: 'ea1-thresholds',
      type: 'text' as const,
      content: `### Archetype 4: "First Exceeds" and "First Drops Below"

The question asks WHEN a model crosses a threshold. Two routes:

- **Step it.** When the factor is simple, list the amount period by period until it crosses.
- **Bracket it.** Otherwise write the inequality, find where the graph crosses in the calculator, and test the whole number of periods on each side.

Then check two things. Is the answer wanted in periods or in time units? Is the crossing value really past the threshold?

### Threshold Example 1: Step It, Then Convert

**A disinfectant's concentration is $800$ ppm and falls $30\\%$ every $4$ hours. After how many hours is it first below $200$ ppm?**

Multiply by $0.7$, not $0.3$: $800 \\to 560 \\to 392 \\to 274.4 \\to 192.08$. That is $4$ periods, so $4 \\times 4 = 16$ hours.

**Planted choices:** $12$ is the last check still above $200$. $4$ is the number of periods. $20$ is one period too many. $8$ comes from multiplying by $0.3$, the share removed.

### Threshold Example 2: Bracket It

**A club has $320$ members and grows $3\\%$ a year. After how many years does it first exceed $480$ members?**

Need $(1.03)^{n} > \\frac{480}{320} = 1.5$. The graphs of $y = 1.03^{x}$ and $y = 1.5$ cross near $x = 13.7$, so test both neighbors: $(1.03)^{13} \\approx 1.469$, not yet, and $(1.03)^{14} \\approx 1.513$. The answer is $14$.

**Planted choices:** $13$ is the last year below. $17$ is the linear estimate, $0.5 \\div 0.03$ rounded up. Always round the crossing UP to the next whole period, for growth and for decay.

### Threshold Example 3: The Gap Is What Decays

**A phone is at $40\\%$ charge. The gap between its charge and $100\\%$ shrinks by $20\\%$ every $10$ minutes. After how many minutes is the charge first above $70\\%$?**

The exponential quantity is the GAP, not the charge. It starts at $60$ points and must fall below $30$:

| Minutes | $0$ | $10$ | $20$ | $30$ | $40$ |
|---------|-----|------|------|------|------|
| Gap | $60$ | $48$ | $38.4$ | $30.72$ | $24.58$ |

At $30$ minutes the charge is $69.28\\%$, just short. The answer is $40$ minutes.

**Planted choices:** $30$ is the near miss. $4$ is the number of periods. Applying the percent to the charge itself, or to the threshold, gives a model the problem never described.`
    },
    {
      id: 'ea1-q4',
      type: 'quiz' as const,
      question: 'A video has $40$ views, and its view count is multiplied by $5$ every $2$ days. After how many days does the view count first exceed $20{,}000$?',
      options: [
        '$4$',
        '$6$',
        '$10$',
        '$8$'
      ],
      correctAnswer: 3,
      explanation: 'Step from $40$: day $2$ gives $200$, day $4$ gives $1{,}000$, day $6$ gives $5{,}000$, and day $8$ gives $25{,}000$, the first count above $20{,}000$. $6$ is the last check still below the threshold, one period short. $4$ is the number of periods, not yet multiplied by the $2$-day period, and $10$ is one period past the first crossing.'
    },
    {
      id: 'ea1-q4b',
      type: 'quiz' as const,
      question: 'A drink at $4$ degrees Celsius is set down in a room kept at $24$ degrees Celsius. The difference between the room\'s temperature and the drink\'s temperature decreases by $10$ percent every $3$ minutes. After how many minutes is the drink\'s temperature first above $12$ degrees Celsius?',
      options: [
        '$5$',
        '$12$',
        '$15$',
        '$36$'
      ],
      correctAnswer: 2,
      explanation: 'The difference starts at $20$ degrees and must fall below $24 - 12 = 12$ degrees. Multiplying by $0.9$ each period gives $18$, $16.2$, $14.58$, $13.12$ and then $11.81$ after $5$ periods, which is $15$ minutes. $12$ minutes is the last check where the drink is still too cold (about $10.9$ degrees), and $5$ is the number of periods. $36$ comes from raising the drink\'s own temperature by $10$ percent each period, a model the problem does not describe.'
    }
  ]
};
