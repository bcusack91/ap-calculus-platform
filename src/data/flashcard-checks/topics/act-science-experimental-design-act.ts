import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-science-experimental-design-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`A student chose watering amounts of 10, 20, 40 and 80 mL per day, used the same pot size for every plant, and recorded each plant's height after 3 weeks. Label each variable with the pick, record, keep test.`]: {
    question: r`A student wrapped four cups in 0, 1, 2 or 3 layers of felt. Each cup held 150 mL of water that started at 80°C, and after 20 minutes the student recorded the water temperatures: 41, 49, 55 and 60°C.

A classmate says the starting temperature of 80°C was the independent variable, because it is the first number in the procedure. Which response is correct?`,
    options: [
      r`Yes, because the student chose it before the test began.`,
      r`No, because it was the result recorded after 20 minutes.`,
      r`No, because it was the same in every cup, so it was kept.`,
      r`Yes, because it set the final temperature of every cup.`,
    ],
    correctAnswer: 2,
    explanation: r`The independent variable must take different values in different trials, and every cup started at 80°C, so the starting temperature was kept: it is controlled. The number of felt layers was picked (0 to 3), so it is independent. The result recorded after 20 minutes is the final temperature, not the starting one, and the same starting value in every cup cannot explain why the final temperatures differ.`,
  },
  [r`Dishes of seeds are sprayed with 0, 1, 2 or 4 g/L of salt, all at 22°C, and 19, 15, 9 and 2 seeds sprout. Which dish is the control, and what is the effect of 2 g/L of salt?`]: {
    question: r`A gardener sprayed four groups of identical cabbage plants each day with plain water or with 5, 10 or 20 mL of a garlic spray, all kept at 25°C. After two weeks, the mean numbers of leaves damaged by beetles were 40, 31, 22 and 12.

What was the effect of the 10 mL dose on the number of damaged leaves?`,
    options: [r`18 fewer damaged leaves`, r`9 fewer damaged leaves`, r`22 fewer damaged leaves`, r`28 fewer damaged leaves`],
    correctAnswer: 0,
    explanation: r`The plain-water group is the control, so the effect of 10 mL is its difference from that group: 40 − 22 = 18 fewer damaged leaves. 9 compares with the 5 mL group, which is the lowest dose but still a treatment. 22 is the raw count for the 10 mL group, not a difference, and 28 is the effect of the 20 mL dose (40 − 12).`,
  },
  [r`A pain drug is dissolved in a sweet syrup, and patients may feel better just because they expect to. What should the control group receive?`]: {
    question: r`A company claims that a vitamin mixed into a fruit-flavored gummy improves focus. Students in the study will rate their own focus each afternoon for a month.

Which comparison group would best show the effect of the vitamin itself?`,
    options: [
      r`Students who eat no gummy at all during the month`,
      r`Students who eat twice as many vitamin gummies`,
      r`Students who take the same vitamin as a tablet`,
      r`Students who eat a matching gummy with no vitamin`,
    ],
    correctAnswer: 3,
    explanation: r`A matching gummy with no vitamin is a placebo: it differs from the treatment only in the vitamin, and it captures any lift in focus that comes from expecting to be helped or from the gummy itself. Students who eat nothing know they are untreated, so their ratings mix the vitamin's effect with expectation. A double dose and a tablet are both treatments with the vitamin, so neither is a baseline.`,
  },
  [r`A stem asks 'Which question was the experiment designed to answer?' How do you build the answer, and which choices can be crossed out at once?`]: {
    question: r`A student poured 500 mL of water into each of four identical bottles and added 0, 2, 4 or 6 drops of dish soap. Each bottle was capped and shaken for 10 s, and the student measured the height of the foam.

Which question was the experiment designed to answer?`,
    options: [
      r`Does the shaking time affect the height of the foam?`,
      r`Does the amount of soap affect the foam's height?`,
      r`Does the foam's height change the amount of soap?`,
      r`Does the volume of water affect the foam's height?`,
    ],
    correctAnswer: 1,
    explanation: r`The student picked the drops of soap and recorded the foam height, so the question links soap to foam. Shaking time (10 s) and water volume (500 mL) were the same in every bottle, so the experiment cannot test either. The choice that asks whether foam height changes the amount of soap reverses the two variables.`,
  },
  [r`A procedure says a student rinsed the probe between samples and zeroed the balance with the empty dish on it. How do you find the job of a step like this?`]: {
    question: r`A student released a toy car from the same mark on a ramp and measured how far it rolled across sand, then gravel, then carpet. Before each run, the student wiped the car's wheels with a dry cloth.

What is the most likely reason the student wiped the wheels?`,
    options: [
      r`To keep grit from the last surface from changing the run`,
      r`To make every run start from the same point on the ramp`,
      r`To make the wheels the independent variable of the study`,
      r`To let the distance rolled be found by subtracting`,
    ],
    correctAnswer: 0,
    explanation: r`If the wiping were skipped, sand or gravel stuck to the wheels could change how far the car rolled on the next surface, so the step removes carryover. Starting from the same mark is a true reason for a different step, the release point. The wheels were the same in every run, so they were not varied, and the distance was measured directly, not found by subtracting.`,
  },
  [r`In a study, the people scoring the results are not told which subjects got the treatment. What is this step called, and what does it prevent?`]: {
    question: r`In a test of an acne cream, half of the patients used the cream and half used a look-alike cream with no medicine. A doctor who knew which patients used the real cream then rated each patient's skin, and the real-cream group got better ratings.

Which change would most directly remove a flaw in how the skin was rated?`,
    options: [
      r`Have the patients use the cream twice as often each day`,
      r`Give the look-alike cream to a third group of patients`,
      r`Keep the doctor from knowing which cream each patient used`,
      r`Have the doctor rate the skin after six weeks, not four`,
    ],
    correctAnswer: 2,
    explanation: r`A doctor who knows who got the real cream may, without meaning to, rate those patients more kindly; blinding the doctor keeps that expectation out of the ratings. Using the cream more often or rating later changes the treatment or the timing, not the fairness of the rating. The look-alike group already exists, so a third group of it adds nothing.`,
  },
  [r`A student weighs an empty beaker, adds a sample, weighs it again, and reports the sample's mass. Which quantities were measured and which was calculated?`]: {
    question: r`A student timed a toy car with a stopwatch as it crossed a 2.0 m stretch of floor marked with a meter stick. The stopwatch read 4.0 s, the car's mass read 250 g on a balance, and the student reported an average speed of 0.5 m/s.

Which quantity was calculated rather than read from an instrument?`,
    options: [r`The time the trip took`, r`The car's average speed`, r`The distance crossed`, r`The mass of the car`],
    correctAnswer: 1,
    explanation: r`The speed came from dividing the distance by the time (2.0 m ÷ 4.0 s), so it was calculated. The time was read from the stopwatch, the distance from the meter stick and the mass from the balance, so all three were measured directly.`,
  },
  [r`A table lists four trials that each vary in surface, block mass and ramp angle. How do you pick the two trials that show the effect of surface alone?`]: {
    question: r`A student launched paper airplanes and measured how far each flew.

| Plane | Wingspan (cm) | Paper | Launch angle (°) | Distance (m) |
|---|---|---|---|---|
| 1 | 20 | printer | 10 | 6.2 |
| 2 | 20 | card stock | 10 | 4.8 |
| 3 | 25 | card stock | 20 | 5.5 |
| 4 | 25 | printer | 10 | 7.1 |

Which statement correctly uses a fair comparison to describe the effect of wingspan?`,
    options: [
      r`Planes 2 and 3 show that wider wings flew farther.`,
      r`Planes 1 and 3 show that wider wings flew less far.`,
      r`Planes 1 and 2 show that wider wings flew less far.`,
      r`Planes 1 and 4 show that wider wings flew farther.`,
    ],
    correctAnswer: 3,
    explanation: r`Planes 1 and 4 share printer paper and a 10° launch and differ only in wingspan, and the wider plane flew farther (7.1 m against 6.2 m). Planes 2 and 3 also differ in launch angle, and Planes 1 and 3 differ in all three variables, so both pairs are confounded. Planes 1 and 2 have the same wingspan, so they test paper, not wings.`,
  },
  [r`Trial 3 used felt, a 400 g block and a 30° ramp. Which trial should be added to show the effect of ramp angle on felt with a 400 g block?`]: {
    question: r`A student added yeast and sugar to warm water in a bottle and measured the circumference of a balloon stretched over the bottle's mouth after 30 minutes.

| Trial | Sugar (g) | Water (°C) | Yeast (g) | Circumference (cm) |
|---|---|---|---|---|
| 1 | 5 | 30 | 7 | 18 |
| 2 | 10 | 30 | 7 | 24 |
| 3 | 10 | 40 | 14 | 35 |

Which new trial, compared with Trial 3, would show the effect of the amount of yeast alone?`,
    options: [
      r`10 g sugar, 30°C water, 14 g yeast`,
      r`5 g sugar, 40°C water, 7 g yeast`,
      r`10 g sugar, 30°C water, 7 g yeast`,
      r`10 g sugar, 40°C water, 7 g yeast`,
    ],
    correctAnswer: 3,
    explanation: r`Copy Trial 3 (10 g, 40°C, 14 g) and change only the yeast: 10 g sugar, 40°C water, 7 g yeast. The trial with 30°C and 14 g changes the temperature instead, so it tests temperature. The 5 g sugar trial changes sugar and yeast together, and 10 g, 30°C, 7 g is just Trial 2, which differs from Trial 3 in two variables.`,
  },
  [r`Brand A batteries were tested outdoors in the morning and Brand B indoors in the afternoon, and A lasted longer. Why can't the student conclude that A lasts longer?`]: {
    question: r`Volunteers tested two sunscreens. Group X wore Sunscreen X at a beach in July, and Group Y wore Sunscreen Y at a city park in October. Group Y had much less sunburn.

Which statement best explains why the results do not show that Sunscreen Y blocks more sun?`,
    options: [
      r`The type of sunscreen was the same for both of the groups.`,
      r`The place and season changed along with the sunscreen.`,
      r`The amount of sunburn was the independent variable.`,
      r`The difference in sunburn between the groups was large.`,
    ],
    correctAnswer: 1,
    explanation: r`The groups differed in place and season as well as sunscreen, and July sun at a beach is far stronger than October sun in a park, so those differences could explain the result. Sunburn was the recorded result, which makes it dependent, and the sunscreen did differ between groups. A large difference does not rescue a comparison that changed three things at once.`,
  },
  [r`Volunteers chose for themselves whether to take a vitamin, and the vitamin group had fewer colds. What is the flaw in this design, and what fixes it?`]: {
    question: r`A clinic compared two exercise plans for knee patients. Patients who felt strong enough chose Plan A, and the rest were given Plan B. Both groups were treated at the same clinic, and the Plan A patients recovered faster.

What is the main weakness of this comparison?`,
    options: [
      r`The groups may have differed before the plans began.`,
      r`Both groups of patients were treated at one clinic.`,
      r`The recovery time was measured after each plan ended.`,
      r`Plan A was the variable the clinic set out to test.`,
    ],
    correctAnswer: 0,
    explanation: r`Patients who already felt stronger picked Plan A, so that group may have recovered faster with either plan; random assignment would spread strong and weak patients across both plans. Treating both groups at one clinic keeps a variable constant, which is good design. Measuring recovery after the plan and testing Plan A are simply how the study works, not flaws.`,
  },
  [r`To estimate how much the students at a school sleep, a researcher surveys only the members of the early-morning swim team. What is the flaw, and does surveying more swimmers fix it?`]: {
    question: r`A city wanted to know what share of its residents ride the bus each week. Surveyors interviewed 500 people waiting at bus stops, and 80% of them said they ride the bus weekly.

Which statement about the 80% estimate is most accurate?`,
    options: [
      r`It is fair, because 500 people is a large sample size.`,
      r`It is likely too low, because people at home were not asked.`,
      r`It is likely too high, because the sample favored riders.`,
      r`It is fair, because everyone in the sample gave an answer.`,
    ],
    correctAnswer: 2,
    explanation: r`People waiting at bus stops are far more likely to ride buses than residents as a whole, so this sampling bias pushes the estimate too high. A sample of 500 chosen this way is still biased. Leaving out people at home is part of the problem, but it makes the estimate too high, not too low, and a full response rate does not fix who was asked.`,
  },
  [r`A student's reaction time makes stopwatch readings run a little long or short, and the balance always reads 2 g high. Which of these errors does repeating trials and averaging reduce?`]: {
    question: r`A student measured the same leaf five times with a ruler whose first centimeter had broken off, reading the broken end as if it were 0 cm. Every reading came out about 1 cm longer than the leaf really is.

Which statement about this error is correct?`,
    options: [
      r`It is random, so averaging the five readings removes it.`,
      r`It is systematic, so averaging the readings leaves it.`,
      r`It is random, so measuring more leaves will remove it.`,
      r`It is systematic, so averaging the readings removes it.`,
    ],
    correctAnswer: 1,
    explanation: r`The broken ruler pushes every reading the same way, about 1 cm too long, so it is a systematic error, and averaging five readings that are all 1 cm high still gives a result 1 cm high. The fix is a sound ruler. Random error would scatter readings both high and low, which these readings do not do, and measuring more leaves keeps the same bias.`,
  },
  [r`Hot metal is dropped into water in an open cup, and some heat escapes to the air. Is the measured temperature rise of the water too big or too small, and does repeating help?`]: {
    question: r`A student found how much water a potted plant loses through its leaves by weighing the pot each day. The soil surface was left uncovered, so water also evaporated directly from the soil.

Compared with the true value, the plant's water loss found this way was most likely:`,
    options: [
      r`too low, because water lost from the soil was not counted.`,
      r`correct, because the same pot was weighed every day.`,
      r`correct, because the error cancels out over many days.`,
      r`too high, because water lost from the soil was counted too.`,
    ],
    correctAnswer: 3,
    explanation: r`The drop in mass includes water from the leaves and water from the bare soil, so the loss credited to the plant is too high. The soil adds water loss every day in the same direction, so it is a systematic error that does not cancel over many days. Weighing the same pot keeps the balance consistent but cannot separate the two sources of loss, and the soil's loss was counted, not missed.`,
  },
  [r`A bridge must hold at least 5 kg and use no more than 60 sticks, and the goal is the lowest mass. Which is a criterion, which is a constraint, and how do you choose the best design?`]: {
    question: r`Students designed water filters. Each filter had to remove at least 90% of the dirt and cost no more than 4.00 dollars. The goal was the fastest flow.

| Filter | Cost (dollars) | Dirt removed (%) | Flow (mL/min) |
|---|---|---|---|
| E | 3.50 | 85 | 140 |
| F | 4.50 | 96 | 150 |
| G | 3.80 | 92 | 110 |
| H | 2.90 | 94 | 95 |

A student picks Filter F because it has the fastest flow. Why is F not the best design?`,
    options: [
      r`It removes less than 90% of the dirt in the water.`,
      r`It flows more slowly than Filter E or Filter G does.`,
      r`It costs more than the 4.00 dollar limit allows.`,
      r`It removes more dirt than the criterion requires.`,
    ],
    correctAnswer: 2,
    explanation: r`F costs 4.50 dollars, which breaks the 4.00 dollar constraint, so it is crossed out before flow is compared; the best design is G, the fastest of the filters that pass. F removes 96% of the dirt, so it meets the criterion, and its 150 mL/min is the fastest flow in the table. Removing more dirt than required is never a reason to reject a design.`,
  },
  [r`Prototype 1 failed a drop test. Prototype 2 had thicker foam and a new shell plastic, and it passed the same test. What can the engineers conclude, and how should they have redesigned?`]: {
    question: r`A team's paper bridge with a flat deck held 300 g. For the second version they kept everything the same but folded the deck into a zigzag, and it held 700 g. Next they want to find out whether a wider deck also helps.

What should the third prototype be?`,
    options: [
      r`The zigzag bridge with only the deck made wider`,
      r`A flat-deck bridge made wider and of thicker paper`,
      r`The zigzag bridge made wider and with taller sides`,
      r`A flat-deck bridge built just like the first one`,
    ],
    correctAnswer: 0,
    explanation: r`Copy the current best design and change one feature, the deck width, so any change in load held can be credited to the width. The thicker-paper and taller-sides versions change two features at once, so a better result could come from either. Rebuilding the first bridge changes nothing about width and tests nothing new.`,
  },
}
