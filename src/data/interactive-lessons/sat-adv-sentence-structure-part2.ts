export const lessonData = {
  topicSlug: 'sat-sentence-structure-advanced',
  sections: [
    {
      id: 'ss-adv-p2-traps',
      type: 'text' as const,
      content: `# Sentence Structure: Traps & Speed

**Part 2 of 3 — Disguised Subjects and Matched Pairs**

**Disguise 1: the subject after the verb.** When a sentence opens with a phrase of place (*Among the…*, *Beneath the…*), the verb can come before its subject. Look to the right of the blank.

> Beyond the last row of olive trees, where the terraces had collapsed in the earthquake of 1908, ______ the ruins of two watchtowers.
>
> Which choice completes the text so that it conforms to the conventions of Standard English?

**Options:** rises / was rising / has risen / rose

**Turn it round.** *The ruins of two watchtowers ______ beyond the last row of olive trees.* The subject is *ruins*, plural. *Rises*, *was rising* and *has risen* are singular, so the answer is **rose**.

**The trap.** A singular verb matched to *row* or *earthquake*. Every noun left of the blank is inside a prepositional phrase or a *where* clause and cannot be the subject. Tense is a second check: *had collapsed* sets the scene in the past, which removes *rises* and *has risen* again.

### Disguise 2: *neither…nor* and *either…or*

With these pairs the verb agrees with the **nearer** subject, the one after *nor* or *or*.

- *Neither the editors nor the author **was** told.*
- *Neither the author nor the editors **were** told.*

The item makes the first half long and plural and the second half singular, so the plural stays in your ear. Read only from *nor* to the blank.

### Disguise 3: *along with* is not *and*

> The lead botanist, as well as the four students who had collected the seed samples, ______ at the herbarium until the last specimen was labeled.
>
> Which choice completes the text so that it conforms to the conventions of Standard English?

**Options:** remain / have remained / remained / were remaining

**Strike** the part between the commas. *Along with, together with, as well as* and *in addition to* never make a subject plural; only *and* does. *The lead botanist* is singular, and the three plural forms go: **remained**.

**The trap.** Five people stayed, so a plural verb matches the picture in your head. Grammar counts only the botanist.

**Two checks on one blank.** Hard items stack number and tense. Check number first, then the time marker, and do not stop after one check. In *Neither of the two ferries bought in 2015 ______ a crossing since the bridge opened*, the answer is *has missed*: *have missed* fails on number, and *missed* passes on number but fails on *since*.`
    },
    {
      id: 'ss-adv-p2-q1',
      type: 'quiz' as const,
      question: `Beneath the chapel's original floor ______ the foundations of a far older structure aligned to a different compass point.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `lies`,
        `was lying`,
        `has lain`,
        `lie`
      ],
      correctAnswer: 3,
      explanation: `The sentence is inverted. Turned round, it reads "The foundations…lie beneath the chapel's original floor," so the subject is the plural "foundations" and the verb is "lie." "Lies" agrees with "floor," which is only the object of the preposition "beneath." "Was lying" and "has lain" are singular as well, so they fail for the same reason.`
    },
    {
      id: 'ss-adv-p2-q3',
      type: 'quiz' as const,
      question: `The violinist, together with the quartet's two founding members and their longtime accompanist, ______ the disputed recording in a single afternoon session.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `have completed`,
        `complete`,
        `completed`,
        `were completing`
      ],
      correctAnswer: 2,
      explanation: `"Together with" does not build a plural subject, so strike the phrase between the commas: "The violinist ______ the disputed recording." The singular subject rules out the plural forms "have completed," "complete" and "were completing," each of which counts the other three musicians. "Completed" fits a singular subject and a session that is over.`
    },
    {
      id: 'ss-adv-p2-pairs',
      type: 'text' as const,
      content: `### Matched pairs

Some conjunctions come in two parts: *not only…but also*, *not…but*, *either…or*. Comparisons work the same way: *less…than*, *more…than*, *as much…as*. Whatever form follows the first part must follow the second.

**Method: copy the first word.** Look at the word straight after the first marker. The blank, after the second marker, must begin with the same kind of word, and very often with the same word: *known less **for** its wine than **for** its quarries*. This is matching, and it should take ten seconds.

### Worked example: the preposition repeats

> The jury commended the documentary not only for the patience of its camerawork but also ______ it showed in letting its subjects contradict one another.
>
> Which choice completes the text so that it conforms to the conventions of Standard English?

**Options:** the restraint / because of the restraint / for the restraint / restraint that

**Copy.** After *not only* comes *for* + a noun phrase, so after *but also* comes *for* + a noun phrase: **for the restraint**.

**The trap.** *The restraint*. It reads smoothly, because the earlier *for* seems to carry over. It would carry over if it stood before the pair: *commended it for not only the patience but also the restraint*. Here *for* stands after *not only*, so it belongs to the first half alone. *Because of the restraint* has the right meaning in the wrong form.

### Worked example: clause with clause

> The printer's almanacs sold well not because their forecasts were accurate but ______ their jokes were repeated in every tavern in the colony.
>
> Which choice completes the text so that it conforms to the conventions of Standard English?

**Options:** since / because / for / on account of

**Copy.** After *not* comes *because* + a clause, so after *but* comes **because**. **The trap.** *Since*: same meaning, and it also takes a clause. A matched pair repeats its own word; a synonym is a change of form.`
    },
    {
      id: 'ss-adv-p2-q2',
      type: 'quiz' as const,
      question: `The fellowship rewards candidates not only for the originality of their research but also ______ to explain that research to nonspecialists.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `because they are able`,
        `for their ability`,
        `their ability`,
        `being able`
      ],
      correctAnswer: 1,
      explanation: `"Not only" is followed by "for" and a noun phrase, so "but also" must be followed by the same form: "for their ability." "Their ability" drops the preposition, which stands after "not only" and so does not carry over. "Because they are able" switches to a clause, and "being able" to an -ing phrase that matches nothing in the first half.`
    },
    {
      id: 'ss-adv-p2-q4',
      type: 'quiz' as const,
      question: `Historians now agree that the border dispute was settled less by the arguments of the two governments' lawyers than ______ a drought that made the contested wells worthless.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `by`,
        `because of`,
        `due to`,
        `with`
      ],
      correctAnswer: 0,
      explanation: `The word after "less" is "by," so the word after "than" must be "by": "settled less by the arguments…than by a drought." "Because of" and "due to" give the same sense but change the form, so the two halves of the comparison no longer match. "With" is a preposition, but it is not the one the first half uses, and "settled with a drought" does not say that the drought did the settling.`
    }
  ]
}
