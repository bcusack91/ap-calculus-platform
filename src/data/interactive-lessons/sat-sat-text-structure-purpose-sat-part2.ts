export const satTextStructurePurposePart2Data = {
  topicSlug: 'sat-text-structure-purpose',
  sections: [
    {
      id: 'tsp2-intro',
      type: 'text' as const,
      content: `# Main Purpose Questions

**Part 2 of 7 — Why Did the Author Write This?**

Every correct main purpose answer has two parts, and both have to fit:

> **To [verb] + [object]**
> *To explain + why honey resists spoiling*

### Step 1: Find the Center

The center of a short text is usually **after the pivot** ("But," "Yet," "In fact") or in **the last sentence**.

### Step 2: Choose the Verb

| Weaker ← | | | → Stronger |
|---|---|---|---|
| describe / present | explain | suggest / propose | argue / refute |

A text that reports facts or a study is *describing* or *presenting*. It is *arguing* only if the author takes a side ("should," "must").

### Step 3: Check the Object's Size

The object must cover every sentence: not one detail (**too narrow**), not a bigger subject than the text covers (**too broad**).

### Worked Example

> The Inca Empire kept detailed records without a writing system. Officials used khipus, bundles of knotted cords in which the type of knot and its position on the cord stood for numbers. Census counts and tax payments from across the empire were stored this way and carried between cities by runners.

**Which choice best states the main purpose of the text?**

| Choice | Verdict |
|---|---|
| To describe how a society recorded information without using writing | **Correct.** No side is taken, so "describe" fits; the object covers all three sentences |
| To argue that knotted cords were more accurate than written records | **Too strong.** The text compares nothing and argues for nothing |
| To explain how runners carried messages between Inca cities | **Too narrow.** Runners are one detail in the last sentence |
| To trace the history of record keeping across ancient empires | **Too broad.** The text covers one empire and one tool |`,
    },
    {
      id: 'tsp2-quiz',
      type: 'multiple-choice' as const,
      content: `**Practice: Main Purpose**`,
      exercise: {
        questions: [
          {
            question: `Octopuses can change the color of their skin in a fraction of a second, yet their eyes appear to contain only one kind of light-detecting cell, which in most animals would mean they cannot tell colors apart. Biologists Alana Kim and Robert Fisch have proposed a solution to this puzzle: the octopus's unusual U-shaped pupil may split incoming light into its colors, letting the animal judge color by how sharply an object comes into focus.

Which choice best states the main purpose of the text?`,
            options: [
              `To argue that octopuses see colors more sharply than humans do`,
              `To present a proposed explanation for how octopuses might perceive color`,
              `To describe the speed at which octopuses are able to change their skin color`,
              `To explain why most animals need several kinds of light-detecting cells to see well`,
            ],
            correctAnswer: 1,
            explanation: `The text sets up a puzzle (color-changing animals with apparently color-blind eyes) and then presents Kim and Fisch's proposed solution, so its purpose is to present that explanation. Humans are never compared with octopuses. The speed of color change and the general rule about light-detecting cells are background details that set up the puzzle, so those choices are too narrow.`,
          },
          {
            question: `Many readers know Ada Okonjo only as the author of Harvest Songs, the 1958 novel that made her famous. Few know that she spent the decade before it writing radio plays, more than forty of them, for a station in Lagos. Those plays, recently rediscovered in a station archive, show Okonjo experimenting with the shifting narrators and overlapping dialogue that critics would later praise in her novel.

Which choice best states the main purpose of the text?`,
            options: [
              `To argue that Okonjo's radio plays are better written than her famous novel`,
              `To summarize the plot of the novel that made Okonjo famous in 1958`,
              `To explain how a radio station in Lagos came to preserve its archive`,
              `To call attention to lesser-known work that shaped an author's later writing`,
            ],
            correctAnswer: 3,
            explanation: `The text moves from what readers know (the novel) to what they don't (the radio plays) and ends by linking the plays' techniques to the novel, so it calls attention to overlooked work that shaped her later writing. It never ranks the plays above the novel, never summarizes the novel's plot, and mentions the archive only as the place where the plays were found.`,
          },
        ],
      },
    },
    {
      id: 'tsp2-text2',
      type: 'text' as const,
      content: `## Worked Example: Taking Apart Four Choices

> Honey found in ancient Egyptian tombs is sometimes described as still edible after three thousand years. The claim is roughly true, and the reason is chemistry, not magic. Honey contains so little water and so much sugar that microbes landing in it lose water to the honey and die, and its natural acidity discourages them further.

**Which choice best states the main purpose of the text?**

**Predict first:** *to explain why honey lasts so long.*

| Choice | Verdict |
|---|---|
| To explain why honey can resist spoiling for a very long time | **Correct.** The text gives reasons, and all of it is about honey lasting |
| To argue that honey from tombs is safe and healthy for people to eat today | **Too strong.** The text argues for nothing and never mentions health |
| To describe the burial customs that led Egyptians to place honey in tombs | **Wrong object.** Tombs appear only as the setting for the opening claim |
| To point out that honey contains a great deal of sugar | **Too narrow.** Sugar is one part of the explanation |

### Choosing the Verb: Quick Tests

| If the author... | The verb is probably... |
|---|---|
| reports what someone found or did, without judging | describe, present, report |
| gives causes or a mechanism ("because," "the reason is") | explain |
| offers a possible answer with hedges ("may," "might," "could") | propose, suggest |
| corrects a common belief ("Many assume... but") | challenge, correct, complicate |

**Research texts.** When a text reports someone else's study or argument, the purpose is usually "to present" that research or view. The author is not the one arguing.`,
    },
    {
      id: 'tsp2-quiz2',
      type: 'multiple-choice' as const,
      content: `**Advanced Practice: Verb and Scope**`,
      exercise: {
        questions: [
          {
            question: `Economists have long held that people save too little for retirement because they are impatient. But a study by Teresa Quan found that when workers were automatically enrolled in a savings plan, with the option to leave it, almost none left, even workers who described themselves as impatient. Quan suggests that many people fail to save not because they prefer spending now but because signing up requires a decision they keep postponing.

Which choice best states the main purpose of the text?`,
            options: [
              `To present research suggesting that a common explanation for low saving is incomplete`,
              `To argue that employers should be required by law to enroll every worker in a savings plan`,
              `To describe how retirement savings plans have changed over the past several decades`,
              `To show that workers who call themselves impatient save less than other workers do`,
            ],
            correctAnswer: 0,
            explanation: `The text states a long-held explanation (impatience), then presents Quan's study, introduced with "But," and her suggestion that procrastination plays a role, so it presents research that complicates the common explanation. Quan "suggests"; no one argues for a legal requirement. The text describes one study, not the history of savings plans, and it says that even impatient workers stayed enrolled, which undercuts the choice about impatient workers saving less.`,
          },
          {
            question: `Painted on a cave wall on the Indonesian island of Sulawesi, an image of a wild pig has been dated to at least 45,000 years ago, making it one of the oldest known figurative paintings. The date matters beyond the record books. For decades, many scholars assumed that representational art first flourished in Europe; a painting this old, this far from Europe, makes that assumption much harder to defend.

Which choice best states the main purpose of the text?`,
            options: [
              `To describe the methods researchers used to date a painting found in Indonesia`,
              `To argue that representational art was invented in Sulawesi and spread to Europe`,
              `To compare the cave paintings of Sulawesi with the cave paintings found in Europe`,
              `To explain why an old cave painting matters for a debate about art's origins`,
            ],
            correctAnswer: 3,
            explanation: `"The date matters beyond the record books" signals the point: the painting's age weakens the assumption that representational art began in Europe, so the text explains the painting's significance for that debate. The text says the assumption is "harder to defend," not that art began in Sulawesi, so the "invented in Sulawesi" choice is too strong. No dating methods are described and no European paintings are compared.`,
          },
        ],
      },
    },
    {
      id: 'tsp2-dropdown',
      type: 'dropdown-select' as const,
      content: `**Main Purpose Check** — Select the correct answer.`,
      exercise: {
        dropdowns: [
          `A main purpose answer must cover [the whole text|only the first sentence|only the last sentence|the most surprising fact]`,
          `If the author only reports research without taking a side, the verb should be closer to [describe|argue|criticize|refute]`,
          `A choice that names one supporting detail as the purpose is [too narrow|too strong|correct|too broad]`,
          `"To argue that every city should..." for a text that describes one city's program is [too strong|too narrow|correct|a summary]`,
        ],
        correctAnswers: [
          `the whole text`,
          `describe`,
          `too narrow`,
          `too strong`,
        ],
        hint1: `Purpose = verb + object, and the object must cover everything.`,
        hint2: `Match the author's level of commitment.`,
        hint3: `One detail is never the purpose of the whole text.`,
        explanation: `A purpose covers the whole text. Reporting without judging calls for "describe" or "present." A single detail is too narrow. Turning one city's results into a demand for every city is too strong.`,
      },
    },
    {
      id: 'tsp2-summary',
      type: 'text' as const,
      content: `## Part 2 Summary

| Step | Rule |
|---|---|
| Find the center | After the pivot, or the last sentence |
| Choose the verb | describe < explain < propose < argue; match the author's commitment |
| Check the object | Must cover the whole text: not one detail, not a bigger subject |
| Hedges | "suggests," "may" → the answer cannot say "proves" |
| Traps | Too strong, too narrow, too broad, wrong object, off the page |`,
    },
  ],
}
