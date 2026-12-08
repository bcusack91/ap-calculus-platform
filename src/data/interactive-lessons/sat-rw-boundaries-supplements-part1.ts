export const satRwBoundariesSupplementsPart1Data = {
  topicSlug: 'sat-boundaries-supplements',
  sections: [
    {
      id: 'bs1-supplements',
      type: 'text' as const,
      content: `# Boundaries: Commas, Supplements & Unnecessary Punctuation

**Part 1 of 3 — Supplements: Extra Information Inside a Sentence**

Every question in this topic uses one stem: *Which choice completes the text so that it conforms to the conventions of Standard English?* The four options have the same words and different punctuation. You are not choosing what sounds right. You are checking a short list of rules.

### The lift-out test

A **supplement** is extra information dropped into a sentence: a description, a definition, an aside. Lift it out. If the sentence still stands and still means the same thing, the supplement is **nonessential**, and it must be fenced off on **both** sides.

> The axolotl, a salamander native to Mexico, can regrow a lost limb.

Lift out *a salamander native to Mexico* and you have *The axolotl can regrow a lost limb.* Still a sentence, same meaning.

### Fences come in matching pairs

| Opens with | Closes with |
|---|---|
| comma | comma |
| dash | dash |
| parenthesis | parenthesis |

Never mix them, and never leave one side open. A supplement that ends the sentence needs only the opening mark; the period closes it.

### Worked example

> The quokka ______ has become famous for appearing to smile in photographs.

- quokka, a small marsupial found on islands off western Australia,
- quokka, a small marsupial found on islands off western Australia
- quokka a small marsupial found on islands off western Australia,
- quokka—a small marsupial found on islands off western Australia,

**Step 1.** Find the core: *The quokka has become famous.* **Step 2.** The description lifts out cleanly, so it needs a pair. **Step 3.** Check both ends. The second option opens the fence and never closes it. The third closes it and never opens it. The fourth opens with a dash and closes with a comma. Only the first has a matching pair.`
    },
    {
      id: 'bs1-q1',
      type: 'quiz' as const,
      question: `Kente cloth—a textile woven in narrow strips by Asante and Ewe weavers in ______ was once reserved for royalty but is now worn at graduations and festivals around the world.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [`Ghana,`, `Ghana`, `Ghana—`, `Ghana;`],
      correctAnswer: 2,
      explanation: `The dash after "cloth" opens a supplement, so the supplement must close with a second dash before the verb "was." A comma does not match the opening dash, and no mark at all leaves the supplement open. A semicolon would need a complete sentence before it, and "Kente cloth—a textile woven ... in Ghana" is not one.`
    },
    {
      id: 'bs1-q2',
      type: 'quiz' as const,
      question: `Three of the instruments in the ensemble (the oud, the qanun, and the ______ are plucked, while the ney, a reed flute, is blown.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [`buzuq)`, `buzuq),`, `buzuq,`, `buzuq—`],
      correctAnswer: 0,
      explanation: `The supplement opens with a parenthesis, so it must close with one. Lift it out and the sentence reads "Three of the instruments in the ensemble are plucked," which needs no comma between the subject and "are," so adding a comma after the parenthesis is wrong. A comma or a dash alone does not match the opening parenthesis.`
    },
    {
      id: 'bs1-essential',
      type: 'text' as const,
      content: `### Essential or nonessential?

Some descriptions cannot be lifted out, because the sentence needs them to say **which one**. Those are **essential**, and they take **no punctuation at all**.

> Medicines that must be kept cold are shipped in insulated boxes.

Lift out *that must be kept cold* and the sentence says all medicines are shipped in insulated boxes. The meaning changed, so no commas.

Two quick signals: a description starting with **that** is essential (no commas). One starting with **which** is normally extra (commas). **Who** can go either way, so run the test.

### Names and titles

| Pattern | Punctuation | Why |
|---|---|---|
| the chemist Marie Curie | none | "the chemist" does not say who; the name is essential |
| Marie Curie, a chemist, | pair of commas | the name already says who; the description is extra |

Ask one question: **do the words before the name already point to exactly one person or thing?**

- Yes: the name is extra and takes a pair of commas. *The city's first mayor, Ada Lim, served two terms.*
- No: the name is essential and takes nothing. *Her brother Tomas plays the cello* (she has several brothers).

A job or label in front of a name (*the painter Frida Kahlo*, *geologist Ben Osei*) never takes a comma.

### Worked example

> In 1977, the ______ founded the Green Belt Movement, a group that has since planted millions of trees across Kenya.

- environmentalist Wangari Maathai
- environmentalist, Wangari Maathai,
- environmentalist Wangari Maathai,
- environmentalist, Wangari Maathai

Lift out the name: *In 1977, the environmentalist founded the Green Belt Movement.* Which environmentalist? The sentence no longer says, so the name is essential and nothing surrounds it: the first option. The second treats the name as extra. The third puts a single comma between the subject and its verb, *founded*. The fourth opens a pair and never closes it.`
    },
    {
      id: 'bs1-q3',
      type: 'quiz' as const,
      question: `The city's engineers inspected every bridge last spring. ______ were closed at once, and the rest stayed open while repairs were scheduled.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `Bridges that showed cracks in their steel supports,`,
        `Bridges, that showed cracks in their steel supports,`,
        `Bridges that, showed cracks in their steel supports`,
        `Bridges that showed cracks in their steel supports`
      ],
      correctAnswer: 3,
      explanation: `Only some bridges were closed, so "that showed cracks in their steel supports" tells which bridges and is essential: no punctuation. A pair of commas would mark it as extra and make the sentence say every bridge was closed. A single comma after "supports" separates the subject from its verb, and a comma after "that" splits the description itself.`
    },
    {
      id: 'bs1-q4',
      type: 'quiz' as const,
      question: `The poet Amara Diallo has three daughters. Her youngest ______ painted the cover of Diallo's latest collection.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [`daughter Noor,`, `daughter, Noor,`, `daughter, Noor`, `daughter Noor`],
      correctAnswer: 1,
      explanation: `Diallo has three daughters but only one youngest daughter, so "her youngest daughter" already points to exactly one person. The name is extra information and takes a pair of commas. Leaving the commas out treats the name as needed to identify her, and a single comma on either side leaves the pair incomplete.`
    }
  ]
}
