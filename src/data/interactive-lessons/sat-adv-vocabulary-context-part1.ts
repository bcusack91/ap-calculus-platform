export const lessonData = {
  topicSlug: 'sat-vocabulary-context-advanced',
  sections: [
    {
      id: 'advvc1-intro',
      type: 'text' as const,
      content: `# Vocabulary in Context: The 700-800 Patterns

**Part 1 of 3 — The Four Archetypes Hard Items Are Built From**

At this level no option is simply wrong. All four words belong to the topic, and two of them usually sit close in meaning. What separates them is a specific phrase in the text. Hard items put that phrase in a small number of predictable places. Each section below teaches one: where to look, what to predict, and which wrong answer is built for a strong reader.`
    },
    {
      id: 'advvc1-define',
      type: 'text' as const,
      content: `### Archetype 1: The Blank Defined After It Appears

The commonest hard item states the blank and then defines it: after a colon, after a comma (an appositive), or after the words *that is*.

The definition is a contract. Every clause of it must be true of the word you choose, and the word must not claim more than the definition does.

### Worked example: a colon definition

> The archive files the diary under "travel writing," and the label is not wrong: its author crosses two continents. But the journeys fill barely a tenth of the pages. The rest records prices, wages and rents in each town she passes through. For an economic historian the travel is ______: it is the occasion for the record, not its substance.
>
> Which choice completes the text with the most logical and precise word or phrase?

**Options:** incidental / irrelevant / fictional / central

**Read the contract.** It has two clauses: the travel is "the occasion for the record" and "not its substance." The word must mean *present and connected, but secondary*.

**Match.** **Incidental** means occurring alongside something more important. Both clauses hold.

### The trap: one notch too strong

**Irrelevant** is the planted answer. It satisfies "not its substance" and fails "the occasion for the record": without the journeys there would be no prices to record. A loose paraphrase ("doesn't matter much") covers both words, and the reader who paraphrases loosely takes the harsher one.

**Central** reverses the second clause. **Fictional** contradicts "the label is not wrong."

### The same contract after a comma or *that is*

*The garden is known for its ______, a mixing of plants from every climate.* The appositive defines the noun.

*The tree-ring counts ______ the charter's date, that is, they support it with independent evidence.* The clause after *that is* defines the verb: **corroborate** fits, and **prove** claims more than "support."

**Rule.** Test each option clause by clause. An option stronger, harsher or more final than the definition is wrong even when it points the right way.`
    },
    {
      id: 'advvc1-q1',
      type: 'quiz' as const,
      question: `The union's history of the strike has been checked against newspapers, court records, and company files, and no reviewer has caught it in an error of fact. The complaint that survives is different in kind. Members who lived through the strike appear only when arrested or quoted at rallies; the daily work of keeping four thousand households fed for a winter goes unmentioned. The history is not inaccurate. It is ______: every event it records occurred, and the events a reader most needs in order to understand the strike are the ones it leaves out.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: [
        'obsolete',
        'disorganized',
        'incomplete',
        'biased'
      ],
      correctAnswer: 2,
      explanation: `The colon defines the blank in two clauses: "every event it records occurred" (nothing in it is wrong) and the events a reader most needs "are the ones it leaves out" (the defect is omission). That is "incomplete." "Biased" is the near miss: it implies that what is said is slanted, and the text has just certified everything said as accurate. "Obsolete" would require a newer account to have replaced it, and "disorganized" concerns arrangement, which the text never mentions.`
    },
    {
      id: 'advvc1-q1b',
      type: 'quiz' as const,
      question: `From 1871 the harbour board had a president, and the office was filled without interruption for forty years. The minute books show what the office amounted to. Motions were drafted, debated and settled by the three shipping agents on the finance committee before each meeting; the president read the result aloud and signed it. Miriam Oyelaran, who held the post longest, never once cast a vote. Her authority was ______: she had the title and the signature, and the decisions were made elsewhere.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: [
        'illegitimate',
        'nominal',
        'contested',
        'absolute'
      ],
      correctAnswer: 1,
      explanation: `The colon defines the blank: she had "the title and the signature" while "the decisions were made elsewhere," which is authority in name only, or "nominal." "Illegitimate" is the near miss. It also says something is wrong with her authority, but she held the office properly, and the defect is emptiness, not unlawfulness. "Contested" would need someone to challenge her, and nobody troubles to; "absolute" reverses the passage.`
    },
    {
      id: 'advvc1-scaffold',
      type: 'text' as const,
      content: `### Archetype 2: The "Rather Than" Scaffold

The text tells you what the blank is **not**: *rather than X*, *less to X than to ______*, *has not X; it has ______*. The rejected word is nearly always an extreme: end, overturn, replace, reject.

The answer is the middle move. Something real happened, short of the extreme. Before reading the options, predict what kind of change it was: smaller, narrower, later, elsewhere, or with conditions attached.

### Worked example: the middle move

> When the breakwater was finished in 1988, the town beach stopped shrinking, and the engineers were thanked in the council minutes. Later surveys tell a longer story. The sand that used to leave the town beach each winter now leaves the cove two kilometres to the south, at very nearly the same yearly volume. The breakwater has served to ______ the erosion rather than to end it.
>
> Which choice completes the text with the most logical and precise word or phrase?

**Options:** halt / accelerate / displace / conceal

**Find the scaffold.** "Rather than to end it": the erosion continues.

**Say what kind of change.** Same volume, new place. Prediction: "move."

**Match.** **Displace** means to move something from its usual place.

### The traps on a scaffold item

**Halt** is the rejected word in other clothes. A synonym of the word after *rather than* is always wrong, and one usually appears. It tempts the reader who stops at "the town beach stopped shrinking."

**Accelerate** overshoots the other way: "very nearly the same yearly volume" means nothing got faster.

**Conceal** is the subtle one. The problem did look solved, but the sand now leaves a different beach. "Conceal" would mean the town beach still lost sand, unseen.

### Other forms of the scaffold

*The survey does not overturn the theory so much as ______ it.* *The committee has not rejected the plan; it has ______ it.* *Whether the law produced the change or merely ______ it is disputed.*

In each, cross out any option that means the rejected word, cross out any option that means "nothing changed," and choose among the rest by the detail the text supplies.`
    },
    {
      id: 'advvc1-q2',
      type: 'quiz' as const,
      question: `The original 2009 paper reported that the training effect transferred to untrained tasks of every kind. Fifteen years of replication have not been kind to those last three words. The effect itself appears in study after study, robustly, but only on tasks that share a response format with the training, a boundary the original authors did not test. The replications have served to ______ the original claim rather than to demolish it, and the current literature reads less like a retraction than like a map of where the effect stops.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: [
        'circumscribe',
        'corroborate',
        'refute',
        'publicize'
      ],
      correctAnswer: 0,
      explanation: `The blank is the middle move between confirming and demolishing. The effect appears "robustly, but only on tasks that share a response format," and the literature is "a map of where the effect stops": the claim has had a boundary drawn around it, which is what "circumscribe" means. "Corroborate" tempts readers who anchor on "robustly," but narrowing "every kind" to one format does not confirm the claim as made. "Refute" is a synonym of the rejected "demolish."`
    },
    {
      id: 'advvc1-q2b',
      type: 'quiz' as const,
      question: `The court's ruling has been reported as a defeat for the mining company, and in the short term it is one: work at the site must stop. But the judges did not decide whether the licence is valid. They returned that question to the regional board, which must now hold the hearing it skipped. The ruling therefore ______ the dispute rather than resolving it, and both sides are preparing the same arguments for a different room.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: [
        'settles',
        'inflames',
        'narrows',
        'relocates'
      ],
      correctAnswer: 3,
      explanation: `"Rather than resolving it" means the dispute goes on, and the last clause says how: "the same arguments for a different room." The ruling moves the dispute to the regional board, so it "relocates" it. "Settles" is a synonym of the rejected "resolving." "Narrows" and "inflames" each claim a change the text denies, since the arguments are "the same," neither fewer nor fiercer.`
    },
    {
      id: 'advvc1-negated',
      type: 'text' as const,
      content: `### Archetype 3: The Negated Blank

Sometimes the blank itself is the rejected word: *is not ______*, *less a ______ than a...*, *not ______ so much as...*. The answer is then a quality the author **denies**.

The most dangerous option is the word that truly describes the subject, because a reader who has understood the passage reaches for it. When *not* or *less* touches the blank, decide which side the blank is on before reading an option.

### Worked example: the blank is denied

> The island's glassmakers kept their methods to themselves for three centuries, but the secrecy was not ______ in the way a guild monopoly is, written into statutes and enforced by fines. It rested on habit. Workshops were family concerns, apprentices were sons and nieces, and nobody thought to write anything down.
>
> Which choice completes the text with the most logical and precise word or phrase?

**Options:** informal / codified / effective / accidental

**Mark the negation.** "Was not ______": the blank is what the secrecy was *not*.

**Find the definition.** "In the way a guild monopoly is, written into statutes and enforced by fines." Prediction: "set down in rules."

**Match.** **Codified** means arranged into a formal written code.

### The trap: the true description

**Informal** describes the secrecy accurately, since it "rested on habit." Put it in the blank and the sentence says the secrecy was *not* informal, the opposite of the passage.

**Effective** fails the same way: secrets kept for three centuries were effective. **Accidental** cannot be completed by "in the way a guild monopoly is."

### The mirror image: "______, not X"

Here the blank is affirmed and its near neighbour is denied: *______, not X*; *______ but not X*; *better called ______ than X*. Both words fit the same surface fact. The blank is the reading the evidence supports.

> Critics called the committee's response to the leak slow. The minutes show that it met within a day and then spent three weeks checking each allegation against two sources. The response was ______, not sluggish.

**Options:** deliberate / hasty / reluctant / secretive

Both words must account for the three weeks. The minutes give the cause: checking, by choice. **Deliberate** means slow because careful.

**Reluctant** explains slowness by unwillingness, and a committee that met within a day was not unwilling. **Secretive** says nothing about pace, so it cannot stand opposite "sluggish."`
    },
    {
      id: 'advvc1-neg-q1',
      type: 'quiz' as const,
      question: `The memoir's opening chapter lists the author's failures in order: the bankrupt shop, the abandoned degree, the novel that no one would print. Readers expecting modesty are soon corrected. Each failure is traced to someone else, a partner, a professor, a timid publisher, and the list ends with the remark that talent is rarely forgiven. The chapter is less a ______ than an indictment, and the author is not the one in the dock.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: [
        'accusation',
        'confession',
        'celebration',
        'digression'
      ],
      correctAnswer: 1,
      explanation: `The blank is on the rejected side of "less a ______ than an indictment." It names what a list of one's own failures would be expected to be and is not: a "confession," an admission of one's own faults. "Accusation" describes the chapter accurately, which is why it cannot fill a blank the sentence denies; it would also only repeat "indictment." "Celebration" and "digression" are not what a reader "expecting modesty" was led to expect.`
    },
    {
      id: 'advvc1-neg-q2',
      type: 'quiz' as const,
      question: `The vaccine trial enrolled only adults under forty, all of them in good health, and within that group protection was nearly complete in each of its three phases. The review panel's summary is careful about what follows. For the population actually tested it calls the result ______ but not general: nothing in the data is in doubt, and nothing in the data says what will happen in the old or the ill.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: [
        'tentative',
        'universal',
        'conclusive',
        'irrelevant'
      ],
      correctAnswer: 2,
      explanation: `The colon gives one clause to each half of "______ but not general." "Nothing in the data is in doubt" defines the blank: for the group tested the result is settled, or "conclusive." "Tentative" is the trap for a reader who senses a limitation, but the limit is on how far the result extends, not on how firm it is. "Universal" means the same as the denied "general."`
    },
    {
      id: 'advvc1-relation',
      type: 'text' as const,
      content: `### Archetype 4: The Blank Tied to a Preposition

The blank is followed by *on*, *with*, *of*, *to* or *from*, and several options are idiomatic with it. Sounding right proves nothing. What decides is the **relation** the passage describes between the things on either side of the blank. Name it in plain words before you read the options.

### Six relations hard items use

| The passage shows | Relation |
|---|---|
| B appears only where A does | depends on |
| A allows B without proving it | fits with |
| A is a sign or product of B | points to |
| B holds steady when A changes | unaffected by |
| A and B occur together, no cause shown | at the same time as |
| A is found in B and nowhere else | belongs only to |

Choose the option that states the relation and claims no more. "At the same time as" is weaker than "caused by."

### Worked example: name the relation

> The dialect survey recorded the word in every village on the eastern shore and, across four hundred interviews, in no village anywhere else on the lake. Speakers from the western towns did not recognise it when it was read to them. The term is evidently ______ to the eastern shore.
>
> Which choice completes the text with the most logical and precise word or phrase?

**Options:** foreign / similar / peculiar / indifferent

**Name the relation.** Found there, found nowhere else: "belongs only to."

**Match.** **Peculiar to** means belonging exclusively to, an older sense of the word.

**The traps.** All four options take "to," so idiom eliminates nothing. **Foreign to** reverses the relation: the word is foreign to the *western* towns. **Indifferent to** means unaffected by. And the reader who crosses out "peculiar" because it means "odd" has thrown the answer away.`
    },
    {
      id: 'advvc1-q3',
      type: 'quiz' as const,
      question: `The mussel's spread through the canal system was attributed for years to warming water, and the correlation looked clean: colonized reaches were, on average, warmer. Transplant experiments have now shown that larvae mature normally in the coldest reaches of the system. Meanwhile a plot of colonization dates against commercial traffic shows new populations appearing in the exact order that ports reopened to barge traffic after dredging. The species' distribution appears ______ to temperature and governed instead by where ballast water is discharged.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: [
        'attributable',
        'hostile',
        'essential',
        'indifferent'
      ],
      correctAnswer: 3,
      explanation: `Every option takes "to," so the relation decides. Larvae "mature normally in the coldest reaches," so temperature does not shape where the mussel lives: the distribution is unaffected by it, or "indifferent to" it. "Attributable to" restates the explanation the text has just overturned, and "governed instead by" requires the blank to deny temperature's role. "Hostile to" would claim that the species is harmed by temperature, which the transplant experiments rule out.`
    },
    {
      id: 'advvc1-q3b',
      type: 'quiz' as const,
      question: `The expedition's published account says that the party reached the pass on the ninth day. The cook's private diary, found in 1998, puts the arrival on the eleventh and mentions two days lost to fog that the published account never describes. Neither document can be checked against a third. The diary is thus ______ with the official version on the one point where both are specific, and historians must decide which author had less reason to shorten the journey.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: [
        'irreconcilable',
        'interchangeable',
        'contemporary',
        'familiar'
      ],
      correctAnswer: 0,
      explanation: `Name the relation: the ninth day against the eleventh, so the two documents cannot both be right, and historians "must decide" between them. "Irreconcilable with" states that. "Interchangeable with" is the reverse relation. "Contemporary with" may be true of when the diary was written, but "on the one point where both are specific" calls for agreement or conflict, not a date; "familiar with" would mean the cook had read the account, which nothing shows.`
    }
  ]
}
