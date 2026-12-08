export const satCrossTextConnectionsPart2Data = {
  topicSlug: 'sat-cross-text-connections',
  sections: [
    {
      id: 'ctc2-intro',
      type: 'text' as const,
      content: `# Mapping Each Author's Position

**Part 2 of 7 — Claim, Evidence, Scope, and the Hinge**

"Text 2 disagrees with Text 1" is never precise enough. To see **what exactly** is in dispute, map each text:

- **Claim:** what the author, or the person described, says is true
- **Evidence:** what the claim rests on
- **Scope:** how far it reaches. "Many" or "all"? "The main cause" or "one cause"? "Probably" or "certainly"?

Scope words are small, and they decide many questions.

### Worked Example: A Position Map

> **Text 1:** Fossils with feathers have convinced most paleontologists that birds descended from dinosaurs. Paleontologist Ines Moreau goes further: because feathers appear in so many dinosaur groups, she argues, the common ancestor of all dinosaurs was probably feathered.
>
> **Text 2:** Feathers have been found in several dinosaur groups, but scales are preserved in others. Paleontologist Kofi Boateng cautions that feathers may have evolved more than once, so their wide distribution does not settle what the first dinosaurs looked like.

**Question:** Based on the texts, how would Boateng (Text 2) most likely respond to Moreau's argument in Text 1?

- **Moreau:** the ancestor of all dinosaurs was probably feathered (claim), since feathers appear in many groups (evidence).
- **Boateng:** accepts the evidence; doubts the step from "widespread" to "the ancestor had them."

| Choice | Verdict |
|---|---|
| By cautioning that feathers in many groups do not show that the first dinosaurs had them | **Correct**: as narrow as the map |
| By denying that feathers have been found in more than one or two groups of dinosaurs | He accepts her evidence |
| By arguing that fossil evidence does not show that birds descended from dinosaurs | Neither scholar disputes this |
| By agreeing that the common ancestor of all dinosaurs was most likely covered in feathers | Ignores "does not settle" |`,
    },
    {
      id: 'ctc2-quiz',
      type: 'multiple-choice' as const,
      content: '**Practice: Claim, Evidence, Scope**',
      exercise: {
        questions: [
          {
            question: `Text 1: Honeybee colonies in many regions have declined sharply. Entomologist Grace Obi argues that a class of pesticides called neonicotinoids is the main cause, citing studies in which exposed bees had trouble finding their way back to the hive.

Text 2: Pesticides harm bees, researcher Tomas Weller notes, but they are only one of several pressures. Parasitic mites, viral infections spread by those mites, and a shortage of wildflowers have all been linked to colony losses, and these factors often act together.

Based on the texts, how would Weller (Text 2) most likely respond to Obi's argument in Text 1?`,
            options: [
              `He would reject the claim that pesticides have any harmful effect on bees at all.`,
              `He would argue that parasitic mites are the single main cause of the decline in colonies.`,
              `He would agree that neonicotinoids explain nearly all of the colony losses in recent years.`,
              `He would grant that pesticides harm bees but doubt that they are the main cause of decline.`,
            ],
            correctAnswer: 3,
            explanation: `The hinge is Obi's word "main": Weller accepts that pesticides harm bees but treats them as one of several pressures acting together. He says outright that pesticides harm bees, so total rejection is wrong. He does not name mites as the single cause, and agreeing that neonicotinoids explain nearly everything contradicts his view.`,
          },
          {
            question: `Text 1: Ornithologists have long assumed that songbirds learn their songs only during a brief period early in life. Once that period closes, the assumption holds, a bird's song stays fixed.

Text 2: Biologist Yuki Tanaka recorded male canaries over several years and found that they added new syllables each breeding season and dropped others. Tanaka notes, however, that canaries may be unusual, since most of the other species she studied sang the same song year after year.

Based on the texts, how would Tanaka (Text 2) most likely respond to the assumption described in Text 1?`,
            options: [
              `By arguing that it is false for most songbird species, since canaries keep changing their songs`,
              `By suggesting that it holds for many species but does not apply to all songbirds`,
              `By agreeing that it applies to canaries as well as to every other species she studied`,
              `By claiming that birds learn songs only from their parents during their first breeding season`,
            ],
            correctAnswer: 1,
            explanation: `Tanaka's canaries break the assumption, but she notes that most other species she studied kept the same song, so she would limit the assumption rather than reject it. Calling it false for most species overgeneralizes from canaries. Canaries are her counterexample, not a case that fits, and learning from parents is never discussed.`,
          },
        ],
      },
    },
    {
      id: 'ctc2-text2',
      type: 'text' as const,
      content: `## Find the Hinge

The **hinge** is the one part of Text 1 that Text 2 bears on. Text 2 rarely calls Text 1's data false. It usually targets:

- the **interpretation**: "the data do not show what Text 1 thinks"
- the **cause**: "something else could explain the pattern"
- the **scope**: "true here, but not shown everywhere"
- the **recommendation**: "that plan has a cost or limit Text 1 leaves out"

On the hardest questions no author is named, Text 2 never mentions Text 1, and the stem quotes the exact claim to work on. The method is the same.

### Worked Example

> **Text 1:** A tutoring program that pairs ninth graders with college students raised math scores by eight points at the two schools that tried it. Districts everywhere, its sponsors say, could expect similar gains.
>
> **Text 2:** Both pilot schools sit within walking distance of a large university, and their tutors were mathematics majors who returned every week for a year. A district with no campus nearby would be recruiting from a different pool. The eight points are real; what produced them may not travel.

**Question:** Based on the texts, how would the author of Text 2 most likely respond to the claim in Text 1 that districts everywhere could expect similar gains?

**Hinge:** scope. Text 2 calls the eight points "real" and doubts the step to "everywhere," because the pilot's tutors were unusual.

| Choice | Verdict |
|---|---|
| By accepting the gains but doubting that districts without such tutors would match them | **Correct**: names the hinge |
| By disputing that math scores at the two pilot schools really rose by eight points | Text 2 accepts the data |
| By arguing that volunteer tutors end up costing districts more than paid teachers do | In neither text |
| By proposing that every district recruit its volunteer tutors from a nearby university | A plan Text 2 never proposes |`,
    },
    {
      id: 'ctc2-quiz2',
      type: 'multiple-choice' as const,
      content: '**Practice: Find the Hinge**',
      exercise: {
        questions: [
          {
            question: `Text 1: A survey of 2,000 office workers found that those who worked from home reported higher job satisfaction than those who worked in an office. The survey's authors conclude that remote work makes employees happier.

Text 2: Workers who work from home may differ from those who don't. Many remote workers in such surveys had requested the arrangement, and people who seek out remote work may simply be the ones most likely to enjoy it.

Based on the texts, how would the author of Text 2 most likely respond to the conclusion in Text 1?`,
            options: [
              `By suggesting that the satisfaction gap may reflect who chose remote work, not the work itself`,
              `By arguing that the office workers in the study were actually more satisfied than the remote workers`,
              `By agreeing that remote work makes employees happier than working in an office does`,
              `By claiming that the survey included too few office workers to support any conclusion`,
            ],
            correctAnswer: 0,
            explanation: `Text 2 accepts the satisfaction gap but offers another explanation: the people who chose remote work may be those most likely to enjoy it. That targets Text 1's interpretation (cause), not its data. Text 2 never disputes which group was more satisfied, it does not agree with the causal conclusion, and sample size is never raised.`,
          },
          {
            question: `Text 1: In the eighteenth century, the river town of Aldmoor suffered repeated floods. Historian Neil Barrow credits the town's stone embankment, completed in 1795, with ending them, noting that no major flood is recorded in Aldmoor in the forty years after it was built.

Text 2: Rainfall records kept by a local minister show that the decades after 1795 were unusually dry across the region. Towns upstream from Aldmoor that built no embankments also escaped serious flooding during those years.

Based on the texts, how would the author of Text 2 most likely respond to Barrow's claim in Text 1?`,
            options: [
              `By agreeing that the embankment ended the floods because it was built from stone`,
              `By arguing that the embankment caused flooding in the towns upstream from Aldmoor`,
              `By noting that drier weather, not the embankment, may explain the lack of floods`,
              `By claiming that no floods were recorded in Aldmoor during the eighteenth century`,
            ],
            correctAnswer: 2,
            explanation: `Text 2 offers a rival explanation for the forty flood-free years: the period was unusually dry, and towns without embankments also avoided floods. It does not credit the embankment, and it says the upstream towns escaped flooding rather than suffering it. Text 1 says Aldmoor had repeated floods in the eighteenth century, which Text 2 never disputes.`,
          },
        ],
      },
    },
    {
      id: 'ctc2-summary',
      type: 'text' as const,
      content: `## Part 2 Summary

| Step | Rule |
|---|---|
| Map each text | Claim, evidence, scope |
| Find the hinge | Interpretation, cause, scope, or recommendation |
| Narrow hinge, narrow answer | The right choice names the exact point in dispute |`,
    },
  ],
}
