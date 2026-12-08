export const satTextStructurePurposePart4Data = {
  topicSlug: 'sat-text-structure-purpose',
  sections: [
    {
      id: 'tsp4-intro',
      type: 'text' as const,
      content: `# The Function of a Sentence

**Part 4 of 7 — What Job Does This Sentence Do?**

Function questions point at one sentence (or the last two sentences, or a quoted phrase) and ask: *"Which choice best describes the function of [this part] in the text as a whole?"*

A sentence's function is always **relative to the sentences around it**.

### The Common Jobs

| Function | Typical cues |
|---|---|
| Evidence | data, a study, "researchers found" |
| Example | "for instance," a named case |
| Concession | "admittedly," "to be sure," "may be true" |
| Qualification | "only," "at least in," "however, this applies to" |
| Pivot / challenge | "but," "yet," "however," "in fact" |
| Heading off an objection | "this is not to say," "one might think" |
| Implication | "thus," "in other words," "this suggests" |

### Two Tests

1. **The deletion test.** Imagine the sentence gone. What would the text lose?
2. **The receipt test.** Read the **next** sentence. It shows what the target was for.

### Worked Example

> (1) A building material can shape the look of an entire city. (2) Much of central Bath, England, is built from a single honey-colored limestone quarried in the nearby hills. (3) Cheap to haul downhill and easy to carve, the stone went into houses and churches alike.

**Which choice best describes the function of the second sentence in the text as a whole?**

| Choice | Verdict |
|---|---|
| It gives a specific case of the general statement made in the first sentence. | **Correct.** Delete it and the claim in sentence 1 has no instance |
| It states that central Bath is built largely from one kind of limestone. | **Content, not function.** It only repeats the sentence |
| It explains why builders in Bath chose the stone for so many buildings. | **Wrong target.** That is the job of sentence 3 |
| It presents an exception to the pattern that the first sentence describes. | **Reversed.** Bath fits the pattern |`,
    },
    {
      id: 'tsp4-quiz',
      type: 'multiple-choice' as const,
      content: `**Practice: Naming the Job**`,
      exercise: {
        questions: [
          {
            question: `Electric scooters have been blamed for cluttering sidewalks in many cities. That complaint is not without merit. But a two-year study in one midsize city found that most scooter trips replaced car trips rather than walks, cutting traffic in the busiest parts of downtown.

Which choice best describes the function of the second sentence in the text as a whole?`,
            options: [
              `It rejects the complaint described in the first sentence as having no basis in fact.`,
              `It introduces the two-year study whose findings are reported in the third sentence.`,
              `It concedes that a criticism has some basis before the text turns to a benefit.`,
              `It states the main conclusion that the study described later then confirms.`,
            ],
            correctAnswer: 2,
            explanation: `"Not without merit" grants that the clutter complaint is partly fair, and the "But" that follows turns to a benefit of scooters, which is the classic concession move. The sentence agrees with the complaint rather than rejecting it, the study is introduced only in the third sentence, and the study does not confirm the clutter complaint.`,
          },
          {
            question: `Studies of twins have found that height is strongly influenced by genes: identical twins usually end up within a few centimeters of each other. Such findings apply, however, only to people who grew up with adequate food. In populations where childhood nutrition varied widely, differences in diet explain far more of the variation in adult height.

Which choice best describes the function of the second sentence in the text as a whole?`,
            options: [
              `It offers additional evidence that genes are the main influence on height.`,
              `It explains how researchers measured the heights of the identical twins.`,
              `It presents a conclusion that the third sentence goes on to reject.`,
              `It limits the scope of the finding described in the first sentence.`,
            ],
            correctAnswer: 3,
            explanation: `"Apply, however, only to" restricts the twin findings to well-fed populations, so the sentence qualifies, or limits, the first sentence's finding. It does not add evidence for genes (it narrows where that evidence holds), it says nothing about measurement, and the third sentence supports it rather than rejecting it.`,
          },
        ],
      },
    },
    {
      id: 'tsp4-text2',
      type: 'text' as const,
      content: `## Worked Example: Functions in a Four-Move Text

> (1) The violin maker Antonio Stradivari is often said to have used a secret varnish. (2) Chemists who have analyzed flakes of it have found mostly ordinary ingredients: oils, resins, and pigments that any workshop of his time could buy. (3) What sets his instruments apart, these chemists suggest, may lie beneath the varnish. (4) The wood itself appears to have been treated with minerals, possibly to protect it from worms, which would have changed how it vibrates.

Jobs: (1) popular belief; (2) evidence **against** it; (3) pivot to a new possibility; (4) evidence **for** that possibility.

**Which choice best describes the function of the second sentence in the text as a whole?**

| Choice | Verdict |
|---|---|
| It presents findings that cast doubt on a popular explanation. | **Correct.** It answers sentence 1 and sets up the pivot |
| It explains why Stradivari chose ordinary ingredients. | **Off the page.** No reason for his choice is given |
| It provides evidence that the varnish was secret. | **Reversed.** The findings point the other way |
| It introduces the wood treatment described later. | **Wrong target.** That is the job of sentences 3 and 4 |

### Which Sentence Is the Target?

The stem may number a sentence, quote it, or ask about "the last sentence" or "the last two sentences."

- **A first sentence** usually sets up: background, a common view, or the claim to be supported.
- **A last sentence** usually closes: an implication, a limit, or a verdict.
- **A very short sentence** ("That view is mistaken.") is usually a pivot or a verdict.
- **A concession** ("while deserved") grants a point; it does not give up the argument.`,
    },
    {
      id: 'tsp4-quiz2',
      type: 'multiple-choice' as const,
      content: `**Advanced Practice: Function in Context**`,
      exercise: {
        questions: [
          {
            question: `For two centuries, scholars treated the diaries of ship's surgeon Thomas Avery as a reliable record of life at sea. They are vivid, detailed, and full of dates. They are also, a new study argues, partly copied. Linguist Mira Okafor found that long passages match, nearly word for word, a popular travel book published a decade before Avery sailed.

Which choice best describes the function of the sentence "They are vivid, detailed, and full of dates" in the text as a whole?`,
            options: [
              `It suggests why the diaries were trusted, setting up the challenge that follows.`,
              `It provides the evidence that Okafor used to show that the diaries were copied.`,
              `It summarizes the main findings of the new study described later in the text.`,
              `It describes the travel book that Avery's diaries were found to closely match.`,
            ],
            correctAnswer: 0,
            explanation: `Coming right after "treated... as a reliable record," the sentence lists qualities that explain the trust, and the next sentence ("They are also... partly copied") challenges that trust. Okafor's evidence is the matching passages, not the diaries' vividness; the study's finding is the copying; and the sentence describes the diaries, not the travel book.`,
          },
          {
            question: `Ancient Roman concrete has survived two thousand years of seawater that would crumble most modern concrete within decades. Researchers studying samples from Roman harbor walls found that seawater seeping into the concrete reacted with volcanic ash in the mix, growing new mineral crystals that filled cracks as they formed. The material, in other words, grew stronger the longer it was exposed to the sea.

Which choice best describes the function of the last sentence in the text as a whole?`,
            options: [
              `It raises a doubt about the researchers' explanation of the concrete's durability.`,
              `It restates the significance of the finding described in the previous sentence.`,
              `It introduces a contrast between Roman concrete and modern concrete.`,
              `It provides new evidence that seawater weakens most modern concrete.`,
            ],
            correctAnswer: 1,
            explanation: `"In other words" signals a restatement: the crystal growth described in the second sentence means the concrete strengthened over time, which is the finding's significance. The sentence agrees with the researchers rather than doubting them, the contrast with modern concrete appears in the first sentence, and no new evidence about modern concrete is offered.`,
          },
        ],
      },
    },
    {
      id: 'tsp4-dropdown',
      type: 'dropdown-select' as const,
      content: `**Function Check** — Select the correct answer.`,
      exercise: {
        dropdowns: [
          `"Admittedly" or "To be sure" usually signals a [concession|conclusion|definition|new topic]`,
          `A sentence saying a finding holds "only" for some group [qualifies a claim|proves a claim|introduces a counterexample|summarizes the text]`,
          `To find a sentence's function, ask what the text would [lose if the sentence were deleted|gain from a longer sentence|look like with no title|say about the author]`,
          `A choice that restates what a sentence says rather than what it does is usually [a trap|correct|the best summary|partly right]`,
        ],
        correctAnswers: [
          `concession`,
          `qualifies a claim`,
          `lose if the sentence were deleted`,
          `a trap`,
        ],
        hint1: `Granting a point before turning = concession.`,
        hint2: `"Only" narrows a claim.`,
        hint3: `Function = the job the sentence does for the others.`,
        explanation: `"Admittedly" signals a concession, "only" qualifies, the deletion test reveals a sentence's job, and a choice that merely restates content misses the function.`,
      },
    },
    {
      id: 'tsp4-summary',
      type: 'text' as const,
      content: `## Part 4 Summary

| Concept | Rule |
|---|---|
| Deletion test | What would the text lose without it? |
| Receipt test | The next sentence shows what the target sentence was for |
| Position | First sentences set up; last sentences close; short sentences turn |`,
    },
  ],
}
