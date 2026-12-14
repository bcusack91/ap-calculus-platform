export const actReadInferPart3Data = {
  topicSlug: 'act-reading-inferences-act',
  sections: [
    {
      id: 'rin3-assume',
      type: 'text' as const,
      content: `# Inferences

**Part 3 of 3 — Assumptions and Generalizations**

An author or scientist often reasons from evidence to a conclusion. An **assumption** is something that person takes for granted without saying it. The stems: "The scientist's conclusion assumes that…", "The author's argument depends on the assumption that…".

### Finding the assumption

1. **Find the evidence** and **the conclusion** drawn from it.
2. Ask: **what must be true for this evidence to lead to this conclusion?**
3. **Test a choice by denying it.** If the choice were false, would the conclusion fall apart? If so, it is the assumption.

### Worked example

> Archaeologist Mara Velde found dozens of bone fishhooks in a hillside cave forty kilometers from the coast. No river has ever run near the cave. Velde concluded that the people who lived in the cave traveled regularly to the sea to fish and carried their gear home.

Velde's conclusion depends on the assumption that:

- the cave dwellers ate more fish than any other food.
- bone fishhooks worked better than hooks made of shell.
- the cave dwellers rarely left the hills where they lived.
- the cave dwellers used the fishhooks themselves.

### Denying each choice

**Evidence:** fishhooks in a cave far from any water. **Conclusion:** the cave's people went to the sea to fish.

Suppose they did **not** use the hooks themselves and got them by trade as ornaments. Then the hooks say nothing about trips to the sea, and the conclusion fails. That is the assumption.

Deny "ate more fish than any other food" and the conclusion still stands: **too strong**. Shell hooks are **outside the text**. "Rarely left the hills" is **reversed**.

### The trap

An assumption is never stated in the passage, and it is never stronger than the argument needs.`,
    },
    {
      id: 'rin3-q1',
      type: 'quiz' as const,
      question: `Botanist Lior Catalan noticed that a hillside meadow held twice as many flower species in the plots where ground squirrels had dug burrows as in the plots without burrows. He concluded that the digging itself increases variety: by turning over the soil, the squirrels open bare patches where the seeds of less common plants can sprout before the grasses crowd them out.

Catalan's conclusion depends on the assumption that:`,
      options: [
        `ground squirrels eat grasses rather than flowers.`,
        `the meadow holds more squirrels than nearby ones.`,
        `flower seeds can sprout only in bare, open soil.`,
        `the squirrels did not pick flower-rich spots to dig.`,
      ],
      correctAnswer: 3,
      explanation: `Catalan sees burrows and variety together and concludes that digging produces the variety. If the squirrels had simply chosen to dig where many kinds of flowers already grew, the evidence would no longer show that digging caused anything, so he must be assuming they did not. "Only in bare soil" is too strong: his idea needs bare patches to help, not to be the sole way seeds sprout. What squirrels eat and how many live in other meadows are outside the text.`,
    },
    {
      id: 'rin3-q2',
      type: 'quiz' as const,
      question: `Our town should move its council meetings from Tuesday afternoons to Tuesday evenings. At present, barely a dozen residents attend, and nearly all of them are retired. People who work during the day have no chance to speak about the budget or the new zoning plan. An evening meeting would fill the chamber and give the council a truer picture of what the town wants.

The author's argument assumes that many working residents:`,
      options: [
        `disagree with the views of retired residents.`,
        `would attend meetings held in the evening.`,
        `are opposed to the council's new zoning plan.`,
        `have asked the council to change the time.`,
      ],
      correctAnswer: 1,
      explanation: `The author's evidence is that afternoon meetings shut out working people, and the conclusion is that an evening meeting "would fill the chamber." That follows only if working residents would in fact come in the evening. Deny it and the argument collapses. The author never says working residents oppose the zoning plan or have asked for a change, so those are outside the text, and the argument does not need them to disagree with retirees, only to be heard.`,
    },
    {
      id: 'rin3-general',
      type: 'text' as const,
      content: `### Generalizations from details

A **generalization** question asks for the pattern behind several details. The stems: "Based on the passage, X can best be described as…", "The passage suggests that, in general…". Some apply the pattern to a new case: "…would most likely…".

1. **Gather every detail** the passage gives about the subject.
2. Ask what they **have in common**, in your own words.
3. Choose the statement that **covers all the details and claims nothing beyond them**.

### Worked example

> My grandmother kept a ledger for the boardinghouse, and in it every guest had a page. Mr. Pruitt, who paid late, had his rent noted in pencil "until he is on his feet." The Hallam sisters' page listed which of them could not eat onions. When a salesman left without paying, she wrote only "gone" and the date, then turned the page.

Based on the passage, the grandmother can best be described as:

- careless with the boardinghouse's money.
- attentive and forgiving toward her guests.
- strict with any guest who broke the rules.
- lonely and eager for her guests' company.

### Testing against every detail

A page for every guest, patience with late rent, a note about onions, no fuss over an unpaid bill: she **pays close attention to her guests and does not hold things against them**.

"Careless with money" fits the unpaid bill but breaks on the ledger: she records everything. It rests on **one detail**. "Strict" is **reversed**. "Lonely" is **outside the text**.

### The trap

One detail is not a pattern. The tempting wrong answer is built on the most vivid detail. Check that your answer fits every detail, including any exception the passage mentions.`,
    },
    {
      id: 'rin3-q3',
      type: 'quiz' as const,
      question: `The weaver Anselm Roca signed none of his tapestries. Asked by a buyer to add his name, he wove a small sparrow into the border instead and charged nothing extra. He turned down a commission from the governor because it had to hang by spring, and he spent that same spring reweaving, without pay, a neighbor's moth-eaten blanket. His apprentices recalled that he would unpick a whole day's work over a single crooked line.

Based on the passage, Roca can best be described as someone who:`,
      options: [
        `disliked working for wealthy customers.`,
        `worked slowly because he lacked skill.`,
        `cared more about the work than reward.`,
        `hoped his apprentices would outdo him.`,
      ],
      correctAnswer: 2,
      explanation: `Unsigned tapestries, no extra charge, a refused commission, unpaid repair work, and a day's weaving unpicked over one line all show a man who puts the quality of the work ahead of fame or money. "Disliked wealthy customers" rests on one detail, and the passage gives the deadline, not the governor's wealth, as his reason. "Lacked skill" is reversed: unpicking a crooked line shows high standards. His hopes for his apprentices are outside the text.`,
    },
    {
      id: 'rin3-q4',
      type: 'quiz' as const,
      question: `Desert tortoises at the Calder study site dig burrows up to two meters deep. Sensors showed that while the surface swung from 4°C at night to 58°C in the afternoon, the air at the bottom of a burrow stayed between 24°C and 29°C. Kit foxes, burrowing owls and several kinds of snake at the site were also found below ground at midday and in the coldest hours before dawn, often in burrows the tortoises had abandoned.

The passage suggests that, in general, animals at the site use burrows mainly to:`,
      options: [
        `escape extreme temperatures at the surface.`,
        `hide from the tortoises that dug them.`,
        `store food for the hottest months.`,
        `raise their young away from predators.`,
      ],
      correctAnswer: 0,
      explanation: `The burrows hold a steady, mild temperature while the surface swings from near freezing to 58°C, and several species are found below ground at exactly the hottest and coldest hours. The pattern across all of them is shelter from extreme temperatures. Hiding from tortoises is contradicted, since the animals use burrows the tortoises have left. Food storage and raising young are reasonable ideas about burrows in general, but the passage gives no words for either, so they are outside the text.`,
    },
  ],
}
