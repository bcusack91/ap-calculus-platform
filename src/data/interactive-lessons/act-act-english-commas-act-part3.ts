export const actEngCommasPart3Data = {
  topicSlug: 'act-english-commas-act',
  sections: [
    {
      id: 'ecm3-core',
      type: 'text' as const,
      content: `# Commas

**Part 3 of 3 — Unnecessary Commas**

On the ACT, the right answer to a comma question is very often the choice with the **fewest commas, or none**. A comma is wrong unless a rule from Parts 1 and 2 calls for it.

### Never split what belongs together

| No single comma between | Wrong | Right |
|------|------|------|
| Subject and verb | *The trees along the river, lose their leaves early.* | *The trees along the river lose their leaves early.* |
| Verb and its object | *The guide explained, that the cave floods.* | *The guide explained that the cave floods.* |

**Long subjects are the trap.** Find the verb and ask "who or what?" The whole answer is the subject, and no single comma may stand between it and the verb.

A **pair** of commas around extra information is still fine: *The trees, which are willows, lose their leaves early.*

### Worked example

> The engineers who designed the town's first water [system, never imagined,] that it would last a century.

Which choice is correct?

- NO CHANGE
- system, never imagined
- system never imagined,
- system never imagined

**Step 1.** Verb: "imagined." Who imagined? "The engineers who designed the town's first water system." That whole phrase is the subject, so no comma after "system."

**Step 2.** Imagined what? "That it would last a century." That clause is the object, so no comma after "imagined."

**Step 3.** Neither comma has a job. The answer is **system never imagined**.

### How to spot it

When one choice has no commas and the others drop a comma in different places, **test the no-comma choice first**. For each comma in the other choices, name its rule. If you cannot, it goes.`
    },
    {
      id: 'ecm3-q1',
      type: 'quiz' as const,
      question: `One of the oldest clocks in the [city, hangs] above the entrance to the train station.

Which choice is correct?`,
      options: [`NO CHANGE`, `city hangs`, `city hangs,`, `city; hangs`],
      correctAnswer: 1,
      explanation: `"One of the oldest clocks in the city" is the whole subject and "hangs" is its verb, so nothing goes between them. The comma after "city" marks a pause a reader might hear, not a rule. A comma after "hangs" separates the verb from the phrase that completes it, and a semicolon needs a complete sentence on each side.`
    },
    {
      id: 'ecm3-q2',
      type: 'quiz' as const,
      question: `The label on the jar [warns that, the] sauce is far hotter than it looks.

Which choice is correct?`,
      options: [`NO CHANGE`, `warns, that the`, `warns that the`, `warns that the,`],
      correctAnswer: 2,
      explanation: `"That the sauce is far hotter than it looks" is what the label warns, the object of the verb, so no comma belongs before or after "that." A comma before "that" splits the verb from its object, and a comma after "that" breaks the clause open. A comma after "the" separates a word from the noun it introduces.`
    },
    {
      id: 'ecm3-more',
      type: 'text' as const,
      content: `### No comma before a preposition

A phrase that starts with a preposition (*of, in, on, at, with, for, from, to, by, over*) and follows the word it describes takes no comma: *a bowl of soup*, *the bridge over the canal*, *known for its cheese*. No comma follows the preposition either. Likewise, never put a comma right after **such as** or **including**. *The shop sells tools such as hammers and saws.*

### No comma after a conjunction

A comma never follows *and, but, or, so, because* or *although* on its own.

- Wrong: *The shop was small, but, it was always busy.*
- Right: *The shop was small, but it was always busy.*

### No comma inside a pair

When "and" or "but" joins just two words, two phrases, or **two verbs with the same subject**, no comma goes before it.

- *Maya sanded the table and painted it blue.* One subject, two verbs: nothing before "and."
- *The report covers costs and delays.* Two objects: nothing before "and."

### Worked example

> The bakery is known [for, its rye bread, and] its long lines on Saturday mornings.

Which choice is correct?

- NO CHANGE
- for its rye bread, and
- for its rye bread and
- for, its rye bread and

**Step 1.** "For" is a preposition, and no comma follows it. That removes the original and the last choice.

**Step 2.** Count what "and" joins: "its rye bread" and "its long lines." Two items make a pair, so no comma goes before "and." The answer is **for its rye bread and**.

### The last check

Before you mark a choice, name the rule for every comma in it: opener, list of three, adjectives that swap, or a pair around extra information. **No rule, no comma.**`
    },
    {
      id: 'ecm3-q3',
      type: 'quiz' as const,
      question: `Hundreds of visitors gather each July to watch the [fireworks, over the harbor,] from the old stone pier.

Which choice is correct?`,
      options: [`NO CHANGE`, `fireworks, over the harbor`, `fireworks over the harbor,`, `fireworks over the harbor`],
      correctAnswer: 3,
      explanation: `"Over the harbor" and "from the old stone pier" are prepositional phrases that follow the words they describe, so no comma comes before either one. The original treats "over the harbor" as extra information, but it tells where the fireworks are. Each one-comma choice still puts a comma in front of a preposition with no rule to support it.`
    },
    {
      id: 'ecm3-q4',
      type: 'quiz' as const,
      question: `The orchard grows apples and pears [but, has never] sold them outside the county.

Which choice is correct?`,
      options: [`NO CHANGE`, `but has, never`, `but has never`, `but, has, never`],
      correctAnswer: 2,
      explanation: `"The orchard" is the only subject, with two verbs, "grows" and "has never sold," joined by "but." That is a pair, so no comma is needed, and a comma never follows a conjunction on its own. The other choices put commas after "but" or inside the verb "has never sold," where nothing can be lifted out.`
    }
  ]
};
