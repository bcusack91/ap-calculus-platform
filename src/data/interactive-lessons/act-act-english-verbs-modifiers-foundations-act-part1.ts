export const lessonData = {
  topicSlug: 'act-english-verbs-modifiers-foundations-act',
  sections: [
    {
      id: 'evmf1-intro',
      type: 'text' as const,
      content: `# Verbs, Modifiers & Parallelism: Foundations

**Part 1 of 2 — Verbs and -ly Words**

### What a verb is

A **verb** is the action word in a sentence: *run, write, cook*. Its **tense** tells *when* the action happens.

- Past: *Ana **walked** home.*
- Present: *Ana **walks** home.*
- Future: *Ana **will walk** home.*

### Rule 1: match the verbs nearby

A paragraph picks one time and stays there. When the four choices are the same verb in different tenses, look at the other verbs in the sentence. Use their tense.

**Worked example.**

> Last Saturday, Jo washed the car, swept the garage, and [mows] the lawn.
>
> NO CHANGE / will mow / mowed / has mowed

**Step 1.** The other verbs are *washed* and *swept*. Both are past.
**Step 2.** *Last Saturday* is a past time word too.
**Step 3.** So the answer is the past form, **mowed**.

### Rule 2: time words win

Time words tell you the tense directly. *Yesterday, last year, in 1990* mean past. *Every day* and *usually* mean present. *Tomorrow* and *next week* mean future, so use *will*: *Next week the team **will play** at home.*

### Rule 3: after a helping verb, use the third form

**Helping verbs** are small verbs that come before the main verb: *has, have, had*. Many verbs have a special form that goes after them.

| Plain | Past | After has, have, had |
|---|---|---|
| eat | ate | eaten |
| see | saw | seen |
| go | went | gone |
| write | wrote | written |

**Worked example.**

> By lunch, Sam had [drank] two bottles of water.
>
> NO CHANGE / drunk / drink / drinking

**Step 1.** Find the helping verb: *had*.
**Step 2.** After *had*, use the third form: *drink, drank,* **drunk**.
**Step 3.** Answer: **drunk**.

### Rule 4: "have," never "of"

People say *should've*, which sounds like "should of." On paper, write **should have, could have, would have**. *Of* is never a verb.

### Rule 5: -ly words describe actions

An **adjective** describes a noun (a person, place, or thing): *a **slow** train*. An **adverb** describes an action or another describing word, and it usually ends in **-ly**: *The train moved **slowly**.*

Ask what the word describes. A noun gets the adjective. An action gets the **-ly** form. A describing word also gets the -ly form: *a **really** cold day*. After *is* or *was*, use the adjective for the noun: *The day **is cold**.*

### The beginner's trap

Do not read the bracketed sentence by itself. *Jo mows the lawn* sounds fine alone. It is wrong when every other verb is past. Always check the neighbors first.`,
    },
    {
      id: 'evmf1-q1',
      type: 'quiz' as const,
      question: `Yesterday, Marcus fed the cat, watered the plants, and [locks] the back door before leaving for school.

Which choice is correct?`,
      options: [`NO CHANGE`, `will lock`, `locked`, `has locked`],
      correctAnswer: 2,
      explanation: `"Yesterday" and the verbs "fed" and "watered" are all past, so the last verb must be past too: "locked." "Locks" switches to the present, and "will lock" jumps to the future. "Has locked" ties the action to now, but that morning is already over.`,
    },
    {
      id: 'evmf1-q2',
      type: 'quiz' as const,
      question: `By the end of the picnic, the hikers had [ate] every sandwich in the basket.

Which choice is correct?`,
      options: [`NO CHANGE`, `eaten`, `eat`, `eating`],
      correctAnswer: 1,
      explanation: `After the helping verb "had," use the third form of "eat," which is "eaten." "Ate" is the plain past form, and it never comes right after "had." "Had eat" and "had eating" are not real verb forms.`,
    },
    {
      id: 'evmf1-q3',
      type: 'quiz' as const,
      question: `If the store had stayed open later, Jamal [would have] bought the blue jacket.

Which choice is correct?`,
      options: [`NO CHANGE`, `would of`, `would has`, `would had`],
      correctAnswer: 0,
      explanation: `The helping verb is "would have," so the sentence is correct as written. "Would of" writes down the sound of "would've," but "of" is never a verb. After "would," the helper stays in its plain form, so "has" and "had" are both wrong.`,
    },
    {
      id: 'evmf1-q4',
      type: 'quiz' as const,
      question: `The baby slept [peaceful] through the whole thunderstorm.

Which choice is correct?`,
      options: [`NO CHANGE`, `more peaceful`, `peace`, `peacefully`],
      correctAnswer: 3,
      explanation: `The word tells how the baby "slept," which is an action, so it needs the -ly form: "peacefully." "Peaceful" and "more peaceful" are adjectives, which describe nouns, and "more" also adds a comparison. "Peace" is a noun and cannot describe an action.`,
    },
  ],
}
