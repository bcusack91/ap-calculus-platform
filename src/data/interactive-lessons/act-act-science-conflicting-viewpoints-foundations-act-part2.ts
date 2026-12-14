export const lessonData = {
  topicSlug: 'act-science-conflicting-viewpoints-foundations-act',
  sections: [
    {
      id: 'scvf2-teach',
      type: 'text' as const,
      content: `# Conflicting Viewpoints: Foundations

**Part 2 of 2 — New Findings and Predictions**

Many questions add a new fact, called a **finding**, and ask how it fits the views. Others ask what one view would expect.

### Support and weaken

- A finding **supports** a view if it matches what that view says or expects.
- A finding **weakens** a view if it goes against what that view says or expects.
- A finding that a view never talks about does neither.

### Worked example 1

> A bike tire is pumped up on a warm afternoon. By the next cold morning it feels soft.
>
> **Student 1:** The cold air inside the tire presses outward less, so the tire softens. No air has escaped.
>
> **Student 2:** Air leaked out through a tiny hole overnight.

Later, the tire warms in the sun and feels firm again, with no air added. This finding:

- supports Student 1 and weakens Student 2.
- supports Student 2 and weakens Student 1.
- supports both students.
- has nothing to do with either student.

**Step 1.** Student 1 says cold caused the softness and no air escaped. Warming should make it firm again. It did, so it **supports** Student 1.
**Step 2.** Student 2 says air leaked out. Warming cannot bring lost air back, so the tire should stay soft. It did not, so it **weakens** Student 2.
**Step 3.** The answer is the first choice.

### Three views

With three views, test each one in turn and write yes or no beside it. Then pick the choice that lists exactly your yes views. "Hypothesis 1 only" means 1 is yes and both 2 and 3 are no.

### Predictions

"Based on Student 2's view, what would most likely happen if..." Use only Student 2's cause, even if you believe the other view.

### Worked example 2

Same tire. Someone sprays soapy water on it. Based on Student 2's view, what would most likely be seen?

- No change, since the air is only cold.
- Bubbles where air escapes through a hole.
- The tire getting firmer as it is sprayed.
- The soapy water making the tire colder.

**Step 1.** Student 2's cause: a tiny hole lets air out.
**Step 2.** Air pushing out through soapy water makes bubbles.
**Step 3.** The answer is the second choice. The first choice is what Student 1 would expect.

### The trap

Mixing up the views. A beginner reads "supports Student 1" when the finding fits Student 2. Keep a map of each view, then check the finding against one map at a time.`
    },
    {
      id: 'scvf2-q1',
      type: 'quiz' as const,
      question: `On Pell Hill, snow on the south-facing slope melts about two weeks before snow on the north-facing slope.

Scientist 1: The south slope faces the sun and gets more direct sunlight, so its snow warms and melts first.

Scientist 2: Sunlight is about the same on both slopes. Warm water flowing underground keeps the soil of the south slope warmer, and the warm soil melts the snow from below.

Light meters show that the south slope gets far more sunlight than the north slope, and thermometers in the soil show that both slopes' soil is at the same temperature. These findings:`,
      options: [
        `support Scientist 2 and weaken Scientist 1`,
        `support Scientist 1 and weaken Scientist 2`,
        `support both scientists about equally`,
        `have nothing to do with either scientist`
      ],
      correctAnswer: 1,
      explanation: `Scientist 1 expects more sunlight on the south slope, and the light meters show it. Scientist 2 says the sunlight is the same and the south slope's soil is warmer, and both claims are contradicted. The reversed choice swaps the two scientists, and the findings cannot support both or be unrelated, since they test exactly what each view claims.`
    },
    {
      id: 'scvf2-q2',
      type: 'quiz' as const,
      question: `For a year, the tap water in the town of Brook has tasted of metal.

Hypothesis 1: The old copper pipes inside many homes are slowly wearing away, and bits of metal get into the water.

Hypothesis 2: The town's water plant changed the chemical it adds to clean the water, and the new chemical tastes of metal.

Hypothesis 3: A mine upstream is leaking metal into the river that the town takes its water from.

All homes in Brook get their water from the same plant. Testers find that homes built last year with plastic pipes have normal-tasting water, while older homes with copper pipes have water that tastes of metal. These findings support:`,
      options: [
        `Hypothesis 2 only`,
        `Hypothesis 3 only`,
        `Hypotheses 2 and 3 only`,
        `Hypothesis 1 only`
      ],
      correctAnswer: 3,
      explanation: `Hypothesis 1 says the metal comes from copper pipes, so only homes with copper pipes should taste of metal, and that is what was found. Hypotheses 2 and 3 both put the metal into the water before it reaches any home, so every home, including the new ones, should taste of metal; the findings contradict both. Choosing either of them, or both together, misses that the new homes get the same water.`
    },
    {
      id: 'scvf2-q3',
      type: 'quiz' as const,
      question: `A glass of ice-cold juice left on a table on a warm, humid day becomes wet on the outside.

Student 1: Water vapor in the air touches the cold glass, cools, and turns into liquid drops on the outside of the glass. Only a glass colder than the air gathers drops.

Student 2: Tiny amounts of juice seep through the glass and collect on the outside. Any glass filled with juice gets wet this way.

A glass of juice at room temperature is set on the same table. Based on Student 1's view, the outside of this glass would most likely:`,
      options: [
        `stay dry, since the glass is not cold`,
        `get wet, since juice seeps through the glass`,
        `get wet, since the air holds water vapor`,
        `stay dry, since juice has no water vapor`
      ],
      correctAnswer: 0,
      explanation: `Student 1's cause needs a glass colder than the air, and a room-temperature glass is not, so Student 1 expects it to stay dry. Juice seeping through is Student 2's cause, the other view's prediction. Choosing "the air holds water vapor" forgets Student 1's word "only", and Student 1 never says anything about vapor in the juice.`
    },
    {
      id: 'scvf2-q4',
      type: 'quiz' as const,
      question: `On a sunny day, a black car seat feels much hotter to the touch than a light gray seat in the same car.

Student 1: The black seat absorbs more sunlight than the gray seat, so it really is at a higher temperature.

Student 2: Both seats are at the same temperature. The black seat's rough cloth only feels hotter against the skin.

A thermometer shows the black seat at 55°C and the gray seat at 40°C. This result:`,
      options: [
        `supports Student 2 and weakens Student 1`,
        `weakens both students about equally`,
        `supports Student 1 and weakens Student 2`,
        `supports both students about equally`
      ],
      correctAnswer: 2,
      explanation: `Student 1 says the black seat really is hotter, and the thermometer shows it 15°C hotter. Student 2 says the two seats are at the same temperature, which the reading contradicts. Reversing the students misreads which claim the thermometer tests, and the result cannot support or weaken both, since it matches one view and goes against the other.`
    }
  ]
}
