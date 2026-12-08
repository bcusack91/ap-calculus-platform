export const satRwWordsInContextBlanksPart1Data = {
  topicSlug: 'sat-words-in-context-blanks',
  sections: [
    {
      id: 'wb1-method',
      type: 'text' as const,
      content: `# Words in Context: Completing the Text

**Part 1 of 3 — The Method and Definition Clues**

The most common Reading and Writing question gives a short text with a blank and asks: *Which choice completes the text with the most logical and precise word or phrase?* The text always contains a **clue**: other words that tell you what the blank must mean.

### The four-step method

1. **Cover the options.** Wrong options are written to sound right. Do not look yet.
2. **Find the clue.** Ask: what does the text say about the thing the blank describes?
3. **Predict your own word.** A plain word is enough: "simple", "weakened", "doubtful".
4. **Match.** Uncover the options, pick the one closest to your prediction, and reread the sentence with it in place.

### Worked example: the next sentence restates the blank

> The harbor's first lighthouse was a ______ structure. Its keeper described it in an 1851 letter as a lantern nailed to a pole, and it had been built in a single afternoon from timber salvaged from a wrecked barge.
>
> Which choice completes the text with the most logical and precise word or phrase?

- rudimentary
- imposing
- lavish
- obsolete

**Find the clue.** The blank describes the lighthouse. The next sentence says what it was like: a lantern on a pole, built in an afternoon from leftover wood.

**Predict.** "Basic" or "rough".

**Match.** **Rudimentary** means basic and undeveloped. It fits.

### Why the others fail

- **imposing** means grand and impressive: the reverse of a lantern on a pole.
- **lavish** means costly and luxurious: the reverse of salvaged timber.
- **obsolete** means out of date. It sounds right for something old, but the text never says the lighthouse was replaced. It is **not supported**. The clue decides, never the topic.`
    },
    {
      id: 'wb1-q1',
      type: 'quiz' as const,
      question: `The diet of the coyote is remarkably ______. Field biologist Imani Reyes and her team examined samples from coyotes living in desert, farmland, and city parks and identified more than ninety different foods, among them cactus fruit, grasshoppers, rabbits, and discarded pizza.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: ['stable', 'meager', 'diverse', 'selective'],
      correctAnswer: 2,
      explanation: `The second sentence restates the blank: more than ninety different foods, from fruit to insects to pizza. That is a "diverse" diet. "Selective" is the reverse, since an animal that eats almost anything is not choosy. "Meager" means scanty, which ninety foods rules out, and nothing in the text says the diet stays the same over time, so "stable" is not supported.`
    },
    {
      id: 'wb1-q2',
      type: 'quiz' as const,
      question: `Mr. Adeleke's instructions to the print shop's new apprentices were always ______. He never used a sentence where a word would do, and a nod often replaced the word. Yet no apprentice ever left his bench unsure of what to do next.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: ['succinct', 'cryptic', 'cursory', 'tentative'],
      correctAnswer: 0,
      explanation: `There are two clues: the instructions used very few words, and they were always understood. "Succinct" means brief and clear, which matches both. "Cryptic" fits the brevity but means hard to understand, which the last sentence rules out. "Cursory" means hasty and incomplete, yet the apprentices always knew what to do. "Tentative" means hesitant, which nothing in the text suggests.`
    },
    {
      id: 'wb1-define',
      type: 'text' as const,
      content: `### Where definitions hide

Often the text defines the blank for you. Look for these signals right after the blank.

| Signal | What follows it |
|--------|-----------------|
| a colon (:) | an explanation of the words before it |
| a dash (—) | a restatement in other words |
| "that is", "in other words" | the same idea, said more plainly |
| "such as", "for example", "including" | examples: ask what they have in common |

The words after the signal are your clue.

### Worked example: a definition after a colon

> In dry years the seeds of the desert sand verbena remain ______: they lie in the soil without sprouting, sometimes for a decade, until a winter with enough rain arrives.
>
> Which choice completes the text with the most logical and precise word or phrase?

- barren
- dormant
- extinct
- fragile

**Find the clue.** Everything after the colon explains the blank: the seeds lie in the soil, do not sprout, and wait for rain.

**Predict.** "Inactive but alive", or "waiting".

**Match.** **Dormant** means alive but inactive for a time. It fits exactly.

### Why the others fail

- **barren** means unable to produce life. These seeds do sprout once rain comes, so the word is **too strong**.
- **extinct** means gone for good. Also **too strong**: the seeds are waiting, not dead.
- **fragile** means easily damaged. Seeds that last a decade in desert soil are the **reverse**.

### Examples as clues

With "such as" or "including", the blank names what the examples share.

> The expedition carried ______ supplies, such as dried beans, hard biscuit, and salted fish.

Beans, biscuit and salted fish are all foods that keep for a long time. "Long-lasting" or "nonperishable" fits. "Fresh" is the reverse, and "expensive" is not supported: nothing in the list is about cost.`
    },
    {
      id: 'wb1-q3',
      type: 'quiz' as const,
      question: `Many of the objects recovered from the shipwreck were ______ items such as cooking pots, wooden spoons, and a worn leather shoe. Archaeologist Lena Baptiste notes that finds like these reveal more about daily life aboard the ship than its few silver coins do.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: ['ceremonial', 'valuable', 'counterfeit', 'mundane'],
      correctAnswer: 3,
      explanation: `The examples after "such as" are pots, spoons, and a shoe: ordinary things used every day, and the next sentence ties them to "daily life." "Mundane" means ordinary and everyday. "Ceremonial" is the reverse, since it describes objects kept for special occasions. "Valuable" describes the silver coins the items are contrasted with, and nothing suggests any object was fake, so "counterfeit" is not supported.`
    },
    {
      id: 'wb1-q4',
      type: 'quiz' as const,
      question: `Economist Farah Siddiqui describes the town's reliance on its single cannery as ______, that is, as a condition in which one bad season could leave most households without income. For now the cannery is profitable, she notes, but nothing stands behind it.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: ['obsolete', 'precarious', 'detrimental', 'inevitable'],
      correctAnswer: 1,
      explanation: `"That is" introduces a definition: one bad season "could" ruin most households. A situation that is fine now but could collapse is "precarious," meaning insecure. "Detrimental" means harmful, but the cannery is currently profitable; the problem is risk, not present harm. "Inevitable" is too strong, because the text says a collapse could happen, not that it must. "Obsolete" means out of date, which nothing supports.`
    }
  ]
}
