export const lessonData = {
  topicSlug: 'act-reading-purpose-tone-view-thirty-plus-act',
  sections: [
    {
      id: 'rptt1-correct',
      type: 'text' as const,
      content: `# Purpose, Tone & Point of View: 30+

**Part 1 of 3 — Purpose When the Passage Pushes Back**

Reminder: a purpose choice is a verb plus a subject, and both must fit the whole passage.

### The corrective passage

Hard purpose items favor passages that open on a familiar account and then revise it. The verbs in the choices are precise.

| Verb | What the author does to the common view |
|---|---|
| **challenge, refute** | rejects it outright |
| **complicate, qualify** | keeps part, adds what it leaves out |
| **reconsider, reassess** | reopens a question thought settled |

Measure how much of the old view **survives**. Nothing survives: challenge. Part survives: complicate or qualify.

### Worked example

> Textbooks credit the Hollin dam with ending the valley's floods after 1931. The dam did stop the spring floods. But the autumn floods, which did most of the damage, kept coming until 1950, when farmers replanted the hillsides that logging crews had cleared. The dam took the credit for both.

The main purpose of the passage is to:
- refute the claim that the dam reduced the flooding.
- explain how engineers designed the Hollin dam.
- qualify the usual account of how the floods ended.
- argue that logging should be banned in the valley.

**Reasoning.** "The dam did stop the spring floods" keeps part of the textbook view, and "But" adds what it omits. That is qualifying: the third choice.
- Refute: **too strong.** The author grants the spring floods.
- Engineers' design: **wrong subject.** No design is described.
- Ban logging: **extreme and unsupported.** Nothing is proposed.

**Trap.** Strong readers spot a disagreement and grab the strongest verb. The reverse also happens: when nothing is left standing, "qualify" is too weak.`
    },
    {
      id: 'rptt1-q1',
      type: 'quiz' as const,
      question: `Histories of the typewriter usually say that it sped up office work and opened offices to women. Both claims hold, up to a point. Typed letters were faster to read, but early machines hid the line being typed, so errors went unnoticed until the page came out, and many firms kept copying contracts by hand until the 1890s. Women did enter offices in large numbers with the machine, yet they were hired mostly as typists, at lower pay than the clerks they replaced, and few rose any further. The typewriter changed who worked in offices more quickly than it changed what they could become there.

The main purpose of the passage is to:`,
      options: [
        `argue that the typewriter slowed office work rather than speeding it.`,
        `explain how the design of early typewriters hid the line being typed.`,
        `complicate a common account of what the typewriter did for offices.`,
        `celebrate the women who first worked as typists in large offices.`
      ],
      correctAnswer: 2,
      explanation: `"Both claims hold, up to a point" keeps part of the usual history, and the rest of the passage adds what it leaves out on each claim, so the author is complicating the account. "Slowed office work" goes too far: the author grants that typed letters were faster. The hidden line is one supporting detail, which makes that choice too narrow, and the women's low pay and blocked careers are reported with concern, not celebration.`
    },
    {
      id: 'rptt1-q2',
      type: 'quiz' as const,
      question: `For a century, guidebooks have repeated that the terraced fields of the Varn Valley were cut by Roman engineers. The story is attractive and has no support. No Roman coin, tile, or road has been found within twenty miles of the terraces. Pollen sealed in the lowest terrace walls comes from crops first grown in the region eight hundred years after the Romans left. The walls are laid in the same pattern that farmers in the nearby villages use today. The guidebooks, it seems, wanted the terraces to be older than they are.

The main purpose of the passage is to:`,
      options: [
        `challenge a popular claim about who built the terraces.`,
        `qualify the guidebooks' account of who built the terraces.`,
        `explain the building methods of the valley's farmers.`,
        `argue that guidebooks should stop citing the Romans.`
      ],
      correctAnswer: 0,
      explanation: `"The story is attractive and has no support," and every later sentence is evidence against it, so nothing of the guidebooks' claim survives: the author challenges it. "Qualify" is too weak, since the author keeps no part of the Roman story. The farmers' building pattern is one piece of evidence, so that choice is too narrow, and the passage makes no recommendation to guidebooks.`
    },
    {
      id: 'rptt1-detail',
      type: 'text' as const,
      content: `### The detail's job in an argument

On hard items a detail usually serves **one side** of a debate, or **limits** a claim. Three moves:

1. Find the claim the detail sits beside, often in the sentence before.
2. Ask **whose** claim it serves. A detail placed after "Critics reply" backs the critics, not the view the passage opened with.
3. Name the job: evidence for one side, a limit ("only twelve patients"), or, in fiction, a **revealing action** that shows what the narrator never states.

### Worked example

> Mayor Tull points to the town's new recycling bins as proof that waste is falling: collections of glass doubled in a year. The sanitation chief, Rosa Imre, is less sure. That same year, the town stopped accepting glass at its landfill, so households that once threw jars away had nowhere else to put them.

The author most likely mentions the landfill change in order to:
- support Tull's claim that the bins reduced waste.
- give a reason the glass figures may mislead.
- explain how the landfill sorts its waste.
- criticize households for wasting glass jars.

**Reasoning.** The detail follows "Imre is less sure" and shows why doubled glass collection need not mean less waste: it may be the same glass, rerouted. The second choice.
- Support Tull: **wrong side.** The detail undercuts him.
- How the landfill sorts: **off the subject.**
- Criticize households: **unsupported.**

**In fiction**, ask what an action shows that no one says: a shopkeeper who runs two blocks after a customer with a dropped receipt is showing care.

**Trap.** Assigning the detail to the side the passage opened with. Its position tells you which side it serves.`
    },
    {
      id: 'rptt1-q3',
      type: 'quiz' as const,
      question: `Gardeners in the Tessel region have long held that the yellow-banded wasp is a pest that ruins their plum harvest. The entomologist Dara Quill disagrees. In a three-year survey, she found that the wasps fed almost entirely on plums that birds had already split open, and that orchards where the wasps had been destroyed lost more fruit, not less, to the caterpillars the wasps normally hunt. Quill does not deny that a wasp on a ripe plum is a nuisance at picking time. She argues that it is a nuisance worth keeping.

The author most likely includes the detail about orchards where the wasps had been destroyed in order to:`,
      options: [
        `support the gardeners' view that the wasps ruin the harvest.`,
        `show that birds do more damage to plums than caterpillars.`,
        `suggest that Quill's survey was too short to be trusted.`,
        `provide evidence that the wasps help protect the orchards.`
      ],
      correctAnswer: 3,
      explanation: `The detail comes after "Quill disagrees" and shows that removing the wasps let caterpillars destroy more fruit, which is evidence that the wasps protect the orchards. Assigning it to the gardeners puts it on the wrong side of the debate. Birds and caterpillars are never compared with each other, and nothing questions the survey's length, so those two choices are unsupported.`
    },
    {
      id: 'rptt1-q4',
      type: 'quiz' as const,
      question: `Mrs. Kettering had taught piano in the same front room for thirty-four years, and she said often that she did not believe in praise; it made students lazy. When Ruth finally played the whole nocturne without stopping, Mrs. Kettering said only, "The left hand was late in the middle," and wrote the next week's assignment in the notebook. Ruth was nearly at the gate when she heard the window open behind her. The old woman was leaning out, holding the notebook. She had forgotten, she said, to add the date. Ruth looked at the page after the window closed. Under the assignment, very small, Mrs. Kettering had drawn a star.

The author most likely includes the detail that Mrs. Kettering drew a star under the assignment in order to:`,
      options: [
        `show that she had forgotten her own rule against giving praise.`,
        `reveal approval that she would not express to Ruth in words.`,
        `suggest that she wanted Ruth to stop taking piano lessons.`,
        `explain how she usually recorded the date of each lesson.`
      ],
      correctAnswer: 1,
      explanation: `Mrs. Kettering refuses spoken praise, then calls Ruth back with an excuse about the date and hides a small star on the page, so the star reveals approval she will not say aloud. "Forgotten her own rule" takes the excuse at face value and misses that the star was drawn on purpose and made "very small." The next week's assignment contradicts any wish for Ruth to quit, and the star has nothing to do with dates.`
    }
  ]
}
