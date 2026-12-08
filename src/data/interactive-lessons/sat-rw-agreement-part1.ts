export const satRwAgreementPart1Data = {
  topicSlug: 'sat-agreement',
  sections: [
    {
      id: 'ag1-intro',
      type: 'text' as const,
      content: `# Agreement: Subjects & Verbs, Pronouns & Antecedents

**Part 1 of 3 — Finding the True Subject**

Every agreement question uses the same stem: *Which choice completes the text so that it conforms to the conventions of Standard English?* The options are four forms of one verb, or four pronouns. The meaning of the text does not change; only one form matches the word it belongs to. This lesson gives you one method for verbs (find the true subject) and one for pronouns (point at the noun).`
    },
    {
      id: 'ag1-cross',
      type: 'text' as const,
      content: `### The one rule

A singular subject takes a singular verb, and a plural subject takes a plural verb. In the present tense the singular verb is the one that ends in -s: *the river **flows***, *the rivers **flow***. The same split appears in *is / are*, *was / were* and *has / have*.

The SAT almost never puts the subject next to the blank. It puts other nouns in between, so that the noun nearest the blank has the wrong number.

### Cross out what sits in between

Three things can sit between a subject and its verb. None of them can be the subject.

- **Prepositional phrases:** *of the samples*, *in the northern valleys*, *with two exits*
- **Supplements between two commas or two dashes:** *, which were printed in Lisbon,*
- **Add-on phrases:** *along with*, *as well as*, *together with*, *including*. These are not *and*. They never make a subject plural.

Cross them out, read what is left, and the right verb is easy to hear.

### Worked example

> The tradition of weaving reed baskets with dyed bark strips, practiced for centuries in the villages along the river's lower banks, ______ now taught in only two workshops.
>
> Which choice completes the text so that it conforms to the conventions of Standard English?

**Options:** are / were / is / have been

**Cross out.** *Of weaving reed baskets with dyed bark strips* is a prepositional phrase. The words between the commas are a supplement. What is left: *The tradition ______ now taught in only two workshops.*

**Match.** *Tradition* is singular, so the answer is **is**.

**The wrong answers.** *Are*, *were* and *have been* are all plural. Each one matches *strips*, *villages* or *banks*, which are nouns inside the parts you crossed out.`
    },
    {
      id: 'ag1-q1',
      type: 'quiz' as const,
      question: `Marine geologist Ines Okafor studies the seafloor near Iceland. The vents along the crest of the underwater ridge ______ mineral-rich water that supports dense colonies of tube worms and clams.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [`releases`, `release`, `has released`, `is releasing`],
      correctAnswer: 1,
      explanation: `Cross out "along the crest of the underwater ridge" and the subject is the plural "vents," so the plural "release" is correct. "Releases," "has released" and "is releasing" are all singular: each agrees with "ridge" or "crest," nouns inside the prepositional phrases, not with the subject.`
    },
    {
      id: 'ag1-q2',
      type: 'quiz' as const,
      question: `The lead cellist—along with the two violinists who joined the quartet after its first tour—______ every new piece by hand before the group begins rehearsals, a habit the players credit for their unusually tight ensemble.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [`copy`, `have copied`, `are copying`, `copies`],
      correctAnswer: 3,
      explanation: `Everything between the dashes is a supplement, and "along with" never makes a subject plural, so the subject is the singular "cellist" and the verb is "copies." "Copy," "have copied" and "are copying" are plural: they treat the violinists as part of the subject, as if the text said "the cellist and the violinists."`
    },
    {
      id: 'ag1-invert',
      type: 'text' as const,
      content: `### When the subject comes after the verb

Two sentence shapes put the subject after the verb.

**1. A place phrase first.** *Beside the old mill **stand** two oak trees.* The sentence opens with a prepositional phrase, then the verb, then the subject. *Mill* cannot be the subject, because it is inside the prepositional phrase.

**2. There is / there are.** *There* is never the subject. The subject follows the verb: *there **is** one reason*, *there **are** three reasons*.

**Method:** ask "who or what does this?" and put the sentence back in normal order: *Two oak trees stand beside the old mill.*

### Worked example

> In the 1920s, the botanist Clara Voss catalogued the plants of a remote alpine meadow. Tucked between the pages of her field notebook ______ dozens of pressed flowers, each labeled in pencil with the date on which it was collected.
>
> Which choice completes the text so that it conforms to the conventions of Standard English?

**Options:** was / were / is / has been

**Ask what was tucked.** Not the pages and not the notebook: the flowers. In normal order: *Dozens of pressed flowers were tucked between the pages.* The subject is plural, so the answer is **were**.

**The wrong answers.** *Was* agrees with *notebook*, the noun just before the blank. That is the trap this sentence shape is built for. *Is* and *has been* are singular too.

### A list after the verb

If the subject that follows the verb is a list joined by *and*, it is plural: *On the shelf **were** a compass, a lantern and a map.*

### When the options also differ in tense

Settle number first, since it usually removes two or three options. Then let the other verbs in the text set the time: here *catalogued* is past, one more reason *is* and *has been* fail.`
    },
    {
      id: 'ag1-q3',
      type: 'quiz' as const,
      question: `Urban planners often assume that a busy street needs only wider lanes to move traffic. In Hana Sato's survey of forty intersections, however, there ______ several crossings at which narrowing the road actually shortened the average wait.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [`were`, `was`, `is`, `has been`],
      correctAnswer: 0,
      explanation: `"There" is never the subject; the subject follows the verb and is the plural "several crossings," so "were" is correct. "Was," "is" and "has been" are singular: they agree with "there" or with "survey," neither of which is the subject.`
    },
    {
      id: 'ag1-q4',
      type: 'quiz' as const,
      question: `The harbor museum's newest gallery is devoted to navigation. On the wall opposite the entrance ______ a brass sextant from 1840 and the handwritten logbook of the captain who carried it across the Pacific.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [`hangs`, `is hanging`, `has hung`, `hang`],
      correctAnswer: 3,
      explanation: `The sentence is inverted: what hangs on the wall is "a brass sextant ... and the handwritten logbook," two things joined by "and," so the plural "hang" is correct. "Hangs," "is hanging" and "has hung" are singular; they agree with "wall" or "entrance," or with the sextant alone, and ignore the second half of the subject.`
    }
  ]
}
