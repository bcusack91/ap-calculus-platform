export const actSciViewpointsPart2Data = {
  topicSlug: 'act-science-conflicting-viewpoints-act',
  sections: [
    {
      id: 'scv2-evidence',
      type: 'text' as const,
      content: `# Conflicting Viewpoints

**Part 2 of 3 — Testing Views Against New Evidence**

The most frequent question gives a **new finding** and asks which view it supports or weakens.

### Four possible verdicts

| The finding... | Verdict |
|---|---|
| matches what a view expects | **supports** that view |
| contradicts what a view claims or expects | **weakens** that view |
| is the shared observation, or fits every view | favors no view |
| is about something no view mentions | **irrelevant** |

Only a contradiction weakens a view. A finding about something the view never mentions leaves it untouched.

### Worked example

> A rubber ball filled with air bounces lower after an hour in a freezer.
>
> **Student 1:** Cold lowers the pressure of the air inside, so the ball is softer and bounces lower.
>
> **Student 2:** The air does not matter. Cold makes the rubber itself stiffer, so it springs back less.

A cold ball is pumped up until its inside pressure equals that of a warm ball. It still bounces lower than the warm ball. This result:

- supports Student 1 and weakens Student 2.
- supports Student 2 and weakens Student 1.
- supports both students equally.
- is irrelevant to both students.

Take the views one at a time.

- **Student 1** blames low pressure. The pressure was restored, so the bounce should have come back. It did not: **weakened**.
- **Student 2** blames cold rubber. The rubber is still cold, and the bounce is still low: **supported**. That is the second choice.

### The trap

Choosing "supports both" or "irrelevant" without checking the maps. Ask of each view in turn: did it expect this result, expect the opposite, or say nothing?`
    },
    {
      id: 'scv2-q1',
      type: 'quiz' as const,
      question: `A granite boulder the size of a house sits alone on the floor of the Halden valley.

Scientist 1: A glacier carried the boulder here during the last ice age. Moving ice can pick up rock of any size and drop it far from its source when the ice melts. The boulder came from the granite mountains 80 km to the north, and the valley's own rock had nothing to do with it.

Scientist 2: No glacier is needed. The boulder broke off the cliff that stands above the valley and rolled to where it now sits. Frost widens cracks in a cliff face every winter until large blocks fall. The boulder is a piece of the valley's own rock.

Which finding would best support Scientist 1's view?`,
      options: [
        `The cliff above the valley is limestone, with no granite in it.`,
        `The cliff above the valley has deep cracks widened by frost.`,
        `The boulder is far too heavy for people to have moved it.`,
        `The boulder sits alone on the flat floor of the valley.`
      ],
      correctAnswer: 0,
      explanation: `Scientist 1 expects the boulder to be foreign to the valley, and a limestone cliff cannot shed a granite boulder, so that finding matches Scientist 1 and contradicts Scientist 2. Frost cracks in the cliff are what Scientist 2 expects. The lone boulder on the valley floor is the shared observation, and its weight is something neither view depends on.`
    },
    {
      id: 'scv2-q2',
      type: 'quiz' as const,
      question: `Near the factories of one town, most moths of a certain species are dark gray. In the countryside, most moths of the same species are pale.

Scientist 1: Soot has darkened the tree bark near the factories. Birds easily spot pale moths resting on dark bark and eat them, so dark moths live longer and leave more offspring. Wing color is inherited from the parents and is not changed by what a moth eats.

Scientist 2: Wing color is not inherited. Caterpillars near the factories eat leaves coated in soot, and chemicals in the soot cause the adult moth to develop dark wings. Any caterpillar raised on clean leaves will become a pale moth, whatever color its parents were.

Which finding would most weaken Scientist 2's view?`,
      options: [
        `Leaves near the factories carry more soot than leaves in the countryside.`,
        `Dark moths are far more common near the factories than in the countryside.`,
        `Caterpillars from dark parents, fed only clean leaves, became dark moths.`,
        `Birds near the factories catch more pale moths than dark moths.`
      ],
      correctAnswer: 2,
      explanation: `Scientist 2 says any caterpillar raised on clean leaves becomes pale, so dark moths from clean leaves contradict that claim directly. Sooty leaves near the factories are what Scientist 2 needs, so that finding supports the view. Dark moths being common near the factories is the shared observation, and birds catching pale moths supports Scientist 1 without contradicting anything Scientist 2 says.`
    },
    {
      id: 'scv2-butnot',
      type: 'text' as const,
      content: `### "Supports X but not Y"

This stem has **two halves**, and the right finding passes both: X expects it **and** Y cannot explain it. Three kinds of wrong choice keep appearing:

- the **shared observation** (fits both, so it separates nothing),
- a finding that supports **Y** (the views swapped),
- a finding **no view mentions**.

### Three or more views

"This result is consistent with the explanations of which students?" Test the result against **each view in turn** and mark yes or no. Only a contradiction earns a no.

### Worked example

> A field's soil has become more acidic over 20 years.
>
> **Student 1:** Acid rain from a power plant upwind is the cause.
>
> **Student 2:** The farmer's nitrogen fertilizer is the cause.
>
> **Student 3:** Needles blowing in from a new pine plantation next door are the cause.

Which finding would support Student 1 but not Student 2?

- The field's soil is more acidic than it was 20 years ago.
- The soil is most acidic where the most fertilizer is spread.
- Unfertilized land nearby, under the same rain, has also become acidic.
- The field grows less wheat than it once did.

The first choice is the shared observation. The second supports Student 2. The fourth is something no view mentions. The third passes both halves: the rain explains it, and fertilizer cannot, since none was used there.

**A second question.** A meadow beside the field gets the same rain and the same pine needles but no fertilizer, and its soil has not changed. Which students is this consistent with?

- Student 1: same rain, no acid. **No.**
- Student 2: no fertilizer, no acid. **Yes.**
- Student 3: same needles, no acid. **No.** The answer is Student 2 only.

### The trap

Stopping after the first half. Many wrong choices support X but fit Y just as well.`
    },
    {
      id: 'scv2-q3',
      type: 'quiz' as const,
      question: `Lake Orrin has lost half of its area since 1990.

Scientist 1: The climate of the basin has become drier. Less rain and snow fall on the surrounding hills than before 1990, so the two rivers that feed the lake carry less water into it. The lake would have shrunk even if no one lived in the basin.

Scientist 2: Rain and snowfall have not changed. Since 1990, farms have taken more and more water out of the two rivers to irrigate crops, so less of the rivers' water reaches the lake. If the farms stopped taking water, the lake would refill.

Which finding would support Scientist 2's view but not Scientist 1's view?`,
      options: [
        `Old maps show that the lake's shoreline has retreated since 1990.`,
        `Rain gauges in the hills record 30% less rain now than in 1990.`,
        `The lake's water has become too salty for most kinds of fish.`,
        `Above the farms the rivers are as full as in 1990; below, they are low.`
      ],
      correctAnswer: 3,
      explanation: `Rivers that are full above the farms and low below them show that the water is being lost at the farms, as Scientist 2 says, and that the hills still supply as much water as in 1990, which contradicts Scientist 1. The retreating shoreline is the shared observation, so it fits both views. Less rain in the hills supports Scientist 1 instead, and neither scientist says anything about salt.`
    },
    {
      id: 'scv2-q4',
      type: 'quiz' as const,
      question: `A pendulum set swinging in a classroom swings through a smaller and smaller arc and stops after about 10 minutes.

Student 1: The moving weight has to push air out of its way on every swing. Pushing the air takes energy from the pendulum, and that alone explains why it stops. In a space with no air, it would keep swinging far longer.

Student 2: Air has almost no effect. The string rubs against the hook it hangs from on every swing, and that rubbing turns the pendulum's energy into heat. With a smoother pivot, the pendulum would swing far longer, in air or without it.

Student 3: Air has almost no effect. The string stretches slightly and springs back on every swing, and the stretching turns the pendulum's energy into heat inside the string. With a stiff wire that cannot stretch in place of the string, the pendulum would swing far longer.

The same pendulum was placed in a chamber from which the air had been pumped out. It again stopped after about 10 minutes. This result is consistent with the explanation(s) of:`,
      options: [
        `Student 1 only`,
        `Student 2 only`,
        `Students 2 and 3 only`,
        `Students 1, 2, and 3`
      ],
      correctAnswer: 2,
      explanation: `Test each view in turn. Student 1 expects a far longer swing with no air, so an unchanged 10 minutes is a no. Students 2 and 3 both say air has almost no effect, and the hook and the string were not changed, so the result fits both. Choosing Student 2 alone drops a view the result does not contradict, and including Student 1 ignores the contradiction.`
    }
  ]
}
