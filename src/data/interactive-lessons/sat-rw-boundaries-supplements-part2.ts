export const satRwBoundariesSupplementsPart2Data = {
  topicSlug: 'sat-boundaries-supplements',
  sections: [
    {
      id: 'bs2-openers',
      type: 'text' as const,
      content: `# Boundaries: Commas, Supplements & Unnecessary Punctuation

**Part 2 of 3 — Commas That Belong: Openers and Lists**

### Openers

Many sentences warm up before the main statement: a time or place, a phrase built on an *-ing* verb, or a group of words starting with *although*, *because*, *when*, *if* or *while*. Put **one comma where the opener ends** and the main statement begins.

> In 1858, the first cable was laid.
>
> Hoping to save fuel, the captain chose a shorter route.
>
> Because the ink had faded, the letter could not be read.

To find the spot, look for the subject of the main statement: the person or thing doing the main action (*the captain*, *the letter*). The comma goes right before it.

### Three traps

- **No comma.** The opener runs straight into the main statement.
- **Comma too early.** *Because, the ink had faded* is wrong. Nothing goes after the first word of the opener.
- **Period or semicolon.** Those marks need a complete sentence in front of them. An opener is not one: *Because the ink had faded.* leaves the reader waiting.

On hard items the opener runs two lines and holds commas of its own. The method does not change: find where the main statement starts.

### Worked example

> Although the first telegraph cable across the Atlantic failed after only three weeks of ______ had already shown that a message could cross the ocean in minutes.

- service, it
- service it
- service; it
- service. It

*Although* tells you an opener is running. The main statement starts at *it had already shown*, so the comma goes after *service*: the first option. The second has no boundary at all. The third and fourth treat *Although the first telegraph cable ... failed after only three weeks of service* as a full sentence, and it is not one.`
    },
    {
      id: 'bs2-q1',
      type: 'quiz' as const,
      question: `In the dry valleys of ______ have found bacteria living inside rocks, where a thin layer of stone shields them from wind and ultraviolet light.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [`Antarctica researchers`, `Antarctica, researchers`, `Antarctica, researchers,`, `Antarctica; researchers`],
      correctAnswer: 1,
      explanation: `"In the dry valleys of Antarctica" is an opener that tells where, and the main statement starts at "researchers have found," so one comma goes between them. A second comma after "researchers" separates the subject from its verb. A semicolon needs a complete sentence before it, and the opener is not one.`
    },
    {
      id: 'bs2-q2',
      type: 'quiz' as const,
      question: `Using a camera trap she had built from spare ______ photographed a snow leopard at an altitude where none had been recorded before.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `parts ecologist Dawa Lhamo`,
        `parts, ecologist, Dawa Lhamo,`,
        `parts, ecologist Dawa Lhamo,`,
        `parts, ecologist Dawa Lhamo`
      ],
      correctAnswer: 3,
      explanation: `The opener ends at "parts," so a comma goes there, before the subject of the main statement. "Ecologist" is a label in front of a name, so the name is essential and takes no commas. Any comma after "Lhamo" separates the subject from the verb "photographed," and with no comma after "parts" the opener runs into the main statement.`
    },
    {
      id: 'bs2-series',
      type: 'text' as const,
      content: `### Lists of three or more

Separate the items with commas, including a comma before *and* or *or*. The SAT always uses that last comma.

> The kit holds a compass, a whistle, and a folding map.

Commas do **not** go before the first item, after *and*, or after the last item.

| Wrong | Why |
|---|---|
| The kit holds, a compass, a whistle, and a map. | comma between the verb and the list |
| a compass, a whistle, and, a map | comma after *and* |
| A compass, a whistle, and a map, fit in one pocket. | comma after the last item |

### When items have commas inside them

If any item carries its own comma (a name with a job, a place with a country, a date with a year), commas can no longer show where one item stops. **Semicolons** take over between the items, and every boundary uses one, including the one before *and*.

> The fair was held on May 3, 1924; June 9, 1931; and July 1, 1946.

### Worked example

> The oral history project recorded Ruth Abara, a retired miner; Jun Sato, a ______ and Colm Reyes, a ferry pilot.

- schoolteacher;
- schoolteacher,
- schoolteacher
- schoolteacher:

The semicolon after *miner* is outside the blank, so it is a given: this list divides its people with semicolons. The boundary between Sato and Reyes must match, which is the first option. A comma there would make *a schoolteacher* look like a separate person. No mark runs two people together. A colon introduces a list; it does not divide one.

### Two adjectives

Put a comma between two adjectives only if *and* would fit between them: *a long, cold winter* (long and cold). No comma in *a bright red scarf*, and never one between the last adjective and its noun.`
    },
    {
      id: 'bs2-q3',
      type: 'quiz' as const,
      question: `A healthy tide pool may hold sea ______ within a space no larger than a kitchen sink.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `stars, hermit crabs, and anemones`,
        `stars, hermit crabs, and, anemones`,
        `stars, hermit crabs, and anemones,`,
        `stars hermit crabs and anemones`
      ],
      correctAnswer: 0,
      explanation: `Three simple items take a comma after each of the first two and nothing else. A comma after "and" splits the last item from the list, and a comma after "anemones" cuts the list off from the rest of the sentence for no reason. With no commas at all, the three animals run together.`
    },
    {
      id: 'bs2-q4',
      type: 'quiz' as const,
      question: `When the time capsule was opened, it held a brass key, which no one could ______ a newspaper dated May 3, 1924; and a photograph of the school's first graduating class.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [`identify,`, `identify`, `identify;`, `identify, and`],
      correctAnswer: 2,
      explanation: `The semicolon after "1924" shows that this list divides its items with semicolons, because two items have commas inside them. The boundary after the first item must match. A comma would blur the first item into the second, no mark makes the sentence say no one could identify a newspaper, and "and" does not belong before the second of three items.`
    }
  ]
}
