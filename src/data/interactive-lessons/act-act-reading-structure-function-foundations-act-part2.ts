export const lessonData = {
  topicSlug: 'act-reading-structure-function-foundations-act',
  sections: [
    {
      id: 'rsff2-parts',
      type: 'text' as const,
      content: `# Text Structure & Function: Foundations

**Part 2 of 2 — What a Part Does and Where a Passage Turns**

### The job of one paragraph

A stem such as "The main function of the second paragraph is to..." asks for that paragraph's **function**, which means its job. The right choice starts with a job verb: **establish**, **describe**, **explain**, **introduce** or **show**.

### The cover-up test

Cover the paragraph with your hand. Ask: what would the reader lose? That loss is the job.

### Worked example 1

> Paragraph 1: Today, Marrow Beach is known for its clean sand.
>
> Paragraph 2: Thirty years ago, the beach was covered in trash, and almost no one swam there.
>
> Paragraph 3: A few neighbors began cleaning it every Saturday, and slowly the whole town joined them.

The main function of the second paragraph is to:

- explain how the neighbors cleaned the beach
- show how bad the beach was before the cleanup
- describe the beach as it looks today
- argue that towns should ban litter

**Step 1.** Cover paragraph 2. Now the reader does not know the beach was ever dirty, so the cleanup means little.

**Step 2.** The loss is "how bad it was before." That is the second choice.

The first and third choices are true, but they describe paragraph 3 and paragraph 1.

### The job of one sentence

Use the same idea for one sentence. Read the sentence just before it and just after it. A **first sentence** often sets up: it names the topic or the starting point. A sentence that begins with **But**, **Yet** or **However** usually turns the passage in a new direction.

### Shifts

A **shift** is the place where a passage changes what it is talking about. The stem says "The passage shifts from...". Find the turn word (but, yet, however) or the time word (now, today, years later). Then name what comes **before** and what comes **after**.

### Worked example 2

> Most people think of deserts as empty. But in spring, after a rare rain, a desert can burst into color. In a few weeks, seeds that waited years in the dry ground sprout, bloom and drop new seeds.

The passage shifts from:

- a spring bloom to a common belief about deserts
- a common belief about deserts to a spring bloom
- a desert at night to a desert during the day
- one kind of desert to a different kind of desert

**Step 1.** Find the turn word: "But."

**Step 2.** Before it: what most people think (deserts are empty). After it: the spring bloom.

**Step 3.** From belief to bloom, in that order: the second choice. The first choice has the same two pieces backward.

### The beginner's trap

Watch for two traps. One is a choice that is true of a **different** paragraph. The other is a shift choice that runs **backward**. Check which part the stem names, and check the order of the two halves.`,
    },
    {
      id: 'rsff2-q1',
      type: 'quiz' as const,
      question: `Paragraph 1: For centuries, sailors told stories of giant squid that could drag ships under the waves. Scientists treated these tales as legends, and for most of the twentieth century no one had seen a living giant squid in the wild.

Paragraph 2: In 2004, a team of researchers lowered a camera on a long line into deep water off the coast of Japan and photographed one grabbing their bait.

Paragraph 3: Since then, giant squid have been filmed several times, and scientists now know they can grow about as long as a school bus.

The main function of the first paragraph is to:`,
      options: [
        `describe the camera that first photographed a live squid`,
        `explain how long a giant squid can grow to be`,
        `establish that the squid was long seen as a legend`,
        `argue that the sailors' old stories were all true`,
      ],
      correctAnswer: 2,
      explanation: `Cover the first paragraph and the reader no longer knows that the squid was treated as a legend, so the photograph in paragraph 2 loses its importance. The camera belongs to paragraph 2 and the squid's length to paragraph 3, so those choices are true of different paragraphs. The passage never says the sailors' stories were all true, so that choice is unsupported.`,
    },
    {
      id: 'rsff2-q2',
      type: 'quiz' as const,
      question: `A river delta begins with mud. Where a river meets the sea, its water slows down, and the sand and mud it was carrying drop to the bottom. Year after year, the mud piles up into low islands. Plants take root on the islands and trap even more mud. Over centuries, the islands join together into a wide, flat plain that fans out into the sea.

The first sentence of the passage mainly serves to:`,
      options: [
        `state what the whole process begins with`,
        `explain why a river slows where it meets the sea`,
        `describe the plain that forms after centuries`,
        `compare river mud with the sand on a beach`,
      ],
      correctAnswer: 0,
      explanation: `The rest of the passage follows mud from the river to a finished plain, so the first sentence names the starting point of that process. Why the river slows is explained in the second sentence, and the plain appears in the last one, so those choices describe other sentences. No beach is ever compared with anything.`,
    },
    {
      id: 'rsff2-q3',
      type: 'quiz' as const,
      question: `For most of his career, the composer Arlo Vance wrote loud, crowded music for full orchestras, with dozens of instruments playing at once. Critics praised its power, and concert halls sold out. Then, at age sixty, Vance lost much of his hearing. His later pieces are quiet and spare, often written for a single violin or a solo piano, with long silences between the notes. Many listeners now consider them his finest work.

The sentence "Then, at age sixty, Vance lost much of his hearing" signals a shift from:`,
      options: [
        `Vance's quiet later music to his loud early music`,
        `the views of critics to the views of other composers`,
        `the history of orchestras to the history of the violin`,
        `Vance's loud early music to his quiet later music`,
      ],
      correctAnswer: 3,
      explanation: `Before the sentence, the passage describes Vance's loud orchestra music; after it, his quiet later pieces. "Quiet later music to his loud early music" has the same two halves in the reverse order. Other composers are never mentioned, and the violin is one detail about the later music, not a history.`,
    },
    {
      id: 'rsff2-q4',
      type: 'quiz' as const,
      question: `Paragraph 1: Every Saturday of my childhood, my father drove me to Gant Pond to fish. We almost never caught anything. He would pour two cups of cocoa from a dented thermos and hand me one, saying mine was the fuller cup, even when I could see it was not.

Paragraph 2: This morning I drove my own son to the pond. The old dock is gone, and a fence now runs along the shore. We caught nothing. I poured the cocoa and handed him the fuller cup.

The passage shifts from:`,
      options: [
        `one recent morning to many mornings in childhood`,
        `repeated childhood trips to one recent morning`,
        `the narrator's view of the father to the father's view`,
        `a busy fishing dock to a quiet house in the city`,
      ],
      correctAnswer: 1,
      explanation: `Paragraph 1 describes trips that happened every Saturday long ago, and paragraph 2 begins "This morning," one recent trip. "One recent morning to many mornings in childhood" has the two halves reversed. The father's own view is never given, and there is no house in the city, so those choices are unsupported.`,
    },
  ],
}
