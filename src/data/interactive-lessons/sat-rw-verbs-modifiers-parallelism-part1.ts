const STEM = 'Which choice completes the text so that it conforms to the conventions of Standard English?'

export const satRwVerbsModifiersParallelismPart1Data = {
  topicSlug: 'sat-verbs-modifiers-parallelism',
  sections: [
    {
      id: 'vmp1-tense',
      type: 'text' as const,
      content: `# Verb Forms, Modifiers, Parallel Structure & Possessives

**Part 1 of 3 — Verb Tense and Complete Sentences**

Every question in this topic uses one stem: *Which choice completes the text so that it conforms to the conventions of Standard English?* When the options are forms of one verb, the question is about **tense**, or about whether the sentence has a working verb at all.

### Tense: find the time clue

Do not choose the verb that "sounds right". Find the words in the text that fix the time, then match them.

| Clue in the text | Tense | Example |
|---|---|---|
| A finished past time (*in 1887*), other past verbs | Simple past | *opened* |
| *Since 1990*, *for decades*, and still true now | Present perfect | *has grown* |
| The earlier of two past events; *by the time* + past verb | Past perfect | *had left* |
| A general truth, or what a study or author says | Present | *shows* |
| Finished before a future point (*by 2040*) | Future perfect | *will have risen* |

### Worked example

> When the botanist Ilse Brandt returned to the island in 1931, she was dismayed to find that goats ______ nearly all of the seedlings she had planted three years earlier.
>
> Which choice completes the text so that it conforms to the conventions of Standard English?

- destroy
- have destroyed
- had destroyed
- will destroy

**The lines that decide it:** Brandt *returned* in 1931, which is past. The goats did their damage before she returned. That makes two past events, and the earlier one takes **had + verb**: *had destroyed*.

**The wrong options:** *destroy* is present in a past story. *Have destroyed* connects an action to now, but the text is fixed in 1931. *Will destroy* is future.

> **Method:** 1. Underline the time words and the other verbs. 2. Ask: one past time, an earlier past, or still true now? 3. Keep the tense the text already uses unless a clue tells you to change.`
    },
    {
      id: 'vmp1-q1',
      type: 'quiz' as const,
      question: `Marine biologist Tomás Rivera began recording whale songs off the coast of Chile in 2009. Since then, he ______ more than 4,000 hours of audio, and he continues to add to the archive each winter.\n\n${STEM}`,
      options: ['collects', 'had collected', 'has collected', 'will collect'],
      correctAnswer: 2,
      explanation: '"Since then" marks an action that started in the past and is still going on, which the text confirms with "continues to add". That calls for the present perfect, "has collected". "Had collected" would place the collecting before some other past event, and none is given. "Collects" cannot follow "since then", and "will collect" ignores the hours already recorded.'
    },
    {
      id: 'vmp1-q2',
      type: 'quiz' as const,
      question: `In her 2019 study of city gardens, ecologist Dana Whitlow argues that small green spaces matter more than planners assume. She ______ that even a single planted lot can lower summer temperatures on the surrounding block.\n\n${STEM}`,
      options: ['notes', 'noted', 'had noted', 'will note'],
      correctAnswer: 0,
      explanation: 'The text describes what the study says in the present tense: Whitlow "argues". The next verb reports another point from the same study, so it stays in the present: "notes". The date 2019 tempts readers toward "noted", but that would shift tense in the middle of one description. "Had noted" needs a later past event to come before, and "will note" places a published claim in the future.'
    },
    {
      id: 'vmp1-finite',
      type: 'text' as const,
      content: `### Does the sentence have a working verb?

Every sentence needs a **finite verb**: a verb with a tense that can follow the subject with no helper. *The team finished.* Three forms cannot do that job alone.

| Form | Example | Problem |
|---|---|---|
| *-ing* form | *the team finishing* | needs a helper (*is finishing*) |
| *to* form | *the team to finish* | has no tense |
| *having* + verb | *the team, having finished* | describes the team; states nothing |

The test hides the gap by putting a long description between the subject and the blank.

### Worked example

> The Halden Seed Vault, built into a sandstone hillside and cooled all year by the surrounding rock, ______ samples of more than 6,000 crop varieties from farms across the region.
>
> Which choice completes the text so that it conforms to the conventions of Standard English?

- storing
- stores
- to store
- having stored

**The lines that decide it:** cross out the description between the commas. What is left is *The Halden Seed Vault ______ samples*. The subject has no verb yet, so the blank must supply a finite one: *stores*.

**The wrong options:** *storing*, *to store* and *having stored* all leave a fragment: a subject and its descriptions, with nothing stated about it.

### The reverse case

Sometimes the sentence already has its main verb, and the blank must not add a second one.

> Researchers tracked forty tagged salmon for a year, ______ each fish's position every six hours.

Here *recording* is right. The main verb is *tracked*, and the *-ing* phrase adds detail to it. *Recorded* would put a second finite verb after a comma with no *and*. *They recorded* would join two sentences with only a comma.

> **Method:** 1. Find the subject. 2. Cross out descriptions between commas and any *who*, *which* or *that* group (its verb does not count). 3. Count the finite verbs left. Each statement needs exactly one.`
    },
    {
      id: 'vmp1-q3',
      type: 'quiz' as const,
      question: `The composer Lucia Ferrand, whose early songs drew on the folk music she heard as a child in the mountains, ______ her first symphony at the age of twenty-two.\n\n${STEM}`,
      options: ['completing', 'having completed', 'to complete', 'completed'],
      correctAnswer: 3,
      explanation: 'Without the "whose" description, the sentence reads "The composer Lucia Ferrand ______ her first symphony". The subject still needs a verb with a tense, and only "completed" has one. "Drew" and "heard" belong to the description, so they do not count. "Completing", "having completed" and "to complete" each leave a fragment.'
    },
    {
      id: 'vmp1-q4',
      type: 'quiz' as const,
      question: `The glass frog, a species whose transparent skin lets predators see straight through its body, hides its red blood cells in its liver while it sleeps, ______ itself nearly invisible on a green leaf.\n\n${STEM}`,
      options: ['makes', 'making', 'it makes', 'made'],
      correctAnswer: 1,
      explanation: 'The sentence already has its main verb: the glass frog "hides" its red blood cells. After the comma, the "-ing" form "making" adds the result of that action without starting a new statement. "Makes" and "made" put a second finite verb after a comma with no "and", and "made" also changes tense. "It makes" joins two complete sentences with only a comma.'
    }
  ]
}
