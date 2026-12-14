export const lessonData = {
  topicSlug: 'act-science-conflicting-viewpoints-thirty-plus-act',
  sections: [
    {
      id: 'scvt1-paired',
      type: 'text' as const,
      content: `# Conflicting Viewpoints: 30+

**Part 1 of 3 — Predictions That Split the Views**

Reminder: map each view as its cause plus what it expects, and answer from the named paragraph only.

### Paired predictions

The hardest prediction items ask what **each** view expects in one new case, with choices such as "about the same for Scientist 1, much lower for Scientist 2". Work it as two predictions:

1. For each view, ask whether **its own cause** is present in the new case.
2. Look for the view's **qualifiers**: "only", "any", "even if", "a set time after". They often decide the case.
3. Expect the views to **split**: the new case usually sits where the causes come apart.

### Worked example

> Glacier lilies on Mount Peller now bloom 12 days earlier than in 1980.
>
> **Scientist 1:** Winters have warmed, so the snow melts earlier. A lily blooms a set time after the snow over it melts.
>
> **Scientist 2:** Melt date does not matter. Early-blooming plants left more seeds, so the inherited bloom date of the population has shifted earlier.

Seeds stored since 1980 are grown today beside modern lilies on the mountain. Compared with the modern lilies, the 1980 plants would bloom:

- at the same time, for both scientists.
- later, for both scientists.
- at the same time for Scientist 1, later for Scientist 2.
- later for Scientist 1, at the same time for Scientist 2.

Scientist 1's cause is the melt date, which both groups now share: same time. Scientist 2's cause is the inherited date, and the 1980 seeds carry the old, later one: later. The answer is the third choice.

### The trap

The swapped pair is always offered, and so is a "both" choice that runs one view's mechanism for both scientists. Write each view's verdict beside its number before you read the choices.`
    },
    {
      id: 'scvt1-q1',
      type: 'quiz' as const,
      question: `Beach mice living on the white sand dunes of the Marro coast have pale fur. Mice of the same species living a few kilometers inland, on dark soil, have brown fur.

Scientist 1: Fur color is inherited from the parents. Owls catch mice that stand out against the ground, so over many generations pale mice survived best on the dunes and brown mice survived best inland. A mouse's surroundings do not change its own fur.

Scientist 2: Fur color is not inherited. Every mouse of this species would grow brown fur, but strong sunlight reflected off the white sand bleaches the fur of mice that grow up on the dunes.

Pups born to pale dune mice are raised to adulthood indoors, on dark bedding, away from sunlight and owls. As adults, their fur would most likely be:`,
      options: [
        `brown according to both scientists, since no owls hunt indoors`,
        `brown for Scientist 1 and pale for Scientist 2`,
        `pale for Scientist 1 and brown for Scientist 2`,
        `pale according to both scientists, since the parents were pale`
      ],
      correctAnswer: 2,
      explanation: `Scientist 1 says color is inherited and that surroundings do not change a mouse's fur, so pups of pale parents stay pale. Scientist 2 says every mouse grows brown fur unless sunlight bleaches it, and these pups never saw the sun, so they turn out brown. Brown for both wrongly lets the missing owls change inherited color in one generation, and pale for both runs Scientist 1's inheritance for Scientist 2, who denies it.`
    },
    {
      id: 'scvt1-q2',
      type: 'quiz' as const,
      question: `Over the past 30 years, much of the coral on Brisa Reef has turned white and died.

Scientist 1: The sea surface has warmed. Coral in water that is too warm expels the algae that give it its color and most of its food, and it starves. The warming reaches only the upper water; below about 20 m the water is as cool as it was 30 years ago.

Scientist 2: Temperature has played no part. New farms on the shore wash mud into the sea through the Brisa River. The mud clouds the water and settles on the coral at every depth, smothering it. The mud spreads only about 3 km from the river mouth.

Divers examine coral growing at a depth of 30 m, 1 km from the river mouth. The two scientists would most likely expect this coral to be:`,
      options: [
        `healthy for Scientist 1 and dying for Scientist 2`,
        `dying for Scientist 1 and healthy for Scientist 2`,
        `healthy for both, since water at 30 m is still cool`,
        `dying for both, since the reef is dying everywhere`
      ],
      correctAnswer: 0,
      explanation: `At 30 m the water is still cool, so Scientist 1's cause is missing and the coral should be healthy. At 1 km from the river mouth the coral lies inside the 3 km reach of the mud, which Scientist 2 says settles at every depth, so it should be dying. Healthy for both applies Scientist 1's depth limit to Scientist 2, and the swapped pair reverses the two verdicts.`
    },
    {
      id: 'scvt1-qualifiers',
      type: 'text' as const,
      content: `### Qualifiers decide the hard items

Strong students run the main cause and miss the small word that makes a view testable. Circle these:

- **"any", "every", "always"**: one counterexample weakens the view.
- **"only", "must"**: the view needs that condition. Remove it, and the view predicts that nothing happens.
- **"even if", "whatever the..."**: the view says a factor does not matter, so a result that depends on that factor weakens it.
- A view that **describes its own test** ("a can of plain air would not crumple") has made a prediction. If that test is run, the result settles the view.

### Worked example

> Panes of window glass in very old churches are often thicker at the bottom than at the top.
>
> **Student 1:** Glass is a very slow liquid. Over centuries it flows downward, so any pane left upright long enough becomes thicker at the bottom.
>
> **Student 2:** Glass does not flow at room temperature. Old methods made panes of uneven thickness, and builders usually set the thick edge at the bottom.

In the same churches, some panes of the same age are found with the thick edge at the top. Does this finding weaken Student 1's view?

- Yes, because Student 1 says any upright pane thickens at the bottom.
- Yes, because Student 1 says builders set the thick edge at the bottom.
- No, because Student 1 says flowing takes many centuries.
- No, because Student 1 says old panes were made uneven.

These panes have stood as long as the others, and "any" leaves Student 1 no room for an exception: yes, for the first reason. The second Yes and the second No borrow Student 2's claims. The first No sounds like Student 1, but these panes had the same centuries as the rest.

### The trap

Treating "usually" and "any" alike. A view hedged with "usually" or "most" survives one exception; a view that says "any" or "always" does not.`
    },
    {
      id: 'scvt1-q3',
      type: 'quiz' as const,
      question: `Each autumn, the leaves of the sugar maples in Hollin Forest begin turning red in early October.

Scientist 1: Cool nights trigger the color. Once night temperatures fall below about 7°C, the leaves begin making a red pigment. Day length plays no part.

Scientist 2: Shortening days trigger the color. Once daylight falls below about 11 hours, the leaves begin making the red pigment, whatever the temperature. Cool nights only deepen the shade of red.

One year, every night in Hollin Forest stayed above 12°C until late November, yet the maples began turning red on the usual date, though to a paler red than usual. This result most weakens the view of:`,
      options: [
        `Scientist 2 only, since the red was paler than usual`,
        `both scientists, since the nights were unusually warm`,
        `neither scientist, since the leaves still turned red`,
        `Scientist 1 only, since no night fell below 7°C`
      ],
      correctAnswer: 3,
      explanation: `Scientist 1 says the color begins only after nights fall below about 7°C, so red leaves on the usual date with every night above 12°C contradict that view. Scientist 2 ties the start to day length, which was normal, and says cool nights only deepen the red, so a paler red is exactly what that view expects. Choosing Scientist 2 misreads the paler shade as a problem, and "neither" ignores that Scientist 1's required condition was missing.`
    },
    {
      id: 'scvt1-q4',
      type: 'quiz' as const,
      question: `A pot of water on a stove comes to a boil sooner with a lid on than with no lid.

Student 1: The lid traps the steam, so less heat leaves with the escaping vapor and the water warms faster. A lid with a hole in its center that lets the steam pour out would give no help at all.

Student 2: The lid keeps cooler room air from touching the water's surface. Any lid that covers the surface, with or without a hole, saves about the same amount of time.

Student 3: The lid reflects heat rising from the water back down into it. A lid with a hole a few centimeters wide still reflects nearly all of that heat, so it saves nearly as much time as a solid lid.

A lid with a 2 cm hole in its center, from which steam pours out, is placed on the pot. The water takes almost exactly as long to boil as it does with no lid. This result is consistent with the explanation(s) of:`,
      options: [
        `Students 2 and 3 only`,
        `Student 1 only`,
        `Students 1 and 3 only`,
        `Student 3 only`
      ],
      correctAnswer: 1,
      explanation: `Student 1 says a lid with a hole that lets the steam out gives no help at all, which is exactly what happened. Student 2 says any lid covering the surface saves about the same time, hole or not, and Student 3 says a holed lid saves nearly as much time as a solid one, so the result contradicts both. Choices that include Student 3 miss that Student 3 predicted the opposite of this exact test.`
    }
  ]
}
