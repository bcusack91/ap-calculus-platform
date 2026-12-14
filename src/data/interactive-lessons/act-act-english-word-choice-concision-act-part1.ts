export const actEngWordsPart1Data = {
  topicSlug: 'act-english-word-choice-concision-act',
  sections: [
    {
      id: 'ewc1-redundancy',
      type: 'text' as const,
      content: `# Word Choice & Concision

**Part 1 of 3 — Concision: Redundancy and Wordiness**

Every ACT English section has several questions in which all four choices say the same thing. They test **concision**: say the idea once, in the fewest words.

### The rule

When the choices mean the same thing, pick the **shortest one that is grammatical and keeps the full meaning**.

### Redundancy

A phrase is **redundant** when it repeats what another word already says.

| Redundant | Why | Fix |
|------|------|------|
| returned back | *return* means go back | returned |
| annual event each year | *annual* means each year | annual event |
| first began | a beginning is always first | began |

### Worked example

> Scientists were puzzled by the [sudden, abrupt drop] in the lake's water level.

Which choice is correct?

- NO CHANGE
- sudden drop that came abruptly
- sudden drop
- abrupt drop, sudden and quick,

1. **Spot the test.** The choices reuse the same words in longer and shorter versions. That pattern means concision.
2. **Find the repeat.** *Sudden* and *abrupt* mean the same thing, so one of them has to go.
3. **Pick the shortest that works.** "Sudden drop" says it once.

### The trap: a repeat in another sentence

The first copy of the idea can sit in a different sentence.

> The barn was built in 1902. [More than a century old, the] building still shelters forty cows.

The first sentence already gives the barn's age, so the best choice is simply "The". Always reread the sentence **before** the brackets.`
    },
    {
      id: 'ewc1-q1',
      type: 'quiz' as const,
      question: `The two rival bakeries agreed to [cooperate together] on a booth for the spring street fair.

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `cooperate jointly with each other`,
        `cooperate`,
        `work cooperatively together`,
      ],
      correctAnswer: 2,
      explanation: `"Cooperate" already means "work together," so it needs no helper. The original adds "together," and "jointly with each other" and "cooperatively together" repeat the same idea in more words. The one-word choice keeps the full meaning.`
    },
    {
      id: 'ewc1-q2',
      type: 'quiz' as const,
      question: `Ines woke at five o'clock to catch the first ferry. [At that early morning hour, the] harbor was silent except for the gulls.

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `At that hour, the`,
        `At five o'clock in the early morning, the`,
        `At that early hour of the morning, the`,
      ],
      correctAnswer: 1,
      explanation: `The first sentence already says it was five o'clock when Ines woke, so "early" and "morning" tell the reader nothing new. "At that hour" points back to the time without repeating it. The original and the other two choices each restate the time of day that the first sentence gave.`
    },
    {
      id: 'ewc1-wordy',
      type: 'text' as const,
      content: `### Wordiness

A **wordy** phrase is not a repeat. It just uses many words to do the job of one.

| Wordy | Concise |
|------|------|
| due to the fact that | because |
| in order to | to |
| at this point in time | now |
| has the ability to | can |
| made the decision to | decided to |
| it was the coach who chose | the coach chose |

Also watch for "the reason is because". *Reason* already means *because*, so write "the reason is that".

### Worked example: the DELETE choice

> The twins crossed the finish line at the same time [simultaneously].

- NO CHANGE
- at once together
- in the same moment
- DELETE the bracketed portion

"DELETE the bracketed portion" is a real answer, not a trick. Test it: take the words out and reread. If the sentence is still complete and nothing is lost, DELETE is right. Here "at the same time" already says *simultaneously*, and each of the other choices says it a second time.

### The limit: shortest is not always right

The shortest choice is wrong when it **breaks the grammar** or **drops meaning the sentence needs**.

> The clinic stays open late on Thursdays [so that nurses can see] patients who work during the day.

- NO CHANGE
- so that nurses can have the ability to see
- see
- for the purpose of nurses seeing

"See" is the shortest, but "stays open late on Thursdays see patients" is not a sentence. "Have the ability to" and "for the purpose of" are padding. NO CHANGE is correct.

> **Order of checks:** grammar first, meaning second, length last.`
    },
    {
      id: 'ewc1-q3',
      type: 'quiz' as const,
      question: `[Due to the fact that the bridge was icy,] the marathon organizers moved the starting line two blocks south.

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `On account of the fact of the bridge's ice,`,
        `In view of the fact that ice was on the bridge,`,
        `Because the bridge was icy,`,
      ],
      correctAnswer: 3,
      explanation: `"Due to the fact that" is a five-word way of saying "because." The choices that begin "On account of the fact" and "In view of the fact" swap one padded phrase for another. "Because the bridge was icy" gives the same reason in the fewest words.`
    },
    {
      id: 'ewc1-q4',
      type: 'quiz' as const,
      question: `Before the hike, the ranger gave each visitor [a whistle and a paper map].

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `a whistle to blow and a map made of paper`,
        `a whistle and also, in addition, a paper map`,
        `DELETE the bracketed portion`,
      ],
      correctAnswer: 0,
      explanation: `The original is already as short as it can be while still saying what the ranger handed out. Deleting it leaves "gave each visitor," which no longer tells the reader what was given, so the shortest choice drops needed meaning. "To blow" and "made of paper" are padding, and "also, in addition" says "and" three times.`
    },
  ],
}
