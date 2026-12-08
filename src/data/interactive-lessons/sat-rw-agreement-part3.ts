export const satRwAgreementPart3Data = {
  topicSlug: 'sat-agreement',
  sections: [
    {
      id: 'ag3-number',
      type: 'text' as const,
      content: `# Agreement: Subjects & Verbs, Pronouns & Antecedents

**Part 3 of 3 — Pronouns That Match Their Nouns**

### Point at the noun

A pronoun stands in for a noun that appeared earlier in the text. It must match that noun in number.

| Singular | Plural |
|---|---|
| it, its, this, that | they, them, their, these, those |

**Method:** put a finger on the blank, ask "whose?" or "what?", and point at the one noun that answers. If that noun is singular, use *it* or *its*. If it is plural, use *they*, *them* or *their*. As with verbs, the nearest noun is often the wrong one.

### The usual suspects

- **Groups and organizations are *it*.** *The museum extended **its** hours.*
- ***Each*, *every* and *one* are singular.** *Each of the rivers has **its** own delta.*
- **A kind of animal or plant named in the singular is *it*.** *The arctic fox changes **its** coat.* In the plural: *Arctic foxes change **their** coats.*
- **One person of unstated gender may be *they*.** *A student who misses the bus should call **their** teacher.* The SAT accepts this.

### Worked example

> The Halden Glass Company, founded by two sisters in 1887, supplied windows for railway stations in three countries. Although the sisters retired in 1920 and the furnaces were replaced many times, the company kept ______ original name until 1975.
>
> Which choice completes the text so that it conforms to the conventions of Standard English?

**Options:** their / its / her / those

**Point.** Whose original name? The company's. *Company* is one organization, so the answer is **its**.

**The wrong answers.** *Their* points at *sisters* or *furnaces*, the plural nouns nearby, but the name belongs to the company. *Her* would mean one sister, and there are two. *Those* cannot answer "whose?"`
    },
    {
      id: 'ag3-q1',
      type: 'quiz' as const,
      question: `Chemist Lena Marsh tested twelve dyes extracted from a single kind of lichen. Marsh found that the dyes kept ______ color far longer when the wool was first soaked in a mineral bath.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [`its`, `her`, `their`, `this`],
      correctAnswer: 2,
      explanation: `Whose color? The color of "the dyes," a plural noun, so "their" is correct. "Its" points at a singular noun such as "lichen" or "wool," but the sentence is about how well the dyes held up. "Her" would make the color belong to Marsh, and "this" points at a color the text has not identified.`
    },
    {
      id: 'ag3-q2',
      type: 'quiz' as const,
      question: `The eight instruments aboard the orbiter were built by teams in five countries. Each of the instruments, though designed to share a single antenna with the others, transmits ______ readings on a separate radio frequency so that the signals cannot be confused.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [`its`, `their`, `our`, `these`],
      correctAnswer: 0,
      explanation: `The readings belong to "each," which is singular (the singular verb "transmits" confirms it), so "its" is correct. "Their" agrees with "instruments" or "the others," nouns inside the phrases that should be crossed out. "Our" brings in a speaker the text does not have, and "these" points at readings that have not been mentioned.`
    },
    {
      id: 'ag3-clear',
      type: 'text' as const,
      content: `### When the pronoun has no clear noun

A pronoun must point at exactly one noun. It can fail in two ways.

- **Two candidates.** *When Okoro met Lindqvist, she described the experiment.* Who is *she*? Either scientist fits.
- **No candidate.** *In the report, they claim that rainfall is rising.* No noun in the sentence is *they*.

On the SAT the fix is always among the options: three pronouns and one noun. If your finger lands on two nouns, or on none, choose the noun.

Try to point first, though. If exactly one noun fits, it is an ordinary number question.

### Worked example

> Geologist Mara Ellison and her former student Priya Nand spent a decade mapping lava tubes in Hawaii. In 2018, ______ proposed that the longest tubes had formed during a single eruption, an idea Ellison at first rejected.
>
> Which choice completes the text so that it conforms to the conventions of Standard English?

**Options:** she / they / Nand / it

**Point.** Who proposed the idea? The text names two women, so *she* lands on both. The last words settle the meaning: Ellison rejected the idea, so Ellison did not propose it. The proposer has to be named: **Nand**.

**The wrong answers.** *She* is unclear, since it could be either scientist. *They* includes Ellison, who rejected the idea. *It* has no noun to point at, because nothing in the text except a person can propose an idea.

### Read it back

After you choose a pronoun, reread the sentence with the noun in its place: *the company kept the company's original name*. If the sentence still says what the text means, the pronoun is right. If you cannot tell which noun to put in, the text needs a noun.`
    },
    {
      id: 'ag3-q3',
      type: 'quiz' as const,
      question: `At the manuscript archive in Graz, visitors may handle most documents without gloves. According to the reading-room guide, ______ ask only that visitors wash their hands first and take notes in pencil rather than in pen.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [`they`, `it`, `the archivists`, `those`],
      correctAnswer: 2,
      explanation: `The people who set the rules have not been named, so no pronoun has a noun to point at and the noun "the archivists" is needed. "They" and "those" would point at "visitors" or "documents," and neither of those can ask visitors to do something. "It" is singular and cannot go with the plural verb "ask."`
    },
    {
      id: 'ag3-q4',
      type: 'quiz' as const,
      question: `The painter Odile Faure shared a studio for eleven years with her niece, the sculptor Renée Faure. Art historians have often credited the older artist with a set of unsigned sketches found there, but a 2021 analysis of the handwriting on the backs suggests that ______ alone made them.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [`she`, `the niece`, `they`, `the aunt`],
      correctAnswer: 1,
      explanation: `Two women have been named, so "she" could be either one and a noun is required. "But" signals that the analysis disagrees with the usual credit to the older artist, so the maker must be "the niece." "The aunt" would repeat the usual view and leave "but" with nothing to contrast, and "they alone" contradicts itself by crediting both artists.`
    },
    {
      id: 'ag3-summary',
      type: 'text' as const,
      content: `### Before the exit quiz

Check each blank in this order.

- Is it a verb? Find the true subject. Ignore *of* phrases, supplements, and *along with* phrases. Look after the verb if the sentence is inverted.
- Is the subject *each*, *one*, *neither*, a group, an -ing phrase or a clause? It is singular.
- Is it a pronoun? Point at one noun. If you cannot, choose the noun.`
    }
  ]
}
