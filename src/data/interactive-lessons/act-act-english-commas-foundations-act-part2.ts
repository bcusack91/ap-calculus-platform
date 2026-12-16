export const lessonData = {
  topicSlug: 'act-english-commas-foundations-act',
  sections: [
    {
      id: 'ecmf2-teach',
      type: 'text' as const,
      content: `# Commas: Foundations

**Part 2 of 2 — Extra Information and Splitting Commas**

Some commas come in **pairs**. Other commas are wrong because they **split** two words that belong together. Here is how to handle both.

### Extra information gets two commas

**Extra information** is a detail the sentence does not need. When it sits in the middle of a sentence, it gets a comma **before** it and a comma **after** it, like two hands holding it.

*My aunt, who lives in Ohio, sends us apples.*

### The lift-out test

Cover the words between the commas and read what is left.

- If what is left is still a full, clear sentence, the words were extra. Use two commas.
- If what is left is broken or vague, the words were needed. Use no commas.

"My aunt sends us apples" is a full sentence, so "who lives in Ohio" is extra.

**Worked example.** *Our dog, a small brown [terrier sleeps] most of the day.*

**Step 1.** A comma opens something after "dog."

**Step 2.** Lift out "a small brown terrier." What is left is "Our dog sleeps most of the day." That is complete.

**Step 3.** So the phrase is extra, and it needs a closing comma. The answer is **terrier, sleeps**.

### The trap: one comma alone

Extra information in the middle of a sentence takes **two** commas. One comma by itself is the most common wrong answer. When you see a comma open a phrase, look for the comma that closes it.

### Needed information gets no commas

Some words tell you **which one**. They are needed, so they take no commas.

*The bike that has a flat tire is mine.* Lift out "that has a flat tire" and you get "The bike is mine." Which bike? The meaning is lost, so the words are needed. A good rule: **never put a comma before "that."**

### Never split a subject from its verb

The **subject** is who or what does the action, and the **verb** is the action. One comma may never sit between them, even when the subject is long.

- Wrong: *The boxes in the hall, are heavy.*
- Right: *The boxes in the hall are heavy.*

**Worked example.** *The students in the back [row, laughed] at the joke.*

**Step 1.** The verb is "laughed." Ask who laughed: "the students in the back row." That whole group of words is the subject.

**Step 2.** A comma after "row" splits the subject from its verb. The answer is **row laughed**.

### Never split a verb from its object

The **object** is the thing that receives the action: in *Ben fixed the bike*, the object is *the bike*. No comma goes between a verb and its object. The object can be a whole group of words that starts with "that."

- Wrong: *The coach said, that practice was canceled.*
- Right: *The coach said that practice was canceled.*`,
    },
    {
      id: 'ecmf2-q1',
      type: 'quiz' as const,
      question: `The town pool, which opens in [June stays] open until the end of August.

Which choice is correct?`,
      options: [`NO CHANGE`, `June stays,`, `June, stays`, `June; stays`],
      correctAnswer: 2,
      explanation: `A comma after "pool" opens the extra information "which opens in June," so a second comma must close it after "June." Lift it out and "The town pool stays open until the end of August" is complete. The original never closes the pair, a comma after "stays" splits the verb from the rest of the sentence, and a semicolon cannot sit between a subject and its verb.`,
    },
    {
      id: 'ecmf2-q2',
      type: 'quiz' as const,
      question: `[Mr. Lopez the school's music teacher] plays the trumpet in a jazz band.

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `Mr. Lopez; the school's music teacher,`,
        `Mr. Lopez the school's music teacher,`,
        `Mr. Lopez, the school's music teacher,`,
      ],
      correctAnswer: 3,
      explanation: `Lift out "the school's music teacher" and "Mr. Lopez plays the trumpet in a jazz band" is still complete, so the phrase is extra and needs a comma on each side. The original has no commas at all. The choice with only a comma after "teacher" closes a pair that never opened, and a semicolon cannot set off a describing phrase.`,
    },
    {
      id: 'ecmf2-q3',
      type: 'quiz' as const,
      question: `The [sandwich that I ordered] came with a pickle on the side.

Which choice is correct?`,
      options: [`NO CHANGE`, `sandwich, that I ordered,`, `sandwich that I ordered,`, `sandwich, that I ordered`],
      correctAnswer: 0,
      explanation: `"That I ordered" tells which sandwich is meant, so it is needed and takes no commas; the sentence is correct as written. The two-comma choice treats it as extra information and puts a comma before "that." A single comma after "ordered" splits the subject from its verb "came," and a single comma after "sandwich" opens a pair that never closes.`,
    },
    {
      id: 'ecmf2-q4',
      type: 'quiz' as const,
      question: `At the assembly, the principal [explained, that the] school would close early on Friday.

Which choice is correct?`,
      options: [`NO CHANGE`, `explained that the`, `explained that, the`, `explained; that the`],
      correctAnswer: 1,
      explanation: `"That the school would close early on Friday" is what the principal explained, so it is the object of the verb, and no comma goes between them. The original splits the verb from its object. A comma after "that" breaks the object apart, and a semicolon needs a complete sentence on each side.`,
    },
  ],
}
