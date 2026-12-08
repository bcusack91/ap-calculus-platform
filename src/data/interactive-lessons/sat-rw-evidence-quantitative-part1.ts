export const satRwEvidenceQuantitativePart1Data = {
  topicSlug: 'sat-evidence-quantitative',
  sections: [
    {
      id: 'eq1-read',
      type: 'text' as const,
      content: `# Command of Evidence: Tables & Graphs

**Part 1 of 3 — Read the Table Before the Options**

These questions give you a short text, a table, and four options full of numbers. Every option sounds precise, so read the table and the text before you read any option.

### Four things to read first

1. **The title.** It says what was measured.
2. **The units.** Hours, percent, kilograms, people.
3. **The rows.** Usually the things being compared.
4. **The columns.** Usually the conditions or the years.

Then read the text and find its **claim**: the one sentence the data must back up. The claim tells you which cells matter.

### Worked example

> Ecologist Mara Ilves and her team counted bee visits to three garden plants at two times of day. They note that not every plant draws most of its visits early in the day: for example, ______

**Average bee visits per hour, by plant and time of day**

| Plant | Morning | Afternoon |
|---|---|---|
| Lavender | 42 | 18 |
| Borage | 35 | 33 |
| Sunflower | 12 | 27 |

**Which choice most effectively uses data from the table to complete the example?**

- lavender received 42 visits per hour in the morning but only 18 in the afternoon.
- borage received 35 visits per hour in the morning, more than sunflower did.
- sunflower received 27 visits per hour in the afternoon but only 12 in the morning.
- sunflower received 27 visits per hour in the morning but only 12 in the afternoon.

### How to solve it

The claim is that **not every plant** gets most of its visits early. The example must be a plant with more visits in the afternoon. Scan the rows: only sunflower is higher in the afternoon (27) than in the morning (12).

- The lavender option is accurate, but it shows the **opposite**.
- The borage option is accurate, but it compares two plants, not two times of day: **true but not asked**.
- The last option puts the right numbers in the **wrong columns**. Check each number against its row and its column.`
    },
    {
      id: 'eq1-q1',
      type: 'quiz' as const,
      question: `A report by the Harlow Public Library describes how borrowing changed between 2019 and 2023. The report notes that borrowing of print books, unlike borrowing of the two digital formats, declined over the period: ______

**Items borrowed from the Harlow Public Library, by format**

| Format | 2019 | 2023 |
|---|---|---|
| Print books | 61,400 | 58,900 |
| E-books | 12,300 | 31,700 |
| Audiobooks | 4,800 | 14,200 |

Which choice most effectively uses data from the table to complete the statement?`,
      options: [
        `e-book loans rose from 12,300 in 2019 to 31,700 in 2023.`,
        `print loans fell from 61,400 in 2019 to 58,900 in 2023.`,
        `print loans rose from 58,900 in 2019 to 61,400 in 2023.`,
        `audiobook loans reached 14,200 in 2023, up from 4,800.`
      ],
      correctAnswer: 1,
      explanation: `The statement is about print books declining, so the answer must give the print row with the larger number in 2019: 61,400 falling to 58,900. The e-book and audiobook options are accurate, but they describe the digital rows, which the statement only mentions for contrast. The option saying print loans rose puts the two print numbers in the wrong years.`
    },
    {
      id: 'eq1-q2',
      type: 'quiz' as const,
      question: `A geography student is writing about the climate of Port Calder, a coastal town. The student notes that the month with the most rainfall is not the month with the most rainy days. To illustrate, the student points out that ______

**Average rainfall and rainy days in Port Calder, by month**

| Month | Rainfall (mm) | Rainy days |
|---|---|---|
| March | 96 | 14 |
| June | 41 | 6 |
| September | 118 | 9 |
| December | 102 | 17 |

Which choice most effectively uses data from the table to complete the statement?`,
      options: [
        `December has 102 mm of rain on 17 rainy days, while March has 96 mm on 14.`,
        `September has 118 rainy days, far more than the 17 recorded in December.`,
        `June has only 41 mm of rain on 6 rainy days, the lowest value in each column.`,
        `September has 118 mm of rain on 9 rainy days, while December has 102 mm on 17.`
      ],
      correctAnswer: 3,
      explanation: `The statement needs two months: the one with the most rainfall (September, 118 mm) and the one with the most rainy days (December, 17). Only the September and December option names both and gives each number in its own unit. The option giving September 118 rainy days reads the millimeter column as days. The June option and the December and March option are accurate, but neither one includes the month with the most rainfall.`
    },
    {
      id: 'eq1-relevant',
      type: 'text' as const,
      content: `### Accurate is not enough

Most wrong options on these questions are **true** to the table. They are wrong because they do not answer the claim. Give every option two tests:

1. **Is it accurate?** Check each number against its row and column.
2. **Does it answer the claim?** Ask whether it shows exactly what the claim says.

An option must pass both tests.

### Worked example

> Seed scientists stored wheat and lettuce seeds for one year at three temperatures and then planted 200 seeds from each group. The researchers claim that lettuce seeds are far more sensitive to warm storage than wheat seeds are.

**Seeds that sprouted after one year of storage (out of 200 per group)**

| Storage temperature | Wheat | Lettuce |
|---|---|---|
| 5°C | 188 | 172 |
| 15°C | 181 | 140 |
| 25°C | 176 | 64 |

**Which choice best describes data from the table that support the researchers' claim?**

- At 5°C, 188 wheat seeds sprouted, compared with 172 lettuce seeds.
- From 5°C to 25°C, sprouting fell from 172 to 64 for lettuce but only from 188 to 176 for wheat.
- At every storage temperature, more wheat seeds than lettuce seeds sprouted.
- At 25°C, 176 wheat seeds sprouted, the lowest wheat count in the table.

### How to solve it

The claim is about **sensitivity to warmth**, so an option must follow both seeds from cool storage to warm. Only the second option does. Lettuce drops by more than 100 seeds and wheat drops by 12.

All three wrong options are accurate. Each fails the second test:

- The 5°C option uses **one temperature only**. One row cannot show the effect of warming.
- "More wheat than lettuce" answers a **different question**: which seed sprouts better, not which is hurt more by warmth.
- The 25°C wheat option covers **one group only**. A comparison needs both.`
    },
    {
      id: 'eq1-q3',
      type: 'quiz' as const,
      question: `Psychologist Ines Oyelaran had volunteers study a list of 30 words. Half of the volunteers then took a nap, and half stayed awake. Some volunteers were tested 1 hour after studying and others 8 hours after. Oyelaran claims that a nap makes little difference to memory in the short term but protects it over a longer delay.

**Average words recalled (out of 30)**

| Group | Tested after 1 hour | Tested after 8 hours |
|---|---|---|
| Nap | 21 | 19 |
| No nap | 20 | 12 |

Which choice best describes data from the table that support Oyelaran's claim?`,
      options: [
        `After 1 hour the groups recalled 21 and 20 words, but after 8 hours the nap group recalled 19 and the no-nap group 12.`,
        `After 1 hour the nap group recalled 21 words and the no-nap group recalled 20, a difference of just 1 word.`,
        `The no-nap group recalled 20 words after 1 hour and 12 words after 8 hours, a drop of 8 words between tests.`,
        `The nap group recalled 21 words after 1 hour, the highest average of either group at either test time.`
      ],
      correctAnswer: 0,
      explanation: `The claim has two parts: little difference in the short term, and a clear benefit after a long delay. Only the option that gives both groups at both test times covers both parts. The option about the 1-word difference supports only the short-term part. The option about the no-nap group's drop leaves out the nap group, so it cannot show that napping protected memory.`
    },
    {
      id: 'eq1-q4',
      type: 'quiz' as const,
      question: `Urban planner Tomas Reyes-Lindqvist and his team measured surface temperatures on city blocks with different amounts of tree cover. The team claims that more tree cover is associated with cooler surfaces and that the effect is much stronger on sidewalks than on roadways.

**Average July afternoon surface temperature (°C)**

| Tree cover on block | Sidewalk | Roadway |
|---|---|---|
| Under 10% | 44 | 49 |
| 10% to 30% | 39 | 47 |
| Over 30% | 33 | 45 |

Which choice best describes data from the table that support the team's claim?`,
      options: [
        `On blocks with over 30% tree cover, sidewalks measured 33°C and roadways measured 45°C, a gap of 12°C.`,
        `Sidewalks measured 44°C on blocks with under 10% cover, 39°C with 10% to 30% cover, and 33°C with over 30% cover.`,
        `Sidewalks measured 44°C with under 10% cover and 33°C with over 30% cover, while roadways measured 49°C and 45°C.`,
        `Roadways measured 49°C on blocks with under 10% tree cover, the highest temperature recorded in the study.`
      ],
      correctAnswer: 2,
      explanation: `The claim says surfaces are cooler with more trees and that sidewalks cool much more than roadways, so the evidence must show the change for both surfaces: 11°C for sidewalks and 4°C for roadways. The option listing all three sidewalk values shows cooling but says nothing about roadways, so it supports only half of the claim. The option about the 12°C gap compares the two surfaces on one kind of block, not blocks with different tree cover.`
    }
  ]
}
