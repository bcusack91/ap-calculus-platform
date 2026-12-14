export const lessonData = {
  topicSlug: 'act-english-verbs-modifiers-foundations-act',
  sections: [
    {
      id: 'evmf2-intro',
      type: 'text' as const,
      content: `# Verbs, Modifiers & Parallelism: Foundations

**Part 2 of 2 — Comparing Words and Matching Lists**

### Comparing two things: -er

When you compare **two** things, add **-er** to a short word: *tall, taller*. For a long word, put **more** in front: *more careful*.

*My backpack is **heavier** than yours.* (two backpacks)

### Comparing three or more: -est

When you compare **three or more** things, add **-est**: *tallest*. For a long word, use **most**: *most careful*.

*Of all the kids in my class, Lee is the **tallest**.*

### Never use both

Use **-er** or **more**, never both. Use **-est** or **most**, never both.

- Wrong: *more taller, most tallest*
- Right: *taller, tallest*

**Worked example.**

> Of the four puppies in the litter, Biscuit is the [most smallest].
>
> NO CHANGE / smaller / smallest / more small

**Step 1.** Count: four puppies. That is more than two, so we need the **-est** form.
**Step 2.** *Most smallest* uses both *most* and *-est*. Cross it out.
**Step 3.** Answer: **smallest**.

### What "parallel" means

A **list** is a group of items joined by commas and *and*. **Parallel** means every item in the list has the same form.

- All plain verbs: *cook, clean, and shop*
- All -ing words: *cooking, cleaning, and shopping*
- All nouns: *pens, paper, and glue*

### Rule: copy the items outside the brackets

The items outside the brackets show the pattern. Make the bracketed item match them.

**Worked example.**

> On Sundays, Grandpa reads the paper, walks the dog, and [is calling] his sister.
>
> NO CHANGE / calling / calls / to call

**Step 1.** The fixed items are *reads* and *walks*. Both are plain verbs ending in *-s*.
**Step 2.** The third item must look the same.
**Step 3.** Answer: **calls**.

*Calling* and *to call* are different forms. *Is calling* adds an extra word the others do not have.

### Two actions joined by "than"

*Would rather ... than* compares two actions. Both sides use the same form: *I would rather **swim** than **run**.* Not *than running*.

### The beginner's trap

Do not pick the answer that sounds fine by itself. Look back at the first items in the list and copy their form. Also count before you compare: two things get *-er*, three or more get *-est*.`,
    },
    {
      id: 'evmf2-q1',
      type: 'quiz' as const,
      question: `This year's science fair was [more bigger] than last year's.

Which choice is correct?`,
      options: [`NO CHANGE`, `biggest`, `most big`, `bigger`],
      correctAnswer: 3,
      explanation: `Two fairs are compared, so the -er form "bigger" is right. "More bigger" uses both "more" and "-er," which is never allowed. "Biggest" and "most big" are forms for three or more things, and "most big" also puts "most" on a short word.`,
    },
    {
      id: 'evmf2-q2',
      type: 'quiz' as const,
      question: `Of the five songs on the album, the last one is the [longer].

Which choice is correct?`,
      options: [`NO CHANGE`, `longest`, `most longest`, `more long`],
      correctAnswer: 1,
      explanation: `Five songs are compared, which is more than two, so use the -est form: "longest." "Longer" and "more long" are forms for comparing only two things. "Most longest" uses both "most" and "-est."`,
    },
    {
      id: 'evmf2-q3',
      type: 'quiz' as const,
      question: `At the beach, the children built sandcastles, collected shells, and [were chasing] the waves.

Which choice is correct?`,
      options: [`NO CHANGE`, `chasing`, `chased`, `to chase`],
      correctAnswer: 2,
      explanation: `The items outside the brackets are "built" and "collected," both plain past verbs, so the third item must be "chased." "Were chasing" adds an extra word the other items do not have. "Chasing" and "to chase" change the form of the verb.`,
    },
    {
      id: 'evmf2-q4',
      type: 'quiz' as const,
      question: `Dev would rather walk the dog than [wash] the dishes.

Which choice is correct?`,
      options: [`NO CHANGE`, `washing`, `to wash`, `washed`],
      correctAnswer: 0,
      explanation: `"Would rather ... than" compares two actions, and the first one is the plain verb "walk," so the second must be the plain verb "wash." The sentence is correct as written. "Washing" adds -ing and "to wash" adds "to," which "walk" does not have, and "washed" changes the tense.`,
    },
  ],
}
