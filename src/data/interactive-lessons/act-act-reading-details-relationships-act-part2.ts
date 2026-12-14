export const actReadDetailsPart2Data = {
  topicSlug: 'act-reading-details-relationships-act',
  sections: [
    {
      id: 'rdr2-sequence',
      type: 'text' as const,
      content: `# Details & Relationships

**Part 2 of 3 — Sequence and Cause**

Passages rarely tell events in the order they happened: a story opens in the present and then looks back. Sequence questions ask "Which of the following events happened first?"

### Time clues

- **"Had" verbs** ("had learned", "had opened") mark an event earlier than the main action.
- **Time phrases:** *years earlier, by then, the summer before.*
- **Ages and dates:** "when she was eight", "in 1962".

### The method

Find each answer choice in the passage and number the events in the order they **happened**, not the order told.

### Worked example

> Lena tightened the last string and handed the violin back to the boy. She had learned the repair trade from her aunt, who had opened the shop the year Lena was born. By the time Lena finished school, her aunt's eyesight was failing, and the shop was hers to run.

Which of the following events occurred first?

- Lena hands the violin back to the boy.
- Lena learns the repair trade from her aunt.
- Lena takes over the running of the shop.
- Lena's aunt opens the repair shop.

### Building the timeline

| Order | Event | Clue |
|------|------|------|
| 1 | Aunt opens the shop | "the year Lena was born" |
| 2 | Lena learns the trade | "had learned" |
| 3 | Lena runs the shop | "by the time Lena finished school" |
| 4 | Lena hands back the violin | the present of the story |

The aunt opening the shop came first.

> The trap: the event told first is often not the earliest. Here the first sentence is the last event on the timeline.`
    },
    {
      id: 'rdr2-q1',
      type: 'quiz' as const,
      question: `Nadia set the trophy on the shelf above her desk, next to the cracked chess clock. She had bought the clock at a yard sale when she was eight, a month after her cousin had first shown her how the pieces moved. For two years she lost every game she played against him. Then, the winter she turned eleven, she had beaten him twice in one afternoon, and he had driven her to her first tournament the following spring. Tonight's trophy was her ninth.

Which of the following events happened first?`,
      options: [
        `Nadia's cousin shows her how the pieces move.`,
        `Nadia buys a chess clock at a yard sale.`,
        `Nadia beats her cousin twice in an afternoon.`,
        `Nadia sets a trophy on the shelf above her desk.`
      ],
      correctAnswer: 0,
      explanation: `The clock was bought "a month after her cousin had first shown her how the pieces moved", so the lesson came before the yard sale. The two wins came years later, at eleven, and the trophy belongs to the present. Choosing the trophy follows the order of telling instead of the order of events, and choosing the clock misses the phrase "a month after".`
    },
    {
      id: 'rdr2-q2',
      type: 'quiz' as const,
      question: `The Orrin Theater shows films today, but it has had several lives. When the current owners bought it in 2008, it had been a furniture warehouse for almost thirty years. Its seats had been torn out in 1979, shortly after the last stage play closed. The building had opened in 1922 as a vaudeville house, and it had switched to stage plays only when vaudeville audiences dwindled in the 1940s. The owners spent three years on repairs before the first film screening.

Which of the following lists the building's uses in order from earliest to latest?`,
      options: [
        `Film theater, warehouse, playhouse, vaudeville house`,
        `Vaudeville house, warehouse, playhouse, film theater`,
        `Playhouse, vaudeville house, warehouse, film theater`,
        `Vaudeville house, playhouse, warehouse, film theater`
      ],
      correctAnswer: 3,
      explanation: `Use the dates: vaudeville from 1922, stage plays from the 1940s, a warehouse from 1979, and films after the 2008 purchase and three years of repairs. The list that starts with the film theater copies the order in which the passage tells the story, which runs backward. The other two lists each swap one pair of neighbors on the timeline.`
    },
    {
      id: 'rdr2-cause',
      type: 'text' as const,
      content: `### Cause and effect

These questions ask why something happened or what it led to: "According to the passage, X occurred because...". The answer is stated; your job is to keep the **direction** straight.

### Signal words

| Signal | What follows it |
|------|------|
| because, since, due to | the **cause** |
| so, therefore, as a result, led to | the **effect** |

Many passages describe a **chain**: each effect becomes the next cause. Sketch it with arrows and answer with the link **just before** the event in the stem.

### Worked example

> In the 1990s, sea otters vanished from the Calder coast. Sea urchins, which otters eat, multiplied quickly as a result. The urchins grazed the kelp forests down to bare rock, and fish that had sheltered in the kelp moved away. Because local fishing boats then caught less, two harbor towns lost their canneries.

According to the passage, the kelp forests were reduced to bare rock because:

- fish that lived in the kelp moved away.
- sea urchins multiplied and grazed them.
- fishing boats took too large a catch.
- harbor towns lost their canneries.

### Following the chain

otters gone → more urchins → kelp eaten → fish leave → smaller catch → canneries close

The link just before "kelp eaten" is the urchins.

| Choice | Verdict |
|------|------|
| Fish moved away | **Reversed.** An effect of losing the kelp. |
| Urchins grazed them | **Correct.** |
| Boats took too much | **Contradicted.** The boats caught less. |
| Canneries lost | **A later effect.** |

> The trap: a **reversed** choice names two things the passage does connect but swaps which came first. A **wrong cause** is an event mentioned nearby that the passage never links to the result.`
    },
    {
      id: 'rdr2-q3',
      type: 'quiz' as const,
      question: `In 1911 the town of Verrill paved its main street with brick. Wagons no longer sank in spring mud, so farmers began bringing produce to town in every season rather than only in summer and fall. With goods arriving year-round, three new grocers opened within two years. The older shops near the river, which had depended on boat traffic, lost customers to the grocers on the brick street, and by 1920 most of the riverfront stood empty.

According to the passage, farmers began bringing produce to town in every season because:`,
      options: [
        `three new grocers had opened on the main street.`,
        `wagons no longer got stuck in mud on the main street.`,
        `the shops near the river had lost their customers.`,
        `boat traffic on the river had come to an end.`
      ],
      correctAnswer: 1,
      explanation: `The second sentence gives the cause before the word "so": wagons no longer sank in spring mud. The new grocers are reversed, since they opened because goods were arriving year-round. The riverfront shops losing customers is a later effect in the chain, and the passage never says boat traffic ended.`
    },
    {
      id: 'rdr2-q4',
      type: 'quiz' as const,
      question: `For years, beekeepers in the Tolland Valley blamed the harsh winter of 2014 for the loss of half their hives. Biologist Renata Kovac was not convinced, because hives in colder valleys nearby had survived the same winter. She found instead that a new road had brought trucks of out-of-state hives through Tolland the previous summer, and that those hives carried a mite the local bees had never met. The mites weakened the Tolland colonies months before the first frost; the cold only finished what the mites had begun.

According to Kovac, the main cause of the hive losses was:`,
      options: [
        `an unusually harsh winter in 2014.`,
        `colder weather in the nearby valleys.`,
        `exhaust from trucks on the new road.`,
        `a mite carried in by out-of-state hives.`
      ],
      correctAnswer: 3,
      explanation: `Kovac "found instead" that visiting hives carried a mite that weakened the colonies before the frost. The harsh winter is the beekeepers' explanation, which she doubted, so it is the wrong cause for a question about her view. The nearby valleys were colder yet kept their hives, and the trucks matter only for what they carried; exhaust is never mentioned.`
    }
  ]
}
