export const satRwBoundariesSupplementsPart3Data = {
  topicSlug: 'sat-boundaries-supplements',
  sections: [
    {
      id: 'bs3-none',
      type: 'text' as const,
      content: `# Boundaries: Commas, Supplements & Unnecessary Punctuation

**Part 3 of 3 — Punctuation That Does Not Belong**

### When the answer is no punctuation

About as often as the SAT asks you to add a mark, it asks you to leave one out. A comma is not a pause for breath. If you cannot name the rule that calls for a mark, do not use it.

### Five places where nothing goes

| Never split | Wrong | Right |
|---|---|---|
| subject and verb | The trees along the ridge, are oaks. | The trees along the ridge are oaks. |
| verb and object | The study measured, the rainfall. | The study measured the rainfall. |
| a verb and *that* | She found, that the ice had thinned. | She found that the ice had thinned. |
| *of*, *in*, *such as*, *including* and what follows | tools such as, saws and drills | tools such as saws and drills |
| a noun and its essential description | maps, that show depth | maps that show depth |

A matching **pair** around a supplement is the only thing that may stand between a subject and its verb. A single mark there is always wrong.

### Worked example

The hard version stretches the subject until you feel like pausing.

> The discovery that some species of bamboo flower only once every hundred and twenty ______ puzzled botanists for generations.

- years has
- years, has
- years—has
- years: has

Find the verb: *has puzzled*. What has puzzled botanists? *The discovery*, with everything attached to it as far as *years*. That whole stretch is the subject. Does it hold a supplement? No: *that some species of bamboo flower only once every hundred and twenty years* tells which discovery, so it is essential. Subject meets verb with nothing between them: the first option. The other three each put one mark between subject and verb, and a comma, a dash and a colon are all wrong there for the same reason.`
    },
    {
      id: 'bs3-q1',
      type: 'quiz' as const,
      question: `A 2019 analysis of school garden programs ______ students who grew vegetables themselves were more willing to taste unfamiliar ones.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [`found, that`, `found that,`, `found: that`, `found that`],
      correctAnswer: 3,
      explanation: `"That students ... were more willing" is what the analysis found, so it is the object of the verb "found," and nothing separates a verb from its object. A comma or a colon before "that" splits the verb from what was found. A comma after "that" splits "that" from the statement it introduces.`
    },
    {
      id: 'bs3-q2',
      type: 'quiz' as const,
      question: `The workshop teaches traditional boatbuilding skills such ______ to apprentices from fishing villages along the coast.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `as, steaming planks, cutting ribs, and sealing seams`,
        `as steaming planks, cutting ribs, and sealing seams`,
        `as: steaming planks, cutting ribs, and sealing seams`,
        `as steaming planks, cutting ribs, and sealing seams,`
      ],
      correctAnswer: 1,
      explanation: `Nothing goes between "such as" and the examples it introduces, so a comma or a colon after "as" is wrong. The three skills take a comma after each of the first two only. A comma after "seams" would be a single, unpaired mark, since there is no comma before "such" to open a supplement.`
    },
    {
      id: 'bs3-long',
      type: 'text' as const,
      content: `### Long sentences: count the fences

Hard items put one end of a supplement far from the other. Scan the words **outside** the blank for an unmatched comma, dash or parenthesis. One open fence means the blank must close it with the same mark.

### Worked example

> The lighthouse keeper's logbook, kept daily for thirty-one years and filled with notes on weather, passing ships, and migrating ______ now held by the county archive.

- birds, is
- birds is
- birds; is
- birds—is

The comma after *logbook* opens a supplement. The commas after *weather* and *ships* belong to a list inside it, so they do not close it. Lift out everything from *kept* to *birds*: *The lighthouse keeper's logbook is now held by the county archive.* That works, so the supplement ends at *birds*. It opened with a comma and closes with a comma: the first option. No mark leaves the fence open, a dash does not match, and a semicolon needs a full sentence on each side.

### Two shapes that need nothing

**One subject, two verbs.** *The crew repaired the sail and reached port by dawn.* What follows *and* is a second verb for the same subject, not a new statement with a subject of its own, so no mark goes before or after *and*.

**Verb before subject.** *On the top shelf sat three clay jars.* The subject, *three clay jars*, comes after the verb. They are still verb and subject: no mark between them, and no comma in front of the verb.`
    },
    {
      id: 'bs3-q3',
      type: 'quiz' as const,
      question: `The potter Maria Lucero dug her own clay from a hillside near her ______ fired each piece in an outdoor pit, a method her grandmother had taught her.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [`home and`, `home, and,`, `home; and`, `home and,`],
      correctAnswer: 0,
      explanation: `"Dug" and "fired" are two verbs with one subject, Maria Lucero, so "and" joins them with no punctuation. A comma after "and" separates it from the verb it introduces. A semicolon would need a complete sentence after it, and "and fired each piece in an outdoor pit" has no subject.`
    },
    {
      id: 'bs3-q4',
      type: 'quiz' as const,
      question: `Behind the plaster wall of the old ______ a mural of the valley, painted in 1890 and forgotten when the room was remodeled.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [`schoolhouse was,`, `schoolhouse, was`, `schoolhouse was`, `schoolhouse was:`],
      correctAnswer: 2,
      explanation: `The sentence is turned around: the subject, "a mural of the valley," comes after the verb "was." Verb and subject still take nothing between them, so a comma or a colon after "was" is wrong; a colon would also need a complete sentence before it. A comma before "was" cuts the verb off from the words that say where the mural was.`
    },
    {
      id: 'bs3-recap',
      type: 'text' as const,
      content: `### The order to check

1. **Open fence outside the blank?** Close it with the same mark.
2. **Does the element lift out without changing the meaning?** Yes: a matching pair. No: nothing.
3. **Opener?** One comma where it ends.
4. **List?** Commas, or semicolons when items have commas inside them.
5. **No rule to name?** No mark.`
    }
  ]
}
