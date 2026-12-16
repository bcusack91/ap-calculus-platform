import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-cross-text-agreement`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Agreement question ("both authors would most likely agree with which statement?"): what test do you run on each choice?`]: {
    question: r`**Text 1:** Chef Mara Lindt says that cast-iron pans are the best choice for searing because they hold heat well.

**Text 2:** Cook Devi Anand agrees that cast iron holds heat well, but she finds it too heavy for everyday cooking and prefers steel.

Based on the texts, both Lindt and Anand would most likely agree with which statement?`,
    options: [r`Cast-iron pans are best for searing.`, r`Cast-iron pans hold heat well.`, r`Cast-iron pans are too heavy to use.`, r`Steel pans hold heat better than iron.`],
    correctAnswer: 1,
    explanation: r`Lindt states that cast iron holds heat well and Anand "agrees," so both would sign that statement. Anand prefers steel, so she would not sign "best for searing." Only Anand raises weight, and neither cook says that steel holds heat better.`,
  },
  [r`How strongly worded is the right answer to an agreement question, usually?`]: {
    question: r`**Text 1:** Coach Rhea Bayliss argues that team captains raise a squad's effort in practice.

**Text 2:** In a study of sixty squads, effort rose under captains whom the players had elected. Captains appointed by coaches made no difference.

Based on the texts, both authors would most likely agree with which statement?`,
    options: [r`A captain can affect how hard a squad works in practice.`, r`Any captain will raise how hard a squad works in practice.`, r`A captain has no effect on how hard a squad will practice.`, r`Elected captains lower the effort a squad gives in practice.`],
    correctAnswer: 0,
    explanation: r`Bayliss says captains raise effort, and Text 2 found that elected captains did, so both accept the mild "can affect." "Any captain" loses Text 2, where appointed captains made no difference. "No effect" loses both, and Text 2 found that elected captains raised effort.`,
  },
  [r`Two authors disagree. Where does their shared ground usually hide?`]: {
    question: r`**Text 1:** Planner Asha Verma argues that speed cameras make streets safer and should be installed citywide.

**Text 2:** Attorney Luis Peña grants that cameras reduce speeding where they stand. He opposes citywide use, arguing that the fines would fall mostly on low-income drivers.

Based on the texts, both Verma and Peña would most likely agree with which statement?`,
    options: [r`Speed cameras ought to be installed on streets throughout the city.`, r`Speed cameras would fine mostly the drivers who have low incomes.`, r`Speed cameras do very little to change how fast people drive.`, r`Speed cameras reduce speeding at the places where they are installed.`],
    correctAnswer: 3,
    explanation: r`"Grants" marks the shared ground: Peña concedes that cameras reduce speeding where they stand, which Verma's safety claim also assumes. Citywide installation is Verma's position alone, and the point about low-income drivers is Peña's alone. Neither says cameras do little.`,
  },
  [r`What are the three agreement traps?`]: {
    question: r`**Text 1:** Trainer Zoe Marr says that a walk after dinner improves sleep, and she takes one every evening herself.

**Text 2:** Sleep researcher Omar Vance found that light evening exercise, such as a walk, helped most volunteers fall asleep sooner. Hard workouts late at night, however, kept them awake.

The stem asks what both authors would agree with. The choice "Hard workouts late at night keep people awake" is which trap?`,
    options: [r`Neither author: no text supports the idea at all`, r`Too strong: it inflates a mild point both accept`, r`One author only: Text 1 never addresses the point`, r`No trap: both authors would sign the statement`],
    correctAnswer: 2,
    explanation: r`Vance reports that hard late workouts kept volunteers awake, but Marr's text is only about walks and gives no basis for her signature. So the statement belongs to one author only. Text 2 does support it, so it is not "neither author," and it is no stronger than what Vance found.`,
  },
  [r`Difference question ("a difference in how the authors view X"): what is the two-column method?`]: {
    question: r`**Text 1:** Architect Sol Ibsen praises open-plan offices for making it easy for coworkers to talk.

**Text 2:** Psychologist Wen Zhao reports that workers in open-plan offices are interrupted so often that they finish fewer tasks.

Which choice best describes a difference in how Ibsen and Zhao view open-plan offices?`,
    options: [r`Ibsen stresses the cost of interruptions, while Zhao stresses the ease of talking.`, r`Ibsen stresses the ease of talking, while Zhao stresses the high cost of the rent.`, r`Ibsen stresses the ease of talking, while Zhao stresses the cost of interruptions.`, r`Ibsen stresses that workers finish more, while Zhao stresses that they talk less.`],
    correctAnswer: 2,
    explanation: r`Two columns: Ibsen, easy conversation; Zhao, interruptions that cut the work done. The choice with ease of talking for Ibsen and interruptions for Zhao matches each half to its own author. Giving Ibsen the interruptions and Zhao the talking swaps the two views, the cost of the rent is invented for Zhao, and "workers finish more" matches neither text.`,
  },
  [r`What are the four ways a difference choice goes wrong?`]: {
    question: r`**Text 1:** Critic Ana Welch finds subtitles distracting and prefers dubbed films.

**Text 2:** Critic Bo Staal prefers subtitles, saying that dubbing erases the actors' real voices.

The choice "Welch prefers subtitled films, while Staal prefers dubbed ones" goes wrong in which way?`,
    options: [r`One bad half: one half is right and the other invented`, r`Different issues: two true halves about separate things`, r`Exaggerated: each critic's view is made too extreme`, r`Swapped halves: each critic is given the other's view`],
    correctAnswer: 3,
    explanation: r`Welch prefers dubbing and Staal prefers subtitles, so the choice hands each critic the other's preference. Neither half is accurate, so it is not a case of one bad half. Both halves are about one issue, and the fault is reversal, not exaggeration.`,
  },
  [r`A difference choice has two true halves. How can it still be wrong?`]: {
    question: r`**Text 1:** Bike lanes make cycling safer, planner Edo Mura writes; he notes that the city now has 80 miles of them.

**Text 2:** Shop owner Gwen Lasker argues that bike lanes hurt business by removing parking; her street lost twelve spaces.

Which choice best describes a difference in how Mura and Lasker view bike lanes?`,
    options: [r`Mura sees them as a gain in safety, while Lasker sees them as a cost to shops.`, r`Mura says the city has 80 miles of them, while Lasker says her street lost spaces.`, r`Mura sees them as a cost to shops, while Lasker sees them as a gain in safety.`, r`Mura wants every bike lane removed, while Lasker wants many more to be built.`],
    correctAnswer: 0,
    explanation: r`The issue is how each views bike lanes: Mura as safer cycling, Lasker as harm to business. The choice about 80 miles and lost spaces is true in both halves, but those are two details, not two views of one issue. The other choices swap the views or reverse what each wants.`,
  },
  [r`Stem: "Which part of Text 1's argument would the author of Text 2 most likely challenge?" What are the links of an argument, and which one usually breaks?`]: {
    question: r`**Text 1:** After a factory added a nap room, errors on the afternoon shift fell by a third. Manager Olu Bassey credits the naps and predicts the same drop if the night shift gets a nap room.

**Text 2:** Sleep scientist Kari Holm agrees that the naps cut afternoon errors. Night workers, she notes, fight their body clocks for the whole shift, and a short nap does little against that.

Based on the texts, which part of Bassey's argument would Holm most likely challenge?`,
    options: [r`His report that errors on the afternoon shift fell by about a third`, r`His prediction that a nap room would cut errors on the night shift as much`, r`His view that the naps are what reduced the errors in the afternoon`, r`His point that night workers fight their body clocks for the whole shift`],
    correctAnswer: 1,
    explanation: r`Holm accepts the observation and "agrees" with the inference that naps cut afternoon errors. Her evidence about body clocks hits the last link, the prediction for the night shift. The point about body clocks is hers, not part of Bassey's argument.`,
  },
  [r`Too-strong trap: one choice says the author finds a claim false; another says the claim may not hold in every case. Which words in the text point to the limited version?`]: {
    question: r`**Text 1:** Many parents believe that playing classical music makes infants smarter.

**Text 2:** Researcher Eva Sand found little evidence of any lasting gain in infants who heard classical music daily, though they did seem calmer while it played.

Based on the texts, how would Sand (Text 2) most likely respond to the belief described in Text 1?`,
    options: [r`By declaring that classical music has no effect of any kind on infants who hear it`, r`By agreeing that daily classical music produces a lasting gain in infants' abilities`, r`By arguing that classical music leaves infants more restless than silence would`, r`By noting that a lasting gain has not been shown, though the music may calm infants`],
    correctAnswer: 3,
    explanation: r`"Little evidence" limits the belief without declaring every effect absent, and Sand grants that the infants seemed calmer. "No effect of any kind" is too strong, because calmer is an effect. Agreement ignores "little evidence," and "more restless" reverses what she saw.`,
  },
  [r`Full-agreement trap: what does it skip, and how do you catch it?`]: {
    question: r`**Text 1:** Librarian Tove Ek argues that listening to audiobooks counts as reading, since listeners follow the same stories.

**Text 2:** Researcher Jamal Idris agrees that listeners follow plots as well as readers do. However, he finds that listeners remember fewer details from dense nonfiction.

Based on the texts, how would Idris (Text 2) most likely respond to Ek's argument in Text 1?`,
    options: [r`By agreeing that listeners take in every kind of book as well as readers`, r`By agreeing about stories but noting a gap in recall for dense nonfiction`, r`By denying that listeners can follow a story as well as readers are able to`, r`By urging libraries to stop lending audiobooks of any dense nonfiction`],
    correctAnswer: 1,
    explanation: r`Idris agrees about plots, and then "however" marks where he parts ways: fewer details recalled from dense nonfiction. The right answer includes both. "Every kind of book" stops before the "however." He does not deny that listeners follow stories, and he urges nothing on libraries.`,
  },
  [r`Invented-recommendation trap: what is it, and what do you look for?`]: {
    question: r`**Text 1:** Officials in Port Selby say that planting mangroves along the shore will protect the town from storm waves.

**Text 2:** Surveys after two storms found that mangrove belts under 100 meters wide barely slowed the waves. Only wider belts did.

Based on the texts, how would the author of Text 2 most likely respond to the officials in Text 1?`,
    options: [r`By urging the town to build a concrete seawall in place of mangroves`, r`By agreeing that any mangrove planting will protect the town from waves`, r`By noting that only wide mangrove belts were found to slow storm waves`, r`By denying that mangrove belts of any width can slow storm waves at all`],
    correctAnswer: 2,
    explanation: r`Text 2 reports a finding: narrow belts barely slowed waves and wider ones did. It contains no "should" and proposes nothing, so the seawall is an invented recommendation. Agreement ignores the narrow belts, and denying any effect ignores the wide ones.`,
  },
  [r`True-but-not-responsive trap: what is it, and what question catches it?`]: {
    question: r`**Text 1:** Some coaches believe that athletes perform better when they wear red.

**Text 2:** Analyst Greta Solheim compared 2,000 matches in which uniform color was assigned by coin toss. Teams in red won no more often than teams in blue.

Based on the texts, how would Solheim (Text 2) most likely respond to the belief described in Text 1?`,
    options: [r`By noting that teams assigned red won no more often than teams in blue`, r`By noting that uniform colors in her matches were assigned by coin toss`, r`By agreeing that athletes who wear red perform better than those in blue`, r`By arguing that teams assigned blue won far more often than teams in red`],
    correctAnswer: 0,
    explanation: r`The response to the belief is her result: red teams won no more often. The coin toss is true, but it describes how the study was run and says nothing about the belief. She does not agree with the coaches, and "no more often" does not mean that blue won far more.`,
  },
  [r`Traps of aim: what do "wrong direction," "swapped authors," and "wrong point of contact" each do?`]: {
    question: r`**Text 1:** Town clerk Rhys Calder proposes putting all permit forms online and then closing the walk-in counter, since staffing it costs more every year.

**Text 2:** Council member Mina Tolland agrees that online forms will save money. But a third of applicants, she notes, have no internet at home and could not apply at all without the counter.

Based on the texts, what would Tolland (Text 2) most likely say about Calder's proposal to close the walk-in counter?`,
    options: [r`That closing it would shut out applicants who have no internet at home`, r`That staffing the walk-in counter costs the town more with every year`, r`That putting permit forms online would do little to save the town money`, r`That no permit form should go online until every home has internet`],
    correctAnswer: 0,
    explanation: r`Tolland responds, and the target is closing the counter. Her point on that target is the applicants without internet. The rising cost of staffing is Calder's own reason (wrong direction). The choice about online forms saving little answers a part the stem did not name and contradicts her, and she never opposes online forms.`,
  },
}
