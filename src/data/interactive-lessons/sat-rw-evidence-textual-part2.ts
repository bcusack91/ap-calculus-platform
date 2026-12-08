export const satRwEvidenceTextualPart2Data = {
  topicSlug: 'sat-evidence-textual',
  sections: [
    {
      id: 'et2-weaken',
      type: 'text' as const,
      content: `# Command of Evidence: Textual

**Part 2 of 3 — Weaken Items and Rival Explanations**

Some stems ask which finding would most directly **weaken** or **undermine** a claim. Pin down the claim as before. The test flips: **if this were true, would the claim be less likely to be right?**

### What a weakening finding looks like

- **The opposite result:** the claim predicts more; the finding shows less, or no difference.
- **The effect without the cause:** the result appears where the claimed cause is missing.
- **A missing requirement:** something the claim needs turns out not to be there.

The most tempting wrong option is the one that **supports** the claim. Check the verb in the stem before you choose.

### Worked example: weaken a hypothesis

> A plant-eating dinosaur had a row of broad, thin bony plates along its back. Paleontologist Ji-woo Han hypothesizes that the plates served mainly to shed body heat: warm blood flowing through the plates would have cooled in the air before returning to the body.
>
> Which finding, if true, would most directly weaken Han's hypothesis?

- Scans of the plates show a dense network of channels of the kind that carry blood vessels.
- Scans of the plates show solid bone with almost no channels of the kind that carry blood vessels.
- The plates of adult animals were larger than the plates of young animals of the same species.
- A different dinosaur species had a tall sail on its back that may have been used for display.

### Testing the four options

Han's idea needs blood to flow through the plates.

- **Almost no channels.** Without blood vessels, the plates could not carry warm blood to the air. The requirement is missing. **Answer.**
- **Dense network of channels.** What Han would expect. It supports: wrong direction.
- **Larger plates in adults.** Neither helps nor hurts the claim. An option that does nothing is not a weakener.
- **A different species.** Wrong group.`
    },
    {
      id: 'et2-q1',
      type: 'quiz' as const,
      question: `A species of cave cricket leaves its cave at dusk to feed and returns before dawn. Researchers hypothesize that the crickets find their way back by following scent trails that they lay down on the way out.

Which finding, if true, would most directly weaken the researchers' hypothesis?`,
      options: [
        `Crickets whose outbound trails were washed away with water took far longer to return than other crickets did.`,
        `A beetle species that lives in the same caves finds its way back by the position of the moon.`,
        `Crickets carried in closed jars to places they had never walked returned as quickly as other crickets did.`,
        `The crickets travel farther from the cave on warm nights than they do on cold nights.`
      ],
      correctAnswer: 2,
      explanation: `Crickets carried in jars laid no trail, so if they still return quickly, a scent trail cannot be what guides them. Crickets getting lost when trails are washed away is what the hypothesis predicts, so that finding supports it. The beetle finding is about a different species, and distance traveled on warm nights says nothing about how the crickets find their way.`
    },
    {
      id: 'et2-q2',
      type: 'quiz' as const,
      question: `A line of large boulders lies on a coastal plain well above the reach of ordinary waves. Geologist Ingrid Halvorsen hypothesizes that all of the boulders were carried there by a single tsunami about 900 years ago, and not one by one by storms over a long period.

Which finding, if true, would most directly undermine Halvorsen's hypothesis?`,
      options: [
        `A layer of sea sand dated to about 900 years ago lies directly beneath every boulder in the line.`,
        `Dating of the boulders' surfaces shows that they came to rest at many different times over 3,000 years.`,
        `The boulders are made of a kind of rock that is also found on the seabed just off the coast.`,
        `The strongest storms recorded in the region have moved stones no larger than a person's fist.`
      ],
      correctAnswer: 1,
      explanation: `The hypothesis says one event placed all the boulders at one time, so boulders that arrived at many different times over 3,000 years contradict it. A sand layer of the same age under every boulder supports a single event, and storms too weak to move boulders removes the rival explanation, which also helps Halvorsen. Rock from the seabed fits a tsunami and storms equally well, so it does not decide between them.`
    },
    {
      id: 'et2-rival',
      type: 'text' as const,
      content: `### Rival explanations

Many claims say that one thing **caused** another. The strongest weakener is often a **rival explanation**: a finding that the same result also appeared where the change was never made.

### Worked example: undermine a cause claim

> In 2022 a high school moved its start time from 7:30 to 8:30. That year, average grades in first-period classes rose. The principal claims that the later start caused the improvement by letting students arrive better rested.
>
> Which finding, if true, would most directly undermine the principal's claim?

- Students at the school reported sleeping about forty minutes longer on school nights in 2022 than in 2021.
- Grades in the school's afternoon classes were about the same in 2022 as they had been in 2021.
- Teachers at the school said that they preferred the later start time to the earlier one.
- First-period grades rose by the same amount in 2022 at nearby schools that kept a 7:30 start.

### Testing the four options

Cause: later start. Result: higher first-period grades.

- **Same rise at schools that kept 7:30.** The result appeared without the cause, so something else probably raised grades everywhere. **Answer.**
- **Forty minutes more sleep.** The principal's own reasoning. It supports the claim.
- **Afternoon grades unchanged.** If anything this fits the claim: only the early classes changed.
- **Teachers preferred it.** Wrong group and wrong variable: teachers' opinions, not students' grades.

### Three near misses

Wrong options are usually on the topic but miss the claim in one of three ways:

| Near miss | What it looks like |
|---|---|
| Wrong group | Another species, age group or town |
| Wrong variable | Measures something the claim never mentions |
| Wrong direction | Supports when the stem says weaken, or the reverse |`
    },
    {
      id: 'et2-q3',
      type: 'quiz' as const,
      question: `In April a city added benches and planters to a downtown plaza. By July, cafes beside the plaza reported more customers than they had had in April. City planner Luis Ortega claims that the redesign of the plaza brought the cafes their new customers.

Which finding, if true, would most directly weaken Ortega's claim?`,
      options: [
        `Cafes in parts of the city with no redesign gained customers at the same rate from April to July.`,
        `Cafes beside the plaza gained more customers than cafes that are several blocks away from it.`,
        `The benches and planters cost the city less than the amount that had been set aside for them.`,
        `Most people who were surveyed in the plaza in July said that they liked the new benches.`
      ],
      correctAnswer: 0,
      explanation: `If cafes far from any redesign gained customers at the same rate, then something else, such as warmer weather, probably explains the increase, and the redesign is not needed to account for it. Cafes beside the plaza gaining more than distant cafes would support Ortega. The cost of the benches and visitors' opinions of them are about the wrong variable, since neither concerns cafe customers.`
    },
    {
      id: 'et2-q4',
      type: 'quiz' as const,
      question: `Teenagers who use screens in the hour before bed tend to fall asleep later. Sleep researcher Hana Kobayashi hypothesizes that the cause is the screen's light, which delays the body's release of the sleep hormone melatonin, and not the content on the screen, which might simply keep viewers alert.

Which finding, if true, would most directly support Kobayashi's hypothesis?`,
      options: [
        `Adults who used screens in the hour before bed fell asleep later than adults who did not use screens.`,
        `Teenagers who used screens before bed had lower grades, on average, than teenagers who did not.`,
        `Teenagers who watched exciting videos fell asleep later than teenagers who watched calm videos on the same screens.`,
        `Teenagers who read a story on a lit screen fell asleep later than teenagers who read the same story on paper.`
      ],
      correctAnswer: 3,
      explanation: `Kobayashi blames the light and not the content, so the best test holds the content the same and changes only the light: one story, on a screen or on paper. The exciting-versus-calm comparison holds the screen the same and changes the content, so it supports the explanation she rejects. The finding about adults is about the wrong group, and the finding about grades is about the wrong variable.`
    }
  ]
}
