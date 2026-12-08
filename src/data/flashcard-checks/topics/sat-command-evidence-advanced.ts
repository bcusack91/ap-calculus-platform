import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-command-evidence-advanced`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`A table conclusion has two clauses, for example 'the change sped up one step but left the overall result almost unchanged'. What must the correct option contain?`]: {
    question: r`After a bakery installed a faster oven, baking time per batch fell from 30 minutes to 18, and loaves sold per day went from 400 to 405. A student concludes that the oven cut baking time but did little for sales.

Which choice most effectively uses these data to support the student's conclusion?`,
    options: [r`Baking time per batch fell from 30 minutes to 18, a cut of twelve minutes a batch.`, r`After the change, a batch took 18 minutes and the bakery sold 405 loaves a day.`, r`Baking time fell by 12 minutes a batch, while daily sales rose by only 5 loaves.`, r`Baking time and daily sales both improved, so the oven greatly helped the bakery.`],
    correctAnswer: 2,
    explanation: r`The conclusion has two clauses, a large cut in baking time and little change in sales, so the evidence needs both changes: 12 minutes beside 5 loaves. The baking-time option serves the first clause only. The option giving 18 minutes and 405 loaves has "after" values alone, and the option saying the oven greatly helped contradicts the second clause.`,
  },
  [r`A conclusion says the effect of a pool's free swim lessons was 'concentrated among children'. An option reports only that child swimmers rose from 200 to 450. Which trap is this?`]: {
    question: r`After a farmers market began taking card payments, weekly shoppers under 30 rose from 150 to 420, and shoppers 30 and over rose from 900 to 930. A student concludes that the change's effect was concentrated among younger shoppers.

Which choice most effectively uses these data to support the student's conclusion?`,
    options: [r`Shoppers under 30 rose from 150 to 420, while those 30 and over rose only from 900 to 930.`, r`Shoppers under 30 nearly tripled after the change, rising from 150 to 420 a week.`, r`Total weekly shoppers rose from 1,050 to 1,350 after the market took card payments.`, r`Shoppers 30 and over rose from 900 to 930, a gain of just 30 a week after the change.`],
    correctAnswer: 0,
    explanation: r`"Concentrated among younger shoppers" is a comparison, so the large gain under 30 must sit beside the small gain at 30 and over in one option. The option on younger shoppers alone is the half: older shoppers might have tripled too. The older-only option is the other half, and the total of 1,050 to 1,350 merges the two groups.`,
  },
  [r`A student doubts that a loyalty card raised a cafe's sales. An option reports the headline result: sales at the cafe rose 9 percent. Why is it wrong, and what does a skeptic cite?`]: {
    question: r`One school added a reading app; a nearby school did not. Mean reading scores went from 64 to 70 at the school with the app and from 63 to 69 at the school without it. A student doubts that the app deserves credit for the rise.

Which choice most effectively uses these data to support the student's doubt?`,
    options: [r`At the school with the app, reading scores rose from 64 to 70, a gain of 6 points.`, r`In the later year, the school with the app scored 70 and the other school scored 69.`, r`In the first year, the two schools began close together, at 64 and 63 points.`, r`Scores rose 6 points at the school with the app and 6 at the school without it.`],
    correctAnswer: 3,
    explanation: r`The student doubts the app, so the evidence is the comparison: scores rose just as much where nothing changed. The 64-to-70 option is the headline figure the app's makers would quote, so it argues for the other side. The later-year and first-year options each give a single year, which shows no rise at all.`,
  },
  [r`An option gives a combined total for two groups, or says how many people used a new service. Can it support 'the effect was concentrated in one group'?`]: {
    question: r`A student concludes that a new late-night campus shuttle raised evening-class attendance mainly among students who live off campus.

Which finding, if accurate, would best support this conclusion?`,
    options: [r`Total attendance at evening classes rose from 2,000 to 2,600 after the shuttle began.`, r`Off-campus attendance rose by 550 students, while on-campus attendance rose by 50.`, r`About 700 students rode the shuttle to evening classes during its first term.`, r`Average attendance per evening class rose from 40 students to 52 students.`],
    correctAnswer: 1,
    explanation: r`"Mainly among off-campus students" places the effect in one group, so the evidence must split the gain by group: 550 against 50. The total and the per-class average merge both groups and cannot place the gain in either. The count of riders shows how many used the shuttle, not what it did to attendance.`,
  },
  [r`A claim about a novel names a route: a character shows grief 'through what she does, never through anything she says'. What do you do before weighing the quotations?`]: {
    question: r`A student argues that in a novel, the cook Ottilie shows her anger at her employer only through her cooking and never in words.

Which quotation from the novel most effectively illustrates the student's claim?`,
    options: [r`"Ottilie told the master to his face that his guests were ungrateful, and so was he."`, r`"The night the master cut her wages, Ottilie burned his roast and sent it up without a word."`, r`"Ottilie had cooked in the house for thirty years and knew every dish the master liked."`, r`"The other servants agreed that Ottilie was angry with the master that whole winter."`],
    correctAnswer: 1,
    explanation: r`The restriction is "only through her cooking and never in words," so read each quotation for a violation. The burned roast sent up "without a word" is anger through cooking with no speech. Telling the master "to his face" breaks the restriction, however strong the anger. The thirty-years quotation shows no anger, and the servants' view is other people's opinion with no act shown.`,
  },
  [r`A claim says a coach 'teaches by example, not by instruction'. One quotation has the coach declaring that instructions never helped any player. Does it illustrate the claim?`]: {
    question: r`The chef Lena Ruiz insists that taste cannot be put into words. A student claims that Ruiz trains apprentices by having them taste her sauces beside their own, not by describing flavors.

Which quotation from Ruiz's memoir most effectively illustrates the student's claim?`,
    options: [r`"No recipe I have written has ever told a cook how a sauce should taste in the end."`, r`"My own mentor described every flavor to me in detail, and I learned little from it."`, r`"Apprentices ask me how much salt to add, and I tell them it depends on the day."`, r`"I set a spoon of my sauce beside each apprentice's pot and leave without comment."`],
    correctAnswer: 3,
    explanation: r`The claim describes a practice, so the quotation must show Ruiz doing it: the spoon set beside the apprentice's pot, with no comment, is tasting in place of describing. The no-recipe quotation states her belief that words fail, which is the premise, not the practice. The mentor quotation is about someone else, and the salt quotation is a spoken answer with no tasting in it.`,
  },
  [r`Two explanations compete, and the item asks for a finding that supports one of them specifically. What question do you ask of every option?`]: {
    question: r`A town's well water has turned salty. One explanation is that heavy pumping draws seawater inland; the other is that brine leaks from a road-salt yard at the edge of town. A student is looking for evidence that favors the pumping explanation in particular.

Which finding, if true, most directly supports it?`,
    options: [r`Salt rose in heavily pumped wells far from the yard but not in an unused well beside it.`, r`Salt levels in the town's wells have risen steadily over the past twelve years.`, r`The salt yard has stored more road salt each winter for the past twelve years.`, r`Inspectors found no cracks in the floors or walls of the yard's storage sheds.`],
    correctAnswer: 0,
    explanation: r`The pumping account predicts salt where wells are pumped even far from the yard, and the leak account predicts salt beside the yard even in an unused well, so this finding favors pumping alone. The steady rise is what both accounts explain. The growing salt store fits the leak account, and the sound sheds only weaken the rival without supplying evidence for pumping.`,
  },
  [r`Frogs are vanishing from a pond; a fungus and a new predator fish are the two suspects. An option says the fungus is too scarce there to harm frogs. Is that the best support for the fish account?`]: {
    question: r`Two accounts compete for a deer herd's decline: a parasite, or a run of harsh winters. A student seeking support for the parasite account cites this finding: the past five winters were milder than average.

Which choice best describes the finding?`,
    options: [r`It is the best support, because it rules out the only rival explanation offered.`, r`It supports neither view, because both accounts already predict mild winters.`, r`It weakens the rival account but gives no positive evidence for the parasite.`, r`It favors the harsh-winter account, because it shows the weather was unusual.`],
    correctAnswer: 2,
    explanation: r`Mild winters count against the harsh-winter account, but they say nothing in favor of the parasite: a third cause could be at work. Ruling out one rival is not the same as supplying a result the parasite account predicts. The finding does not favor the harsh-winter account, and the parasite account makes no prediction about winters at all.`,
  },
  [r`An option restates the fact both accounts are trying to explain ('frogs declined at most ponds'), or a fact the text calls already accepted. Which trap is this, and why does it fail?`]: {
    question: r`Two accounts explain why a river's salmon run shrank: a new dam blocks fish from reaching upstream spawning beds, or warmer water is killing eggs throughout the river. A student wants evidence for the dam account specifically.

Which finding, if true, most directly supports the dam account?`,
    options: [r`Salmon numbers in the river have fallen by more than half since the dam was built.`, r`The dam is now the largest structure on the river and stands over thirty meters tall.`, r`River temperatures have risen by about two degrees over the last twenty years.`, r`Salmon still spawn in large numbers below the dam but have vanished above it.`],
    correctAnswer: 3,
    explanation: r`Warm water would harm eggs on both sides of the dam, so spawning that continues below it and stops above it is a result only the dam account predicts. The fall in salmon numbers is the fact both accounts exist to explain. The dam's size is a detail the warm-water account can live with, and the temperature rise favors the rival.`,
  },
  [r`An option offers a number that would be perfect support, but the table has no such row, or the option reaches it with an inference after 'so'. What do you do?`]: {
    question: r`A gym opened at 5 a.m. instead of 7 a.m. Members using it before 7 a.m. rose from 120 to 310 a week, and total membership rose from 2,000 to 2,050. A student concludes that the early hours mostly drew existing members to a new time.

Which choice most effectively uses these data to support the student's conclusion?`,
    options: [r`Membership rose from 2,000 to 2,050, so the early hours brought in fifty new members.`, r`Early users rose by 190 while total membership rose by only 50 over the same period.`, r`Of the 310 early users, 260 had held memberships for more than a year beforehand.`, r`Early users rose from 120 to 310, so the new hours were a great success for the gym.`],
    correctAnswer: 1,
    explanation: r`Membership grew by only 50, far less than the 190 extra early users, so most of those early users must have been members already: that option supports the conclusion from the given numbers. The 260 long-time members figure would be perfect support, but nothing in the data reports it. The fifty-new-members option draws an inference after "so" that the numbers do not give, and the success option ignores who the early users were.`,
  },
  [r`A conclusion says 'Brand X batteries outlast Brand Y only in cold weather'. How many comparisons must the evidence give?`]: {
    question: r`Drying times for two shirts were 40 minutes (cotton) and 70 minutes (wool) in the sun, and 120 minutes (cotton) and 115 minutes (wool) in the shade. A student concludes that the cotton shirt dries faster than the wool shirt only in the sun.

Which choice most effectively uses these data to support the student's conclusion?`,
    options: [r`In the sun, the cotton shirt dried in 40 minutes and the wool shirt in 70 minutes.`, r`The cotton shirt dried in 40 minutes in the sun but took 120 minutes in the shade.`, r`Cotton beat wool in the sun, 40 minutes to 70, but not in the shade, 120 to 115.`, r`In the shade, the wool shirt dried in 115 minutes and the cotton shirt in 120.`],
    correctAnswer: 2,
    explanation: r`"Only" makes two claims: cotton wins in the sun and does not win in the shade, so the evidence needs all four times. The sun-only option proves "faster in the sun" and leaves "only" unsupported, and the shade-only option is the other half. The option comparing cotton in the sun with cotton in the shade compares a shirt with itself, not with wool.`,
  },
  [r`A conclusion has the form 'it is C, not B as such': for example, 'it is the added salt, not the long cooking as such, that toughens the beans'. Which rows must the evidence set side by side?`]: {
    question: r`Minutes taken to fall asleep: people who used a phone at night with its night filter off, 42; with the filter on, 18; people who used no phone at night, 17. A student concludes that it is the screen's light, not phone use as such, that delays sleep.

Which choice most effectively uses these data to support the student's conclusion?`,
    options: [r`Phone users fell asleep in 42 minutes with the filter off but 18 with it on, near the 17 for non-users.`, r`Phone users with the filter off took 42 minutes to fall asleep, far more than the 17 for non-users.`, r`Phone users with the filter on took 18 minutes to fall asleep, about the same as the 17 for non-users.`, r`Phone users took 42 and 18 minutes, an average of 30, against 17 minutes for people without phones.`],
    correctAnswer: 0,
    explanation: r`The conclusion needs phone use with the light against phone use without it (42 against 18), and phone use without the light against no phone (18 beside 17). Only one option sets both comparisons side by side. Comparing 42 with 17 is what someone blaming phone use itself would cite, the 18-beside-17 option is half the case, and the average of 30 merges the two phone rows.`,
  },
  [r`Two groups both recovered after a setback, and one of them also got a program. The conclusion: that group recovered 'by more than the recovery the two shared'. What must the evidence show?`]: {
    question: r`A frost in 2021 cut the harvest at two orchards. Orchard A then installed wind machines; Orchard B did not. Harvests in tonnes were A: 90 (2020), 40 (2021), 95 (2023) and B: 88 (2020), 42 (2021), 70 (2023). A student concludes that A recovered by more than the recovery the orchards shared.

Which choice most effectively uses these data to support the student's conclusion?`,
    options: [r`From 2021 to 2023, A gained 55 tonnes to B's 28, and only A passed its 2020 harvest.`, r`Orchard A rose from 40 tonnes in 2021 to 95 in 2023, above its 2020 harvest of 90.`, r`Both orchards lost about half their crop in 2021, falling to 40 and 42 tonnes.`, r`Both orchards harvested more in 2023 than in 2021, reaching 95 and 70 tonnes.`],
    correctAnswer: 0,
    explanation: r`"More than the shared recovery" needs the two gains side by side: 95 minus 40 is 55 for A, and 70 minus 42 is 28 for B. The option on Orchard A alone cannot separate the wind machines from whatever lifted both orchards. The frost-loss option shows the shared setback, and the both-rose option shows only the shared recovery.`,
  },
  [r`A student says a program's effect cannot be judged from the figures, because the two groups 'were unlike from the outset'. Which cells of the table are the evidence?`]: {
    question: r`Mean public-speaking confidence, out of 10, for students who chose to join a debate club was 7.5 at the start of the year and 8.5 at the end; for other students it was 4.0 and 4.5. A student argues that these figures cannot show the club built confidence, since joiners were unlike the others from the outset.

Which choice most effectively uses these data to support the student's argument?`,
    options: [r`Club members' scores rose by 1.0 point, twice the 0.5-point gain of the others.`, r`At year's end, club members scored 8.5, well above the 4.5 of the other students.`, r`At the start of the year, club members scored 7.5, against 4.0 for the others.`, r`The other students' scores barely changed, from 4.0 at the start to 4.5 at the end.`],
    correctAnswer: 2,
    explanation: r`The conclusion rests on a difference that existed before the club, so the evidence is the start-of-year figures read across the groups: 7.5 against 4.0. The comparison of gains is the club's own evidence and argues for the view the student doubts. The year-end figures and the other students' row say nothing about where the groups began relative to each other.`,
  },
  [r`An item asks for the quotation in which an author states a general claim. One quotation warmly praises a single case that fits the claim. Do you keep it?`]: {
    question: r`In an essay, the garden designer Odile Ferrand contends that a garden's beauty depends less on its rare plants than on how its paths lead the eye. A student wants a quotation in which Ferrand states this general claim.

Which quotation most effectively illustrates the student's aim?`,
    options: [r`"The paths at Wendley Hall carry the eye so well that I hardly noticed its plants."`, r`"Plant whatever you like; a garden is made or lost by where its paths send the eye."`, r`"A garden without rare plants is a poor thing, however cleverly its paths are laid."`, r`"Gardening is the slowest of the arts, and few who practice it live to see the result."`],
    correctAnswer: 1,
    explanation: r`The general quotation applies to any garden and keeps the ranking: plants matter little ("plant whatever you like"), paths decide. The Wendley Hall quotation praises paths in a single garden, which is an example of the claim, not a statement of it. The rare-plants quotation reverses the ranking, and the slow-art quotation is off the claim entirely.`,
  },
  [r`A conclusion says a change 'moved customers from one day to another and added none'. What number, not printed in the table, do you compute?`]: {
    question: r`A theater cut ticket prices for Tuesday shows. Average tickets sold went from 300 to 650 on Tuesdays and from 900 to 550 on Fridays. A student concludes that the cut moved audiences from Friday to Tuesday and added none across the two nights.

Which choice most effectively uses these data to support the student's conclusion?`,
    options: [r`Tuesday sales rose from 300 tickets to 650 after the price cut, a gain of 350.`, r`Friday sales fell from 900 tickets to 550, so Friday now sells fewer than Tuesday.`, r`After the price cut, the two nights together sold 1,200 tickets, 650 on Tuesday.`, r`Tuesday gained 350 tickets as Friday lost 350, so the two-night total stayed 1,200.`],
    correctAnswer: 3,
    explanation: r`"Moved, not added" is a claim that the total did not change: 300 plus 900 and 650 plus 550 both make 1,200. Only one option gives the gain, the matching loss and the unchanged total. The Tuesday gain alone is the theater's headline and suggests new customers, the Friday option compares the nights after the cut, and the after-only total has nothing to compare it with.`,
  },
  [r`A table gives each group's rate and its size. The conclusion: one group has the highest rate, but most of the people who did the thing come from other groups. What do you compute?`]: {
    question: r`In a survey of three districts, 70 percent of Old Town's 300 residents read e-books, as did 40 percent of Riverside's 1,000 residents and 25 percent of Hillcrest's 2,000. A student concludes that e-book reading is most common in Old Town but that most e-book readers live elsewhere.

Which choice most effectively uses these data to support the student's conclusion?`,
    options: [r`Old Town had the highest share, 70 percent, against 40 and 25 in the other districts.`, r`Old Town's 70 percent is 210 readers, against 900 e-book readers in the other districts.`, r`Hillcrest had 2,000 of the 3,300 residents surveyed, more than the other two combined.`, r`Hillcrest had the lowest share, 25 percent, so it has the fewest e-book readers of all.`],
    correctAnswer: 1,
    explanation: r`The second clause counts readers, so multiply share by residents: 210 in Old Town, 400 in Riverside and 500 in Hillcrest, and 400 plus 500 is 900. The highest-share option covers the first clause only. The 2,000-of-3,300 option counts residents surveyed, not readers, and the fewest-readers option is false, since Hillcrest's 500 is the largest count.`,
  },
  [r`Use per item fell while the number of items rose. What must you do before accepting any statement about total use?`]: {
    question: r`A farm switched to drip irrigation. Water used per hectare fell from 5,000 to 4,000 liters a week, while the land irrigated grew from 20 to 30 hectares. A student concludes that the farm uses less water per hectare but more water in total.

Which choice most effectively uses these data to support the student's conclusion?`,
    options: [r`Water per hectare fell from 5,000 to 4,000 liters, a saving of a fifth on each hectare.`, r`Irrigated land rose from 20 to 30 hectares, so the farm now waters half again as much.`, r`Water per hectare fell by a fifth while land rose by half, so total use fell by a fifth.`, r`Water per hectare fell to 4,000 liters, but weekly use rose from 100,000 to 120,000.`],
    correctAnswer: 3,
    explanation: r`Total water is liters per hectare times hectares: 5,000 × 20 = 100,000 before and 4,000 × 30 = 120,000 after. Only the option with the per-hectare fall and the rising total covers both clauses. The saving-of-a-fifth option serves the first clause alone, the land option the second, and the option claiming total use fell carries the per-hectare saving over to the total without multiplying.`,
  },
  [r`A claim says a narrator judges her brother's jokes 'both cruel and funny, and withdraws neither judgment'. One quotation says she sees now that the jokes were never really cruel. Why is it wrong?`]: {
    question: r`In a memoir, the writer recalls the curfew her grandfather set when she was sixteen. A student claims that she presents his rules as stifling at the time and wise in hindsight, and states both judgments without softening either.

Which quotation from the memoir most effectively illustrates the student's claim?`,
    options: [r`"His rules kept me from every party my friends attended, and I still resent each one."`, r`"I see now that his rules were never strict at all, only a quiet way of keeping me safe."`, r`"His rules smothered my whole sixteenth year, and every one of them, I now see, was wise."`, r`"The farmhouse was drafty and far from town, but it taught me to love the quiet hills."`],
    correctAnswer: 2,
    explanation: r`The claim needs "stifling then" and "wise now" with neither withdrawn: "smothered my whole sixteenth year" and "I now see, was wise" stand side by side. The never-strict quotation blends the two, since the later view cancels the earlier one. The resent quotation is the half, with no hindsight, and the farmhouse quotation has two parts that are not about the rules.`,
  },
  [r`A conclusion says a figure fell (or rose). An option gives only the 'after' values, or both groups' values for a single year. Can it support the conclusion?`]: {
    question: r`A student concludes that the share of a town's commuters who walk to work rose between 2015 and 2025.

Which finding, if accurate, would best support this conclusion?`,
    options: [r`The share of commuters who walked rose from 8 percent in 2015 to 13 percent in 2025.`, r`In 2025, 13 percent of the town's commuters walked, the highest of any nearby town.`, r`In 2015, 8 percent of the town's commuters walked, against 12 percent in the next town.`, r`In 2025, 13 percent of commuters walked to work and 61 percent drove to their jobs.`],
    correctAnswer: 0,
    explanation: r`A rise needs a before and an after for the same town: 8 percent in 2015 and 13 percent in 2025. The 2025-only options give a single value, which cannot show a change, however high it is. The 2015 option compares two towns in one year, which shows a gap between them, not a rise.`,
  },
}
