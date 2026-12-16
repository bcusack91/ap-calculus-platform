export const lessonData = {
  topicSlug: 'sat-command-evidence-advanced',
  sections: [
    {
      id: 'advce2-compute',
      type: 'text' as const,
      content: `# Command of Evidence: Traps & Speed

**Part 2 of 3 — Evidence You Have to Compute, and How Wrong Options Are Built**

On the hardest table items the deciding number is not printed. You add, subtract or multiply to get it.

> A student is examining whether a museum's free Thursday evenings, begun in 2023, brought in new visitors. She concludes that they moved visits from Saturday to Thursday and added none across the two days.

**Average weekly visitors, by day**

| Day | 2022 | 2024 |
|---|---|---|
| Thursday | 420 | 1,150 |
| Saturday | 1,480 | 750 |

**Which choice most effectively uses data from the table to support the student's conclusion?**

- Thursday visitors rose from 420 to 1,150 after admission became free, a gain of 730.
- Thursday gained 730 visitors while Saturday lost 730, so the two days' total stayed at 1,900.
- Saturday visitors fell from 1,480 to 750, so Saturday drew fewer visitors than Thursday in 2024.
- In 2024 the two days together drew 1,900 visitors, of whom 1,150 came on Thursday.

**Reasoning.** "Moved, not added" is a claim about a total that did not change. Add each column: 420 + 1,480 = 1,900 and 1,150 + 750 = 1,900. Only the second option shows the gain, the matching loss and the constant total.

**Trap.** The first option: a gain of 730 is what the museum would report, and alone it suggests new visitors. The last gives the 2024 total with nothing to compare it to.

### Example: highest rate, most people

> A student analyzing a recycling survey concludes that recycling is most common in detached houses but that most recycling households are not detached houses.

**Households that recycle, by housing type**

| Housing | Share recycling | Households |
|---|---|---|
| Detached houses | 80% | 500 |
| Row houses | 60% | 1,500 |
| Apartments | 45% | 4,000 |

**Which choice most effectively uses data from the table to support the student's conclusion?**

- Detached houses had the highest share, 80 percent, against 60 for row houses and 45 for apartments.
- Apartments supplied 4,000 of the 6,000 households surveyed, twice as many as the other types combined.
- The 80 percent share in detached houses is 400 households, against 2,700 recycling households of other types.
- Apartments had the lowest share, 45 percent, so apartment households recycle least of the three types.

**Reasoning.** The second clause counts recycling households, so multiply share by households: 400, 900 and 1,800. The third option gives the top share and sets 400 against 900 + 1,800 = 2,700. The first covers one clause.

**Trap.** The second option counts households surveyed, not households that recycle.

The same routine handles **per unit against total**. If use per item fell while the number of items rose, multiply before you accept any statement about the total.`
    },
    {
      id: 'advce2-q4',
      type: 'quiz' as const,
      question: `A student is assessing a city's claim that its new buses reduced the fuel the bus fleet burns.

**City bus fleet**

| Measure | 2021 | 2024 |
|---|---|---|
| Diesel used per kilometer | 0.50 liters | 0.40 liters |
| Kilometers driven per year | 6 million | 9 million |

The student concludes that the new buses burn less fuel per kilometer but that the fleet's total fuel use rose.

Which choice most effectively uses data from the table to support the student's conclusion?`,
      options: [
        'Fuel per kilometer fell from 0.50 to 0.40 liters, a reduction of one fifth for every kilometer driven.',
        'Distance driven rose from 6 million to 9 million kilometers, so the fleet covered half again as much ground.',
        'Fuel per kilometer fell from 0.50 to 0.40 liters while distance rose by half, so total use fell by a fifth.',
        'Fuel per kilometer fell from 0.50 to 0.40 liters, but yearly use rose from 3.0 million to 3.6 million liters.'
      ],
      correctAnswer: 3,
      explanation: `Total fuel is liters per kilometer times kilometers: 0.50 × 6 million = 3.0 million liters, and 0.40 × 9 million = 3.6 million. Only the option with both the per-kilometer fall and the rise in the total covers both clauses. The one-fifth option supports the first clause alone, and the option claiming total use fell applies the per-kilometer saving to the total without multiplying.`
    },
    {
      id: 'advce2-q5',
      type: 'quiz' as const,
      question: `A student is analyzing how many viewers of a streaming series watched it to the end.

**Viewers who finished the series, by age group**

| Age group | Share finishing | Viewers |
|---|---|---|
| Under 25 | 40 percent | 8,000 |
| 25 to 49 | 55 percent | 2,000 |
| 50 and over | 80 percent | 500 |

The student concludes that viewers under 25 were the least likely to finish the series but still made up most of the viewers who finished it.

Which choice most effectively uses data from the table to support the student's conclusion?`,
      options: [
        'Only 40 percent of viewers under 25 finished, but that is 3,200 finishers, against 1,500 in the older groups.',
        'Viewers under 25 numbered 8,000, far more than the 2,000 aged 25 to 49 and the 500 aged 50 and over.',
        'The share finishing rose with age, from 40 percent under 25 to 55 percent and then 80 percent at 50 and over.',
        'Only 40 percent of viewers under 25 finished, so most finishers came from the 55 and 80 percent groups.'
      ],
      correctAnswer: 0,
      explanation: `Multiply share by viewers: 3,200 finishers under 25, then 1,100 and 400, which total 1,500. The option comparing 3,200 finishers with 1,500 gives the lowest rate and the largest count of finishers. The option listing 8,000, 2,000 and 500 counts viewers, not finishers. Saying most finishers came from the 55 and 80 percent groups draws the conclusion that rates alone suggest, and the products show it is false.`
    },
    {
      id: 'advce2-traps',
      type: 'text' as const,
      content: `### How the wrong options are built

- **The half.** Accurate numbers or words for one clause of a two-clause claim. It usually echoes the first clause.
- **The other side's figure.** The headline gain, offered for a conclusion that doubts it.
- **The broken restriction.** A quotation with the right subject and one phrase the claim forbids.
- **True of both, or not in the data.** A finding each rival account predicts, a reversed comparison, or an inference after "so" that the numbers do not give.

### Example: two judgments kept apart

> In her memoir, the surveyor Catrin Vale describes her apprenticeship, when she drew contour maps by hand under a senior draftsman. A student claims that Vale presents the draftsman as harsh at the time and right in hindsight, and that she states both judgments without softening either.

**Which quotation from the memoir most effectively illustrates the student's claim?**

- "He tore up my first six sheets without a word, and I have never forgiven the waste of that paper."
- "I see now that he was the kindest of teachers, and that what I took for severity was only care."
- "He tore up six of my sheets in front of the office, which was cruel, and I now know that every one deserved it."
- "The office was cold and the hours were long, but I learned there most of what I know about drawing land."

**Reasoning.** Three requirements: harsh then, right now, neither softened. The third quotation calls the act "cruel" and says the sheets "deserved it," and lets both stand. The first is the half: harsh, with no hindsight. The fourth has two parts, but they concern the office.

**Trap.** The second quotation has a then and a now, so it looks like the claim, but it withdraws the first judgment: the severity "was only care." That is blending, which the claim rules out.`
    },
    {
      id: 'advce2-q6',
      type: 'quiz' as const,
      question: `In the novel The Lamp Tender, Elsbeth keeps a lighthouse with her father and often disagrees with his decisions. A student argues that Elsbeth is shown resisting her father not by arguing with him but by quietly doing the opposite of what she has agreed to.

Which quotation from The Lamp Tender most effectively illustrates the student's argument?`,
      options: [
        '"Elsbeth told her father plainly that the lamp oil would not last the month, and she would not be talked out of it."',
        '"She said yes, the south window should stay shuttered, and by noon she had it open and a chair set in the light."',
        '"Her father decided that the garden would go unplanted that year, and Elsbeth, as she usually did, said nothing."',
        '"When the supply boat came, Elsbeth did as she was asked and carried the crates up without a word of complaint."'
      ],
      correctAnswer: 1,
      explanation: `The argument needs agreement in words and the opposite in action. "She said yes" and "by noon she had it open" supply both. The lamp-oil quotation shows open argument, which the claim excludes. The garden quotation shows silence but no contrary act, and the supply-boat quotation shows plain compliance.`
    },
    {
      id: 'advce2-q7',
      type: 'quiz' as const,
      question: `A species of seal can stay underwater for the better part of an hour. It has large lungs and also muscle tissue unusually rich in an oxygen-binding protein. Researchers have proposed that the oxygen stored in muscle, and not the air held in the lungs, is what sustains the seal through a long dive. A student wants a finding that bears on the source of the oxygen, not one that merely confirms how long the seal can dive, which is well established.

Which finding, if true, most directly supports the researchers' proposal?`,
      options: [
        'Seals of this species regularly stay underwater for more than forty minutes without surfacing to breathe.',
        'The seal\'s heart rate drops sharply at the start of a dive, which slows the rate at which oxygen is used.',
        'Among individual seals, dive length rises with the oxygen stored in muscle but shows no link to lung volume.',
        'Relative to body size, the seal\'s lungs are larger than those of land mammals of about the same weight.'
      ],
      correctAnswer: 2,
      explanation: `The proposal assigns the work to muscle and denies it to the lungs, so the evidence must separate the two: dive length that follows muscle oxygen and ignores lung volume does that. The forty-minute finding is the established fact the student set aside. The slower heart rate fits either oxygen source, and the large lungs favor the account the researchers reject.`
    }
  ]
}
