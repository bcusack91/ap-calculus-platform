export const actReadPurposePart1Data = {
  topicSlug: 'act-reading-purpose-tone-view-act',
  sections: [
    {
      id: 'rpt1-purpose',
      type: 'text' as const,
      content: `# Purpose, Tone & Point of View

**Part 1 of 3 — Why the Author Wrote It**

A **purpose** question asks what the author is trying to **do**: "The main purpose of the passage is to…"

### Verb first, then subject

Every purpose choice is a **verb** plus a **subject**, and both halves must be right.

| Verb family | Use it when the passage… |
|---|---|
| explain, describe | informs without taking a side |
| argue, urge | pushes for a position ("should") |
| question, challenge | pushes back on a common belief |
| recount, reflect on | tells a story |

1. Is the author neutral, for something, or against it? That picks the verb.
2. The subject must cover the whole passage, not one sentence.

### Worked example

> Visitors to the Calder Valley often assume its stone walls are leftovers, kept for charm. They are working structures. A dry-stone wall lets wind pass through its gaps, so it stands in gales that flatten fences. Its base shelters lambs in spring storms, and a good wall lasts a century. Wire costs less, the farmer Edda Rowe admits, but she has replaced hers three times.

The main purpose of the passage is to:

- describe the steps used to build a dry-stone wall.
- show that the valley's walls are useful, not just decorative.
- argue that wire fencing ought to be banned in the valley.
- recount one farmer's struggle through a spring storm.

### Reasoning

The passage states what visitors assume and then corrects it: "They are working structures." The rest is evidence of usefulness: the second choice.

- Steps to build a wall: **wrong subject.** No steps are given.
- Ban wire fencing: **too extreme.** No ban is called for.
- One farmer's struggle: **too narrow.**

> The trap: a fitting verb with a subject that matches only one sentence.`
    },
    {
      id: 'rpt1-q1',
      type: 'quiz' as const,
      question: `Honeybees returning to the hive with nectar do not simply unload it. A forager that has found a rich patch of flowers performs a "waggle dance" on the comb, running in a straight line while shaking its body and then circling back. The angle of the run, measured from straight up, matches the angle between the sun and the flowers. The length of the run signals distance: a longer waggle means a longer flight. Other bees follow the dancer closely, touching it with their antennae, and then leave the hive in the direction the dance described.

The main purpose of the passage is to:`,
      options: [
        `argue that honeybees are smarter than other insects.`,
        `describe how nectar is turned into honey in a hive.`,
        `explain how a bee's dance tells others where food is.`,
        `recount a scientist's first study of a honeybee hive.`
      ],
      correctAnswer: 2,
      explanation: `The passage walks through what the dance is and what its angle and length mean, in neutral language, so the verb is "explain" and the subject is the dance as a signal. The choice about turning nectar into honey has a fitting verb but the wrong subject, since honey-making never comes up. No other insects are compared and no scientist appears, so those two choices are unsupported.`
    },
    {
      id: 'rpt1-q2',
      type: 'quiz' as const,
      question: `The town of Merrow plans to close its Saturday bus route in June, citing low ridership. The count is accurate: on an average Saturday, only about ninety people ride. But the council has not asked who those ninety are. Many are teenagers with weekend jobs at the harbor, and many more are older residents who no longer drive and who use the bus to buy groceries. For them the route is not a convenience. Before it votes, the council should ride the nine o'clock bus once and talk to the people on it.

The author's primary purpose is to:`,
      options: [
        `urge the council to reconsider cutting a bus route.`,
        `explain how the town counts the riders on its buses.`,
        `describe a typical Saturday at the Merrow harbor.`,
        `criticize teenagers for depending on public buses.`
      ],
      correctAnswer: 0,
      explanation: `The turn at "But" and the closing "the council should" show an author pushing for something, so the verb must come from the argue family, and the subject is the route the council plans to close. The choices that begin "explain" and "describe" are neutral verbs with subjects the passage barely touches. The author defends the teenagers who ride, so criticizing them is contradicted.`
    },
    {
      id: 'rpt1-detail',
      type: 'text' as const,
      content: `### Why is this detail here?

"The author most likely mentions X in order to…" asks about the detail's **job**, not its content.

**The deletion test.** Cover the detail and ask what the passage loses. Then name the job.

| Job | What it looks like |
|---|---|
| **Example** | a concrete case that backs a general claim |
| **Contrast** | an old price or belief that makes the present stand out |
| **Emphasis** | a number or image that shows how large something is |
| **Concession** | a point for the other side, which the author then answers |

The sentence just before the detail usually states the claim it serves.

### Worked example

> For most of the last century, forecasters could warn a town of a tornado only minutes ahead, if at all. In 1953 a storm struck the city of Harlan Falls with no warning; the sirens sounded after the funnel had passed. Today, radar gives an average warning of about thirteen minutes, enough time for a family to reach a basement.

The author most likely mentions the 1953 storm in order to:

- explain how tornadoes form inside large storms.
- illustrate how little warning towns once received.
- suggest that Harlan Falls was poorly governed.
- prove that modern radar never fails to give a warning.

### Reasoning

Without 1953, "only minutes ahead, if at all" has no concrete case. The job is **example**: the second choice.

- How tornadoes form: **off the topic.**
- Poorly governed: **unsupported.** No one is blamed.
- Radar never fails: **extreme.** An "average" warning is not "never fails".

> The trap: a choice that says what the detail **is** ("gives the date of a storm"), not what it **does**.`
    },
    {
      id: 'rpt1-q3',
      type: 'quiz' as const,
      question: `The painter Ilse Varga spent forty years in the same two rooms above a bakery, and critics have often treated her as a recluse who shut out the world. Her letters suggest otherwise. In a single month of 1962, she wrote to a botanist about the structure of fern leaves, to a sailor about the colors of deep water, and to a nine-year-old neighbor about how to draw a horse's knees. She rarely left her street, but she asked questions of everyone who passed along it.

The author most likely lists the people Varga wrote to in one month in order to:`,
      options: [
        `prove that Varga earned her living mainly by writing letters.`,
        `explain why Varga chose to live above a bakery for so long.`,
        `suggest that critics have read her letters far too closely.`,
        `show that Varga was curious about the world beyond her rooms.`
      ],
      correctAnswer: 3,
      explanation: `The sentence before the list says the letters "suggest otherwise," meaning otherwise than the critics' picture of a recluse, so the list is the example that supports that correction. Nothing says she was paid for letters or explains her choice of rooms, so those choices are unsupported. The passage implies critics overlooked the letters, which makes "read them too closely" the reverse of the point.`
    },
    {
      id: 'rpt1-q4',
      type: 'quiz' as const,
      question: `Planting trees along city streets is expensive. A single young oak, with the cutting of the pavement, the soil, and three years of watering, can cost a city as much as two thousand dollars, and roughly one in five dies anyway. Yet the trees that survive repay the bill many times over. Their shade lowers summer temperatures on a block by several degrees, which cuts the electricity that nearby buildings use for cooling, and their roots absorb storm water that would otherwise flood drains. The planner Okon Bassey calls a mature street tree "the cheapest machine a city owns."

The author most likely mentions the cost of planting a young oak in order to:`,
      options: [
        `argue that cities should stop planting oaks along streets.`,
        `admit a drawback before showing that the benefits outweigh it.`,
        `explain why one in five young street trees fails to survive.`,
        `show that planners disagree about how much trees are worth.`
      ],
      correctAnswer: 1,
      explanation: `The cost comes first and is answered by "Yet the trees that survive repay the bill many times over," the pattern of a concession. Stopping the planting takes the concession for the author's conclusion, which is the reverse of where the passage ends. The passage never gives a reason the trees die, and only one planner is quoted, so no disagreement among planners is shown.`
    }
  ]
}
