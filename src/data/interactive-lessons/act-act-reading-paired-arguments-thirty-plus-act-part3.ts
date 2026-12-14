export const lessonData = {
  topicSlug: 'act-reading-paired-arguments-thirty-plus-act',
  sections: [
    {
      id: 'rpat3-weaken',
      type: 'text' as const,
      content: `# Paired Passages & Arguments: 30+

**Part 3 of 3 — Testing Arguments and Figures**

Reminder: claim, evidence, and the reasoning that links them. Hard items attack or shore up that **link**.

### Weakening the evidence

The evidence is usually a before-and-after or a two-group comparison. Anything else that could produce the same result weakens it:

- **Another change at the same time** (a new road, a new rule, a closed rival).
- **Groups that differed from the start.**
- **A change in how things were counted.**

### Strengthening the reasoning

Close a rival explanation: show the effect where **only** the proposed cause changed, or show no effect where that cause was absent.

### Traps that catch strong readers

- A choice that restates the evidence: it adds nothing.
- People's feelings or reports instead of a measured result.
- A choice that strengthens when the stem asks to weaken, or the reverse.

### Worked hard example

> Coach Ines Varga claims that her new stretching routine cut injuries on her track team. In the season before the routine, 14 runners were injured; in the season after, 5.

Which finding, if true, would most weaken Varga's evidence?

- Runners said the routine made their legs feel looser
- The team switched to a softer track that same season
- Other teams using the routine also had fewer injuries
- Five of the 14 injuries were sprained ankles

**Reasoning.** A softer track arrived at the same moment and could explain the drop by itself. Looser legs is a feeling, not a result. Other teams improving strengthens Varga. The ankle count is a detail that touches neither side.

**To strengthen instead:** runners on the same track who skipped the routine kept getting hurt at the old rate.`
    },
    {
      id: 'rpat3-q1',
      type: 'quiz' as const,
      question: `Mayor Dana Whitfield argues that the town's new parking app has brought shoppers back to Main Street. The app, launched in March, shows drivers which downtown spaces are open. Shop owners report that their sales from April through August were 22 percent higher than in the same months a year earlier, and Whitfield says the app ended the circling for parking that used to send shoppers to the mall.

Which finding, if true, would most weaken the evidence Whitfield draws from the sales figures?`,
      options: [
        `Many shoppers say that the app is easy to use`,
        `Shops on streets the app skips saw no sales rise`,
        `The mall closed for repairs from March to fall`,
        `Sales at Main Street shops rose most in July`
      ],
      correctAnswer: 2,
      explanation: `If the mall was closed during the same months, shoppers had another reason to come downtown, so the sales rise no longer points to the app. Shoppers liking the app is a report, not a result. No rise on streets the app skips actually strengthens Whitfield, and the month with the biggest rise does not separate the two causes.`
    },
    {
      id: 'rpat3-q2',
      type: 'quiz' as const,
      question: `Ecologist Ravi Moss argues that the frogs of Willet Pond have declined because a road built beside the pond in 2016 crushes them as they cross at night to feed in the woods. Frog counts at the pond fell from about 300 in 2015 to about 90 in 2022. Moss proposes building small tunnels under the road.

Which finding, if true, would most strengthen Moss's reasoning?`,
      options: [
        `Nearby ponds with no road kept steady frog counts`,
        `Frog counts at Willet Pond fell from 300 to 90`,
        `Residents report seeing fewer frogs near their homes`,
        `A frog disease has spread through ponds in the region`
      ],
      correctAnswer: 0,
      explanation: `Steady counts at similar ponds without a road rule out a decline across the whole region, which leaves the road as the likelier cause. The drop from 300 to 90 merely repeats the evidence already given. Residents' impressions are reports, not counts, and a spreading disease is a rival cause that weakens Moss instead.`
    },
    {
      id: 'rpat3-figures',
      type: 'text' as const,
      content: `### Figures at the top level

**1. Why was something held the same?** "The researcher most likely used plants of the same variety so that..." Conditions are kept equal to rule out other causes, so a difference in the result can be credited to the one factor that changed. Wrong choices name a side effect of the setup.

**2. What can the figure alone NOT confirm?** Sort every choice:

- **Confirmable:** it can be read or worked out from the numbers, even with subtraction or a ratio.
- **Not confirmable:** it needs a cause, a mechanism, a timing the figure never records, or a quantity the figure never measures.

The trap: a choice that needs arithmetic looks beyond the figure but is not.

### Worked hard example

> Nutritionist Omar Pell claims that a new salad bar led students at Oak Hill School to eat more vegetables. A table gives, for September through December, the pounds of vegetables put out at the salad bar and the pounds thrown away after lunch: 200 and 120; 220 and 100; 240 and 90; 260 and 70.

Which statement is NOT something the table alone can confirm?

- More vegetables were put out each month than the month before
- Less was thrown away in December than in September
- The pounds not thrown away rose from 80 to 190
- The salad bar is more popular than the hot lunch line

**Reasoning.** Rising amounts are read directly. December's 70 is less than September's 120. The pounds not thrown away are 200 minus 120 and 260 minus 70: confirmable with subtraction. The hot lunch line is never measured, so the fourth choice is the answer.

> A claim that the salad bar **caused** a change would also fail: a table of amounts shows what happened, not why.`
    },
    {
      id: 'rpat3-q3',
      type: 'quiz' as const,
      question: `Soil scientist Nadia Kerr argues that adding crushed eggshells to garden soil helps tomato plants. She planted 20 seedlings of one tomato variety in identical pots filled from a single bag of soil, set all the pots side by side in one greenhouse, and gave each the same amount of water every day. Ten of the pots also received a spoonful of crushed eggshells. After eight weeks, she weighed the tomatoes from each plant.

| Pots | Average harvest per plant (kg) |
|---|---|
| With eggshells | 2.4 |
| Without eggshells | 1.7 |

Kerr most likely used one bag of soil, one greenhouse and the same daily water for every pot so that:`,
      options: [
        `every plant would yield the same weight of fruit`,
        `a harvest gap could be credited to the shells`,
        `the shells would break down at an equal rate`,
        `the study could be finished within eight weeks`
      ],
      correctAnswer: 1,
      explanation: `Keeping the soil, the greenhouse and the water equal rules out other causes, so a difference between the two groups can be credited to the eggshells. Equal yields would defeat the purpose, since Kerr is looking for a difference. The rate at which shells break down and the eight-week schedule are side effects of the setup that the passage never connects to her choices.`
    },
    {
      id: 'rpat3-q4',
      type: 'quiz' as const,
      question: `Historian Lena Moor argues that the opening of the Carver Canal in 1840 turned the river town of Hale into a trading center. A table that accompanies the passage gives Hale's population in each census year: 1,200 in 1830; 1,500 in 1840; 4,800 in 1850; 7,900 in 1860; and 7,400 in 1870.

Which of the following statements is NOT something the table alone can confirm?`,
      options: [
        `Hale's population fell between 1860 and 1870`,
        `Hale's population more than tripled from 1840 to 1850`,
        `Hale grew faster in the 1840s than in the 1830s`,
        `Hale grew in the 1840s because the canal opened`
      ],
      correctAnswer: 3,
      explanation: `A table of population counts shows how much Hale grew, not why, so the canal as the cause needs evidence the table lacks. The tripling is confirmable with a ratio, since 4,800 is 3.2 times 1,500. The fall from 7,900 to 7,400 and the faster growth in the 1840s (3,300 against 300) can both be read from the numbers, so choosing either one mistakes arithmetic for outside information.`
    }
  ]
}
