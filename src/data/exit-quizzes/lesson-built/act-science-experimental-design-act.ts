/**
 * Exit-quiz pool for the ACT Science lesson "Experimental Design" (variables, control
 * groups and purpose; procedure steps and fair tests; improving a design, sources of
 * error and engineering-design passages), written from the 3-part lesson and tagged by
 * exam-yield tier (see ../lesson-built.ts).
 */
import { makeLessonExitQuiz, type LessonExitItem } from '../lesson-built'

export const EXIT_POOL: LessonExitItem[] = [
  // ───────── Part 1: Variables, Controls and Purpose ─────────
  {
    question: `During a weather-balloon flight, a meteorologist recorded the air pressure when the balloon reached altitudes of 0, 1,000, 2,000, and 3,000 m. What is the dependent variable in this study?`,
    options: [
      `Balloon size`,
      `Flight time`,
      `Altitude`,
      `Air pressure`,
    ],
    correctAnswer: 3,
    explanation: `The meteorologist recorded air pressure at each chosen altitude, so pressure is the measured outcome and therefore the dependent variable. Altitude is the independent variable, the condition at which each measurement was taken. Balloon size and flight time were not the measured outcomes of this study.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `A student dropped the same steel marble into tubes of cooking oil heated to different temperatures and timed how long the marble took to reach the bottom.

| Trial | Oil temperature (°C) | Tube height (cm) | Fall time (s) |
|---|---|---|---|
| 1 | 10 | 50 | 4.8 |
| 2 | 20 | 50 | 3.1 |
| 3 | 30 | 50 | 2.2 |

Which choice correctly identifies the independent variable (IV), the dependent variable (DV), and a constant in this study?`,
    options: [
      `IV: fall time; DV: oil temperature; constant: tube height`,
      `IV: oil temperature; DV: tube height; constant: fall time`,
      `IV: oil temperature; DV: fall time; constant: tube height`,
      `IV: tube height; DV: fall time; constant: oil temperature`,
    ],
    correctAnswer: 2,
    explanation: `The student set the oil temperatures (10, 20, and 30 °C), so temperature is the IV, and the fall time changed in response, so it is the DV. The tube height stayed at 50 cm in every trial, so it is a constant. Reversing temperature and fall time mixes up what was set with what was measured, and neither tube height nor fall time fits the roles the other choices give them, since the height never changed and the fall time did.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `A biologist placed water fleas in beakers containing 0, 10, 20, or 40 mg/L of caffeine. Every beaker held 100 mL of pond water at 22 °C, and the biologist counted each flea's heartbeats per minute. Which statement correctly describes the design?`,
    options: [
      `The 0 mg/L beaker is the control; water volume and temperature are constants`,
      `The 10 mg/L beaker is the control, since it received the lowest dose of caffeine`,
      `Water volume and temperature form the control group used for comparison`,
      `There is no control group, because every beaker held pond water at 22 °C`,
    ],
    correctAnswer: 0,
    explanation: `The control is the untreated baseline, which is the beaker with no caffeine, while water volume and temperature are variables kept the same in every beaker, so they are constants. The 10 mg/L beaker still received caffeine, so its small dose is a treatment level, not a baseline. Water volume and temperature are variables rather than a group of trials, and holding them the same does not remove the untreated beaker.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `A student filled four identical tanks with 20 L of pond water and added 0, 5, 10, or 20 mg of nitrate fertilizer. All tanks sat under the same lamp at 24 °C. After 10 days, she measured the density of algae in each tank. Which hypothesis was the study designed to test?`,
    options: [
      `Algae grow denser in warmer water`,
      `Algae grow denser under brighter light`,
      `Algae grow denser with added nitrate`,
      `Algae grow denser in larger tanks`,
    ],
    correctAnswer: 2,
    explanation: `The only thing that changed from tank to tank was the amount of nitrate, and the outcome measured was algae density, so the study tests a link between nitrate and algae. Every tank was kept at 24 °C under the same lamp, so temperature and light were constants and the study cannot test them. The tanks were identical and held the same 20 L, so tank size was never varied either.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `In a study of a new allergy tablet, one group of patients took the tablet daily and a second group took an identical-looking tablet with no active ingredient. Why did the researchers give the second group a look-alike tablet instead of nothing at all?`,
    options: [
      `To give the second group a smaller dose of the medicine`,
      `To keep the number of patients in each group the same`,
      `To make the tablet the dependent variable of the study`,
      `To capture improvement from expecting to be treated`,
    ],
    correctAnswer: 3,
    explanation: `A look-alike tablet with no drug is a placebo: patients may feel better simply because they expect to, or because allergies ease on their own, and the placebo group measures that baseline so the real tablet can be compared with it. The placebo contains no medicine, so it is not a smaller dose. Group sizes are set by how many patients are assigned, not by what they swallow, and the tablet is the treatment being tested, which makes it the independent variable rather than the dependent one.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A student placed pondweed under a lamp at five different distances and counted the oxygen bubbles released per minute. The water temperature (25°C), the length of the pondweed, and the type of water were the same in every trial. Which is the dependent variable?`,
    options: [
      `The lamp's distance`,
      `The water temperature`,
      `The bubbles per minute`,
      `The pondweed's length`,
    ],
    correctAnswer: 2,
    explanation: `The dependent variable is what is measured in response to the change, here the oxygen bubbles per minute. The lamp's distance is the independent variable the student deliberately changed. Water temperature and pondweed length were held the same, so they are controlled variables.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `A new plant fertilizer is sold dissolved in a liquid carrier. Researchers grew three groups of identical tomato plants for 6 weeks: Group 1 received plain water, Group 2 received the carrier liquid alone, and Group 3 received the carrier liquid with the fertilizer. The mean heights were 30 cm, 34 cm, and 45 cm. About how much growth can be credited to the fertilizer itself, beyond any effect of the carrier?`,
    options: [
      `15 cm`,
      `4 cm`,
      `11 cm`,
      `45 cm`,
    ],
    correctAnswer: 2,
    explanation: `To isolate the fertilizer from the carrier, compare with the group that got the carrier alone: 45 - 34 = 11 cm. Comparing with plain water (45 - 30 = 15 cm) mixes the fertilizer's effect with the carrier's. The 4 cm is the carrier's effect alone, and 45 cm credits the entire height to the fertilizer with no control at all.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Researchers lowered a probe into a lake and recorded the dissolved oxygen at depths of 0, 5, 10 and 15 m. They drew a graph with dissolved oxygen (mg/L) on the x-axis and depth (m) on the y-axis, with 0 m at the top.

Which variable was the independent variable, and why?`,
    options: [
      `Dissolved oxygen, because it is plotted on the x-axis`,
      `Depth, because the researchers chose the depths sampled`,
      `Dissolved oxygen, because it differed among the samples`,
      `Depth, because it is plotted on the vertical axis`,
    ],
    correctAnswer: 1,
    explanation: `The researchers picked the depths (0, 5, 10, 15 m) and recorded the oxygen found at each, so depth is independent whatever axis it is drawn on. Lake graphs often put depth on the vertical axis, so "x-axis means independent" fails here. Oxygen differing among samples is what a dependent variable does, and an axis position is never the reason a variable is independent.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `A student tested how the angle of a ramp affects how far a toy car rolls. The same car was released from the same mark on ramps set at 10°, 20° and 30°, and the distance it rolled across a carpet was measured each time.

Which of the following was held constant in this experiment?`,
    options: [
      `The angle of the ramp`,
      `The distance the car rolled`,
      `The speed of the car on the carpet`,
      `The release point on the ramp`,
    ],
    correctAnswer: 3,
    explanation: `The car was released from the same mark every time, so the release point was held constant. The ramp angle was deliberately changed (10°, 20°, 30°), which makes it the independent variable, and the rolling distance was the measured result. The car's speed was never set or kept the same; it would change with the angle.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Biologists studied whether a certain gland controls growth in tadpoles. In Group 1, the gland was removed by surgery. In Group 2, the same surgery was performed but the gland was left in place. Group 3 had no surgery. All tadpoles were kept in identical tanks, and their lengths were measured after 4 weeks.

Comparing which groups best shows the effect of removing the gland, apart from any effect of the surgery itself?`,
    options: [
      `Groups 1 and 2`,
      `Groups 1 and 3`,
      `Groups 2 and 3`,
      `Group 1 before and after`,
    ],
    correctAnswer: 0,
    explanation: `Groups 1 and 2 both had the surgery and differ only in whether the gland was removed, so their difference is the effect of the gland alone. Groups 1 and 3 differ in two ways (surgery and gland), so the stress of surgery is mixed in. Groups 2 and 3 show the effect of the surgery alone, and comparing Group 1 with itself has no control: tadpoles grow over 4 weeks anyway.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A chemist added a catalyst to 100 mL of hydrogen peroxide solution and collected the oxygen gas produced.

| Trial | Catalyst (g) | Collection time (s) | Oxygen collected (mL) |
|---|---|---|---|
| 1 | 1 | 60 | 18 |
| 2 | 2 | 60 | 35 |
| 3 | 3 | 60 | 54 |
| 4 | 4 | 60 | 70 |

A student says the experiment was designed to show how the volume of oxygen collected changes as time passes. Is the student correct?`,
    options: [
      `Yes, because time was the independent variable`,
      `Yes, because later trials collected more oxygen`,
      `No, because the oxygen volume was held constant`,
      `No, because the collection time was held constant`,
    ],
    correctAnswer: 3,
    explanation: `Collection time was 60 s in every trial, so it is a controlled variable and the experiment says nothing about how oxygen changes over time. The quantity that was varied is the mass of catalyst. "Later trials" confuses trial number with time: Trial 4 collected more because it had more catalyst. The oxygen volume changed in every row, so it was not held constant.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  // ───────── Part 2: Procedures and Fair Tests ─────────
  {
    question: `A student compared how much water two brands of paper towel absorb. She dipped a Brand A sheet into room-temperature water and a Brand B sheet into ice water, then weighed the water each sheet held. Brand A held more. Why can't she conclude that Brand A is more absorbent?`,
    options: [
      `She weighed the water instead of measuring the towels`,
      `The water temperature changed along with the brand`,
      `The brand of towel was her dependent variable`,
      `The water temperature was held constant in both trials`,
    ],
    correctAnswer: 1,
    explanation: `Water temperature differed between the two trials as well as the brand, so it is a confounding variable: either difference could explain why Brand A held more. Weighing the absorbed water is a sensible way to measure the outcome. The brand was the variable she chose, which makes it the independent variable, and the temperature was not held constant, since one sheet went into ice water.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `In a study of a cough syrup, patients received either the syrup or a look-alike liquid with no medicine. Neither the patients nor the nurses who counted each patient's coughs knew who received which. What is the main purpose of keeping the nurses unaware?`,
    options: [
      `To keep their expectations from shaping the counts`,
      `To make sure each group had the same number of patients`,
      `To give the study a control group to compare the syrup with`,
      `To let the nurses assign patients to the groups by chance`,
    ],
    correctAnswer: 0,
    explanation: `This is a double-blind design: a nurse who knew which patients got the real syrup might, without meaning to, count their coughs differently, so keeping the nurses unaware stops expectations from shaping the results. Blinding has nothing to do with how many patients are in each group. The control group is the patients who took the look-alike liquid, and keeping the nurses unaware does not create any extra comparison group. Random assignment is a separate step that blinding does not perform.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A student timed a ball rolling down a ramp.

| Trial | Ramp angle (°) | Ball mass (g) | Ramp length (m) | Time (s) |
|---|---|---|---|---|
| 1 | 20 | 50 | 2.0 | 1.42 |
| 2 | 20 | 100 | 2.0 | 1.41 |
| 3 | 30 | 100 | 2.0 | 1.18 |
| 4 | 30 | 50 | 1.5 | 1.03 |

Which two trials should be compared to find the effect of ball mass alone on the time?`,
    options: [
      `Trials 1 and 2`,
      `Trials 2 and 3`,
      `Trials 3 and 4`,
      `Trials 1 and 4`,
    ],
    correctAnswer: 0,
    explanation: `Trials 1 and 2 have the same angle and ramp length and differ only in mass, so only they isolate mass. Trials 2 and 3 differ only in angle, so they test angle instead. Trials 3 and 4 differ in both mass and length, and Trials 1 and 4 differ in angle and length, so neither pair can isolate mass.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `A student timed pendulum swings in two trials.

| Trial | Length (m) | Mass (g) | Release angle (°) |
|---|---|---|---|
| 1 | 0.5 | 100 | 10 |
| 2 | 1.0 | 200 | 10 |

The student wants to add one trial that, compared with one of the existing trials, shows the effect of length alone. Which trial should be added?`,
    options: [
      `0.5 m, 200 g, 20°`,
      `1.0 m, 200 g, 20°`,
      `0.5 m, 100 g, 20°`,
      `1.0 m, 100 g, 10°`,
    ],
    correctAnswer: 3,
    explanation: `A 1.0 m, 100 g, 10° trial differs from Trial 1 only in length, so comparing them isolates length. A 1.0 m, 200 g, 20° trial differs from Trial 2 only in angle, and a 0.5 m, 100 g, 20° trial differs from Trial 1 only in angle, so both test angle. A 0.5 m, 200 g, 20° trial differs from each existing trial in two variables at once.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A student compared four brands of antacid tablet. In each trial, one tablet was dropped into a fresh 25 mL of the same vinegar, and the student timed how long the tablet took to dissolve.

Why did the student most likely use the same volume of vinegar in every trial?`,
    options: [
      `So that the vinegar could serve as the control group`,
      `So that only the brand could explain any differences`,
      `So that the volume could be the dependent variable`,
      `So that every tablet would dissolve in the same time`,
    ],
    correctAnswer: 1,
    explanation: `Keeping the vinegar volume the same makes it a controlled variable, so a difference in dissolving time can be put down to the brand of tablet alone. A control group is a trial without the treatment, not a liquid used in every trial. The volume never changes, so it cannot be a result, and the student expects the dissolving times to differ, not match.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `A student studied how quickly ice melts in salt water. An ice cube was placed in a salt solution. Every 2 minutes the student lifted the cube out with tongs, blotted it dry, placed it on a balance, recorded the reading and returned the cube to the solution.

Which quantity did the student measure directly every 2 minutes?`,
    options: [
      `The mass of the ice cube`,
      `The volume of the solution`,
      `The melting rate of the ice`,
      `The temperature of the ice`,
    ],
    correctAnswer: 0,
    explanation: `A balance reads mass, and it was the ice cube that was placed on it, so the mass of the cube was measured directly. The melting rate could be worked out afterward from how the mass changed, but it was calculated, not read from an instrument. No measuring cylinder or thermometer is mentioned, so volume and temperature were not measured.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A student dissolved a salt that cools water as it dissolves. The procedure reads: "Add 10 g of the salt to 100 mL of water. Stir until the thermometer reading stops changing, then record the temperature."

Why does the procedure most likely tell the student to wait until the reading stops changing?`,
    options: [
      `So that every trial uses the same mass of the salt`,
      `So that the water warms back up to room temperature`,
      `So that the thermometer can be used as the control`,
      `So that the reading shows the full temperature change`,
    ],
    correctAnswer: 3,
    explanation: `While the salt is still dissolving, the temperature is still falling, so an early reading would catch only part of the change. A steady reading means the change is complete. The mass of salt is fixed by the 10 g instruction, a different step. Waiting for room temperature would erase the cooling altogether, and a thermometer is an instrument, not a control trial.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A student measured the height of each of 12 seedlings with a ruler on day 0 and again on day 14. For each seedling, the student subtracted the first height from the second and divided the result by 14 to find its growth rate in cm per day.

Which statement best describes how the growth rate was obtained?`,
    options: [
      `It was read directly from the ruler on day 14.`,
      `It was calculated from two ruler measurements.`,
      `It was measured with a timer over the 14 days.`,
      `It was estimated from the day 0 height alone.`,
    ],
    correctAnswer: 1,
    explanation: `The ruler gave two heights; the growth rate came from subtracting them and dividing by 14, so it was calculated from two measurements. A ruler shows a height, never a rate, so the rate cannot be read from it on day 14. No timer is mentioned, and one height alone says nothing about how much a seedling grew.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A student timed how long 10 g of sugar took to dissolve in 200 mL of water.

| Trial | Crystal size | Water temperature (°C) | Stirred? | Time (s) |
|---|---|---|---|---|
| 1 | fine | 20 | yes | 30 |
| 2 | coarse | 20 | yes | 55 |
| 3 | coarse | 40 | yes | 28 |
| 4 | fine | 40 | no | 45 |

Can these four trials be used to find the effect of stirring alone on dissolving time?`,
    options: [
      `Yes, by comparing Trial 1 with Trial 4`,
      `Yes, by comparing Trial 3 with Trial 4`,
      `No, because stirring was the same in every trial`,
      `No, because no two trials differ in stirring only`,
    ],
    correctAnswer: 3,
    explanation: `Trial 4 is the only unstirred trial, so every comparison for stirring must use it. Trials 1 and 4 differ in stirring and temperature; Trials 3 and 4 differ in stirring and crystal size; Trials 2 and 4 differ in all three. Each pair is confounded, so no pair isolates stirring. Stirring did change (Trial 4), so "the same in every trial" is false.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `A student measured the product formed by an enzyme in 5 minutes.

| Trial | pH | Temperature (°C) | Enzyme (mg) | Product (mg) |
|---|---|---|---|---|
| 1 | 5 | 25 | 2 | 14 |
| 2 | 7 | 25 | 2 | 22 |
| 3 | 7 | 35 | 2 | 31 |
| 4 | 7 | 35 | 4 | 58 |

The student wants to add one trial that, compared with an existing trial, shows the effect of pH alone when 4 mg of enzyme is used at 35°C. Which trial should be added?`,
    options: [
      `pH 5, 35°C, 4 mg of enzyme`,
      `pH 5, 35°C, 2 mg of enzyme`,
      `pH 5, 25°C, 4 mg of enzyme`,
      `pH 7, 25°C, 4 mg of enzyme`,
    ],
    correctAnswer: 0,
    explanation: `Copy the trial that already has 4 mg at 35°C (Trial 4) and change only the pH: pH 5, 35°C, 4 mg. The trial with 2 mg at 35°C would isolate pH against Trial 3, but at the wrong enzyme amount. The pH 5, 25°C, 4 mg trial differs from every existing trial in at least two variables, and the pH 7, 25°C, 4 mg trial changes temperature, not pH.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A student tested whether warm tennis balls bounce higher than cold ones. A warm ball was dropped from 1.5 m onto concrete, and a cold ball of the same brand was dropped from 1.5 m onto grass. The warm ball bounced higher.

Which factor is a confounding variable in this experiment?`,
    options: [
      `The height of the drop`,
      `The temperature of the ball`,
      `The height of the bounce`,
      `The surface the ball hit`,
    ],
    correctAnswer: 3,
    explanation: `The surface changed (concrete against grass) along with the temperature, so the higher bounce could come from the harder surface. That makes the surface a confounding variable. The drop height was 1.5 m both times, so it was controlled. Temperature is the variable being tested, and bounce height is the measured result.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  // ───────── Part 3: Improving a Design, Error and Engineering ─────────
  {
    question: `A school tested whether a reading app improves vocabulary scores. Teachers chose which students would use the app, and they mostly chose students who already read the most at home. The app group scored higher. Which change would best fix the main flaw?`,
    options: [
      `Have the app group use the app for longer`,
      `Let students switch groups halfway through`,
      `Assign students to groups at random`,
      `Measure reading time instead of vocabulary`,
    ],
    correctAnswer: 2,
    explanation: `Because the strongest home readers ended up in the app group, the groups differed before the study began; random assignment spreads such students evenly so that the only planned difference is the app. Using the app longer keeps the same unequal groups. Switching groups midway mixes the two conditions, and measuring reading time changes the dependent variable without fixing how the groups were formed.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A student measured the mass of soil samples from four gardens, weighing each sample on a different balance. She later learned that one of the balances read 3 g too high. Which kind of problem does this create?`,
    options: [
      `Sampling bias`,
      `Observer bias`,
      `A missing control`,
      `Measurement bias`,
    ],
    correctAnswer: 3,
    explanation: `An instrument that reads too high, made worse by using a different balance for each sample, is measurement bias; the fix is to calibrate one balance and use it throughout. Sampling bias concerns how the samples were chosen, not how they were weighed. Observer bias comes from a person's judgment, which plays no role in reading a balance, and comparing four gardens does not call for an untreated control group.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A research team reported that a certain strain of yeast doubles in number every 90 minutes at 30 °C. Which action by another team would replicate this finding?`,
    options: [
      `Growing a different yeast strain at 30 °C`,
      `Growing the same strain at 30 °C and timing its doubling`,
      `Growing the same strain at 40 °C instead`,
      `Measuring the same strain's cell size at 30 °C`,
    ],
    correctAnswer: 1,
    explanation: `Replication repeats the same procedure on the same material to see whether the result holds, so the second team should grow this strain at 30 °C and time its doubling. A different strain answers a different question. Changing the temperature to 40 °C alters the procedure, and measuring cell size checks a different property entirely.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `To test whether a new plant food increases tomato growth, a student gave the plant food to 2 tomato plants on a sunny windowsill and gave none to 2 tomato plants in a shaded hallway. After 4 weeks, the fed plants were taller. Which change would most improve the experiment?`,
    options: [
      `Keep every plant in the same sunny spot and use many more plants in each group`,
      `Add a third group of plants placed in a dark closet with the same plant food`,
      `Measure the number of leaves instead of the height of each plant`,
      `Give the fed plants twice as much food so the gap grows larger`,
    ],
    correctAnswer: 0,
    explanation: `The design has two flaws: light changed along with the plant food (a confound), and 2 plants per group is too few to trust; putting every plant in the same spot and using more plants fixes both. A dark-closet group adds yet another uncontrolled difference. Counting leaves changes the dependent variable without fixing the design, and doubling the food makes the conditions more different instead of making the comparison fair.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `A class designed a solar oven. The oven must heat 250 mL of water to at least 60°C within 30 minutes. It may be built only from cardboard, foil and plastic wrap, and it must fit inside a box 40 cm on each side.

Which of the following is a criterion for the oven's success, not a constraint on how it is built?`,
    options: [
      `Using only cardboard, foil and plastic wrap`,
      `Fitting inside a box 40 cm on each side`,
      `Heating the water to at least 60°C`,
      `Being made by the members of one class`,
    ],
    correctAnswer: 2,
    explanation: `A criterion says what the design must achieve, and reaching at least 60°C is the performance the oven is judged on. The list of allowed materials and the 40 cm size limit are constraints: limits the builders must stay within. Who builds the oven is background information, not something the design is tested against.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Students shaped three boat hulls from equal squares of aluminum foil. Each hull was floated in a tub of water, and pennies were added one at a time until the hull sank. The number of pennies added before sinking was recorded.

What was this test designed to find for each hull?`,
    options: [
      `The mass of foil in the hull`,
      `The load the hull could carry`,
      `The speed of the hull in water`,
      `The cost of building the hull`,
    ],
    correctAnswer: 1,
    explanation: `Adding pennies until the hull sinks measures how much load the hull can carry before it fails. The foil squares were equal, so the mass of foil was held constant, not found. The hulls sat in a tub and were never timed, so speed was not tested, and nothing in the test involves cost.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Students designed parachutes for a small weight. Each parachute could use no more than 0.50 m² of fabric. The goal was the lowest landing speed.

| Parachute | Fabric area (m²) | Landing speed (m/s) |
|---|---|---|
| P | 0.30 | 4.2 |
| Q | 0.45 | 3.1 |
| R | 0.50 | 2.6 |
| S | 0.65 | 2.0 |

Which parachute best meets the design requirements?`,
    options: [
      `Parachute P`,
      `Parachute Q`,
      `Parachute R`,
      `Parachute S`,
    ],
    correctAnswer: 2,
    explanation: `Parachute S lands slowest but uses 0.65 m² of fabric, which breaks the constraint. "No more than 0.50 m²" allows exactly 0.50, so R is permitted, and of P, Q and R it has the lowest landing speed (2.6 m/s). Choosing S ignores the fabric limit; choosing Q wrongly rules out R for sitting on the limit.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A team tested four prototypes of a small wind turbine in front of the same fan.

| Prototype | Blade length (cm) | Blade angle (°) | Blade material | Power (W) |
|---|---|---|---|---|
| A | 20 | 10 | wood | 2.0 |
| B | 30 | 10 | wood | 2.9 |
| C | 30 | 20 | wood | 2.5 |
| D | 20 | 20 | plastic | 2.2 |

Which conclusion is justified by these tests?`,
    options: [
      `A steeper angle lowered the power of the 30 cm wood blades.`,
      `A steeper angle raised the power of the 20 cm long blades.`,
      `Plastic blades produce more power than wood blades do.`,
      `Longer blades lowered the power at a blade angle of 10°.`,
    ],
    correctAnswer: 0,
    explanation: `Prototypes B and C differ only in blade angle (10° and 20°), and the power fell from 2.9 W to 2.5 W, so that conclusion rests on a fair comparison. The only 20 cm prototypes, A and D, differ in both angle and material, so neither the angle claim nor the plastic claim can be drawn from them. A and B show that longer blades raised the power at 10°, the opposite of the last choice.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Students built towers from drinking straws. Each tower had to be at least 50 cm tall, use no more than 100 straws, and stay standing for 10 s in front of a fan. Among towers meeting every requirement, the goal was the greatest load supported.

| Tower | Height (cm) | Straws | Load supported (g) | Stood in fan test? |
|---|---|---|---|---|
| J | 48 | 70 | 900 | yes |
| K | 55 | 85 | 650 | yes |
| L | 62 | 100 | 800 | no |
| M | 58 | 110 | 950 | yes |

Which tower best meets the design requirements?`,
    options: [
      `Tower J`,
      `Tower K`,
      `Tower L`,
      `Tower M`,
    ],
    correctAnswer: 1,
    explanation: `Tower J is only 48 cm tall, Tower L fell in the fan test, and Tower M used 110 straws, so each fails one requirement. Tower K is the only tower that meets all three, so it is best even though it supported the smallest load. Choosing M or J picks a large load without checking the straw limit or the height.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Engineers tested prototype phone cases. In each test, a case holding a flat glass panel was dropped from 1.5 m onto concrete, and the panel was inspected for cracks. The engineers put a new glass panel in the case for every drop, even when the last panel showed no crack.

What is the most likely reason for using a new panel in every drop?`,
    options: [
      `New panels make the case heavier, so it falls faster.`,
      `Each panel was cut from a different type of glass.`,
      `The drop height had to be changed between the tests.`,
      `A panel may be weakened by a drop yet show no crack.`,
    ],
    correctAnswer: 3,
    explanation: `If a panel were reused, damage too small to see could make it crack on a later drop, and the crack would be blamed on the case being tested. A fresh panel keeps the starting condition the same for every drop. A new panel of the same kind does not change the mass, and using different types of glass or different heights would add variables, the opposite of the purpose.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A student used a hand-held stopwatch to time the same ball rolling down the same ramp five times. The ramp was not moved between runs. The times were 2.1 s, 2.4 s, 2.2 s, 2.5 s and 2.3 s.

The variation among the five times is most likely due to:`,
    options: [
      `the student's reaction time in starting and stopping the watch.`,
      `a stopwatch that reads 0.5 s too long on each of the five runs.`,
      `an increase in the steepness of the ramp from one run to the next.`,
      `an increase in the ball's mass as it rolled down the ramp.`,
    ],
    correctAnswer: 0,
    explanation: `Pressing a stopwatch a little early or late is a random error, so repeated timings of the same event scatter above and below the true value, as these do. A watch that always reads 0.5 s long would shift all five times by the same amount and would not make them differ from one another. The ramp was not moved, and a rolling ball does not gain mass.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A student found the density of a metal cylinder. The cylinder was weighed on a balance, then dropped into a graduated cylinder partly filled with water, and its volume was taken as the rise in water level. Density was calculated as mass divided by volume. When the metal was dropped in, some water splashed out of the graduated cylinder.

How did the splash most likely affect the calculated density?`,
    options: [
      `It was too high, because the measured mass was too large.`,
      `It was too high, because the measured volume was too small.`,
      `It was too low, because the measured volume was too large.`,
      `It was too low, because the measured mass was too small.`,
    ],
    correctAnswer: 1,
    explanation: `Lost water leaves the final water level lower than it should be, so the rise in level, the measured volume, is too small. Dividing the same mass by a volume that is too small gives a density that is too high. The mass was found on the balance before the splash, so it is unaffected, and the volume error runs small, not large.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A researcher wanted to estimate the average mass of the fish in a lake. The researcher caught 200 fish with a net whose openings were wide enough for small fish to swim through, weighed each fish on the same balance, and averaged the masses.

How did the net most likely affect the estimate?`,
    options: [
      `It had no effect, because 200 fish make a large sample.`,
      `It made the estimate too low, by leaving out large fish.`,
      `It made the estimate too high, by leaving out small fish.`,
      `It had no effect, because one balance weighed every fish.`,
    ],
    correctAnswer: 2,
    explanation: `The net let small fish escape, so the sample held mostly larger fish and its average is higher than the lake's true average. This is sampling bias. A large sample does not cure it: 200 fish chosen in a biased way are still biased. Using one balance avoids measurement error, but it cannot fix which fish were caught.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A student sprayed 10 tomato plants with a garlic solution. Two weeks later, only 2 of the 10 plants had aphids, and the student concluded that garlic spray keeps aphids away.

Which addition to the experiment would most improve it?`,
    options: [
      `A second group of plants sprayed with twice as much garlic`,
      `A count of the leaves on each of the plants sprayed`,
      `A third week of observing the plants that were sprayed`,
      `A group of similar plants sprayed with plain water only`,
    ],
    correctAnswer: 3,
    explanation: `There is no control group, so nobody knows how many unsprayed plants would have had aphids; perhaps also 2 in 10. Plants sprayed with plain water give that baseline. A double-dose group or a third week still has nothing to be compared with, and counting leaves measures something the conclusion is not about.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
]

export const generateExitQuiz = makeLessonExitQuiz(EXIT_POOL, 'act-science-experimental-design-act')
