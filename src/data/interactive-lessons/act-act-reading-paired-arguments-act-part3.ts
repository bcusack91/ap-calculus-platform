export const actReadPairedPart3Data = {
  topicSlug: 'act-reading-paired-arguments-act',
  sections: [
    {
      id: 'rpa3-argument',
      type: 'text' as const,
      content: `# Paired Passages & Arguments

**Part 3 of 3 — Arguments, Facts and Figures**

- **Claim:** what the author wants you to accept.
- **Evidence:** the facts, numbers and examples offered for it.
- **Reasoning:** the link from the evidence to the claim.

Questions ask for the claim, the evidence, or a finding that would **strengthen** or **weaken** the argument. To weaken, attack the link: show the evidence could be true and the claim still false, usually because something else caused the result.

### Fact or opinion

A **fact** can be checked: a measurement, a date, a count. An **opinion** is a judgment. Look for *should, best, too, unfair, deserves*. A number does not make a fact: "40 minutes is far too long" is an opinion.

### Worked example

> The city should keep its libraries open on Sundays. When the Eastgate branch added Sunday hours last year, its visits rose by 18 percent. A library that is closed whenever working people are free is not serving the whole public. Sunday hours are the most sensible use of the library budget.

Which words from the passage state a fact offered as evidence for the author's claim?

- "should keep its libraries open on Sundays"
- "its visits rose by 18 percent"
- "is not serving the whole public"
- "the most sensible use of the library budget"

### Reasoning

The first choice is the **claim**; "should" marks an opinion. The 18 percent rise can be checked in the branch's records: a fact, used as evidence. "Not serving the whole public" is the **reasoning**, a judgment. "Most sensible" is **opinion**.

**To weaken it:** suppose Eastgate's weekday visits fell by the same number. Then Sunday hours only moved visits around.

> Do not ask whether a statement is true. Ask whether it could be checked.`
    },
    {
      id: 'rpa3-q1',
      type: 'quiz' as const,
      question: `Principal Ines Okafor wants Ridley High to begin classes at 8:45 instead of 7:30. Her case rests on a neighboring school, Calder High, which made the same change two years ago. In the year after the change, Calder's first-period absences fell by 40 percent, and its average grade in first-period classes rose from a C-plus to a B-minus. Okafor reasons that teenagers' bodies are not ready for sleep until late evening, so an early bell cuts their sleep short, and tired students skip class or learn little when they come.

Which finding, if true, would most weaken Okafor's argument?`,
      options: [
        `Ridley students say they would like a later start`,
        `Calder's afternoon absences did not change that year`,
        `Calder began phoning parents about absences that year`,
        `Doctors find that most teenagers fall asleep after 11`
      ],
      correctAnswer: 2,
      explanation: `Okafor's evidence is the drop in Calder's absences, and her link is that the later bell caused it. If Calder also began phoning parents about absences that year, the calls could explain the drop, so the evidence no longer points to the start time. The doctors' finding strengthens her reasoning, steady afternoon absences fit her account that the first period was the problem, and what Ridley students would like has no bearing on the cause.`
    },
    {
      id: 'rpa3-q2',
      type: 'quiz' as const,
      question: `The Kessler Bridge, finished in 1931, is the finest thing ever built in this county. Its single steel arch spans 540 feet, and for eleven years it was the longest arch of its kind in the state. The engineer, Ruth Amato, drew the plans at a kitchen table because the county would not give her an office. The bridge now carries four times the traffic it was designed for, and the county plans to replace it with a wider concrete span. That would be a shameful way to treat a masterpiece.

Which statement from the passage is a fact rather than an opinion?`,
      options: [
        `The arch of the bridge spans 540 feet.`,
        `The bridge is the finest thing in the county.`,
        `Replacing the bridge would be shameful.`,
        `The bridge deserves to be called a masterpiece.`
      ],
      correctAnswer: 0,
      explanation: `The length of the arch can be measured, so it is a fact. "Finest," "shameful" and "masterpiece" are judgment words: two readers could look at the same bridge and disagree, and no record could settle it. Choosing one of those mistakes a strongly stated opinion for a fact.`
    },
    {
      id: 'rpa3-figure',
      type: 'text' as const,
      content: `### A table or graph beside a passage

Some passages come with a table or graph. Questions ask you to read a value or to connect the figure to the text.

1. Read the **title, headings and units** before any number.
2. For "according to the table", go to the row and column. Do not answer from the passage.
3. For "does the table support the author's claim", find the claim, find the matching numbers and compare. A figure can **support** a claim, **contradict** it, or **say nothing** about it.

### Worked example

> Beekeeper Ana Rios argues that hives kept near wildflower strips survive winter better than hives near single-crop fields, because the bees store a wider mix of pollen. She tracked her own hives for three winters.

| Winter | Wildflower hives surviving | Single-crop hives surviving |
|---|---|---|
| 1 | 18 of 20 | 13 of 20 |
| 2 | 17 of 20 | 12 of 20 |
| 3 | 19 of 20 | 14 of 20 |

Do the data in the table support Rios's claim that wildflower hives survive winter better?

- Yes, because more wildflower hives survived in each winter
- Yes, because the table shows a wider mix of stored pollen
- No, because survival rose in winter 3 in both groups
- No, because some wildflower hives died in every winter

### Reasoning

The claim compares two groups, so compare across each row: 18 against 13, 17 against 12, 19 against 14. The wildflower hives do better every winter.

- Pollen: the table has no pollen column. **Not in the figure.**
- The rise in winter 3 is **true but beside the point**.
- A few deaths do not undo "better." **Too strict.**

> Answer from what the figure measures. The table supports the survival claim but says nothing about Rios's **reason** for it.`
    },
    {
      id: 'rpa3-q3',
      type: 'quiz' as const,
      question: `Librarian Tomas Reyes argues that the Fenwick Library's new evening hours are reaching people the library used to miss. Since January the library has stayed open until 9 p.m. on weekdays instead of closing at 6. Reyes says that evening visitors are mostly working adults, and that they borrow more per visit than daytime visitors do.

| Time of visit | Visits per week | Items borrowed per week |
|---|---|---|
| 9 a.m. to 1 p.m. | 900 | 1,350 |
| 1 p.m. to 6 p.m. | 1,200 | 1,800 |
| 6 p.m. to 9 p.m. | 500 | 1,500 |

According to the table, how many items were borrowed per visit between 6 p.m. and 9 p.m.?`,
      options: [`1.5`, `3`, `5`, `1,500`],
      correctAnswer: 1,
      explanation: `Use the evening row: 1,500 items in 500 visits is 3 items per visit. The value 1.5 is the rate in either daytime row (1,350 ÷ 900 and 1,800 ÷ 1,200), which is the wrong row. 1,500 is the total borrowed, not the amount per visit, and 5 comes from misreading the visit count.`
    },
    {
      id: 'rpa3-q4',
      type: 'quiz' as const,
      question: `Marine biologist Keola Tan argues that the kelp forest off Pine Point is recovering because sea otters have returned. Otters eat sea urchins, and urchins eat kelp; with no otters, Tan says, urchins grazed the kelp down to bare rock. Otters were first seen again at Pine Point in 2012.

A bar graph accompanies the passage. For each of four survey years it shows two bars: urchins counted per square meter and kelp plants counted per square meter. In 2010: 12 urchins and 1 kelp plant. In 2014: 8 urchins and 3 kelp plants. In 2018: 3 urchins and 7 kelp plants. In 2022: 2 urchins and 9 kelp plants.

Does the graph support Tan's explanation of the kelp's recovery?`,
      options: [
        `Yes, because it shows otter numbers rising after 2012`,
        `No, because urchins were still present in 2022`,
        `Yes, because kelp rose as urchins fell after 2012`,
        `No, because kelp and urchins moved in opposite ways`
      ],
      correctAnswer: 2,
      explanation: `Tan's account predicts that once otters returned in 2012, urchins would fall and kelp would rise, and the bars show exactly that: urchins 12, 8, 3, 2 and kelp 1, 3, 7, 9. The graph has no bars for otters, so "otter numbers rising" cites something not in the figure. A few remaining urchins do not contradict the account, and the opposite movement of kelp and urchins is what the account expects, not evidence against it.`
    }
  ]
}
