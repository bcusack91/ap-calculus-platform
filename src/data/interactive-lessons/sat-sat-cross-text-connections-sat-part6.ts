export const satCrossTextConnectionsPart6Data = {
  topicSlug: 'sat-cross-text-connections',
  sections: [
    {
      id: 'ctc6-intro',
      type: 'text' as const,
      content: `# Cross-Text Traps

**Part 6 of 7 — Why Wrong Choices Look Right**

Most wrong answers use the right **topic** and get the **relationship** wrong. Four traps distort what an author would say:

| Trap | How to catch it |
|---|---|
| **Too strong**: doubt becomes total rejection | Did the author deny the claim, or only limit it? |
| **Full agreement**: skips where Text 2 parts ways | Find Text 2's "but," "however," "cautions" |
| **Invented recommendation**: a policy no text proposes | Look for "should" in the texts |
| **True but not responsive**: a fact, not an answer | Is it a *response to the target*? |

**The closest call:** one choice says the author finds a claim **false**; another says it **may not hold** in every case. If the text says "only for," "may," or "little evidence," the limited version is right.

### Worked Example

> **Text 1:** Many teachers believe that students learn best when lessons match their personal "learning style," such as visual or auditory.
>
> **Text 2:** In controlled studies, students taught in their preferred style did no better than students taught in other styles. Psychologist Harold Pashler and his colleagues concluded that there is little evidence to support matching instruction to learning styles, though students do have genuine preferences about how they learn.

**Question:** Based on the texts, how would Pashler (Text 2) most likely respond to the belief described in Text 1?

| Choice | Label |
|---|---|
| By noting that students have preferences but that matching lessons to them has not been shown to help | **Correct** |
| By claiming that students have no real preferences of any kind about how they are taught | Too strong: preferences are "genuine" |
| By agreeing that students learn the most when lessons are matched to their learning styles | Full agreement |
| By pointing out that the studies compared students who were taught in different styles | True but not responsive |`,
    },
    {
      id: 'ctc6-quiz',
      type: 'multiple-choice' as const,
      content: '**Practice: Keep the Balance**',
      exercise: {
        questions: [
          {
            question: `Text 1: Economist Nora Feld argues that tariffs on imported steel protect domestic jobs. When imports become more expensive, she notes, buyers turn to steel made at home, and steel mills hire more workers.

Text 2: Studies of past steel tariffs found that while steel mills did add some jobs, companies that use steel, such as automakers and appliance makers, paid more for it and cut more jobs than the mills added.

Based on the texts, how would the author of Text 2 most likely respond to Feld's argument in Text 1?`,
            options: [
              `By granting that tariffs can add mill jobs but arguing that they cost more jobs elsewhere`,
              `By agreeing that tariffs increase total employment by encouraging buyers to choose domestic steel`,
              `By arguing that tariffs on imported steel cause steel mills to lay off their workers`,
              `By claiming that automakers stopped buying steel once tariffs made imports more expensive`,
            ],
            correctAnswer: 0,
            explanation: `Text 2 accepts that mills "did add some jobs" but finds that steel-using companies cut more jobs than the mills added. Agreeing that total employment rises contradicts that finding. The mills hired rather than laid off workers, and the automakers paid more for steel rather than stopping their purchases.`,
          },
          {
            question: `Text 1: Because octopuses can solve puzzles and open jars, researcher Clara Duarte argues that they are among the most intelligent invertebrates.

Text 2: Biologist Ethan Rourke cautions that puzzle-solving in the laboratory may reflect the animals' curiosity and dexterity as much as their reasoning. He does not deny that octopuses are clever; he argues that tests designed for mammals may not measure what researchers think they measure.

Based on the texts, how would Rourke (Text 2) most likely respond to Duarte's argument in Text 1?`,
            options: [
              `By insisting that octopuses are not intelligent and cannot actually solve puzzles`,
              `By agreeing that puzzle-solving tests prove octopuses are smarter than mammals`,
              `By arguing that octopuses should no longer be studied in laboratory settings`,
              `By questioning whether the puzzle evidence she cites really measures intelligence`,
            ],
            correctAnswer: 3,
            explanation: `Rourke doubts that puzzle-solving measures reasoning rather than curiosity and dexterity, so he questions the evidence behind Duarte's argument. He explicitly does not deny that octopuses are clever (too strong), he doubts the tests rather than treating them as proof, and he never says laboratory research should stop.`,
          },
        ],
      },
    },
    {
      id: 'ctc6-text2',
      type: 'text' as const,
      content: `## Traps of Aim

| Trap | How to catch it |
|---|---|
| **Wrong direction**: gives the view of the author being responded to | Underline who responds in the stem |
| **Swapped authors**: hands one author's point to the other | Check each claim against its own text |
| **Wrong point of contact**: answers a part the stem did not name | Reread the exact target |

The stem "what would the author of Text 2 most likely say about [X in Text 1]?" works like a response stem: one author, one target.

### Worked Example

> **Text 1:** Archivist Lena Hoyt argues that libraries should scan their oldest newspapers and then discard the fragile originals, which crumble a little more each time they are handled. A digital image, she notes, can be read by thousands of people without wear.
>
> **Text 2:** Conservator Amir Nasser agrees that scanning protects fragile papers from handling. But early scans, he points out, were often made in black and white at low resolution, losing color illustrations and fine print that the originals still preserve.

**Question:** Based on the texts, what would Nasser (Text 2) most likely say about Hoyt's proposal to discard the original newspapers?

**Who responds?** Nasser. **Target?** Discarding the originals, not scanning them.

| Choice | Label |
|---|---|
| That discarding them would give up details the scans may have failed to capture | **Correct** |
| That a scanned page can be read by thousands of people without any wear | Wrong direction: Hoyt's own point |
| That handling does far less damage to old newspapers than she assumes | Wrong point of contact; he accepts this |
| That libraries should stop scanning newspapers until scanners improve | Too strong: he supports scanning |`,
    },
    {
      id: 'ctc6-quiz2',
      type: 'multiple-choice' as const,
      content: '**Practice: Check the Aim**',
      exercise: {
        questions: [
          {
            question: `Text 1: Historian Martin Vogel argues that the diet of ordinary people in medieval Europe was dull and meager, consisting mostly of bread and a thin vegetable stew.

Text 2: Records from the kitchens of several fourteenth-century English manors show that laborers who worked the harvest were fed meat, fish, cheese, and ale. Historian Jane Hardy cautions, however, that harvest workers were fed generously to keep them working and may not represent what peasants ate the rest of the year.

Based on the texts, how would Hardy (Text 2) most likely respond to Vogel's argument in Text 1?`,
            options: [
              `By arguing that the manor records disprove it, since the laborers there ate meat and fish`,
              `By suggesting that the manor records alone may not be enough to overturn it`,
              `By agreeing that ordinary people ate only bread and stew during the harvest season`,
              `By claiming that English peasants ate better than peasants elsewhere in Europe`,
            ],
            correctAnswer: 1,
            explanation: `Hardy warns that the generous harvest meals may not reflect everyday eating, so she would hesitate to use the records against Vogel's view. Saying the records disprove it is exactly the overreach she cautions against. The records show meat and fish at harvest, not only bread and stew, and no comparison with other countries is made.`,
          },
          {
            question: `Text 1: Philosopher Ruth Kaplan argues that zoos can no longer be justified. Even well-designed enclosures, she writes, cannot give animals the range and choices they would have in the wild.

Text 2: Conservation biologist Tariq Rahimi points out that several species, including the California condor, survived only because zoos bred them in captivity and released their offspring. For such species, he argues, the alternative to a zoo was not the wild but extinction.

Based on the texts, how would Rahimi (Text 2) most likely respond to Kaplan's argument in Text 1?`,
            options: [
              `By agreeing that enclosures cannot match life in the wild and that zoos should therefore close`,
              `By claiming that zoo enclosures now give animals more range and choice than the wild does`,
              `By arguing that, for some species, comparing zoos with the wild overlooks the real alternative`,
              `By suggesting that the California condor no longer needs to be bred in captivity by zoos`,
            ],
            correctAnswer: 2,
            explanation: `Kaplan compares zoo life with life in the wild; Rahimi says that for species like the condor the real choice was zoo or extinction. He does not endorse closing zoos, he never claims enclosures beat the wild, and nothing in Text 2 says captive breeding of condors is no longer needed.`,
          },
        ],
      },
    },
  ],
}
