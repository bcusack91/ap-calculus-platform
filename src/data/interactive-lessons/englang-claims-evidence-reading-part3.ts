export const englangClaimsEvidenceReadingPart3Data = {
  topicSlug: 'englang-claims-evidence-reading',
  sections: [
    {
      id: 'englangc3-intro',
      type: 'text' as const,
      content: `
# 📖 Claims and Evidence in Reading

**Part 3 of 7 — Evidence at Work: Johnson's Voting Rights Address, 1965**

---

| Section |
|---------|
| 📖 The Situation: Washington, March 15, 1965 |
| Passage 1: A Chain of Examples |
| Passage 2: History and Shared Principles as Evidence |
| Matching Each Piece of Evidence to Its Claim |

> 🔑 **Key Concept:** Skill 3.A asks you to identify claims and evidence **and explain** how they work together. Labeling "this is an example" is only the first step. The exam asks which claim a piece of evidence supports, why the writer chose that kind of evidence for this audience, and what the order of the evidence accomplishes.
`
    },
    {
      id: 'englangc3-situation',
      type: 'text' as const,
      content: `
## 📖 The Situation: Washington, March 15, 1965

| Component | Details |
|---|---|
| **Writer** | President Lyndon B. Johnson, a Texan and former Senate majority leader |
| **Occasion** | An address to a joint session of Congress, broadcast on national television; the text was published as "The American Promise" |
| **Exigence** | On March 7, 1965, state troopers and a sheriff's posse attacked civil rights marchers on the Edmund Pettus Bridge in Selma, Alabama, as the marchers set out for Montgomery to demand voting rights |
| **Audience** | Members of Congress, including Southern members who opposed federal voting legislation, and millions of viewers |
| **Purpose** | To win passage of a federal voting rights bill (Congress passed it, and Johnson signed the Voting Rights Act on August 6, 1965) |

A Southern president asking Congress to override Southern registration practices faced a mixed audience. Some listeners needed facts; some needed to feel that the issue belonged to them; some needed to be shown that opposing the bill meant opposing the nation's own principles. Each kind of evidence in the speech answers one of those needs.

**A note on language:** Johnson uses the word *Negro*, the standard term in 1965. We quote him accurately.
`
    },
    {
      id: 'englangc3-situation-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `According to the lesson's account of Johnson's mixed audience, evidence drawn from the nation's founding documents would most directly answer the need of listeners who`,
            options: [
              `needed concrete facts about how Southern officials kept citizens from voting`,
              `needed to feel that the violence in Selma concerned them personally`,
              `needed assurance that Congress could pass the bill before its next recess`,
              `had to be shown that resisting the bill meant rejecting ideals they claimed`
            ],
            correctAnswer: 3,
            explanation: `The lesson says some listeners "needed to be shown that opposing the bill meant opposing the nation's own principles," and founding documents supply exactly those principles. Concrete facts about voting barriers answer a different group, the listeners who "needed facts."`
          }
        ]
      }
    },
    {
      id: 'englangc3-passage1',
      type: 'text' as const,
      content: `
## Passage 1: A Chain of Examples

> Every American citizen must have an equal right to vote. There is no reason which can excuse the denial of that right. There is no duty which weighs more heavily on us than the duty we have to ensure that right.
>
> Yet the harsh fact is that in many places in this country men and women are kept from voting simply because they are Negroes.
>
> Every device of which human ingenuity is capable has been used to deny this right. The Negro citizen may go to register only to be told that the day is wrong, or the hour is late, or the official in charge is absent. And if he persists, and if he manages to present himself to the registrar, he may be disqualified because he did not spell out his middle name or because he abbreviated a word on the application. And if he manages to fill out an application, he is given a test. The registrar is the sole judge of whether he passes this test. He may be asked to recite the entire Constitution, or explain the most complex provisions of State law. And even a college degree cannot be used to prove that he can read and write.
>
> For the fact is that the only way to pass these barriers is to show a white skin.
>
> — Lyndon B. Johnson, address to Congress, March 15, 1965
`
    },
    {
      id: 'englangc3-passage1-2',
      type: 'text' as const,
      content: `
### Mapping Claim and Evidence

| Sentence | Role |
|---|---|
| "Every American citizen must have an equal right to vote." | Principle: a value claim nearly everyone in the chamber would accept |
| "Yet the harsh fact is that in many places..." | Factual claim: the principle is being violated |
| "Every device of which human ingenuity is capable..." | Subclaim: the denial is deliberate and inventive |
| The registrar scenarios | Evidence: concrete examples of the devices |
| "the only way to pass these barriers is to show a white skin" | Inference: the conclusion the examples force |

### Why Examples, and Why This Order

Johnson could have cited registration statistics. Instead he walks one citizen through the process. The examples are arranged as **obstacles in sequence**, and each "And if he..." clause clears one barrier only to meet a harder one: the wrong day, then a spelling technicality, then a test judged by the registrar alone, then the final absurdity that "even a college degree" proves nothing. The order builds from inconvenience to impossibility.

That sequence is itself evidence for the subclaim about "every device of which human ingenuity is capable." The variety of the obstacles shows ingenuity; their escalation shows intent. When Johnson concludes that the only way through "is to show a white skin," the inference feels earned, because the listener has watched every other route close.

> 🔑 **AP Connection:** A Section I question might ask what the series of "And if he..." clauses accomplishes. The strongest answer names both the **content** (successive barriers) and the **effect** (each one shows that persistence alone cannot succeed). An answer that says only "it provides examples" is too thin to be right when a fuller choice is offered.
`
    },
    {
      id: 'englangc3-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'The registrar scenarios in Passage 1 most directly support which claim?',
            options: [
              'Every American citizen must have an equal right to vote.',
              'Officials have invented many devices to deny the vote.',
              'No duty weighs more heavily on Congress than protecting the vote.',
              'A college degree proves that a citizen can read and write.'
            ],
            correctAnswer: 1,
            explanation: 'The scenarios show one invented obstacle after another, which supports the subclaim that "every device of which human ingenuity is capable" has been used. The equal-right principle and the duty to protect it are value claims that need no examples, and the point about degrees is one of the examples rather than a claim they support.'
          },
          {
            question: 'The sentence "For the fact is that the only way to pass these barriers is to show a white skin" functions primarily as',
            options: [
              'a concession to members who oppose the bill',
              'a statistic about rates of voter registration',
              'an inference drawn from the preceding examples',
              'a restatement of the principle that opens the passage'
            ],
            correctAnswer: 2,
            explanation: 'After showing that every other route through the process is closed, Johnson states the conclusion the examples point to. The sentence concedes nothing, contains no numbers, and asserts a fact about practice rather than restating the opening principle.'
          }
        ]
      }
    },
    {
      id: 'englangc3-passage2',
      type: 'text' as const,
      content: `
## Passage 2: History and Shared Principles as Evidence

Johnson opens the address by placing Selma in a line of American turning points.

> At times history and fate meet at a single time in a single place to shape a turning point in man's unending search for freedom. So it was at Lexington and Concord. So it was a century ago at Appomattox. So it was last week in Selma, Alabama.

Later he reframes who owns the problem.

> There is no Negro problem. There is no Southern problem. There is no Northern problem. There is only an American problem.

And he grounds the bill in the nation's founding language.

> This was the first nation in the history of the world to be founded with a purpose. The great phrases of that purpose still sound in every American heart, North and South: "All men are created equal" -- "government by consent of the governed" -- "give me liberty or give me death."

### Three More Kinds of Support

| Evidence | Type | What it supports |
|---|---|---|
| Lexington and Concord, Appomattox, Selma | **Historical analogy** | Selma is not a regional disturbance but a national turning point, as important as the start of the Revolution and the end of the Civil War |
| "There is no Negro problem... only an American problem" | **Reframing claim** built by repetition and contrast | Every listener, including Northerners and Southerners alike, is responsible for the outcome |
| The Declaration, the principle of consent, Patrick Henry | **Shared principles** quoted as authority | Denying the vote contradicts beliefs the audience already holds |

The quotations work differently from the registrar examples. The examples prove a **fact** (the vote is being denied). The founding phrases establish a **value** (that denial is un-American). An argument for a policy usually needs both: a fact showing there is a problem and a value showing why it must be fixed.

Notice also the phrase "North and South." Speaking to a chamber with powerful Southern opponents of the bill, Johnson claims the founding principles for the South as well, so that opposing the bill cannot be presented as defending a regional heritage.
`
    },
    {
      id: 'englangc3-input',
      type: 'input-boxes' as const,
      content: `
**Applied Recall** ✍️

1) Comparing Selma to Lexington and Concord and Appomattox is a historical _______.

2) The registrar scenarios prove a fact; the quotations from founding documents establish a shared _______.

3) A conclusion a writer draws from evidence, such as "the only way to pass these barriers is to show a white skin," is an _______.
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['analogy', 'value', 'inference'],
        acceptableAnswers: [['comparison'], ['values', 'principle', 'principles', 'belief', 'beliefs'], []],
        hint1: 'One situation is likened to another to transfer its significance.',
        hint2: 'The opposite of a fact claim in the fact/value pairing.',
        hint3: 'A reasoned step from what is shown to what must follow.',
        explanation: 'Johnson draws a historical analogy, uses founding phrases to establish a value, and states an inference that the examples support.'
      }
    },
    {
      id: 'englangc3-matching',
      type: 'text' as const,
      content: `
## Matching Each Piece of Evidence to Its Claim

### The Skill

Many Section I questions take this form: "The reference to X serves primarily to support the claim that..." To answer, work **up** the claim hierarchy from Part 2.

1. Locate the evidence and read the sentences on **both sides** of it.
2. Ask which nearby claim the evidence makes more believable. Usually it is the claim just before it (the evidence illustrates) or just after it (the evidence sets up an inference).
3. Reject choices that name a claim the passage makes somewhere else, or a claim the evidence would support in a different text.

### Fit Between Evidence and Audience

Johnson's choices fit his listeners.

| Audience need | Evidence that meets it |
|---|---|
| Members who doubted the problem was real | Concrete, checkable registration practices |
| Members who saw the issue as regional | "There is only an American problem" |
| Members who claimed to defend tradition | The Declaration and Patrick Henry, claimed for "North and South" |
| Viewers at home who had seen footage of Selma | The analogy that makes the bridge a national landmark |

### Scope Check

Johnson's factual claim is that voters are blocked "in many places," not everywhere. His examples describe **kinds** of devices, not one county. The claim's scope and the evidence's scope match, which is part of why the passage persuades. A claim about "every Southern county" would need evidence the passage does not offer.

> 🔑 **AP Connection:** When a question asks why a writer chose one kind of evidence, look first at the **audience** in the rhetorical situation. The right answer usually explains how the evidence meets a need or overcomes a resistance that this particular audience had.
`
    },
    {
      id: 'englangc3-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'The references to Lexington and Concord and to Appomattox primarily serve to',
            options: [
              'present Selma as a turning point of national rather than regional importance',
              'remind listeners of the violence that has marked earlier American conflicts',
              'suggest that the country is once again on the brink of an armed civil war',
              'establish the speaker\'s knowledge of military history before he turns to law'
            ],
            correctAnswer: 0,
            explanation: 'By placing Selma beside the start of the Revolution and the end of the Civil War, Johnson raises it from a local clash to a moment in the nation\'s history of freedom. The analogy is about significance, not violence or war, and it is not offered to display his expertise.'
          },
          {
            question: 'Johnson quotes "All men are created equal" and "give me liberty or give me death" chiefly to',
            options: [
              'prove that registrars in many places have denied the vote',
              'show that denying the vote violates principles his audience holds',
              'concede that the founders did not intend to protect every voter',
              'introduce the history of the Revolutionary War for his viewers'
            ],
            correctAnswer: 1,
            explanation: 'The quotations establish a value his listeners already accept, so that opposing the bill means opposing that value. The registrar examples prove the factual claim, the quotations concede nothing, and the speech does not turn to Revolutionary history.'
          },
          {
            question: 'Which revision of Johnson\'s claim would the examples in Passage 1 NOT be sufficient to support?',
            options: [
              'Registration officials use varied devices to keep citizens from voting.',
              'In many places, registrars have kept Black citizens from the polls.',
              'Literacy tests were sometimes judged by the registrar alone.',
              'Every Southern registrar refused all Black applicants.'
            ],
            correctAnswer: 3,
            explanation: 'The examples show kinds of devices used in many places, so they cannot support a universal claim about every county and every applicant. The other three statements stay within the scope that the examples establish.'
          }
        ]
      }
    }
  ]
};
