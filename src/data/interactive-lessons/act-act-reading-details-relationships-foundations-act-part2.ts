export const lessonData = {
  topicSlug: 'act-reading-details-relationships-foundations-act',
  sections: [
    {
      id: 'rdrf2-relationships',
      type: 'text' as const,
      content: `# Details & Relationships: Foundations

**Part 2 of 2 — Order, Causes and Comparisons**

Some detail questions ask how two facts connect. There are three kinds: **order** (what happened first), **cause** (why something happened) and **comparison** (how two things are alike or different). The answer is still printed in the passage.

### Order of events

A **sequence** question asks which event came first, or what came right after a step. Passages often tell events out of order: they start in the present and then jump back.

Time clues:

- **"Had" verbs**, like "had opened," point to an earlier event.
- **Time words**, like "years before," "after" and "then."

### Worked example 1

> Rosa locked the bakery for the last time. She had opened it thirty years before, right after she finished cooking school.

Which event happened first?

- Rosa locks the bakery.
- Rosa runs the bakery for years.
- Rosa opens the bakery.
- Rosa finishes cooking school.

Put the events on a line: cooking school, then opening ("right after"), then thirty years of work, then locking up today. **Finishing cooking school** came first, even though it is told last.

### Cause and effect

A **cause** is why something happens. An **effect** is what happens because of it.

- After **because** or **due to** comes the cause.
- After **so** or **as a result** comes the effect.

### Worked example 2

> Heavy rain flooded the Elm Street bridge, so the school buses took a longer road. As a result, classes started an hour late.

According to the passage, the buses took a longer road because:

- classes started an hour late.
- the bridge was flooded.
- the drivers were new.
- the longer road was faster.

The word **so** comes right after the cause: the flooded bridge. "Classes started late" is an **effect**. Picking it turns the arrow around.

### Comparisons

A comparison asks how two things are **alike** (both, also) or **different** (unlike, while, but). Make a short list for each thing. For "alike," the answer must be true of **both**. For "different," each side must keep **its own** fact.

### Worked example 3

> Ducks and geese both swim well. Ducks eat mostly plants and insects in the water, while geese graze on grass on land.

One difference is that geese:

- swim well: true of **both**, so not a difference
- eat grass on land: **correct**
- eat insects in water: the duck's fact, **swapped**
- cannot swim: **contradicted**

### The beginner's trap

The choice closest to your search word is not always right. In cause questions, check which way the arrow points. In comparisons, check that each fact belongs to the right side.`
    },
    {
      id: 'rdrf2-q1',
      type: 'quiz' as const,
      question: `In 2015 the town of Brill painted bright yellow stripes across the road outside Brill Elementary School. Before then, many drivers did not notice the school until they were already beside it. Drivers could see the stripes from far away, so they began to slow down before they reached the school. Within a year, the number of near accidents at the crossing fell by half. Other towns in the county soon asked Brill how to paint stripes of their own. The whole project cost the town about four hundred dollars.

According to the passage, drivers began to slow down before the school because:`,
      options: [
        `other towns had asked about the stripes.`,
        `they could see the stripes from far away.`,
        `near accidents at the crossing had fallen.`,
        `the school had hired a crossing guard.`
      ],
      correctAnswer: 1,
      explanation: `The cause comes right before the word "so": drivers could see the stripes from far away. The drop in near accidents is an effect of the slowing, so choosing it turns the arrow around. Other towns asking came even later, and a crossing guard is never mentioned.`
    },
    {
      id: 'rdrf2-q2',
      type: 'quiz' as const,
      question: `Amir set the trophy on the kitchen table, and his little sister clapped. He had joined the swim team only two years earlier, after his doctor told him that swimming would help his weak knee. That first season he finished last in every race, and twice he nearly quit. His coach told him to keep coming to every practice anyway, win or lose. Last summer, though, he had practiced every morning at the lake, and today he had won the city championship.

Which of the following events happened first?`,
      options: [
        `Amir sets the trophy on the table.`,
        `Amir finishes last in every race.`,
        `Amir joins the swim team.`,
        `Amir's doctor suggests swimming.`
      ],
      correctAnswer: 3,
      explanation: `Amir joined the team "after his doctor told him" to swim, so the doctor's advice comes before everything else. Setting down the trophy is told first but happens last, so choosing it follows the order of telling instead of the order of events. Joining the team and losing every race both came after the doctor's advice.`
    },
    {
      id: 'rdrf2-q3',
      type: 'quiz' as const,
      question: `Many people use the names frog and toad as if they meant the same animal, but scientists see clear differences. Frogs and toads are both amphibians, and both lay their eggs in water. Frogs have smooth, wet skin and long back legs, which they use to make high jumps. Toads have dry, bumpy skin and shorter legs, so they usually walk or take small hops. Frogs spend most of their lives near water, while toads can live in drier places such as gardens.

According to the passage, one difference between frogs and toads is that toads:`,
      options: [
        `have dry skin covered in bumps.`,
        `lay their eggs in water.`,
        `have long legs for high jumps.`,
        `stay close to water all their lives.`
      ],
      correctAnswer: 0,
      explanation: `The passage gives toads "dry, bumpy skin" and frogs smooth, wet skin, so that is a real difference. Both animals lay eggs in water, so that choice is a similarity, not a difference. Long legs and staying near water are the frog's facts swapped onto the toad.`
    },
    {
      id: 'rdrf2-q4',
      type: 'quiz' as const,
      question: `Two painters shared a studio in Harbor City in the 1950s. Lena Ward painted huge canvases in bright reds and oranges, and she often worked through the night. Paul Ostrow painted small, quiet pictures in gray and blue, and he worked only in the morning light. Their friends joked that two painters could hardly be less alike. Both painters, however, used the city's fishing boats as their main subject, and both sold their work at the same gallery on Dock Street.

According to the passage, Ward and Ostrow were alike in that both:`,
      options: [
        `used big canvases and bright colors.`,
        `worked mostly in the morning light.`,
        `painted the city's fishing boats.`,
        `worked late through the night.`
      ],
      correctAnswer: 2,
      explanation: `The sentence with "Both" says each painter used the fishing boats as a main subject. Big bright canvases and working through the night are true only of Ward, and the morning light is true only of Ostrow. Each wrong choice is a fact about one painter, not about both.`
    }
  ]
}
