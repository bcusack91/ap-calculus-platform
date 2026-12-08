export const satExpressionPart6Data = {
  topicSlug: 'sat-expression-ideas-sat',
  sections: [
    {
      id: 'ei6-intro',
      type: 'text' as const,
      content: `# Rhetorical Synthesis

**Part 3 of 3 — Comparisons**

Comparison goals are the most common synthesis goals, and their requirements are exact.

### What a Comparison Sentence Must Contain

| Goal | Required |
|---|---|
| **Emphasize a similarity** between X and Y | Both X and Y + a feature they share |
| **Emphasize a difference** between X and Y | Both X and Y + a feature on which they differ |

If the goal names the feature ("a difference in *height*"), the sentence must use that feature.

### Three Ways a Comparison Choice Fails

1. **One-sided:** only X or only Y.
2. **Wrong feature:** X and Y compared on a feature the goal did not name.
3. **Wrong direction:** a similarity when the goal asked for a difference, or the reverse.

### Worked Example

> While researching a topic, a student has taken the following notes:
> - Arctic terns migrate about 70,000 kilometers round trip each year.
> - They stop to feed along the way.
> - Bar-tailed godwits fly about 12,000 kilometers from Alaska to New Zealand.
> - They make the whole flight without stopping to eat or rest.
>
> The student wants to emphasize a difference in how the two birds make their journeys. Which choice most effectively uses relevant information from the notes to accomplish this goal?

**Checklist:** both birds + how they travel + a difference.

| Choice | Verdict |
|---|---|
| "Arctic terns stop to feed along their route, but godwits fly the whole way without stopping." | **Correct.** Both birds, one feature (stopping), a difference. |
| "Arctic terns fly about 70,000 kilometers a year, while godwits fly about 12,000 on their route." | Wrong feature: a difference, but in how *far*, not how. The hardest to reject. |
| "Godwits fly about 12,000 kilometers from Alaska to New Zealand without stopping to eat." | One-sided. No terns. |
| "Both Arctic terns and godwits migrate many thousands of kilometers." | Wrong direction. A similarity. |`
    },
    {
      id: 'ei6-quiz',
      type: 'multiple-choice' as const,
      content: '**Comparison Practice**',
      exercise: {
        questions: [
          {
            question: `While researching a topic, a student has taken the following notes:
- The Nile River flows north through northeastern Africa into the Mediterranean Sea.
- It is about 6,650 kilometers long.
- The Amazon River flows east through South America into the Atlantic Ocean.
- It carries more water than any other river on Earth.

The student wants to emphasize a difference in the direction the two rivers flow. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
            options: ['The Nile is about 6,650 kilometers long, while the Amazon carries the most water of any river.', 'The Nile flows north through northeastern Africa and empties into the Mediterranean Sea.', 'Both the Nile and the Amazon flow across a continent and empty into a sea or an ocean.', 'The Nile flows north to the Mediterranean, whereas the Amazon flows east to the Atlantic.'],
            correctAnswer: 3,
            explanation: `The goal names the feature, direction of flow, and needs both rivers. Only the north-versus-east sentence does both. The length-and-volume sentence is a difference on the wrong features, the Nile sentence is one-sided, and the both-rivers sentence states a similarity.`
          },
          {
            question: `While researching a topic, a student has taken the following notes:
- Venus has a thick atmosphere made mostly of carbon dioxide.
- Its surface temperature is about 465°C.
- Mars has a thin atmosphere that is also made mostly of carbon dioxide.
- Its average surface temperature is about −60°C.

The student wants to emphasize a similarity between Venus and Mars. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
            options: ['Venus has a thick atmosphere, while the atmosphere of Mars is quite thin.', 'Venus and Mars each have an atmosphere made mostly of carbon dioxide.', 'The surface of Venus is about 465°C, but Mars averages about −60°C.', 'Mars has a thin atmosphere that is made mostly of carbon dioxide.'],
            correctAnswer: 1,
            explanation: `A similarity needs both planets and a shared feature: both atmospheres are mostly carbon dioxide. The thick-versus-thin and hot-versus-cold sentences are differences, and the Mars sentence describes only one planet.`
          }
        ]
      }
    },
    {
      id: 'ei6-text2',
      type: 'text' as const,
      content: `## Comparisons in Disguise

Some goals compare without saying "difference." Ask: **which two things are set side by side?**

| Goal wording | The two things | Needs |
|---|---|---|
| emphasize a **change** over time | one thing at two dates | before **and** after |
| emphasize that X **exceeded** (or fell short of) a plan | the plan and the outcome | both numbers |
| emphasize an **advantage** of X over Y | X and Y | both, on a feature where X, not Y, wins |
| emphasize how small X is **for** its effect | two measures of X | both measures |

### Worked Example

> While researching a topic, a student has taken the following notes:
> - The California condor is the largest land bird in North America.
> - In 1982, only 22 condors were alive.
> - A captive-breeding program for the species began in the 1980s.
> - By 2022, the population had grown to more than 500.
> - Lead poisoning remains a threat to wild condors.
>
> The student wants to emphasize the change in the condor population over time. Which choice most effectively uses relevant information from the notes to accomplish this goal?

**Checklist:** the number before + the number after.

| Choice | Verdict |
|---|---|
| "Only 22 California condors were alive in 1982, but by 2022 the population had grown to more than 500." | **Correct.** Two dates, two numbers. |
| "By 2022, the population of the California condor had grown to more than 500 birds in all." | One-sided. One number shows no change. |
| "A captive-breeding program for the California condor began in the 1980s, when only 22 birds were alive." | Wrong. No "after." |
| "The California condor, North America's largest land bird, still faces lead poisoning." | Wrong. Off-goal. |`
    },
    {
      id: 'ei6-quiz2',
      type: 'multiple-choice' as const,
      content: '**Comparisons Challenge**',
      exercise: {
        questions: [
          {
            question: `While researching a topic, a student has taken the following notes:
- Blue whales are the largest animals known to have lived.
- An adult can be about 30 meters long.
- Blue whales feed almost entirely on krill, tiny shrimplike animals.
- An adult can eat several tons of krill a day during feeding season.

The student wants to emphasize the contrast between the size of blue whales and the size of the animals they eat. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
            options: ['Blue whales, the largest animals known, can be about 30 meters long as adults.', 'Blue whales, up to 30 meters long, eat several tons of food a day in feeding season.', 'At up to about 30 meters long, blue whales feed almost entirely on tiny krill.', 'Blue whales feed almost entirely on krill, which are small, shrimplike animals.'],
            correctAnswer: 2,
            explanation: `A contrast in size needs both sizes: the whale's enormous length and its food's tiny size. Only the 30-meters-and-tiny-krill sentence has both. The largest-animals sentence gives the whale's size alone, the several-tons sentence never says the food is small, and the shrimplike-animals sentence never says the whale is large.`
          },
          {
            question: `While researching a topic, a student has taken the following notes:
- A dugout canoe is carved from a single log.
- A birchbark canoe is made by stretching sheets of bark over a light wooden frame.
- A dugout can last for decades, while birchbark tears easily on rocks and must be patched often.
- A birchbark canoe is light enough for one person to carry overland between lakes.
- A dugout of the same length can weigh several times as much.

The student wants to emphasize an advantage of the birchbark canoe over the dugout canoe. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
            options: ['A dugout canoe can last for decades, while a birchbark canoe tears easily on rocks and must often be patched up.', 'A birchbark canoe can be carried overland by one person, while a dugout of the same length is several times heavier.', 'A dugout canoe is carved from a single log, while a birchbark canoe is made of bark stretched over a light wooden frame.', 'Both the dugout canoe and the birchbark canoe were built from trees, one from a single log and one from sheets of bark.'],
            correctAnswer: 1,
            explanation: `The sentence must compare the two canoes on a feature where birchbark comes out ahead, and weight is the only one: one person can carry it. The lasts-for-decades sentence compares the canoes but shows an advantage of the dugout. The single-log sentence is a difference in construction with no advantage either way, and the built-from-trees sentence is a similarity.`
          }
        ]
      }
    }
  ]
};
