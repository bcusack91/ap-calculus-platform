export const actReadPacingPart2Data = {
  topicSlug: 'act-reading-pacing-strategy-act',
  sections: [
    {
      id: 'rps2-back',
      type: 'text' as const,
      content: `# Reading Strategy & Pacing

**Part 2 of 3 — Go Back to the Text**

Most wrong answers are picked from memory. The fix costs about 15 seconds a question.

### The three-step return

1. **Find the keyword.** Take a word from the stem that is easy to spot (a name, a year, an unusual noun) and find it in the passage.
2. **Read the whole sentence**, and the next one if the idea continues.
3. **Answer in your own words before you read the choices.** Then pick the choice that matches.

### Worked example

> The ferry to Calder Island first ran in 1948, six years after the bridge plan was dropped. It carried only foot passengers until a car deck was added in 1960. Because fares stayed low, islanders began taking jobs on the mainland, and the island's two fish plants soon struggled to find workers.

According to the passage, the fish plants had trouble finding workers because:

- the ferry carried only foot passengers.
- the bridge plan had been dropped.
- islanders took jobs on the mainland.
- ferry fares rose after 1960.

### Working it

**Keyword:** "fish plants", last sentence. **Own words:** cheap ferry, so people worked on the mainland. That matches the third choice.

The first two choices are **true but not asked**: neither is the cause. The last is **contradicted**: fares stayed low.

A second question, "In what year was the bridge plan dropped?", needs the arithmetic the sentence sets up. Six years before 1948 is **1942**. The traps are 1948 (the year printed) and 1954 (adding).

### The trap

Choosing a choice because its words appear in the passage. Wrong choices are built from those words. Match the **idea**, not the vocabulary.`
    },
    {
      id: 'rps2-q1',
      type: 'quiz' as const,
      question: `When the Lindqvist bakery opened in 1911, it sold only rye bread. Sales were steady but small. In 1919 a flour shortage forced the family to stretch each batch with boiled potato, and customers found that they liked the softer loaf. The potato bread soon outsold the rye, and by 1925 the bakery had opened a second shop to keep up with demand.

According to the passage, the family first added potato to the bread because:`,
      options: [
        `customers had asked for a softer loaf.`,
        `sales of rye bread were too small.`,
        `a second shop had raised demand.`,
        `flour had become hard to get.`
      ],
      correctAnswer: 3,
      explanation: `Find "potato" and read the whole sentence: "a flour shortage forced the family to stretch each batch." In your own words, they ran short of flour. Customers liking the softer loaf and the second shop both came afterward, so those choices turn results into causes. Small rye sales are true but not asked: the passage never links them to the potato.`
    },
    {
      id: 'rps2-q2',
      type: 'quiz' as const,
      question: `The island of Sorrel has made glass since the 1200s. City leaders ordered every furnace moved there after a string of fires on the mainland, where most houses were built of wood. The move had a second effect that the leaders came to value. Glassmakers living together on one small island were easy to watch, and the secret of their clear glass stayed on Sorrel for three hundred years.

According to the passage, the furnaces were first moved to the island in order to:`,
      options: [
        `keep the method for clear glass a secret.`,
        `protect the wooden city from fire.`,
        `let the leaders watch the glassmakers.`,
        `give glassmakers room for larger furnaces.`
      ],
      correctAnswer: 1,
      explanation: `The keyword "furnace" leads to the second sentence: the move came "after a string of fires" in a city of wooden houses. Own words: to stop fires. The secret and the watching are true but not asked; the passage calls them "a second effect" that came later. Larger furnaces are never mentioned (unsupported).`
    },
    {
      id: 'rps2-except',
      type: 'text' as const,
      content: `### Only the passage counts

Every answer is on the page. What you know from school or from life does not count, even when it is true. If you cannot point to words that support a choice, do not pick it.

### EXCEPT and NOT questions

"The passage states all of the following EXCEPT" flips the task: three choices are in the passage and one is not.

1. Mark the word EXCEPT or NOT so that you do not forget it.
2. Check each choice against the passage. Label it **yes** (stated) or **no**.
3. The answer is the one **no**.

These take four trips back, so do them after the quicker questions.

### Worked example

> Honeybees tell their hive-mates where food is by dancing. A bee back from a rich patch of flowers runs in a figure eight, waggling her body on the middle stretch. The angle of that stretch shows the direction of the food compared with the sun. The longer she waggles, the farther the food. Other bees crowd close and follow her steps in the dark hive.

The passage states all of the following about the honeybee dance EXCEPT that it:

- shows the direction of the food.
- is done in the shape of a figure eight.
- shows how far away the food is.
- is done only by the oldest bees.

### Checking each choice

| Choice | In the passage? |
|------|------|
| Direction | **Yes.** "The angle ... shows the direction." |
| Figure eight | **Yes.** |
| Distance | **Yes.** "The longer she waggles, the farther the food." |
| Oldest bees | **No.** The dancer's age is never given. |

The answer is the last choice. Whether it is true of real bees does not matter.

### The trap

Forgetting the EXCEPT halfway through and picking the first choice you find in the passage.`
    },
    {
      id: 'rps2-q3',
      type: 'quiz' as const,
      question: `The night market on Pell Street began in 1988, when six farmers who could not afford stalls in the covered hall set up tables under the railway arches. It now runs every Friday from dusk until midnight. Stallholders pay no rent; instead, each gives two hours a month to cleaning the street. The market has never advertised, yet on a warm evening it draws several thousand visitors.

The passage states all of the following about the night market EXCEPT that it:`,
      options: [
        `was started by a group of farmers.`,
        `charges its stallholders no rent.`,
        `sells mostly local produce.`,
        `is held one evening a week.`
      ],
      correctAnswer: 2,
      explanation: `Check each choice. Farmers: yes, "six farmers" began it. No rent: yes, "Stallholders pay no rent." One evening a week: yes, "every Friday." What the stalls sell today is never stated. Farmers founding the market makes local produce an easy guess, but a guess is not the passage, so that is the exception.`
    },
    {
      id: 'rps2-q4',
      type: 'quiz' as const,
      question: `In the 1600s, the physician Jan Verheul argued that fevers were caused by bad air rising from swamps. He noticed that people who lived near marshes fell ill more often in late summer, and he urged towns to drain standing water. Where his advice was followed, fevers did become less common, and Verheul took this as proof that he had been right about the air.

According to the passage, Verheul believed that draining marshes reduced fevers because it:`,
      options: [
        `removed the source of the bad air.`,
        `killed the insects that carry disease.`,
        `gave towns cleaner water to drink.`,
        `moved people away from the swamps.`
      ],
      correctAnswer: 0,
      explanation: `The question asks what Verheul believed, and the passage says he blamed "bad air rising from swamps" and saw the results as proof "about the air." Insects that carry disease come from outside knowledge; the passage never mentions them, and Verheul did not know of them. Drinking water and moving people are also unsupported by anything on the page.`
    }
  ]
}
