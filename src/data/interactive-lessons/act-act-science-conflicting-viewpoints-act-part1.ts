export const actSciViewpointsPart1Data = {
  topicSlug: 'act-science-conflicting-viewpoints-act',
  sections: [
    {
      id: 'scv1-map',
      type: 'text' as const,
      content: `# Conflicting Viewpoints

**Part 1 of 3 — Mapping Each Viewpoint**

One passage on the ACT Science section (an optional section) has almost no data. A short introduction describes something that needs explaining, then two to four scientists, students or hypotheses each explain it differently. The questions ask what each view **says**, never which view is true.

### The reading method

On a data passage you can go straight to the questions. Here, **read the whole passage first**.

1. Read the introduction: it holds the facts every view accepts.
2. After each view, write a **map** of about five words: its **cause** and one thing it **expects**.
3. Answer a question about one view from that view's paragraph only.

### Worked example

> **Scientist 1:** A planet-sized body struck the young Earth, and the Moon formed from debris thrown off Earth's outer layer. Moon rock should closely match Earth's outer rock.
>
> **Scientist 2:** The Moon formed elsewhere in the solar system and was later captured by Earth's gravity. Moon rock should differ from Earth rock.

Maps: *1 = impact debris, rock matches. 2 = captured, rock differs.*

Which statement is consistent with Scientist 2's view?

- The Moon is made of material that was once part of Earth.
- The Moon existed before it began to orbit Earth.
- The Moon formed when a large body struck Earth.
- The Moon's rock closely matches Earth's outer rock.

Scientist 2's map says "captured", so the Moon already existed when Earth's gravity caught it: the second choice. The other three all belong to Scientist 1.

### The trap

The most common wrong answer is **a correct statement of the other view**. Next comes the view you believe from science class. Answer from the paragraph the question names, even if it sounds wrong to you.`
    },
    {
      id: 'scv1-q1',
      type: 'quiz' as const,
      question: `A slice of apple left on a plate turns brown within an hour.

Student 1: Substances inside the apple's cells are released when the cells are cut open. They react with oxygen in the air, and the product of that reaction is brown. Water has nothing to do with it. Anything that keeps air away from the cut surface will stop the browning.

Student 2: The cut surface loses water to the air. As the cells there dry out, they shrink and darken, so browning is simply drying. Oxygen has nothing to do with it. Anything that keeps the cut surface moist will stop the browning.

According to Student 2, an apple slice turns brown because its cut surface:`,
      options: [
        `reacts with oxygen from the air`,
        `takes in water vapor from the air`,
        `is kept away from the air`,
        `loses water to the air`
      ],
      correctAnswer: 3,
      explanation: `Student 2's paragraph says the cut surface loses water and that browning is simply drying. Reacting with oxygen is Student 1's cause, the most common kind of wrong answer: a correct statement of the other view. Taking in water reverses Student 2's claim, and keeping air away is Student 1's way of stopping the browning, not a cause of it.`
    },
    {
      id: 'scv1-q2',
      type: 'quiz' as const,
      question: `The number of frogs in a mountain pond has fallen sharply in ten years.

Hypothesis 1: A skin fungus carried in on hikers' boots infects the frogs. Infected adults can no longer take in water through their skin, and they die within weeks. Eggs and tadpoles are not affected, so the pond is losing its breeding adults.

Hypothesis 2: Thinner cloud cover in recent summers lets more ultraviolet light reach the shallow water where the eggs float. The light damages the eggs, so few of them hatch. Tadpoles and adult frogs are unharmed, but too few young frogs replace the adults that die of old age.

Hypothesis 3: Trout were stocked in the pond ten years ago for fishing. The eggs hatch normally, but the trout eat most of the tadpoles before they can grow legs and leave the water. Adult frogs are too large for the trout to eat.

According to Hypothesis 2, which stage of the frog's life is directly harmed?`,
      options: [
        `Adult frogs only`,
        `Tadpoles only`,
        `Eggs only`,
        `Eggs and adult frogs`
      ],
      correctAnswer: 2,
      explanation: `Hypothesis 2 says ultraviolet light damages the eggs and that tadpoles and adults are unharmed, so only the eggs are harmed. Adult frogs are the stage harmed in Hypothesis 1, and tadpoles are the stage harmed in Hypothesis 3: both choices take a detail from the wrong hypothesis. Adults in Hypothesis 2 die of old age, not from the light.`
    },
    {
      id: 'scv1-agree',
      type: 'text' as const,
      content: `### Where views agree

"Scientist 1 and Scientist 2 would most likely agree that..." The answer is something **both** paragraphs say or need. It is usually one of two things:

- the **observation** in the introduction that both are explaining, or
- a **shared step** that both views pass through after starting from different causes.

Views nearly always **differ** on the cause. For a "differ" question, find the line of your maps where the entries do not match.

### Worked example

> On Mount Varro, young pines now grow 150 m higher up the slope than in 1970.
>
> **Scientist 1:** Summers have warmed, so seedlings survive at heights that used to be too cold.
>
> **Scientist 2:** Temperature has not mattered. Sheep no longer graze the upper slope, so seedlings there are no longer eaten.

Both scientists would most likely agree that:

- summers on the mountain are warmer than in 1970.
- sheep once ate the seedlings on the upper slope.
- more seedlings now survive high on the slope than in 1970.
- pines cannot grow anywhere that sheep graze.

| Choice | Scientist 1 | Scientist 2 |
|---|---|---|
| Warmer summers | says it | never says it |
| Sheep ate seedlings | never says it | says it |
| More seedlings survive high up | needs it | needs it |
| Pines cannot grow near sheep | never says it | goes too far |

Only the third choice gets a yes from both. Each view ends with more seedlings surviving high up; they differ on why.

### The trap

**Partial agreement.** A statement that one view makes and the other never mentions is not agreement. Demand a clear yes from both views.`
    },
    {
      id: 'scv1-q3',
      type: 'quiz' as const,
      question: `Each autumn, young flycatchers that have never migrated before fly south along the correct route, with no adult birds to follow.

Scientist 1: The birds are born with a sense of Earth's magnetic field. Cells in the head respond to the direction of the field, and each bird holds a set angle to it. Because the field is always present, the birds can keep their course by day or night, under clear or cloudy skies.

Scientist 2: The birds are born knowing the pattern of the night stars. They find the point in the sky around which the stars appear to turn and fly directly away from it. Under thick cloud they cannot see the stars, so they stop and wait for the sky to clear.

Scientist 1 and Scientist 2 would most likely agree that young flycatchers:`,
      options: [
        `can hold their course under a cloudy sky`,
        `are born able to find their route`,
        `use the stars to set their direction`,
        `learn the route from older birds`
      ],
      correctAnswer: 1,
      explanation: `Both scientists begin with "the birds are born with" or "born knowing", so both say the ability is inborn. Holding a course under cloud is Scientist 1's claim, which Scientist 2 denies, and using the stars is Scientist 2's claim alone: each is partial agreement at best. Learning from older birds contradicts the introduction, which both views accept.`
    },
    {
      id: 'scv1-q4',
      type: 'quiz' as const,
      question: `A species of fish that lives in dark caves has no working eyes, although its relatives in nearby rivers see well.

Scientist 1: Building and running eyes uses energy. In a dark cave, where eyes are useless and food is scarce, fish born with smaller eyes had more energy to spare for growth. They left more offspring than other fish, so eyes shrank a little more in each generation.

Scientist 2: Losing eyes gave the fish no advantage. Mutations that damage eyes arise in every population. In rivers, fish with such mutations die young. In dark caves, where eyes are useless, they survive and breed exactly as well as other fish, so the damage piled up over many generations.

The two scientists differ most clearly about whether:`,
      options: [
        `cave fish with smaller eyes left more offspring`,
        `working eyes are of any use to a fish that lives in darkness`,
        `the river-dwelling relatives of the cave fish can see well`,
        `the loss of the eyes took place over many generations`
      ],
      correctAnswer: 0,
      explanation: `Scientist 1 says fish with smaller eyes left more offspring, and Scientist 2 says they bred exactly as well as other fish and gained no advantage: that is the line where the maps do not match. Both scientists call eyes useless in a dark cave, and both describe a change over many generations, so those are points of agreement. The river relatives' sight comes from the introduction, which both accept.`
    }
  ]
}
