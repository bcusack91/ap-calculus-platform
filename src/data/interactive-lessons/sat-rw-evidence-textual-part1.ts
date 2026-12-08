export const satRwEvidenceTextualPart1Data = {
  topicSlug: 'sat-evidence-textual',
  sections: [
    {
      id: 'et1-claim',
      type: 'text' as const,
      content: `# Command of Evidence: Textual

**Part 1 of 3 — Pin Down the Claim, Then Test Each Option**

These questions state a claim or hypothesis, then ask which option would support, weaken, or illustrate it. The answer is not in the text. You judge four new statements against one claim.

### Step 1: Pin down the claim

Before reading any option, restate the claim in three pieces:

- **Who or what** is it about?
- **What** is said to happen, or to cause what?
- **Which direction**: more or less, faster or slower, sooner or later?

Then ask of each option: **if this were true, would the claim be more likely to be right?**

### Worked example: a science hypothesis

> Evening primrose flowers are pollinated by bees. Botanist Amara Okafor hypothesizes that the flowers respond to the sound of a nearby bee by quickly making their nectar sweeter.
>
> Which finding, if true, would most directly support Okafor's hypothesis?

- Bees visit evening primroses more often than they visit other flowers in the same field.
- Flowers with sweeter nectar receive more bee visits than flowers with weaker nectar.
- Flowers played a recording of bee wingbeats had sweeter nectar three minutes later than flowers kept in silence.
- Flowers played a recording of bee wingbeats had nectar no sweeter than flowers kept in silence.

### Testing the four options

The claim: **primrose flowers** (who) make nectar **sweeter** (direction) **in response to bee sound** (what causes what).

| Option | Verdict |
|---|---|
| Bees visit primroses more often | Wrong variable: nothing about sound or sweetness |
| Sweeter nectar, more visits | What happens after nectar is sweet, not what makes it sweet |
| Bee sound, then sweeter nectar | Matches every piece. **Answer** |
| Bee sound, nectar no sweeter | Wrong direction: this would weaken the claim |`
    },
    {
      id: 'et1-q1',
      type: 'quiz' as const,
      question: `Some plants that grow high on mountains have leaves covered in dense hairs. Botanist Farah Siddiqui hypothesizes that the hairs protect the leaves on cold nights by trapping a layer of still air that slows the loss of heat.

Which finding, if true, would most directly support Siddiqui's hypothesis?`,
      options: [
        `Plants of the species that grow at higher elevations are shorter than plants that grow lower down.`,
        `Hairy leaves lost less water on hot afternoons than leaves from which the hairs had been removed.`,
        `Leaves from which the hairs had been removed cooled faster at night than hairy leaves on the same plants.`,
        `Leaves from which the hairs had been removed cooled at the same rate at night as hairy leaves did.`
      ],
      correctAnswer: 2,
      explanation: `The hypothesis says the hairs slow heat loss at night, so leaves without hairs should cool faster, and that is what this finding shows. The finding about water loss on hot afternoons is about a different benefit, and the finding about plant height does not involve hairs at all. Equal cooling rates would weaken the hypothesis.`
    },
    {
      id: 'et1-q2',
      type: 'quiz' as const,
      question: `Seagrass meadows are known to reduce erosion along the shores behind them. Ecologist Mei Tanaka hypothesizes that the meadows do this mainly because their blades slow incoming waves, and not because their roots hold the seabed sediment in place.

Which finding, if true, would most directly support Tanaka's hypothesis?`,
      options: [
        `Mats of artificial blades with no roots, fixed to a bare seabed, reduced erosion almost as much as real meadows did.`,
        `Shores behind seagrass meadows eroded more slowly over ten years than shores behind bare seabed did.`,
        `Meadows whose blades had been cut short but whose roots were left intact reduced erosion as much as uncut meadows did.`,
        `The roots of the seagrass species in the study reach about twenty centimeters down into the seabed sediment.`
      ],
      correctAnswer: 0,
      explanation: `The hypothesis chooses blades over roots, so the best evidence separates the two: blades with no roots still protect the shore. The ten-year comparison only shows that meadows reduce erosion, which the text already grants. Protection that remains when the blades are cut short points to the roots, the explanation Tanaka rejects, and root depth alone shows nothing about erosion.`
    },
    {
      id: 'et1-because',
      type: 'text' as const,
      content: `### Claims with a "because"

Many claims in social science and history have two parts: a **result** and a **reason** for it. A finding that shows only the result is half an answer, because the text has usually granted the result already. The best option shows the reason at work.

### Worked example: a social science claim

> Residents of streets with little car traffic tend to know more of their neighbors than residents of busy streets do. Sociologist Marcus Bell claims that this is because quiet streets let people spend time in front of their homes, where they meet one another.
>
> Which finding, if true, would most directly support Bell's claim?

- Residents of quiet streets have lived in their homes longer, on average, than residents of busy streets.
- Residents of busy streets are more likely to say that noise is a problem where they live.
- After one busy street was closed to through traffic, its residents spent more time out front and named more neighbors they knew.
- Homes on quiet streets sell for higher prices than similar homes on busy streets nearby.

### Testing the four options

Result: people on quiet streets know more neighbors. Reason: they spend time out front.

- **Closed to through traffic.** Traffic falls, time out front rises, and known neighbors rise, all on the same street. This shows the reason at work. **Answer.**
- **Lived there longer.** This gives a different reason for the same result. A rival reason weakens Bell's claim.
- **Noise complaints** and **home prices.** Both compare quiet and busy streets, so they feel relevant, but neither measures knowing neighbors or time out front.`
    },
    {
      id: 'et1-q3',
      type: 'quiz' as const,
      question: `Psychologist Kwame Mensah studies how people keep promises they make to themselves. He claims that people stick to a savings goal longer when they have told another person about the goal than when they have kept it private.

Which finding, if true, would most directly support Mensah's claim?`,
      options: [
        `Participants who set large savings goals saved more in total than participants who set small ones.`,
        `Participants who told a friend their goal kept saving twice as long, on average, as those who told no one.`,
        `Most participants in the study agreed that saving money regularly is important to them.`,
        `Participants who told a friend their goal gave up saving sooner, on average, than those who told no one.`
      ],
      correctAnswer: 1,
      explanation: `The claim compares two groups, those who told someone and those who did not, and predicts that the first group keeps saving longer. The finding that they kept saving twice as long matches that comparison and direction. The size of the goal is a different variable, agreement that saving is important compares no groups, and giving up sooner is the opposite of what Mensah predicts.`
    },
    {
      id: 'et1-q4',
      type: 'quiz' as const,
      question: `Literacy rose quickly in one mountain region during the 1850s. Many historians credit the schools that opened there in that decade. Historian Elena Markovic claims instead that the main cause was a new postal route: residents learned to read, she argues, so that they could exchange letters with relatives who had emigrated.

Which finding, if true, would most directly support Markovic's claim?`,
      options: [
        `By 1860 the region had twelve schools, where ten years earlier it had had only one.`,
        `The postal route mostly carried newspapers, which were bought by merchants in the largest town.`,
        `Thousands of the region's residents emigrated during the 1850s, most of them to cities overseas.`,
        `Literacy rose fastest in villages on the postal route, including villages that had no school.`
      ],
      correctAnswer: 3,
      explanation: `Markovic credits the postal route and not the schools, so the strongest finding ties the rise in literacy to the route even where no school existed. The growth in schools supports the explanation she rejects. Emigration is background her argument needs but does not show why people learned to read, and a route that mostly carried merchants' newspapers would cut against her point about letters.`
    }
  ]
}
