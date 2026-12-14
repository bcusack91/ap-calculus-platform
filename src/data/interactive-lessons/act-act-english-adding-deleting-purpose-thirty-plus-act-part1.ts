export const lessonData = {
  topicSlug: 'act-english-adding-deleting-purpose-thirty-plus-act',
  sections: [
    {
      id: 'eadt1-hidden-jobs',
      type: 'text' as const,
      content: `# Adding, Deleting & Writer's Purpose: 30+

**Part 1 of 3 — Add or Delete: Hidden Jobs and Blurred Focus**

Reminder: decide Yes or No from the paragraph's focus, then keep the one choice whose reason is both true and the actual reason.

### Sentences that look stray but carry a job

The hardest "add" and "keep" answers are sentences that read like side facts but that a later sentence depends on. Before cutting anything, scan the next sentence for words that point back: **it, one, this, that, those, the**, or a technical term.

- A sentence that **introduces what a later word points to** must stay.
- A sentence that **defines a term** most readers would not know must stay.

### Reversed stems

"Should the sentence be deleted?" flips the meaning: **No** means keep. Translate the stem into "keep or cut?" before reading the choices.

### Worked hard example

> [1] Each spring, students at Oster Street School race paper boats down the gutter after the first big rain. [2] They fold the boats from newspaper and launch them at the top of the hill. [3] The winner's name is then engraved on its base.

The writer is considering adding after Sentence 2: *A small brass cup goes to the student whose boat reaches the storm drain first.*

**Reasoning.** "Its base" in Sentence 3 has nothing to point to: a newspaper boat cannot be engraved, and no prize has been mentioned. The cup gives "its" a referent and explains what the winner earns. Answer: **Yes, because it introduces the prize that Sentence 3 refers to.**

**Trap.** The cup reads like a stray detail about a prize, so strong students reject it as drift. Test every candidate against the next sentence before calling it irrelevant.`,
    },
    {
      id: 'eadt1-q1',
      type: 'quiz' as const,
      question: `Potter Lin Achebe fires her bowls in an anagama. [This is a long, tunnel-shaped kiln dug into a hillside, where a wood fire burns for five days straight.] Ash from the fire settles on the bowls and melts into a glaze that no two pieces share.

The writer is considering deleting the bracketed sentence. Should the sentence be deleted?`,
      options: [
        `Yes, because it repeats the claim that each bowl's glaze is unique.`,
        `Yes, because it moves from Achebe's bowls to the history of kilns.`,
        `No, because it defines the anagama and the fire that makes the ash.`,
        `No, because it shows that wood-fired bowls sell for more than others.`,
      ],
      correctAnswer: 2,
      explanation: `The stem asks about deleting, so No means keep, and the sentence should be kept: "anagama" is a term few readers know, and the wood fire it describes is the source of "the fire" and its ash in the next sentence. The sentence makes no claim about glazes being unique, so it repeats nothing, and it describes a kiln rather than giving its history. Nothing in it mentions prices, so the second No reason is false.`,
    },
    {
      id: 'eadt1-q2',
      type: 'quiz' as const,
      question: `[1] On cold spring nights, the Okafor family keeps watch over their cranberry bog. [2] If the temperature drops below freezing, they flood the bog so a coat of ice protects the buds. [3] Most years the bell rings around two in the morning, and everyone is in boots within minutes.

The writer is considering adding the following sentence after Sentence 2:

A thermometer at the edge of the bog is wired to a bell in the farmhouse kitchen.

Should the writer make this addition?`,
      options: [
        `Yes, because it explains why a coat of ice keeps the buds from freezing.`,
        `Yes, because it tells what "the bell" in Sentence 3 refers to.`,
        `No, because it shifts the focus from the bog to the family's equipment.`,
        `No, because it repeats the point that the family watches the bog.`,
      ],
      correctAnswer: 1,
      explanation: `Sentence 3 speaks of "the bell" as if the reader already knows about it, and the new sentence supplies it: a bell wired to a thermometer. The sentence says nothing about how ice protects buds, so the first Yes reason is false. The bell looks like a stray equipment detail, but it is how the family keeps watch, so it does not shift the focus, and it explains how they watch rather than repeating that they do.`,
    },
    {
      id: 'eadt1-blurred-focus',
      type: 'text' as const,
      content: `### Related is not the same as focused

A sentence can share the paragraph's subject and still blur its focus. Read the first sentence for a narrowing signal: **mainly, chiefly, the main reason, one benefit**. If every sentence develops one kind of point, a true point of a different kind does not belong, however closely related.

### Mode mismatch

Match the kind of writing.

- In a first-person account, a general statistic or survey result interrupts.
- In an explanation of how something works, a personal aside interrupts.

### True, but beside the point

Hard choices pair the right Yes or No with a false reason, or the wrong Yes or No with an accurate description of the sentence. Ask two questions of every reason: is it true of the sentence, and is it why the sentence belongs or fails?

### Worked hard example

> Glacial lakes form when a glacier carves a hollow in the rock and then retreats, leaving meltwater behind. Fine rock dust ground up by the ice stays suspended in the water and scatters sunlight. That dust gives many of these lakes their milky turquoise color.

The writer is considering adding: *I still remember how cold the water felt the summer my father first took me there.*

**Reasoning.** The paragraph explains a process in general terms. A personal memory belongs to a different kind of writing, and "there" points to no particular lake. Answer: **No, because it interrupts a general explanation of how the lakes form and get their color.**

**Trap.** "Yes, because it adds a vivid sensory detail" describes the sentence accurately. Vividness is not this paragraph's job, so that reason fails.`,
    },
    {
      id: 'eadt1-q3',
      type: 'quiz' as const,
      question: `The Kestrel Valley grain cooperative was formed mainly to get its members better prices. By selling as one group, its forty farms can bargain with large buyers. They also share a storage silo, so no farmer is forced to sell in a hurry when prices are low.

The writer is considering adding the following sentence:

Members say the monthly meetings have also turned neighbors into close friends.

Should the writer make this addition?`,
      options: [
        `Yes, because it shows one more way the cooperative helps its members.`,
        `Yes, because it explains how the farms bargain with large buyers.`,
        `No, because it repeats the point that the farms sell as one group.`,
        `No, because it strays from the paragraph's focus on better prices.`,
      ],
      correctAnswer: 3,
      explanation: `The first sentence sets the focus with "mainly to get its members better prices," and every sentence after it is about prices: group bargaining and shared storage. Friendship is a real benefit of the same cooperative, but it is a different kind of benefit, so it blurs that focus. The first Yes reason describes the sentence accurately but ignores the focus, and the sentence says nothing about bargaining or selling as a group.`,
    },
    {
      id: 'eadt1-q4',
      type: 'quiz' as const,
      question: `A sourdough starter is a mix of flour and water in which wild yeast and bacteria live. The yeast gives off gas that makes bread rise, and the bacteria make acids that give the bread its sour taste. [My own starter, which I named Gus, has lived on top of my refrigerator since 2019.] To stay active, a starter must be fed fresh flour and water about once a day.

The writer is considering deleting the bracketed sentence. Should the sentence be deleted?`,
      options: [
        `Yes, because it inserts a personal aside into a general explanation.`,
        `Yes, because it contradicts the claim that a starter must be fed daily.`,
        `No, because it gives an example of a place where a starter can be kept.`,
        `No, because it explains why the bacteria give bread its sour taste.`,
      ],
      correctAnswer: 0,
      explanation: `The paragraph explains in general terms what a starter is and how it works, and a personal note about the writer's own starter is a different kind of writing, so it should be deleted. "Where a starter can be kept" describes the sentence accurately, but storage is not the paragraph's point, which is why that No reason fails. The sentence says nothing about feeding or about acids, so the contradiction reason and the other No reason are both false.`,
    },
  ],
}
