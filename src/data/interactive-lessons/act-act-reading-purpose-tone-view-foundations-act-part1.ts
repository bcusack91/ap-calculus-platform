export const lessonData = {
  topicSlug: 'act-reading-purpose-tone-view-foundations-act',
  sections: [
    {
      id: 'rptf1-teach',
      type: 'text' as const,
      content: `# Purpose, Tone & Point of View: Foundations

**Part 1 of 2 — Why the Author Wrote It**

Some ACT Reading questions ask **why** the author wrote something. These are **purpose** questions. This part shows you how to answer them one step at a time.

### What "purpose" means

The **purpose** is the job the author wants the writing to do. Most passages do one of three jobs.

| Job | Clues in the passage |
|---|---|
| **Explain** or **describe**: give facts | calm words, no opinion |
| **Argue** or **persuade**: change your mind | "should", "must", "it is time" |
| **Recount** or **tell**: share a story | "I", "that summer", events in order |

### Two halves: verb and subject

Every purpose choice has a **verb** (explain, argue, recount) and a **subject** (what it is about). Both halves must be right.

1. Does the author give facts, push an opinion, or tell a story? That picks the verb.
2. What is the **whole** passage about? That picks the subject.

### Worked example 1

> Sea otters sleep floating on their backs. To keep from drifting apart, they often hold paws or wrap themselves in long strands of kelp, a seaweed rooted to the sea floor.

The main purpose of the passage is to:
- argue that sea otters need more protection.
- explain how sea otters stay in place while sleeping.
- recount a diver's visit to a kelp forest.
- describe how kelp grows on the sea floor.

**Step 1.** There is no "should" and no story, only facts. The verb is explain or describe. **Step 2.** The whole passage is about otters staying put while they sleep. The second choice matches. The last choice has a good verb but the wrong subject: kelp is one detail.

### Why is this detail here?

Another question asks why the author **includes** one detail. A detail has a job too.
- An **example** shows a general claim in action. The claim is often in the sentence just before.
- A **big number** shows how large or how popular something is.

### Worked example 2

> Some birds use tools. The woodpecker finch, for instance, holds a cactus spine in its beak and uses it to poke insects out of holes in tree bark.

The author most likely mentions the woodpecker finch in order to:
- give an example of a bird that uses a tool.
- prove that finches are smarter than woodpeckers.
- explain how cactus plants grow their spines.
- warn that finches damage the bark of trees.

**Step 1.** The sentence before is the claim: "Some birds use tools." **Step 2.** "For instance" brings in one case of it. The first choice is right. No birds are ranked, cactus growth is never explained, and no damage is mentioned.

### The beginner's trap

The trap is a choice with the **right verb and the wrong subject**, or one that says what a detail **is** instead of what it **does**. Check both halves every time.`
    },
    {
      id: 'rptf1-q1',
      type: 'quiz' as const,
      question: `On the night the power went out across our whole block, my neighbor Mr. Petrakis carried his camping lantern down to the front steps and set it on the railing. Within ten minutes, the Huangs from the third floor had joined him with a bag of oranges. Someone brought a radio that ran on batteries. I was eleven, and I had never spoken to most of these people, though we had shared a hallway for years. We stayed out until nearly midnight, trading stories about other blackouts. When the lights came back on, a few people groaned.

The main purpose of the passage is to:`,
      options: [
        `explain why power failures happen in large cities.`,
        `recount an evening when neighbors came together.`,
        `argue that every building should keep a lantern.`,
        `describe the layout of the narrator's building.`
      ],
      correctAnswer: 1,
      explanation: `The passage tells one story in order, with "I" and "that night," so the verb is recount, and the subject is the neighbors gathering in the dark. The passage never says why the power failed, so "explain why power failures happen" has the wrong subject. Nothing says what buildings should do, so the "argue" choice is unsupported, and the building's layout never comes up.`
    },
    {
      id: 'rptf1-q2',
      type: 'quiz' as const,
      question: `Most schools in Dunmore County start classes at 7:30 in the morning. That is too early. Studies of teenagers show that their bodies tend to fall asleep later at night than adults' bodies do, so an early bell leaves many students tired before first period even begins. Districts that moved their start time to 8:30 have seen fewer students arrive late and more students attend every day. Our school board should make the same change before next fall.

The author's primary purpose is to:`,
      options: [
        `describe how teenagers' sleep differs from adults' sleep.`,
        `explain how the county chose its current school schedule.`,
        `recount one student's struggle to reach school on time.`,
        `argue that the school board should start classes later.`
      ],
      correctAnswer: 3,
      explanation: `"That is too early" and "Our school board should make the same change" show the author pushing for something, so the verb is argue. The choice about teenagers' sleep is true but too narrow, because the sleep facts are only evidence for the argument. The passage never says how the schedule was chosen, and it tells no story about one student.`
    },
    {
      id: 'rptf1-q3',
      type: 'quiz' as const,
      question: `In 2015 the public library in Pellston started a summer reading challenge for children. The prize was simple: a paper star on the wall for every book a child finished. That first summer, the stars filled one bulletin board. Last summer, children in the town read more than 9,000 books, and the stars covered three walls and part of the ceiling. The librarian says she has run out of places to put them.

The author most likely includes the number of books children read last summer in order to:`,
      options: [
        `prove that the town's children read more than its adults.`,
        `explain how the librarian chose the prize for the challenge.`,
        `show how popular the reading challenge has become.`,
        `argue that the library should offer bigger prizes.`
      ],
      correctAnswer: 2,
      explanation: `A big number next to the first summer's single bulletin board shows how much the challenge has grown, so its job is to show popularity. Adults are never counted, so "read more than its adults" is unsupported. The number says nothing about how the prize was chosen, and the author never asks for bigger prizes.`
    },
    {
      id: 'rptf1-q4',
      type: 'quiz' as const,
      question: `Many plants protect themselves from hungry animals. Consider the stinging nettle. Its leaves and stems are covered with tiny hollow hairs. When an animal brushes against the plant, the tips of the hairs break off and release a chemical that burns the skin. After one painful sting, most grazing animals learn to leave nettles alone.

The author most likely mentions the stinging nettle in order to:`,
      options: [
        `give an example of a plant that defends itself.`,
        `explain why grazing animals prefer to eat grass.`,
        `warn readers never to touch any wild plant.`,
        `compare the nettle with other plants that sting.`
      ],
      correctAnswer: 0,
      explanation: `The first sentence makes a general claim, that plants protect themselves, and "Consider the stinging nettle" brings in one case of it, so the nettle is an example. Grass is never mentioned, so that choice is off the topic. The passage gives no warning to readers, which makes "never touch any wild plant" extreme, and no other stinging plants are compared.`
    }
  ]
}
