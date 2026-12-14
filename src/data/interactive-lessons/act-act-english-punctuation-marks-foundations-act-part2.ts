export const lessonData = {
  topicSlug: 'act-english-punctuation-marks-foundations-act',
  sections: [
    {
      id: 'epmf2-teach',
      type: 'text' as const,
      content: `# Semicolons, Colons, Dashes & Apostrophes: Foundations

**Part 2 of 2 — Semicolons, Colons and Dashes**

Semicolons, colons and dashes all depend on one idea: the complete sentence.

### The complete sentence

A **complete sentence** has a **subject** (who or what), a **verb** (what they do or are), and makes sense on its own. *The bus left* is complete. *When the bus left* is not: it leaves you waiting for more.

**The period test:** put a period where the mark is. Then read each side alone and ask if it could be its own sentence.

### The semicolon

A **semicolon** (;) joins two complete sentences. Both sides must pass the period test.

- Right: *The rain stopped; we went outside.*
- Wrong: *The rain stopped, we went outside.* A comma alone cannot join two sentences.

**Worked example 1.** *The lights went [out, everyone] reached for a flashlight.*

Choices: NO CHANGE / out everyone / out; and everyone / out; everyone

**Step 1.** Left side: *The lights went out.* Complete.

**Step 2.** Right side: *Everyone reached for a flashlight.* Complete.

**Step 3.** Two complete sentences need a semicolon. A comma is too weak, no mark runs them together, and *and* never comes right after a semicolon. The answer is **out; everyone**.

### The colon

A **colon** (:) points ahead to a list or an explanation. Its one rule: the words **before** it must be a complete sentence.

**Worked example 2.** *The recipe needs only three [things, flour,] sugar, and butter.*

Choices: NO CHANGE / things; flour, / things: flour, / things flour,

**Step 1.** Before the mark: *The recipe needs only three things.* Complete.

**Step 2.** After the mark: a list, not a sentence, so the semicolon is out.

**Step 3.** A complete sentence followed by a list takes a colon. The answer is **things: flour,**.

### No colon after a verb

If the words before the mark stop on a verb such as *is, are* or *include*, or on *such as*, they are not complete. Use no mark at all: *Her favorite colors are blue and green.*

### Dashes come in pairs

A **dash** (—) can fence off extra information in the middle of a sentence. If a dash opens the extra part, a dash must close it.

*My uncle — a pilot for twenty years — flew us home.*

**The lift-out test:** remove the words between the dashes. What is left must be a complete sentence: *My uncle flew us home.*

### The beginner's trap

Putting a colon in front of every list. A list does not earn a colon. A complete sentence before the list does. If the words before the list end on a verb, use no mark.`,
    },
    {
      id: 'epmf2-q1',
      type: 'quiz' as const,
      question: `Our flight was [canceled, we] spent the night on a bench at the airport.

Which choice is correct?`,
      options: [`NO CHANGE`, `canceled we`, `canceled; we`, `canceled; and we`],
      correctAnswer: 2,
      explanation: `"Our flight was canceled" and "we spent the night on a bench at the airport" are both complete sentences, so a semicolon joins them. The comma in the original is too weak to join two sentences, and leaving out every mark runs them together. The word "and" never comes right after a semicolon.`,
    },
    {
      id: 'epmf2-q2',
      type: 'quiz' as const,
      question: `The camp store sells three [snacks, popcorn,] pretzels, and apples.

Which choice is correct?`,
      options: [`NO CHANGE`, `snacks; popcorn,`, `snacks popcorn,`, `snacks: popcorn,`],
      correctAnswer: 3,
      explanation: `"The camp store sells three snacks" is a complete sentence, and the list after it names the snacks, so a colon is correct. The comma makes "three snacks" look like the first item of the list, and no mark runs the list into the sentence. A semicolon needs a complete sentence after it, and a list is not one.`,
    },
    {
      id: 'epmf2-q3',
      type: 'quiz' as const,
      question: `The prizes at this year's science fair [include a] telescope, a microscope, and a gift card.

Which choice is correct?`,
      options: [`NO CHANGE`, `include: a`, `include; a`, `include, a`],
      correctAnswer: 0,
      explanation: `The words before the list end on the verb "include," so they are not a complete sentence and no mark belongs there; the sentence is correct as written. A colon fails the period test, because "The prizes at this year's science fair include" cannot stand alone. A semicolon fails the same test, and a comma cuts the verb off from the list it leads into.`,
    },
    {
      id: 'epmf2-q4',
      type: 'quiz' as const,
      question: `The town's only bridge — a narrow wooden span built by local [farmers, washed] away in the spring flood.

Which choice is correct?`,
      options: [`NO CHANGE`, `farmers — washed`, `farmers; washed`, `farmers (washed`],
      correctAnswer: 1,
      explanation: `A dash after "bridge" opens the extra information, so a dash must close it after "farmers." Lifting out the part between the dashes leaves "The town's only bridge washed away in the spring flood," a complete sentence. The comma does not match the opening dash, the semicolon leaves "washed away in the spring flood" standing alone, and an opening parenthesis closes nothing.`,
    },
  ],
}
