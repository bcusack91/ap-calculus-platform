export const lessonData = {
  topicSlug: 'act-english-sentence-structure-foundations-act',
  sections: [
    {
      id: 'essf1-teach',
      type: 'text' as const,
      content: `# Sentence Structure: Foundations

**Part 1 of 2 — What Makes a Complete Sentence**

Many ACT English questions ask one thing: is this a complete sentence? You can answer every one of them once you know two words, subject and verb.

### The two parts every sentence needs

The **subject** is who or what the sentence is about. The **main verb** is what the subject does or is.

- *The dog barked.* Subject: *dog*. Main verb: *barked*.
- *My aunt is a nurse.* Subject: *aunt*. Main verb: *is*.

A group of words with both parts that makes sense on its own is a **complete sentence**.

### Words that look like verbs but are not

Two kinds of words seem like actions but cannot be the main verb by themselves:

- An **-ing word** alone: *running, baking, singing*. It needs a helper. *Is running* works; *running* alone does not.
- A **to-word**: *to run, to bake, to win*.

*The kids running to the bus.* has no main verb, so it is not a sentence.

### What a fragment is

A **fragment** is a piece of a sentence dressed up as a whole one. It starts with a capital letter and ends with a period, but it is missing a subject or a main verb.

### Fix 1: give the subject a real verb

**Worked example.** *The geese on the pond [flying] south every October.*

**Step 1.** Find the subject: *geese*.

**Step 2.** Look for its main verb. *Flying* is an -ing word with no helper, so there is none.

**Step 3.** Change it to a real verb. The answer is **fly**: *The geese on the pond fly south every October.*

### Fix 2: attach the piece to the sentence beside it

A period or a semicolon (;) must have a complete sentence on each side.

**Worked example.** *Mara saved her tips all [summer. To pay] for a new laptop.*

**Step 1.** Read the part after the period: *To pay for a new laptop.* There is no subject, and *to pay* is a to-word. It is a fragment.

**Step 2.** The piece tells why Mara saved, so it belongs to the sentence before it.

**Step 3.** Remove the period. The answer is **summer to pay**: *Mara saved her tips all summer to pay for a new laptop.*

An -ing piece can be attached the same way, usually with a comma: *We sat on the porch, watching the storm.*

### Words that make a fragment: because, since, when

*The bus was late* is a sentence. *Because the bus was late* is not: the reader waits to hear what happened. Attach it to a full sentence: *I missed class because the bus was late.*

### The beginner's trap

A fragment can be long, and it can even hold a subject and a verb. *Because the old bridge over the river was closed for repairs all spring.* is still a fragment, since *because* makes it wait for more. Do not judge by length. Ask two questions: does it have a subject and a main verb, and can it stand alone?`,
    },
    {
      id: 'essf1-q1',
      type: 'quiz' as const,
      question: `Every Saturday morning, my little brother [practicing] the drums in our garage.

Which choice is correct?`,
      options: [`NO CHANGE`, `practices`, `to practice`, `who practices`],
      correctAnswer: 1,
      explanation: `The subject "my little brother" needs a main verb, and "practices" is one. "Practicing" is an -ing word with no helper and "to practice" is a to-word, so each leaves a fragment. "Who practices" gives the verb to "who" and leaves the brother with no action of his own.`,
    },
    {
      id: 'essf1-q2',
      type: 'quiz' as const,
      question: `Theo spent the whole afternoon in the [kitchen, baking] bread for the school fair.

Which choice is correct?`,
      options: [`NO CHANGE`, `kitchen. Baking`, `kitchen; baking`, `kitchen. He baking`],
      correctAnswer: 0,
      explanation: `"Baking bread for the school fair" has no subject and no main verb, and the comma correctly attaches it to the sentence about Theo, so no change is needed. After a period or a semicolon, the piece would stand alone as a fragment. "He baking" adds a subject but still has no main verb, since "baking" needs a helper such as "was."`,
    },
    {
      id: 'essf1-q3',
      type: 'quiz' as const,
      question: `The team practiced every Sunday [morning. To get] ready for the championship game.

Which choice is correct?`,
      options: [`NO CHANGE`, `morning; to get`, `morning to get`, `morning. They getting`],
      correctAnswer: 2,
      explanation: `"To get ready for the championship game" has no subject, and "to get" is a to-word, not a main verb, so after a period it is a fragment. With no punctuation, the piece simply tells why the team practiced. A semicolon also needs a complete sentence after it, and "They getting" adds a subject but still has no main verb.`,
    },
    {
      id: 'essf1-q4',
      type: 'quiz' as const,
      question: `We stayed inside the house all [day. Because] the wind was too strong for flying a kite.

Which choice is correct?`,
      options: [`NO CHANGE`, `day; because`, `day. Since`, `day because`],
      correctAnswer: 3,
      explanation: `"Because the wind was too strong for flying a kite" has a subject and a verb, but "because" keeps it from standing alone, so after a period it is a fragment. Attached with no punctuation, it gives the reason for staying inside. "Since" does the same job as "because," so swapping one for the other keeps the fragment, and a semicolon needs a complete sentence after it.`,
    },
  ],
}
