export const lessonData = {
  topicSlug: 'act-english-adding-deleting-purpose-thirty-plus-act',
  sections: [
    {
      id: 'eadt2-function',
      type: 'text' as const,
      content: `# Adding, Deleting & Writer's Purpose: 30+

**Part 2 of 3 — Function and the Relevant Detail**

Reminder: for "primarily serves to" and "would primarily lose," state the sentence's job in your own words before reading the choices.

### Jobs that depend on the next sentence

Easy function items ask for an example or a reason. Hard ones ask for a job that only appears once you read what follows.

- **Setup for a turnaround.** An early doubt, prediction or protest that a later sentence overturns. Signals after it: **however, yet, the same, instead, to their surprise**.
- **Concession and answer.** "That is true, but..." grants a point, then shrinks it.
- **Change of view.** "I used to think... now I think..." marks a shift in the speaker.
- **Qualification.** A clause that limits a claim, such as "though the power may still come from coal."

### Worked hard example

> [1] When the Ludlow city council proposed closing Front Street to cars on weekends, nearly every shop owner on the street signed a petition against it. [2] The closure went ahead in 2019. [3] Two summers later, weekend sales on Front Street were up by a third, and the same owners asked the council to close the street on Fridays too.

If Sentence 1 were deleted, the paragraph would primarily lose:

- the protest that makes the owners' later request a reversal
- evidence that the closure raised sales
- the reason the council proposed the closure
- the year the closure began

**Reasoning.** "The same owners" in Sentence 3 matters only because they once fought the closure. Delete Sentence 1 and the turnaround vanishes. The sales evidence is in Sentence 3, the year is in Sentence 2, and no reason for the proposal is ever given. Answer: **the protest that makes the owners' later request a reversal**.

**Trap.** The most common wrong answer names what a neighboring sentence does. Cover the bracketed sentence and ask what is actually missing.`,
    },
    {
      id: 'eadt2-q1',
      type: 'quiz' as const,
      question: `Critics of the Harbor Point seawall note that it cost twice its original estimate. [Last October, a storm flooded every unprotected block along the shore, yet the streets behind the wall stayed dry.]

The bracketed sentence primarily serves to:`,
      options: [
        `admit that the wall went far over its planned budget`,
        `offer evidence that the wall was worth its high cost`,
        `explain why the price of the wall rose so sharply`,
        `show that critics opposed the wall from the beginning`,
      ],
      correctAnswer: 1,
      explanation: `The first sentence states the critics' complaint, and the bracketed sentence answers it with a result: the wall kept its streets dry while unprotected blocks flooded. The admission about the budget belongs to the first sentence, not this one, which is the neighboring-sentence mistake. The sentence gives no cause for the cost increase and says nothing about when the critics began to object.`,
    },
    {
      id: 'eadt2-q2',
      type: 'quiz' as const,
      question: `[1] Ecologist Mara Quist set out to show that the wolves returning to Elk Basin were killing too many deer. [2] Over three winters, she fitted 60 deer with radio collars and tracked them. [3] Her data told a different story: the herd grew, because the wolves took mostly old and sick animals. [4] She now speaks in favor of the wolves at public meetings.

If the writer deleted Sentence 1, the paragraph would primarily lose:`,
      options: [
        `evidence that the deer herd grew after the wolves returned`,
        `a description of how Quist tracked the deer in the basin`,
        `an explanation of why wolves tend to hunt weaker animals`,
        `the expectation that makes Quist's findings a reversal`,
      ],
      correctAnswer: 3,
      explanation: `"A different story" in Sentence 3 and her later support in Sentence 4 matter only because Sentence 1 says she expected the opposite; without it, the turnaround disappears. The growth of the herd is reported in Sentence 3 and the radio collars in Sentence 2, so those choices name what neighboring sentences do. The paragraph never explains why wolves choose weaker prey.`,
    },
    {
      id: 'eadt2-relevant',
      type: 'text' as const,
      content: `### "The most relevant information at this point"

All four choices are true, and most are on the paragraph's subject. The right one is the only one that fits **this spot**.

1. **Look ahead.** If the next sentence says *that distance, those stakes, the bell, this habit*, the bracketed sentence must supply the thing pointed to.
2. **Look back.** It should continue the exact point of the sentence before, not just its topic.
3. **NO CHANGE is often right.** When the original already sets up the next sentence, a more colorful choice is the trap.

### Worked hard example

> Every autumn, Hanna Ruiz paddles the length of the Sable River to count heron nests. [She has made the trip nine times since 2016.] That distance is why she carries a full week of food in her canoe.

Which choice is most relevant at this point?

- NO CHANGE
- Herons build their nests high in dead trees along the bank.
- The river winds for ninety miles from the hills to the coast.
- Herons are among the tallest birds found in North America.

**Reasoning.** "That distance" needs a distance to point back to, and only the ninety miles supplies one. It also continues the first sentence's idea of paddling the river's length. Nine trips is a count, not a distance, so NO CHANGE fails. Answer: **The river winds for ninety miles from the hills to the coast.**

**Trap.** The nest detail feels most on topic, since the trip is about herons. It still leaves "that distance" pointing at nothing.`,
    },
    {
      id: 'eadt2-q3',
      type: 'quiz' as const,
      question: `Beekeeper Tomas Reyes trucks his hives to the almond orchards each February. [The trees bloom for only about two weeks, and each flower must be visited by a bee to become a nut.] That narrow window is why growers pay him to bring all forty of his hives at once.

Given that all the choices are true, which one provides the most relevant information at this point in the paragraph?`,
      options: [
        `NO CHANGE`,
        `Reyes has been keeping bees since he was twelve years old.`,
        `Almonds are grown on more than a million acres in the state.`,
        `Each of his hives can hold as many as 40,000 honeybees.`,
      ],
      correctAnswer: 0,
      explanation: `"That narrow window" in the next sentence needs a short span of time to refer to, and only the original's two-week bloom supplies one, so NO CHANGE is right. The hive count is tempting because the next sentence mentions forty hives, but it leaves "that narrow window" with nothing to point back to. Reyes's start in beekeeping and the state's acreage are on the subject but explain nothing about timing.`,
    },
    {
      id: 'eadt2-q4',
      type: 'quiz' as const,
      question: `The Larkin Trail was closed for most of last summer. [The trail runs for twelve miles along the Pell River.] Crews used the months to replace those crossings, and the trail reopened in September with eleven new bridges.

Given that all the choices are true, which one provides the most relevant information at this point in the paragraph?`,
      options: [
        `NO CHANGE`,
        `Last summer was one of the wettest on record in the region.`,
        `Hikers had reported that its wooden footbridges were unsafe.`,
        `It is one of the most popular hiking trails in the whole state.`,
      ],
      correctAnswer: 2,
      explanation: `The bracketed sentence must explain the closure and give "those crossings" in the next sentence something to point back to, and only the report of unsafe footbridges does both. The wet summer sounds like a cause for the closure but never mentions crossings, so "those crossings" is left without a referent. The trail's length and its popularity are true but connect to neither neighbor.`,
    },
  ],
}
