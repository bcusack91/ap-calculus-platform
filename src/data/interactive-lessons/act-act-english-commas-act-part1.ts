export const actEngCommasPart1Data = {
  topicSlug: 'act-english-commas-act',
  sections: [
    {
      id: 'ecm1-intro',
      type: 'text' as const,
      content: `# Commas

**Part 1 of 3 — Openers, Lists & Adjectives**

Commas are the most tested punctuation mark in ACT English. You can spot a comma question from the choices: the **words stay the same and only the commas move**. Do not answer by ear. Ask what job each comma does; a comma with no job is wrong.

### Rule 1: a comma after an opener

Anything that comes **before the subject of the main clause** is an opener, and one comma follows it.

| Opener | Example |
|------|------|
| One word | *However, the trail was closed.* |
| Phrase | *After a long climb, we reached the ridge.* |
| -ing or -ed phrase | *Hoping for rain, the farmers waited.* |
| Dependent clause | *When the bell rang, the hall filled.* |

**Method:** find the main clause's subject and verb. The comma goes just before that subject and nowhere else.

### Worked example

> Before the first snowfall of the [year the park's rangers] close the upper road.

Which choice is correct?

- NO CHANGE
- year, the park's rangers
- year, the park's rangers,
- year the park's rangers,

**Step 1.** Main clause: "the park's rangers close the upper road." Subject *rangers*, verb *close*.

**Step 2.** Everything before it ("Before the first snowfall of the year") is the opener, so one comma goes after "year."

**Step 3.** A comma after "rangers" would split the subject from its verb. The answer is **year, the park's rangers**.

### The trap

The comma goes at the **end of the whole opener**, not partway through it. When the same clause comes last, it usually takes no comma: *The hall filled when the bell rang.*`
    },
    {
      id: 'ecm1-q1',
      type: 'quiz' as const,
      question: `Trained as a chemist in [Lisbon Inês Duarte,] spent most of her career restoring old paintings.

Which choice is correct?`,
      options: [`NO CHANGE`, `Lisbon, Inês Duarte`, `Lisbon, Inês Duarte,`, `Lisbon Inês Duarte`],
      correctAnswer: 1,
      explanation: `The main clause is "Inês Duarte spent most of her career restoring old paintings," so "Trained as a chemist in Lisbon" is an opener and takes one comma after "Lisbon." Any comma after "Duarte" splits the subject from its verb "spent," which rules out the original and the two-comma choice. Leaving out every comma runs the opener straight into the subject.`
    },
    {
      id: 'ecm1-q2',
      type: 'quiz' as const,
      question: `Although the ferry runs only twice a [day, most islanders] say they never feel cut off.

Which choice is correct?`,
      options: [`NO CHANGE`, `day most islanders,`, `day; most islanders`, `day, most islanders,`],
      correctAnswer: 0,
      explanation: `"Although the ferry runs only twice a day" is a dependent clause used as an opener, so a single comma after "day" is right and the sentence needs no change. A comma after "islanders" would separate the subject from its verb "say." A semicolon needs a complete sentence on each side, and the "Although" clause cannot stand alone.`
    },
    {
      id: 'ecm1-lists',
      type: 'text' as const,
      content: `### Rule 2: commas in a list of three or more

Put a comma after every item except the last, including before "and." The items may be words, phrases or verbs:

*The crew patched the roof, replaced two windows, and painted the porch.*

Two checks:

- **No comma after "and," and none after the last item.**
- **Two items are a pair, not a list.** A pair joined by "and" takes no comma: *She packed a map and a compass.*

### Worked example: a list

> The workshop teaches students to measure [carefully, cut cleanly and,] sand with the grain.

- NO CHANGE
- carefully, cut cleanly, and
- carefully cut cleanly, and
- carefully, cut cleanly, and,

**Count the items:** measure carefully, cut cleanly, sand with the grain. Three items, so a comma follows the first two and nothing follows "and." The answer is **carefully, cut cleanly, and**.

### Rule 3: a comma between adjectives that swap

Two adjectives before a noun take a comma only if you can **reverse them** or put **"and"** between them.

| Phrase | Swap test | Comma? |
|------|------|------|
| *a quiet, narrow street* | "a narrow, quiet street" works | Yes |
| *a bright red scarf* | "a red bright scarf" fails | No |

No comma goes between the last adjective and the noun.

### Worked example: adjectives

> Lena carried the [heavy, awkward, box] up four flights of stairs.

- NO CHANGE
- heavy awkward, box
- heavy, awkward box
- heavy awkward box

"Awkward, heavy box" works, so the adjectives swap and take a comma. No comma may stand between "awkward" and "box." The answer is **heavy, awkward box**.

### The trap

Words for **number, age, color and material** almost never swap: *two old stone bridges* has no commas at all.`
    },
    {
      id: 'ecm1-q3',
      type: 'quiz' as const,
      question: `Bees, wasps, and [hornets, all build] nests from materials they gather nearby.

Which choice is correct?`,
      options: [`NO CHANGE`, `hornets all, build`, `hornets all build`, `hornets; all build`],
      correctAnswer: 2,
      explanation: `The list "Bees, wasps, and hornets" is the subject, and no comma follows the last item of a list, so "hornets all build" is correct. A comma after "hornets" or after "all" cuts the subject off from its verb "build." A semicolon would need a complete sentence before it, and three nouns are not a sentence.`
    },
    {
      id: 'ecm1-q4',
      type: 'quiz' as const,
      question: `Last spring the clinic moved into a [small, brick, building] near the river.

Which choice is correct?`,
      options: [`NO CHANGE`, `small, brick building`, `small brick, building`, `small brick building`],
      correctAnswer: 3,
      explanation: `Try the swap test: "a brick small building" does not work, and neither does "small and brick," so the adjectives are not equal and take no comma. A comma between "small" and "brick" treats a material word as if it could swap. A comma after "brick" separates the last adjective from its noun, which is never correct.`
    }
  ]
};
