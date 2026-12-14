export const lessonData = {
  topicSlug: 'act-reading-passage-genres-foundations-act',
  sections: [
    {
      id: 'rpgf2-teach',
      type: 'text' as const,
      content: `# The Four Passage Types: Foundations

**Part 2 of 2 — Claims, Hypotheses and Tone**

### The main claim

In a **social science** passage, an expert usually argues one big point. That point is the **main claim**. The numbers and examples are there to **support** it. Signal words: *argues*, *contends*, *found that*, *the real reason is*.

Ask: "What does the expert want me to believe?" The claim often comes early, right after the expert pushes back on an **old idea**.

### Worked example 1

> For years, people believed that teenagers skip breakfast because they are lazy. Researcher Paul Mendez disagrees. He asked 600 high school students why they skipped breakfast. Most said their buses came so early that they were not hungry yet. Only a few said they could not be bothered.

The main claim of the passage is that teens skip breakfast mainly because:
- they are too lazy to make it.
- early buses come before they feel hungry.
- they dislike most breakfast foods.
- their schools serve no breakfast.

**Step 1.** The old idea is "lazy." **Step 2.** Mendez "disagrees," so his claim is the new idea. **Step 3.** Most students named early buses, so the second choice is right. "Lazy" is the idea he rejects, and the last two are never mentioned.

### The hypothesis

In a **natural science** passage, a scientist tests an idea. The idea **before** the test is the **hypothesis**. Signal words: *suspected*, *wondered whether*, *predicted*, *to test this*. The hypothesis is a guess; the **result** is what happened. Do not mix them up.

### Tone: how the writer feels

**Tone** is the feeling behind the words. Narrative and humanities passages are often told by "I." Ask: is the feeling **positive, negative or mixed**? Then check the words.

| Clue in the passage | Tone word |
|---|---|
| gentle jokes about yourself | wry, amused |
| warm memories of a person | fond, affectionate |
| calm thinking about the past | reflective |
| thanks or praise | appreciative, grateful |

### Worked example 2

> My first job was washing dishes at my aunt's café. I broke four plates the first week, a personal record I still hold. My aunt never yelled. She just handed me a clean apron each morning, as if the day before had never happened. I think of her every time I start something I am bad at.

The tone of the passage is best described as:
- angry and bitter.
- nervous and afraid.
- wry and grateful.
- cold and distant.

The joke about a "record" is **wry**. Thinking of the aunt warmly is **grateful**. The other choices are negative feelings the writer never shows.

### When the person says it themselves

If a question asks how a person **would describe** their own choice, find their **own words** in quotation marks. The answer is their quote, said in other words.

### The beginner's trap

With tone, watch for a choice with **one right word and one wrong word**. "Wry and bitter" starts well, then fails. Both words must fit.`,
    },
    {
      id: 'rpgf2-q1',
      type: 'quiz' as const,
      question: `Many city leaders believe that new parks make neighborhoods healthier because people exercise in them. Public health researcher Ada Kimura argues that the bigger benefit is less obvious: parks lower stress. She followed 900 adults in four cities for two years. Those who lived within a short walk of a park reported 30 percent fewer days of high stress than those who lived far from one, yet the two groups exercised about the same amount. Kimura admits that people who choose to live near parks may differ in other ways. Still, she says her results point to a benefit that city leaders have overlooked.

The main claim of the passage is that parks help neighborhoods mainly by:`,
      options: [
        `giving residents more places to exercise.`,
        `raising the value of nearby homes.`,
        `lowering the stress of people close by.`,
        `drawing new residents to four cities.`,
      ],
      correctAnswer: 2,
      explanation: `Kimura argues that "the bigger benefit is less obvious: parks lower stress," and her stress numbers support that claim. Exercise is the old idea she pushes back on, and her own data show both groups exercised about the same. Home values are never mentioned, and "four cities" is where she studied, not a benefit of parks.`,
    },
    {
      id: 'rpgf2-q2',
      type: 'quiz' as const,
      question: `Why do some hummingbirds visit red flowers more than blue ones? Biologist Tomás Rivera suspected that the birds were not choosing the color itself. He thought they had simply learned that red flowers in their area held more nectar. To test this idea, he set out feeders of both colors in a meadow, filling the blue feeders with sugar water and leaving the red ones empty. Within three days, most of the hummingbirds were visiting the blue feeders. Rivera notes that the test used feeders, not real flowers, and he plans to repeat it in a garden next summer.

Rivera's hypothesis was that hummingbirds:`,
      options: [
        `visit red flowers because they learned to expect nectar.`,
        `are born with a strong preference for the color red.`,
        `visit blue feeders most once those feeders hold sugar water.`,
        `visit gardens more often than meadows in summer.`,
      ],
      correctAnswer: 0,
      explanation: `The word "suspected" marks the hypothesis: the birds had "learned that red flowers in their area held more nectar." Visiting the blue feeders is the result of the test, not the idea being tested. A built-in preference for red is the idea Rivera doubted, and gardens versus meadows is never compared.`,
    },
    {
      id: 'rpgf2-q3',
      type: 'quiz' as const,
      question: `The summer I was eleven, my uncle decided I would learn to fish. He woke me at four every morning, handed me a cold biscuit, and rowed us to the middle of the lake. I caught nothing for nineteen days straight, a streak I am still oddly proud of. On the twentieth morning I hooked a sunfish about the size of my palm. My uncle looked at it for a long moment, nodded once, and said it was the finest fish he had ever seen. He was a terrible liar. I have loved him for it ever since.

The narrator's tone in the passage is best described as:`,
      options: [
        `bitter and resentful.`,
        `anxious and uncertain.`,
        `proud and quite boastful.`,
        `amused and affectionate.`,
      ],
      correctAnswer: 3,
      explanation: `Joking about being "oddly proud" of catching nothing is amused, and "I have loved him for it ever since" is affectionate. "Proud and boastful" has one word that touches the passage and one that fails, since the narrator brags about nothing real. Bitterness and anxiety are negative feelings the narrator never shows.`,
    },
    {
      id: 'rpgf2-q4',
      type: 'quiz' as const,
      question: `In 1974, the architect Hollis Grant designed a public library with no front doors, only a wide, open archway facing the town square. Some city officials called the plan careless and worried about the winter cold. Grant answered them in a letter to the local paper: "A library should never look like it is keeping anyone out." The town added glass doors behind the archway in 1980, but the arch itself still stands, and residents still call the building "the open library."

Based on Grant's own words, Grant would most likely describe the open archway as:`,
      options: [
        `a cheaper choice than building heavy doors.`,
        `a way to make the library feel welcoming.`,
        `a mistake the town later had to correct.`,
        `a design meant to save heat in winter.`,
      ],
      correctAnswer: 1,
      explanation: `Grant's quoted words say a library "should never look like it is keeping anyone out," which means the archway is meant to welcome people. Calling it a mistake is the officials' view, not Grant's. Saving heat is contradicted by the officials' worry about cold, and cost is never mentioned.`,
    },
  ],
}
