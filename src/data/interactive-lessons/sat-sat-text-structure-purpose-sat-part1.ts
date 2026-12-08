export const satTextStructurePurposePart1Data = {
  topicSlug: 'sat-text-structure-purpose',
  sections: [
    {
      id: 'tsp1-intro',
      type: 'text' as const,
      content: `# Text Structure and Purpose

**Part 1 of 7 — Reading for What a Text Does**

A main purpose question gives you one short text (25 to 150 words) and asks: *"Which choice best states the main purpose of the text?"* It asks **why the author wrote the text**, not what the text says.

### Says vs. Does

Every sentence **says** something (its facts) and **does** something (its job).

> "In 1990, only 12 percent of the town's homes had solar panels."

- **Says:** a fact about solar panels.
- **Does:** that depends on its neighbors. If the next sentence reports 70 percent today, this one **sets a baseline** for a change.

Answer choices are written in the language of *doing*, so learn the verbs.

| Verb | The author is... |
|---|---|
| describe / present | reporting something without judging it |
| explain | showing how or why something happens |
| argue / advocate | taking a side and pushing for it |
| challenge / question | casting doubt on a view |
| propose / suggest | offering a possible answer |

### Worked Example

> Sourdough bread rises without packaged yeast. Bakers instead keep a "starter," a paste of flour and water in which wild yeast and bacteria live. The yeast gives off the gas that lifts the dough, and the bacteria make the acids that give the bread its sour taste.

**Which choice best states the main purpose of the text?**

| Choice | Verdict |
|---|---|
| To explain how sourdough rises and gets its flavor without packaged yeast | **Correct.** Sentences 2 and 3 give the how |
| To argue that sourdough is healthier than bread made with packaged yeast | **Too strong.** The author takes no side |
| To describe the acids that bacteria produce in a paste of flour and water | **Too narrow.** The acids are one detail |
| To compare the methods of home bakers with those of large bakeries | **Off the page.** No bakers are compared |`,
    },
    {
      id: 'tsp1-quiz',
      type: 'multiple-choice' as const,
      content: `**Practice: What Is the Text Doing?**`,
      exercise: {
        questions: [
          {
            question: `Many people assume that a glacier moves too slowly to notice. Yet a glacier on the coast of Greenland has been measured advancing more than forty meters in a single summer day. Researchers attribute such bursts of speed to warming ocean water, which thins the floating ice at the glacier's front that had been holding back the ice behind it.

Which choice best states the main purpose of the text?`,
            options: [
              `To explain what allows a glacier to move much faster than people usually expect`,
              `To argue that warming ocean water will soon melt every glacier on Greenland's coast`,
              `To compare the speeds of glaciers in Greenland with the speeds of glaciers elsewhere`,
              `To describe how researchers developed new tools for measuring a glacier's speed`,
            ],
            correctAnswer: 0,
            explanation: `The text opens with a common assumption (glaciers are slow), gives a striking counterexample, and then explains the cause (warm water thinning the ice that held the glacier back), so its purpose is to explain the surprising speed. The "every glacier" choice is far stronger than anything the text claims. No other glaciers are compared, and the text never discusses measuring tools.`,
          },
          {
            question: `Grocery stores in Fairview once threw away about two tons of edible food each week. Last year the city council passed an ordinance requiring large stores to donate unsold food that is still safe to eat. Food banks now receive most of that surplus, and the amount of food the stores send to landfills has fallen by nearly 80 percent.

Which choice best states the main purpose of the text?`,
            options: [
              `To urge other cities to pass laws that require grocery stores to donate food`,
              `To explain how food banks decide which donated foods are still safe to eat`,
              `To describe a local law and the effect it has had on food waste`,
              `To criticize grocery stores for throwing away large amounts of edible food`,
            ],
            correctAnswer: 2,
            explanation: `The text reports a problem, the ordinance that addressed it, and the measured result, without urging or criticizing anyone, so its purpose is to describe the law and its effect. Urging other cities is too strong for a text that only reports. Food banks' safety checks are never discussed, and the stores' past waste is reported as background, not criticized.`,
          },
        ],
      },
    },
    {
      id: 'tsp1-text2',
      type: 'text' as const,
      content: `## Worked Example: Label the Moves

Give each sentence a one- to three-word label for its **job**.

> (1) Archaeologists have long dated the harbor at Kalos to the fifth century BCE, the date carved on its oldest pier. (2) But the carving may tell us when the pier was dedicated, not when it was built. (3) Shells trapped in the pier's mortar, dated by radiocarbon, suggest that construction began nearly a century earlier. (4) If so, the harbor was already busy when the city's earliest surviving records were written.

| Sentence | Does (label) |
|---|---|
| 1 | **Accepted view** |
| 2 | **Raises a doubt** (the pivot: "But") |
| 3 | **Evidence** for the doubt |
| 4 | **Implication** of the new date |

### The Three-Step Habit

1. **Label** each sentence's job.
2. **Find the pivot** ("but," "yet," "however," "in fact"). The author's real point usually comes after it.
3. **Predict** the purpose in your own words before reading the choices. Here: *to show that the harbor may be older than people thought.*

**Which choice best states the main purpose of the text?**

| Choice | Verdict |
|---|---|
| To present evidence that a harbor may be older than its accepted date | **Correct.** It matches the prediction and the author's careful wording |
| To prove that the oldest pier at Kalos was built in the sixth century BCE | **Too strong.** The author writes "may," "suggest," and "If so" |
| To describe how radiocarbon dating measures the age of shells | **Wrong object.** Radiocarbon is named in passing; the method is never described |
| To explain why the city's earliest records mention a busy harbor | **Off the page.** The text never says what the records mention |

**Match the author's caution.** A text that says "suggest" does not "prove."`,
    },
    {
      id: 'tsp1-quiz2',
      type: 'multiple-choice' as const,
      content: `**Practice: Label, Pivot, Predict**`,
      exercise: {
        questions: [
          {
            question: `Most bridges are designed to stay as rigid as possible. Engineer Rosa Delgado's footbridge over the Arno Canal does the opposite: its deck hangs from cables that let it sway slightly as people cross. Delgado argues that a small, controlled sway spreads the force of footsteps across the whole structure, so the bridge can be built with far less steel than a rigid design would require.

Which choice best states the main purpose of the text?`,
            options: [
              `To describe a bridge design that departs from common practice and the reasoning behind it`,
              `To argue that every new footbridge should be built so that it sways as people cross it`,
              `To explain why most engineers have long preferred to build rigid bridges rather than flexible ones`,
              `To compare the cost of steel with the cost of the cables used to build footbridges`,
            ],
            correctAnswer: 0,
            explanation: `The text sets up the usual practice (rigid bridges), describes Delgado's swaying design, and gives her reasoning for it, so its purpose is to describe an unusual design and why it works. Delgado argues for her own bridge's design, not that every footbridge should sway. The text never explains engineers' preference for rigidity or compares the prices of materials.`,
          },
          {
            question: `When the Linwood Library added a "library of things" in 2021, lending out sewing machines, telescopes, and power drills alongside books, some board members worried that the items would be broken or never returned. Three years of records show that fewer than two percent of the items have been lost or damaged, a rate similar to that of the library's books.

Which choice best states the main purpose of the text?`,
            options: [
              `To list objects, such as telescopes and drills, that a library now lends`,
              `To report evidence that eased a concern some had about a library's new lending program`,
              `To argue that libraries should stop lending books and lend only tools instead`,
              `To explain why some members of a library board opposed lending power drills`,
            ],
            correctAnswer: 1,
            explanation: `The text raises a worry (items would be broken or lost) and then reports records showing the worry was unfounded, so its purpose is to report evidence that eased the concern. The list of objects is a detail, so that choice is too narrow. Nothing suggests ending book lending, and the board's worry applied to all items, not to drills in particular.`,
          },
        ],
      },
    },
    {
      id: 'tsp1-dropdown',
      type: 'dropdown-select' as const,
      content: `**Concept Check** — Select the correct answer.`,
      exercise: {
        dropdowns: [
          `A "main purpose" question asks about [the whole text|the first sentence|the most surprising detail|the author's background]`,
          `A text that gives the how or why of something is written to [explain|argue|compare|criticize]`,
          `A sentence that begins with "But" or "Yet" usually [marks a pivot|restates the previous point|gives an example|summarizes the text]`,
          `Before reading the answer choices, [label each sentence's job|reread the question three times|choose the longest choice|count the sentences]`,
        ],
        correctAnswers: [
          `the whole text`,
          `explain`,
          `marks a pivot`,
          `label each sentence's job`,
        ],
        hint1: `Purpose covers everything the author wrote, not one sentence.`,
        hint2: `Reasons and mechanisms = explain.`,
        hint3: `Contrast words turn a text toward the author's real point.`,
        explanation: `Main purpose covers the whole text. A text that gives the how or why explains. "But" and "Yet" usually mark the pivot. Labeling each sentence's job before reading the choices gives you a prediction to test the choices against.`,
      },
    },
    {
      id: 'tsp1-summary',
      type: 'text' as const,
      content: `## Part 1 Summary

| Idea | Key Rule |
|---|---|
| Main purpose | Why the author wrote the whole text, not what it says |
| Says vs. does | Answer choices name a **job**, not a fact |
| Purpose verbs | describe, explain, argue, challenge, propose |
| Habit | Label each sentence → find the pivot → predict before reading choices |
| Verb strength | Match the author's caution: "suggests" is not "proves" |`,
    },
  ],
}
