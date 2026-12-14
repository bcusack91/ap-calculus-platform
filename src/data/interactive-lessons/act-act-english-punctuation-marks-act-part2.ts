export const actEngPunctPart2Data = {
  topicSlug: 'act-english-punctuation-marks-act',
  sections: [
    {
      id: 'epm2-nouns',
      type: 'text' as const,
      content: `# Semicolons, Colons, Dashes & Apostrophes

**Part 2 of 3 — Apostrophes**

An apostrophe on a noun means one thing: **ownership**. It never makes a noun plural.

### Three questions

1. **Does the noun own the next thing?** If not, no apostrophe: *The pilots landed.*
2. **One owner?** Add **'s**: *the pilot's map*.
3. **More than one owner?** Write the plural first, then add the apostrophe: *the pilots' maps*. A plural that does not end in s takes **'s**: *the children's coats, the women's team*.

To check, flip the words with "of": *the pilots' maps* means *the maps of the pilots*. If the flip makes no sense, nothing is owned.

| Form | Meaning |
|---|---|
| farmers | several farmers, owning nothing |
| farmer's | belongs to one farmer |
| farmers' | belongs to several farmers |

### Spot it from the choices

When the choices are *farmers, farmer's* and *farmers'*, look for two things:

- **Is something owned?** Usually it is the noun right after.
- **How many owners?** Look for clues such as *each, every, two, both* or a later *she* or *they*.

### Worked example

> Both [sister's recipes] won ribbons at the county fair.

Choices: NO CHANGE / sisters recipes / sisters' recipes / sisters' recipe's

1. Is something owned? Yes: the recipes of the sisters.
2. How many owners? *Both* means two. Write the plural *sisters*, then add the apostrophe: **sisters' recipes**.
3. Do the recipes own anything? The next word is the verb *won*, so no: *recipes* is a plain plural.

### The trap

With two nouns in a row, the choices move the apostrophe from one to the other. Test each noun on its own. Usually the first owns the second, and the second is a plain plural.`,
    },
    {
      id: 'epm2-q1',
      type: 'quiz' as const,
      question: `The museum's night guard checks every [rooms' window's] before locking the main doors.

Which choice is correct?`,
      options: [`NO CHANGE`, `room's windows`, `rooms windows`, `rooms' windows`],
      correctAnswer: 1,
      explanation: `"Every" is followed by a singular noun, so there is one owner at a time: "room's." The windows own nothing (the next word is "before"), so "windows" is a plain plural. "Rooms'" treats the owner as plural, and "window's" puts an apostrophe on a noun that owns nothing.`,
    },
    {
      id: 'epm2-q2',
      type: 'quiz' as const,
      question: `For three days the [rescuer's searched] the valley on foot.

Which choice is correct?`,
      options: [`NO CHANGE`, `rescuers' searched`, `rescuers searched`, `rescuer's had searched`],
      correctAnswer: 2,
      explanation: `The word after the noun is the verb "searched," so nothing is owned and no apostrophe is needed: the rescuers are simply the people doing the searching. Both "rescuer's" and "rescuers'" mark ownership of something that is not there. An apostrophe never makes a noun plural.`,
    },
    {
      id: 'epm2-pronouns',
      type: 'text' as const,
      content: `### Pronouns: no apostrophe for ownership

Nouns use an apostrophe to show ownership. **Pronouns never do.** In a pronoun, an apostrophe always marks a **contraction**: two words squeezed into one.

| Ownership | Contraction | Read the contraction as |
|---|---|---|
| its | it's | it is, it has |
| their | they're | they are |
| whose | who's | who is, who has |

**The expand test:** read the contraction as two words. If the sentence still makes sense, keep the apostrophe. If it does not, use the ownership form.

- *The owl turned [it's] head.* "Turned it is head" makes no sense, so write **its**.
- *[Its] been a dry year.* "It has been a dry year" makes sense, so write **It's**.

**Its'** and **their's** are not words. Cross them out wherever they appear.

### There, their, they're

- **there**: a place, or the start of *there is* and *there are*
- **their**: belongs to them
- **they're**: they are

### Worked example

> The two climbers, [who's] ropes had frozen overnight, waited for the sun before starting down.

Choices: NO CHANGE / who / whose / which

1. The choices swap forms of one pronoun, so run the expand test.
2. "Who is ropes had frozen" makes no sense, and neither does "who has ropes had frozen." The contraction is out.
3. The ropes belong to the climbers, so the ownership form is needed: **whose**.

### The trap

The form with the apostrophe looks possessive, because that is how nouns work. With pronouns it is the reverse. Still, the contraction is sometimes the right answer: *The guide, who's led this climb forty times, went first* reads as "who has led." Expand every time instead of guessing.`,
    },
    {
      id: 'epm2-q3',
      type: 'quiz' as const,
      question: `The lake looks calm from the shore, but [it's] far deeper than most swimmers expect.

Which choice is correct?`,
      options: [`NO CHANGE`, `its`, `its'`, `their`],
      correctAnswer: 0,
      explanation: `Expand the contraction: "but it is far deeper than most swimmers expect" makes sense, so "it's" is correct. "Its" is the ownership form, and nothing here is owned. "Its'" is never a word, and "their" would leave the clause with no subject and no verb.`,
    },
    {
      id: 'epm2-q4',
      type: 'quiz' as const,
      question: `The geese return each March, and [their] usually gone again by the first frost.

Which choice is correct?`,
      options: [`NO CHANGE`, `there`, `they're`, `theirs`],
      correctAnswer: 2,
      explanation: `The clause needs a subject and a verb: "they are usually gone again" makes sense, so the contraction "they're" is correct. "Their" shows ownership and must be followed by something owned, and "there" names a place. "Theirs" stands for a thing that belongs to them, which leaves the clause without a verb.`,
    },
  ],
}
