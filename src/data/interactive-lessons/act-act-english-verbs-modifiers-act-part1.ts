export const actEngVerbsModPart1Data = {
  topicSlug: 'act-english-verbs-modifiers-act',
  sections: [
    {
      id: 'evm1-tense',
      type: 'text' as const,
      content: `# Verbs, Modifiers & Parallelism

**Part 1 of 3 — Verb Tense and Verb Forms**

When the four choices are forms of the same verb (*walks, walked, has walked, will walk*), the question tests **verb tense**.

### The rule: match the time frame

A passage sets a time frame and stays in it. Keep the bracketed verb in the **same tense as the verbs nearby** unless a time clue says the time has changed.

1. Find the other verbs in the sentence and in the sentences before and after it.
2. Look for time clues: *last year, in 1920, now, every morning, next week*.
3. Pick the tense that matches.

### Worked example

> Ines carried the kite to the top of the hill and unwound the string. When the wind rose, she [lets] the kite go.
>
> NO CHANGE / let / will let / has let

**Step 1.** Other verbs: *carried, unwound, rose*. All simple past.
**Step 2.** No clue says the time changes.
**Step 3.** The past of *let* is **let**. Answer: *let*.

*Lets* shifts to the present for no reason. *Will let* jumps to the future. *Has let* ties the action to now, but the story is over.

### When a shift is right

A change of tense is correct when the time really changes:

- *The mill **closed** in 1970, but the building still **stands** today.* (then, now)
- *Galileo **showed** that Jupiter **has** moons.* (a fact that is still true stays in the present)

### The trap

Do not judge the verb by its own sentence. *The crowd cheers* is fine alone and wrong in a past-tense paragraph.`
    },
    {
      id: 'evm1-q1',
      type: 'quiz' as const,
      question: `The night market opens at dusk. Vendors roll their carts into the square, and within minutes the smell of grilled corn [filled] the air.

Which choice is correct?`,
      options: [`NO CHANGE`, `fills`, `had filled`, `will have filled`],
      correctAnswer: 1,
      explanation: `The verbs around the bracket, "opens" and "roll," are simple present and describe what happens every evening, so the bracketed verb must be "fills." "Filled" shifts to the past with no change in time. "Had filled" would put the smell before the carts arrive, and "will have filled" jumps to the future.`
    },
    {
      id: 'evm1-q2',
      type: 'quiz' as const,
      question: `My grandfather planted the pear tree behind the house in 1975, and it still [produces] fruit every September.

Which choice is correct?`,
      options: [`NO CHANGE`, `produced`, `had produced`, `was producing`],
      correctAnswer: 0,
      explanation: `"In 1975" puts the planting in the past, but "still" and "every September" say the fruit comes now, so the present "produces" is right. This is a shift with a reason. "Produced" and "was producing" copy the past tense of "planted" and ignore "still," and "had produced" would place the fruit before the planting.`
    },
    {
      id: 'evm1-forms',
      type: 'text' as const,
      content: `### Two past events: had

When one past action happened **before** another past action, the earlier one takes **had**: *By the time the bus arrived, the rain **had stopped**.* Signals: *by the time, before, already*.

### Started then, still true now: has or have

*Since* and *for*, with a period that reaches the present, take **has** or **have**: *She **has lived** here since 2019.* A finished time takes the simple past: *She **moved** here in 2019.*

### Irregular verb forms

After *has, have, had* (and after *was* or *were* in a passive) use the **past participle**, not the simple past.

| Base | Simple past | After has, have, had |
|---|---|---|
| go | went | gone |
| begin | began | begun |
| write | wrote | written |
| take | took | taken |
| run | ran | run |
| choose | chose | chosen |

Also: *would have, could have, should have*. ***Would of*** is never correct.

### Worked example

> By the time the judges announced the winner, most of the audience [had went] home.
>
> NO CHANGE / had gone / has gone / have went

**Step 1.** The choices mix *had, has, have* with *went, gone*. Two things are tested: tense and verb form.
**Step 2.** Form: after a helping verb, *go* becomes **gone**. Cross out both choices with *went*.
**Step 3.** Tense: the leaving came before *announced*, a past event, so **had**. Answer: *had gone*.

### The trap

The simple past never follows a helping verb (*had wrote, has took, have ran*), and the participle never stands alone as the verb (*she seen it, they begun late*). Check the form first. It usually removes two choices.`
    },
    {
      id: 'evm1-q3',
      type: 'quiz' as const,
      question: `Before the storm reached the coast, the fishing crews [had already took] their boats out of the water.

Which choice is correct?`,
      options: [`NO CHANGE`, `have already took`, `had already taken`, `have already taken`],
      correctAnswer: 2,
      explanation: `After a helping verb, "take" becomes "taken," which removes both choices with "took." The boats came out before the storm "reached" the coast, an earlier past action, so the helping verb is "had." "Have already taken" uses the right form but ties the action to the present.`
    },
    {
      id: 'evm1-q4',
      type: 'quiz' as const,
      question: `If the hikers had checked the forecast, they [would of chose] a different trail.

Which choice is correct?`,
      options: [`NO CHANGE`, `would have chose`, `would of chosen`, `would have chosen`],
      correctAnswer: 3,
      explanation: `The helping verb is "would have," and after "have" the verb "choose" takes its participle, "chosen." Both choices with "would of" write the sound of "would've" instead of the verb "have." "Would have chose" fixes that but puts the simple past after a helping verb.`
    },
  ]
}
