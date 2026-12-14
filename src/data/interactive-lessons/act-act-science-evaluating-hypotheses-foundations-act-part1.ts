export const lessonData = {
  topicSlug: 'act-science-evaluating-hypotheses-foundations-act',
  sections: [
    {
      id: 'sehf1-teach',
      type: 'text' as const,
      content: `# Evaluating Hypotheses & Conclusions: Foundations

**Part 1 of 2 — Does the Result Fit the Prediction?**

### Three words you need

- A **hypothesis** is a guess about how one thing affects another. Example: "Plants grow taller with more light."
- A **result** is what the experiment actually measured. It is usually in a table.
- A result **supports** a hypothesis when it matches what the hypothesis says should happen. It **weakens** the hypothesis when it shows the opposite.

### Step 1: turn the hypothesis into a prediction

Ask: if the hypothesis is true, what should the numbers do? "Plants grow taller with more light" predicts this: more hours of light, bigger heights.

Watch the measuring word. If the table shows a **time** (minutes to melt, days to sprout), then **faster means a smaller number**. If the hypothesis says "weaker", the measured value should go **down**.

### Worked example 1

A student predicted that bigger ice cubes take longer to melt.

| Cube mass (g) | Time to melt (min) |
|---|---|
| 10 | 12 |
| 20 | 21 |
| 30 | 33 |

Do the results support the prediction?

**Step 1.** Prediction: as the mass goes up, the time should go up.
**Step 2.** Read the times: 12, 21, 33. They go up.
**Step 3.** The data match the prediction, so the verdict is **Yes**.
**Step 4.** Pick the Yes choice whose reason is true: "Yes; the time to melt rose as the cube mass rose."

### Answer choices come in pairs

Two choices start with Yes and two start with No. Decide the verdict first and cross out two choices. Then pick the reason that matches the table.

### Worked example 2: which result supports it?

Hypothesis: "Hamsters run farther on their wheels at night than during the day." Which result supports it?

- Night: 4 km. Day: 1 km.
- Night: 1 km. Day: 4 km.
- Night: 2 km. Day: 2 km.
- Hamsters ate more food at night than during the day.

**Step 1.** Prediction: the night distance is bigger than the day distance.
**Step 2.** Only the first choice shows that, so it is the answer.
**Step 3.** The second choice is the opposite, so it weakens the hypothesis. The third shows no difference.
**Step 4.** The last choice is about **food**, not distance. A result about a different variable **neither** supports nor weakens.

### A new finding

Some questions say "Suppose that..." and add one more result. Ask the same thing: does it match the prediction? A cook thinks their soup is bland because it lacks salt, not pepper. They add only salt, and it tastes good. Salt alone fixed it, so the finding **supports** their idea.

### The beginner trap

Reading "faster" as "a bigger number". Faster melting means **fewer** minutes. Say what a big number means before you judge.`,
    },
    {
      id: 'sehf1-q1',
      type: 'quiz' as const,
      question: `A student predicted that ice melts faster when more salt is sprinkled on it. The student sprinkled salt on identical ice cubes and timed how long each cube took to melt.

| Salt (g) | Time to melt (min) |
|---|---|
| 0 | 30 |
| 5 | 24 |
| 10 | 17 |
| 15 | 11 |

Do the results support the prediction?`,
      options: [
        `Yes; the time to melt fell as more salt was added.`,
        `Yes; the time to melt rose as more salt was added.`,
        `No; the time to melt fell as more salt was added.`,
        `No; the time to melt rose as more salt was added.`,
      ],
      correctAnswer: 0,
      explanation: `Faster melting means fewer minutes, so the prediction expects the times to fall as salt is added. The times fell from 30 to 11 minutes, so the answer is Yes for that reason. The No choice with the same reason reads fewer minutes as slower melting, and the two choices that say the time rose misread the table.`,
    },
    {
      id: 'sehf1-q2',
      type: 'quiz' as const,
      question: `A student hypothesizes that goldfish swim more in warm water than in cool water. Which of the following results would support this hypothesis?`,
      options: [
        `Fish at 24°C swam 25 laps per hour; fish at 16°C swam 40 laps.`,
        `Fish at 24°C swam 32 laps per hour; fish at 16°C swam 32 laps.`,
        `Fish at 24°C swam 40 laps per hour; fish at 16°C swam 25 laps.`,
        `Fish at 24°C ate more food each day than the fish at 16°C did.`,
      ],
      correctAnswer: 2,
      explanation: `The hypothesis predicts more swimming in the warmer water, and 40 laps at 24°C against 25 laps at 16°C is that pattern. The reversed numbers show the opposite, so they weaken the hypothesis, and equal laps show no difference at all. Food eaten is a different variable from swimming, so it neither supports nor weakens the hypothesis.`,
    },
    {
      id: 'sehf1-q3',
      type: 'quiz' as const,
      question: `A student hypothesizes, "Sunflowers given more hours of light each day grow taller." Which finding would neither support nor weaken this hypothesis?`,
      options: [
        `Sunflowers given 14 hours of light grew taller than those given 8 hours.`,
        `Sunflowers given 14 hours of light grew shorter than those given 8 hours.`,
        `The sunflowers given the most light grew the tallest of all the plants.`,
        `Sunflowers watered daily made larger seeds than those watered weekly.`,
      ],
      correctAnswer: 3,
      explanation: `The hypothesis links hours of light to height, so a finding about watering and seed size does not test it either way. Taller plants with more light, including the tallest plants getting the most light, is the predicted pattern and supports the hypothesis. Shorter plants with more light is the opposite pattern and weakens it.`,
    },
    {
      id: 'sehf1-q4',
      type: 'quiz' as const,
      question: `A student hypothesizes that their bread dough did not rise because the yeast was too old, not because their kitchen was too cool. Suppose that they make the same dough with fresh yeast in the same kitchen, still at 18°C, and it rises well within an hour. This finding:`,
      options: [
        `weakens the hypothesis, because the kitchen was still at 18°C.`,
        `supports the hypothesis, because fresh yeast alone fixed it.`,
        `supports the hypothesis, because the first dough did not rise.`,
        `weakens the hypothesis, because the new dough rose so quickly.`,
      ],
      correctAnswer: 1,
      explanation: `If old yeast was the cause, fresh yeast should make the dough rise even in the same cool kitchen, and it did, so the finding supports the hypothesis. The unchanged 18°C is what rules out the cool kitchen, so it does not weaken the idea, and a quick rise is what the hypothesis expects. The first dough failing is the original problem, which fits either cause.`,
    },
  ],
}
