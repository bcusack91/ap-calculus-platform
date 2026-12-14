export const lessonData = {
  topicSlug: 'act-science-conflicting-viewpoints-thirty-plus-act',
  sections: [
    {
      id: 'scvt3-tests',
      type: 'text' as const,
      content: `# Conflicting Viewpoints: 30+

**Part 3 of 3 — Tests and Assumptions**

### Tests that change two things

Some setups change **two conditions at once**. Then each view may lose its own cause, and the result fits both views while separating nothing.

Method: list everything the new setup changes. For each view ask, "Is my cause still here, and what do I predict?" A result separates two views only when they **predicted different results**.

"Which study would best distinguish between the views?" is the same idea run forward. The best study removes **one** view's cause and keeps the other's, so the views predict opposite outcomes. A study that removes both causes, or that only repeats the shared observation, cannot decide anything.

### Worked example

> Field crickets chirp faster on warm nights than on cool ones.
>
> **Student 1:** Warmth speeds up the cricket's muscles directly, so the chirp rate follows the air temperature.
>
> **Student 2:** Temperature does not matter. A male chirps faster when more rival males are chirping nearby, and more males are out on warm nights.

A single cricket kept alone in a cool, quiet room chirps slowly. This result:

- supports Student 1 only, since the room was cool.
- supports Student 2 only, since no rivals were near.
- weakens both, since the cricket chirped at all.
- fits both, and separates neither.

Two things changed: no warmth and no rivals. Student 1 predicts slow chirping, and so does Student 2: the fourth choice. To separate the views, keep one cause and remove the other: a lone cricket in a **warm** room (Student 1 predicts fast, Student 2 slow).

### The trap

Counting a result as support for one view because it matches that view, without asking whether the other view predicts it too.`
    },
    {
      id: 'scvt3-q1',
      type: 'quiz' as const,
      question: `Green tomatoes stored next to ripe bananas turn red sooner than green tomatoes stored alone.

Student 1: Ripe bananas give off ethylene, a gas that speeds the ripening of nearby fruit. The bananas' warmth plays no part.

Student 2: No gas is involved. Ripening bananas give off heat, and the slightly warmer air around them speeds the ripening of nearby fruit.

Green tomatoes and ripe bananas are sealed together in a box with a pad that absorbs all ethylene. The box is cooled so that its air stays at exactly the same temperature as a box holding tomatoes alone. These tomatoes turn red no sooner than tomatoes stored alone. This result:`,
      options: [
        `supports Student 1 only, because the ethylene was absorbed`,
        `supports Student 2 only, because the air was kept from warming`,
        `weakens both views, because the bananas gave no speed-up`,
        `fits both views, because each view's cause was removed`
      ],
      correctAnswer: 3,
      explanation: `Two things were changed at once: the pad removed Student 1's ethylene, and the cooling removed Student 2's extra warmth. Each view therefore expects no speed-up, so the result fits both and separates neither. The "only" choices each check one view and stop, and a result that both views predicted cannot weaken either one.`
    },
    {
      id: 'scvt3-q2',
      type: 'quiz' as const,
      question: `Sea turtles that hatched on Laro Beach return to nest on the same beach about 25 years later.

Scientist 1: Hatchlings learn the magnetic signature of their beach, the strength and angle of Earth's magnetic field there. As adults, they swim until they sense that signature again. Smell plays no part.

Scientist 2: Hatchlings learn the smell of the water near their beach. As adults, they follow that smell back to it. Earth's magnetic field plays no part.

Which study would best distinguish between the two scientists' views?`,
      options: [
        `Fit adults offshore with magnets that scramble the field they sense, and see if they still reach the beach`,
        `Count how many adult turtles come back to Laro Beach to nest each year for 25 years`,
        `Fit adults offshore with magnets and also block their sense of smell, and see if they still reach the beach`,
        `Measure the strength of the magnetic field at Laro Beach and compare it with other beaches`
      ],
      correctAnswer: 0,
      explanation: `Scrambling only the magnetic sense removes Scientist 1's cue and leaves Scientist 2's, so Scientist 1 predicts the turtles get lost and Scientist 2 predicts they arrive: the views predict different results. Scrambling the field and blocking smell together removes both cues, so both views predict failure and nothing is separated. Counting returning turtles only repeats the shared observation, and measuring the field tests neither view's claim about how turtles navigate.`
    },
    {
      id: 'scvt3-assume',
      type: 'text' as const,
      content: `### Assumptions: the missing link

An **assumption** is a step a view needs but never states. Deny it: if the chain from the view's cause to the observation breaks, the view assumed it. Hard items add three twists.

- **A stated claim is never the answer.** If the paragraph says it, it is a claim, not an assumption.
- **A shared assumption** hides under a sign that both views use as evidence. Ask what would make the sign useless, usually that some other process could produce it.
- **The gap sits between two sentences.** Find where the view jumps from its cause to the effect, and name the bridge.

### Worked example

> Fewer swallows nest on the Hessle farms than did 20 years ago.
>
> **Scientist 1:** Farmers now spray far more insecticide, so far fewer flying insects live over the fields.
>
> **Scientist 2:** Old wooden barns have been replaced by metal sheds with no ledges, so the birds have fewer places to build nests.

Scientist 1's explanation depends on the assumption that:

- farmers spray more insecticide than they did 20 years ago.
- the swallows feed mainly on insects caught over the farms.
- metal sheds give swallows few places to build their nests.
- swallows nest only on ledges inside wooden barns.

Find the jump: Scientist 1 goes from fewer insects straight to fewer swallows. Deny the second choice, so that the swallows feed somewhere else, and fewer insects over the fields no longer matters: that is the assumption. The first choice is stated, so it is a claim. The third and fourth belong to Scientist 2.

### The trap

Choosing a statement the view **says** because it sounds important. The answer is something the view **needs but does not say**.`
    },
    {
      id: 'scvt3-q3',
      type: 'quiz' as const,
      question: `Tiny glass beads are found in one thin layer of rock along the Varn River. The layer formed about 12,900 years ago.

Scientist 1: A comet exploded in the air above the region. Its heat melted surface rock into droplets that cooled into glass beads. The blast also set fires across the region, so the layer should hold charcoal.

Scientist 2: A large volcano 300 km away erupted about 12,900 years ago, and its hot ash, full of glassy particles, settled over the region. No fires were set, so the layer should hold no charcoal.

Both scientists treat the glass beads as a sign that something very hot happened suddenly. Their reasoning depends on the assumption that:`,
      options: [
        `a comet's blast would set fires across the whole region`,
        `the volcano 300 km away erupted about 12,900 years ago`,
        `slow, low-heat processes cannot form beads like these`,
        `charcoal in a rock layer can come only from a comet blast`
      ],
      correctAnswer: 2,
      explanation: `If slow processes at ordinary temperatures could form such beads, the beads would not point to a sudden hot event, and both arguments would lose their evidence; deny it and both views fall. The fires and the eruption date are claims the scientists state, so they are not assumptions. Neither scientist says charcoal can come only from a comet, and neither view needs that to be true.`
    },
    {
      id: 'scvt3-q4',
      type: 'quiz' as const,
      question: `The ice on Lake Imra now breaks up in spring about 10 days earlier than it did in 1950.

Scientist 1: Spring air temperatures around the lake are higher than in 1950, so the ice melts sooner.

Scientist 2: Spring air temperatures have not changed. Since 1950, winters have brought less snow, so much less snow lies on top of the lake ice by March, and the ice breaks up sooner.

Scientist 2's explanation depends on the assumption that:`,
      options: [
        `spring air temperatures are higher now than they were in 1950`,
        `snow lying on the ice slows the melting of the ice beneath it`,
        `less snow now falls on the lake in winter than it did in 1950`,
        `the ice now breaks up about 10 days earlier than it did in 1950`
      ],
      correctAnswer: 1,
      explanation: `Scientist 2 jumps from less snow on the ice to earlier breakup without saying why, so the view needs snow cover to slow the melting; deny that, and less snow gives no reason for an earlier breakup. Less snowfall is stated by Scientist 2, so it is a claim, not an assumption. Warmer spring air is Scientist 1's claim, which Scientist 2 rejects, and the earlier breakup is the shared observation.`
    }
  ]
}
