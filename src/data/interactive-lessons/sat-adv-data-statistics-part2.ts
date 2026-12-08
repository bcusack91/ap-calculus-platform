export const lessonData = {
  topicSlug: 'sat-data-statistics-advanced',
  sections: [
    {
      id: 'ds-adv-p2-traps',
      type: 'text' as const,
      content: `# Data & Statistics: Traps & Speed

**Part 2 of 3 — Ratios, Built Denominators and New Populations**

In Part 1 the wording handed you the denominator. Here you have to build it, or carry a rate to a group that is not in the table.

### Archetype 5: "How Many Times" Is a Ratio of Rates

A city reviewed 1,120 building-permit applications.

| | Approved | With changes | Denied | Total |
|---|---|---|---|---|
| Harbor | 150 | 90 | 60 | 300 |
| Midtown | 168 | 120 | 192 | 480 |
| Hillside | 136 | 102 | 102 | 340 |
| Total | 454 | 312 | 354 | 1,120 |

**The denial rate for a district is its denied applications divided by its applications. Midtown's denial rate is how many times Harbor's?**

Midtown: $192/480 = 0.40$. Harbor: $60/300 = 0.20$. The ratio is $0.40/0.20 = 2.0$.

**Planted choices:** $3.2$ divides the raw counts, $192/60$, ignoring that Midtown had 180 more applications. $0.5$ flips the comparison. $1.6$ is the ratio of the district sizes. Percentage points subtract and "how many times" divides; both results are usually offered.

### Worked Example: Build the Numerator

**The approval rate for a district counts both "Approved" and "With changes." Harbor's approval rate is how many times Midtown's, to the nearest hundredth?**

| District | Combined count | Rate |
|---|---|---|
| Harbor | $150 + 90 = 240$ | $240/300 = 0.80$ |
| Midtown | $168 + 120 = 288$ | $288/480 = 0.60$ |

The ratio is $0.80/0.60 = 1.33$. **Planted choices:** $0.83$ divides the combined counts, $240/288$, and so gets the direction wrong. $1.43$ uses the Approved column alone, $0.50/0.35$.

### Worked Example: Build the Denominator

**Among applications approved in either form, which district had the greatest percent that needed changes?**

The restricted group is the approvals, so build that total first and keep the numerator inside it.

| District | Work |
|---|---|
| Harbor | $90/240 = 37.5$ percent |
| Midtown | $120/288 = 41.7$ percent |
| Hillside | $102/238 = 42.9$ percent |

Hillside, 42.9 percent. **The trap:** the full row totals give 30.0, 25.0 and 30.0 percent, a different ranking, and "Hillside, 30.0 percent" is on the list. The same move handles an excluded category ("among those who took the test"): subtract the excluded column from each row total before dividing.

### Worked Example: A Ratio Inside One Row

**For each district, the ratio of Approved to Denied is computed. Which district has the greatest ratio, and what is it?**

Harbor: $150/60 = 2.50$. Midtown: $168/192 = 0.88$. Hillside: $136/102 = 1.33$. Harbor, 2.50. No total is involved: this is part to part.

**Planted choices:** "Midtown, 1.14" is the reciprocal, $192/168$, which makes the weakest district look strongest. "Harbor, 0.50" divides by the row total, a proportion and not the ratio asked for.`
    },
    {
      id: 'ds-adv-p2-r1',
      type: 'quiz' as const,
      question: 'A library system recorded how 1,150 loans were returned.\n\n| | On time | Late | Lost | Total |\n|---|---|---|---|---|\n| Eastside | 261 | 36 | 3 | 300 |\n| Central | 360 | 81 | 9 | 450 |\n| Northgate | 300 | 96 | 4 | 400 |\n| Total | 921 | 213 | 16 | 1150 |\n\nThe late rate for a branch is the number of late loans from that branch divided by the number of loans from that branch. The late rate for Northgate is how many times the late rate for Central, to the nearest hundredth?',
      options: [
        '$0.75$',
        '$1.19$',
        '$1.33$',
        '$0.84$'
      ],
      correctAnswer: 2,
      explanation: 'Northgate: $96/400 = 0.24$. Central: $81/450 = 0.18$. The ratio is $0.24/0.18 = 1.33$. The $1.19$ choice divides the raw counts, $96/81$, ignoring that Central handled 50 more loans; the size difference is why the ratio of rates is larger than the ratio of counts. The $0.75$ choice flips the comparison, $0.18/0.24$, and $0.84$ flips the count ratio, $81/96$.'
    },
    {
      id: 'ds-adv-p2-r2',
      type: 'quiz' as const,
      question: 'A running club recorded the marathon results of its 560 members, by training group.\n\n| | Under goal time | Over goal time | Did not finish | Total |\n|---|---|---|---|---|\n| Group A | 96 | 54 | 50 | 200 |\n| Group B | 117 | 63 | 20 | 200 |\n| Group C | 84 | 36 | 40 | 160 |\n| Total | 297 | 153 | 110 | 560 |\n\nFor each group, the goal rate among finishers is the number who finished under their goal time divided by the number in that group who finished. Which group had the highest such rate, and what was that rate to the nearest tenth of a percent?',
      options: [
        'Group B, 58.5 percent',
        'Group C, 70.0 percent',
        'Group B, 65.0 percent',
        'Group C, 52.5 percent'
      ],
      correctAnswer: 1,
      explanation: 'Remove the members who did not finish from each row total first. Group A: $96/150 = 64.0$ percent. Group B: $117/180 = 65.0$ percent. Group C: $84/120 = 70.0$ percent, the highest. The option naming Group B at 58.5 percent divides by the full row total 200, which keeps in the members the question excluded and changes the ranking. The option naming Group B at 65.0 percent adjusts correctly but stops at the group with the largest count, and the option naming Group C at 52.5 percent has the right group with the unadjusted total 160.'
    },
    {
      id: 'ds-adv-p2-speed',
      type: 'text' as const,
      content: `### Archetype 6: Carrying a Rate to a New Group

A blood drive tracked 580 appointments at three sites.

| | Donated | Deferred | No-show | Total |
|---|---|---|---|---|
| Campus | 144 | 36 | 60 | 240 |
| Mall | 135 | 15 | 30 | 180 |
| Clinic | 112 | 28 | 20 | 160 |
| Total | 391 | 79 | 110 | 580 |

### Worked Example: Use the Rate the Question Names

**The Clinic site will close, and its 160 appointments will move to the Mall site. If the resulting 340 Mall appointments end in a donation at the same rate as the current Mall appointments, how many donations are expected?**

| Step | Work |
|---|---|
| Current Mall rate | $135/180 = 0.75$ |
| Apply to the new total | $0.75 \\times 340 = 255$ |

**Planted choices:** 247 adds the two current counts, $135 + 112$, which lets the Clinic appointments keep their own rate. 238 uses the Clinic rate, $0.70$, the group being moved and not the group it joins. 229 uses the overall rate $391/580$.

### Worked Example: Same Rates, New Size

**Next month the Campus site expects 400 appointments, with the same rates as in the table. About how many are expected to be deferred?**

Deferred appointments are $36/240 = 0.15$ of all Campus appointments, so expect $0.15 \\times 400 = 60$.

**The trap:** 80 uses $36/180 = 0.20$, the deferral rate among people who showed up, on all 400 appointments. A rate among people who showed up may multiply only the number who show up: $0.75 \\times 400 = 300$, and $0.20 \\times 300 = 60$. Either route works if the rate and the group match.

### Worked Example: Growth Between Two Years

**In a representative sample of 450 households, 54 fall in one cell of a table: renters who own a car. The city has 30,000 households this year and expects 32,500 next year, with the percentage in each cell unchanged. How many more renting, car-owning households are expected next year than this year?**

The cell rate is $54/450 = 0.12$. This year: $0.12 \\times 30000 = 3600$. Next year: $0.12 \\times 32500 = 3900$. The increase is 300. **Faster:** $0.12 \\times 2500 = 300$.

**Planted choices:** 3,600 and 3,900, the two intermediate counts, and 2,500, the growth in all households.`
    },
    {
      id: 'ds-adv-p2-n1',
      type: 'quiz' as const,
      question: 'A company recorded how 980 support tickets were handled, by the channel they arrived through.\n\n| | Solved at first contact | Solved later | Unsolved | Total |\n|---|---|---|---|---|\n| Chat | 234 | 90 | 36 | 360 |\n| Email | 108 | 96 | 36 | 240 |\n| Phone | 228 | 114 | 38 | 380 |\n| Total | 570 | 300 | 110 | 980 |\n\nThe company will route all 240 email tickets to chat. If the resulting 600 chat tickets are solved at first contact at the same rate as the current chat tickets, how many of the 600 would be expected to be solved at first contact?',
      options: [
        '270',
        '342',
        '349',
        '390'
      ],
      correctAnswer: 3,
      explanation: 'The question names the current chat rate, computed inside the Chat row: $234/360 = 0.65$, and $0.65 \\times 600 = 390$. The 342 choice adds the two current counts, $234 + 108$, which lets the former email tickets keep their own weaker rate. The 270 choice applies the email rate $108/240 = 0.45$ to all 600, and 349 applies the overall rate $570/980$.'
    },
    {
      id: 'ds-adv-p2-n2',
      type: 'quiz' as const,
      question: 'A national park surveyed 400 visitors about their main activity and the size of their party.\n\n| | Solo | Pair | Group | Total |\n|---|---|---|---|---|\n| Hiking | 52 | 88 | 40 | 180 |\n| Camping | 14 | 50 | 56 | 120 |\n| Boating | 10 | 42 | 48 | 100 |\n| Total | 76 | 180 | 144 | 400 |\n\nThe 400 visitors surveyed are representative of the park’s 65,000 visitors this year. Next year the park expects 71,500 visitors, with the percentage in each cell of the table unchanged. Based on this, how many more visitors are expected to camp in a group next year than this year?',
      options: [
        '910',
        '3,033',
        '9,100',
        '10,010'
      ],
      correctAnswer: 0,
      explanation: 'The cell rate is $56/400 = 0.14$ of all visitors. This year that is $0.14 \\times 65000 = 9100$ and next year it is $0.14 \\times 71500 = 10010$, an increase of 910, which is also $0.14 \\times 6500$. The 9,100 and 10,010 choices are the two yearly counts, both intermediate values. The 3,033 choice multiplies the growth of 6,500 by the row rate $56/120$, which describes campers only and not all visitors.'
    }
  ]
};
