export const lessonData = {
  topicSlug: 'act-english-sentence-structure-thirty-plus-act',
  sections: [
    {
      id: 'esst2-boundary',
      type: 'text' as const,
      content: `# Sentence Structure: 30+

**Part 2 of 3 — Finding Where One Clause Ends**

Reminder: two independent clauses need a period, a semicolon, a comma plus a FANBOYS word, or subordination. Hard items make you find exactly where the first clause stops.

### Conjunctive adverbs can sit anywhere

*However, therefore, instead, consequently, meanwhile* and *then* are not FANBOYS words. They can open the second clause or sit inside it:

- *The road was closed; however, the trail was open.*
- *The road was closed; the trail, however, was open.*
- *The road was closed; by noon, however, the trail was open.*

The semicolon goes at the **clause boundary**, which is not always next to *however*. Commas around *however* only mark it as an interrupter.

### Inverted clauses are still clauses

*Only then did she*, *Rarely has the river*, *Not until 1990 did the town*: the subject comes after a helping verb, but each one opens a complete independent clause. Joining it to the clause before with only a comma is a splice.

### Worked hard example

> The crew had expected to finish the tunnel by [spring, by late summer, however, the] drills were still grinding through granite.

- NO CHANGE
- spring; by late summer, however, the
- spring, by late summer; however, the
- spring by late summer, however, the

Clause 1 is *The crew had expected to finish the tunnel by spring*. Clause 2 opens with the phrase *by late summer*. The boundary is after *spring*, so the semicolon goes there: **spring; by late summer, however, the**. The third option puts the semicolon beside *however* but leaves *by late summer* stuck to clause 1, and the other two join the clauses with commas only.

### The trap

Strong students memorize "semicolon before however" and apply it mechanically. The real rule is "full stop at the boundary": put it before the second clause's first word, including any opening phrase.`,
    },
    {
      id: 'esst2-q1',
      type: 'quiz' as const,
      question: `The first batch of water samples arrived [contaminated, the second batch, therefore, had] to be collected under stricter controls.

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `contaminated, the second batch; therefore, had`,
        `contaminated; the second batch, therefore, had`,
        `contaminated the second batch, therefore, had`,
      ],
      correctAnswer: 2,
      explanation: `The first clause ends at "contaminated," and the second clause begins with its subject "the second batch," so the semicolon goes after "contaminated"; "therefore" only interrupts and takes a pair of commas. Putting the semicolon beside "therefore" splits the subject "the second batch" from its verb "had." The original joins the clauses with a comma alone, a splice, and "contaminated the second batch" has no join at all, a run-on.`,
    },
    {
      id: 'esst2-q2',
      type: 'quiz' as const,
      question: `The village had no electricity until [1962, not until a decade later did] most homes have running water.

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `1962 not until a decade later did`,
        `1962, not until a decade later, did`,
        `1962. Not until a decade later did`,
      ],
      correctAnswer: 3,
      explanation: `"Not until a decade later did most homes have running water" is a complete inverted clause, with the subject "most homes" after the helping verb "did," so it needs a full stop before it. The original joins the two clauses with a comma alone, a comma splice, and adding a second comma after "later" changes nothing about that. With no punctuation at all, the sentence is a run-on.`,
    },
    {
      id: 'esst2-and',
      type: 'text' as const,
      content: `### One sentence, two kinds of "and"

An *and* followed by a new subject and verb joins two clauses, so it takes a comma. An *and* followed only by a verb that shares the earlier subject joins a **compound predicate**, so it takes none. Hard items put both kinds in one sentence: judge each *and* separately.

> The crew patched the roof and replaced the gutters, and the tenants moved back in on Friday.

*and replaced*: no new subject, no comma. *and the tenants moved*: new subject and verb, comma.

### A semicolon can be followed by an opener

A semicolon needs a complete sentence on each side, but the sentence after it may begin with a dependent clause. *The dam was built in 1950; although it has held, its spillway is cracked.* Everything after the semicolon is one sentence: opener, comma, main clause. Students who believe "no dependent word after a semicolon" reject this correct form.

### Worked hard example

> The museum closed its east wing for [repairs; while the roof is replaced, the] mosaics will be shown in the lobby.

- NO CHANGE
- repairs, while the roof is replaced, the
- repairs while the roof is replaced, the
- repairs; the roof is replaced, the

After the semicolon, *while the roof is replaced, the mosaics will be shown in the lobby* is a complete sentence that opens with a dependent clause, so **NO CHANGE** is right. In the second and third options, the *while* clause can attach to either main clause, but nothing legal joins the two main clauses to each other: a comma splice. Removing *while* in the last option turns the opener into a clause of its own, so a comma splice appears after the semicolon.

### The trap

Strong students either comma every *and* in a long sentence or strip them all. Count subjects: a new subject after *and* earns a comma; a shared one does not.`,
    },
    {
      id: 'esst2-q3',
      type: 'quiz' as const,
      question: `Over the weekend, the volunteers [sorted the donated books, and shelved them by subject and the] library reopened on Monday morning.

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `sorted the donated books, and shelved them by subject, and the`,
        `sorted the donated books and shelved them by subject, and the`,
        `sorted the donated books and shelved them by subject and, the`,
      ],
      correctAnswer: 2,
      explanation: `The first "and" is followed only by the verb "shelved," which shares the subject "volunteers," so it takes no comma. The second "and" is followed by a new subject and verb, "the library reopened," so it joins two clauses and takes a comma before it. The original reverses the two decisions, and the comma-on-both option treats the compound predicate as a second clause.`,
    },
    {
      id: 'esst2-q4',
      type: 'quiz' as const,
      question: `The bakery stopped selling its famous rye bread in [2019; because the recipe] relied on a flour that was no longer milled, the owners could not make it the old way.

Which choice is correct?`,
      options: [`NO CHANGE`, `2019, because the recipe`, `2019 because the recipe`, `2019; the recipe`],
      correctAnswer: 0,
      explanation: `After the semicolon comes one complete sentence that opens with a dependent clause: "because the recipe relied on a flour that was no longer milled, the owners could not make it the old way." With a comma or no punctuation at "2019," the two main clauses are joined by only a comma, a comma splice. Dropping "because" makes the opener a clause of its own, so a splice appears after the semicolon.`,
    },
  ],
}
