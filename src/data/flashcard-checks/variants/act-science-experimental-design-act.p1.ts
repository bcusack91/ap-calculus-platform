import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-science-experimental-design-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A student chose watering amounts of 10, 20, 40 and 80 mL per day, used the same pot size for every plant, and recorded each plant's height after 3 weeks. Label each variable with the pick, record, keep test.`]: {
    kind: 'concept',
    more: [
      {
        question: r`A naturalist counted how many times a cricket chirped per minute. Counts were made in the same field at 9 p.m. on nights when the air temperature was 15, 20, 25 and 30°C, and the counts were 60, 95, 130 and 165.

Which choice labels the variables correctly?`,
        options: [
          r`Independent: chirps; dependent: temperature; kept: field`,
          r`Independent: temperature; dependent: chirps; kept: time`,
          r`Independent: time; dependent: chirps; kept: temperature`,
          r`Independent: field; dependent: temperature; kept: chirps`,
        ],
        correctAnswer: 1,
        explanation: r`The naturalist picked nights at four set temperatures, so temperature is independent, and the chirp rate was recorded at each, so it is dependent. The time (9 p.m.) and the field were the same every night, so they are kept. Swapping chirps and temperature confuses the result with the condition, and time and field never changed, so neither can be independent.`,
      },
      {
        question: r`A student cut strips of paper towel, all 2 cm wide and all from one roll. Each strip was wetted with 0, 5, 10 or 15 drops of water, and coins were then added to a cup hung from the strip until it tore.

Which quantity did the student intentionally vary?`,
        options: [
          r`The width of the strips`,
          r`The number of coins held`,
          r`The brand of the towels`,
          r`The drops of water added`,
        ],
        correctAnswer: 3,
        explanation: r`The drops of water take four chosen values (0, 5, 10, 15), so they were intentionally varied and form the independent variable. The width (2 cm) and the roll were the same for every strip, so they were kept. The number of coins held was the recorded result, which makes it dependent.`,
      },
    ],
  },
  [r`Dishes of seeds are sprayed with 0, 1, 2 or 4 g/L of salt, all at 22°C, and 19, 15, 9 and 2 seeds sprout. Which dish is the control, and what is the effect of 2 g/L of salt?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In a sleep study, one group took a look-alike pill with no drug, and two groups took a low or a high dose of a sleep drug. Mean nightly sleep was 6.2 h for the look-alike group, 6.8 h for the low dose and 7.4 h for the high dose. A fourth group took no pill and slept 5.9 h.

What was the effect of the high dose beyond any effect of expecting to be treated?`,
        options: [r`1.5 hours of extra sleep`, r`0.6 hours of extra sleep`, r`1.2 hours of extra sleep`, r`7.4 hours of extra sleep`],
        correctAnswer: 2,
        explanation: r`Expectation is captured by the look-alike pill, so it is the control for this question: 7.4 − 6.2 = 1.2 h. Comparing with the no-pill group (7.4 − 5.9 = 1.5 h) mixes the drug with expectation. 0.6 h compares with the low dose, which is still a treatment, and 7.4 h is the raw value, not a difference.`,
      },
      {
        question: r`Paper disks soaked in different liquids were placed on dishes of bacteria. The colonies counted near each disk were: penicillin 30, garlic extract 52, honey 61 and sterile water 80.

What was the effect of honey on the colony count?`,
        options: [r`19 fewer colonies`, r`31 fewer colonies`, r`9 fewer colonies`, r`61 fewer colonies`],
        correctAnswer: 0,
        explanation: r`The sterile-water disk carries no treatment, so it is the control even though it is listed last: 80 − 61 = 19 fewer colonies. 31 compares honey with penicillin and 9 compares it with garlic, both of which are treatments. 61 is the raw count near the honey disk.`,
      },
      {
        question: r`A grower gave groups of tomato plants 0, 10, 20 or 30 g of compost per week. The mean fruit mass per plant was 400, 520, 610 and 650 g.

What was the effect of 20 g of compost per week on fruit mass?`,
        options: [r`90 g more fruit`, r`610 g more fruit`, r`250 g more fruit`, r`210 g more fruit`],
        correctAnswer: 3,
        explanation: r`The 0 g group is the control, so the effect of 20 g is 610 − 400 = 210 g more fruit. 90 g compares with the 10 g group, the lowest dose, which is still a treatment. 610 g is the raw mass, and 250 g is the effect of the 30 g dose (650 − 400).`,
      },
      {
        question: r`Young fish were raised in plain water or in water with 1 or 2 mg/L of a growth supplement. The plain-water fish grew 12 mm in a month, the 1 mg/L fish grew 15 mm, and the 2 mg/L fish grew 4 mm more than the 1 mg/L fish.

What was the effect of the 2 mg/L supplement on growth?`,
        options: [r`4 mm more growth`, r`7 mm more growth`, r`19 mm more growth`, r`3 mm more growth`],
        correctAnswer: 1,
        explanation: r`The 2 mg/L fish grew 15 + 4 = 19 mm, and the plain-water fish are the control, so the effect is 19 − 12 = 7 mm more growth. 4 mm is the gap from the 1 mg/L group, which is a treatment, not the baseline. 19 mm is the raw growth, and 3 mm is the effect of the 1 mg/L dose.`,
      },
      {
        question: r`Mice given plain water ran a mean of 400 m on a wheel in one hour, and mice given caffeinated water ran a mean of 500 m. All mice were the same age and were tested at the same time of day.

By what percent did the caffeine change the distance run, compared with the control?`,
        options: [r`a 20% increase`, r`a 125% increase`, r`a 25% increase`, r`an 80% increase`],
        correctAnswer: 2,
        explanation: r`The effect is the difference from the control, 500 − 400 = 100 m, and as a share of the control that is 100 ÷ 400 = 25%. 20% divides by the treated value (100 ÷ 500) instead of the control. 125% is the whole ratio 500 ÷ 400, and 80% is the inverse ratio 400 ÷ 500.`,
      },
      {
        question: r`Bean plants given only water grew 3.2 cm in a week. Bean plants given the same water with fertilizer grew 4.0 cm in the same week, under the same lamp.

What was the effect of the fertilizer, in millimeters?`,
        options: [r`8 mm more growth`, r`0.8 mm more growth`, r`40 mm more growth`, r`72 mm more growth`],
        correctAnswer: 0,
        explanation: r`The effect is 4.0 − 3.2 = 0.8 cm, and 1 cm = 10 mm, so it is 8 mm more growth. 0.8 mm forgets to convert centimeters to millimeters. 40 mm is the treated group's raw growth, and 72 mm adds the two groups instead of subtracting.`,
      },
    ],
  },
  [r`A pain drug is dissolved in a sweet syrup, and patients may feel better just because they expect to. What should the control group receive?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A botanist dissolves a plant hormone in alcohol and brushes it onto leaves to see whether the hormone makes the leaves grow larger.

Which leaves would best show the effect of the hormone alone?`,
        options: [
          r`Leaves brushed with the same alcohol and no hormone`,
          r`Leaves left with no treatment of any kind at all`,
          r`Leaves brushed with twice as much of the hormone`,
          r`Leaves brushed with the hormone mixed into water`,
        ],
        correctAnswer: 0,
        explanation: r`Leaves brushed with alcohol alone differ from the treated leaves only in the hormone, so any extra growth can be credited to the hormone. Untreated leaves differ in both the hormone and the alcohol. A double dose and the hormone in water are still hormone treatments, so neither is a baseline for the hormone.`,
      },
      {
        question: r`A study compared patients who took a new headache pill with patients who received nothing. The pill group reported less pain.

Which explanation for the result can this design NOT rule out?`,
        options: [
          r`The pill group was the control group of the study.`,
          r`Pain was the independent variable of the study.`,
          r`Patients felt better because they expected to.`,
          r`Both groups reported their pain the same way.`,
        ],
        correctAnswer: 2,
        explanation: r`Patients who know they took a pill may report less pain just from expecting relief, and a group given nothing cannot measure that; a look-alike pill with no drug would. The pill group received the treatment, so it is not the control. Pain was the recorded result, and reporting pain the same way is good design, not an alternative explanation.`,
      },
    ],
  },
  [r`A stem asks 'Which question was the experiment designed to answer?' How do you build the answer, and which choices can be crossed out at once?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Researchers placed 10 snails in each of four tanks of water at 10, 15, 20 or 25°C. Every tank held 2 L of water and 50 g of lettuce, and the researchers weighed the lettuce left after 24 hours.

Which hypothesis was the study designed to test?`,
        options: [
          r`Snails eat more lettuce in larger tanks of water.`,
          r`Snails eat more lettuce when given more lettuce.`,
          r`The amount snails eat changes the water temperature.`,
          r`The water temperature changes how much snails eat.`,
        ],
        correctAnswer: 3,
        explanation: r`Temperature was the only thing set to different values, and the lettuce eaten was recorded, so the hypothesis links temperature to eating. Tank volume (2 L) and lettuce given (50 g) were the same in every tank, so the study cannot test them. The claim that eating changes the water temperature reverses the two variables.`,
      },
      {
        question: r`A student timed how long equal-sized ice cubes took to melt on plates of aluminum, glass, wood and plastic. All four plates sat in the same room at 22°C.

Which question can this experiment NOT answer?`,
        options: [
          r`Does the room's temperature change melting time?`,
          r`Does the plate's material change melting time?`,
          r`Does ice melt faster on aluminum than on wood?`,
          r`On which of the four plates did ice melt fastest?`,
        ],
        correctAnswer: 0,
        explanation: r`The room stayed at 22°C for every plate, so the experiment has no data on other temperatures and cannot answer a question about them. The plate material was the variable the student changed, so questions comparing materials, including aluminum against wood and which plate was fastest, are exactly what the data answer.`,
      },
    ],
  },
  [r`A procedure says a student rinsed the probe between samples and zeroed the balance with the empty dish on it. How do you find the job of a step like this?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student tested how quickly four antacids neutralize 50 mL of the same acid, using one beaker for every trial. Between trials, the student washed the beaker and dried it completely.

Why did the student most likely dry the beaker completely?`,
        options: [
          r`So that every antacid would dissolve at the same rate`,
          r`So that the beaker would serve as the control group`,
          r`So that leftover water would not dilute the next acid`,
          r`So that the acid's volume could be found by subtracting`,
        ],
        correctAnswer: 2,
        explanation: r`If the drying were skipped, water left in the beaker would mix with the next 50 mL of acid and weaken it, changing the result. The antacids are expected to differ, not to match, and a beaker is equipment, not an untreated trial. The acid was measured out as 50 mL, so no subtraction is involved.`,
      },
      {
        question: r`A student cut potato pieces into 2 cm cubes, soaked each cube in a different salt solution for 1 hour, then blotted each cube dry and weighed it.

Why did the student most likely blot each cube before weighing it?`,
        options: [
          r`So that every cube started out at the same size`,
          r`So that surface liquid would not add to its mass`,
          r`So that each solution would act as the control`,
          r`So that every cube took up salt at the same rate`,
        ],
        correctAnswer: 1,
        explanation: r`Skip the blotting and the balance would read the cube plus the solution clinging to it, so blotting keeps that liquid out of the mass. Starting at the same size is the reason for cutting 2 cm cubes, a different step. Each solution is a treatment, not a control, and blotting after soaking cannot change how salt was taken up.`,
      },
    ],
  },
  [r`In a study, the people scoring the results are not told which subjects got the treatment. What is this step called, and what does it prevent?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A company runs a taste test of its new cola against a rival cola. Volunteers rate each cola from 1 to 10.

In which version of the test are expectations least likely to shape the ratings?`,
        options: [
          r`Tasters see each can's label before they rate it.`,
          r`Tasters are told which cola is the new product.`,
          r`The server tells tasters which cup is the favorite.`,
          r`Cups are coded so tasters cannot tell the brands.`,
        ],
        correctAnswer: 3,
        explanation: r`Coding the cups blinds the tasters, so a fondness for one brand cannot shape the ratings. Showing labels or saying which cola is new lets brand loyalty or curiosity color the scores. A server who names a favorite plants an expectation directly.`,
      },
      {
        question: r`In a fertilizer study, the student who measured each plant's height was not told which plants had been fertilized.

Which problem does this step NOT address?`,
        options: [
          r`The measurer might round up heights for fed plants.`,
          r`The plants might have started at different heights.`,
          r`The measurer might hunt harder for new leaves on fed plants.`,
          r`The measurer might expect the fed plants to be taller.`,
        ],
        correctAnswer: 1,
        explanation: r`Blinding keeps the measurer's expectations out of the measurements, but it cannot change how tall the plants were at the start; random assignment handles that. Rounding up, searching harder for leaves and expecting taller plants are all ways a measurer's knowledge could shape the results, which is exactly what blinding prevents.`,
      },
    ],
  },
  [r`A student weighs an empty beaker, adds a sample, weighs it again, and reports the sample's mass. Which quantities were measured and which was calculated?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student measured a wooden block's length, width and height with a ruler and its mass with a balance. The student then reported the block's volume and its density.

Besides the density, which quantity was calculated rather than measured?`,
        options: [r`The block's volume`, r`The block's length`, r`The block's mass`, r`The block's height`],
        correctAnswer: 0,
        explanation: r`The volume came from multiplying length × width × height, so it was calculated, just like the density (mass ÷ volume). The length and height were read from the ruler, and the mass was read from the balance, so all three were measured directly.`,
      },
      {
        question: r`Each morning for a week, a student read the pH of a pond with a pH probe. The student then reported the change in pH over the week and the mean pH.

Which of the following did the student measure directly?`,
        options: [
          r`The change in pH over the week`,
          r`The mean pH for the whole week`,
          r`The pond's pH each morning`,
          r`The rate of pH change per day`,
        ],
        correctAnswer: 2,
        explanation: r`The probe gave the pH on each morning, so those readings were measured. The change over the week comes from subtracting two readings, the mean from adding and dividing, and the rate per day from dividing the change by the days, so all three were calculated.`,
      },
    ],
  },
  [r`A table lists four trials that each vary in surface, block mass and ramp angle. How do you pick the two trials that show the effect of surface alone?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student lit candles and timed how long each one burned.

| Trial | Wax | Width (cm) | Location | Burn time (min) |
|---|---|---|---|---|
| 1 | paraffin | 2 | still air | 72 |
| 2 | paraffin | 3 | still air | 108 |
| 3 | beeswax | 3 | still air | 130 |
| 4 | beeswax | 2 | near a fan | 50 |

The effect of which variable on burn time can NOT be found from any pair of these trials?`,
        options: [r`The type of wax`, r`The air movement`, r`The candle width`, r`The burn time`],
        correctAnswer: 1,
        explanation: r`The only trial near a fan is Trial 4, and it differs from every still-air trial in at least one other variable (wax or width), so no pair isolates the air movement. Trials 1 and 2 isolate width, and Trials 2 and 3 isolate the wax. Burn time is the recorded result, not a variable whose effect is tested.`,
      },
      {
        question: r`A student grew seedlings and measured their heights after two weeks.

| Trial | Light (h/day) | Water (mL/day) | Soil | Height (cm) |
|---|---|---|---|---|
| 1 | 12 | 20 | sand | 5 |
| 2 | 12 | 40 | sand | 8 |
| 3 | 16 | 40 | sand | 11 |
| 4 | 16 | 40 | clay | 9 |

The student compares Trials 3 and 4. Which conclusion does this comparison support?`,
        options: [
          r`Clay soil gave taller plants than sand soil did.`,
          r`More light gave taller plants in the clay soil.`,
          r`Soil type had no effect on the plants' height.`,
          r`Clay soil gave shorter plants than sand soil did.`,
        ],
        correctAnswer: 3,
        explanation: r`Trials 3 and 4 share 16 h of light and 40 mL of water and differ only in soil, and the clay plant (9 cm) was shorter than the sand plant (11 cm). Saying clay gave taller plants reads the table backward, and a 2 cm gap is not "no effect". The pair holds light constant, so it says nothing about light in clay.`,
      },
    ],
  },
  [r`Trial 3 used felt, a 400 g block and a 30° ramp. Which trial should be added to show the effect of ramp angle on felt with a 400 g block?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student timed how long ice took to melt in water.

| Trial | Ice (g) | Salt (g) | Water (°C) | Melt time (min) |
|---|---|---|---|---|
| 1 | 50 | 0 | 20 | 14 |
| 2 | 50 | 5 | 20 | 9 |
| 3 | 100 | 5 | 30 | 12 |

The student adds Trial 4: 100 g of ice, 0 g of salt, water at 30°C. Which comparison would Trial 4 make possible?`,
        options: [
          r`With Trial 1, the effect of ice mass alone`,
          r`With Trial 2, the effect of salt alone`,
          r`With Trial 3, the effect of salt alone`,
          r`With Trial 3, the effect of ice mass alone`,
        ],
        correctAnswer: 2,
        explanation: r`Trial 4 copies Trial 3, with 100 g of ice and water at 30°C, and changes only the salt (0 g against 5 g), so together they isolate salt. Trial 4 differs from Trial 1 in ice mass and temperature, and from Trial 2 in all three variables. Trials 3 and 4 have the same ice mass, so they cannot test it.`,
      },
      {
        question: r`A student measured how far a ball rolled after leaving a ramp.

| Trial | Ramp height (cm) | Ball | Surface | Distance (cm) |
|---|---|---|---|---|
| 1 | 20 | steel | wood | 90 |
| 2 | 40 | steel | wood | 170 |

To test the surface, the student proposes Trial 3: a 40 cm ramp, a glass ball and a carpet surface. Why will comparing Trial 3 with Trial 2 not show the effect of surface alone?`,
        options: [
          r`The ball changes along with the surface.`,
          r`The ramp height changes with the surface.`,
          r`The surface stays the same in both trials.`,
          r`The distance is the independent variable.`,
        ],
        correctAnswer: 0,
        explanation: r`Trial 3 swaps the steel ball for a glass one as well as wood for carpet, so two variables change and the comparison is confounded; the trial should keep the steel ball. The ramp height is 40 cm in both trials, and the surface does change. Distance is the recorded result, so it is dependent.`,
      },
    ],
  },
  [r`Brand A batteries were tested outdoors in the morning and Brand B indoors in the afternoon, and A lasted longer. Why can't the student conclude that A lasts longer?`]: {
    kind: 'concept',
    more: [
      {
        question: r`To test whether music slows reaction time, Student P timed one group with music playing, using a phone app. Student Q timed a second group in silence, using a hand stopwatch. The music group had slower times.

Which change would best remove the confounding variable?`,
        options: [
          r`Play louder music for the group that heard music`,
          r`Test twice as many students in the silent group`,
          r`Let each student choose which group to join`,
          r`Time both groups with one device and one timer`,
        ],
        correctAnswer: 3,
        explanation: r`The timer and the timing device changed along with the music, so either could explain the slower times; using one device and one person removes that difference. Louder music or more students leaves the timing difference in place. Letting students choose their group adds a new flaw instead of fixing this one.`,
      },
      {
        question: r`A farmer used Fertilizer X on beans in a greenhouse in spring and Fertilizer Y on beans in an open field in summer. The Y plants grew taller.

Which statement is justified by these results?`,
        options: [
          r`Fertilizer Y grows taller beans than Fertilizer X.`,
          r`The setting, not the fertilizer, may explain it.`,
          r`Fertilizer X has no effect on bean plant height.`,
          r`The greenhouse is what made the beans shorter.`,
        ],
        correctAnswer: 1,
        explanation: r`Place and season changed along with the fertilizer, so the height difference could come from any of them, and the only safe statement is that the setting may explain it. Crediting Fertilizer Y, or blaming the greenhouse, picks one cause from several that changed together. Nothing was compared with unfertilized beans, so no claim of "no effect" is possible.`,
      },
    ],
  },
  [r`Volunteers chose for themselves whether to take a vitamin, and the vitamin group had fewer colds. What is the flaw in this design, and what fixes it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In a diet study, researchers flipped a coin to decide which group each volunteer joined, instead of letting the volunteers choose.

What is the main purpose of the coin flip?`,
        options: [
          r`To let each volunteer know which group they are in`,
          r`To make the effect of the diet larger and clearer`,
          r`To make the groups alike before the diets begin`,
          r`To let both groups be weighed on the same scale`,
        ],
        correctAnswer: 2,
        explanation: r`Random assignment spreads people of every kind evenly across the groups, so the groups start out alike and the diet is the only planned difference. A coin flip does not tell volunteers anything, does not change the size of the effect, and has nothing to do with which scale is used.`,
      },
      {
        question: r`Which of these studies most likely had groups that differed before the test began?`,
        options: [
          r`Plants were assigned to light levels by drawing numbers.`,
          r`Mice were split into two diet groups by a coin flip.`,
          r`Seeds from one packet were sorted into dishes at random.`,
          r`Volunteers picked whether to join the exercise group.`,
        ],
        correctAnswer: 3,
        explanation: r`People who choose to exercise may already be fitter or more motivated, so the volunteer groups could differ before the test. Drawing numbers, flipping a coin and sorting at random are all forms of random assignment, which makes the groups alike at the start.`,
      },
    ],
  },
  [r`To estimate how much the students at a school sleep, a researcher surveys only the members of the early-morning swim team. What is the flaw, and does surveying more swimmers fix it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student wants to estimate what share of the 1,200 students at a school own a pet.

Which sampling plan would give the fairest estimate?`,
        options: [
          r`Survey the members of the school's animal club`,
          r`Survey 60 students picked at random from the roll`,
          r`Survey students who answer a poster about pets`,
          r`Survey the students who walk dogs after school`,
        ],
        correctAnswer: 1,
        explanation: r`Picking students at random from the whole roll gives every student the same chance of being asked, so the sample matches the school. The animal club, people who answer a pet poster and dog walkers are all unusual subsets that are far more likely to own pets, so they would push the estimate too high.`,
      },
      {
        question: r`A park ranger estimated how far visitors hike by surveying only people who reached the summit of the park's longest trail. A colleague suggests surveying twice as many people at the same summit.

What would doubling the sample do to the bias in the estimate?`,
        options: [
          r`It stays, since the sample still comes from one group.`,
          r`It shrinks, since more hikers in all were surveyed.`,
          r`It vanishes, since the sample is now a large one.`,
          r`It flips, since the estimate will now be too low.`,
        ],
        correctAnswer: 0,
        explanation: r`Summit hikers walked farther than the typical visitor, and a bigger sample from the same summit keeps that slant, so the bias stays. Sample size reduces random scatter, not bias, so it neither shrinks nor removes it. Nothing about adding summit hikers would push the estimate too low.`,
      },
    ],
  },
  [r`A student's reaction time makes stopwatch readings run a little long or short, and the balance always reads 2 g high. Which of these errors does repeating trials and averaging reduce?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student reads the water level in a graduated cylinder from a slightly different eye height each time, so the readings scatter about 0.2 mL above and below the true value.

Which action best reduces this error?`,
        options: [
          r`Take several readings and average them`,
          r`Add 0.2 mL to every reading that is taken`,
          r`Use a cylinder that holds more water`,
          r`Write each reading with more decimals`,
        ],
        correctAnswer: 0,
        explanation: r`Readings that scatter both high and low show random error, and averaging several readings lets the highs and lows cancel. Adding 0.2 mL to every reading is a fix for a systematic error that pushes one way, and it would make the low readings worse. A bigger cylinder or more decimal places does not stop the eye-height scatter.`,
      },
      {
        question: r`A student placed a mass known to be exactly 100.0 g on a balance five times. The readings were 102.1, 101.9, 102.0, 102.2 and 101.8 g.

Which statement best describes the main error in these readings?`,
        options: [
          r`Random, because the readings differ from one another`,
          r`Random, because averaging the readings gives 102.0 g`,
          r`Systematic, because the readings average to 100 g`,
          r`Systematic, because every reading is about 2 g high`,
        ],
        correctAnswer: 3,
        explanation: r`Every reading is about 2 g above the true 100.0 g, so the main error pushes all readings the same way: it is systematic, and averaging still gives 102.0 g, not 100 g. The tiny scatter of 0.2 g is small next to the 2 g offset, and an average of 102.0 g shows a bias that averaging cannot remove.`,
      },
    ],
  },
  [r`Hot metal is dropped into water in an open cup, and some heat escapes to the air. Is the measured temperature rise of the water too big or too small, and does repeating help?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student found the mass of a solid formed in a reaction by pouring the mixture through filter paper and weighing the dried solid. In every trial, some of the fine solid passed through the paper into the liquid.

Compared with the true mass, the measured mass was most likely:`,
        options: [
          r`too high, because some solid was weighed two times.`,
          r`correct, because the same paper type was always used.`,
          r`too low, because some solid passed into the liquid.`,
          r`correct, because averaging the trials cancels the loss.`,
        ],
        correctAnswer: 2,
        explanation: r`Solid that passed through the paper never reached the balance, so the measured mass is too low. The loss happens in every trial and in the same direction, so it is a systematic error that averaging does not cancel. Nothing was weighed twice, and using the same paper repeats the loss rather than fixing it.`,
      },
      {
        question: r`A student timed how long a reaction took to finish, but in every trial started the stopwatch about 5 s after the chemicals were mixed. The rate was then calculated as the amount of product divided by the time.

How did the late start affect the times and the calculated rates?`,
        options: [
          r`The times were too long, and the rates too low.`,
          r`The times were too short, and the rates too high.`,
          r`The times were too short, and the rates too low.`,
          r`The times were correct, since every start was late.`,
        ],
        correctAnswer: 1,
        explanation: r`Starting the watch 5 s late leaves the first 5 s out of every time, so the times are too short. Dividing the same amount of product by a time that is too short gives a rate that is too high. Being late in every trial makes the error systematic, so it does not cancel.`,
      },
    ],
  },
  [r`A bridge must hold at least 5 kg and use no more than 60 sticks, and the goal is the lowest mass. Which is a criterion, which is a constraint, and how do you choose the best design?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Students built containers for an egg drop. Each container had to keep the egg from cracking in a 3 m drop and have a mass of no more than 150 g. The goal was the smallest volume.

| Design | Mass (g) | Egg cracked? | Volume (cm³) |
|---|---|---|---|
| P | 120 | no | 900 |
| Q | 160 | no | 600 |
| R | 100 | yes | 500 |
| S | 140 | no | 750 |

Which container should the students choose?`,
        options: [r`Design P`, r`Design S`, r`Design Q`, r`Design R`],
        correctAnswer: 1,
        explanation: r`Cross out first: Design R let the egg crack, failing the criterion, and Design Q weighs 160 g, breaking the mass constraint. Of P and S, which both pass, S has the smaller volume (750 cm³ against 900 cm³). Choosing R or Q picks a small volume without checking the requirements, and P passes but is larger than S.`,
      },
      {
        question: r`A team is designing a phone stand. It must hold a phone at a 60° angle, it may use only one sheet of cardboard, and it may cost no more than 1 dollar to make. The goal is the lightest stand.

In design work, criteria are what the product must do, and constraints are limits on the materials or cost allowed. Which pair of requirements are both constraints?`,
        options: [
          r`Holding the phone at 60° and costing at most 1 dollar`,
          r`Holding the phone at 60° and being the lightest stand`,
          r`Using one sheet and holding the phone at a 60° angle`,
          r`Using one sheet of cardboard and costing at most 1 dollar`,
        ],
        correctAnswer: 3,
        explanation: r`Constraints are limits the design must stay within, such as the materials allowed and the maximum cost, so one sheet of cardboard and a cost of at most 1 dollar are both constraints. Holding the phone at 60° is a criterion: something the stand must achieve. Being the lightest is the goal used to choose among designs that pass.`,
      },
    ],
  },
  [r`Prototype 1 failed a drop test. Prototype 2 had thicker foam and a new shell plastic, and it passed the same test. What can the engineers conclude, and how should they have redesigned?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Engineers dropped Helmet A from 2 m and Helmet B from 1 m onto a steel plate, and they measured the force that reached a test head inside each helmet. Less force reached the head in Helmet B.

What is the main problem with concluding that Helmet B protects better?`,
        options: [
          r`The helmets were not tested under the same conditions.`,
          r`Helmet B was a prototype, so it cannot be tested yet.`,
          r`The force reaching the head was the wrong measurement.`,
          r`Each helmet should have been dropped only one time.`,
        ],
        correctAnswer: 0,
        explanation: r`A 1 m drop hits with much less force than a 2 m drop, so the lower force in Helmet B may come from the gentler test, not the helmet. Every prototype must be tested the same way. Testing prototypes is their purpose, the force on the head is exactly what a helmet should reduce, and fewer drops would make the results less reliable, not more.`,
      },
      {
        question: r`Students improved a water rocket in steps. Prototype 1 had 2 fins and 0.5 L of water and reached 20 m. Prototype 2 had 3 fins and 0.5 L of water and reached 26 m. Prototype 3 had 3 fins, 0.7 L of water and a longer nose cone, and reached 34 m.

Which conclusion is justified by these tests?`,
        options: [
          r`Adding more water raised the height the rocket reached.`,
          r`The longer nose cone raised the height the rocket reached.`,
          r`The third fin raised the height the rocket reached.`,
          r`The number of fins had no effect on the height reached.`,
        ],
        correctAnswer: 2,
        explanation: r`Prototypes 1 and 2 differ only in the number of fins, so the rise from 20 m to 26 m can be credited to the third fin. Prototype 3 changed both the water and the nose cone, so its extra height cannot be credited to either change alone. The fin comparison shows a clear effect, so "no effect" is contradicted.`,
      },
    ],
  },
}
