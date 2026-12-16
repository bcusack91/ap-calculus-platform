import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-central-ideas-details-advanced`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`A hard passage grants a benefit, then shows it fails at the crucial time or place. What must the correct main-idea answer contain?`]: {
    question: r`A village dug a new well, and tests confirm that its water is clean all year. Yet from July to September, when the old stream runs dry and demand is highest, the well yields only a third of what households need.

Which choice best states the main idea of the text?`,
    options: [
      r`The new well gives clean water but too little of it in the months of greatest need.`,
      r`The new well has failed to give the village a supply of water that is safe to drink.`,
      r`The village should dig a second well before the old stream runs dry next summer.`,
      r`The old stream runs dry from July to September, when demand for water is highest.`,
    ],
    correctAnswer: 0,
    explanation: r`The text grants a benefit (clean water all year) and then limits it (a third of what is needed in the dry months), and only one option holds both halves. The failed option denies the clean water that the tests confirm. The second-well option adds advice, and the stream option is one true detail from the second sentence.`,
  },
  [r`The passage says a finding 'may reflect' an alternative explanation. A choice says the author 'demonstrates' the original claim is false. What's wrong?`]: {
    question: r`Children in one town who ate breakfast at school scored higher in morning lessons, a result credited to the meal. Ortiz notes that the breakfast club also opened the building forty minutes early, and that the gain may partly reflect calmer arrivals.

Which choice best states the main idea of the text?`,
    options: [
      r`Ortiz demonstrates that the meal itself played no part in the higher morning scores.`,
      r`Ortiz suggests that the gain may owe something to earlier arrival as well as the meal.`,
      r`Ortiz proves that calmer arrivals, not breakfast, raised the scores in morning lessons.`,
      r`Ortiz argues that schools should open forty minutes early instead of serving breakfast.`,
    ],
    correctAnswer: 1,
    explanation: r`Ortiz writes "may partly reflect", so the answer must be just as cautious: earlier arrival may explain some of the gain. "Demonstrates" and "no part" turn a doubt into a denial of the meal's effect, and "proves" inflates the same hedge in the other direction. Saying schools should open early instead of serving breakfast adds advice that Ortiz never gives.`,
  },
  [r`A choice recommends a policy ('the city should extend the rule...') after a passage that only describes a problem. Verdict?`]: {
    question: r`A river town built a levee that has kept its center dry through four floods. Surveyors report that the water turned aside by the levee now reaches farms downstream that had never flooded before.

Which choice best states the main idea of the text?`,
    options: [
      r`The levee has failed to keep floodwater out of the center of the town it was built for.`,
      r`The town should remove its levee, since the water now reaches farms that never flooded.`,
      r`Farms downstream of the town had never flooded in the years before the levee was built.`,
      r`The levee protects the town center while sending floodwater on to farms downstream.`,
    ],
    correctAnswer: 3,
    explanation: r`The text describes two results, a dry center and newly flooded farms, and recommends nothing. The remove-the-levee option adds advice: there is no "should" in the text, so there is none in the answer. The failed option contradicts the four floods the levee withstood, and the never-flooded option is a detail.`,
  },
  [r`A choice is 100% verifiable from the passage: every word supported. Why can it still be wrong on a main-idea question?`]: {
    question: r`Honeybees placed in almond orchards raise the crop, as growers have long known. A field study found that the gain was twice as large where wild bees were also present, because wild bees make honeybees move between rows more often. The hired hives, the authors conclude, work best with help.

Which choice best states the main idea of the text?`,
    options: [
      r`Wild bees cause honeybees to move between the rows of an orchard more often.`,
      r`Growers have long known that honeybees placed in orchards raise the almond crop.`,
      r`Honeybees raise almond crops, and the gain is larger where wild bees are present.`,
      r`Honeybees add nothing to an almond crop unless wild bees are present in the orchard.`,
    ],
    correctAnswer: 2,
    explanation: r`The text was built to say that hired hives help and help more alongside wild bees, which is the two-part option. The moving-between-rows option is true, but it is the mechanism from one clause, and the growers option is true background. The add-nothing option contradicts the first sentence.`,
  },
  [r`On a literary 'most strongly suggests' item, the tempting choice assigns regret, resentment, or suspicion. What do you check first?`]: {
    question: r`The following is adapted from a short story.

Nell's brother had sold their father's boat without telling her. She walked down to the empty mooring with a speech ready, looked at the bare ring in the wall, and found she could not remember a single trip on that boat she had enjoyed.

Which choice does the text most strongly suggest about Nell?`,
    options: [
      r`She discovers that she misses the boat less than she had assumed she would.`,
      r`She is furious with her brother for selling the boat without telling her first.`,
      r`She regrets that she never learned to sail the boat while her father was alive.`,
      r`She intends to buy the boat back from the person to whom her brother sold it.`,
    ],
    correctAnswer: 0,
    explanation: r`The planted phrase is the last clause: she cannot recall one trip she enjoyed, so the loss turns out to be smaller than the prepared speech assumed. Fury is the feeling the set-up invites, and the final clause undoes it. Nothing in the text mentions learning to sail or buying the boat back.`,
  },
  [r`Hard main-idea item: what do you do before you look at the options?`]: {
    question: r`A text reads: "Drip irrigation cut the farm's water use by 40 percent. A different matter is the soil: after five seasons, salt had built up around the drip lines and yields had begun to fall."

Which statement, made before reading the options, best puts both halves of the turn into the reader's own words?`,
    options: [
      r`Drip irrigation saves a great deal of water on farms.`,
      r`Salt in the soil is what makes the yields of farms fall.`,
      r`Drip irrigation failed to reduce the farm's use of water.`,
      r`It saved water, but salt built up and yields fell.`,
    ],
    correctAnswer: 3,
    explanation: r`"A different matter" marks the turn, with a confirmed saving before it and a cost after it, and the reader should hold both before looking at options. The saves-water statement stops at the turn, and the salt statement keeps only what follows it. The failed statement contradicts the 40 percent cut.`,
  },
  [r`A fix improves the measured location but the problem moves: off the books, to the next street, offshore. What's the main idea, and what are the traps?`]: {
    question: r`After a town banned parking on its main street, cars parked there fell to zero and the council declared congestion solved. A count on the four side streets found them holding nearly as many extra cars as the main street had lost; in the district as a whole, parked cars were down 5 percent.

Which choice best states the main idea of the text?`,
    options: [
      r`The ban had no effect on parking once the cars on the side streets are counted.`,
      r`The ban cleared the main street mostly by moving cars nearby, so the overall fall was small.`,
      r`Drivers moved to the side streets in order to protest against the council's ban.`,
      r`The council should extend the ban to the side streets, which now hold the extra cars.`,
    ],
    correctAnswer: 1,
    explanation: r`The first measure (the main street) shows a large change and the wider count shows that most of it was moved, with a real fall of 5 percent. "No effect" overcorrects, because 5 percent is small and not zero. The protest option invents a motive, and the extend-the-ban option adds advice.`,
  },
  [r`Two surviving choices both mention the study's limitation. One says the data are 'wrong,' the other says they're 'incomplete.' How do hard passages usually split this?`]: {
    question: r`A clinic's scales show that patients on a new diet lose an average of six kilograms in a year, and the readings have been checked and are accurate. The scales cannot show, a reviewer notes, how much of the lost weight is muscle and how much is fat.

Which choice best states the reviewer's point?`,
    options: [
      r`The weight readings are unreliable and should not be used to judge the diet.`,
      r`The patients on the diet lost far less weight than the clinic's scales suggest.`,
      r`The weight readings are accurate but leave out what kind of weight was lost.`,
      r`The patients on the diet lost mostly muscle, which makes the diet harmful.`,
    ],
    correctAnswer: 2,
    explanation: r`The text certifies the readings as accurate and faults only what they cannot show, so the point is that they are incomplete. Calling them unreliable, or saying less weight was lost, attacks a measurement the text accepts. The mostly-muscle option settles a question the reviewer says the scales cannot answer.`,
  },
  [r`Two options survive on a hard main-idea or inference item. Which one do you choose?`]: {
    question: r`In a trial of 300 office workers, those given standing desks reported somewhat less back pain after six months. The trial did not track whether they actually stood more.

Which choice does the text most strongly suggest?`,
    options: [
      r`Standing desks cure back pain in office workers who use them for six months.`,
      r`Standing desks were followed by a modest fall in reported back pain in this trial.`,
      r`Standing while working is proven to be the cause of the fall in back pain.`,
      r`Office workers should be given standing desks in order to prevent back pain.`,
    ],
    correctAnswer: 1,
    explanation: r`The modest option claims only what the trial recorded: desks were given, and reported pain fell somewhat. "Cure" inflates "somewhat less", and "proven to be the cause" ignores that standing time was never tracked. "Should be given standing desks" turns a finding into a recommendation.`,
  },
  [r`A text reports only a pattern ('the three shops that closed all stood on the street that lost its bus stop'). An option says shoppers 'disliked' the longer walk. What is the error?`]: {
    question: r`Of a company's twelve branches, the five whose sales fell last year were the five that had switched to self-checkout tills.

Which statement does the text support?`,
    options: [
      r`The fall in sales was confined to branches that had changed their tills.`,
      r`Customers at the five branches resented having to scan their own goods.`,
      r`Managers introduced the new tills in order to cut the number of staff.`,
      r`Self-checkout tills are certain to reduce sales wherever they are used.`,
    ],
    correctAnswer: 0,
    explanation: r`The text reports a pattern, which branches lost sales, and the supported statement only restates that pattern. What customers felt and why managers acted are invented motives with no evidence in the text. "Certain" and "wherever" stretch five branches into a universal rule.`,
  },
  [r`'X is usually explained by Y. A researcher notes a complication.' What are the three moves for this shape?`]: {
    question: r`Since wolves returned to a valley, willow has grown back along its streams. The usual account credits the wolves, which keep elk away from the banks. Larsen notes that beavers returned in the same years and raised the water table. He does not dispute that the wolves matter; he argues that the recovery may owe as much to the beavers.

Which choice best states the main idea of the text?`,
    options: [
      r`Larsen shows that wolves played no part in the recovery of willow along the streams.`,
      r`Larsen proves that beavers alone brought back the willow by raising the water table.`,
      r`Larsen argues that the willow's recovery may owe as much to beavers as to wolves.`,
      r`Larsen urges that beavers be brought back to other valleys in which willow has declined.`,
    ],
    correctAnswer: 2,
    explanation: r`The standard account credits wolves, the complication is the beavers, and the claim's strength is fixed by "does not dispute" and "may owe as much". The no-part option turns a doubt into a denial, and the beavers-alone option adds "proves" and drops the wolves. Urging that beavers be brought back to other valleys is advice the text does not contain.`,
  },
  [r`The text says 'in seven of nine trials' or 'most'. How must the answer state the count?`]: {
    question: r`A team resurveyed nine ponds where a rare frog was last recorded in 1990. The frog was found in seven of them. The survey suggests that the frog ______

Which choice most logically completes the text?`,
    options: [
      r`has vanished from the ponds where it lived in 1990.`,
      r`survives in every pond in which it was once recorded.`,
      r`is now more common than it was at any time before.`,
      r`persists in most of the ponds where it was recorded.`,
    ],
    correctAnswer: 3,
    explanation: r`Seven of nine becomes "most" in the answer. "Every pond" inflates the count to all, and "vanished" turns two missing ponds into none. The survey compares no numbers of frogs over time, so "more common" has no support.`,
  },
  [r`A control group or a closer look shows that something else produces part of a result. How does the right answer treat the usual cause?`]: {
    question: r`Patients given a new sleeping pill fell asleep 30 minutes sooner than they had before. In a later trial, patients given a dummy pill fell asleep 20 minutes sooner, and patients given the real pill fell asleep 30 minutes sooner.

Which choice does the text most strongly suggest?`,
    options: [
      r`The drug alone does not explain the gain, though it adds something to it.`,
      r`The drug has no effect on sleep, since a dummy pill also shortened the wait.`,
      r`The drug is the sole cause of the gain, as the first set of results showed.`,
      r`The dummy pill works better than the drug at helping patients fall asleep.`,
    ],
    correctAnswer: 0,
    explanation: r`The dummy pill accounts for 20 of the 30 minutes, so something beside the drug produces most of the gain, and 10 minutes remain for the drug. "No effect" throws away that remainder. "Sole cause" ignores the control group, and the dummy pill's 20 minutes is less than the drug's 30.`,
  },
  [r`Critics argue over which of two things is better or truer, and the text says 'the labels mislead' or 'not which is right but...'. What does the right answer do?`]: {
    question: r`Two guidebooks cover the same mountain range. Hale's gives every path's distance and gradient but says nothing of the villages; Ruan's tells each village's history and sketches the paths only roughly. Walkers argue over which is the better guide. The argument misses the point: one is written for the walk and the other for the stops.

Which choice best states the main idea of the text?`,
    options: [
      r`Hale's is the better guidebook, because it gives the distance and gradient of every path.`,
      r`The two guidebooks serve different purposes, so asking which is better is a mistake.`,
      r`Neither guidebook is of real use to walkers, since each leaves out what the other covers.`,
      r`Walkers who argue about the two guidebooks have seldom read either of them with care.`,
    ],
    correctAnswer: 1,
    explanation: r`"The argument misses the point" cancels the ranking, and the reason follows: each book does a different job. The Hale's option takes a side in the cancelled contest. "Neither is of real use" inflates "each leaves something out", and the seldom-read option invents a reason for the argument.`,
  },
  [r`A result holds in one setting and vanishes in another ('steady where..., falling where not'). What is the main idea, and what do wrong answers do?`]: {
    question: r`Hospitals that introduced a surgical checklist reported fewer errors in the first year. A later audit found the reduction lasting in wards where a senior surgeon read the list aloud and gone in wards where a junior nurse was left to tick it off alone.

Which choice best states the main idea of the text?`,
    options: [
      r`Surgical checklists reduce errors in every ward in which they are introduced.`,
      r`Junior nurses are less careful than senior surgeons when using a checklist.`,
      r`Hospitals should stop using checklists, since the early fall in errors faded.`,
      r`Whether a checklist keeps errors down depends on who leads it and how it is used.`,
    ],
    correctAnswer: 3,
    explanation: r`The audit finds the gain kept under one arrangement and lost under another, so the main idea is the condition. The every-ward option drops the condition and keeps only the first sentence. The less-careful option blames a group for a difference the text ties to how the list was run, and saying hospitals should stop using checklists adds advice.`,
  },
  [r`A test or a trained model scores well at home and worse elsewhere, because it was reading a cue beside the thing it was meant to read. What does the right main-idea answer report?`]: {
    question: r`A dog trained to find truffles found 18 of 20 that its trainer had buried and 9 of 20 that a stranger wearing gloves had buried. The trainer concluded that the dog had in part been following the scent of her hands.

Which choice does the text most strongly suggest?`,
    options: [
      r`The dog cannot smell truffles at all and found them only by tracking its trainer.`,
      r`The dog finds truffles more easily when a stranger, not its trainer, has buried them.`,
      r`The dog's high first score partly reflected the trainer's scent, not only the truffles.`,
      r`The trainer should bury truffles with gloves, since strangers confuse a trained dog.`,
    ],
    correctAnswer: 2,
    explanation: r`The score fell from 18 to 9 when the trainer's scent was removed, so part of the first score came from that cue. "Partly" matters: 9 of 20 still shows some real ability, which rules out "cannot smell truffles at all". The stranger option reverses the two scores, and the gloves option adds advice.`,
  },
  [r`A curve flattens, but a second quantity keeps changing. What is the main idea?`]: {
    question: r`Apprentice typesetters reach about 40 words a minute within a year and then stop getting faster. One printer's records show that their error rate goes on falling for five more years.

Which choice does the text most strongly suggest?`,
    options: [
      r`Apprentices stop improving after their first year of work at the press.`,
      r`Apprentices grow slower in later years as they try to avoid errors.`,
      r`Apprentices should be trained for one year only, since speed then levels off.`,
      r`Apprentices keep improving after the first year, in accuracy and not in speed.`,
    ],
    correctAnswer: 3,
    explanation: r`Speed levels off while a second quantity, the error rate, keeps changing, so the plateau is a change in the kind of improvement and not its end. "Stop improving" keeps only the first measurement. Speed stays level and does not fall, and the one-year option adds advice.`,
  },
  [r`'Which choice does the text most strongly suggest?' What kind of statement is the answer, and how do you reach it?`]: {
    question: r`A bakery began opening on Sundays. Its weekly sales did not change, but its Saturday sales fell by about the amount it now takes on Sundays.

Which choice does the text most strongly suggest?`,
    options: [
      r`Sunday opening mostly moved existing sales from Saturday to Sunday.`,
      r`Sunday opening brought the bakery many customers it had not had before.`,
      r`Sunday opening shows that customers prefer to buy their bread on Sundays.`,
      r`Sunday opening should be ended, because it costs more than it brings in.`,
    ],
    correctAnswer: 0,
    explanation: r`Two facts are established: the weekly total is flat, and Saturday lost about what Sunday gained. One step joins them: the sales moved between days. Many new customers would have raised the weekly total. Nothing is said about what customers prefer or what opening costs.`,
  },
  [r`A text lists evidence that a thing existed or happened (descriptions, announcements), then what is missing (no copy, no witness). What is the inference?`]: {
    question: r`A town's guidebooks say that a famous poet spent the winter of 1820 at the Crown Inn. The inn's guest ledgers for that winter survive and do not list her. Most of her letters from those months are dated from a city 200 miles away, though two bear no place at all.

Which choice does the text most strongly suggest?`,
    options: [
      r`The poet never visited the town, and the innkeeper invented the story to draw guests.`,
      r`The poet stayed at the inn under another name, which is why the ledgers omit her.`,
      r`The surviving records do not establish that the poet spent that winter at the inn.`,
      r`The guest ledgers for that winter must have been altered after the poet had left.`,
    ],
    correctAnswer: 2,
    explanation: r`The ledgers and the dated letters fail to confirm the stay, and two unplaced letters keep it from being ruled out, so the cautious inference is that the record does not establish it. An invented story, a false name and altered ledgers each tell a tale that no sentence of the text reports.`,
  },
  [r`In a fiction excerpt a character says one thing and does another, or acts without comment. What do you infer?`]: {
    question: r`The following is adapted from a novel.

Mrs. Pruitt told the whole street that the new bakery's bread was overpriced and underbaked. On Saturday her neighbor saw her leave the bakery by its side door with two loaves under her coat.

Which choice does the text most strongly suggest about Mrs. Pruitt?`,
    options: [
      r`She still believes that the bakery's bread is overpriced and underbaked.`,
      r`She likes the bread more than she is willing to let the street know.`,
      r`She bought the two loaves only so that she could prove their faults.`,
      r`She plans to open a bakery of her own and is studying her rival's bread.`,
    ],
    correctAnswer: 1,
    explanation: r`Her words and her action part ways, and the action is the evidence: she buys two loaves and hides them, by the side door and under her coat. That requires liking the bread and not wanting to be seen. Taking her words over her action misses this, and proving faults or opening a bakery adds a plan the text never mentions.`,
  },
}
