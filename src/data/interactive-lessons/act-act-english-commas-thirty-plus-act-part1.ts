export const lessonData = {
  topicSlug: 'act-english-commas-thirty-plus-act',
  sections: [
    {
      id: 'ecmt1-adjectives',
      type: 'text' as const,
      content: `# Commas: 30+

**Part 1 of 3 — Adjective Stacks, Lists and Long Openers**

Reminder: commas follow openers, separate three or more list items, and sit between adjectives that swap. The hard items bury those rules inside longer phrases.

### Stacks of three or more adjectives

Never decide once for the whole stack. Test **each neighboring pair** with the swap test and the "and" test, and put a comma only where that pair passes.

- **Late-order words bind to the noun.** Age, color, origin, material and purpose words (*old, red, Italian, wool, hiking*) almost never take a comma before them.
- **Numbers never take a comma after them.** *Three tall, narrow towers.*
- **A word that describes the next adjective is not a pair.** In *bright yellow* or *newly painted*, the first word tells what kind of yellow or how painted, so no comma.

### Worked hard example

> The toddler splashed through every puddle in a [cheerful, bright, yellow] raincoat.

- NO CHANGE
- cheerful bright, yellow
- cheerful, bright yellow
- cheerful, bright yellow,

**Pair 1.** "A bright yellow, cheerful raincoat" works, so "cheerful" and the color swap: comma after "cheerful."

**Pair 2.** "Bright" answers "what kind of yellow?" It describes the color, not the raincoat, and "yellow bright raincoat" fails: no comma.

**Last.** No comma ever stands between the final adjective and its noun. The answer is **cheerful, bright yellow**.

### The trap

Strong students apply the swap test to the first pair, see that it passes, and then comma the whole stack. Each comma needs its own pair to pass.`,
    },
    {
      id: 'ecmt1-q1',
      type: 'quiz' as const,
      question: `The factory's [three, tall, narrow, brick] chimneys were taken down last spring.

Which choice is correct?`,
      options: [`NO CHANGE`, `three tall, narrow brick`, `three tall narrow, brick`, `three, tall narrow brick`],
      correctAnswer: 1,
      explanation: `Test each pair: a number never takes a comma after it, "narrow, tall chimneys" swaps so "tall" and "narrow" take a comma, and "brick narrow chimneys" fails because a material word stays next to its noun. That leaves one comma, after "tall." The original commas every pair, one choice puts its only comma before the material word, and another puts it after the number.`,
    },
    {
      id: 'ecmt1-q2',
      type: 'quiz' as const,
      question: `Behind the barn stood a [newly, painted, wooden] fence that the goats had already begun to chew.

Which choice is correct?`,
      options: [`NO CHANGE`, `newly painted, wooden`, `newly, painted wooden`, `newly painted wooden`],
      correctAnswer: 3,
      explanation: `"Newly" is an adverb that tells how recently the fence was painted, so it describes "painted" and takes no comma after it. "A wooden painted fence" does not work, because the material word binds to the noun, so no comma goes before "wooden" either. The original commas both pairs, one choice still treats "painted" and "wooden" as swappable, and another separates "newly" from the word it describes.`,
    },
    {
      id: 'ecmt1-lists-openers',
      type: 'text' as const,
      content: `### Lists whose items contain "and"

Count **items**, not "and"s. An item can be a fixed pair with its own "and" (*rock and roll*, *peanut butter and jelly*), or a phrase that contains one. Commas go only **between** items, never inside one.

*The band played blues, rock and roll, and jazz.* Three items: blues, rock and roll, jazz.

### Long openers with a disguised end

The opener's comma goes just before the **subject of the main clause**, and hard items disguise that boundary. The usual disguise is a noun right after the opener's verb that looks like its object but is really the main subject: *While the chef was cooking the soup simmered.*

**Method:** find the main verb, ask "who or what?", and mark where that full subject starts, including any *the*, possessive or adjective. The comma goes right before that word and nowhere else.

### Worked hard example

> While the chef was [cooking the soup, simmered] on the back burner.

- NO CHANGE
- cooking, the soup, simmered
- cooking, the soup simmered
- cooking the soup simmered

**Step 1.** The main verb is "simmered." What simmered? "The soup." So the main clause is "the soup simmered on the back burner."

**Step 2.** The opener is "While the chef was cooking," and its comma goes after "cooking."

**Step 3.** No comma may follow "soup," because that splits the subject from its verb. The answer is **cooking, the soup simmered**.

### The trap

Reading "cooking the soup" as one unit feels natural, but then "simmered" has no subject. When a verb seems to appear from nowhere, the opener ended earlier than it looked.`,
    },
    {
      id: 'ecmt1-q3',
      type: 'quiz' as const,
      question: `For the potluck, the neighbors brought fried [chicken, macaroni, and cheese and] a tray of fresh fruit.

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `chicken macaroni and cheese, and`,
        `chicken, macaroni and cheese, and`,
        `chicken, macaroni and cheese and,`,
      ],
      correctAnswer: 2,
      explanation: `The list has three items: fried chicken, macaroni and cheese, and a tray of fresh fruit. "Macaroni and cheese" is one dish, so no comma goes inside it, and a comma follows each of the first two items. The original splits the dish in two and drops the comma before the final "and," one choice runs the first two items together, and another puts a comma after "and."`,
    },
    {
      id: 'ecmt1-q4',
      type: 'quiz' as const,
      question: `Whenever the orchestra [practices the old, concert hall] fills with the sound of tuning violins.

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `practices, the old concert hall`,
        `practices the old concert hall,`,
        `practices, the old, concert hall`,
      ],
      correctAnswer: 1,
      explanation: `The main verb is "fills," and what fills is "the old concert hall," so the opener "Whenever the orchestra practices" ends at "practices" and takes the comma. Inside the subject, "concert" tells the hall's purpose and binds to the noun, so no comma follows "old." The original reads "practices the old" as one unit, the choice with a comma after "hall" splits the subject from its verb, and the version with commas after both "practices" and "old" adds a comma that the swap test rejects.`,
    },
  ],
}
