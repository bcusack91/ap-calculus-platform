export const lessonData = {
  topicSlug: 'act-english-sentence-structure-thirty-plus-act',
  sections: [
    {
      id: 'esst1-buried',
      type: 'text' as const,
      content: `# Sentence Structure: 30+

**Part 1 of 3 — Buried Subjects and Phrases That Fake a Clause**

Reminder: a sentence needs a subject and a main verb. An -ing word with no helper, a to-verb, and any verb inside a *who/which/that* clause do not count. Hard items hide the missing verb behind long interrupters.

### Strip the sentence to its skeleton

1. **Cross out every describing interrupter** set off by a pair of commas (a *which* or *who* clause, an aside).
2. **Find the true subject.** It may be a whole phrase: a **gerund** (*Restoring the mural*), a **noun clause** (*What surprised the crew*), or a noun with a *that* clause (*The claim that bats are blind*).
3. **Count verbs by owner.** A *that* clause needs its own verb, and then the main subject needs another one.

Once the skeleton is complete, leave it alone. *What surprised the crew most was the cost* is finished; a period or an added *it* would break it.

### Worked hard example

> Mapping the cave system, which runs for eleven miles beneath the ridge, [requiring] four seasons of work by a team of volunteers.

- NO CHANGE
- required
- which required
- and requiring

**Skeleton.** Cross out the *which* clause: *Mapping the cave system ___ four seasons of work.*

**Subject.** *Mapping the cave system* is a gerund phrase acting as one noun. *Mapping* looks like a verb, but here it is the subject.

**Verb.** The subject has no verb yet. *Requiring* and *and requiring* lack a helper, and *which required* only opens a second describing clause. The answer is **required**.

### The trap

Strong students see a real verb inside the interrupter (*runs*), or an -ing word at the front, and feel the sentence is finished. It is not. Each subject needs its own verb, and a describing clause's verb never serves the main subject.`,
    },
    {
      id: 'esst1-q1',
      type: 'quiz' as const,
      question: `The long-held belief that ravens, which often hide food in dozens of separate places, [remembering] each hiding spot was tested in a series of field trials.

Which choice is correct?`,
      options: [`NO CHANGE`, `remember`, `to remember`, `having remembered`],
      correctAnswer: 1,
      explanation: `Cross out the "which" clause: "The long-held belief that ravens ___ each hiding spot was tested." The main subject "belief" already has its verb, "was tested," but "ravens" inside the "that" clause needs one too, and "remember" is the only real verb offered. "Remembering" and "having remembered" are -ing forms with no helper, and "to remember" is a to-verb, so each leaves the clause without a verb.`,
    },
    {
      id: 'esst1-q2',
      type: 'quiz' as const,
      question: `What the committee decides about the old gymnasium, which has stood empty since the new school [opened, will] shape the district's budget for a decade.

Which choice is correct?`,
      options: [`NO CHANGE`, `opened. It will`, `opened; it will`, `opened, shaping`],
      correctAnswer: 0,
      explanation: `Cross out the "which" clause and the skeleton reads "What the committee decides about the old gymnasium will shape the district's budget," a complete sentence whose subject is the whole "What" clause, so no change is needed. A period or a semicolon cuts that subject off from its verb and leaves the first part a fragment, and the added "it" gives the verb a second subject. "Shaping" is an -ing form with no helper, so that version has no main verb.`,
    },
    {
      id: 'esst1-fakes',
      type: 'text' as const,
      content: `### Noun phrases that look like sentences

A noun followed by a *that, who* or *which* clause is still only a noun phrase. *A festival that draws thousands* contains a verb (*draws*), but the verb belongs to *that*, not to *festival*. Such a phrase can rename the noun just before it (an **appositive**) after a comma, but it cannot follow a period or a semicolon, which need a complete sentence.

### Absolute phrases: noun plus -ing

A noun followed by an -ing word (*each wave pounding the rocks*, *its sails torn*) is an **absolute phrase**. It describes the whole sentence and attaches with a comma. Change the -ing word to a real verb (*each wave pounded the rocks*) and it becomes a sentence, so a comma alone becomes a splice.

The options often differ by one small change: *that honors* versus *honors*, *leaving* versus *left*. Decide whether each version is a phrase or a clause, then punctuate it.

### Worked hard example

> The expedition reached the summit just after [dawn; its members photographing] the glacier below before the clouds rolled in.

- NO CHANGE
- dawn, its members photographing
- dawn, its members photographed
- dawn. Its members photographing

*Its members photographing the glacier* is a noun plus an -ing word with no helper: a phrase. After a semicolon or a period it is a fragment, which rules out the first and last options. *Its members photographed the glacier* is a full sentence, so joining it with only a comma is a splice. The answer is **dawn, its members photographing**.

### The trap

A verb inside the phrase makes it feel complete. *A marker that honors the founders* contains *honors*, so a strong student reads it as a sentence and accepts a semicolon before it. Ask who does the verb. If the answer is *that, which* or *who*, the group is still a phrase.`,
    },
    {
      id: 'esst1-q3',
      type: 'quiz' as const,
      question: `Visitors to the island almost always photograph the old stone [lighthouse. A tower that guided] fishing boats past the reef for two centuries.

Which choice is correct?`,
      options: [`NO CHANGE`, `lighthouse; a tower that guided`, `lighthouse, a tower that guided`, `lighthouse, a tower guided`],
      correctAnswer: 2,
      explanation: `"A tower that guided fishing boats past the reef" is a noun phrase, because "guided" belongs to "that," so it cannot stand after a period or a semicolon; a comma lets it rename the lighthouse. Treating the verb inside the phrase as a main verb is the mistake behind both the period and the semicolon. Dropping "that" makes "a tower guided fishing boats" a full sentence, so the comma becomes a splice.`,
    },
    {
      id: 'esst1-q4',
      type: 'quiz' as const,
      question: `The orchard produced a record harvest this [autumn, each tree yielded] nearly twice its usual crop of apples.

Which choice is correct?`,
      options: [`NO CHANGE`, `autumn each tree yielded`, `autumn; each tree yielding`, `autumn, each tree yielding`],
      correctAnswer: 3,
      explanation: `"Each tree yielded nearly twice its usual crop" is a complete sentence, so a comma alone is a comma splice and no punctuation is a run-on. Changing "yielded" to "yielding" turns it into an absolute phrase that a comma can attach. That phrase has no main verb, so it cannot follow a semicolon.`,
    },
  ],
}
