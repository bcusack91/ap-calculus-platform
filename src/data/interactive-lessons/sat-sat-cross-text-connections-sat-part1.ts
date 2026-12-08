export const satCrossTextConnectionsPart1Data = {
  topicSlug: 'sat-cross-text-connections',
  sections: [
    {
      id: 'ctc1-intro',
      type: 'text' as const,
      content: `# Cross-Text Connections

**Part 1 of 7 — Meet the Paired Texts**

Each question gives **two short texts on one topic**, labeled **Text 1** and **Text 2**, and asks how they relate. The most common stem is the **response question**:

> Based on the texts, how would the author of Text 2 most likely respond to [a claim] in Text 1?

Other stems ask what both authors would agree on, or how their views differ. Those come later.

### One Line per Text

After each text, say one line: **who** claims **what**, based on **what**? Then ask: *what does Text 2 do with Text 1's claim?*

### Worked Example

> **Text 1:** City planners often assume that widening a crowded highway will shorten commutes. More lanes, the reasoning goes, give the same cars more room.
>
> **Text 2:** Researcher Talia Brenner tracked twelve highways that had been widened. Within five years, most had filled up again and commutes were as long as before, because the faster road drew drivers who had used other routes or stayed home.

**Question:** Based on the texts, how would Brenner (Text 2) most likely respond to the assumption described in Text 1?

- **Text 1:** more lanes shorten commutes, since the same cars get more room.
- **Text 2:** widened highways filled up again, because new drivers came.
- **So:** Text 2 shows that "the same cars" is the weak spot.

| Choice | Verdict |
|---|---|
| By noting that a wider highway tends to draw added drivers, which erases the gain | **Correct** |
| By agreeing that added lanes give the same number of cars more room to move | Full agreement; ignores her finding |
| By arguing that widening a highway makes commutes far longer than before | Too strong: "as long as before" |
| By urging planners to build rail lines instead of widening any highways | A plan she never proposes |`,
    },
    {
      id: 'ctc1-quiz',
      type: 'multiple-choice' as const,
      content: '**Practice: One Line per Text**',
      exercise: {
        questions: [
          {
            question: `Text 1: Many teachers assign homework every night on the theory that daily practice helps students remember what they learned in class. Without regular review, the reasoning goes, lessons fade within days.

Text 2: Psychologist Dana Reyes compared classes that received nightly homework with classes that received the same total amount of practice spread over fewer, longer assignments. Both groups remembered the material equally well a month later, suggesting that the total amount of practice matters more than whether it happens every day.

Based on the texts, how would Reyes (Text 2) most likely respond to the reasoning described in Text 1?`,
            options: [
              `By arguing that homework does nothing to help students remember what they learned in class`,
              `By claiming that longer assignments help students remember far more than nightly ones do`,
              `By agreeing that practice aids memory but doubting that it needs to happen every night`,
              `By agreeing that nightly homework is the best way to keep lessons from fading within days`,
            ],
            correctAnswer: 2,
            explanation: `Reyes's study found that both groups remembered the material equally well, so she accepts that practice matters while questioning the "every night" part of Text 1's reasoning. Saying homework "does nothing" contradicts her finding that practice works. Longer assignments did not do better, only equally well. Full agreement with nightly homework ignores her conclusion.`,
          },
          {
            question: `Text 1: Many art critics of the nineteenth century dismissed photography as a mechanical process. A camera, they argued, simply records whatever is in front of it and leaves no room for an artist's judgment.

Text 2: Photographer Julia Margaret Cameron deliberately softened the focus of her portraits, chose dim light, and staged scenes with costumes and careful poses. Her images show that a photograph can reflect decisions as personal as any painter's brushwork.

Based on the texts, how would the author of Text 2 most likely respond to the critics discussed in Text 1?`,
            options: [
              `By agreeing that photography leaves little room for an artist's own judgment`,
              `By arguing that Cameron's work shows photography can involve artistic choice`,
              `By claiming that painters in the nineteenth century relied heavily on photographs`,
              `By insisting that a camera records scenes more accurately than any painting can`,
            ],
            correctAnswer: 1,
            explanation: `The critics claim photography leaves no room for judgment, and Text 2 uses Cameron's deliberate choices (focus, light, staging) to show the opposite. Agreeing with the critics contradicts Text 2. Painters' use of photographs is never discussed, and accuracy is the critics' point about recording, not something Text 2 argues.`,
          },
        ],
      },
    },
    {
      id: 'ctc1-text2',
      type: 'text' as const,
      content: `## Naming the Relationship

Most pairs are **not** total agreement or total rejection. Text 2 usually does one of these with Text 1's claim:

- **extends** it: accepts the claim and adds to it
- **qualifies** it: accepts part, but limits where or when it holds
- **offers another explanation**: accepts the facts, explains them differently
- **questions the evidence**: doubts that the evidence supports the claim
- **rejects** it: says the claim is simply wrong (the rarest)

### Worked Example

> **Text 1:** For decades, nutrition guidelines warned that eggs raise blood cholesterol and should be eaten sparingly. The reasoning was simple: eggs are rich in cholesterol, so eating them must raise the cholesterol in a person's blood.
>
> **Text 2:** Later studies found that for most people, cholesterol in food has only a modest effect on blood cholesterol, because the liver makes less of its own when more arrives from the diet. Saturated fat, these studies suggest, has a larger effect.

**Question:** Based on the texts, how would the author of Text 2 most likely respond to the reasoning in Text 1?

**Relationship:** Text 2 **questions the evidence**. The fact about eggs stands; the "so" does not.

| Choice | Verdict |
|---|---|
| By noting that the reasoning overlooks how the liver adjusts its own output | **Correct** |
| By denying that eggs contain enough cholesterol to matter in most diets | Text 2 never disputes this fact |
| By agreeing that most people should eat eggs sparingly for their health | Text 2 undercuts the warning |
| By arguing that saturated fat has no real effect on blood cholesterol | Reversed: it has a **larger** effect |

**Pattern:** Text 2 usually accepts Text 1's facts and challenges the **step from facts to conclusion**.`,
    },
    {
      id: 'ctc1-quiz2',
      type: 'multiple-choice' as const,
      content: '**Practice: Name the Relationship**',
      exercise: {
        questions: [
          {
            question: `Text 1: Some economists argue that raising the minimum wage costs jobs. If workers become more expensive, they reason, employers will hire fewer of them.

Text 2: When economists David Card and Alan Krueger compared fast-food restaurants in New Jersey, which raised its minimum wage in 1992, with restaurants in neighboring Pennsylvania, which did not, they found no drop in employment in New Jersey. Their study suggests that the link between higher wages and fewer jobs is not as automatic as often assumed.

Based on the texts, how would Card and Krueger (Text 2) most likely respond to the argument in Text 1?`,
            options: [
              `By agreeing that higher wages always lead employers to hire fewer workers than before`,
              `By arguing that restaurants in Pennsylvania should have raised their wages in 1992`,
              `By claiming that a higher minimum wage always increases the number of jobs available`,
              `By citing evidence that a higher minimum wage need not reduce the number of jobs`,
            ],
            correctAnswer: 3,
            explanation: `Card and Krueger found no drop in employment after New Jersey's increase, so they would point to that evidence to show that higher wages do not automatically cost jobs. They challenge the argument rather than agreeing with it. They make no recommendation for Pennsylvania, and "always increases" overstates a finding of no drop.`,
          },
          {
            question: `Text 1: Some city officials argue that free public transit would draw drivers out of their cars and reduce traffic.

Text 2: When Tallinn, Estonia, made its buses and trams free for residents in 2013, ridership rose. But many of the new riders had previously walked or cycled rather than driven, and car traffic in the city fell only slightly.

Based on the texts, how would the author of Text 2 most likely respond to the officials' argument in Text 1?`,
            options: [
              `By noting that free transit may draw riders who were not driving anyway`,
              `By arguing that free transit caused car traffic in Tallinn to rise after 2013`,
              `By agreeing that free transit is the most effective way to reduce city traffic`,
              `By claiming that ridership in Tallinn fell after the city made its buses free`,
            ],
            correctAnswer: 0,
            explanation: `Text 2 reports that many new riders came from walking and cycling, so traffic fell only slightly; the officials' argument assumes the riders would come from cars. Car traffic fell rather than rose, nothing ranks free transit as most effective, and ridership rose rather than fell.`,
          },
        ],
      },
    },
    {
      id: 'ctc1-summary',
      type: 'text' as const,
      content: `## Part 1 Summary

| Idea | Key Rule |
|---|---|
| One line per text | Who claims what, based on what |
| Relationships | Extend, qualify, another explanation, question the evidence, reject |
| Most common | Text 2 accepts the facts and challenges the conclusion |`,
    },
  ],
}
