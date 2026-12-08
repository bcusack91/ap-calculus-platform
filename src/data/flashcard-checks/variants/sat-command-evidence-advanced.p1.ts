import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-command-evidence-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A table conclusion has two clauses, for example 'the change sped up one step but left the overall result almost unchanged'. What must the correct option contain?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student concludes that a new checkout system shortened lines at a store's self-service registers while leaving lines at its staffed registers just as long. Before reading the options, what must the correct option contain?`,
        options: [r`A figure showing that self-service lines became shorter after the change`, r`Figures for self-service lines and for staffed lines, before and after`, r`A figure showing that staffed-register lines stayed long after the change`, r`A figure for total customers served at all registers before and after`],
        correctAnswer: 1,
        explanation: r`The conclusion has two clauses, so the answer needs a change for each group: self-service lines shrinking and staffed lines holding steady, which takes before and after figures for both. A self-service figure alone, or a staffed figure alone, serves one clause. A total for all registers merges the two groups the conclusion separates.`,
      },
      {
        question: r`After a city lowered residential speed limits, average speed fell from 48 to 41 kilometers per hour, crashes fell from 60 a year to 42, and the average commute went from 24 minutes to 24.5. A student concludes that the lower limit slowed traffic and cut crashes while barely lengthening commutes.

Which choice most effectively uses these data to support the student's conclusion?`,
        options: [r`Average speed fell from 48 to 41 kilometers per hour, and crashes fell from 60 to 42.`, r`Crashes fell from 60 a year to 42, a drop of nearly a third after the new limit.`, r`Speed, crashes and commute times all changed, so the new limit transformed the streets.`, r`Speed fell by 7 km/h and crashes by 18 a year, while commutes grew by just 30 seconds.`],
        correctAnswer: 3,
        explanation: r`This conclusion has three clauses, so count them before reading: slower traffic, fewer crashes, barely longer commutes. Only the option with 7 km/h, 18 crashes and 30 seconds covers all three. The speed-and-crashes option leaves out the commute clause, the crashes option serves one clause, and the transformed-streets option overstates a half-minute change.`,
      },
    ],
  },
  [r`A conclusion says the effect of a pool's free swim lessons was 'concentrated among children'. An option reports only that child swimmers rose from 200 to 450. Which trap is this?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student concludes that a canteen's new late opening hours drew mainly night-shift workers. To support this, the student cites only that night-shift workers' visits rose from 40 a week to 160.

What is the problem with this evidence?`,
        options: [r`Nothing; a fourfold rise is strong evidence that the effect was concentrated.`, r`It is the other side's figure, because the canteen's owner would quote it.`, r`It is the half: day-shift visits might have risen just as much at the same time.`, r`It reports a total, which merges the night and day shifts into one figure.`],
        correctAnswer: 2,
        explanation: r`A claim that the effect was concentrated among night-shift workers is a comparison, and the cited figure gives only one group. Day-shift visits might also have quadrupled, so the evidence needs a small day-shift change beside it. The figure is not a total, since it counts one shift, and the student credits the hours, so it is not the other side's figure.`,
      },
      {
        question: r`After a newspaper cut its online price for students, student subscribers rose from 800 to 2,600 and other subscribers rose from 15,000 to 15,300. A student concludes that the price cut's effect was concentrated among students.

Which choice most effectively uses these data to support the student's conclusion?`,
        options: [r`Student subscribers rose by 1,800, while other subscribers rose by only 300.`, r`Student subscribers more than tripled, rising from 800 to 2,600 after the cut.`, r`Total subscribers rose from 15,800 to 17,900 after the student price was cut.`, r`Other subscribers rose from 15,000 to 15,300, a gain of 2 percent after the cut.`],
        correctAnswer: 0,
        explanation: r`Concentration is a comparison between groups, so the large student gain of 1,800 must sit beside the small gain of 300 for everyone else. The tripling option is accurate but gives one group only, and the 2 percent option gives the other group only. The total of 15,800 to 17,900 merges the groups and cannot place the gain in either.`,
      },
    ],
  },
  [r`A student doubts that a loyalty card raised a cafe's sales. An option reports the headline result: sales at the cafe rose 9 percent. Why is it wrong, and what does a skeptic cite?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Infections at a hospital that ran a hand-washing campaign fell from 30 a month to 21; at a similar hospital with no campaign they fell from 31 to 22. One student credits the campaign with the drop; another doubts it.

Which statement about the two students is accurate?`,
        options: [r`Only the doubter is supported, by the matching drop of 9 a month at both hospitals.`, r`Only the student who credits it is supported, by the drop of 9 at the campaign hospital.`, r`Both students are supported, since each can point to a real drop in infections.`, r`Neither student is supported, since the hospitals began at different infection levels.`],
        correctAnswer: 0,
        explanation: r`The comparison row decides: infections fell by 9 a month at both hospitals, so the drop happened with or without the campaign, which supports the doubter. The campaign hospital's drop of 9 is the headline figure, and the comparison shows it is no evidence for the campaign. The hospitals began at 30 and 31, which is close, not different enough to sink both views.`,
      },
      {
        question: r`A city launched a bike-share program, which logged 4,000 rides in its first month. Downtown car trips then fell 12 percent in that city and 11 percent in a similar city with no bike-share. A student doubts that the bike-share caused the drop in car trips.

Which choice most effectively uses these data to support the student's conclusion?`,
        options: [r`Downtown car trips in the city with the bike-share fell by 12 percent after it opened.`, r`The bike-share logged 4,000 rides in its first month, showing that residents used it.`, r`Car trips fell 12 percent with the bike-share and 11 percent in a similar city without one.`, r`After the bike-share opened, downtown car trips were lower than in any earlier year.`],
        correctAnswer: 2,
        explanation: r`A skeptic cites the comparison: car trips fell almost as much in a city with no bike-share, so the program is not needed to explain the drop. The 12 percent figure alone is what the program's backers would quote. The ride count shows use, not effect, and nothing in the data compares car trips with earlier years.`,
      },
    ],
  },
  [r`An option gives a combined total for two groups, or says how many people used a new service. Can it support 'the effect was concentrated in one group'?`]: {
    kind: 'concept',
    more: [
      {
        question: r`After a city cut transit fares for riders over 65, weekly riders over 65 rose from 5,000 to 9,000 and riders under 65 rose from 60,000 to 61,000. A student wants to support the conclusion that the effect was concentrated among older riders.

Which figure from these data could do that?`,
        options: [r`Total weekly riders, which rose from 65,000 to 70,000`, r`The average weekly gain per age group, 2,500 riders`, r`The 9,000 riders over 65 counted in a week after the change`, r`Each group's gain: 4,000 over 65 against 1,000 under 65`],
        correctAnswer: 3,
        explanation: r`Concentration in one group needs the gains split by group: 4,000 for older riders against 1,000 for younger ones. The total of 65,000 to 70,000 and the average gain of 2,500 both merge the groups, which hides the difference. The 9,000 figure is one group's value after the change, with no before and no comparison.`,
      },
      {
        question: r`A student concludes that a school's free breakfast mainly improved on-time arrival among students who take the bus. As evidence, the student cites this: "About 600 students ate the free breakfast each day."

What is the problem with this evidence?`,
        options: [r`It is the half, since it covers only bus riders and leaves out the walkers.`, r`It counts who used the breakfast, not what the breakfast did to arrivals.`, r`It is the other side's figure, since it argues against the breakfast's effect.`, r`It compares the two groups but only in one year, after the change began.`],
        correctAnswer: 1,
        explanation: r`A count of users shows how many students ate the breakfast, not whether their arrival times changed, so it supports neither clause of the conclusion. The figure does not separate bus riders from walkers, so it is not the half, and it does not compare two groups at all. Nor does it argue against the breakfast; it simply says nothing about its effect.`,
      },
    ],
  },
  [r`A claim about a novel names a route: a character shows grief 'through what she does, never through anything she says'. What do you do before weighing the quotations?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student argues that in a play, the mayor's assistant, Pell, criticizes the mayor's harbor plan only in private and never in public.

Which quotation from the play most effectively illustrates the student's claim?`,
        options: [r`"At the council meeting Pell rose and told the room that the mayor's plan would ruin the harbor."`, r`"Pell had served three mayors before this one and had outlasted every one of their harbor plans."`, r`"Alone with his sister that evening, Pell called the mayor's harbor plan the worst he had seen."`, r`"The newspapers reported that Pell was known to dislike the mayor's plan for the town harbor."`],
        correctAnswer: 2,
        explanation: r`The restriction is "only in private," so read each quotation for a public setting. "Alone with his sister" is private, and calling the plan "the worst he had seen" is criticism. The council-meeting quotation is the strongest criticism but breaks the restriction, since it is public. The three-mayors quotation has no criticism, and the newspaper report is other people's account, with no act shown.`,
      },
      {
        question: r`A student claims that a novel shows two sisters reconciling through shared work on their farm, without either one apologizing. One quotation reads: "They mended the north fence together all morning, and by noon Rosa had said she was sorry for the winter."

Which phrase decides whether this quotation fits the claim?`,
        options: [r`"mended the north fence," which shows the shared work the claim requires`, r`"Rosa had said she was sorry," which breaks the claim's "without apologizing"`, r`"together all morning," which shows the sisters are already reconciled`, r`"for the winter," which shows the quarrel was about the work on the farm`],
        correctAnswer: 1,
        explanation: r`Read for a violation first: "had said she was sorry" is an apology, which the claim rules out, so one phrase eliminates the quotation however well the rest fits. The shared work in "mended the north fence" matches the claim but cannot rescue it. "Together all morning" and "for the winter" do not decide anything about the restriction.`,
      },
    ],
  },
  [r`A claim says a coach 'teaches by example, not by instruction'. One quotation has the coach declaring that instructions never helped any player. Does it illustrate the claim?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A chess coach writes that rules of thumb ruin young players. A student claims that the coach teaches by having pupils replay master games move by move, not by teaching rules.

Which quotation from the coach's book most effectively illustrates the student's claim?`,
        options: [r`"Each pupil replays one master game a day on my board, move by move, and I name no rule."`, r`"Every rule of thumb I learned as a boy cost me a game before I learned to forget it."`, r`"Parents ask me which rules their children should learn first, and I tell them none."`, r`"My own coach drilled rules into me for years, and I spent decades unlearning them."`],
        correctAnswer: 0,
        explanation: r`The claim describes a practice, so the quotation must show the coach doing it: pupils replaying master games "move by move" with "no rule" named. The rule-of-thumb quotation states the belief behind the practice, not the practice. The parents quotation is a spoken answer with no replaying in it, and the own-coach quotation describes someone else's teaching.`,
      },
      {
        question: r`A student claims that a nurse educator teaches by having trainees shadow her on rounds, not by lecturing. Which quotation from her memoir states the belief behind this practice, not the practice itself?`,
        options: [r`"Each trainee walks every ward beside me for a month before treating anyone alone."`, r`"I let trainees watch me change dressings, and I answer only when they ask."`, r`"On the first day I hand trainees my rota, and they follow me from bed to bed."`, r`"No lecture I have given has taught a trainee what a sick patient looks like."`],
        correctAnswer: 3,
        explanation: r`The no-lecture quotation gives the reason for her method, that lectures fail, without showing her doing anything, so it is the belief. The walking, dressing and rota quotations each show trainees following and watching her, which is the practice. On a real item the belief quotation is the trap, because the claim describes what she does.`,
      },
    ],
  },
  [r`Two explanations compete, and the item asks for a finding that supports one of them specifically. What question do you ask of every option?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A school's average test score rose eight points over three years. One account credits a new curriculum; the other says the school began exempting more weak students from the test. A student is looking for evidence that favors the curriculum account in particular.

Which finding, if true, most directly supports it?`,
        options: [r`The school's average score rose by eight points over the three years.`, r`Students tested in all three years gained as much as the school as a whole.`, r`The number of students exempted from the test doubled during the three years.`, r`Teachers at the school praised the new curriculum in an anonymous survey.`],
        correctAnswer: 1,
        explanation: r`Exemptions change who is tested, so they cannot raise the scores of the same students tested every year; a gain among those students is predicted only by the curriculum account. The eight-point rise is the fact both accounts explain. The doubling of exemptions favors the rival, and teachers' praise is consistent with either account.`,
      },
      {
        question: r`Two accounts explain why a lake turned green with algae: fertilizer runoff from farms, or warmer summers. Researchers find that the lake turned green in an unusually cool summer, the year a large farm opened upstream.

What does this finding show?`,
        options: [r`It supports neither account, because both predict a green lake.`, r`It supports the warming account, since the lake turned green.`, r`It favors the runoff account, since warming cannot explain a cool-year bloom.`, r`It weakens the runoff account, since one farm adds little fertilizer.`],
        correctAnswer: 2,
        explanation: r`Ask whether the rival predicts the finding: the warming account cannot explain a bloom in a cool summer, while the runoff account predicts one when a farm opens upstream. That makes it evidence for runoff in particular. The lake turning green is not shared ground here, because the cool summer rules warming out, and nothing in the finding measures how much fertilizer one farm adds.`,
      },
    ],
  },
  [r`Frogs are vanishing from a pond; a fungus and a new predator fish are the two suspects. An option says the fungus is too scarce there to harm frogs. Is that the best support for the fish account?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Researchers propose that a lizard's color changes are driven by air temperature, not by the presence of predators. Which finding, if true, most directly supports the temperature proposal?`,
        options: [r`Lizards in the study changed color several times on most days of the season.`, r`Lizards changed color no more often in enclosures with predators than without.`, r`Predators in the area hunt mainly at night, when the lizards are hidden away.`, r`Lizards in predator-free enclosures darkened whenever the air was cooled.`],
        correctAnswer: 3,
        explanation: r`Darkening when the air cools, with no predators present, is a result the temperature proposal predicts, so it is positive support. The two predator findings weaken the rival account but give no evidence that temperature is the cause, since a third cause could be at work. Frequent color change is the behavior both accounts set out to explain.`,
      },
      {
        question: r`Two accounts compete for why a bakery's bread now goes stale faster: a new flour, or a humid storeroom. Which finding is positive evidence for the flour account, not only evidence against the storeroom account?`,
        options: [r`Loaves made with the new flour went stale faster even when kept in a dry room.`, r`The storeroom's humidity readings have not changed in the past two years.`, r`A dehumidifier placed in the storeroom did not slow the bread's going stale.`, r`Bread across the bakery has gone stale faster since the start of the year.`],
        correctAnswer: 0,
        explanation: r`Faster staling in a dry room with the new flour is what the flour account predicts, so it supplies positive evidence. The unchanged humidity and the failed dehumidifier each weaken the storeroom account but say nothing in favor of the flour. The general rise in staling is the fact both accounts are trying to explain.`,
      },
    ],
  },
  [r`An option restates the fact both accounts are trying to explain ('frogs declined at most ponds'), or a fact the text calls already accepted. Which trap is this, and why does it fail?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Researchers propose that a bat finds insects by listening for their wingbeats, not by echolocation. That the bat catches insects in total darkness is already accepted. Which finding, if true, most directly supports the listening proposal?`,
        options: [r`The bats catch insects in total darkness on most nights of the year.`, r`The bats emit loud calls while flying, as many other insect-eating bats do.`, r`Bats with blocked calls still caught buzzing insects but missed muffled ones.`, r`The bats have unusually large ears for a bat of their body size.`],
        correctAnswer: 2,
        explanation: r`Catching buzzing insects with calls blocked, and missing insects whose wingbeats are muffled, is what listening predicts and echolocation does not. Hunting in darkness is the accepted fact, which both accounts predict. Loud calls fit echolocation, and large ears are a detail either account can live with, since both rely on hearing.`,
      },
      {
        question: r`Two accounts explain why a hillside village was abandoned: a sudden landslide, or the slow drying of its spring. Which finding is true of both accounts and so favors neither?`,
        options: [r`Houses on the lower slope lie buried under a thick layer of rock and mud.`, r`The spring's channel is dry, with silt layers showing its flow slowed over decades.`, r`Residents carried away their tools and pots, leaving the houses neatly emptied.`, r`The village had no residents left by the end of the century, after long use.`],
        correctAnswer: 3,
        explanation: r`That the village was empty by the end of the century is the fact both accounts exist to explain, so it favors neither. Buried houses point to the landslide. The slowly drying channel and the neatly emptied houses both point to a gradual departure, which fits the spring account.`,
      },
    ],
  },
  [r`An option offers a number that would be perfect support, but the table has no such row, or the option reaches it with an inference after 'so'. What do you do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A city opened a new branch library. Of the 5,000 people who used it in its first year, 4,100 already held cards at other branches. A student concludes that the branch mostly served people who were already library users.

Which choice most effectively uses these data to support the student's conclusion?`,
        options: [r`Of the branch's 5,000 users, 4,100 already held cards at other branches.`, r`The 900 new users, unlike the others, had never visited any library before.`, r`The branch had 5,000 users in its first year, so it reached a large public.`, r`About 900 users were new to the system, so the branch won many new readers.`],
        correctAnswer: 0,
        explanation: r`The 4,100 of 5,000 figure comes straight from the data and shows that most users already held cards. Nothing in the data says the 900 had never visited a library, so that option invents its support. The 5,000 total shows use, not who the users were, and the 900-new-readers option argues for the other side.`,
      },
      {
        question: r`A hotel filled 60 percent of its 200 rooms on an average night in 2022 and 75 percent of its 240 rooms in 2024. Which statement can be supported by these data alone?`,
        options: [r`Most of the guests in 2024 had stayed at the hotel at least once before.`, r`About 180 rooms were filled on an average night in 2024, against 120 in 2022.`, r`Occupancy rose because the hotel lowered its room prices during 2023.`, r`The 40 new rooms were filled more often than the original 200 rooms.`],
        correctAnswer: 1,
        explanation: r`The data allow a computation: 75 percent of 240 is 180, and 60 percent of 200 is 120. Nothing in the data reports guests' earlier stays, the reason for the rise or how often the new rooms in particular were filled, so each of those statements needs a fact the data do not give.`,
      },
    ],
  },
}
