export const lessonData = {
  topicSlug: 'sat-punctuation-advanced',
  sections: [
    {
      id: 'punc-adv-p2-traps',
      type: 'text' as const,
      content: `# Punctuation: Traps & Speed

**Part 2 of 3 — How the Wrong Answers Are Built**

### Trap 1: The Comma After a Long Subject

In Part 1 the answer was always a mark. In the hardest items the answer is often **no mark at all**. No single comma, dash or colon may stand between a subject and its verb, however far apart they are.

> The assumption that the bronze fittings found beside the harbor wall had been cast in a local ______ unchallenged for almost a century.

*Which choice completes the text so that it conforms to the conventions of Standard English?*

**Options:** *foundry, went*  /  *foundry went*  /  *foundry: went*  /  *foundry -- went*

The subject is *The assumption*. Its verb is *went*. Everything between them is one long *that* clause. Scan back from the blank for an opening comma or dash: there is none. Nothing opened, so nothing closes: **foundry went**.

**The trap** is **foundry, went**. After 20 words the sentence seems to need a pause, but a pause is not a rule. Paired subjects work the same way: *Neither the 1880 survey nor the map drawn a decade later shows the island* takes no mark before *shows*.

### Trap 2: The Verb That Comes First

> Preserved in the monastery's cellar ______ fourteen casks of vinegar, a hand-cranked press, and the account books of three abbots.

**Options:** *are: fourteen*  /  *are, fourteen*  /  *are -- fourteen*  /  *are fourteen*

The sentence is inverted. The verb is *are*, and the list after it is the subject: the casks, the press and the books *are preserved*. Subject and verb again: **are fourteen**.

**The trap** is the colon, because a list is coming. A colon needs a complete clause on its left, and *Preserved in the monastery's cellar are* stops in the middle of the thought.

### Trap 3: The Second Verb That Is Not a Second Clause

> The cooperative bought the abandoned cannery for a fraction of its assessed ______ within two years converted it into a market hall with forty stalls.

**Options:** *value and*  /  *value, and*  /  *value; and*  /  *value: and*

One subject, *The cooperative*, has two verbs, *bought* and *converted*. The right side has no subject of its own, so it is not a clause, and no comma goes before *and*: **value and**.

**The trap** is **value, and**, the rule for two complete clauses. Look for a second **subject**, not a second verb. *The cooperative bought the cannery, and its members converted it* has one, so it takes the comma. This sentence does not.`
    },
    {
      id: 'punc-adv-p2-q1',
      type: 'quiz' as const,
      question: `The hypothesis that the reservoir's algal blooms were being seeded by waterfowl arriving from lakes farther ______ within a single field season.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `south, collapsed`,
        `south collapsed`,
        `south -- collapsed`,
        `south: collapsed`
      ],
      correctAnswer: 1,
      explanation: `The subject is 'The hypothesis' and its verb is 'collapsed'; the long 'that' clause between them changes nothing. No single comma, dash or colon may separate a subject from its verb, and no paired mark opened earlier, so the answer is no punctuation. The comma is the long-modifier trap, and the colon also fails because a subject plus its modifier is not a complete clause.`
    },
    {
      id: 'punc-adv-p2-q2',
      type: 'quiz' as const,
      question: `The surveyor photographed each boundary marker at dawn ______ returned in the afternoon to log its coordinates under better light.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `and`,
        `, and`,
        `; and`,
        `: and`
      ],
      correctAnswer: 0,
      explanation: `'Photographed' and 'returned' share the single subject 'The surveyor,' so this is a compound predicate, not two independent clauses, and no comma belongs before the conjunction. The comma option applies the rule for two complete clauses, but 'returned in the afternoon...' has no subject of its own. The semicolon and the colon both require an independent clause on the right, and a subjectless verb phrase is not one.`
    },
    {
      id: 'punc-adv-p2-pairs',
      type: 'text' as const,
      content: `### Trap 4: The Pair You Must Finish

An interruption in the middle of a sentence takes two marks of the same kind: two commas, two dashes or two parentheses. Hard items supply one half and leave the other to you, so scan in both directions.

> The harbor's breakwater, which the original engineers had built from quarried limestone on the assumption that winter storms would never rise above the outer ______ rebuilt in concrete after the flood of 1953.

**Options:** *reef was*  /  *reef, was*  /  *reef; was*  /  *reef -- was*

This looks like Trap 1: a subject (*breakwater*), a long stretch, then the verb (*was rebuilt*). Scan back. A comma after *breakwater* opened a *which* clause, and it has to be closed before the verb: **reef, was**.

**The trap** is **reef was**, from over-applying "no comma between subject and verb." That rule bans a single mark. A pair enclosing an interruption is legal, and dropping its second half is the error. A dash cannot answer a comma.

**Trap 1 or Trap 4?** Both blanks sit just before the verb. Look behind you. If a comma follows the subject (*The breakwater, which...*), close it. If the modifier runs on from the subject with no mark (*The assumption that...*), add nothing.

### Trap 5: When the Interruption Contains Commas

> The novelist sent her three surviving notebooks ______ one from Lisbon, one from Tangier, and one from Marseille ______ to the university archive in 1978.

**Options (first blank, second blank):** *dash, dash*  /  *comma, comma*  /  *colon, comma*  /  *parenthesis, comma*

The interruption is a list with commas of its own, and the sentence carries on after it, so it must be opened and closed. Outer commas would blend with the inner ones and hide where the list starts and stops. **Dashes** keep the edges visible.

**The trap** is the comma version. It is a matched pair, which is why it tempts. Ask one more question: are there commas inside the interruption? If so, the outer marks must be dashes. A comma cannot close what a colon opens, and the parenthesis never closes at all.`
    },
    {
      id: 'punc-adv-p2-q3',
      type: 'quiz' as const,
      question: `The festival's oldest competition ______ dating to the 1920s and open only to amateur ensembles, will be retired next year.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `-- a category`,
        `: a category`,
        `, a category`,
        `; a category`
      ],
      correctAnswer: 2,
      explanation: `Scan forward from the blank: the interruption closes with a comma after 'ensembles,' so it must open with a comma, because interruptions take a matched pair. The dash creates a mismatched dash-comma pair. The colon and the semicolon each need a complete clause in front of them, and 'The festival's oldest competition' is only a subject.`
    },
    {
      id: 'punc-adv-p2-close',
      type: 'quiz' as const,
      question: `The orchard's oldest tree, planted by the farm's founders and grafted at least twice with cuttings from a neighboring ______ bears fruit every other autumn.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `estate still`,
        `estate: still`,
        `estate -- still`,
        `estate, still`
      ],
      correctAnswer: 3,
      explanation: `A comma after 'tree' opens the description 'planted by the farm's founders and grafted...', and that description must be closed with a second comma before the verb 'bears.' Leaving the mark out is the tempting error, since it looks like the rule against separating a subject from its verb, but that rule bans a single mark, not a pair. A dash cannot close what a comma opened, and a colon would need a complete clause on its left.`
    }
  ]
}
