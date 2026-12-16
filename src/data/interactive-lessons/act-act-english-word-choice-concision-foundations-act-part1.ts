export const lessonData = {
  topicSlug: 'act-english-word-choice-concision-foundations-act',
  sections: [
    {
      id: 'ewcf1-teach',
      type: 'text' as const,
      content: `# Word Choice & Concision: Foundations

**Part 1 of 2 — Saying It Once**

Many ACT English questions give four choices that all mean the same thing. Some are short and some are long. These questions test **concision**: saying an idea once, in as few words as the sentence needs.

### The one rule

When all four choices mean the same thing, pick the **shortest choice that still makes a complete, correct sentence and keeps the full meaning**.

### Redundancy: saying it twice

**Redundant** means repeated. A phrase is redundant when one word already holds the meaning of another word.

- *free gift*: a gift is already free.
- *repeat again*: *repeat* already means "do again."
- *small in size*: *small* already describes size.

Cut the extra word.

**Worked example 1.** *The bakery's [new, brand-new] oven bakes ninety loaves an hour.*

- NO CHANGE
- new, recently bought
- new
- brand-new and new

**Step 1.** Look at the choices. The same words come back in longer and shorter forms. That tells you the question is about concision.

**Step 2.** Find the repeat. *New* and *brand-new* mean the same thing.

**Step 3.** Pick the shortest choice that keeps the meaning. The answer is **new**.

### Wordiness: many words for one

A **wordy** phrase is not a repeat. It is just a long way to say something short.

| Wordy | Short |
|------|------|
| in order to | to |
| due to the fact that | because |
| at this point in time | now |
| make a decision | decide |

### The DELETE choice

Sometimes the last choice says **DELETE the bracketed portion**. That means "take these words out." It is a real answer, and it is often right.

**Worked example 2.** *Each night, the guard locks the gate [at night].*

**Step 1.** Cover the bracketed words and read: *Each night, the guard locks the gate.* That is a complete sentence.

**Step 2.** Ask if anything is lost. *Each night* already tells when, so nothing is lost.

**Step 3.** The answer is **DELETE the bracketed portion**.

### Combining two short sentences

Some stems ask which choice "most effectively combines" two sentences. If both sentences have the same subject, say the subject once and join the two things with *and*.

*Lena grows tomatoes. Lena also grows beans.* becomes *Lena grows tomatoes and beans.*

Two full sentences joined by only a comma is an error called a **comma splice**.

### The beginner's trap

The shortest choice is not always right. Read the whole sentence with your choice in it. If the sentence breaks or loses a fact, that short choice is wrong. Check in this order: grammar first, meaning second, length last.`,
    },
    {
      id: 'ewcf1-q1',
      type: 'quiz' as const,
      question: `By the end of the fair, the prize jar was [full up to the very top] with marbles.

Which choice is correct?`,
      options: [`NO CHANGE`, `full up to the top`, `full`, `completely full all the way`],
      correctAnswer: 2,
      explanation: `A jar that is full is already filled to the top, so "full" says everything the longer phrases say. The original and "full up to the top" both repeat the idea with "up to the top." "Completely full all the way" pads the same idea with two extra phrases.`,
    },
    {
      id: 'ewcf1-q2',
      type: 'quiz' as const,
      question: `[At this moment in time,] the town pool is closed for repairs.

Which choice is correct?`,
      options: [`NO CHANGE`, `Currently,`, `At the present moment in time,`, `At this current time now,`],
      correctAnswer: 1,
      explanation: `"At this moment in time" is a wordy way of saying "now," and "Currently" says it in one word. "At the present moment in time" swaps one long phrase for another. "At this current time now" says "now" three times, which is redundant.`,
    },
    {
      id: 'ewcf1-q3',
      type: 'quiz' as const,
      question: `After years of writing letters, the two pen pals finally met face to face [in person] at the train station.

Which choice is correct?`,
      options: [`NO CHANGE`, `together in person`, `in the flesh, in person`, `DELETE the bracketed portion`],
      correctAnswer: 3,
      explanation: `"Face to face" already means "in person," so the bracketed words repeat it. Without them the sentence is complete and loses nothing, so DELETE is right. "Together in person" and "in the flesh, in person" keep the repeat and add even more words.`,
    },
    {
      id: 'ewcf1-q4',
      type: 'quiz' as const,
      question: `Jamal plays the trumpet. Jamal also plays the piano.

Which choice most effectively combines the two sentences?`,
      options: [
        `Jamal plays the trumpet and the piano.`,
        `Jamal plays the trumpet, he also plays the piano.`,
        `Jamal plays the trumpet, and Jamal plays the piano as well too.`,
        `Playing the trumpet, the piano is also played by Jamal.`,
      ],
      correctAnswer: 0,
      explanation: `Both sentences are about Jamal, so the best version names him once and joins the two instruments with "and." Joining two full sentences with only a comma is a comma splice. The version with "Jamal" twice and "as well too" repeats itself, and "Playing the trumpet, the piano is also played" makes it sound as if the piano is playing the trumpet.`,
    },
  ],
}
