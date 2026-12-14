export const lessonData = {
  topicSlug: 'act-english-sentence-structure-foundations-act',
  sections: [
    {
      id: 'essf2-teach',
      type: 'text' as const,
      content: `# Sentence Structure: Foundations

**Part 2 of 2 — Joining Two Sentences**

Part 1 was about pieces that are too small to be sentences. This part is about the opposite problem: two complete sentences pushed together the wrong way.

### Two errors to know

- A **run-on** is two complete sentences with nothing between them: *The bell rang we ran outside.*
- A **comma splice** is two complete sentences with only a comma between them: *The bell rang, we ran outside.*

A comma alone is too weak to hold two sentences together.

### Three legal ways to join two sentences

1. **A period:** *The bell rang. We ran outside.*
2. **A semicolon (;)**, which works like a soft period: *The bell rang; we ran outside.*
3. **A comma plus a joining word:** *The bell rang, and we ran outside.*

The joining words are the seven **FANBOYS**: *for, and, nor, but, or, yet, so*. Only these seven can join two sentences with just a comma. Words like *then, also* and *however* cannot.

### Worked example 1

> Kai forgot his [umbrella, he] got soaked on the walk home.

**Step 1.** Test the words before the bracket: *Kai forgot his umbrella.* That is a complete sentence.

**Step 2.** Test the words after it: *He got soaked on the walk home.* Also complete.

**Step 3.** Two sentences with only a comma make a comma splice. A legal join fixes it: **umbrella; he** or **umbrella, so he** would both work. Pick the one the choices offer.

### Openers: when, after, because

Words like *when, after, before, if, because* and *although* can start a sentence. The opener they make cannot stand alone, so it needs a comma and then a complete sentence.

### Worked example 2

> After the game [ended the] fans walked to their cars.

**Step 1.** *After the game ended* starts with *after*, so it is an opener.

**Step 2.** The complete sentence is *the fans walked to their cars*.

**Step 3.** Put one comma between them. The answer is **ended, the**. A period would be wrong, because *After the game ended.* is a fragment.

### Picking the right joining word

Read both halves and ask how they connect.

| Word | Use it when the second half |
|---|---|
| **and** | adds another fact |
| **but, yet** | is a surprise or a contrast |
| **so** | is a result of the first half |

*I was hungry, so I made a sandwich.* (result) *I was hungry, but the fridge was empty.* (contrast)

### The beginner's trap

A second sentence that starts with a short word such as *he, she, it, they* or *this* is still a complete sentence. *The soup was hot, it burned my tongue.* is a comma splice even though *it* is tiny. Test each half on its own.`,
    },
    {
      id: 'essf2-q1',
      type: 'quiz' as const,
      question: `My sister loves to [swim, she] goes to the lake almost every weekend in July.

Which choice is correct?`,
      options: [`NO CHANGE`, `swim she`, `swim; she`, `swim, also she`],
      correctAnswer: 2,
      explanation: `"My sister loves to swim" and "she goes to the lake almost every weekend in July" are both complete sentences, so a comma alone is a comma splice; a semicolon joins them legally. No punctuation at all makes a run-on. "Also" is not one of the FANBOYS, so a comma before it is still a splice.`,
    },
    {
      id: 'essf2-q2',
      type: 'quiz' as const,
      question: `The science test had forty [questions it] was not very hard.

Which choice is correct?`,
      options: [`NO CHANGE`, `questions, it`, `questions, but it`, `questions but, it`],
      correctAnswer: 2,
      explanation: `Both halves are complete sentences, and with nothing between them they make a run-on. A comma plus "but" is a legal join, and "but" fits because a long test that is not hard is a contrast. A comma alone is a comma splice, and the comma belongs before "but," not after it.`,
    },
    {
      id: 'essf2-q3',
      type: 'quiz' as const,
      question: `When the movie [ended we] walked to the pizza place on the corner.

Which choice is correct?`,
      options: [`NO CHANGE`, `ended. We`, `ended; we`, `ended, we`],
      correctAnswer: 3,
      explanation: `"When the movie ended" is an opener that cannot stand alone, so one comma separates it from the complete sentence "we walked to the pizza place on the corner." With no comma, the opener runs into the subject. A period or a semicolon needs a complete sentence before it, and "When the movie ended" is not one.`,
    },
    {
      id: 'essf2-q4',
      type: 'quiz' as const,
      question: `The puzzle had a thousand [pieces, but] Lena finished it in a single evening.

Which choice most logically connects the two parts of the sentence?`,
      options: [`NO CHANGE`, `pieces, so`, `pieces, or`, `pieces, for`],
      correctAnswer: 0,
      explanation: `A thousand pieces should take a long time, so finishing in one evening is a surprise, and "but" signals that contrast. "So" would make the quick finish a result of the many pieces. "Or" offers a choice the sentence does not have, and "for" means "because," which turns the cause backward.`,
    },
  ],
}
