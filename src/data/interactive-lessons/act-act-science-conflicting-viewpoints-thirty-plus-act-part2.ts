export const lessonData = {
  topicSlug: 'act-science-conflicting-viewpoints-thirty-plus-act',
  sections: [
    {
      id: 'scvt2-separate',
      type: 'text' as const,
      content: `# Conflicting Viewpoints: 30+

**Part 2 of 3 — Evidence That Separates Views**

### The separating finding

"Which finding would support X but not Y?" The right finding is one X **expects** and Y **cannot explain**. Hard wrong choices are built to pass one half:

- the **shared observation** restated in new words fits both views;
- a finding that supports Y, or one that weakens X;
- a finding that touches neither cause.

The separating finding is usually a **pattern**: ask where and when each view's cause acts, and look for a difference in place or in time.

### Worked example

> Since 1995, Tarn Lake has had blooms of a toxic alga nearly every summer.
>
> **Scientist 1:** Phosphate from a sewage plant built on the north shore in 1995 feeds the alga.
>
> **Scientist 2:** Summers have warmed since the 1990s, and warm water alone is enough for the alga to bloom. Phosphate levels do not matter.

Which finding would support Scientist 1 but not Scientist 2?

- Blooms have occurred in most summers since 1995.
- Blooms are worst in the summers with the hottest weather.
- Rill Lake, warmed just as much but with no sewage plant, stays clear.
- The alga makes a toxin that harms the fish in the lake.

The first is the shared observation in new words. The second supports Scientist 2. The fourth concerns neither cause. In Rill Lake the warming happened without a bloom, which Scientist 2 cannot explain, and there is no phosphate source, so Scientist 1 expects no bloom. It passes both halves: the third choice.

### The trap

Picking a finding that supports X but that Y explains just as well. Before choosing, run the finding through Y's mechanism. If Y predicted it too, it separates nothing.`
    },
    {
      id: 'scvt2-q1',
      type: 'quiz' as const,
      question: `Since about 1990, many of the hemlock trees in the Dunmore Hills have died.

Hypothesis 1: A tiny sap-sucking insect, carried in on nursery plants, reached the town of Dunmore in 1988. It has been spreading outward from the town ever since, killing hemlocks as it goes.

Hypothesis 2: Acid rain from distant power plants has fallen evenly across the whole region since the 1960s. It has slowly washed nutrients out of the soil, weakening and finally killing the hemlocks.

Which finding would support Hypothesis 1 but not Hypothesis 2?`,
      options: [
        `Many hemlocks in the hills have died since about 1990.`,
        `Trees near Dunmore died years before trees far away.`,
        `Soil across the hills holds fewer nutrients than in 1960.`,
        `Dying hemlocks drop their needles over several years.`
      ],
      correctAnswer: 1,
      explanation: `Hypothesis 1 expects deaths to spread outward from Dunmore, and an even, region-wide cause like the acid rain of Hypothesis 2 cannot explain a front that moves out from one town, so that pattern separates the views. Poorer soil across the hills supports Hypothesis 2 instead. The deaths since 1990 are the shared observation, and needles dropping over several years fits either cause.`
    },
    {
      id: 'scvt2-q2',
      type: 'quiz' as const,
      question: `The number of jellyfish in Corran Bay has risen tenfold since 2005.

Scientist 1: Heavy fishing since 2005 has removed most of the small fish that compete with jellyfish for plankton. With more plankton to eat, jellyfish have multiplied wherever the small fish were taken.

Scientist 2: A marina built in 2005 added hundreds of floating docks. Young jellyfish must attach to a hard surface to grow, and the undersides of the docks gave them far more places to attach. Fishing has nothing to do with it.

Which finding would support Scientist 2's view but not Scientist 1's view?`,
      options: [
        `Jellyfish numbers in the bay began climbing steeply around 2005.`,
        `Small fish became scarce in every part of the bay after 2005.`,
        `Jellyfish also rose in a nearby bay with no marina and no fishing.`,
        `Jellyfish rose by the docks but not in the overfished outer bay.`
      ],
      correctAnswer: 3,
      explanation: `Scientist 2 expects more jellyfish where the docks give young jellyfish a place to attach, and Scientist 1 expects more wherever small fish were removed, so a rise by the docks with no rise in the overfished outer bay fits Scientist 2 and contradicts Scientist 1. Scarce small fish support Scientist 1 instead. The 2005 start is the shared observation, and a rise in a bay with neither cause weakens both views rather than separating them.`
    },
    {
      id: 'scvt2-grid',
      type: 'text' as const,
      content: `### Three or more views: build a grid

With three or more views, hard items ask which views a result is **consistent with** or **weakens**; several views can share an answer. Give every view one verdict: **fits**, **contradicts** or **silent**.

- "Consistent with" means fits **or** silent. Only a contradiction rules a view out.
- "Weakens" means contradicts. A result that merely fails to support a view does not weaken it.
- Views that share a mechanism usually share a verdict. If two views both say "the wind carries it", a result that rules out the wind hits both.

### Worked example

> Moss grows thickest on the north side of the tree trunks in Ashby Wood.
>
> **Student 1:** The north side gets the least sun, so it stays damp longest. Moss needs damp bark.
>
> **Student 2:** Rain is blown in mostly on the north wind, so the north side is wettest. Moss needs wet bark.
>
> **Student 3:** Moss spores drift in on the north wind, so most land on the north side. Moisture plays no part.

In a nearby wood where wind and rain come mostly from the south, moss still grows thickest on the north sides of trunks. Which explanations does this weaken?

| | Student 1 | Student 2 | Student 3 |
|---|---|---|---|
| Expects here | north (shade) | south (wet side) | south (spores) |
| Verdict | fits | contradicts | contradicts |

The result weakens Students 2 and 3. A choice naming Student 2 alone stops after the first contradiction: Student 3's spores also ride the wind, so that view falls with it.

### The trap

Stopping at the first view that fits or fails. Every view gets a verdict before you look at the choices, and "only" in a choice is a claim about every other view.`
    },
    {
      id: 'scvt2-q3',
      type: 'quiz' as const,
      question: `Since 2018, honeybee colonies in the Larch Valley have died over winter at twice the usual rate.

Hypothesis 1: A new insecticide, sprayed on the valley's orchards since 2018, poisons the bees that gather nectar from the orchard blossoms.

Hypothesis 2: A parasitic mite that reached the valley in 2017 spreads a deadly virus through the colonies.

Hypothesis 3: Cold, wet springs since 2018 have kept the bees inside their hives, so the colonies enter winter with too little stored food.

Beekeepers move some colonies to a meadow far from any orchard and give them extra sugar syrup, so they enter winter with plenty of stored food. These colonies die over winter at the same high rate, and their dead bees carry the mite's virus. This finding most weakens:`,
      options: [
        `Hypotheses 1 and 3 only`,
        `Hypothesis 1 only`,
        `Hypothesis 2 only`,
        `Hypotheses 2 and 3 only`
      ],
      correctAnswer: 0,
      explanation: `Far from the orchards the bees met no insecticide, and the syrup gave them plenty of winter food, so the causes in Hypotheses 1 and 3 were both absent, yet the colonies died at the same high rate. The virus in the dead bees fits Hypothesis 2, so any choice that weakens Hypothesis 2 reads the finding backward. Weakening Hypothesis 1 alone overlooks that the extra food removed the cause in Hypothesis 3 as well.`
    },
    {
      id: 'scvt2-q4',
      type: 'quiz' as const,
      question: `A rubber band snaps much more easily after it has sat on a sunny windowsill for a month.

Student 1: Ultraviolet light in sunlight breaks the long chains of molecules that make up the rubber. Heat plays no part.

Student 2: The sun's heat dries out oils in the rubber, which makes it brittle. Light plays no part.

Student 3: Oxygen in the air reacts with the rubber, and sunlight, both its light and its heat, speeds up that reaction. Without oxygen, the band would not weaken however much sun it got.

A band is sealed in a jar that lets ultraviolet light through and that is filled with nitrogen gas, with no oxygen. After a month on the same windowsill, at the same temperature as an open-air band, it snaps just as easily as the open-air band. This result is consistent with the explanation(s) of:`,
      options: [
        `Student 1 only`,
        `Students 1 and 3 only`,
        `Students 1 and 2 only`,
        `Students 1, 2, and 3`
      ],
      correctAnswer: 2,
      explanation: `The jar let ultraviolet light through and stood in the same sun and warmth, so Student 1's light and Student 2's heat both still acted, and both views expect the band to weaken. Student 3 says that without oxygen the band would not weaken however much sun it got, so a band in nitrogen that weakened contradicts that view. Choosing Student 1 alone drops a view the result fits, and any choice that includes Student 3 ignores the oxygen test that view set for itself.`
    }
  ]
}
