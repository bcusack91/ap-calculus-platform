export const lessonData = {
  topicSlug: 'sat-statistics-data-interpretation-advanced',
  sections: [
    {
      id: 'sdi-adv-p1-intro',
      type: 'text' as const,
      content: `# Statistics & Data Interpretation: The 700-800 Patterns

**Part 1 of 3 — The Archetypes Hard-Tier Items Are Built From**

At this level the questions are about center and spread: mean, median, standard deviation. You are rarely asked for a mean outright. You are asked what a mean forces another value to be, or what an edit does to it. Six archetypes cover the hard items: four here, two in Part 2.

### Archetype 1: The Mean Is a Total in Disguise

$$\\text{sum} = n \\times \\text{mean}$$

Every item that states a mean is handing you a total. Convert at once, do the work on the total, and convert back only at the end.

### Worked Example: Missing Value, Then the Median

**A lab timed ten reactions, in seconds. Nine of the times were 14, 17, 19, 22, 23, 26, 28, 31 and 35. The mean of all ten times was 23.5 seconds. What is the median of the ten times?**

| Step | Work |
|---|---|
| Total of ten | $10(23.5) = 235$ |
| Nine known | $215$ |
| Missing time | $235 - 215 = 20$ |
| Order all ten | 14, 17, 19, 20, 22, 23, 26, 28, 31, 35 |
| Median | $(22 + 23)/2 = 22.5$ |

**Planted choices:** $20$ is the missing value, the answer to a question nobody asked. $23.5$ is the mean. $23$ is the median of the nine known times, found without inserting the tenth. With an even count the median is the average of the two middle values, so it need not be in the list.

### Worked Example: A Value Leaves or Joins

**Fifteen parcels have a mean mass of 4.2 kilograms. A 9.8-kilogram parcel is removed. What is the mean mass of the parcels that remain?**

Total: $15(4.2) = 63$. After removal: $63 - 9.8 = 53.2$, shared by **14** parcels, so the mean is $53.2/14 = 3.8$. The planted error divides by 15 again. If the item asks how much the mean changed, $3.8$ is itself a wrong choice: the answer is $0.4$.

Joining works the same way. Eighteen values with mean 35 are joined by 41 and 49: the total becomes $630 + 90 = 720$, the count becomes 20, and the mean is $36$. The trap is $40$, the average of the old mean and the newcomers' mean of 45. Eighteen values outweigh two.

### Worked Example: A Corrected Entry

**Twenty readings have a recorded mean of 63.4. One reading of 39 was entered as 93. What is the correct mean?**

The entry was $93 - 39 = 54$ too high, so the total was 54 too high. Fix the total, $20(63.4) - 54 = 1214$, then divide: $60.7$. Faster: a 54-point error spread over 20 readings moves the mean by $54/20 = 2.7$, and $63.4 - 2.7 = 60.7$.

**Planted choices:** $66.1$ adds the 2.7 (wrong direction: ask whether the typo made the total too big or too small). $9.4$ subtracts all 54 from the mean. A change of $d$ in one value always moves the mean by $d/n$, never by $d$.`
    },
    {
      id: 'sdi-adv-p1-q1',
      type: 'quiz' as const,
      question: 'The 16 members of a rowing club have a mean age of 27.5 years. Two members, aged 41 and 49, leave the club. By how many years does the mean age of the club decrease?',
      options: [
        '$5.625$',
        '$2.5$',
        '$17.5$',
        '$25$'
      ],
      correctAnswer: 1,
      explanation: 'The total age is $16(27.5) = 440$. Removing $41 + 49 = 90$ leaves 350 across 14 members, a mean of 25, so the decrease is $27.5 - 25 = 2.5$. The value $25$ is the new mean, not the change. The value $5.625$ comes from dividing 350 by 16, the old count. The value $17.5$ is the gap between the old mean and the mean age of the two who left.'
    },
    {
      id: 'sdi-adv-p1-q2',
      type: 'quiz' as const,
      question: 'A coach recorded 8 sprint times with a mean of 12.4 seconds, then found that a time of 11.5 seconds had been entered as 13.9 seconds. After the entry was corrected, a ninth time was added, and the mean of the nine times was 12.0 seconds. What was the ninth time, in seconds?',
      options: [
        '$8.8$',
        '$12.1$',
        '$6.4$',
        '$11.2$'
      ],
      correctAnswer: 3,
      explanation: 'The recorded total is $8(12.4) = 99.2$, which is $13.9 - 11.5 = 2.4$ too high, so the true total is 96.8. Nine times with mean 12.0 total 108, and $108 - 96.8 = 11.2$. The value $8.8$ skips the correction ($108 - 99.2$), and $6.4$ applies it in the wrong direction ($108 - 101.6$). The value $12.1$ is the corrected mean of the first eight times.'
    },
    {
      id: 'sdi-adv-p1-effects',
      type: 'text' as const,
      content: `### Archetype 2: How Mean and Median React to an Edit

The stem lists a data set, edits it, and asks which statement "correctly describes the effect on the mean and on the median." The mean feels every value. The median feels only position.

| Edit | Mean | Median |
|---|---|---|
| Add a value equal to the mean | unchanged | can move |
| Change a value that stays on its side of the middle | moves by change$/n$ | unchanged |
| Remove one extreme value | moves a lot | shifts half a position |
| Remove a pair that averages to the mean | unchanged | check it |

Do not answer from the table alone. Compute both statistics before and after: the wrong choices are built from predictions.

### Worked Example: A New Value Equal to the Mean

**The values 22, 27, 29, 34 and 38 are joined by a sixth value, 30. What happens to the mean and the median?**

Before: sum 150, mean 30, median 29. After: sum 180, mean $180/6 = 30$, median $(29 + 30)/2 = 29.5$. The mean is unchanged and the median rises by 0.5. **Trap:** "the median rises by 1" takes the new median to be the new value, 30, forgetting that six values have two middle values to average.

### Worked Example: Removing an Outlier

**The nine values 4, 7, 9, 10, 12, 15, 17, 22 and 66 lose the value 66. What happens?**

Before: sum 162, mean 18, median the fifth value, 12. After: sum 96, mean $96/8 = 12$, median $(10 + 12)/2 = 11$. The mean falls by 6 and the median falls by 1. **Trap:** "the mean falls by 6 and the median is unchanged." The median resists outliers, but deleting any value changes the count, and the middle position slides half a step.

### Refinement: A Replaced Value Can Cross the Middle

In 3, 8, 11, 14, 20 (mean 11.2, median 11), replace 3 by 18. The total rises by 15, so the mean rises by $15/5 = 3$. The new order is 8, 11, 14, 18, 20, so the median rises to 14. A replaced extreme leaves the median alone only if it stays on the same side of the middle. Always re-sort.

### Refinement: A Balanced Pair

Seven values have mean 20. The least, 9, and the greatest, 31, are removed. The pair averages 20, so the mean of the other five is still 20: $(140 - 40)/5 = 20$. One value left from each side of the middle, so the median stays put as well. "Both unchanged" is a legitimate answer.

### Mean Minus Median After an Edit

**The values 2, 4, 5, 7 and 12 are joined by a sixth value, 30. By how much does the mean of the six values exceed their median?**

Update both. Mean: $60/6 = 10$. Median: $(5 + 7)/2 = 6$. The gap is $4$. **Planted choices:** $5$ pairs the new mean with the old median of 5, and $1$ is the gap before the edit (mean 6, median 5).`
    },
    {
      id: 'sdi-adv-p1-q3',
      type: 'quiz' as const,
      question: 'The seven values in a data set are 4, 9, 12, 15, 17, 20, and 21. The value 4 is replaced by 18, and no other value changes. Which of the following correctly describes the effect on the mean and on the median?',
      options: [
        'The mean increases by 2 and the median is unchanged.',
        'The mean increases by 14 and the median increases by 2.',
        'The mean increases by 2 and the median increases by 2.',
        'The mean increases by 2 and the median increases by 3.'
      ],
      correctAnswer: 2,
      explanation: 'The total rises by $18 - 4 = 14$, so the mean rises by $14/7 = 2$ (from 14 to 16). Re-sorted, the list is 9, 12, 15, 17, 18, 20, 21, so the median moves from 15 to 17, also up 2. The unchanged-median statement assumes an edit to the least value cannot reach the middle, but 18 lands above the old median. The 14 is the change in the total, not in the mean, and a 3-point rise treats the new value, 18, as the new median.'
    },
    {
      id: 'sdi-adv-p1-q4',
      type: 'quiz' as const,
      question: 'A clinic recorded the waiting times, in minutes, of 9 patients: 5, 6, 8, 8, 9, 11, 12, 14, and 17. A tenth patient then waited 50 minutes. For the 10 waiting times together, by how many minutes does the mean exceed the median?',
      options: [
        '$4$',
        '$1$',
        '$5$',
        '$14$'
      ],
      correctAnswer: 0,
      explanation: 'The nine times total 90, so all ten total 140 and the mean is 14. The ordered list of ten has 9 and 11 in the fifth and sixth positions, so the median is 10, and $14 - 10 = 4$. The value $1$ is the gap before the tenth patient (mean 10, median 9). The value $5$ pairs the new mean with the old median, and $14$ is the new mean alone.'
    },
    {
      id: 'sdi-adv-p1-weighted',
      type: 'text' as const,
      content: `### Archetype 3: Weighted Means

Two or three groups, each with its own mean, and a question about everyone together. The average of the group means is the combined mean only when the groups are the same size. Go through totals:

$$\\text{combined mean} = \\frac{n_1 m_1 + n_2 m_2}{n_1 + n_2}$$

### Worked Example: Two Groups

**The 32 day-shift workers at a plant assemble a mean of 18 units per hour, and the 8 night-shift workers assemble a mean of 23. What is the mean for all 40 workers?**

Total: $32(18) + 8(23) = 576 + 184 = 760$, and $760/40 = 19$. **Trap:** $20.5$, the midpoint of 18 and 23. The combined mean sits closer to the larger group's mean, here 18.

### Variant: The Size of the Error

**A report on the same plant gives the average of the two shift means. By how much does the reported value exceed the actual mean for all 40 workers?**

Reported: $(18 + 23)/2 = 20.5$. Actual: $19$. The excess is $1.5$. Both $19$ and $20.5$ are among the choices, and so is $2.5$, half the gap between the shift means. Finish the subtraction the question asks for.

### Worked Example: Groups Given as Percents

**At a gym, 35 percent of the 400 members hold a premium pass and visit a mean of 12 times per month. The other members visit a mean of 4 times per month. What is the mean for all members?**

The percents are the weights: $0.35(12) + 0.65(4) = 4.2 + 2.6 = 6.8$. The 400 is not needed. **Planted choices:** $8$ is unweighted. $9.2$ swaps the weights, $0.65(12) + 0.35(4)$. Before computing, note which group is bigger: the answer must lie on that side of the midpoint.

### Worked Example: Three Rows in a Table

| Bus route | Riders | Mean fare (dollars) |
|---|---|---|
| North | 30 | 2.40 |
| Central | 50 | 3.00 |
| South | 20 | 4.20 |

**What is the mean fare for all riders?** Total fares: $30(2.40) + 50(3.00) + 20(4.20) = 72 + 150 + 84 = 306$ dollars over 100 riders, so $3.06$ dollars. The trap is $3.20$, the plain average of the three row means.

### Worked Example: A Part From the Whole

**Over 15 shifts a driver made a mean of 42 deliveries per shift. Over the first 9 shifts the mean was 38. What was the mean over the last 6 shifts?**

Whole: $15(42) = 630$. First part: $9(38) = 342$. Remainder: $288$ over 6 shifts, a mean of $48$. **Planted choices:** $46$ assumes equal halves, $2(42) - 38$. $32$ divides the remainder by 9, and $19.2$ divides it by 15. If the item asks how far the second group's mean exceeds the first's, the answer is $48 - 38 = 10$, not $42 - 38$.`
    },
    {
      id: 'sdi-adv-p1-q5',
      type: 'quiz' as const,
      question: 'In a survey of 300 commuters, 70 percent travel by car and the rest travel by train. The car commuters have a mean travel time of 34 minutes, and the train commuters have a mean travel time of 50 minutes. What is the mean travel time, in minutes, for all 300 commuters?',
      options: [
        '$38.8$',
        '$42$',
        '$45.2$',
        '$16$'
      ],
      correctAnswer: 0,
      explanation: 'Weight each mean by its share: $0.70(34) + 0.30(50) = 23.8 + 15 = 38.8$. The value $42$ is the unweighted midpoint, correct only for equal groups. The value $45.2$ swaps the weights, $0.30(34) + 0.70(50)$, and $16$ is the difference between the two means, which measures no center at all.'
    },
    {
      id: 'sdi-adv-p1-q6',
      type: 'quiz' as const,
      question: 'The 50 orders a warehouse shipped on Monday had a mean weight of 8.4 kilograms. The 20 express orders among them had a mean weight of 6.0 kilograms, and the rest were standard orders. By how many kilograms does the mean weight of the standard orders exceed the mean weight of the express orders?',
      options: [
        '$2.4$',
        '$4.8$',
        '$4.0$',
        '$10.0$'
      ],
      correctAnswer: 2,
      explanation: 'All orders total $50(8.4) = 420$ kilograms and the express orders total $20(6.0) = 120$, so the 30 standard orders total 300 and have a mean of 10. The difference is $10 - 6 = 4.0$. The value $10.0$ is the standard mean itself, and $2.4$ compares the express mean with the overall mean. The value $4.8$ assumes equal group sizes, taking the standard mean to be $2(8.4) - 6.0 = 10.8$.'
    },
    {
      id: 'sdi-adv-p1-lever',
      type: 'text' as const,
      content: `### Archetype 4: The Lever (Weighted Means Run Backward)

Here the combined mean is given and a group size is the unknown. Picture a seesaw balanced at the combined mean. If group 1 sits a distance $d_1$ from the balance point and group 2 a distance $d_2$, then

$$n_1 d_1 = n_2 d_2$$

This holds because deviations from the mean always sum to zero: what one group falls short by, the other must make up. The bigger group sits closer. Sizes go with the **opposite** distances.

### Worked Example: A Ratio of Group Sizes

**Group 1 has a mean score of 60 and Group 2 has a mean score of 75. Together the mean is 66. What is the ratio of the size of Group 1 to the size of Group 2?**

Distances: $66 - 60 = 6$ and $75 - 66 = 9$. Group 1 is nearer, so it is larger: $9 : 6 = 3 : 2$. Check: $\\frac{3(60) + 2(75)}{5} = \\frac{330}{5} = 66$. **Planted choices:** $2 : 3$ keeps the distances in the order computed. $4 : 5$ is the ratio of the means. Equal sizes would put the combined mean at the midpoint, 67.5. It is below that, so Group 1 is the larger group. Ask which group the combined mean is closer to, and make that one bigger.

### Worked Example: A Missing Group Size

**Batch A has 40 parts with a mean mass of 12.0 grams. Batch B has a mean mass of 15.0 grams. All parts together have a mean mass of 13.0 grams. How many parts are in Batch B?**

Distances are 1 (to A) and 2 (to B), so $A : B = 2 : 1$ and B has $20$ parts. By algebra: $\\frac{480 + 15n}{40 + n} = 13$ gives $480 + 15n = 520 + 13n$, so $n = 20$. **Planted choices:** $80$ reverses the lever, and $60$ is the combined count.

### Worked Example: Adding Members to Hit a Target

**Thirty students have a mean score of 68. How many new students, each scoring 92, must join for the mean to reach 72?**

Measure from the **target**. The 30 students are each 4 below 72 on average, a deficit of $30(4) = 120$. Each newcomer is $92 - 72 = 20$ above. Surplus must equal deficit: $20t = 120$, so $t = 6$. The equation says the same: $\\frac{2040 + 92t}{30 + t} = 72$ gives $20t = 120$.

**Planted choices:** $5$ comes from $120/24$, measuring the newcomers from the old mean of 68 instead of from the target. A choice near $1.3$ comes from $92t = 120$, leaving the group size at 30. New members add to the total and to the count.`
    },
    {
      id: 'sdi-adv-p1-q7',
      type: 'quiz' as const,
      question: 'At a company, senior employees completed a mean of 52 hours of training last year and junior employees completed a mean of 28 hours. The mean for all employees in the two groups combined was 37 hours. What is the ratio of the number of senior employees to the number of junior employees?',
      options: [
        '5 to 3',
        '13 to 7',
        '3 to 8',
        '3 to 5'
      ],
      correctAnswer: 3,
      explanation: 'The combined mean is $52 - 37 = 15$ from the senior mean and $37 - 28 = 9$ from the junior mean, so seniors to juniors is $9 : 15 = 3 : 5$; the mean sits nearer 28 because juniors are the larger group. The ratio 5 to 3 pairs each group with its own distance, which reverses the lever. The ratio 13 to 7 is the ratio of the two means, and 3 to 8 compares seniors with all employees.'
    },
    {
      id: 'sdi-adv-p1-q8',
      type: 'quiz' as const,
      question: 'A streaming library has 40 films with a mean running time of 96 minutes. How many short films, each with a running time of 60 minutes, must be added to the library for the mean running time of all its films to be 90 minutes?',
      options: [
        '$4$',
        '$8$',
        '$7$',
        '$48$'
      ],
      correctAnswer: 1,
      explanation: 'Measured from the target of 90, the 40 films carry a surplus of $40(6) = 240$ minutes and each short film is 30 minutes under, so $30t = 240$ and $t = 8$. Check: $\\frac{3840 + 480}{48} = 90$. The value $48$ is the new size of the library, not the number added. The value $4$ divides the 240 by the full 60-minute running time, and $7$ comes from $240/36$, measuring the short films from the old mean of 96.'
    }
  ]
};
