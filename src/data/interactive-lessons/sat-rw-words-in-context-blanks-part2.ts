export const satRwWordsInContextBlanksPart2Data = {
  topicSlug: 'sat-words-in-context-blanks',
  sections: [
    {
      id: 'wb2-contrast',
      type: 'text' as const,
      content: `# Words in Context: Completing the Text

**Part 2 of 3 — Contrast, Cause and Negation Clues**

Sometimes the text does not restate the blank. It tells you what the blank is the opposite of, or what it causes.

### Contrast words

**but, however, although, though, despite, while, whereas, unlike, instead, rather than**

When one of these stands between the clue and the blank, the blank means the **opposite** of the clue. Find the clue, flip it, then predict.

### Worked example: "although"

> Although the two rivers rise within a mile of each other on the same ridge, their courses are ______: one runs north to a cold inland sea, while the other turns south and reaches the ocean two thousand miles away.
>
> Which choice completes the text with the most logical and precise word or phrase?

- parallel
- intermittent
- divergent
- stagnant

**Find the clue.** The rivers start close together. "Although" says the blank goes against that. The colon confirms it: one goes north, the other south.

**Predict.** "Very different", or "moving apart".

**Match.** **Divergent** means moving apart in different directions.

### Why the others fail

- **parallel** is the **reverse**. It follows from "within a mile of each other" only if you skip "Although".
- **intermittent** means stopping and starting. **Not supported**: nothing says either river stops flowing.
- **stagnant** means not flowing. **Not supported**: both rivers travel far.

### "Rather than" and "not so much"

A common hard pattern sets the blank against a stronger word:

> The new measurements served to ______ the theory rather than to overturn it.

"Overturn" is ruled out, so the blank is a milder action. The rest of the text will say what really happened. If the theory survived with limits added, words like **qualify**, **refine**, or **temper** fit. If it survived with something added beside it, **supplement** fits.`
    },
    {
      id: 'wb2-q1',
      type: 'quiz' as const,
      question: `Whereas most songbirds in the valley are ______, nesting wherever shrubs happen to be available, the canyon wren is exacting: it nests only in rock crevices that stay shaded for most of the day.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: ['territorial', 'adaptable', 'migratory', 'selective'],
      correctAnswer: 1,
      explanation: `"Whereas" sets most songbirds against the wren, which is "exacting" about where it nests, and the phrase "wherever shrubs happen to be available" restates the blank. Birds that will nest anywhere are "adaptable." "Selective" is the reverse: it describes the wren. "Territorial" and "migratory" are real words about birds, but the text says nothing about defending areas or seasonal travel.`
    },
    {
      id: 'wb2-q2',
      type: 'quiz' as const,
      question: `When linguist Mateo Arriaga recorded the village's oldest residents, he expected to find that the regional dialect had died out. It had not. The speakers used every one of the old verb forms, but only at home; in shops and offices they switched to the standard language. Arriaga concluded that schooling had served to ______ the dialect rather than to eliminate it, pushing it out of public life and into the kitchen.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: ['eradicate', 'revive', 'standardize', 'confine'],
      correctAnswer: 3,
      explanation: `"Rather than to eliminate it" rules out destruction, and the text says what happened instead: the dialect survives whole but only at home. Restricting something to a smaller space is to "confine" it. "Eradicate" means the same as "eliminate," which the sentence rejects. "Revive" is the reverse of being pushed out of public life. "Standardize" borrows a word from the passage, but the old verb forms are unchanged.`
    },
    {
      id: 'wb2-cause',
      type: 'text' as const,
      content: `### Cause and effect

**because, since, so, therefore, thus, as a result, led to, consequently**

These words link the blank to a cause or a result. Ask what would naturally cause this, or follow from it.

> Because the manuscript's ink had ______ after centuries of sunlight, scholars needed infrared cameras to read it.

The writing could not be read by eye, and sunlight caused it. Predict "faded".

### Negation

**not, no, never, hardly, scarcely, far from, anything but, without, fails to**

A negative word flips the blank, just as a contrast word does. "The climb was far from easy" means the climb was hard.

### Worked example: "anything but"

> Opponents of the city's new bus lanes predicted that the lanes would ruin the main shopping street. Their effect has been anything but ______: in the first year, foot traffic rose by a fifth, and not one shop on the street reported a decline in sales.
>
> Which choice completes the text with the most logical and precise word or phrase?

- beneficial
- deliberate
- detrimental
- conspicuous

**Find the clue.** After the colon: more shoppers, no lost sales. The effect was good.

**Flip it.** "Anything but ______" means "not ______ at all". The effect was good, so the blank is the opposite of good.

**Predict.** "Harmful".

**Match.** **Detrimental** means harmful. "Anything but detrimental" = not harmful at all.

### Why the others fail

- **beneficial** matches the evidence but ignores "anything but". It is the **reverse**.
- **deliberate** means done on purpose. **Not supported.**
- **conspicuous** means easy to notice. A one-fifth rise is easy to notice, so "anything but conspicuous" is **contradicted**.

### Double negatives

Two negatives cancel. Cross out both and read what is left.

| The text says | It means |
|---------------|----------|
| not uncommon | fairly common |
| no one doubted | everyone believed |
| not one shop reported a decline | every shop held steady or grew |`
    },
    {
      id: 'wb2-q3',
      type: 'quiz' as const,
      question: `Decades of heavy irrigation have ______ the valley's aquifer, hydrologist Ana Lucero reports. As a result, wells that once reached water at a depth of 30 feet must now be drilled to 200 feet or more.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: ['depleted', 'replenished', 'contaminated', 'stabilized'],
      correctAnswer: 0,
      explanation: `"As a result" points to the effect: water is now far deeper underground, so irrigation must have used much of it up. "Depleted" means drained or used up. "Replenished" is the reverse, since refilling would bring water closer to the surface. "Contaminated" is about water quality, but the result described is about depth, and "stabilized" cannot explain a drop from 30 feet to 200.`
    },
    {
      id: 'wb2-q4',
      type: 'quiz' as const,
      question: `Historian Yusuf Adeyemi does not deny that the 1840s canal was an engineering achievement. His point is that its economic importance has been exaggerated: within ten years, railroads carried most of the region's freight. Still, he writes, the canal was hardly ______, since the towns founded along its banks remain the largest in the county.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: ['unprecedented', 'influential', 'insignificant', 'controversial'],
      correctAnswer: 2,
      explanation: `"Still" turns back from the claim that the canal's importance was exaggerated, and the "since" clause gives a lasting effect: its towns are still the county's largest. So the canal did matter, and "hardly insignificant" says exactly that. "Influential" matches the evidence but ignores "hardly," which would make the sentence say the canal had little influence. "Unprecedented" and "controversial" are not explained by the size of the towns.`
    }
  ]
}
