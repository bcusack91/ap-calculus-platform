export const lessonData = {
  topicSlug: 'act-english-commas-foundations-act',
  sections: [
    {
      id: 'ecmf1-teach',
      type: 'text' as const,
      content: `# Commas: Foundations

**Part 1 of 2 — Openers, Lists and Pairs**

A **comma** is a small mark that shows where one part of a sentence ends and the next part begins. On the ACT, a comma question is easy to spot: the words in the choices stay the same, and only the commas move. Every comma needs a job. If you cannot name its job, leave it out.

### Two words you need

The **subject** is who or what the sentence is about. The **verb** is what the subject does. In *The dog barked*, the subject is *dog* and the verb is *barked*.

### Job 1: a comma after an opener

An **opener** is a word or group of words that comes before the subject. One comma goes after it.

- *Sadly, the game was canceled.*
- *After lunch, the class went outside.*

**Worked example.** *[Yesterday the] bus came late.*

**Step 1.** Find the subject and the verb: *bus came*.

**Step 2.** "Yesterday" comes before the subject, so it is an opener.

**Step 3.** One comma goes after it. The answer is **Yesterday, the**.

### Job 2: commas in a list

A **list** has three or more items. A comma goes after every item except the last one, so the last comma comes just before "and."

*We need eggs, milk, and flour.*

**Worked example.** *Jo packed a [hat gloves and] a scarf.*

**Step 1.** Count the items: hat, gloves, scarf. That is three.

**Step 2.** Three items make a list, so a comma follows each of the first two.

**Step 3.** Nothing goes after "and." The answer is **hat, gloves, and**.

### A pair is not a list

Two items joined by "and" are a **pair**. A pair takes no comma.

- Right: *We need eggs and milk.*
- Wrong: *We need eggs, and milk.*

### No comma right after "and" or "but"

Words like *and*, *but* and *or* are **conjunctions**: they join things. A comma never comes right after one.

- Wrong: *The room was small, but, it was bright.*
- Right: *The room was small, but it was bright.*

### No comma before "of," "in" or "at"

Words like *of, in, on, at, with, for* and *from* are **prepositions**. Each one starts a short phrase that tells more about the word just before it. No comma goes in front of a preposition, and none goes right after it.

- Right: *a cup of tea*, *the house on the hill*
- Wrong: *a cup, of tea*

### The beginner's trap

Do not add a comma just because you would pause when reading aloud. A pause is not a rule. Ask one question: is this comma after an opener, or between list items? If the answer is no, the comma goes.`,
    },
    {
      id: 'ecmf1-q1',
      type: 'quiz' as const,
      question: `During the long summer [break my cousin] worked at a bike shop.

Which choice is correct?`,
      options: [`NO CHANGE`, `break, my cousin`, `break my cousin,`, `break, my cousin,`],
      correctAnswer: 1,
      explanation: `The subject is "my cousin" and the verb is "worked," so "During the long summer break" comes before the subject and is an opener; one comma goes after "break." The original has no comma, so the opener runs into the subject. A comma after "cousin" splits the subject from its verb, and the two-comma choice makes that same mistake.`,
    },
    {
      id: 'ecmf1-q2',
      type: 'quiz' as const,
      question: `The art teacher asked everyone to bring [scissors, glue, and] colored paper.

Which choice is correct?`,
      options: [`NO CHANGE`, `scissors glue, and`, `scissors, glue and,`, `scissors, glue, and,`],
      correctAnswer: 0,
      explanation: `There are three items (scissors, glue, colored paper), so a comma follows each of the first two and nothing follows "and"; the sentence is correct as written. Dropping the comma after "scissors" runs the first two items together. The choices with a comma after "and" cut the conjunction off from the last item.`,
    },
    {
      id: 'ecmf1-q3',
      type: 'quiz' as const,
      question: `On Saturday, Dev washed the [car and, the] dog.

Which choice is correct?`,
      options: [`NO CHANGE`, `car, and the`, `car and the`, `car; and the`],
      correctAnswer: 2,
      explanation: `Dev washed two things, the car and the dog, so this is a pair, and a pair takes no comma. The original puts a comma right after "and," which is never correct. A comma before "and" treats two items as if they were a list of three, and a semicolon cannot join two nouns.`,
    },
    {
      id: 'ecmf1-q4',
      type: 'quiz' as const,
      question: `My grandmother keeps a box of old [letters, under her] bed.

Which choice is correct?`,
      options: [`NO CHANGE`, `letters under, her`, `letters; under her`, `letters under her`],
      correctAnswer: 3,
      explanation: `"Under her bed" is a phrase that starts with the preposition "under" and tells where the letters are, so no comma goes before it. The original puts a comma in front of the preposition, and the choice "letters under, her" puts one right after it, splitting "under" from "her bed." A semicolon needs a complete sentence on each side, and "under her bed" is not one.`,
    },
  ],
}
