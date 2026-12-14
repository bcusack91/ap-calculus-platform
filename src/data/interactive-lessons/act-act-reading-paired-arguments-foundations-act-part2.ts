export const lessonData = {
  topicSlug: 'act-reading-paired-arguments-foundations-act',
  sections: [
    {
      id: 'rpaf2-arguments',
      type: 'text' as const,
      content: `# Paired Passages & Arguments: Foundations

**Part 2 of 2 — Arguments, Facts and Tables**

Many ACT passages **argue**: the author tries to get you to believe something or to do something. Every argument has two main pieces.

### Claim and evidence

- The **claim** is what the author wants you to accept. It often uses the word **should**.
- The **evidence** is the support: facts, numbers and examples.

"The author's central claim is that..." asks for the claim. "Which evidence does the author offer..." asks for a fact used as support.

### Worked example 1

> Our town should add a second bus to Route 4. Last month, riders waited an average of 25 minutes at each stop. On rainy days, many gave up and walked.

**Claim:** the town should add a second bus. It is the "should" sentence.

**Evidence:** the 25-minute average wait, and riders walking in the rain.

The trap: a number is not the claim. "Riders waited 25 minutes" **supports** the claim. It is not what the author wants you to do.

### Fact or opinion

- A **fact** can be checked: a count, a measurement, a date or a record.
- An **opinion** is a judgment. Two people could disagree about it. Watch for words like **best, worst, should, beautiful, unfair, too**.

Ask one question: "Could someone check this with a ruler, a clock, a count or a record?" If yes, it is a fact.

- "The bus came 25 minutes late." Fact: a clock can check it.
- "The bus service is terrible." Opinion: it is a judgment.

Beginner's trap: a sentence can sound very sure and still be an opinion. "This is clearly the best park in the state" is an opinion.

### Reading a table

Some passages come with a table. For "According to the table," answer from the table, not from the passage.

1. Read the column headings and the units.
2. Find the right row.
3. Move straight across to the right column.

### Worked example 2

> A coach counted how many laps each runner finished in ten minutes.

| Runner | Laps |
|---|---|
| Ava | 6 |
| Ben | 8 |
| Cruz | 7 |

How many laps did Cruz finish? Find the row "Cruz" and move across: **7**. A common slip is reading the row above or below, which gives 8 or 6.

### A graph told in words

The ACT may describe a graph in words. Write the numbers in order. Then compare each one with the one **just before it**. A number **rose** if it is bigger than the one before. It **fell** if it is smaller.`
    },
    {
      id: 'rpaf2-q1',
      type: 'quiz' as const,
      question: `The town of Bellport should put a water fountain in Shore Park. Last summer, the park's snack stand sold more than 3,000 bottles of water, and most of the empty bottles ended up in the trash cans or on the sand. A fountain would let visitors fill their own bottles for free. It would also cut down on the plastic that ends up on the beach.

Which evidence does the author offer to support the claim that the park needs a fountain?`,
      options: [
        `The cost of building a new fountain`,
        `The number of bottles sold last summer`,
        `A survey of the people who visit the park`,
        `The number of trash cans in Shore Park`
      ],
      correctAnswer: 1,
      explanation: `The author's evidence is that the snack stand "sold more than 3,000 bottles of water" last summer. The passage never gives the cost of a fountain or a survey of visitors, so those choices are not in the passage. Trash cans are mentioned, but the passage never says how many there are.`
    },
    {
      id: 'rpaf2-q2',
      type: 'quiz' as const,
      question: `The Riverside Fair opened on Saturday and drew 4,200 visitors on its first day. This year the fair has 15 food stands, five more than last year. Its Ferris wheel is 60 feet tall. The fair is the most fun event of the whole summer, and every family in the county should go.

Which statement from the passage is an opinion rather than a fact?`,
      options: [
        `The fair drew 4,200 visitors on its first day.`,
        `The fair has 15 food stands this year.`,
        `The Ferris wheel is 60 feet tall.`,
        `The fair is the most fun event of the summer.`
      ],
      correctAnswer: 3,
      explanation: `"The most fun event" is a judgment, and people could disagree about it, so it is an opinion. The number of visitors and the number of stands can be counted, and the height of the wheel can be measured. Picking one of those mixes up a number with an opinion.`
    },
    {
      id: 'rpaf2-q3',
      type: 'quiz' as const,
      question: `Coach Rivera argues that students who eat breakfast run faster in gym class. She timed four students in a one-mile run and asked each one whether they had eaten breakfast that morning.

| Student | Ate breakfast? | Mile time (minutes) |
|---|---|---|
| Ana | Yes | 9 |
| Dev | No | 12 |
| Kim | Yes | 10 |
| Leo | No | 11 |

According to the table, what was Kim's mile time?`,
      options: [`12 minutes`, `11 minutes`, `10 minutes`, `9 minutes`],
      correctAnswer: 2,
      explanation: `Find the row for Kim and move across to the mile-time column: 10 minutes. The choice 12 minutes is Dev's time, from reading the row above Kim. The choice 11 minutes is Leo's time, from the row below.`
    },
    {
      id: 'rpaf2-q4',
      type: 'quiz' as const,
      question: `Park ranger Sam Ortiz argues that new trail signs have helped hikers at Hollow Creek Park. The signs went up at the start of 2022. A bar graph shows how many lost hikers the rangers had to find each year: 14 in 2019, 16 in 2020, 11 in 2021, 6 in 2022 and 4 in 2023.

According to the graph, in which year did the number of lost hikers rise compared with the year before?`,
      options: [`2020`, `2021`, `2022`, `2023`],
      correctAnswer: 0,
      explanation: `Compare each year with the one before it: 14 to 16 is a rise, so 2020 is the answer. In 2021 the number fell from 16 to 11, and 2022 had the biggest drop, from 11 to 6. Picking 2022 comes from thinking of the new signs instead of reading the numbers.`
    }
  ]
}
