export const satRwEvidenceQuantitativePart2Data = {
  topicSlug: 'sat-evidence-quantitative',
  sections: [
    {
      id: 'eq2-compare',
      type: 'text' as const,
      content: `# Command of Evidence: Tables & Graphs

**Part 2 of 3 — Completing a Statement: The Right Row and the Right Comparison**

When the text ends in a blank, the words just before the blank tell you which comparison to make.

### Three comparisons the SAT uses

| The text says | What to do in the table |
|---|---|
| highest, most, lowest, least | Scan **one column** |
| rose, fell, grew, declined | Read **one row** across two times |
| more than, gap, difference | Subtract **two values** |

The common trap mixes the first two: the row with the **highest value** is often not the row with the **largest increase**.

### Worked example

> A transportation analyst reviewed electric vehicle registrations in three counties. The analyst notes that the county with the most electric vehicles in 2022 was not the county that added the most over the period: ______

**Registered electric vehicles, by county**

| County | 2018 | 2022 |
|---|---|---|
| Arden | 2,100 | 6,900 |
| Bexley | 5,400 | 8,200 |
| Corwin | 900 | 3,300 |

**Which choice most effectively uses data from the table to complete the statement?**

- Bexley had 8,200 in 2022, up from 5,400, the largest total in either year.
- Corwin's total grew from 900 to 3,300, more than tripling over the period.
- Arden had 6,900 in 2022, but Bexley's total grew by 4,800, from 5,400 to 8,200.
- Bexley had 8,200 in 2022, but Arden's total grew by 4,800, from 2,100 to 6,900.

### How to solve it

The statement needs **two** facts. "Most in 2022" is a highest-value comparison: scan the 2022 column, and Bexley's 8,200 is the largest. "Added the most" is an increase: subtract across each row. Arden added 4,800, Bexley added 2,800, and Corwin added 2,400. The last option names both.

- The first option is accurate but stops at the **highest value**.
- The Corwin option is accurate but makes a **different comparison** (tripling).
- The third option **swaps the two counties**: Bexley grew by 2,800, not 4,800. When an option gives a calculated number, redo the subtraction.`
    },
    {
      id: 'eq2-q1',
      type: 'quiz' as const,
      question: `A regional arts council compared attendance at three local museums in 2016 and 2024. The council's report notes that the museum whose attendance grew the most over the period was the Textile Museum: ______

**Annual visitors to three museums (thousands)**

| Museum | 2016 | 2024 |
|---|---|---|
| Maritime | 310 | 295 |
| Textile | 85 | 170 |
| Railway | 220 | 260 |

Which choice most effectively uses data from the table to complete the statement?`,
      options: [
        `its visitors totaled 170 thousand in 2024, fewer than at either of the other two museums.`,
        `its visitors rose from 220 thousand in 2016 to 260 thousand in 2024.`,
        `its visitors rose from 85 thousand in 2016 to 170 thousand in 2024.`,
        `its visitors fell from 310 thousand in 2016 to 295 thousand in 2024.`
      ],
      correctAnswer: 2,
      explanation: `"Grew the most" is about change, so the answer must give the Textile Museum's two values: 85 thousand rising to 170 thousand. The option about 170 thousand being the fewest in 2024 is accurate, but it gives one year only and cannot show growth. The other two options use the Railway row and the Maritime row, not the Textile row.`
    },
    {
      id: 'eq2-q2',
      type: 'quiz' as const,
      question: `A hiking guide compares how long three kinds of camp stove take to boil water at sea level and in the mountains. The guide notes that high altitude slowed all three stoves but affected the wood stove the most: ______

**Average time to boil 1 liter of water (minutes)**

| Stove type | Sea level | 3,000 meters |
|---|---|---|
| Canister gas | 3.5 | 4.2 |
| Alcohol | 8.0 | 9.8 |
| Wood | 6.5 | 9.5 |

Which choice most effectively uses data from the table to complete the statement?`,
      options: [
        `the wood stove took 3.0 minutes longer at 3,000 meters, compared with 1.8 for alcohol and 0.7 for canister gas.`,
        `the alcohol stove took 9.8 minutes at 3,000 meters, the longest boiling time recorded anywhere in the table.`,
        `the wood stove took 9.5 minutes at 3,000 meters, compared with 4.2 minutes for the canister gas stove.`,
        `the wood stove's time rose from 6.5 minutes to 8.0 minutes, a larger increase than either other stove showed.`
      ],
      correctAnswer: 0,
      explanation: `"Affected the most" means the largest increase, so the answer must compare how much each stove slowed down: 3.0 minutes for wood, 1.8 for alcohol, and 0.7 for canister gas. The alcohol option gives the highest value in the table, which is not the largest change. The option comparing wood with canister gas at 3,000 meters compares two stoves at one altitude. Saying the wood stove rose to 8.0 minutes misreads the table: 8.0 is the alcohol stove's sea-level time.`
    },
    {
      id: 'eq2-misread',
      type: 'text' as const,
      content: `### Percent or count?

Some tables have one column of **counts** (how many) and one column of **percents** (what share). Wrong options mix them up on purpose.

- A percent tells you a **share of a group**. It does not tell you how many.
- A larger percent of a small group can be fewer people than a smaller percent of a large group. For example, 45% of 400 is 180, and 25% of 1,200 is 300.

### Worked example

> A school district published figures on music classes at its three high schools. The district's report points out that the school with the highest share of students in a music class is also the smallest school: ______

**Music enrollment at three high schools**

| School | Students enrolled | Percent in a music class |
|---|---|---|
| Northgate | 1,200 | 25% |
| Riverside | 400 | 45% |
| Hillcrest | 800 | 30% |

**Which choice most effectively uses data from the table to complete the statement?**

- Riverside enrolls 400 students, and 45 of them are in a music class.
- Riverside enrolls 400 students, and 45% of them are in a music class.
- Northgate enrolls 1,200 students, and 25% of them are in a music class.
- Riverside enrolls 400 students, and 30% of them are in a music class.

### How to solve it

"Highest share" points to the percent column: 45% is the largest, in the Riverside row. "Smallest school" points to the enrollment column: 400 is the smallest, also Riverside. The second option gives both values with the right units.

- The first option turns **a percent into a count**. The table says 45%, not 45 students.
- The Northgate option is accurate, but it is the **wrong row**.
- The last option takes 30% from the **row below**: a misread cell.

### The finger check

Before you choose, trace each number in your option to its row and its column heading. This catches misread cells and swapped columns.`
    },
    {
      id: 'eq2-q3',
      type: 'quiz' as const,
      question: `The city of Dunmore surveyed households in three neighborhoods in 2020 and again in 2024 to learn how many recycle every week. A city report notes that the weekly recycling rate did not rise everywhere: ______

**Households that recycle weekly, by neighborhood**

| Neighborhood | Households | 2020 | 2024 |
|---|---|---|---|
| Eastfield | 3,000 | 40% | 52% |
| Marlow | 1,000 | 70% | 72% |
| Quay | 2,000 | 55% | 49% |

Which choice most effectively uses data from the table to complete the statement?`,
      options: [
        `in Marlow, the rate rose only from 70% in 2020 to 72% in 2024.`,
        `in Quay, 2,000 households recycled weekly in 2020 but only 49 in 2024.`,
        `in Eastfield, the rate fell from 52% in 2020 to 40% in 2024.`,
        `in Quay, the rate fell from 55% in 2020 to 49% in 2024.`
      ],
      correctAnswer: 3,
      explanation: `The statement needs a neighborhood where the rate went down, and only Quay's did: 55% to 49%. The Marlow option is accurate, but a small rise is still a rise. The Eastfield option reverses the two years; Eastfield's rate went up from 40% to 52%. The option with 2,000 and 49 treats the number of households in Quay and a percent as if both were counts of households that recycle.`
    },
    {
      id: 'eq2-q4',
      type: 'quiz' as const,
      question: `Sociologist Wen Adeyemi-Clarke compared two national surveys that asked adults whether they had read at least one book in the past year. She observes that between 2012 and 2022 the oldest age group moved in the opposite direction from all of the others: ______

**Adults who read at least one book in the past year, by age group**

| Age group | 2012 | 2022 |
|---|---|---|
| 18 to 29 | 78% | 74% |
| 30 to 49 | 76% | 71% |
| 50 to 64 | 72% | 70% |
| 65 and older | 66% | 73% |

Which choice most effectively uses data from the table to complete the statement?`,
      options: [
        `its share was 66% in 2012, the lowest of any of the four age groups in that year.`,
        `its share rose from 66% to 73%, while the share of each younger group fell.`,
        `its share rose from 66% to 73%, while the 18 to 29 group's share rose from 74% to 78%.`,
        `its share was 73% in 2022, just below the 74% reported by the 18 to 29 group.`
      ],
      correctAnswer: 1,
      explanation: `"Moved in the opposite direction" is about change over time, so the answer must show the oldest group rising (66% to 73%) while the other three groups fell. The option that has the 18 to 29 group rising from 74% to 78% reverses that group's two years. The options about 66% being the lowest in 2012 and 73% being just below 74% in 2022 are accurate, but each looks at a single year and so cannot show a direction.`
    }
  ]
}
