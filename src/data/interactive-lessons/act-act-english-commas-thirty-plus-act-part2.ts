export const lessonData = {
  topicSlug: 'act-english-commas-thirty-plus-act',
  sections: [
    {
      id: 'ecmt2-nested',
      type: 'text' as const,
      content: `# Commas: 30+

**Part 2 of 3 — Names, Titles and Long Asides**

Reminder: extra information takes a comma on each side; essential information, a "that" clause, and a title right before a name take none.

### Two decisions in one phrase

The hardest items put an essential piece **inside** a nonessential one, or the reverse. Decide from the outside in.

1. **Outer:** do the words before the phrase already point to one person or thing? If so, the whole phrase is extra and takes a comma before it and after it.
2. **Inner:** inside the phrase, a title or job word right before a name takes no comma, and a clause that tells which one takes no comma.

| Sentence | Outer | Inner |
|------|------|------|
| *The festival's director, pianist Ana Ruiz, spoke.* | extra: two commas | title + name: none |
| *Pianist Ana Ruiz, who founded the festival, spoke.* | name complete: clause is extra | title + name: none |

### Worked hard example

> The winner of this year's science [fair, ninth-grader, Omar Haddad will] present the project at the state capitol.

- NO CHANGE
- fair, ninth-grader Omar Haddad, will
- fair ninth-grader Omar Haddad will
- fair, ninth-grader, Omar Haddad, will

**Outer.** "The winner of this year's science fair" already names exactly one person, so the phrase that follows is extra: comma after "fair" and comma after "Haddad."

**Inner.** "Ninth-grader" works like a title right before the name, so no comma between them.

The answer is **fair, ninth-grader Omar Haddad, will**.

### The trap

The three-comma choice looks the most careful, which is why strong students pick it. It gets the outer decision right and the inner one wrong. Settle each decision on its own before you look at the choices.`,
    },
    {
      id: 'ecmt2-q1',
      type: 'quiz' as const,
      question: `Visitors to the gallery this month can meet [photographer, Keiko Tanaka who] spent a decade documenting coastal villages.

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `photographer Keiko Tanaka who`,
        `photographer, Keiko Tanaka, who`,
        `photographer Keiko Tanaka, who`,
      ],
      correctAnswer: 3,
      explanation: `"Photographer" is a job word right before the name, so it works as a title and takes no comma. Once the person is named, "who spent a decade documenting coastal villages" is extra information, and since it ends the sentence, one comma before "who" sets it off. The original and the three-comma choice split the title from the name, and the choice with no commas treats the "who" clause as essential.`,
    },
    {
      id: 'ecmt2-q2',
      type: 'quiz' as const,
      question: `The newest member of the city council, [retired firefighter Dolores Vega,] has promised to reopen the east-side station.

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `retired firefighter, Dolores Vega,`,
        `retired firefighter Dolores Vega`,
        `retired firefighter, Dolores Vega`,
      ],
      correctAnswer: 0,
      explanation: `"The newest member of the city council" already points to one person, so the whole phrase "retired firefighter Dolores Vega" is extra and must close with a comma before "has promised"; inside it, "retired firefighter" is a title before the name and takes no comma. The sentence is correct as written. The two choices with a comma after "firefighter" split the title from the name, and the choice with no closing comma leaves the opening comma without a partner.`,
    },
    {
      id: 'ecmt2-long',
      type: 'text' as const,
      content: `### Long asides with commas or "and" inside

A nonessential phrase can run fifteen words and contain its own list or its own "and." None of that changes the rule: the comma that opens the aside needs a partner **where the aside ends**. The commas inside a list belong to the list; they do not close the aside.

**Method:** lift out everything from the opening comma to the place you think the aside ends. If the subject now runs straight into its verb as a clean sentence, that is the end, and the closing comma goes there.

### An essential clause inside a renaming phrase

A renaming phrase can end in a "who" or "that" clause that tells which one: *Lena Ortiz, the nurse who trained me, retired.* "The nurse" alone is vague, so no comma goes before "who." The closing comma comes after the **whole** phrase, before the verb.

### Worked hard example

> The Harlow Dam, finished in 1937 after strikes, floods, and two [redesigns still supplies] most of the valley's water.

- NO CHANGE
- redesigns, still supplies
- redesigns, still supplies,
- redesigns; still supplies

**Step 1.** The comma after "Dam" opens an aside.

**Step 2.** The commas after "strikes" and "floods" belong to the list inside the aside. They cannot close it.

**Step 3.** Lift out "finished in 1937 after strikes, floods, and two redesigns" and "The Harlow Dam still supplies most of the valley's water" remains, so the aside ends at "redesigns." The answer is **redesigns, still supplies**.

### The trap

Counting commas fails here. The original already has three, so it can look finished. Match the opening comma to its partner, and ignore the commas that work inside the aside. A comma after "supplies" would split the verb from its object.`,
    },
    {
      id: 'ecmt2-q3',
      type: 'quiz' as const,
      question: `The park's visitor center, which rents bikes, sells trail maps, and offers guided walks on [weekends is] open every day except Monday.

Which choice is correct?`,
      options: [`NO CHANGE`, `weekends, is`, `weekends; is`, `weekends is,`],
      correctAnswer: 1,
      explanation: `The comma after "center" opens a "which" clause, and the commas inside it only separate its list of three actions. Lift out everything from "which" to "weekends" and "The park's visitor center is open every day except Monday" remains, so the closing comma goes after "weekends." The original never closes the clause, a semicolon cannot stand between a subject and its verb, and a comma after "is" splits the verb from "open."`,
    },
    {
      id: 'ecmt2-q4',
      type: 'quiz' as const,
      question: `Marcus Bell, the [pilot, who landed the damaged plane] has written a book about the flight.

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `pilot who landed, the damaged plane,`,
        `pilot who landed the damaged plane,`,
        `pilot who landed the damaged plane`,
      ],
      correctAnswer: 2,
      explanation: `The whole phrase "the pilot who landed the damaged plane" renames Marcus Bell, so it needs a closing comma before "has written" to match the comma after "Bell." Inside it, "who landed the damaged plane" tells which pilot, so no comma goes before "who." The original reverses those two decisions, the choice with a comma after "landed" splits a verb from its object, and the choice with no commas never closes the pair.`,
    },
  ],
}
