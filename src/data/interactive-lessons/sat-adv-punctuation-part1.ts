export const lessonData = {
  topicSlug: 'sat-punctuation-advanced',
  sections: [
    {
      id: 'punc-adv-p1-intro',
      type: 'text' as const,
      content: `# Punctuation: The 700-800 Patterns

**Part 1 of 3 — What the Hardest Items Actually Test**

Hard items take a rule you already know and bury it under 30 to 40 words of academic prose. Start every item the same way: cover the blank and ask whether the words on the **left** could stand alone as a sentence, then ask the same of the words on the **right**. Length proves nothing. Look for a subject and its verb.

### Archetype 1: Two Complete Clauses, No Joining Word

When both sides are complete and no conjunction stands at the boundary, the join is a **semicolon** (or a period). The hard version drops a transition (*however*, *for example*, *in fact*) into the middle of the second clause, where it joins nothing.

> The glaze recipe recorded in the workshop's 1740 ledger calls for bone ash in every ______ surviving bowls, however, contain none at all.

*Which choice completes the text so that it conforms to the conventions of Standard English?*

**Options:** *batch, the*  /  *batch: the*  /  *batch the*  /  *batch; the*

Both sides are complete: *the recipe calls for bone ash*, and *the surviving bowls contain none*. *However* is an adverb sitting between its own commas, not a conjunction. Answer: **batch; the**.

**The traps.** The comma is a splice, though *however* makes it look joined. The colon fails on meaning: between two clauses a colon says the second explains the first, and here the second contradicts it.

### Archetype 2: Comma Plus a Joining Word

When *for, and, nor, but, or, yet* or *so* stands between two complete clauses, the mark is a **comma** before the conjunction. The conjunction does the joining, so a semicolon or a colon in front of it is one mark too many.

> The violet dye faded within a decade of leaving the ______ weavers kept ordering it, since nothing cheaper produced the same shade.

**Options:** *vat yet*  /  *vat; yet*  /  *vat: yet*  /  *vat, yet*

**Left:** *The violet dye faded.* Complete. **Right:** *weavers kept ordering it.* A new subject with its own verb, so complete. Two clauses joined by *yet*: **vat, yet**.

**The trap** is **vat yet**. The comma before a conjunction is dropped only when the second verb shares the first subject (Part 2). A new subject after the conjunction means the comma stays.`
    },
    {
      id: 'punc-adv-p1-semi1',
      type: 'quiz' as const,
      question: `The expedition's official report describes the river crossing as ______ surgeon's private diary, by contrast, records two near-drownings and a week without fresh water.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `uneventful, the`,
        `uneventful the`,
        `uneventful; the`,
        `uneventful: the`
      ],
      correctAnswer: 2,
      explanation: `Both sides of the blank are complete clauses (the report describes; the diary records), and no conjunction joins them, so the semicolon is required. 'By contrast' sits inside the second clause and joins nothing, which makes the comma a splice and the unpunctuated version a run-on. The colon fails on meaning: the diary contradicts the report instead of explaining it.`
    },
    {
      id: 'punc-adv-p1-semi2',
      type: 'quiz' as const,
      question: `Lichens of this genus add less than a millimeter to their width each ______ a colony no broader than a coin may be older than the stone wall it grows on.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `year so`,
        `year, so`,
        `year; so`,
        `year: so`
      ],
      correctAnswer: 1,
      explanation: `'Lichens... add less than a millimeter' and 'a colony... may be older' are both complete clauses, and the coordinating conjunction 'so' joins them, which calls for a comma before the conjunction. Leaving the comma out is allowed only when the second verb shares the first subject, and here 'a colony' is a new subject. The semicolon and the colon each do the joining themselves, so placing one before 'so' doubles the join.`
    },
    {
      id: 'punc-adv-p1-openers',
      type: 'text' as const,
      content: `### Archetype 3: The Opener That Never Becomes a Sentence

A clause that opens with *because*, *although*, *since* or *when* is dependent however long it runs. Hard items stretch it with a second subordinate clause or an *-ing* phrase until it feels finished. It still takes a **comma** before the main clause.

> Although the valley's vineyards were replanted with resistant rootstock in the 1890s, and although growers have since tried a dozen grafting methods to bring back the older ______ wine sold there today comes entirely from the newer stock.

**Options:** *vines; the*  /  *vines, the*  /  *vines: the*  /  *vines the*

**Left:** two *although* clauses joined by *and*. No main clause has appeared, so the left side is not a sentence. **Right:** complete. Answer: **vines, the**.

**The trap** is **vines; the**. After 35 words the left side feels complete. Reread its first word: *Although* governs everything up to the blank, and a semicolon, a colon and a period each need a full sentence on the left.

### Archetype 4: A Noun Phrase That Relabels the Statement

Now the left side is complete and the right side is a noun phrase with no verb of its own. The semicolon and the period are out. The choice is comma or colon.

> In 1961 the council voted to route the highway around the old market district instead of through it ______ that preservationists still credit with saving the district.

**Options:** *, a decision*  /  *; a decision*  /  *: a decision*  /  *. A decision*

The left side holds nothing back. *A decision* sums up the whole statement, the way an appositive renames a noun, and a renaming phrase is attached with a comma: **, a decision**.

**The trap** is **; a decision**. *Credit* is a verb, but it sits inside the *that* clause. The phrase is a noun plus a modifier, not a sentence. The colon fails because the clause promised nothing for it to deliver.

### Archetype 5: A Noun Phrase That Delivers the Answer

> The ledger's last page finally showed the auditors where the missing funds had gone ______ shell company registered to the treasurer's cousin.

**Options:** *, a*  /  *; a*  /  *: a*  /  *. A*

The left side is complete but leaves a question open: where? The phrase answers it, and delivering what a clause has promised is the colon's job: **: a**.

**The trap** is **, a**. A comma would make the phrase rename the word in front of it, and that word is the verb *gone*. Comma if the phrase relabels what was said; colon if it supplies what was held back.`
    },
    {
      id: 'punc-adv-p1-q1',
      type: 'quiz' as const,
      question: `Although the mural's pigments had faded unevenly, leaving whole passages of the sky nearly indistinguishable from the plaster beneath ______ were able to recover the original palette from flecks of paint trapped under the frame.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `. Conservators`,
        `; conservators`,
        `: conservators`,
        `, conservators`
      ],
      correctAnswer: 3,
      explanation: `Everything before the blank is a subordinate clause introduced by 'Although,' stretched by the participial phrase 'leaving whole passages...', and length does not make it independent. An introductory dependent element is joined to the main clause with a comma. The period strands the 'Although' clause as a fragment, and the semicolon and the colon both require a complete clause on the left.`
    },
    {
      id: 'punc-adv-p1-appos',
      type: 'quiz' as const,
      question: `The printers set the entire almanac in a typeface cut for newspaper columns rather than for books ______ that left its pages cramped but reduced the cost of paper by a third.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `, a choice`,
        `; a choice`,
        `. A choice`,
        ` a choice`
      ],
      correctAnswer: 0,
      explanation: `The clause before the blank is complete, and 'a choice that left its pages cramped...' is a noun phrase that relabels the whole statement, so it is attached with a comma. The semicolon and the period both need a sentence on the right, but 'left' and 'reduced' sit inside the 'that' clause, and 'a choice' has no verb of its own. With no mark at all, 'books a choice' runs the renaming phrase into the clause it describes.`
    },
    {
      id: 'punc-adv-p1-lists',
      type: 'text' as const,
      content: `### Archetype 6: The Colon Before a Complex List

A complete clause announces a set, often with a number (*three questions*, *two causes*), and a list of noun phrases follows. The mark that introduces the list is a **colon**.

> The treaty's negotiators left three questions unresolved ______ rights, which both delegations claimed; the status of the river islands; and the schedule for withdrawing troops.

**Options:** *: fishing*  /  *; fishing*  /  *, fishing*  /  *. Fishing*

**Left:** *The negotiators left three questions unresolved.* Complete, and it promises three things. **Right:** three noun phrases and no main verb. A complete clause, then the list it announced: **: fishing**.

**The trap** is **; fishing**. The list is full of semicolons, so one more looks consistent. Those semicolons separate the items. Introducing the list is a different job, and a semicolon there would need a sentence on its right.

**The comma trap.** After a complete clause a comma cannot launch a list: *fishing rights* would read as more of the clause. And one limit on the colon: it needs a complete clause on its left. If the words before the list end in a verb or a preposition (*were*, *included*, *such as*), no mark is used. Part 2 returns to that case.

### Archetype 7: Semicolons Inside the List

When the items of a series carry their own commas, the items are separated by **semicolons**, every one of them.

> The review panel will include Ines Okoro, a hydrologist ______ Varga, a county engineer; and Lucia Reyes, who farms along the canal.

**Options:** *; Tomas*  /  *, Tomas*  /  *: Tomas*  /  *-- Tomas*

Each item is a name, a comma and a description. Look ahead: the sentence already divides the second item from the third with *; and Lucia Reyes*. The blank is the same kind of boundary, so it takes the same mark: **; Tomas**.

**The comma trap.** A series usually takes commas, but *Ines Okoro, a hydrologist, Tomas Varga, a county engineer* could be two people or four.

**The reflex trap.** A strong student strikes the semicolon at once, since no sentence stands on either side of it. This is the one place a semicolon legally separates things that are not clauses. Before you strike it, scan the sentence for another semicolon doing the same work.`
    },
    {
      id: 'punc-adv-p1-q2',
      type: 'quiz' as const,
      question: `The audit traced the shortfall to three sources ______ fees, which had been waived for early registrants; unbilled equipment rentals; and a transcription error in the June ledger.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `: late`,
        `; late`,
        `, late`,
        `. Late`
      ],
      correctAnswer: 0,
      explanation: `The clause before the blank is complete and promises three sources, and what follows is a list of noun phrases, which is the job of a colon. The semicolon would look like one of the item dividers and also needs a full clause on its right. The period leaves a verbless fragment, and a comma cannot introduce a list after a complete clause.`
    },
    {
      id: 'punc-adv-p1-series',
      type: 'quiz' as const,
      question: `Over a single season the crew restored the lighthouse's lantern room, which had lost most of its ______ iron gallery, where salt had eaten through the railings; and the keeper's cottage.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `glass, the`,
        `glass; the`,
        `glass: the`,
        `glass -- the`
      ],
      correctAnswer: 1,
      explanation: `The crew restored three things, and two of them carry their own commas ('which had lost...', 'where salt had eaten...'), so the items must be separated by semicolons. The sentence already uses '; and the keeper's cottage' for the last boundary, and the first boundary has to match. A comma would make 'the iron gallery' look like part of the 'which' clause, and a colon or a dash cannot separate items in a series.`
    },
    {
      id: 'punc-adv-p1-essential',
      type: 'text' as const,
      content: `### Archetype 8: Which One? No Commas

A name or description after a noun is either needed to tell the reader **which one** is meant, or it is extra information about something already identified. Needed words take **no punctuation**. Extra words take a **matched pair** of marks. In hard items an earlier sentence decides, by stating how many there are.

> The observatory operates three telescopes. Last winter, ice damaged ______ and halted observations for a month.

**Options:** *the telescope on the north ridge*  /  *the telescope, on the north ridge,*  /  *the telescope: on the north ridge*  /  *the telescope -- on the north ridge*

Count first. With three telescopes, *the telescope* alone does not say which one, so *on the north ridge* is needed. Answer: the version with no marks.

**The trap** is the pair of commas. Commas say the phrase can be lifted out, leaving *the telescope*, as if there were only one.

### Archetype 9: Only One? A Pair of Commas

> The research station employs a single mechanic. The winter crew depends on ______ to keep the generators running until spring.

**Options:** *its mechanic a former shipwright*  /  *its mechanic, a former shipwright,*  /  *its mechanic, a former shipwright*  /  *its mechanic -- a former shipwright,*

With one mechanic, *its mechanic* already identifies the person. *A former shipwright* is extra, and the sentence continues, so the phrase is opened and closed with two commas.

**The traps** are the half-finished versions. One comma opens the interruption and never closes it. A dash paired with a comma is mismatched. No commas would make the description a needed label, as if there were several mechanics.

**The routine.** Find the count in the earlier sentence. More than one: the phrase is needed, so no marks. Exactly one: it is extra, so two matching marks. A colon or a semicolon is never the answer in these items.`
    },
    {
      id: 'punc-adv-p1-q3',
      type: 'quiz' as const,
      question: `Okafor has published three novels. Reviewers agree that ______ is the most formally daring of the three.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `her novel, Windward Station,`,
        `her novel: Windward Station`,
        `her novel Windward Station`,
        `her novel; Windward Station`
      ],
      correctAnswer: 2,
      explanation: `The first sentence says Okafor has three novels, so the title is needed to tell the reader which novel is meant, and needed elements take no punctuation. Enclosing the title in commas marks it as extra, which implies she wrote only one novel and contradicts the first sentence. The colon and the semicolon both require a complete clause before them, and 'Reviewers agree that her novel' is not one.`
    },
    {
      id: 'punc-adv-p1-single',
      type: 'quiz' as const,
      question: `In a career of nearly fifty years, the architect designed only one private house. Her biographers note that ______ was finished two years late and at three times the budget.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `the house Villa Corvo`,
        `the house, Villa Corvo`,
        `the house: Villa Corvo,`,
        `the house, Villa Corvo,`
      ],
      correctAnswer: 3,
      explanation: `The architect designed only one private house, so 'the house' already identifies it and the name is extra information, which takes a matched pair of commas. With no commas the name would be read as needed, as if there were several houses to choose from. A single comma opens the interruption without closing it, and a colon cannot follow 'Her biographers note that the house,' which is not a complete clause.`
    }
  ]
}
