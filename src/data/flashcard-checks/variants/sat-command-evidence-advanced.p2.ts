import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-command-evidence-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A conclusion says 'Brand X batteries outlast Brand Y only in cold weather'. How many comparisons must the evidence give?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student concludes that Fertilizer P raises tomato yields more than Fertilizer Q only in sandy soil. Which pair of comparisons must the evidence contain?`,
        options: [r`P against Q in sandy soil, and P in sandy soil against P in clay soil`, r`P against Q in sandy soil, and Q in sandy soil against Q in clay soil`, r`P against Q in sandy soil alone, since that is where the claim says P wins`, r`P against Q in sandy soil, and P against Q in clay soil, where P does not win`],
        correctAnswer: 3,
        explanation: r`"Only" adds a second claim: P beats Q in sandy soil and does not beat Q elsewhere, so both comparisons set P against Q. The sandy-soil-alone option proves the first claim and leaves "only" unsupported. The options comparing P with P, or Q with Q, across soils compare a fertilizer with itself, but the conclusion compares the two fertilizers.`,
      },
      {
        question: r`Times to a full charge were 45 minutes (new phone) and 80 minutes (old phone) on a fast charger, and 150 minutes for both phones on a standard charger. A student concludes that the new phone charges faster than the old one only on a fast charger.

Which choice most effectively uses these data to support the student's conclusion?`,
        options: [r`On the fast charger, the new phone charged in 45 minutes and the old one in 80.`, r`The new phone won on the fast charger, 45 to 80, but tied at 150 on the standard one.`, r`The new phone charged in 45 minutes on the fast charger but 150 on the standard one.`, r`On the standard charger, both the new phone and the old one took 150 minutes.`],
        correctAnswer: 1,
        explanation: r`"Only" needs both comparisons: the new phone wins on the fast charger (45 against 80) and does not win on the standard one (a tie at 150). The fast-charger option is the half and leaves "only" unsupported, and the standard-charger option is the other half. The 45-against-150 option compares the new phone with itself, not with the old one.`,
      },
    ],
  },
  [r`A conclusion has the form 'it is C, not B as such': for example, 'it is the added salt, not the long cooking as such, that toughens the beans'. Which rows must the evidence set side by side?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student concludes that it is the sugar in sports drinks, not the drinks as such, that harms teeth. Groups drank a sugary sports drink, a sugar-free sports drink, or water only. Which comparisons does the evidence need?`,
        options: [r`Sugary against sugar-free drink, and sugar-free drink against water only`, r`Sugary drink against water only, which shows how much harm the drinks do`, r`Sugar-free drink against water only, which shows the drink alone is harmless`, r`The average of both drinks against water, to show the drinks' overall effect`],
        correctAnswer: 0,
        explanation: r`The conclusion has two clauses: sugar matters (sugary against sugar-free drink) and the drink without sugar does no harm (sugar-free drink against water). Only one option pairs both. Sugary drink against water is what someone blaming the drinks themselves would cite, sugar-free against water is half the case, and an average merges the two drink groups.`,
      },
      {
        question: r`Noise levels were 70 decibels in open-plan classrooms with bare walls, 48 in open-plan classrooms fitted with sound panels, and 47 in closed classrooms. A student concludes that it is the bare walls' echo, not the open plan as such, that makes rooms loud.

Which choice most effectively uses these data to support the student's conclusion?`,
        options: [r`Open-plan rooms with bare walls measured 70 decibels, far above 47 in closed rooms.`, r`Open-plan rooms with panels measured 48 decibels, near the 47 in closed rooms.`, r`Open-plan rooms measured 70 decibels with bare walls but 48 with panels, near closed rooms' 47.`, r`Open-plan rooms averaged 59 decibels across both kinds, against 47 in closed rooms.`],
        correctAnswer: 2,
        explanation: r`The evidence must show that open plans with and without bare walls differ (70 against 48) and that open plans without bare walls match closed rooms (48 beside 47). Only one option has both. The 70-against-47 comparison is what someone blaming the open plan would cite, the 48-beside-47 option is half the case, and the average of 59 merges the two open-plan rows.`,
      },
    ],
  },
  [r`Two groups both recovered after a setback, and one of them also got a program. The conclusion: that group recovered 'by more than the recovery the two shared'. What must the evidence show?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Two ski resorts both had a poor season in 2022. Resort North then added snowmaking; Resort South did not. Visitors, in thousands, were North: 80 (2021), 50 (2022), 85 (2024) and South: 78 (2021), 52 (2022), 70 (2024). A student wants to show that North recovered by more than the rebound the resorts shared.

Which calculation gives the needed evidence?`,
        options: [r`North's 2024 visitors minus North's 2021 visitors: 85 minus 80`, r`North's 2024 visitors minus South's 2024 visitors: 85 minus 70`, r`North's gain since 2022 against South's: 35 thousand against 18`, r`North's gain since 2022 alone: 85 minus 50, or 35 thousand visitors`],
        correctAnswer: 2,
        explanation: r`A larger recovery is a comparison of gains: North rose 35 thousand (85 minus 50) and South 18 thousand (70 minus 52). North's gain alone cannot separate the snowmaking from the shared rebound. The 2024 gap between resorts and North's change since 2021 compare the wrong numbers, since neither measures recovery from the bad season against the other resort's recovery.`,
      },
      {
        question: r`Two restaurants on one street lost diners during a road closure in 2023; afterward, one added outdoor seating. Weekly diners were, for the restaurant with seating, 600 (2022), 350 (2023), 650 (2024); for the other, 580, 340, 500. A student concludes that the restaurant with seating recovered by more than the rebound the two shared.

Which choice most effectively uses these data to support the student's conclusion?`,
        options: [r`Both restaurants lost about 250 diners a week during the 2023 road closure.`, r`The restaurant with seating rose from 350 diners in 2023 to 650 in 2024.`, r`Both restaurants drew more diners in 2024 than in 2023, at 650 and 500.`, r`The restaurant with seating gained 300 diners after 2023, the other only 160.`],
        correctAnswer: 3,
        explanation: r`"More than the shared rebound" needs both gains side by side: 650 minus 350 is 300, and 500 minus 340 is 160. The option on the seating restaurant alone cannot separate the seating from whatever lifted both. The road-closure option shows the shared loss, and the both-drew-more option shows only the shared rebound.`,
      },
    ],
  },
  [r`A student says a program's effect cannot be judged from the figures, because the two groups 'were unlike from the outset'. Which cells of the table are the evidence?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student argues that a new sleep routine cannot be judged by comparing two hospital wards, because patients on the ward that adopted it were sicker from the start. The table gives each ward's illness score at admission, at discharge, and the change between them.

Where is the evidence for the student's argument?`,
        options: [r`The change column, comparing how much each ward's patients improved`, r`The admission column, read across the two wards side by side`, r`The discharge column, read across the two wards side by side`, r`The routine ward's row, read from admission through to discharge`],
        correctAnswer: 1,
        explanation: r`The argument is about where the wards began, so the evidence is the admission column read across both wards. The change column is the routine's own evidence and answers a different question. The discharge column shows where the wards ended, and one ward's row says nothing about the other ward's starting point.`,
      },
      {
        question: r`Employees who chose standing desks had 3 back-pain days a month at the start of a year and 1 at the end; other employees had 7 and 6. A student argues that the figures cannot show the desks helped, since those who chose them had less back pain from the outset.

Which choice most effectively uses these data to support the student's argument?`,
        options: [r`Standing-desk users began with 3 back-pain days a month, against 7 for the others.`, r`Standing-desk users lost 2 back-pain days a month, twice the others' drop of 1.`, r`After a year, standing-desk users had 1 back-pain day a month and the others 6.`, r`Employees without standing desks went from 7 back-pain days a month to 6.`],
        correctAnswer: 0,
        explanation: r`The conclusion rests on a difference before the desks, so the evidence is the starting figures read across the groups: 3 against 7. The comparison of drops is the desks' own evidence and argues for the view the student doubts. The end-of-year figures and the other employees' row say nothing about how the groups compared at the start.`,
      },
    ],
  },
  [r`An item asks for the quotation in which an author states a general claim. One quotation warmly praises a single case that fits the claim. Do you keep it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`An essayist contends that a good teacher is measured by the questions students learn to ask, not by the answers they memorize. Which quotation states this general claim?`,
        options: [r`"In Mr. Arne's class, my daughter learned to ask questions she had never thought of."`, r`"A teacher must give answers first, for no one asks good questions knowing nothing."`, r`"Good teachers give students both sound answers and the habit of asking questions."`, r`"Judge any teacher by what the students learn to ask, not by what they can recite."`],
        correctAnswer: 3,
        explanation: r`The general quotation covers "any teacher" and keeps the ranking: questions over recited answers. The Mr. Arne quotation is a single case, which is evidence for the claim, not a statement of it. The answers-first quotation reverses the ranking, and the both quotation drops the contrast by valuing answers and questions equally.`,
      },
      {
        question: r`A historian argues that wars are decided more by supply than by battle. An item asks for the quotation in which she states this general claim. Which quotation is evidence for the claim but not a statement of it?`,
        options: [r`"Armies win by their wagons far more often than by their charges."`, r`"Battles, not baggage trains, have settled the fate of nations."`, r`"Napier's army starved at Kell before a single shot was fired."`, r`"Military history is too often written by those who never served."`],
        correctAnswer: 2,
        explanation: r`The Napier quotation is a single case that fits the claim, so it is evidence for it, not a statement of it; on a real item it is the trap. The wagons quotation states the general claim. The battles quotation reverses it, and the quotation about who writes military history is off the claim.`,
      },
    ],
  },
  [r`A conclusion says a change 'moved customers from one day to another and added none'. What number, not printed in the table, do you compute?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A ski lift began offering cheaper weekday passes. Weekday riders rose from 1,000 to 1,800 and weekend riders fell from 3,000 to 2,200. Before judging the claim that the passes moved riders and added none, what should a student compute?`,
        options: [r`The total for each year: 4,000 before the change and 4,000 after`, r`The weekday gain alone: 1,800 minus 1,000, or 800 riders`, r`The weekend loss alone: 3,000 minus 2,200, or 800 riders`, r`The weekday share after the change: 1,800 of 4,000 riders`],
        correctAnswer: 0,
        explanation: r`"Moved, not added" is a claim that the total did not change, so add each year: 1,000 plus 3,000 and 1,800 plus 2,200 both make 4,000. The weekday gain alone suggests new riders. The weekend loss alone and the weekday share each leave out the comparison of totals that the claim depends on.`,
      },
      {
        question: r`A bakery began a Monday discount. Monday customers rose from 200 to 500 and Saturday customers fell from 800 to 650. A student concludes that the discount moved some customers from Saturday but also drew new ones.

Which choice most effectively uses these data to support the student's conclusion?`,
        options: [r`Monday gained 300 customers after the discount, rising from 200 to 500.`, r`Monday gained 300 as Saturday lost 150, so the two days' total rose by 150.`, r`Saturday lost 150 customers, falling from 800 to 650 after the discount.`, r`Monday gained 300 as Saturday lost 150, so the total stayed at 1,000.`],
        correctAnswer: 1,
        explanation: r`Add each column: 200 plus 800 is 1,000 before, and 500 plus 650 is 1,150 after, so the total rose by 150 while Saturday lost 150. Only that option shows both the shift and the new customers. The Monday gain and the Saturday loss each give one day, and the option claiming the total stayed at 1,000 got the sum wrong.`,
      },
    ],
  },
  [r`A table gives each group's rate and its size. The conclusion: one group has the highest rate, but most of the people who did the thing come from other groups. What do you compute?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In a school, 60 percent of the 200 seniors, 30 percent of the 600 juniors and 10 percent of the 900 sophomores signed up for a volunteer day. Which group supplied the most sign-ups?`,
        options: [r`Seniors, with 120 sign-ups, since they had the highest rate`, r`Sophomores, since with 900 students they were the largest group`, r`Juniors, with 180 sign-ups, more than either of the other groups`, r`All three groups supplied about the same number of sign-ups`],
        correctAnswer: 2,
        explanation: r`Multiply rate by size: 60 percent of 200 is 120, 30 percent of 600 is 180, and 10 percent of 900 is 90, so juniors supplied the most. The seniors option trusts the highest rate, and the sophomores option counts students rather than sign-ups. The counts of 120, 180 and 90 are not about the same.`,
      },
      {
        question: r`In a town survey, 60 percent of 500 rural households, 40 percent of 2,000 suburban households and 15 percent of 4,000 urban households own a dog. A student concludes that dog ownership is least common in urban households, yet more urban households than rural ones own a dog.

Which choice most effectively uses these data to support the student's conclusion?`,
        options: [r`Only 15 percent of urban households have a dog, but that is 600, against 300 rural.`, r`Urban households number 4,000, eight times the 500 rural households surveyed.`, r`Only 15 percent of urban households have a dog, against 60 percent of rural ones.`, r`Suburban households with dogs number 800, more than any other kind of household.`],
        correctAnswer: 0,
        explanation: r`The second clause counts households with dogs, so multiply: 15 percent of 4,000 is 600 and 60 percent of 500 is 300. Only that option gives the lowest rate and the larger count. The 4,000-against-500 option counts all households, not dog owners, the 15-against-60 option covers the first clause only, and the suburban figure is accurate but off the comparison.`,
      },
    ],
  },
  [r`Use per item fell while the number of items rose. What must you do before accepting any statement about total use?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A city replaced its 1,000 streetlights, each using 100 watts, with 2,000 new streetlights, each using 60 watts. What happened to the total power the streetlights use?`,
        options: [r`It fell by 40 percent, the same as the saving on each light`, r`It rose by a fifth, from 100,000 watts to 120,000 watts`, r`It doubled, from 100,000 watts to 200,000, with the number of lights`, r`It stayed the same, since the savings cancel out the new lights`],
        correctAnswer: 1,
        explanation: r`Multiply per-light power by the number of lights: 100 × 1,000 = 100,000 watts before and 60 × 2,000 = 120,000 watts after, a rise of a fifth. The 40 percent fall carries the per-light saving over to the total without multiplying. The doubling ignores the saving on each light, and the same-total option guesses that the two changes cancel.`,
      },
      {
        question: r`A printer's new cartridges use 1.5 milliliters of ink per page instead of 2, while an office's printing rose from 10,000 to 16,000 pages a month. A student concludes that the cartridges use less ink per page but that the office's monthly ink use rose.

Which choice most effectively uses these data to support the student's conclusion?`,
        options: [r`Ink per page fell from 2 to 1.5 milliliters, a saving of a quarter on every page.`, r`Ink per page fell by a quarter, so monthly ink use fell from 20 liters to 15 liters.`, r`Pages printed rose from 10,000 to 16,000 a month, an increase of 60 percent.`, r`Ink per page fell to 1.5 milliliters, but monthly use rose from 20 liters to 24 liters.`],
        correctAnswer: 3,
        explanation: r`Monthly ink is milliliters per page times pages: 2 × 10,000 = 20,000 milliliters, or 20 liters, and 1.5 × 16,000 = 24,000 milliliters, or 24 liters. Only the option with the per-page fall and the rising total covers both clauses. The quarter-saving option and the pages option each cover one clause, and the 15-liter option applies the per-page saving to the old page count.`,
      },
    ],
  },
  [r`A claim says a narrator judges her brother's jokes 'both cruel and funny, and withdraws neither judgment'. One quotation says she sees now that the jokes were never really cruel. Why is it wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student claims that a critic presents a novel as badly plotted and yet deeply moving, and lets both judgments stand. Which quotation from the review most effectively illustrates the claim?`,
        options: [r`"The plot creaks at every turn, and the book moved me more than any I read this year."`, r`"The plot creaks at first, though by the end I saw that its creaking was the point."`, r`"The plot creaks at every turn, and no reader should be asked to sit through it."`, r`"The prose is spare and the cover handsome, a pleasure both to hold and to read."`],
        correctAnswer: 0,
        explanation: r`The claim needs a flaw and a strength, with neither taken back: "creaks at every turn" and "moved me more than any" both stand. The creaking-was-the-point quotation blends them, since it withdraws the flaw. The sit-through-it quotation is the half, with no praise, and the prose-and-cover quotation has two parts that are not about the plot.`,
      },
      {
        question: r`A student claims that a diarist calls her move to the city both a loss and a rescue, and withdraws neither judgment. A quotation reads: "Leaving the valley felt like a loss, but I see now it was no loss at all, only a rescue."

Which phrase makes the quotation fail the claim?`,
        options: [r`"felt like a loss," because it states only the first judgment`, r`"Leaving the valley," because the claim concerns the city`, r`"it was no loss at all," because it withdraws the first judgment`, r`"only a rescue," because the claim never mentions a rescue`],
        correctAnswer: 2,
        explanation: r`"No loss at all" cancels the earlier "felt like a loss," which is blending, and the claim says neither judgment is withdrawn. "Felt like a loss" is the first judgment the claim needs, not the problem. Leaving the valley is the move to the city, and the claim does name a rescue.`,
      },
    ],
  },
  [r`A conclusion says a figure fell (or rose). An option gives only the 'after' values, or both groups' values for a single year. Can it support the conclusion?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student concludes that the gap between two schools' graduation rates narrowed between 2018 and 2024. What must the evidence contain?`,
        options: [r`Both schools' rates in 2024, to show the size of the gap`, r`One school's rates in 2018 and 2024, to show its change`, r`Both schools' rates in 2018, to show where the gap began`, r`Both schools' rates in both years, to show the gap shrink`],
        correctAnswer: 3,
        explanation: r`A narrowing gap is a change in a comparison, so the evidence needs the gap in 2018 and the gap in 2024, which takes both schools in both years. The 2024 rates show one gap, and the 2018 rates show another, with nothing to compare it with. One school's change says nothing about the other school.`,
      },
      {
        question: r`Lake clarity is measured by the depth at which a white disk lowered into the water disappears from view; the shallower the depth, the murkier the water. A student concludes that a lake's clarity declined from 2005 to 2025.

Which finding, if accurate, would best support this conclusion?`,
        options: [r`In 2025, a disk lowered into the lake vanished from view at a depth of 3 meters.`, r`A disk lowered into the lake vanished at 7 meters in 2005 but at 3 meters in 2025.`, r`In 2005, the disk vanished at 7 meters in this lake but at 9 meters in a nearby lake.`, r`In 2025, the disk vanished at 3 meters in this lake and at 8 meters in a nearby one.`],
        correctAnswer: 1,
        explanation: r`A decline needs a before and an after for the same lake: the disk vanished at 7 meters in 2005 and at 3 meters in 2025, so the water grew murkier. The 2025-only option gives one value, which cannot show a change. The two options comparing this lake with a nearby one in a single year show a gap between lakes, not a decline.`,
      },
    ],
  },
}
