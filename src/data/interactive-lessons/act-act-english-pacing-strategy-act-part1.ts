export const actEngPacingPart1Data = {
  topicSlug: 'act-english-pacing-strategy-act',
  sections: [
    {
      id: 'eps1-context',
      type: 'text' as const,
      content: `# English Strategy & Pacing

**Part 1 of 3 — Read in Context, Read the Choices**

ACT English is **50 questions in 35 minutes**. You edit short passages: a portion is underlined (shown here in [brackets]) and you pick the best of four versions. About half the questions test **rules** (punctuation, sentence structure, agreement, verbs). The rest test **writing choices** (wording, transitions, what to add or cut).

### Read as you go

1. Read the passage from its first word. Do not jump from bracket to bracket.
2. At a bracket, **finish the sentence** before you look at the choices.
3. Answer, then keep reading from that spot.

The sentence itself settles most punctuation. Three things need more than the sentence:

| Tested | Where the answer is |
|------|------|
| Verb tense | the verbs in the sentences around it |
| Pronoun | the noun it stands for, often one sentence back |
| Transition | the sentence before **and** the sentence after |

### Worked example

> The lighthouse keeper climbs the tower each evening at dusk. She trims the wick, polishes the lens, and [checked] the oil.

Which choice is correct?

- NO CHANGE
- checks
- had checked
- checking

**Reasoning.** On its own, "checked the oil" is fine English. The passage, though, says "climbs," "trims" and "polishes": it is written in the present tense. The verb has to match, so the answer is **checks**. "Had checked" is another past form, and "checking" breaks the list of matching verbs.

### The trap

Reading only the bracketed words. Every wrong choice above is a real verb form; only the sentences around it show which one this passage needs.`
    },
    {
      id: 'eps1-q1',
      type: 'quiz' as const,
      question: `The city's two oldest bridges were built from local granite. Although [it has] carried traffic for more than a century, neither has ever needed major repairs.

Which choice is correct?`,
      options: [`NO CHANGE`, `they have`, `it had`, `one has`],
      correctAnswer: 1,
      explanation: `The pronoun's noun is one sentence back: "two oldest bridges," which is plural, so the pronoun and verb must be "they have." "It has" and "it had" are singular and have no single thing to stand for. "One has" would mean only one bridge carried traffic, which does not fit "neither has ever needed major repairs."`
    },
    {
      id: 'eps1-q2',
      type: 'quiz' as const,
      question: `Most of the roses in the public garden bloom only in June. [For example,] the yellow climbers along the east wall flower from May until the first frost.

Which choice is correct?`,
      options: [`NO CHANGE`, `As a result,`, `In addition,`, `However,`],
      correctAnswer: 3,
      explanation: `Read both sentences: the first says most roses bloom only in June, and the second names roses that bloom for months, so the second is an exception and needs a contrast word. "For example" would make the long-blooming climbers a case of blooming only in June. "As a result" and "In addition" treat the second sentence as an effect or as one more similar fact, and it is neither.`
    },
    {
      id: 'eps1-scan',
      type: 'text' as const,
      content: `### Let the choices tell you what is tested

Before you decide what "sounds best," look **down** the four choices and ask one thing: what changes from one choice to the next?

| What changes | What is tested | Your check |
|------|------|------|
| Only the punctuation at one spot | sentence boundaries, commas | Is there a complete sentence on each side? |
| The form of a verb | agreement or tense | Find the subject; look at nearby verbs |
| A pronoun or an apostrophe | pronouns, possession | Which noun? Who owns what? |
| A linking word | transitions | How do the two sentences relate? |
| The length, with the same meaning | wordiness | Test the shortest choice first |

### Worked example

> The collection of rare maps [are kept] in a room with no windows.

Which choice is correct?

- NO CHANGE
- were kept
- is kept
- have been kept

**Reasoning.** Scan the choices: all four are forms of "keep." Three are plural ("are," "were," "have been") and one is singular. So the question is about **agreement**, and the only job is to find the subject. Cross out "of rare maps": the subject is "collection," which is singular. The answer is **is kept**. You never had to weigh "are" against "were."

### Two differences at once

Sometimes the choices differ in two places, such as an apostrophe and a verb. Settle one difference, cross out every choice that fails it, and then settle the other.

### The trap

Choosing by ear before you know what is being tested. "Maps are kept" sounds right because the plural noun sits next to the verb. The scan tells you which single rule to apply, and a rule takes ten seconds.`
    },
    {
      id: 'eps1-q3',
      type: 'quiz' as const,
      question: `The quilt took Odalys nearly a year to [finish she] sewed each square by hand.

Which choice is correct?`,
      options: [`NO CHANGE`, `finish, she`, `finish; she`, `finish, and, she`],
      correctAnswer: 2,
      explanation: `The choices change only the punctuation between "finish" and "she," so test each side: "The quilt took Odalys nearly a year to finish" and "she sewed each square by hand" are both complete sentences. A semicolon can join two complete sentences. No punctuation makes a run-on, a comma alone makes a comma splice, and the comma after "and" cuts the joining word off from the clause it introduces.`
    },
    {
      id: 'eps1-q4',
      type: 'quiz' as const,
      question: `The three [judges' decision were] announced before the final round began.

Which choice is correct?`,
      options: [`NO CHANGE`, `judges' decision was`, `judge's decision was`, `judges decision were`],
      correctAnswer: 1,
      explanation: `The choices differ in the apostrophe and in the verb, so take one at a time. The subject is "decision," which is singular, so the verb is "was"; that removes the two choices with "were." "Three" judges are plural owners, so the apostrophe goes after the s: "judges' decision was." The choice "judge's" fixes the verb but makes one judge the owner.`
    },
  ],
}
