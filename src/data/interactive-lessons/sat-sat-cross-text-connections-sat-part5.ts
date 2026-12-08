export const satCrossTextConnectionsPart5Data = {
  topicSlug: 'sat-cross-text-connections',
  sections: [
    {
      id: 'ctc5-intro',
      type: 'text' as const,
      content: `# Difference and Disagreement Questions

**Part 5 of 7 — Pinning Down Where the Authors Part Ways**

"Which choice best describes a difference in how the authors of Text 1 and Text 2 view [X]?"

### The Two-Column Method

Write one phrase for each author **on the issue the stem names**. Choices come in two halves: *"Text 1 [view], while Text 2 [view]."* Each half must match its own author, and both must be about the same issue. A difference need not be a flat contradiction: the authors may stress different things, or read the same evidence in two ways.

### How Difference Choices Go Wrong

- **Swapped halves:** each author gets the other's view.
- **One bad half:** one half is accurate; the other is invented.
- **Different issues:** both halves are true, but they are not views of one thing.
- **Exaggerated:** "doubts" becomes "denies"; "some" becomes "all."

### Worked Example

> **Text 1:** Many linguists predict that English, as the dominant language of business and the internet, will gradually crowd out smaller languages, as younger speakers switch to the language that offers the most opportunity.
>
> **Text 2:** Linguist Sara Haddad notes that the internet has also given speakers of small languages new ways to connect: online dictionaries, video channels, and messaging groups now help scattered communities keep their languages in daily use.

**Question:** Which choice best describes a difference in how the authors of Text 1 and Text 2 view the internet's effect on smaller languages?

**Two columns:** Text 1, it helps English crowd them out. Text 2, it helps communities keep them in use.

| Choice | Verdict |
|---|---|
| Text 1 links the internet to the spread of a dominant language, while Text 2 notes ways it helps preserve smaller ones. | **Correct** |
| Text 1 sees the internet as a way to preserve small languages, while Text 2 sees it as a threat to their survival. | Swapped halves |
| Text 1 says English is the main language of business, while Text 2 says online dictionaries are widely used. | Different issues |
| Text 1 claims all small languages will vanish within a decade, while Text 2 claims that none of them will. | Exaggerated |`,
    },
    {
      id: 'ctc5-quiz',
      type: 'multiple-choice' as const,
      content: '**Practice: Two Columns**',
      exercise: {
        questions: [
          {
            question: `Text 1: Shakespeare's plays were written to be performed, director Ana Lucero insists, and they come fully alive only on a stage, where audiences hear the verse spoken and watch the action unfold.

Text 2: Scholar Peter Hale argues that reading Shakespeare's plays offers something performance cannot: the chance to pause over a line, reread a speech, and notice patterns of imagery that rush past in the theater.

Which choice best describes a difference in how Lucero and Hale view Shakespeare's plays?`,
            options: [
              `Lucero values them most in performance, while Hale sees special value in reading them.`,
              `Lucero prefers reading the plays, while Hale prefers watching them performed on a stage.`,
              `Lucero thinks the plays' verse is hard to follow, while Hale thinks it is easy to follow.`,
              `Lucero believes the plays were never meant to be staged, while Hale believes they were.`,
            ],
            correctAnswer: 0,
            explanation: `Lucero says the plays "come fully alive only on a stage," while Hale points to benefits of reading that performance cannot give. The reading-versus-watching choice swaps the two. Neither discusses whether the verse is easy to follow, and Lucero says the plays were written to be performed.`,
          },
          {
            question: `Text 1: Reintroducing wolves to Yellowstone National Park in 1995 set off a chain of effects, ecologist William Ripple and colleagues have argued: the wolves reduced browsing by elk, allowing willows and aspens to recover along streams.

Text 2: Other ecologists, including Matthew Kauffman, have found that aspen recovery has been patchy and slower than such accounts suggest. They argue that elk numbers declined for several reasons, including drought and hunting by people, so the wolves' role is hard to isolate.

Which choice best describes a difference in how the ecologists in Text 1 and Text 2 view the recovery of trees along Yellowstone's streams?`,
            options: [
              `Text 1 says the trees have not recovered at all, while Text 2 says they recovered quickly after 1995.`,
              `Text 1 blames drought for the recovery, while Text 2 credits the reintroduction of wolves for it.`,
              `Text 1 credits wolves with the recovery, while Text 2 says the wolves' role is hard to pin down.`,
              `Text 1 says elk numbers rose after 1995, while Text 2 says elk numbers stayed the same over time.`,
            ],
            correctAnswer: 2,
            explanation: `Ripple's group credits the wolves with letting trees recover, while Text 2 says recovery is patchy and elk declined for several reasons, making the wolves' role hard to isolate. Text 1 says the trees recovered, and Text 2 calls the recovery slow. The drought-versus-wolves choice swaps the texts and misdescribes both, and neither text says elk numbers rose or held steady.`,
          },
        ],
      },
    },
    {
      id: 'ctc5-text2',
      type: 'text' as const,
      content: `## Which Part Would Text 2 Challenge?

A second stem locates the disagreement inside Text 1: "Based on the texts, which part of [Text 1's] argument would [the author of Text 2] most likely challenge?"

An argument is a chain: **observation** (what was seen), then **inference** (what it is taken to mean), then **prediction or recommendation** (what should follow). Text 2 usually accepts the early links and breaks a later one. List Text 1's links and ask which one Text 2's evidence hits.

### Worked Example

> **Text 1:** After Dunmore lowered the speed limit on its residential streets, crashes there fell by a quarter. Council member Colm Farrow credits the new limit and argues that it should be extended to main roads, where, he says, it would cut crashes by a similar share.
>
> **Text 2:** Traffic engineer Anya Solberg agrees that slower driving has made those streets safer. But most crashes on the main roads, she notes, happen at intersections, where drivers are turning or stopping and already moving slowly. A lower limit would do little there.

**Question:** Based on the texts, which part of Farrow's argument would Solberg most likely challenge?

- **Observation:** residential crashes fell by a quarter. She accepts it.
- **Inference:** the lower limit made those streets safer. She "agrees."
- **Prediction:** the limit would cut main-road crashes by a similar share. **She challenges this.**

| Choice | Verdict |
|---|---|
| His prediction that a lower limit would cut crashes on main roads by a similar share | **Correct** |
| His report that crashes on the city's residential streets fell by about a quarter | She never questions it |
| His view that the lower speed limit has made the city's residential streets safer | She says she agrees |
| His claim that most main-road crashes involve drivers who are turning or stopping | Swapped: that point is hers |`,
    },
    {
      id: 'ctc5-quiz2',
      type: 'multiple-choice' as const,
      content: '**Practice: Which Part Is Challenged?**',
      exercise: {
        questions: [
          {
            question: `Text 1: Many companies now use personality tests in hiring, and consultant Rachel Dunn defends the practice. The tests, she argues, are cheap, quick, and objective, since every applicant answers the same questions.

Text 2: Psychologist Ian Ford points out that applicants can easily guess which answers employers want and adjust their responses. A test that every applicant takes in the same form, he notes, is not objective if applicants can shape the results.

Based on the texts, Ford would most likely challenge which aspect of Dunn's defense in Text 1?`,
            options: [
              `Her claim that the tests are cheap for the companies that use them in hiring`,
              `Her claim that the tests are quick for applicants to finish and for companies to score`,
              `Her observation that many companies now use personality tests when they hire`,
              `Her claim that the tests are objective because the questions are the same`,
            ],
            correctAnswer: 3,
            explanation: `Ford's point targets objectivity: identical questions don't make a test objective if applicants can steer their answers. He says nothing about speed or cost, and he does not dispute that many companies use the tests.`,
          },
          {
            question: `Text 1: Museum director Elise Marchand reports that after her museum dropped its admission fee, attendance doubled. She concludes that the fee had been keeping lower-income residents away, and she urges other museums to drop their fees so that their visitors will better reflect their cities.

Text 2: Sociologist Dev Rao surveyed visitors at several museums before and after they stopped charging admission. Attendance rose sharply at each one, but the income and education of the average visitor barely changed. Most of the added visits, Rao found, came from people who already attended and now came more often.

Based on the texts, which part of Marchand's argument would Rao most likely challenge?`,
            options: [
              `Her report that attendance at her museum doubled once the admission fee was dropped`,
              `Her inference that the fee had mainly been keeping lower-income residents away`,
              `Her assumption that museums can afford to operate without income from admissions`,
              `Her belief that a museum's visitors ought to reflect the city that surrounds it`,
            ],
            correctAnswer: 1,
            explanation: `Rao found that attendance rose but the income of the average visitor barely changed, because the added visits came mostly from people who already attended. That breaks Marchand's inference about who the fee had kept out. Rao's own survey shows attendance rising sharply, so he accepts her report, and he says nothing against the goal of visitors who reflect their cities. Neither text discusses whether museums can afford to drop fees.`,
          },
        ],
      },
    },
  ],
}
