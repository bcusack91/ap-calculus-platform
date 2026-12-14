export const lessonData = {
  topicSlug: 'act-english-adding-deleting-purpose-foundations-act',
  sections: [
    {
      id: 'eadf1-teach',
      type: 'text' as const,
      content: `# Adding, Deleting & Writer's Purpose: Foundations

**Part 1 of 2 — Should the Writer Add or Delete It?**

Some ACT English questions are not about grammar at all. They ask whether a sentence belongs in a paragraph. The stem says the writer is "considering adding" or "considering deleting" a sentence. Each answer choice is **Yes** or **No** plus a **reason**.

### The paragraph's focus

The **focus** of a paragraph is the one thing it is about. Find it before you read the choices. Ask: what do most of the sentences talk about? Say the focus in a few words, such as "how the town pool works."

### Three checks for any sentence

1. **Is it on the focus?** A sentence can be true and interesting and still be about something else. If it is off the focus, it does not belong.
2. **Does it help the focus?** A sentence belongs if it gives an **example** (one case of the idea), **evidence** (a fact or number that proves a claim), or a **reason** (why something happens).
3. **Does it repeat?** If the paragraph already said the same thing, the sentence adds nothing. Cut it.

### How to answer

**Step 1.** Decide Yes or No with the three checks.

**Step 2.** Cross out the two choices with the wrong word.

**Step 3.** Of the two left, pick the one whose reason is **true** about the sentence.

### Worked example 1

*Our town pool opens on the first of June. Lifeguards watch the water from tall chairs. [My cousin once lost a sandal at the beach.]* The writer is thinking about deleting the bracketed sentence.

**Step 1.** The focus is the town pool. The sandal was lost at a beach, not the pool. The sentence is off the focus, so delete it. The answer starts with **Yes**.

**Step 2.** Cross out both No choices.

**Step 3.** One Yes choice says "because it repeats the opening date." That is false: nothing is repeated. The other says "because it is about a beach, not the town pool." That reason is true. Pick it.

### Worked example 2

*Owls can hunt in the dark. They have very sharp hearing.* The writer is thinking about adding: *A barn owl can hear a mouse moving under the snow.*

**Step 1.** The focus is how owls hunt in the dark. The new sentence is one case of sharp hearing, so it is an **example** that helps. The answer starts with **Yes**.

**Step 2.** Cross out both No choices.

**Step 3.** One Yes choice says "because it explains how owls see at night." The sentence is about hearing, not seeing, so that reason is false. The other says "because it shows how sharp an owl's hearing is." That is true. Pick it.

### The beginner's trap

The trap is choosing Yes because a sentence is **interesting** or **true**. Almost every sentence in these questions is a true fact. The only question is whether it fits the focus. Then check the reason: a choice with the right Yes or No but a false reason is still wrong.`,
    },
    {
      id: 'eadf1-q1',
      type: 'quiz' as const,
      question: `Honeybees tell one another where to find food. A bee that finds flowers flies back to the hive and does a "waggle dance." [Honey can stay safe to eat for thousands of years.] The direction of the dance shows the other bees which way to fly.

The writer is considering deleting the bracketed sentence. Should the sentence be deleted?`,
      options: [
        `No, because it explains how the dance points bees the right way.`,
        `No, because it names a kind of flower that the bees like to visit.`,
        `Yes, because it is about honey, not how bees share directions.`,
        `Yes, because it repeats the description of the waggle dance.`,
      ],
      correctAnswer: 2,
      explanation: `The paragraph is about how bees tell one another where food is, and a fact about how long honey keeps is off that focus, so the sentence should be deleted. It says nothing about the dance's direction and names no flower, so both No reasons are false. It does not repeat the dance either; the right reason is that it changes the subject.`,
    },
    {
      id: 'eadf1-q2',
      type: 'quiz' as const,
      question: `The Fairview Library runs a summer reading program for children. Each child who finishes ten books earns a prize.

The writer is considering adding the following sentence:

Last year's prizes included free swim passes and tickets to a baseball game.

Should the writer make this addition?`,
      options: [
        `Yes, because it shows what prizes the children could earn.`,
        `Yes, because it explains how many books a child has to finish.`,
        `No, because it moves the focus from reading to playing sports.`,
        `No, because it repeats the detail about finishing ten books.`,
      ],
      correctAnswer: 0,
      explanation: `The paragraph mentions "a prize," and the new sentence gives examples of those prizes, so it helps the focus and should be added. The number of books is in the paragraph already, not in this sentence, so the second Yes reason is false. The swim passes and tickets are prizes for reading, so the focus has not moved to sports, and nothing is repeated.`,
    },
    {
      id: 'eadf1-q3',
      type: 'quiz' as const,
      question: `Mount Kelso, at 6,200 feet, is the tallest peak in the state. [No other mountain in the state rises as high.] Each summer, hundreds of hikers try to reach its top.

The writer is considering deleting the bracketed sentence. Should the sentence be kept or deleted?`,
      options: [
        `Kept, because it gives the exact height of the mountain.`,
        `Kept, because it tells how long the climb to the top takes.`,
        `Deleted, because it changes the subject to a new mountain.`,
        `Deleted, because it says again that Kelso is the tallest.`,
      ],
      correctAnswer: 3,
      explanation: `The first sentence already says Kelso is the tallest peak in the state, so "no other mountain rises as high" only repeats it and should be deleted. The height of 6,200 feet comes from the first sentence, and the bracketed sentence never says how long the climb takes. It is still about Kelso, so the reason to delete it is repetition, not a new subject.`,
    },
    {
      id: 'eadf1-q4',
      type: 'quiz' as const,
      question: `Trees along city streets help keep neighborhoods cool in summer. In 2020, the town of Ashby planted 500 trees along its main streets.

The writer is considering adding the following sentence:

On hot afternoons, those streets are now about six degrees cooler than streets without trees.

Should the writer make this addition?`,
      options: [
        `Yes, because it tells readers how many trees the town planted.`,
        `Yes, because it is proof that the trees keep streets cooler.`,
        `No, because it moves the focus from the trees to the weather.`,
        `No, because it repeats the number of trees that were planted.`,
      ],
      correctAnswer: 1,
      explanation: `The first sentence claims that trees keep streets cool, and the six-degree difference is evidence for that claim, so the sentence should be added. The number of trees comes from the sentence already in the paragraph, so the first Yes reason and the second No reason both point to a detail this sentence does not contain. The temperature is the effect of the trees, so the focus stays on them.`,
    },
  ],
}
