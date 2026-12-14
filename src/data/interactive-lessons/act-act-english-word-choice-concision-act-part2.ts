export const actEngWordsPart2Data = {
  topicSlug: 'act-english-word-choice-concision-act',
  sections: [
    {
      id: 'ewc2-confused',
      type: 'text' as const,
      content: `# Word Choice & Concision

**Part 2 of 3 — The Right Word: Confused Pairs, Idioms and Precision**

Some questions offer four choices of about the same length, so length cannot decide. You have to know which word is right.

### Commonly confused words

| Word | Use | Example |
|------|------|------|
| **affect** | verb: to influence | Noise affects sleep. |
| **effect** | noun: a result | Noise has an effect on sleep. |
| **than** | comparison | taller than Sam |
| **then** | time, what comes next | we ate, then left |
| **fewer**, **number** | things you can count | fewer cars, a number of cars |
| **less**, **amount** | what you cannot count | less traffic, an amount of traffic |

Quick tests: if *an* or *the* fits in front, you need **effect**. If you could count them one by one, you need **fewer** and **number**. Write *could have*, never *could of*.

### Idiomatic prepositions

Some words always take one fixed preposition. No rule explains it.

*capable **of***, *aware **of***, *interested **in***, *rely **on***, *focus **on***, *insist **on***, *an effect **on***, *responsible **for***, *differ **from***, *distinguish one **from** another*

### Worked example

> The long drought had a lasting [affect on] the valley's orchards.

- NO CHANGE
- effect on
- effect to
- affect to

1. **Spot the test.** The choices swap *affect* for *effect* and *on* for *to*, so two things are tested.
2. **Noun or verb?** "A lasting ___" follows *a*, so a noun is needed: *effect*.
3. **Which preposition?** Something has an effect **on** something else. The answer is "effect on".

### The trap

When the choices differ only in a small word (*of, to, on, for*), do not look for a grammar rule. Find the word just before the brackets and ask which preposition it always takes.`
    },
    {
      id: 'ewc2-q1',
      type: 'quiz' as const,
      question: `This year the food drive collected [less cans then] it did last year, but it brought in more cash donations.

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `less cans than`,
        `fewer cans than`,
        `fewer cans then`,
      ],
      correctAnswer: 2,
      explanation: `Cans can be counted one by one, so the word is "fewer," and the sentence compares this year with last year, so it needs "than." The original gets both words wrong. "Less cans than" fixes only the comparison, and "fewer cans then" fixes only the counting word.`
    },
    {
      id: 'ewc2-q2',
      type: 'quiz' as const,
      question: `The documentary focuses [at] the divers who map underwater caves in the Yucatan.

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `on`,
        `to`,
        `with`,
      ],
      correctAnswer: 1,
      explanation: `The verb "focus" takes the preposition "on": a film focuses on its subject. "Focuses at," "focuses to" and "focuses with" are not standard English. When the choices are all prepositions, the word just before the brackets decides.`
    },
    {
      id: 'ewc2-precise',
      type: 'text' as const,
      content: `### Precise word choice

Sometimes the four choices are different words with similar dictionary meanings. Only one fits **this** sentence.

**Method**

1. Find the clue in the sentence: what is doing the action, and to what?
2. Try each word and ask what it literally means.
3. Reject words that are too vague, too strong, or normally used for a different kind of thing.

### Worked example: near-synonyms

> The lighthouse lamp [emits] a beam that sailors can see from twenty miles away.

- NO CHANGE
- expels
- ejects
- evicts

All four words mean "sends out", but each belongs with different things. A school *expels* a student. A machine *ejects* a disc. A landlord *evicts* a tenant. Light is *emitted*, so NO CHANGE is correct. Never change a word only because the other choices look fancier.

### Vague versus specific

Words like *things, stuff, did, got, good* and *a lot* tell the reader almost nothing. When one choice names the exact action, the ACT wants that one.

| Vague | Specific |
|------|------|
| got a prize | won a prize |
| did the fence | repaired the fence |
| looked at the map | studied the map |

> Over thousands of years, the river [made] a deep canyon through the sandstone.

- NO CHANGE
- carved
- did
- chopped

"Made" and "did" are vague. "Chopped" is specific but wrong, because chopping means quick blows with a blade. A river cuts slowly, so "carved" is the precise word.

### The trap

The most impressive word is often the wrong one. A plain word that fits exactly beats a long word that almost fits. And unlike a concision question, a precision question can have a right answer that is not the shortest.`
    },
    {
      id: 'ewc2-q3',
      type: 'quiz' as const,
      question: `After the flood, volunteers [did] the damaged library shelves in a single weekend, cutting and fitting new boards.

Which choice is most precise?`,
      options: [
        `NO CHANGE`,
        `rebuilt`,
        `handled`,
        `dealt with`,
      ],
      correctAnswer: 1,
      explanation: `The detail about cutting and fitting new boards shows that the volunteers built the shelves again, and "rebuilt" names that action exactly. "Did," "handled" and "dealt with" are vague: each could mean cleaning, moving or throwing the shelves away.`
    },
    {
      id: 'ewc2-q4',
      type: 'quiz' as const,
      question: `Each spring, the snow on the peaks [dissolves], filling the streams in the valley below.

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `evaporates`,
        `liquidates`,
        `melts`,
      ],
      correctAnswer: 3,
      explanation: `Snow that warms and turns to water melts, and that water is what fills the streams. "Dissolves" means mixing into a liquid, as sugar does in tea. "Evaporates" would send the water into the air, not the streams, and "liquidates" is a business term for selling off property.`
    },
  ],
}
