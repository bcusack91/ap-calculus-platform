export const actEngPunctPart3Data = {
  topicSlug: 'act-english-punctuation-marks-act',
  sections: [
    {
      id: 'epm3-pairs',
      type: 'text' as const,
      content: `# Semicolons, Colons, Dashes & Apostrophes

**Part 3 of 3 — Dashes, Parentheses & End Marks**

### Pairs must match

Extra information dropped into the middle of a sentence is fenced off on **both** sides, and the two fences must be the **same mark**:

- two commas: *The bridge, built in 1931, still carries trains.*
- two dashes: *The bridge — built in 1931 — still carries trains.*
- two parentheses: *The bridge (built in 1931) still carries trains.*

All three are correct. A mix of two different marks never is.

**The lift-out test:** remove everything between the two marks. What is left must be a complete sentence: *The bridge still carries trains.*

### Spot it from the choices

When the choices offer a comma, a dash and a parenthesis at one spot, look **outside** the brackets. Find the mark that opened the extra information, or the one that will close it, and match it.

### Worked example

> The town's first library — a single room above a hardware [store, opened] in 1902 with only ninety books.

Choices: NO CHANGE / store) opened / store — opened / store opened

1. Scan left: a dash opens the extra information after *library*.
2. Lift-out test: *The town's first library opened in 1902 with only ninety books.* Complete, so the extra information ends after *store*.
3. A dash opened it, so a dash closes it: **store — opened**.

### The single dash

One dash near the end of a sentence works like a colon. After a complete sentence it introduces an explanation or a list: *The crew had one goal — reaching camp before dark.*

### The trap

A lone dash or comma between a subject and its verb. *The bridge near the old mill — still carries trains* is wrong, because nothing was opened and nothing can be lifted out. With no extra information to fence off, use no mark.`,
    },
    {
      id: 'epm3-q1',
      type: 'quiz' as const,
      question: `Marguerite Aldane, the engineer who designed the town's first water [tower — never] saw it completed.

Which choice is correct?`,
      options: [`NO CHANGE`, `tower, never`, `tower never`, `tower) never`],
      correctAnswer: 1,
      explanation: `A comma after "Aldane" opens the extra information, so a comma must close it. Lifting it out leaves "Marguerite Aldane never saw it completed," a complete sentence. The dash and the parenthesis do not match the opening comma, and no mark at all leaves the opening comma without a partner.`,
    },
    {
      id: 'epm3-q2',
      type: 'quiz' as const,
      question: `The narrow road that winds past the old [quarry — floods] every spring.

Which choice is correct?`,
      options: [`NO CHANGE`, `quarry, floods`, `quarry floods`, `quarry; floods`],
      correctAnswer: 2,
      explanation: `No earlier mark opens anything, and "that winds past the old quarry" is needed to say which road is meant. The whole subject is "The narrow road that winds past the old quarry," and its verb is "floods," so no mark goes between them. The dash and the comma each split the subject from its verb, and the semicolon fails the period test on both sides.`,
    },
    {
      id: 'epm3-endmarks',
      type: 'text' as const,
      content: `### End marks

- A **period** ends a statement.
- A **question mark** ends a **direct** question, one that is really being asked: *Where did the river go?*
- An **indirect** question only reports that someone asked. It is a statement, so it ends with a period: *The children asked where the river went.*

Check the word order. In *where the river went*, the subject comes before the verb, as in a statement. In *where did the river go*, the verb *did* comes first, as in a question.

The ACT keeps a calm tone, so an exclamation point is almost never the answer.

### Quotation marks

- Quotation marks come in pairs. If one opens, one must close.
- A **period or comma** at the end of a quotation goes **inside** the closing mark: *"The gates open at nine," the guard said.*

### Spot it from the choices

If the choices differ only in the last mark, decide whether the sentence asks or tells. If they move a period or comma around a quotation mark, put it inside.

### Worked example

> For years, residents have wondered why the fountain in the square has never been turned [on?]

Choices: NO CHANGE / on. / on! / on?"

1. Is anyone asking a question directly? No. The sentence reports what residents wondered.
2. Word order: *the fountain has never been turned on* puts the subject first, as a statement does.
3. A statement ends with a period: **on.**

### The trap

Words such as *why, how* and *whether* make a sentence feel like a question. Ask who is doing the asking. If the sentence only reports the question, it ends with a period. If the writer asks the reader directly, it ends with a question mark.`,
    },
    {
      id: 'epm3-q3',
      type: 'quiz' as const,
      question: `How could a bird that weighs less than a coin cross an entire [ocean. Researchers] spent ten years finding out.

Which choice is correct?`,
      options: [`NO CHANGE`, `ocean, researchers`, `ocean; researchers`, `ocean? Researchers`],
      correctAnswer: 3,
      explanation: `The first sentence asks the reader directly: the verb "could" comes before the subject "a bird," which is question word order. A direct question ends with a question mark. The period and the semicolon both treat it as a statement, and a comma cannot join two complete sentences.`,
    },
    {
      id: 'epm3-q4',
      type: 'quiz' as const,
      question: `The sign on the gate read ["Closed until spring".]

Which choice is correct?`,
      options: [`NO CHANGE`, `"Closed until spring.`, `Closed until spring".`, `"Closed until spring."`],
      correctAnswer: 3,
      explanation: `A period that ends a quotation goes inside the closing quotation mark. The original puts it outside. The other two each drop one quotation mark, and quotation marks must come in pairs.`,
    },
  ],
}
