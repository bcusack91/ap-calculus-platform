export const lessonData = {
  topicSlug: 'sat-nonlinear-equations-functions-advanced',
  sections: [
    {
      id: 'na2-traps',
      type: 'text' as const,
      content: `# Nonlinear Equations & Functions: Traps & Speed

**Part 2 of 3 — Distractor Autopsy and Faster Routes**

Two families remain: absolute-value models, and rates that change in steps. Both use easy algebra and put the trap in the last line.

### Archetype 5: Absolute-Value Models

$y = 150 - 12|x - 9|$ is a peak: the greatest value is $150$ at $x = 9$, and the value falls $12$ for each unit away on either side. "At least" some output means an interval centered on the peak.

### Model Example 1: Length of the Interval

**A speaker's clarity rating is $C = 180 - 20|v - 14|$, where $v$ is the volume setting. Speech is clear when $C \\ge 120$. What is the length of the interval of clear settings?**

1. $180 - 20|v - 14| \\ge 120$, so $-20|v - 14| \\ge -60$.
2. Divide by $-20$ and FLIP: $|v - 14| \\le 3$.
3. $11 \\le v \\le 17$, so the length is $6$.

**Planted choices:** $3$ (the half-width, where the algebra stops) and $17$ (an endpoint). Without the flip you get the outside of the interval.

### Model Example 2: Counting Integers

**A lamp's yield score is $Y = 150 - 12|h - 9|$, where $h$ is the hours of light per day. For how many integer values of $h$ is the score at least $78$?**

1. $-12|h - 9| \\ge -72$, so $|h - 9| \\le 6$.
2. $3 \\le h \\le 15$.
3. Integers: $15 - 3 + 1 = 13$.

### Four Numbers From One Inequality

| From Example 2 | Value |
|------|------|
| Half-width | $6$ |
| Endpoints | $3$ and $15$ |
| Length | $12$ |
| Integer count | $13$ |

All four are usually choices, so reread the last sentence. With "greater than $78$" the endpoints drop out and the count is $11$.

### Model Example 3: Counting Rejects in a Sequence

**The $n$th candle poured from a cooling tank weighs $w = 201.5 - 0.05n$ grams. A candle cannot be sold if $|w - 200| > 1.2$. Of the first $60$ candles, how many cannot be sold?**

1. Sellable: $198.8 \\le w \\le 201.2$.
2. $201.5 - 0.05n \\le 201.2$ gives $n \\ge 6$, and $201.5 - 0.05n \\ge 198.8$ gives $n \\le 54$.
3. Sellable: $54 - 6 + 1 = 49$ candles, so $60 - 49 = 11$ are not.

**Planted choices:** $49$ (the sellable count), $6$ (only the candles past the lower bound) and $12$ (forgetting the $+1$). Test both bounds.`
    },
    {
      id: 'na2-q1',
      type: 'quiz' as const,
      question: 'A trail camera gives each photo a sharpness score of $S = 90 - 6|d - 8|$, where $d$ is the distance to the subject, in meters. A photo is usable when $S \\ge 60$. What is the length, in meters, of the interval of distances that give usable photos?',
      options: [
        '$3$',
        '$5$',
        '$10$',
        '$11$'
      ],
      correctAnswer: 2,
      explanation: 'Require $90 - 6|d - 8| \\ge 60$, so $-6|d - 8| \\ge -30$, and dividing by $-6$ flips it: $|d - 8| \\le 5$, which is $3 \\le d \\le 13$. The length is $13 - 3 = 10$. $5$ is the half-width, where the algebra naturally stops. $3$ is the left endpoint, and $11$ is the number of integers in the interval, not its length.'
    },
    {
      id: 'na2-q2',
      type: 'quiz' as const,
      question: 'A dispenser that is drifting out of adjustment puts $v = 236 + 0.5n$ milliliters into the $n$th cup it fills. A cup is discarded if $|v - 250| > 6$. Of the first $60$ cups filled, how many are discarded?',
      options: [
        '$20$',
        '$25$',
        '$35$',
        '$36$'
      ],
      correctAnswer: 2,
      explanation: 'A cup is kept when $244 \\le v \\le 256$. The lower bound gives $0.5n \\ge 8$, so $n \\ge 16$, and the upper bound gives $0.5n \\le 20$, so $n \\le 40$: cups $16$ through $40$ are kept, which is $25$ cups, and $60 - 25 = 35$ are discarded. $25$ is the number kept, the complement of what was asked. $20$ counts only the overfilled cups $41$ through $60$ and misses the first $15$, and $36$ counts the kept cups as $40 - 16 = 24$.'
    },
    {
      id: 'na2-rates',
      type: 'text' as const,
      content: `### Archetype 6: Step and Tiered Rates

Three wordings decide everything. "Each hour **or part of** an hour" rounds UP. "Each **full** hour" rounds DOWN. "For the first $N$, and beyond $N$" means two rates, and only the amount past $N$ gets the second one. Apply any maximum or minimum last.

### Rate Example 1: Round Up, Then Cap

**A bike rental costs $\\$6.00$ for the first hour or part of an hour and $\\$3.50$ for each additional hour or part of an hour, with a maximum charge of $\\$30.00$ per day. One rider keeps a bike $4.2$ hours and another keeps one $9.5$ hours. What is the total charge?**

- $4.2$ hours: the $3.2$ additional hours count as $4$, so $6 + 4(3.50) = 20$.
- $9.5$ hours: the $8.5$ additional hours count as $9$, so $6 + 31.50 = 37.50$, capped at $30$.
- Total: $50$ dollars.

**Planted choices:** $57.50$ (cap ignored) and $46.50$ (the $3.2$ rounded down).

### Rate Example 2: Work Backward From the Bill

**A print shop charges a $\\$20$ setup fee plus $\\$0.30$ per copy for the first $200$ copies and $\\$0.18$ per copy beyond $200$. An order cost $\\$125$. How many copies were made?**

- At exactly $200$ copies the cost is $20 + 60 = 80$. The bill is higher, so the order passed $200$.
- Remainder: $125 - 80 = 45$, and $45 \\div 0.18 = 250$ copies beyond.
- Total: $450$ copies.

**Planted choices:** $250$ (the first $200$ not added back) and $350$ (all $105$ dollars at $0.30$). A follow-up may ask what one flat rate would cost: $20 + 450(0.30) = 155$, which is $30$ more.

### Rate Example 3: Full Units, Either Direction, Never Below Zero

**A contractor's bonus is $\\$200$ reduced by $\\$30$ for each FULL day by which the finish differs from the deadline, early or late, and it is never less than $\\$0$. One job finishes $2.6$ days early and another $7.5$ days late. What is the total bonus?**

- $2.6$ days: $2$ full days, so $200 - 60 = 140$.
- $7.5$ days: $7$ full days, and $200 - 210$ is negative, so $0$.
- Total: $140$ dollars.

**Planted choices:** $130$ (keeping the $-10$) and $110$ (the $2.6$ rounded up).`
    },
    {
      id: 'na2-q3',
      type: 'quiz' as const,
      question: 'A locker rental costs $\\$5.00$ for any stay up to and including $2$ hours, plus $\\$1.50$ for each additional half hour or part of a half hour beyond $2$ hours. One visitor uses a locker for $1.5$ hours and another uses one for $4.6$ hours. What is the total charge, in dollars, for the two visitors?',
      options: [
        '$14.00$',
        '$17.50$',
        '$17.80$',
        '$19.00$'
      ],
      correctAnswer: 3,
      explanation: 'The $1.5$-hour stay costs $5.00$. The $4.6$-hour stay runs $2.6$ hours over, which is $5.2$ half hours and is charged as $6$: $5 + 6(1.50) = 14.00$, so the total is $19.00$. $14.00$ is the longer stay alone. $17.50$ rounds $5.2$ down to $5$ half hours, and $17.80$ charges for exactly $5.2$ half hours with no rounding.'
    },
    {
      id: 'na2-q4',
      type: 'quiz' as const,
      question: 'A gym bills each member a $\\$30$ monthly fee plus $\\$4.00$ per class for the first $10$ classes taken in the month and $\\$2.50$ per class for each class beyond $10$. One month, Member A took exactly $6$ classes, and Member B\'s bill was $\\$36$ higher than Member A\'s. How many classes did Member B take?',
      options: [
        '$8$',
        '$15$',
        '$18$',
        '$24$'
      ],
      correctAnswer: 2,
      explanation: 'Member A paid $30 + 6(4) = 54$, so Member B paid $90$. At exactly $10$ classes the bill is $30 + 40 = 70$, so the other $20$ dollars were billed at $2.50$: $8$ classes beyond $10$, for $18$ in all. $8$ leaves out the first $10$ classes. $15$ bills all $60$ dollars above the fee at $4.00$, and $24$ bills all of it at $2.50$.'
    }
  ]
};
