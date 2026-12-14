export const actEngCommasPart2Data = {
  topicSlug: 'act-english-commas-act',
  sections: [
    {
      id: 'ecm2-extra',
      type: 'text' as const,
      content: `# Commas

**Part 2 of 3 — Extra Information and Essential Information**

### Rule 4: a pair of commas around extra information

**Nonessential** information adds a detail the sentence could lose. It gets a comma **before and after**:

*The Rialto, which opened in 1931, still shows films.*

**The lift-out test:** cover the words between the commas. If what is left is a complete sentence with the same basic meaning, the commas are right. "The Rialto still shows films" passes.

Extra information comes in three common forms:

| Form | Example |
|------|------|
| A *which* clause | *The canal, which freezes in January, is shallow.* |
| A renaming phrase | *Dr. Osei, the team's geologist, led the dig.* |
| An interrupter | *The plan, however, had one flaw.* |

At the **end** of a sentence one comma is enough, because the period closes the pair: *We toured the Rialto, the oldest theater in town.*

### Worked example

> The river otter, a strong swimmer with webbed [feet can] stay underwater for several minutes.

Which choice is correct?

- NO CHANGE
- feet, can
- feet; can
- feet can,

**Step 1.** A comma already opens something after "otter."

**Step 2.** Lift out "a strong swimmer with webbed feet." What is left, "The river otter can stay underwater for several minutes," is complete.

**Step 3.** So the phrase is extra and needs a closing comma after "feet." The answer is **feet, can**.

### How to spot it, and the trap

When the choices move one or two commas around a describing phrase in the middle of a sentence, **count the commas**. Extra information takes two; essential information takes none. **One comma is the wrong answer the ACT offers most often**: it opens a pair that never closes, or closes one that never opened.`
    },
    {
      id: 'ecm2-q1',
      type: 'quiz' as const,
      question: `The bridge's designers [did not, however expect] traffic to triple within a decade.

Which choice is correct?`,
      options: [`NO CHANGE`, `did not, however, expect`, `did not however, expect`, `did not; however, expect`],
      correctAnswer: 1,
      explanation: `"However" interrupts a single clause here: lift it out and "The bridge's designers did not expect traffic to triple within a decade" is complete, so it takes a comma on each side. The original and the choice with a comma only after "however" each supply half of the pair. A semicolon would need a complete sentence before it, and "The bridge's designers did not" is unfinished.`
    },
    {
      id: 'ecm2-q2',
      type: 'quiz' as const,
      question: `Each spring the runners follow Miller [Creek a shallow stream] that winds through the center of town.

Which choice is correct?`,
      options: [`NO CHANGE`, `Creek, a shallow stream,`, `Creek a shallow stream,`, `Creek, a shallow stream`],
      correctAnswer: 3,
      explanation: `"A shallow stream that winds through the center of town" renames Miller Creek and could be lifted out, so a comma goes before it; the period closes it at the end of the sentence. A comma after "stream" cuts the essential "that" clause off from the word it describes. With no comma at all, the renaming phrase runs straight into the name.`
    },
    {
      id: 'ecm2-essential',
      type: 'text' as const,
      content: `### Rule 5: no commas around essential information

**Essential** information tells you **which one**. Lift it out and the sentence becomes vague or changes its meaning, so it takes no commas.

| Type | Example |
|------|------|
| Essential | *The trail that follows the creek is closed.* |
| Extra | *Fern Trail, which follows the creek, is closed.* |

A clause that begins with **that** is essential: never put a comma before "that." Length does not matter: *The student who collected the most signatures won* has no commas.

### Names and titles

A name follows a describing noun:

- **The noun could fit many people: no commas.** *The poet Mira Castellan read first.* Lift out the name and "The poet read first" leaves you asking which poet.
- **The words before the name already point to one person: two commas.** *The festival's founder, Mira Castellan, read first.*
- **A title right before a name is part of the name.** *Mayor Dana Whitlock spoke.*

### Worked example

> In 2019, [architect, Paolo Ferri,] won the contest to redesign the harbor.

Which choice is correct?

- NO CHANGE
- architect Paolo Ferri,
- architect, Paolo Ferri
- architect Paolo Ferri

**Step 1.** Lift out the name: "In 2019, architect won the contest." That is broken, so the name is essential.

**Step 2.** Essential means no commas, which removes the original. A single comma after "Ferri" would split the subject from the verb "won," and a single comma after "architect" opens a pair that never closes. The answer is **architect Paolo Ferri**.

### The trap

Do not add commas just because a name appears. Ask whether the words **before** the name already tell you exactly who is meant.`
    },
    {
      id: 'ecm2-q3',
      type: 'quiz' as const,
      question: `The only [bus that stops at the museum] leaves from Platform 4.

Which choice is correct?`,
      options: [`NO CHANGE`, `bus, that stops at the museum,`, `bus that stops at the museum,`, `bus, that stops at the museum`],
      correctAnswer: 0,
      explanation: `"That stops at the museum" tells which bus is meant; without it, "The only bus leaves from Platform 4" says something different. The clause is essential, so it takes no commas and the sentence is correct as written. A pair of commas treats it as extra, and a single comma on either side splits the subject from its verb "leaves" or opens a pair that never closes.`
    },
    {
      id: 'ecm2-q4',
      type: 'quiz' as const,
      question: `The town's oldest [resident Ruth Abara] still walks to the market every morning.

Which choice is correct?`,
      options: [`NO CHANGE`, `resident, Ruth Abara`, `resident Ruth Abara,`, `resident, Ruth Abara,`],
      correctAnswer: 3,
      explanation: `"The town's oldest resident" already points to exactly one person, so the name is extra: "The town's oldest resident still walks to the market every morning" is complete and clear. Extra information in the middle of a sentence needs a comma on both sides. The two one-comma choices each give half of the pair, and no commas at all treats the name as essential.`
    }
  ]
};
