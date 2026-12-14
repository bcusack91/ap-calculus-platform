export const actReadPacingPart1Data = {
  topicSlug: 'act-reading-pacing-strategy-act',
  sections: [
    {
      id: 'rps1-plan',
      type: 'text' as const,
      content: `# Reading Strategy & Pacing

**Part 1 of 3 — Plan the Forty Minutes**

The Reading section has **36 questions in 40 minutes**: four passages (one may be a pair of short passages), nine questions each. That is **about 10 minutes a passage**: roughly 3 to read and 7 to answer. Check the clock at 10, 20 and 30 minutes.

### Read for structure, not memory

You cannot memorize a passage in 3 minutes, and the passage stays in front of you anyway. Read to learn **where things are**: after each paragraph, note its job in three or four words. That list is your **map**.

### Worked example

> For a century, the town of Orrin cut ice from Lake Vey each winter and shipped it south by rail.
>
> Electric freezers ended the trade in the 1930s. The ice houses emptied, and half the town moved away.
>
> Today Orrin holds an ice-cutting festival each February. Visitors saw blocks by hand, and the old ice house is a museum.

**Map:** 1 = ice trade. 2 = trade ends. 3 = festival now.

The main idea of the passage is that:

- Orrin once shipped lake ice south by rail every winter.
- electric freezers are the reason small towns lose people.
- Orrin's ice trade died but is remembered in a festival.
- the Orrin festival draws visitors who cut ice by hand.

### Using the map

The answer must cover all three stages. Only the third choice does.

The first and last choices are **too narrow**: each covers one paragraph. The freezer choice is **too broad**: the passage is about one town, not small towns in general.

### The trap

Rereading a hard sentence three times on the first read. Note where it is and move on. Come back only if a question asks.`
    },
    {
      id: 'rps1-q1',
      type: 'quiz' as const,
      question: `In the 1950s, the city of Halvern tore out its streetcar lines. Buses were cheaper to run, and planners expected that most families would soon own cars.

For decades the choice looked sensible. Then the roads filled. By the 1990s, a trip across Halvern at rush hour took twice as long as it had by streetcar in 1950.

In 2015 the city opened a light-rail line along one of the old streetcar routes. Ridership passed its ten-year target in the second year, and two more lines are planned.

The main idea of the passage is that Halvern:`,
      options: [
        `removed its streetcars in the 1950s because buses cost less to run.`,
        `gave up rail transit, saw its traffic worsen, and is now rebuilding rail.`,
        `proves that every city should replace its bus routes with rail lines.`,
        `opened a light-rail line that passed its ridership target very early.`
      ],
      correctAnswer: 1,
      explanation: `Map the paragraphs: 1 = streetcars removed, 2 = traffic got worse, 3 = rail returns. The answer has to cover all three stages, and only one choice does. The streetcar choice and the ridership choice are too narrow, each covering a single paragraph. The claim about every city is too broad, since the passage describes one city only.`
    },
    {
      id: 'rps1-q2',
      type: 'quiz' as const,
      question: `Sea otters eat sea urchins, and sea urchins eat kelp. Where otters are common, urchins are few, and kelp grows into tall underwater forests.

In the 1800s, fur hunters removed nearly every otter from the coast near Tarn Bay. Urchins multiplied and grazed the kelp down to bare rock. The fish that had sheltered in the kelp left.

Otters were returned to the bay in 1972. Within twenty years, divers counted far fewer urchins, and both the kelp and the fish had come back.

The main point of the passage is that:`,
      options: [
        `fur hunters removed nearly all of the otters near Tarn Bay.`,
        `kelp forests are the most valuable habitat in the ocean.`,
        `urchins grazed the kelp of Tarn Bay down to bare rock.`,
        `the kelp forest of Tarn Bay depends on its sea otters.`
      ],
      correctAnswer: 3,
      explanation: `Map: 1 = otters protect kelp, 2 = otters gone, kelp gone, 3 = otters back, kelp back. Every paragraph ties the kelp to the otters, so that link is the main point. The hunters and the bare rock are both true, but each is one detail from paragraph 2 (too narrow). The passage never ranks habitats, so "most valuable" is unsupported.`
    },
    {
      id: 'rps1-order',
      type: 'text' as const,
      content: `### Choose your order

The four passages usually come in the same order: literary narrative, social science, humanities, natural science. You may work them in **any order**. Start with the type you read best and leave your slowest for last.

### Located questions first

Inside a passage, first answer the questions that **name a place**: "in the second paragraph", "the last sentence", a quoted phrase. They are quick, and each trip back teaches you more of the passage. Whole-passage questions come last.

The rule for a located question: read **one sentence before and one sentence after** the named spot. The answer is often in the neighbor.

### Worked example

> Mara had practiced the solo every night for a month. On the morning of the concert she set her violin on the kitchen table and stared at it. Her brother asked if she wanted eggs. "It's just a box with strings," she said. He laughed, but her hands were shaking.

Mara's statement "It's just a box with strings" most strongly suggests that she is:

- bored with the violin after a month of practice.
- trying to talk herself out of being nervous.
- making a joke to amuse her brother at breakfast.
- unhappy with the quality of her instrument.

### Reading the neighbors

Alone, the quoted words sound bored or scornful. Before: she stares at the violin. After: "her hands were shaking." She is nervous and is making the violin sound small. The second choice is correct.

"Bored" and "unhappy with the instrument" are **plausible but unsupported**: they fit the quote and nothing else. The joke choice is **contradicted** by the shaking hands.

### The trap

Reading only the quoted words. A choice that fits the quote but clashes with the next sentence is wrong.`
    },
    {
      id: 'rps1-q3',
      type: 'quiz' as const,
      question: `The bus let Tomas off at the end of the gravel road. His grandmother's house looked smaller than he remembered, and the porch needed paint. She came out wiping her hands on her apron. "You're late," she said. Then she pulled him against her so hard that his bag slid off his shoulder.

The grandmother's statement "You're late" most strongly suggests that she:`,
      options: [
        `has been eagerly waiting for Tomas to arrive.`,
        `is angry that Tomas missed an earlier bus.`,
        `thinks Tomas does not care about visiting.`,
        `wants Tomas to start on the chores at once.`
      ],
      correctAnswer: 0,
      explanation: `The sentence after the quote decides it: she hugs him so hard that his bag slides off. Someone who greets a visitor that way has been counting the minutes, so "You're late" shows eagerness. Anger and doubt about whether he cares fit the two quoted words alone but are contradicted by the hug. Chores are never mentioned (unsupported).`
    },
    {
      id: 'rps1-q4',
      type: 'quiz' as const,
      question: `Early mapmakers disliked blank space. When they knew nothing about a region, they filled it with sea monsters, invented mountains, or islands that sailors had only rumored. This habit began to fade in the 1700s, when the mapmaker Odile Brasseur left the interior of a whole continent empty on her charts. To her, a blank said something useful: no one has measured this yet.

In the third sentence, "This habit" refers to the practice of:`,
      options: [
        `leaving unmeasured regions of a map empty.`,
        `measuring a region before drawing it.`,
        `filling unknown regions with invented features.`,
        `copying older maps without checking them.`
      ],
      correctAnswer: 2,
      explanation: `"This" points backward, so read the sentence before: mapmakers filled unknown regions with monsters, invented mountains and rumored islands. That is the habit that faded. Leaving regions empty is what replaced the habit, taken from the words after the phrase (contradicted). Measuring first and copying older maps are not described anywhere in the passage (unsupported).`
    }
  ]
}
