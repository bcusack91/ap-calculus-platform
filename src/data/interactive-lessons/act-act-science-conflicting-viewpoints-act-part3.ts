export const actSciViewpointsPart3Data = {
  topicSlug: 'act-science-conflicting-viewpoints-act',
  sections: [
    {
      id: 'scv3-predict',
      type: 'text' as const,
      content: `# Conflicting Viewpoints

**Part 3 of 3 — Predictions and Assumptions**

Some questions change the situation and ask what one view would expect: "Based on Scientist 2's explanation, if X were done, the result would most likely be..."

### Run the mechanism forward

1. Find that view's **cause**.
2. In the new situation, is the cause stronger, weaker, removed or unchanged?
3. The effect moves the same way. If the cause is unchanged, the view predicts no change.

"Which explanation of this result is most consistent with Scientist 2's view?" is the same task in reverse: choose the explanation that uses Scientist 2's cause and nobody else's.

### Worked example

> Tomato plants beside a busy road grow shorter than tomato plants far from it.
>
> **Scientist 1:** Exhaust gases from traffic damage the leaves, so the plants make less food.
>
> **Scientist 2:** The air is harmless. Salt spread on the road each winter washes into the soil and keeps the roots from taking up water.

Tomato plants are grown beside the road in pots of clean soil brought from far away. Based on Scientist 2's view, these plants would most likely grow:

- shorter than far-away plants, since exhaust still reaches the leaves.
- about as tall as far-away plants, since the soil holds no salt.
- shorter than far-away plants, since pots hold little soil.
- taller than far-away plants, since salt helps roots take up water.

Scientist 2's cause is salt in the soil. In the pots the cause is **removed**, so the effect goes too: the plants grow normally, the second choice. The first choice is exactly what Scientist 1 would predict.

### The trap

Running the **other** view's mechanism, or predicting what you think would really happen. Use the named view's cause only; the other view's prediction is usually among the choices.`
    },
    {
      id: 'scv3-q1',
      type: 'quiz' as const,
      question: `Iron nails rust faster in salt water than in fresh water.

Student 1: Rust forms when iron reacts with oxygen dissolved in the water. Salt does not react with the iron. It only helps the water carry electric charge, which speeds up the reaction between iron and oxygen. With no oxygen in the water, there would be almost no rust, with or without salt.

Student 2: Oxygen is not needed. Salt dissolved in the water attacks the iron directly, and rust is the product of that reaction. The more salt the water holds, the faster the nail rusts. Salt water with no oxygen in it would rust a nail as fast as ever.

A nail is sealed in a jar of salt water that has been boiled to drive out its dissolved oxygen. Based on Student 1's explanation, compared with a nail in an open jar of the same salt water, this nail would most likely rust:`,
      options: [
        `at the same rate, since the salt is still present`,
        `much more slowly, since the oxygen is missing`,
        `much more slowly, since the salt is missing`,
        `more quickly, since the water has been boiled`
      ],
      correctAnswer: 1,
      explanation: `Student 1's cause is the reaction of iron with dissolved oxygen, and here the oxygen has been removed, so Student 1 predicts almost no rust. Rusting at the same rate because the salt remains is Student 2's prediction, the other view's mechanism. The salt was never removed, and neither student says that boiling speeds up rusting.`
    },
    {
      id: 'scv3-q2',
      type: 'quiz' as const,
      question: `In most years, the water of Carrow Pond turns green with algae each August.

Scientist 1: Fertilizer is the cause. Each spring and summer, rain washes fertilizer from the surrounding lawns into the pond. The fertilizer supplies the nutrients algae need, and by August enough has collected for the algae to multiply. Water temperature makes no difference.

Scientist 2: Warm water is the cause. The pond always holds enough nutrients for algae. Algae multiply quickly only when the water is above about 24°C, which in most years happens in August. The amount of fertilizer reaching the pond makes no difference.

One year, August was unusually cool, the lawns were fertilized as usual, and the pond stayed clear. Which explanation of this result is most consistent with Scientist 2's view?`,
      options: [
        `The water never became warm enough for algae to multiply.`,
        `Less fertilizer than usual washed into the pond that summer.`,
        `The cool weather kept nutrients from collecting in the pond.`,
        `Fish in the pond ate the algae before the water turned green.`
      ],
      correctAnswer: 0,
      explanation: `Scientist 2's cause is warm water, so a clear pond in a cool August is explained by water that stayed below about 24°C. Less fertilizer and too few nutrients both use Scientist 1's cause, and Scientist 2 says the pond always holds enough nutrients. Fish eating the algae is a cause that neither scientist mentions.`
    },
    {
      id: 'scv3-assume',
      type: 'text' as const,
      content: `### Assumptions

An **assumption** is something a view never states but needs in order to work. The test: **deny the statement. If the view falls apart, the view assumed it.**

### Worked example

> Fewer bats have been counted in Elm Wood since a wind farm was built beside it.
>
> **Scientist 1:** Bats flying at night are struck by the turbine blades.
>
> **Scientist 2:** No bats are being killed. Bright lights on the turbines draw moths out of the wood, so the bats have moved away to feed.

Scientist 2's view depends on the assumption that:

- turbine blades strike many bats each night.
- the bats of Elm Wood feed mostly on moths.
- fewer bats have been counted in the wood.
- the turbine lights kill the moths they attract.

Deny each one. If the bats fed mostly on beetles, losing the moths would give them no reason to leave, and the view collapses: the second choice. The first is Scientist 1's claim. The third is stated, so it is not an assumption. The fourth is not needed: the moths only have to leave the wood.

### Yes or No, with a reason

"Does this finding support Scientist 1?" comes with two Yes choices and two No choices.

1. Decide **yes or no** from your map. Two choices are gone.
2. Pick the reason that is **what that scientist says** and that **bears on the finding**.

Dead bats with broken wings are found under the turbines. Does this support Scientist 1? Yes, because Scientist 1 says the blades strike bats. The wrong Yes borrows the other view's reason: "Yes, because Scientist 1 says the lights draw moths away."

### Pacing

Read this passage for about two minutes before answering. Do the one-view questions first and the comparison questions last.`
    },
    {
      id: 'scv3-q3',
      type: 'quiz' as const,
      question: `Oak trees in the Brill valley all show a band of very narrow growth rings for the years 1810 to 1815.

Scientist 1: A drought struck the valley in those years. A tree with too little water closes the pores in its leaves, makes less sugar and adds only a thin layer of wood. The rings widened again when the rains returned in 1816.

Scientist 2: Rainfall was normal in those years. Old letters from the valley describe swarms of leaf-eating caterpillars that left the oaks bare by midsummer for several years in a row. The outbreak, not the weather, explains the narrow rings, and the rings widened again once the caterpillars died off.

Scientist 2's explanation depends on the assumption that:`,
      options: [
        `rainfall in the valley was low from 1810 to 1815`,
        `an oak that loses its leaves adds less wood that year`,
        `caterpillars feed on the wood of an oak's trunk`,
        `the oaks' growth rings are narrow for 1810 to 1815`
      ],
      correctAnswer: 1,
      explanation: `Scientist 2 links bare oaks to narrow rings without saying why, so the view needs leaf loss to reduce the wood a tree adds. Deny that, and caterpillars could not explain the rings. Low rainfall is Scientist 1's claim, which Scientist 2 rejects. The narrow rings are the stated observation, not an assumption, and the caterpillars are described as eating leaves, not wood.`
    },
    {
      id: 'scv3-q4',
      type: 'quiz' as const,
      question: `Fossil seashells are found in rock layers 2,000 m above sea level on Mount Teslin.

Student 1: The sea was once at least 2,000 m deeper than it is today and covered the mountain. Shellfish lived on the drowned mountaintop, and their shells were buried in mud there. The mountain itself has not moved. The sea later drained back to its present level.

Student 2: Sea level has never been much higher than today. The rock layers formed as mud on the sea floor, with the shells buried in them. Later, slow movements of Earth's crust squeezed the sea floor, folding the layers and pushing them up to form the mountain.

The shell-bearing layers on Mount Teslin are found to be bent into tight folds. Does this finding support Student 2's view?`,
      options: [
        `Yes, because Student 2 says the sea once covered the mountaintop.`,
        `No, because Student 2 says the layers formed as mud on the sea floor.`,
        `No, because Student 2 says sea level has never been much higher.`,
        `Yes, because Student 2 says the crust squeezed and folded the layers.`
      ],
      correctAnswer: 3,
      explanation: `Student 2 expects folded layers, since the view says the crust squeezed and folded the sea floor as it rose, so the answer is yes for that reason. The other Yes gives Student 1's claim that the sea covered the mountaintop. Both No reasons are things Student 2 does say, but neither conflicts with finding folds, so they do not justify a no.`
    }
  ]
}
