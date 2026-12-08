export const satRwEvidenceQuantitativePart3Data = {
  topicSlug: 'sat-evidence-quantitative',
  sections: [
    {
      id: 'eq3-support',
      type: 'text' as const,
      content: `# Command of Evidence: Tables & Graphs

**Part 3 of 3 — Supporting or Weakening a Claim with Two Pieces of Data**

The harder questions give a claim that one number cannot support. A single value cannot show a change, a difference, or a pattern. Before you read the options, count what the claim needs.

### Count the parts of the claim

- **"X raises Y"** needs a comparison: with X and without X, or before and after.
- **"A does this, but B does not"** needs both A and B.
- **"Y drops sharply after a point"** needs the values on both sides of that point.

An option that covers one part of a two-part claim is **half right**, and half right is wrong.

### Worked example

> Marine biologist Keala Thornbury grew one species of kelp in tanks kept at four water temperatures. She claims that this kelp grows well in cool water and that its growth drops sharply once the water is warmer than 18°C.

**Average kelp growth (cm per week)**

| Water temperature | Growth |
|---|---|
| 10°C | 14 |
| 14°C | 15 |
| 18°C | 13 |
| 22°C | 4 |

**Which choice best describes data from the table that support Thornbury's claim?**

- Growth was highest, 15 cm per week, at 14°C, slightly above the 14 cm recorded at 10°C.
- Growth fell steadily with each rise in temperature, from 14 cm per week at 10°C to 4 cm at 22°C.
- Growth was 13 to 15 cm per week from 10°C to 18°C but fell to 4 cm per week at 22°C.
- Growth at 22°C was 4 cm per week, the lowest of the four temperatures in the table.

### How to solve it

The claim has two parts: good growth in cool water, and a sharp drop past 18°C. The evidence must show the three cooler tanks close together and the warmest tank far below them. The third option does both.

- The first option compares two cool tanks. It is **half right**: nothing about the drop.
- The second option **describes the table wrongly**. Growth went up from 14 to 15 before it fell, so it did not fall "with each rise."
- The last option gives **one value**, which cannot show how large the fall was.`
    },
    {
      id: 'eq3-q1',
      type: 'quiz' as const,
      question: `Botanist Renata Okafor-Hale grew tomato seedlings in pots of sterilized soil and added a root fungus to half of the pots. She measured the seedlings on the first day and again after 30 days. Okafor-Hale claims that the fungus speeds up the growth of the seedlings.

**Average seedling height (cm)**

| Group | Day 0 | Day 30 |
|---|---|---|
| Fungus added | 6 | 34 |
| No fungus | 6 | 23 |

Which choice best describes data from the table that support Okafor-Hale's claim?`,
      options: [
        `The seedlings with fungus grew from an average of 6 cm on day 0 to an average of 34 cm on day 30.`,
        `Both groups averaged 6 cm on day 0, and both groups were considerably taller by the end of the study.`,
        `The seedlings without fungus averaged 23 cm on day 30, well above their average of 6 cm on day 0.`,
        `Both groups averaged 6 cm on day 0, but on day 30 the fungus group averaged 34 cm and the other group 23 cm.`
      ],
      correctAnswer: 3,
      explanation: `To show that the fungus speeds growth, the evidence must compare the two groups: they started equal at 6 cm, and the fungus group ended taller, 34 cm to 23 cm. The option about the fungus group alone shows growth, but seedlings grow anyway, so one group cannot show what the fungus added. The option saying both groups were taller is accurate but shows no difference between them.`
    },
    {
      id: 'eq3-q2',
      type: 'quiz' as const,
      question: `Ornithologist Priya Sandoval-Reyes surveyed winter birds in yards with and without bird feeders. She claims that feeders increase the number of species seen in suburban yards but make almost no difference in rural yards, where natural food is plentiful.

**Average bird species seen per yard in January**

| Setting | Yards with feeders | Yards without feeders |
|---|---|---|
| Suburban | 14 | 8 |
| Rural | 17 | 16 |

Which choice best describes data from the table that support Sandoval-Reyes's claim?`,
      options: [
        `Suburban yards with feeders averaged 14 species, while suburban yards without feeders averaged 8.`,
        `Suburban yards averaged 14 species with feeders and 8 without, while rural yards averaged 17 and 16.`,
        `Rural yards with feeders averaged 17 species, the highest average of any group in the survey.`,
        `Yards with feeders averaged 14 species in suburban settings and 17 species in rural settings.`
      ],
      correctAnswer: 1,
      explanation: `The claim has two parts, a clear effect in suburban yards and almost none in rural yards, so the evidence needs all four values: 14 against 8, and 17 against 16. The option with only the suburban numbers is half right; it says nothing about rural yards. The option comparing yards with feeders in the two settings compares suburban with rural, not feeders with no feeders.`
    },
    {
      id: 'eq3-weaken',
      type: 'text' as const,
      content: `### Data that weaken a claim

Some questions ask for data that would **weaken** a claim. 1. State the claim in your own words.
2. Ask what the table **should** show if the claim is true.
3. Look for the row where the table shows something else.

Be careful: on a weaken question, the most tempting wrong option is accurate data that **support** the claim. It feels right because it matches the text.

### Worked example

> A company moved its three offices to a four-day work week. In a memo, a manager claims that the change raised the number of orders each employee processes at every office.

**Average weekly orders processed per employee**

| Office | Before the change | After the change |
|---|---|---|
| Ashby | 118 | 127 |
| Brenner | 104 | 113 |
| Calloway | 122 | 109 |

**Which choice best describes data from the table that weaken the manager's claim?**

- At Ashby, orders per employee rose from 118 before the change to 127 after it.
- At Brenner, orders per employee were 113 after the change, fewer than at Ashby.
- At Calloway, orders per employee fell from 122 before the change to 109 after it.
- At Calloway, orders per employee rose from 109 before the change to 122 after it.

### How to solve it

The claim says orders rose at **every** office. If so, every row should be larger on the right. Calloway is not: 122 fell to 109. One such office is enough to weaken a claim about every office, so the third option is the answer.

- The Ashby option is accurate, but it **supports** the claim.
- The Brenner option is accurate, but it compares two offices, not before and after: **true but not asked**.
- The last option puts Calloway's numbers in the **wrong columns**.

### A claim about cause

When a claim says one thing **caused** a change, look for a group that did not get the cause. If that group changed just as much, the claim is weakened.`
    },
    {
      id: 'eq3-q3',
      type: 'quiz' as const,
      question: `Economist Dario Valmont claimed that the more flavors of jam a seller displays, the more jars shoppers will buy. A student tested the claim at a market stall, recording the results on three days with displays of different sizes.

**Jam sales at a market stall, by size of display**

| Flavors displayed | Shoppers who stopped | Jars sold |
|---|---|---|
| 6 | 90 | 31 |
| 12 | 120 | 28 |
| 24 | 150 | 11 |

Which choice best describes data from the table that weaken Valmont's claim?`,
      options: [
        `Jars sold fell from 31 with 6 flavors displayed to 11 with 24 flavors displayed.`,
        `Shoppers who stopped rose from 90 with 6 flavors displayed to 150 with 24 displayed.`,
        `Jars sold rose from 11 with 6 flavors displayed to 31 with 24 flavors displayed.`,
        `Jars sold with 12 flavors displayed totaled 28, fewer than the 120 shoppers who stopped.`
      ],
      correctAnswer: 0,
      explanation: `The claim predicts that jars sold will rise as the display grows, so data showing sales falling from 31 to 11 weaken it. The option about shoppers who stopped is accurate, but it uses the wrong column: the claim is about jars bought, not about people stopping. The option saying jars sold rose from 11 to 31 reverses the rows and would support the claim.`
    },
    {
      id: 'eq3-q4',
      type: 'quiz' as const,
      question: `A streaming company claimed that a new recommendation feature increased the time its subscribers spend watching. An analyst points out that in March the feature was released only to subscribers in the company's North region, not to those in its South region.

**Average weekly viewing hours per subscriber**

| Region | February | April |
|---|---|---|
| North (feature added) | 9.2 | 10.4 |
| South (no feature) | 9.0 | 10.3 |

Which choice best describes data from the table that weaken the company's claim?`,
      options: [
        `Viewing rose from 9.2 hours in February to 10.4 hours in April in the North, where the feature was added.`,
        `Viewing in April was 10.4 hours in the North, slightly above the 10.3 hours recorded in the South.`,
        `Viewing rose from 9.0 to 10.3 hours in the South, nearly matching the rise from 9.2 to 10.4 in the North.`,
        `Viewing in February was 9.0 hours in the South, slightly below the 9.2 hours recorded in the North.`
      ],
      correctAnswer: 2,
      explanation: `If the feature caused the increase, the region without it should not show the same increase. The South rose by 1.3 hours with no feature, nearly the same as the North's 1.2, which suggests that something else raised viewing in both regions. The option giving only the North's rise supports the claim. The options comparing the two regions within a single month show how close they were at one time, not what changed after the feature was released.`
    }
  ]
}
