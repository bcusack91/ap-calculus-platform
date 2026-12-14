export const lessonData = {
  topicSlug: 'act-english-adding-deleting-purpose-thirty-plus-act',
  sections: [
    {
      id: 'eadt3-phrase-goals',
      type: 'text' as const,
      content: `# Adding, Deleting & Writer's Purpose: 30+

**Part 3 of 3 — Meeting a Stated Goal**

Reminder: the goal is in the stem. Every choice is grammatical and true; only one does exactly what the stem asks.

### Read the goal word by word

- **Count the parts.** "Both the danger and her familiarity" has two parts. A choice that nails one part and ignores the other is the most common wrong answer at this level.
- **Name the exact quality.** "Unsafe" is not "old"; "slow and difficult" is not "impressive." Strong students pick a vivid choice that shows a neighboring quality.
- **Show beats tell.** A choice that shows the quality through a concrete effect beats one that only names it.
- **Length is not vividness.** A long, detailed choice about the wrong quality is still wrong.

### Worked hard example

> The night market on Calle Ruda [gets busy].

Which choice best conveys both how crowded the market becomes and how late it stays open?

- NO CHANGE
- fills shoulder to shoulder long after midnight
- stays open until two in the morning on weekends
- draws hundreds of shoppers from across the city

**Reasoning.** Two parts: crowded and late. "Shoulder to shoulder" shows crowded, and "long after midnight" shows late. Two in the morning covers only late. Hundreds of shoppers from across the city tells how many come, not how packed it gets or how late. The original covers neither part specifically. Answer: **fills shoulder to shoulder long after midnight**.

**Trap.** "Until two in the morning" is the most exact detail, so it feels strongest. Precision on one half does not meet a two-part goal.`,
    },
    {
      id: 'eadt3-q1',
      type: 'quiz' as const,
      question: `The ferry to Cray Island [leaves on a set schedule].

The writer wants to emphasize both how seldom the ferry runs and how much the islanders depend on it. Which choice best accomplishes that goal?`,
      options: [
        `NO CHANGE`,
        `runs only on Tuesdays and carries nearly all of the islanders' food`,
        `carries all of the food, mail, and medicine that the islanders receive`,
        `makes only a single crossing each week, and the trip takes three hours`,
      ],
      correctAnswer: 1,
      explanation: `The goal has two parts, and "only on Tuesdays" shows how seldom the ferry runs while "nearly all of the islanders' food" shows their dependence. The food, mail, and medicine choice shows dependence only, and the single weekly crossing shows rarity only, so each meets half the goal. The original says nothing specific about either part.`,
    },
    {
      id: 'eadt3-q2',
      type: 'quiz' as const,
      question: `By the time the county replaced it, the old footbridge over Mill Creek [was in poor shape].

Which choice most clearly shows that the bridge had become unsafe to cross?`,
      options: [
        `NO CHANGE`,
        `had peeling paint and a sign too worn for anyone to read`,
        `sagged at its center, where three planks had fallen out`,
        `was the oldest crossing along the full length of the creek`,
      ],
      correctAnswer: 2,
      explanation: `A sagging center with missing planks shows a real danger to anyone crossing, which is the exact quality the stem names. Peeling paint and a worn sign are vivid but show neglect, not danger, and being the oldest crossing shows age, the neighboring-quality trap. "Poor shape" only tells, and vaguely.`,
    },
    {
      id: 'eadt3-whole-essay',
      type: 'text' as const,
      content: `### Whole-essay goals: the three-step test

"Suppose the writer's primary purpose had been to... Would the essay accomplish that purpose?"

1. **Split the goal into parts:** describe X *and* trace Y; argue that *every* town should.
2. **Summarize what the essay did** in one line, using only the stem.
3. **Check every part.** Missing any part means No.

### The twists

- **Inform versus argue.** An argument says what someone should do or believe. An essay that only reports one case, even a favorable one, does not argue. Mentioning objections does not stop an essay from arguing.
- **Facts can persuade.** An essay full of data that ends by urging action does persuade. Do not answer No just because it also informs.
- **Scope traps.** If the goal is about one thing, "No, because it covers only one" is a false reason.
- **True but not enough.** "Yes, because it explains how the instrument is built" may be true of the essay and still meet only half the goal.

### Worked hard example

> An essay reports that the Pell County library stopped charging late fees in 2021, that returns of overdue books then rose by 40 percent, and that some staff worried about the lost revenue.

Suppose the writer's purpose had been to argue that all libraries should drop late fees. Would the essay accomplish that purpose?

**Reasoning.** The goal has two parts: an argument, about all libraries. The essay reports one library's results and one worry, and never claims anyone else should follow. Answer: **No, because it reports one library's experience without urging others to act.**

**Trap.** "Yes, because returns rose by 40 percent" is true of the essay and sounds like support. A favorable fact about one library is not an argument about all of them.`,
    },
    {
      id: 'eadt3-q3',
      type: 'quiz' as const,
      question: `Suppose the writer's goal had been to write an essay convincing readers to take up birdwatching. The essay describes the writer's first sighting of a scarlet tanager, explains that beginners need only an inexpensive pair of binoculars and a field guide borrowed from the library, cites a study linking time outdoors with lower stress, and ends by inviting readers to a Saturday morning walk at Fenn Marsh.

Would the essay accomplish the writer's goal?`,
      options: [
        `Yes, because it gives reasons to start the hobby, then invites readers to try it.`,
        `Yes, because it describes the color and song of the scarlet tanager in detail.`,
        `No, because one personal story about a single sighting cannot persuade readers.`,
        `No, because it covers birdwatching at a single marsh rather than across the country.`,
      ],
      correctAnswer: 0,
      explanation: `The essay gives reasons to start (low cost, lower stress) and ends with an invitation, so it persuades and meets the goal. The second Yes reason misdescribes the essay, which mentions the sighting but never details the bird's color or song. A personal story can serve an argument, so the first No reason is false, and the goal is about taking up birdwatching, not covering the whole country, so the scope reason fails too.`,
    },
    {
      id: 'eadt3-q4',
      type: 'quiz' as const,
      question: `An essay describes in detail how the city of Harlow cleared its streets after the blizzard of 2021: the plows it borrowed from nearby towns, the parking ban on main roads, and the volunteers who shoveled out older residents. It mentions that the neighboring city of Dunmore was buried by the same storm.

Suppose the writer's primary purpose had been to compare how two cities responded to the same storm. Would the essay accomplish that purpose?`,
      options: [
        `Yes, because it shows in detail how Harlow cleared its streets after the storm.`,
        `Yes, because it notes that Dunmore was buried by the same heavy snowfall.`,
        `No, because it covers a single storm instead of several winters of storms.`,
        `No, because it never describes how Dunmore responded to the same storm.`,
      ],
      correctAnswer: 3,
      explanation: `A comparison needs both cities' responses, and the essay gives only Harlow's; Dunmore appears only as another place that got snow, so the answer is No. The first Yes reason is true of the essay but covers half the goal, and mentioning Dunmore's snowfall is not describing its response. The goal itself names one storm, so the single-storm reason is a scope trap.`,
    },
  ],
}
