export const lessonData = {
  topicSlug: 'sat-data-statistics-advanced',
  sections: [
    {
      id: 'ds-adv-p1-intro',
      type: 'text' as const,
      content: `# Data & Statistics: The 700-800 Patterns

**Part 1 of 3 — The Archetypes Hard-Tier Items Are Built From**

Every hard item in this topic is a two-way table. The arithmetic is division. The difficulty is choosing the denominator, and the wrong denominators are always among the choices.

### Archetype 1: One Cell, Three Percentages

A hiking club surveyed 640 members about the trail length they prefer.

| | Short | Medium | Long | Total |
|---|---|---|---|---|
| Under 30 | 48 | 96 | 56 | 200 |
| 30 to 49 | 60 | 84 | 96 | 240 |
| 50 and over | 92 | 76 | 32 | 200 |
| Total | 200 | 256 | 184 | 640 |

The cell 96 in the middle row (ages 30 to 49, long trails) supports three different percentages:

| Phrasing | Denominator | Value |
|---|---|---|
| "of **all** members" | grand total 640 | 15.0% |
| "of members **ages 30 to 49**" | row total 240 | 40.0% |
| "of members **who prefer long trails**" | column total 184 | 52.2% |

**The rule:** the group named right after "of" is the group you are restricted to, and its total is the denominator. Name it before you divide.

### Worked Example: Which Statement Is Supported?

**Which statement about the hiking table is supported?** The four choices attach the same three numbers to different wording.

- "About 40 percent of all members are ages 30 to 49 and prefer long trails." All members means 640, which gives 15 percent. Not supported.
- "About 15 percent of members ages 30 to 49 prefer long trails." The row total is 240, which gives 40 percent. Not supported.
- "About 40 percent of members who prefer long trails are ages 30 to 49." The column total is 184, which gives 52 percent. Not supported.
- "About 52 percent of members who prefer long trails are ages 30 to 49, and about 40 percent of members ages 30 to 49 prefer long trails." Both halves check. Supported.

**The trap:** every wrong choice contains a number you really did compute. Test the wording, not the number.

### Worked Example: Two Conditionals in One Question

**What is the positive difference between the percent of members under 30 who prefer medium trails and the percent of members preferring medium trails who are under 30?**

| Quantity | Restricted to | Work |
|---|---|---|
| Under 30 who prefer medium | row, 200 | $96/200 = 48.0$ percent |
| Medium fans who are under 30 | column, 256 | $96/256 = 37.5$ percent |
| Difference | | $48.0 - 37.5 = 10.5$ points |

**Planted choices:** $33.0$ swaps the grand-total share, $96/640 = 15.0$ percent, in for the second quantity, and $48.0$ is the first rate alone. When an item asks for the pair instead ("X percent and Y percent"), the same two values appear in both orders.`
    },
    {
      id: 'ds-adv-p1-q1',
      type: 'quiz' as const,
      question: 'The table shows the preferred viewing format of 900 moviegoers, by age group.\n\n| | Standard | 3D | IMAX | Total |\n|---|---|---|---|---|\n| Under 18 | 96 | 84 | 60 | 240 |\n| 18 to 39 | 150 | 96 | 114 | 360 |\n| 40 and over | 174 | 60 | 66 | 300 |\n| Total | 420 | 240 | 240 | 900 |\n\nOf the moviegoers who prefer IMAX, what percent are ages 18 to 39, to the nearest tenth of a percent?',
      options: [
        '$12.7$',
        '$31.7$',
        '$47.5$',
        '$52.5$'
      ],
      correctAnswer: 2,
      explanation: 'The phrase "of the moviegoers who prefer IMAX" restricts the group to the IMAX column, whose total is 240. Of those, 114 are ages 18 to 39, so the answer is $114/240 = 47.5$ percent. The $31.7$ choice uses the row total 360, which answers the reversed conditional: what percent of 18-to-39-year-olds prefer IMAX. The $12.7$ choice uses the grand total 900, and $52.5$ is the complement, $126/240$, the percent of IMAX viewers outside that age group.'
    },
    {
      id: 'ds-adv-p1-q1b',
      type: 'quiz' as const,
      question: 'A magazine surveyed 720 readers about how they read it and how long they have subscribed.\n\n| | Print | Tablet | Phone | Total |\n|---|---|---|---|---|\n| Under 1 year | 36 | 72 | 132 | 240 |\n| 1 to 5 years | 81 | 90 | 99 | 270 |\n| Over 5 years | 126 | 54 | 30 | 210 |\n| Total | 243 | 216 | 261 | 720 |\n\nWhich of the following statements is supported by the table?',
      options: [
        'About 60 percent of print readers have subscribed for over 5 years, and about 52 percent of readers who have subscribed for over 5 years read in print.',
        'About 52 percent of print readers have subscribed for over 5 years, and about 60 percent of readers who have subscribed for over 5 years read in print.',
        'About 18 percent of print readers have subscribed for over 5 years, and about 60 percent of readers who have subscribed for over 5 years read in print.',
        'About 52 percent of print readers have subscribed for over 5 years, and about 18 percent of readers who have subscribed for over 5 years read in print.'
      ],
      correctAnswer: 1,
      explanation: 'The cell is 126. Restricted to print readers, the denominator is the Print column total: $126/243 = 51.9$ percent. Restricted to readers subscribed for over 5 years, it is the row total: $126/210 = 60.0$ percent. The statement that gives 60 percent first and 52 percent second attaches each value to the other group. The two statements containing 18 percent use $126/720 = 17.5$ percent, the share of all 720 readers, where a restricted group was named.'
    },
    {
      id: 'ds-adv-p1-rates',
      type: 'text' as const,
      content: `### Archetype 2: Comparing Rates Across Rows

A call center logged the outcome of 1,060 calls.

| | Resolved | Escalated | Dropped | Total |
|---|---|---|---|---|
| Day | 304 | 72 | 24 | 400 |
| Evening | 270 | 63 | 27 | 360 |
| Night | 216 | 66 | 18 | 300 |
| Total | 790 | 201 | 69 | 1,060 |

Each group's rate uses **its own row total**. A shared denominator turns a comparison of rates back into a comparison of counts.

### Worked Example: A Difference in Percentage Points

**The resolution rate for a shift is the number of its calls that were resolved divided by the number of its calls. By how many percentage points does the day rate exceed the night rate?**

Day: $304/400 = 76.0$ percent. Night: $216/300 = 72.0$ percent. The difference is $4.0$ percentage points.

**Planted choices:** $8.3$ divides both counts by the grand total 1,060 (28.7 percent and 20.4 percent). $11.1$ divides both by the Resolved column total 790. $76.0$ is the day rate alone, the intermediate value.

### Percentage Points Are Not Percent

The gap between 72.0 percent and 76.0 percent is 4.0 percentage points: subtract the two rates. Asked "by what percent is the day rate greater than the night rate," you would divide the gap by the night rate, $4.0/72.0 = 5.6$ percent. Asked "how many times," you would divide the rates. Three operations on the same two numbers, so check which one the stem names.

### Worked Example: Check a Claim, in Percentage Points

**A supervisor claims that a day call was more likely to be escalated than a night call. Is the claim correct, and by how many percentage points do the two escalation rates differ?**

| Step | Work |
|---|---|
| Day rate | $72/400 = 18.0$ percent |
| Night rate | $66/300 = 22.0$ percent |
| Verdict | Night is higher: the claim is incorrect, by $4.0$ points |

**The trap:** 72 is more than 66, so the counts say "correct." Dividing both counts by 1,060 keeps that wrong verdict and gives a gap of $0.6$. Dividing both by the Escalated total 201 keeps it too and gives $3.0$.

### Worked Example: Which Group Has the Highest Rate?

**Which shift had the greatest percent of its calls resolved, and what was that percent?**

| Shift | Rate |
|---|---|
| Day | $304/400 = 76.0$ percent |
| Evening | $270/360 = 75.0$ percent |
| Night | $216/300 = 72.0$ percent |

Day, 76.0 percent. The three rates sit within four points of one another, so the counts alone decide nothing: compute all three.

**Planted choices:** "Day, 38.5 percent" names the right shift but divides by the Resolved column total 790. "Evening, 75.0 percent" is the runner-up, for the student who computes two rates and stops.

### Statement Items That Mix Claim Types

When the four statements make four different kinds of claim, look for the fastest disqualifier in each.

- "The day shift escalated the most calls, so it had the highest escalation rate." A count read as a rate. Day is 18.0 percent, night is 22.0. False.
- "More than half of the dropped calls came on the evening shift." A column question: $27/69 = 39.1$ percent. False.
- "The night escalation rate exceeds the evening rate by more than 4 percentage points." Two row rates: $22.0 - 17.5 = 4.5$. True.

A numeric comparison is often true of the counts and false of the rates. That is why it is there.`
    },
    {
      id: 'ds-adv-p1-q2',
      type: 'quiz' as const,
      question: 'The table shows training status for 1,000 employees at a company.\n\n| | Completed | In progress | Not started | Total |\n|---|---|---|---|---|\n| Sales | 168 | 72 | 60 | 300 |\n| Support | 154 | 126 | 70 | 350 |\n| Engineering | 189 | 105 | 56 | 350 |\n| Total | 511 | 303 | 186 | 1000 |\n\nFor each department, the completion rate is the number of employees in that department who completed the training divided by the number of employees in that department. By how many percentage points does the Sales completion rate exceed the Support completion rate?',
      options: [
        '$1.4$',
        '$2.7$',
        '$56.0$',
        '$12.0$'
      ],
      correctAnswer: 3,
      explanation: 'Each rate uses its own row total. Sales: $168/300 = 56.0$ percent. Support: $154/350 = 44.0$ percent. The difference is $56.0 - 44.0 = 12.0$ percentage points. The $1.4$ choice divides both counts by the grand total 1,000, giving 16.8 percent and 15.4 percent, which compares counts and not rates. The $2.7$ choice divides both by the Completed column total 511, and $56.0$ is the Sales rate alone, the intermediate value.'
    },
    {
      id: 'ds-adv-p1-q2b',
      type: 'quiz' as const,
      question: 'An orchard graded 1,370 apples from three blocks of trees.\n\n| | Grade A | Grade B | Rejected | Total |\n|---|---|---|---|---|\n| Block 1 | 420 | 132 | 48 | 600 |\n| Block 2 | 259 | 84 | 27 | 370 |\n| Block 3 | 268 | 90 | 42 | 400 |\n| Total | 947 | 306 | 117 | 1370 |\n\nA grower claims that an apple from Block 1 was more likely to be rejected than an apple from Block 3. Based on the table, is the claim correct, and by how many percentage points do the two rejection rates differ?',
      options: [
        'Incorrect; the rates differ by 2.5 percentage points.',
        'Correct; the rates differ by 0.4 percentage points.',
        'Correct; the rates differ by 5.1 percentage points.',
        'Incorrect; the rates differ by 10.5 percentage points.'
      ],
      correctAnswer: 0,
      explanation: 'Each rejection rate uses its own row total. Block 1: $48/600 = 8.0$ percent. Block 3: $42/400 = 10.5$ percent. Block 3 is higher, so the claim is incorrect, and the gap is $10.5 - 8.0 = 2.5$ percentage points. The 0.4 option divides both counts by the grand total 1,370, and the 5.1 option divides both by the Rejected column total 117; a shared denominator only repeats the fact that 48 is more than 42. The 10.5 option reports the Block 3 rate itself where the difference was asked for.'
    },
    {
      id: 'ds-adv-p1-missing',
      type: 'text' as const,
      content: `### Archetype 3: Missing Cells

A bike shop recorded 520 repairs. Two entries are missing.

| | Tires | Brakes | Gears | Total |
|---|---|---|---|---|
| Road | 64 | ? | 50 | 180 |
| Mountain | 72 | 81 | 47 | 200 |
| Hybrid | 54 | 63 | 23 | ? |
| Total | 190 | 210 | 120 | 520 |

Recover a missing entry from a margin that has only one unknown in it, then check it against the perpendicular margin. A table that does not reconcile means an arithmetic slip, and you want to find it before you compute a percent from it.

### Worked Example: Missing Cell, Then a Conditional

**Of the brake repairs, what percent were on road bikes, to the nearest tenth of a percent?**

| Step | Work |
|---|---|
| Missing cell, from the Road row | $180 - 64 - 50 = 66$ |
| Check against the Brakes column | $66 + 81 + 63 = 210$ |
| Restricted to brake repairs | $66/210 = 31.4$ percent |

**Planted choices:** $36.7$ uses the Road row total 180, the reversed conditional (what percent of road-bike repairs were brakes). $12.7$ uses the grand total 520. $68.6$ is the complement, the percent of brake repairs on the other two kinds of bike.

### Worked Example: A Missing Total

**What percent of the hybrid repairs were gear repairs, to the nearest tenth of a percent?**

The denominator is the Hybrid row total, and it is the blank. Build it: $54 + 63 + 23 = 140$, and check the grand total, $180 + 200 + 140 = 520$. Then $23/140 = 16.4$ percent.

**Planted choices:** $11.5$ divides by 200, the Mountain total printed just above the blank, which is what a student grabs after skipping the recovery. $19.2$ divides by the Gears column total 120, and $4.4$ by the grand total.

### Worked Example: Two Answers From One Recovered Cell

**What percent of all 520 repairs were brake repairs on road bikes, and what percent of road-bike repairs were brake repairs?**

The recovered cell, 66, is the numerator both times. Out of all repairs: $66/520 = 12.7$ percent. Restricted to road bikes: $66/180 = 36.7$ percent.

**Planted choices:** "36.7 percent and 12.7 percent" has the right values in the wrong order. "12.7 percent and 31.4 percent" swaps in the Brakes column, $66/210$, which answers a question about brake repairs and not about road bikes.

### Do You Need the Blank at All?

**Of the mountain-bike repairs, what percent were tire repairs?** Numerator 72 and denominator 200 are both printed: $72/200 = 36.0$ percent. No recovery is needed, and time spent filling in blanks is wasted. Find the numerator and denominator first, then recover only what is missing from them.

### When One Row Has Two Blanks

If a row is missing both a cell and its total, the row cannot give you either one. Go through the column first: the cell is the column total minus the other entries in that column. Then add across for the row total, and check that the row totals sum to the grand total.

When two cells are missing in different rows, you usually need only one of them. Recover the one your question touches and leave the other alone.`
    },
    {
      id: 'ds-adv-p1-q3',
      type: 'quiz' as const,
      question: 'The table shows 740 orders by channel and status. One entry is missing.\n\n| | Shipped | Processing | Cancelled | Total |\n|---|---|---|---|---|\n| Phone | 96 | 45 | ? | 165 |\n| Online | 288 | 110 | 42 | 440 |\n| In store | 84 | 35 | 16 | 135 |\n| Total | 468 | 190 | 82 | 740 |\n\nOf the orders that were cancelled, what percent were placed by phone, to the nearest tenth of a percent?',
      options: [
        '$29.3$',
        '$14.5$',
        '$3.2$',
        '$70.7$'
      ],
      correctAnswer: 0,
      explanation: 'The Phone row has only one unknown, so the missing cell is $165 - 96 - 45 = 24$; it checks against the Cancelled column, $24 + 42 + 16 = 82$. The restriction is to cancelled orders, so the denominator is the column total 82: $24/82 = 29.3$ percent. The $14.5$ choice uses the Phone row total 165, the reversed conditional: what percent of phone orders were cancelled. The $3.2$ choice uses the grand total 740, and $70.7$ is the complement, the percent of cancelled orders placed through other channels.'
    },
    {
      id: 'ds-adv-p1-q3b',
      type: 'quiz' as const,
      question: 'Three campsites recorded their reservations for one season. Two entries are missing.\n\n| | Tent | Cabin | RV | Total |\n|---|---|---|---|---|\n| Lakeside | 92 | 61 | 47 | 200 |\n| Ridge | 78 | ? | 39 | ? |\n| Meadow | 105 | 84 | 36 | 225 |\n| Total | 275 | 248 | 122 | 645 |\n\nAt Ridge, what percent of the reservations were for cabins, to the nearest tenth of a percent?',
      options: [
        '$16.0$',
        '$41.5$',
        '$46.8$',
        '$51.5$'
      ],
      correctAnswer: 2,
      explanation: 'The Ridge row has two blanks, so start with the Cabin column: $248 - 61 - 84 = 103$. Then the Ridge total is $78 + 103 + 39 = 220$, which checks against the grand total, $200 + 220 + 225 = 645$. Restricted to Ridge, the answer is $103/220 = 46.8$ percent. The $41.5$ choice divides by the Cabin column total 248, answering what percent of all cabin reservations were at Ridge. The $51.5$ choice divides by 200, the Lakeside total, and $16.0$ divides by the grand total 645.'
    },
    {
      id: 'ds-adv-p1-scale',
      type: 'text' as const,
      content: `### Archetype 4: Scaling a Sample to a Population

A wildlife agency sampled 480 fishing-licence holders and recorded where each prefers to fish.

| | River | Lake | Coast | Total |
|---|---|---|---|---|
| Resident | 84 | 126 | 30 | 240 |
| Non-resident | 36 | 54 | 60 | 150 |
| Senior | 27 | 45 | 18 | 90 |
| Total | 147 | 225 | 108 | 480 |

One rule decides every item of this kind:

> **The rate's denominator must match the population you multiply by.**

### Worked Example: Scaling to the Whole Population

**The 480 licence holders sampled are representative of the state's 32,000 licence holders. Which is the best estimate of the number of non-resident licence holders in the state who prefer the coast?**

The 32,000 is everyone, so the rate must come from the whole sample.

| Step | Work |
|---|---|
| Whole-sample rate | $60/480 = 0.125$ |
| Scale | $0.125 \\times 32000 = 4000$ |

**Planted choices:** 12,800 uses the row rate $60/150 = 0.40$ on all 32,000 licence holders; that rate may multiply only the number of non-residents. 7,200 scales the Coast column total 108 and so drops the non-resident condition. 10,000 scales the Non-resident row total 150 and drops the coast condition.

### Worked Example: Scaling Inside One Subgroup

**The 90 seniors sampled were selected at random from the state's 5,400 senior licence holders. Which is the best estimate of the number of senior licence holders in the state who prefer lakes?**

Now the population is seniors only, so the rate is computed inside the Senior row.

| Step | Work |
|---|---|
| Rate within the row | $45/90 = 0.50$ |
| Scale | $0.50 \\times 5400 = 2700$ |

**Planted choices:** 506 uses $45/480$, a whole-sample rate applied to one subgroup, which comes out far too small. 2,531 uses the Lake column rate $225/480$, which blends in the other two groups.

**How to tell the two apart:** the sentence that gives the population size also names the sample it matches ("the 480 sampled," "the 90 seniors sampled"). That sample's total is your denominator.`
    },
    {
      id: 'ds-adv-p1-q4',
      type: 'quiz' as const,
      question: 'A university surveyed 600 of its students about where they live.\n\n| | On campus | Off campus | At home | Total |\n|---|---|---|---|---|\n| First-year | 150 | 24 | 36 | 210 |\n| Second-year | 84 | 66 | 30 | 180 |\n| Upper-year | 42 | 132 | 36 | 210 |\n| Total | 276 | 222 | 102 | 600 |\n\nThe 600 students surveyed are representative of the 21,000 students at the university. Based on the survey, which of the following is the best estimate of the number of upper-year students at the university who live off campus?',
      options: [
        '4,620',
        '7,350',
        '7,770',
        '13,200'
      ],
      correctAnswer: 0,
      explanation: 'The population is all 21,000 students, so the rate comes from the whole sample: $132/600 = 0.22$, and $0.22 \\times 21000 = 4620$. The 13,200 choice uses the row rate $132/210$ on all 21,000 students, although that rate describes upper-year students only. The 7,770 choice scales the Off campus column total 222, dropping the upper-year condition, and 7,350 scales the Upper-year row total 210, dropping the off-campus condition.'
    },
    {
      id: 'ds-adv-p1-q4b',
      type: 'quiz' as const,
      question: 'A union surveyed 700 of its members about a proposed contract. One entry is missing.\n\n| | Support | Oppose | Unsure | Total |\n|---|---|---|---|---|\n| Electricians | 96 | 72 | 32 | 200 |\n| Plumbers | ? | 85 | 35 | 250 |\n| Carpenters | 110 | 98 | 42 | 250 |\n| Total | 336 | 255 | 109 | 700 |\n\nThe 250 plumbers surveyed were selected at random from the 4,000 plumbers in the union. Based on the survey, which of the following is the best estimate of the number of plumbers in the union who support the contract?',
      options: [
        '743',
        '1,429',
        '1,920',
        '2,080'
      ],
      correctAnswer: 3,
      explanation: 'The missing cell is $250 - 85 - 35 = 130$, which checks against the Support column, $96 + 130 + 110 = 336$. The population is plumbers only, so the rate is computed inside the Plumbers row: $130/250 = 0.52$, and $0.52 \\times 4000 = 2080$. The 743 choice uses $130/700$, a whole-sample rate applied to one trade. The 1,920 choice uses the overall support rate $336/700 = 0.48$, which blends in the other two trades, and 1,429 scales the plumbers’ share of the sample, $250/700$.'
    }
  ]
};
