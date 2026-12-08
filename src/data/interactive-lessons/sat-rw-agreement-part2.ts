export const satRwAgreementPart2Data = {
  topicSlug: 'sat-agreement',
  sections: [
    {
      id: 'ag2-each',
      type: 'text' as const,
      content: `# Agreement: Subjects & Verbs, Pronouns & Antecedents

**Part 2 of 3 — Subjects That Hide Their Number**

### Words that are always singular

*Each, every, either, neither, one, anyone, everyone, nobody* are singular, even when a plural noun follows in an *of* phrase.

- *Each of the bridges **is** inspected yearly.*
- *Neither of the maps **shows** the island.*
- *One of the lenses **was** cracked.*

Cross out the *of* phrase as usual. The subject is *each*, *neither* or *one*. By contrast, *several, few, both* and *many* are plural: *Several of the bridges **are** closed.*

### "The number" and "a number"

*The number of visitors **has** doubled* (one figure). *A number of visitors **have** complained* (several visitors).

### Two subjects joined

| Joined by | Verb | Example |
|---|---|---|
| *and*, *both … and* | plural | The diary and the letters **reveal** … |
| *or*, *either … or*, *neither … nor* | matches the nearer subject | Neither the letters nor the diary **reveals** … |

### Worked example

> Ecologist Tomas Reyes placed motion-triggered cameras at six water holes in a dry grassland. Each of the cameras, which record only at night, ______ a different set of visiting animals, a result that suggests the water holes are not interchangeable.
>
> Which choice completes the text so that it conforms to the conventions of Standard English?

**Options:** capture / captures / have captured / are capturing

**Cross out** *of the cameras* and the supplement between the commas. What is left: *Each ______ a different set of visiting animals.*

**Match.** *Each* is singular, so the answer is **captures**.

**The wrong answers.** The other three are plural and agree with *cameras*. The plural *record* belongs to *which* (the cameras), not to the main verb.`
    },
    {
      id: 'ag2-q1',
      type: 'quiz' as const,
      question: `The town's oldest bakery has kept its recipes private for three generations. Neither the founder's handwritten notebook nor the recipe cards used by today's bakers ______ the exact proportion of rye flour in the signature loaf.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [`lists`, `has listed`, `list`, `is listing`],
      correctAnswer: 2,
      explanation: `With "neither ... nor," the verb agrees with the nearer subject, here the plural "recipe cards," so "list" is correct. "Lists," "has listed" and "is listing" are singular: they agree with "notebook," the farther subject, or assume that "neither ... nor" is always singular.`
    },
    {
      id: 'ag2-q2',
      type: 'quiz' as const,
      question: `Only eleven copies of the 1790 pamphlet are known to exist. Although the number of surviving copies is small, a number of the pamphlet's early readers ______ notes in the margins, and these notes show historians how the argument was first received.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [`has left`, `have left`, `leaves`, `was leaving`],
      correctAnswer: 1,
      explanation: `"A number of readers" means "several readers" and is plural, so "have left" is correct. "Has left," "leaves" and "was leaving" are singular: they copy the pattern of "the number ... is" from earlier in the sentence, where the subject is one figure, or they agree with the singular "pamphlet."`
    },
    {
      id: 'ag2-group',
      type: 'text' as const,
      content: `### One group, one verb

A **collective noun** names a group that acts as a unit. On the SAT it is singular: *team, committee, jury, family, audience, company, council, orchestra*. *The jury **has** reached a verdict.*

### Singular nouns that look plural

Some nouns end in -s and are still singular: *news*, *mathematics*, *physics*, *economics*. *The news **is** encouraging.* *A series of* is singular too: *A series of storms **has** delayed the harvest.*

### Actions and whole clauses as subjects

When the subject is an -ing phrase or a whole clause, it counts as one thing, whatever nouns it contains.

- *Collecting fossils **takes** patience.*
- *What the divers found **was** unexpected.*

### Who, which, that

Inside a relative clause, the verb agrees with the noun that *who*, *which* or *that* stands for, usually the noun just before it: *the trail that **leads** to the lake*, *the trails that **lead** to the lake*. So: *She is one of the engineers who **design** bridges.* *Who* stands for *engineers*.

### Worked example

> How the monarch butterflies of the eastern plains find the same few mountain groves each winter ______ a question that biologists have only partly answered.
>
> Which choice completes the text so that it conforms to the conventions of Standard English?

**Options:** remain / remains / have remained / are remaining

**Ask what the subject is.** Not the butterflies, the plains or the groves. The question is the whole clause *how the butterflies find the groves*. A clause is one thing, so the answer is **remains**.

**The wrong answers.** *Remain*, *have remained* and *are remaining* are plural. They agree with *groves* or *butterflies*, nouns inside the clause. An -ing subject works the same way: *Tracking the butterflies **requires** tiny radio tags.*`
    },
    {
      id: 'ag2-q3',
      type: 'quiz' as const,
      question: `Founded in 1962, the Kestrel Valley Chorus performs across the region. This spring the chorus, whose ninety members range from teenagers to retirees, ______ rehearsing a program of sea songs collected by the folklorist Mabel Dunn.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [`are`, `were`, `have been`, `is`],
      correctAnswer: 3,
      explanation: `"Chorus" is a collective noun acting as one unit, and the supplement between the commas cannot change its number, so the singular "is" is correct. "Are," "were" and "have been" are plural: they agree with "members," "teenagers" or "retirees," which are inside the supplement.`
    },
    {
      id: 'ag2-q4',
      type: 'quiz' as const,
      question: `Whistled languages allow people to communicate across distances that shouting cannot cover. The linguist Farah Idris is one of the few researchers who ______ the whistled speech of mountain herders, recording conversations that carry from one side of a valley to the other.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [`studies`, `study`, `has studied`, `is studying`],
      correctAnswer: 1,
      explanation: `In the clause "who ______ the whistled speech," the word "who" stands for "researchers," the plural noun just before it, so the plural "study" is correct. "Studies," "has studied" and "is studying" are singular: they agree with "Farah Idris" or "one," but the text says she belongs to a group of researchers who all do this.`
    }
  ]
}
