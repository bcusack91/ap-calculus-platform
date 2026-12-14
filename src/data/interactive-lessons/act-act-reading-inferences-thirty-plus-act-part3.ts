export const lessonData = {
  topicSlug: 'act-reading-inferences-thirty-plus-act',
  sections: [
    {
      id: 'rint3-assume',
      type: 'text' as const,
      content: `# Inferences: 30+

**Part 3 of 3 — Assumptions and Patterns**

Reminder: an assumption is the unstated link from evidence to conclusion. Deny a choice; if the argument collapses, it is the assumption.

### The assumptions hard items hide

- **Same yardstick.** A comparison over time assumes the thing was **measured the same way** both times: same rules, same effort, same reporting.
- **Same starting point.** A before-and-after claim about a group assumes the groups **did not already differ**.
- **No other cause.** A "this caused that" claim assumes nothing else that changed explains the result.

The right answer is the **weakest** statement the argument needs. Choices with "all," "every" or "always" usually ask for more than the argument needs.

### Worked example

> A city official argues that the Ward 4 neighborhood became safer from 2015 to 2025. Her evidence: reported burglaries fell from 210 in 2015 to 120 in 2025. "Fewer burglaries means safer homes," she says.

The official's argument assumes that:

- burglary is the most common crime in Ward 4.
- residents reported burglaries about as often in 2025 as in 2015.
- every burglary in Ward 4 was reported to the police.
- other wards saw smaller drops in burglaries.

**Deny the second choice.** If residents in 2025 had stopped reporting break-ins, a fall in **reported** burglaries could hide no real change, and her argument fails. That is the assumption.

**Traps.** "Every burglary was reported" is **too strong**: the argument needs the reporting rate to hold steady, not to be perfect. Deny "most common crime" or "other wards" and the argument survives: **not needed**.`,
    },
    {
      id: 'rint3-q1',
      type: 'quiz' as const,
      question: `Ornithologist Dana Pryce argues that the number of barn owls in Kestrel Valley has doubled since 2000. The valley's farms have changed little in that time, and its woods, barns and hedges stand much as they did. Barn owls hunt mice and voles over open fields and nest in old barns and hollow trees. Her evidence comes from the valley's yearly one-night owl count: in 2000, volunteers recorded 40 owls, and in 2024 they recorded 82. "Twice the owls," she writes, "in a valley that has not grown an acre."

Pryce's argument assumes that:`,
      options: [
        `barn owls in the valley often live longer than 24 years.`,
        `the valley holds more owls than any nearby valley.`,
        `the two counts searched for owls about equally well.`,
        `no owl has ever moved into the valley from somewhere else.`,
      ],
      correctAnswer: 2,
      explanation: `The argument compares two counts, so it needs them to be equally thorough: if 2024 had more volunteers or better listening gear, 82 recorded owls could reflect a better count rather than more owls. "No owl has ever moved in" is not needed, because owls arriving from elsewhere would still raise the valley's total. Owl lifespans and comparisons with other valleys can be denied without touching the argument, so they are outside the text.`,
    },
    {
      id: 'rint3-q2',
      type: 'quiz' as const,
      question: `Principal Ortega argues that the school's new reading program works. In the program's first year, the share of fourth graders reading at grade level rose from 52 percent to 68 percent. Before the program, that figure had sat near 52 percent for three years. The program replaced the old textbook with short books matched to each student's reading level, and teachers now meet with small groups twice a week. "The program is the only thing we changed," she told the school board, "so the program deserves the credit."

Ortega's argument depends on the assumption that:`,
      options: [
        `every fourth grader used the new program every day.`,
        `that year's fourth graders did not start out stronger.`,
        `reading scores matter more than scores in any other subject.`,
        `the school's old reading program had been lowering scores.`,
      ],
      correctAnswer: 1,
      explanation: `The comparison is between two different groups of fourth graders, so the argument needs the new group not to have started out ahead; if it had, the rise could owe nothing to the program. "Every student every day" is too strong, since the program could help even with uneven use. The old program lowering scores and the importance of other subjects can be denied without harming the argument, so they are not needed.`,
    },
    {
      id: 'rint3-pattern',
      type: 'text' as const,
      content: `### Generalizations with an exception

Hard generalization items list several cases, then add **one that seems to break the pattern**. That exception is the key. The right answer is the **broader idea** the exception also fits. The trap is the narrow rule that covers every case but that one.

### Worked example

> In Sallow Marsh, the reed warbler weaves its nest high on tall reeds, above the spring flood line. The coot builds a floating mound of stems that rises and falls with the water, and the grebe anchors a raft of weeds to a sunken branch. The marsh heron nests in willows on the bank, but it abandons any tree whose lower branches a spring flood has reached.

Which generalization is best supported by the passage?

- The marsh birds all build nests that float on the water.
- The marsh birds' nests are placed or built to stay above water.
- Herons nest higher above the water than any other marsh bird.
- Birds that nest in reeds raise more young than other birds.

**Reasoning.** Floating mounds and rafts rise with the water; the warbler and heron nest above it, and the heron leaves trees the flood touched. Every case, the exception included, keeps eggs above water.

**Traps.** "All float" fits two birds and breaks on the warbler and the heron. Heights are given for no bird, and numbers of young are never mentioned: **outside the text**.

### Applying the pattern to a new case

Some stems describe a new case: "...would most likely help a town if the town...". Find the **feature that separated the cases that worked from the case that failed**, then choose the new case with that feature. The trap repeats a detail every case shared, which explains nothing.`,
    },
    {
      id: 'rint3-q3',
      type: 'quiz' as const,
      question: `Plants of the Ochre Basin get rain only in a few weeks of late summer. The barrel cactus stores water in its swollen stem, and the agave stores it in thick, waxy leaves. The mesquite sends a root more than twenty meters down to reach water underground. The sand verbena has thin leaves and a short root; it sprouts after the summer rain, flowers and drops its seeds within a month, and spends the rest of the year as seeds in the soil.

Which generalization is best supported by the passage?`,
      options: [
        `The basin's plants store water in their stems or leaves.`,
        `Plants with deep roots outlast plants that store water.`,
        `Thin-leaved plants cannot survive anywhere in the basin.`,
        `Each plant described has a way through the dry months.`,
      ],
      correctAnswer: 3,
      explanation: `Stored water, a deep root and a life spent as seeds are different methods with one shared result: each plant survives the long dry season. "Store water in stems or leaves" is the narrow rule that fits two plants and breaks on the mesquite and the sand verbena. "Cannot survive" is contradicted by the sand verbena, which returns each year from its seeds, and the passage never compares how long plants last.`,
    },
    {
      id: 'rint3-q4',
      type: 'quiz' as const,
      question: `Agronomist Rhea Kask followed five farming villages for three years after a cold-storage warehouse opened in each. In four of them, farmers who grew berries and soft vegetables began holding their harvest for weeks and selling it after prices rose, and their incomes went up. In the fifth village, farmers grew mainly wheat and dried beans, which keep for months without cooling, and their incomes did not change. All five villages lay about the same distance from a city market.

Based on the passage, a cold-storage warehouse would most likely raise farm incomes in a village whose farmers:`,
      options: [
        `grow crops that spoil soon after the harvest.`,
        `grow grains that keep well without any cooling.`,
        `live a long way from the nearest city market.`,
        `farm more land than the farmers Kask studied.`,
      ],
      correctAnswer: 0,
      explanation: `The four villages that gained grew crops that spoil quickly, and the one that did not grew crops that already keep, so the warehouse helps where cooling lets farmers hold perishable crops. Grains that keep well is reversed: that is the village that gained nothing. Distance from a market cannot separate the cases, since all five were about equally far, and farm size is never mentioned.`,
    },
  ],
}
