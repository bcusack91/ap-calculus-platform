export const actEngTransOrgPart3Data = {
  topicSlug: 'act-english-transitions-organization-act',
  sections: [
    {
      id: 'eto3-placement',
      type: 'text' as const,
      content: `# Transitions & Organization

**Part 3 of 3 — Sentence and Paragraph Order**

When the sentences of a paragraph carry numbers like [1] and [2], a placement question is coming: "For the sake of logic and cohesion, Sentence 4 should be placed:"

### The method: follow the pointing words

1. In the sentence that might move, find the **pointing words**: pronouns (*it, they, them, this, these*), "the" or "that" plus a noun the reader should already know (*the problem, that plan*), and transitions (*for example, however, then*).
2. Find the sentence that supplies what each one points to. The moving sentence goes **right after it**.
3. Check the other edge: the sentence that follows must still connect.

### Worked example

> [1] Tobias found an old telescope at a yard sale. [2] He spent a month cleaning its lenses and rebuilding the tripod. [3] On the first clear night, he carried it up to the roof. [4] One of them was cracked, so he ordered a replacement. [5] Saturn's rings came into focus, sharp and bright.

Sentence 4 should be placed:

- where it is now.
- after Sentence 1.
- after Sentence 2.
- after Sentence 5.

"Them" needs a plural noun that can crack: the **lenses** in Sentence 2. So Sentence 4 goes **after Sentence 2**. Check the edges: the repair now comes before the trip to the roof, and Sentence 3 runs straight into Sentence 5.

After Sentence 5, "them" would mean Saturn's rings.

### Adding a new sentence

When the writer wants to add a sentence and asks where, use the same method. Also check time: a sentence about planning cannot follow the one where the plan is finished.

### The trap

"Where it is now" is right about as often as any other choice.`
    },
    {
      id: 'eto3-q1',
      type: 'quiz' as const,
      question: `[1] Last fall, city crews planted 400 young oaks along Harbor Street and wrapped each trunk in wire mesh to keep deer away. [2] Volunteers watered the trees every week through the dry winter. [3] By spring, nearly all of the oaks had put out new leaves. [4] The city plans to plant 400 more next fall. [5] That protection worked: not one trunk was chewed all winter.

For the sake of logic and cohesion, Sentence 5 should be placed:`,
      options: [`where it is now.`, `after Sentence 1.`, `after Sentence 2.`, `after Sentence 3.`],
      correctAnswer: 1,
      explanation: `"That protection" points to the wire mesh, and "chewed" points to the deer, both found only in Sentence 1, so Sentence 5 belongs right after it. After Sentence 2, "that protection" would seem to mean the watering, which has nothing to do with chewing. After Sentence 3 or where it is now, the phrase is separated from the mesh by sentences about leaves and future planting.`
    },
    {
      id: 'eto3-q2',
      type: 'quiz' as const,
      question: `[1] Chef Ilya Brandt wanted a tomato that would ripen in his restaurant's cold rooftop garden. [2] He planted twelve varieties in the first summer. [3] The next year he planted only that variety. [4] It now appears on his menu from July to October.

The writer wants to add the following sentence to the paragraph:

Eleven of them rotted on the vine, but a small yellow one from Siberia thrived.

The sentence would most logically be placed after Sentence:`,
      options: [`1`, `2`, `3`, `4`],
      correctAnswer: 1,
      explanation: `"Eleven of them" needs the twelve varieties of Sentence 2, and "that variety" in Sentence 3 needs the yellow tomato, so the new sentence fits between them. After Sentence 1, "them" has no plural noun to point to. After Sentence 3 or 4, "that variety" would come before the reader knows which variety survived.`
    },
    {
      id: 'eto3-order',
      type: 'text' as const,
      content: `### Three patterns of logical order

- **Time:** events in the order they happened.
- **General to specific:** the claim first, then the example or detail.
- **Cause to effect:** the problem first, then the response.

### Putting a whole paragraph in order

"Which sequence of sentences makes the paragraph most logical?" Use two cuts.

1. **Find the opener.** It names the subject in full and has no pointing words. Cross out every choice that starts elsewhere.
2. **Find one pair that must touch**, such as a pronoun and its noun. Cross out choices that split the pair.

### Worked example

> [1] Then she threads the loom, one strand at a time. [2] Only after that can the weaving begin. [3] Amara starts every rug by choosing a pattern. [4] Next she dyes the wool in that pattern's colors.

- 3, 4, 1, 2
- 3, 1, 4, 2
- 1, 3, 4, 2
- 3, 4, 2, 1

The opener is Sentence 3: it names Amara. That removes the choice starting with 1. "That pattern" in Sentence 4 points to Sentence 3, so 4 follows 3, which removes 3, 1, 4, 2. Weaving "begins" last, so Sentence 2 ends the paragraph: **3, 4, 1, 2**.

### Paragraph order

"Paragraph 3 should be placed:" is the same puzzle one size up. Read only the **first and last sentence** of each paragraph and look for the same clues:

- The introduction names the subject in full (*the chemist Lena Ortiz*). Later paragraphs say *Ortiz* or *she*.
- Dates and time words run in order.
- A phrase such as *that first failure* must follow the paragraph that describes the failure.

### The trap

A sentence or paragraph can link well to what comes before it and still break the link to what comes after. Reread the join on each side.`
    },
    {
      id: 'eto3-q3',
      type: 'quiz' as const,
      question: `[1] Next, he sands each board until it is smooth. [2] Only then does he brush on the first coat of varnish. [3] Kofi begins every canoe by cutting thin cedar boards. [4] After that first coat dries, he adds two more.

Which sequence of sentences makes the paragraph most logical?`,
      options: [`1, 3, 2, 4`, `3, 2, 1, 4`, `3, 1, 4, 2`, `3, 1, 2, 4`],
      correctAnswer: 3,
      explanation: `Sentence 3 names Kofi and has no pointing words, so it opens. "Each board" in Sentence 1 follows the boards of Sentence 3, and "that first coat" in Sentence 4 must follow Sentence 2, giving 3, 1, 2, 4. Starting with Sentence 1 puts "he" before Kofi is named. The orders 3, 2, 1, 4 and 3, 1, 4, 2 varnish before sanding or mention "that first coat" before any coat exists.`
    },
    {
      id: 'eto3-q4',
      type: 'quiz' as const,
      question: `[1] Sofia Reyes opened her bicycle repair shop in a rented garage in 2012. For the first year, she was its only mechanic.

[2] That award brought so many customers that she moved to a storefront on Main Street and hired four mechanics.

[3] Today the shop also runs repair classes for teenagers every Saturday.

[4] Word spread slowly until 2015, when a city magazine named her shop the best in the region.

For the sake of logic and cohesion, Paragraph 4 should be placed:`,
      options: [`where it is now.`, `before Paragraph 1.`, `after Paragraph 1.`, `after Paragraph 2.`],
      correctAnswer: 2,
      explanation: `"That award" in Paragraph 2 needs the magazine's award, which only Paragraph 4 describes, so Paragraph 4 must come right before Paragraph 2, which means after Paragraph 1. Where it is now and after Paragraph 2, the award is explained only after "that award" has been used. Before Paragraph 1, "her shop" would appear before Sofia Reyes and the shop are introduced.`
    }
  ]
}
