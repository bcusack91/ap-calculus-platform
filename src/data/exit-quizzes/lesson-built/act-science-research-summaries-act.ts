/**
 * Exit-quiz pool for the ACT Science Research Summaries lesson (how the experiments
 * differ and which experiment answers a question, combining results across
 * experiments, predicting new trials and modified procedures), written from the
 * 3-part lesson and tagged by exam-yield tier (see ../lesson-built.ts). Every item
 * carries its experiments and data in the stem.
 */
import { makeLessonExitQuiz, type LessonExitItem } from '../lesson-built'

const RAMP = `Students released a cart from rest at the top of a ramp and measured its speed at the bottom.

Experiment 1 (500 g cart, smooth wood ramp):

| Ramp height (cm) | Speed (m/s) |
|---|---|
| 10 | 1.4 |
| 20 | 2.0 |
| 30 | 2.4 |
| 40 | 2.8 |

Experiment 2 (ramp height 20 cm, smooth wood ramp):

| Cart mass (g) | Speed (m/s) |
|---|---|
| 250 | 2.0 |
| 500 | 2.0 |
| 750 | 2.0 |
| 1,000 | 2.0 |

Experiment 3 (500 g cart, ramp height 20 cm):

| Ramp surface | Speed (m/s) |
|---|---|
| Smooth wood | 2.0 |
| Felt | 1.6 |
| Sandpaper | 1.2 |`

const PLATES = `Students spread the same number of bacteria on each of several agar plates, treated each plate with a disinfectant, and counted the colonies that grew after 2 days.

Experiment 1 (5 min exposure, 25°C):

| Disinfectant concentration (%) | Colonies |
|---|---|
| 0 | 200 |
| 1 | 120 |
| 2 | 60 |
| 4 | 10 |

Experiment 2 (2% disinfectant, 25°C):

| Exposure time (min) | Colonies |
|---|---|
| 1 | 150 |
| 5 | 60 |
| 10 | 25 |
| 20 | 5 |

Experiment 3 (2% disinfectant, 5 min exposure):

| Temperature (°C) | Colonies |
|---|---|
| 15 | 90 |
| 25 | 60 |
| 35 | 30 |`

const CHALK = `Students added 1.0 g of chalk to 50 mL of hydrochloric acid and timed how long the reaction took to produce 100 mL of carbon dioxide gas.

Experiment 1 (powdered chalk, 20°C):

| Acid concentration (mol/L) | Time (s) |
|---|---|
| 0.5 | 80 |
| 1.0 | 40 |
| 2.0 | 20 |

Experiment 2 (1.0 mol/L acid, 20°C):

| Form of chalk | Time (s) |
|---|---|
| Powder | 40 |
| Small chips | 90 |
| One lump | 240 |

Experiment 3 (powdered chalk, 1.0 mol/L acid):

| Temperature (°C) | Time (s) |
|---|---|
| 10 | 80 |
| 20 | 40 |
| 30 | 20 |
| 40 | 10 |`

const TRAYS = `Students filled trays with sandy soil, tilted each tray, ran water over it for 5 minutes, and measured the mass of soil washed off.

Experiment 1 (bare soil, water flow 2 L/min):

| Slope (°) | Soil lost (g) |
|---|---|
| 5 | 40 |
| 10 | 90 |
| 15 | 150 |
| 20 | 220 |

Experiment 2 (bare soil, slope 10°):

| Water flow (L/min) | Soil lost (g) |
|---|---|
| 1 | 40 |
| 2 | 90 |
| 3 | 150 |
| 4 | 200 |

Experiment 3 (slope 10°, water flow 2 L/min):

| Soil cover | Soil lost (g) |
|---|---|
| Bare | 90 |
| Straw mulch | 35 |
| Grass | 10 |`

const BEANS = `Students grew bean seedlings for 2 weeks and measured their average height.

Experiment 1 (12 hours of light per day):

| Water (mL per day) | Height (cm) |
|---|---|
| 10 | 6 |
| 20 | 11 |
| 40 | 15 |
| 80 | 9 |

Experiment 2 (40 mL of water per day):

| Light (hours per day) | Height (cm) |
|---|---|
| 4 | 5 |
| 8 | 10 |
| 12 | 15 |
| 16 | 17 |`

const YEAST_STUDY = `Students measured the rate at which yeast in a sugar solution gave off carbon dioxide (CO₂).

Experiment 1 (20°C, 5% sugar):

| Yeast (g) | CO₂ (mL/h) |
|---|---|
| 1 | 10 |
| 2 | 20 |
| 4 | 40 |

Experiment 2 (2 g of yeast, 5% sugar):

| Temperature (°C) | CO₂ (mL/h) |
|---|---|
| 10 | 8 |
| 20 | 20 |
| 30 | 44 |
| 40 | 50 |
| 50 | 4 |

Experiment 3 (4 g of yeast, 30°C):

| Sugar (%) | CO₂ (mL/h) |
|---|---|
| 0 | 2 |
| 2 | 60 |
| 5 | 88 |
| 10 | 88 |
`

const BEETLE_STUDY = `Biologists placed 40 beetles in a chamber whose two halves had different conditions. After 1 hour they counted the beetles in each half.

| Experiment | Half A | Beetles in A | Half B | Beetles in B |
|---|---|---|---|---|
| 1 | Dark, dry | 32 | Lit, dry | 8 |
| 2 | Dark, moist | 30 | Dark, dry | 10 |
| 3 | Dark, dry | 14 | Lit, moist | 26 |
`

const MAGNET_TUBE_STUDY = `Students dropped a small magnet down vertical tubes and timed its fall from top to bottom.

Experiment 1 (copper tubes, walls 2 mm thick):

| Tube length (cm) | Time (s) |
|---|---|
| 20 | 1.0 |
| 40 | 2.0 |
| 60 | 3.0 |

Experiment 2 (copper tubes, 40 cm long):

| Wall thickness (mm) | Time (s) |
|---|---|
| 1 | 1.0 |
| 2 | 2.0 |
| 3 | 3.0 |

Experiment 3 (tubes 40 cm long, walls 2 mm thick):

| Tube material | Time (s) |
|---|---|
| Copper | 2.0 |
| Aluminum | 1.2 |
| Plastic | 0.3 |
`

const HORMONE_STUDY = `Scientists soaked cut pieces of pea plants in solutions of a plant hormone and measured how much each piece grew in one day.

| Hormone (mg/L) | Experiment 1: stem growth (mm) | Experiment 2: root growth (mm) |
|---|---|---|
| 0 | 2 | 6 |
| 1 | 5 | 4 |
| 10 | 9 | 1 |
| 100 | 4 | 0 |
`

export const EXIT_POOL: LessonExitItem[] = [
  // ───────────────────── Part 1: How the Experiments Differ ─────────────────────
  // Copied from the old act-science-experiments-act pool.
  {
    question: `In Experiment 1, a student counted the oxygen bubbles released per minute by a pondweed sprig in water containing 0.5% baking soda at 25 °C, with a lamp placed 10, 20, 30, or 40 cm away. Experiment 2 repeated the procedure, except that the lamp was kept at 10 cm and the baking soda concentration was set at 0%, 0.25%, 0.5%, or 1.0%. How did Experiment 2 differ from Experiment 1?`,
    options: [
      `Baking soda was varied while lamp distance was held at 10 cm`,
      `Lamp distance was varied while baking soda was held at 0.5%`,
      `Bubble rate was varied while lamp distance was held at 10 cm`,
      `Both baking soda and lamp distance were varied in each trial`,
    ],
    correctAnswer: 0,
    explanation: `The "except" sentence says Experiment 2 kept the lamp at 10 cm and changed the baking soda concentration, the reverse of Experiment 1. Varying lamp distance at 0.5% baking soda describes Experiment 1 itself. The bubble rate was measured in both experiments, so it was never the variable being set, and neither experiment changed two variables at once.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  // Copied from the old act-science-experiments-act pool.
  {
    question: `A student counted oxygen bubbles released per minute by a pondweed sprig.

Experiment 1 (0.5% baking soda, 25 °C): with the lamp at 10, 20, 30, and 40 cm, the sprig released 42, 30, 18, and 9 bubbles per minute.

Experiment 3 (lamp at 10 cm, 0.5% baking soda): at water temperatures of 15, 25, and 35 °C, the sprig released 20, 42, and 28 bubbles per minute.

The student hypothesizes that the bubble rate increases steadily as water temperature rises. Do the results support this hypothesis?`,
    options: [
      `Yes; the rate rose from 20 to 42 between 15 and 25 °C`,
      `Yes; the rate rose as the lamp was moved closer to it`,
      `No; the rate fell from 42 to 9 as the lamp was moved away`,
      `No; the rate fell from 42 to 28 from 25 to 35 °C`,
    ],
    correctAnswer: 3,
    explanation: `Experiment 3 is the one that varies temperature, and the bubble rate dropped after 25 °C, which contradicts a steady increase. The rise from 15 to 25 °C is real but covers only part of the range. The lamp results are true facts from Experiment 1, but that experiment held temperature at 25 °C, so it cannot test a hypothesis about temperature.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `${RAMP}

Which factor was varied in Experiment 2 but had the same value in every trial of Experiment 1?`,
    options: [`Ramp height`, `Cart mass`, `Ramp surface`, `Speed at the bottom`],
    correctAnswer: 1,
    explanation: `Experiment 2 used carts of 250 g to 1,000 g, while every trial of Experiment 1 used a 500 g cart. Ramp height is the reverse: varied in Experiment 1 and fixed at 20 cm in Experiment 2. The surface was smooth wood in both, and the speed is the result that was measured, not a condition that was set.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `${RAMP}

Which experiments, taken together, show that the speed at the bottom depends on the ramp height but not on the mass of the cart?`,
    options: [`Experiment 1 only`, `Experiment 2 only`, `Experiments 1 and 2`, `Experiments 2 and 3`],
    correctAnswer: 2,
    explanation: `Experiment 1 varied the height and the speed changed (1.4 to 2.8 m/s). Experiment 2 varied the mass and the speed stayed at 2.0 m/s. Both are needed: Experiment 1 alone says nothing about mass, and Experiment 2 alone says nothing about height. Experiment 3 varied only the surface.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `${RAMP}

A student claims that a heavier cart reaches the bottom of a ramp at a greater speed than a lighter cart does. Do the results support this claim?`,
    options: [
      `Yes; in Experiment 1 the speed rose from 1.4 m/s to 2.8 m/s.`,
      `Yes; in Experiment 3 the 500 g cart reached 2.0 m/s on wood.`,
      `No; in Experiment 2 the speed was 2.0 m/s at every cart mass.`,
      `No; in Experiment 3 the speed fell from 2.0 m/s to 1.2 m/s.`,
    ],
    correctAnswer: 2,
    explanation: `Cart mass was varied only in Experiment 2, and the speed was 2.0 m/s for every mass, so the claim is not supported. The rise in Experiment 1 came from a higher ramp with the same 500 g cart. The Experiment 3 results are true, but they come from changing the surface, so they say nothing about mass.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `${PLATES}

How did Experiment 3 differ from Experiment 2?`,
    options: [
      `Temperature was varied, and exposure time was held at 5 min.`,
      `Exposure time was varied, and temperature was held at 25°C.`,
      `Concentration was varied, and exposure time was held at 5 min.`,
      `Temperature was varied, and concentration was held at 4%.`,
    ],
    correctAnswer: 0,
    explanation: `The heading of Experiment 3 fixes the disinfectant at 2% and the exposure at 5 min, and its table lists three temperatures. Varying the exposure time at 25°C describes Experiment 2, and varying the concentration describes Experiment 1. The concentration in Experiment 3 was 2%, not 4%.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `${PLATES}

Can the results of Experiment 1 alone be used to decide whether temperature affects how well the disinfectant works?`,
    options: [
      `Yes, because the number of colonies fell from 200 to 10.`,
      `Yes, because the plates were treated for 5 min at 25°C.`,
      `No, because Experiment 1 did not include an untreated plate.`,
      `No, because every plate in Experiment 1 was kept at 25°C.`,
    ],
    correctAnswer: 3,
    explanation: `An experiment can show the effect only of a condition it varies, and every plate in Experiment 1 was at 25°C. The fall from 200 to 10 colonies shows the effect of concentration, not temperature. Experiment 1 did include an untreated plate (0% disinfectant), so that reason is false.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `${CHALK}

Experiment 2 differed from Experiments 1 and 3 in that, only in Experiment 2:`,
    options: [
      `the acid was not always 1.0 mol/L.`,
      `the chalk was not always a powder.`,
      `the temperature was not always 20°C.`,
      `the mass of chalk was not always 1.0 g.`,
    ],
    correctAnswer: 1,
    explanation: `Experiment 2 tested powder, small chips and one lump, while Experiments 1 and 3 used powdered chalk in every trial. The acid concentration changed only in Experiment 1 and the temperature only in Experiment 3. All three experiments used 1.0 g of chalk.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `${CHALK}

A student wants to know how the concentration of the acid affects the reaction time. Which experiment provides this information, and why?`,
    options: [
      `Experiment 2, because the form of the chalk was changed`,
      `Experiment 3, because the temperature was changed`,
      `Experiment 1, because the acid concentration was changed`,
      `Experiment 3, because the acid concentration was changed`,
    ],
    correctAnswer: 2,
    explanation: `Only Experiment 1 used acid of more than one concentration (0.5, 1.0 and 2.0 mol/L), so only it shows what concentration does. Experiments 2 and 3 kept the acid at 1.0 mol/L in every trial. Changing the form of the chalk or the temperature answers a different question.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `${TRAYS}

Which of the following questions can be answered from the results of Experiment 2?`,
    options: [
      `Does a steeper slope increase the soil lost from bare soil?`,
      `Does a faster water flow increase the soil lost from bare soil?`,
      `Does a faster water flow increase the soil lost from grass?`,
      `Does straw mulch reduce the soil lost on a 10° slope?`,
    ],
    correctAnswer: 1,
    explanation: `Experiment 2 varied the water flow over bare soil on a 10° slope, so it answers the question about flow and bare soil. The slope question belongs to Experiment 1 and the mulch question to Experiment 3. No experiment changed the water flow over grass, so the passage cannot answer that question at all.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `${TRAYS}

A student concludes that a grass cover reduces soil loss on slopes of any steepness. Which feature of the three experiments most limits this conclusion?`,
    options: [
      `Slope was not varied in any experiment.`,
      `Bare soil was not tested in Experiment 3.`,
      `Grass lost more soil than straw mulch did.`,
      `Grass was tested at only one slope, 10°.`,
    ],
    correctAnswer: 3,
    explanation: `Experiment 3, the only one with grass, held the slope at 10°, so the results show what grass does at that slope and no other. The other choices misread the passage: slope was varied in Experiment 1, bare soil was one of the three covers in Experiment 3, and grass lost less soil (10 g) than mulch (35 g).`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `${BEANS}

A student predicts that seedlings given more hours of light each day grow taller. Which results best support this prediction?`,
    options: [
      `Experiment 1: height rose from 6 cm to 15 cm as water increased.`,
      `Experiment 1: height fell from 15 cm to 9 cm at 80 mL per day.`,
      `Experiment 2: every seedling received 40 mL of water per day.`,
      `Experiment 2: height rose from 5 cm to 17 cm as light increased.`,
    ],
    correctAnswer: 3,
    explanation: `Light was varied in Experiment 2, and the height rose at every step from 5 cm to 17 cm, which is what the prediction says. Both Experiment 1 statements are true, but they describe what water does at a fixed 12 hours of light. The fixed 40 mL of water is a condition of Experiment 2, not a result.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },

  // ───────────────── Part 2: Combining Results Across Experiments ─────────────────
  // Copied from the old act-science-experiments-act pool.
  {
    question: `A student counted oxygen bubbles released per minute by a pondweed sprig in three experiments.

Experiment 1 (0.5% baking soda, 25 °C):

| Lamp distance (cm) | Bubbles per minute |
|---|---|
| 10 | 42 |
| 20 | 30 |
| 30 | 18 |

Experiment 2 (lamp at 10 cm, 25 °C):

| Baking soda (%) | Bubbles per minute |
|---|---|
| 0.25 | 25 |
| 0.5 | 42 |
| 1.0 | 44 |

Experiment 3 (lamp at 10 cm, 0.5% baking soda):

| Temperature (°C) | Bubbles per minute |
|---|---|
| 15 | 20 |
| 25 | 42 |
| 35 | 28 |

Of all the conditions tested, which produced the most bubbles per minute?`,
    options: [
      `10 cm, 0.5% baking soda, 25 °C`,
      `10 cm, 0.5% baking soda, 35 °C`,
      `20 cm, 0.5% baking soda, 25 °C`,
      `10 cm, 1.0% baking soda, 25 °C`,
    ],
    correctAnswer: 3,
    explanation: `Scanning all three tables, the largest value is 44 bubbles per minute, from Experiment 2 with 1.0% baking soda, the lamp at 10 cm, and 25 °C. The 10 cm, 0.5%, 25 °C condition gave 42, the best value in Experiments 1 and 3 but not overall. The 35 °C trial gave 28, and moving the lamp to 20 cm gave 30.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  // Copied from the old act-science-experiments-act pool.
  {
    question: `A student counted oxygen bubbles released per minute by a pondweed sprig. In Experiment 1 (0.5% baking soda, 25 °C), the lamp at 10 cm gave 42 bubbles per minute. In Experiment 2 (lamp at 10 cm, 25 °C), 1.0% baking soda gave 44 bubbles per minute. In Experiment 3 (lamp at 10 cm, 0.5% baking soda), the 25 °C trial gave 42 bubbles per minute. Why is it expected that the Experiment 3 trial at 25 °C matched the Experiment 1 trial at 10 cm?`,
    options: [
      `Both trials used the same lamp distance, baking soda level, and temperature`,
      `Temperature has no effect on how fast the pondweed releases oxygen`,
      `Forty-two bubbles per minute is the most the pondweed can produce`,
      `The lamp distance was varied in Experiment 3 as well as Experiment 1`,
    ],
    correctAnswer: 0,
    explanation: `The two trials share every condition (10 cm, 0.5% baking soda, 25 °C), so they repeat the same setup and should agree; this shared condition is a consistency check that links the experiments. Experiment 3 shows temperature does matter, since the rate ranged from 20 to 42. The 44 bubbles per minute in Experiment 2 show that 42 is not a maximum, and Experiment 3 held the lamp at 10 cm rather than varying it.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  // Copied from the old act-science-experiments-act pool.
  {
    question: `Students measured how fast water evaporated from dishes under a fan.

Experiment 1 (fan at speed 1):

| Dish area (cm²) | Evaporation (g per hour) |
|---|---|
| 10 | 2 |
| 20 | 4 |
| 40 | 8 |

Experiment 2 (dish area 10 cm²):

| Fan speed | Evaporation (g per hour) |
|---|---|
| 0 | 1 |
| 1 | 2 |
| 2 | 3 |
| 3 | 4 |

Assume that at every fan speed, evaporation is proportional to dish area. Based on both experiments, a 40 cm² dish with the fan at speed 3 would most likely lose about how much water per hour?`,
    options: [
      `4 g`,
      `8 g`,
      `12 g`,
      `16 g`,
    ],
    correctAnswer: 3,
    explanation: `The shared condition is a 10 cm² dish at speed 1 (2 g per hour). Experiment 2 shows that at speed 3 the 10 cm² dish loses 4 g per hour, and because evaporation is proportional to dish area at every fan speed, a 40 cm² dish (4 times the area) loses 4 × 4 = 16 g per hour. A value of 4 g ignores the larger dish, and 8 g ignores the faster fan. A value of 12 g adds the 10 cm² dish's speed-3 rate to the 40 cm² dish's speed-1 rate instead of scaling the speed-3 rate by the area.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${RAMP}

Which trial of Experiment 1 was run under the same conditions as one of the trials of Experiment 3?`,
    options: [`The trial at 10 cm`, `The trial at 20 cm`, `The trial at 30 cm`, `The trial at 40 cm`],
    correctAnswer: 1,
    explanation: `Experiment 3 used a 500 g cart and a 20 cm ramp, and its first trial was on smooth wood. Experiment 1 used a 500 g cart on smooth wood, so its 20 cm trial has the same conditions, and both gave 2.0 m/s. The other three heights of Experiment 1 were never used in Experiment 3.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${PLATES}

Of all the treated plates in the three experiments, which had the fewest colonies?`,
    options: [
      `4% disinfectant for 5 min at 25°C`,
      `2% disinfectant for 10 min at 25°C`,
      `2% disinfectant for 5 min at 35°C`,
      `2% disinfectant for 20 min at 25°C`,
    ],
    correctAnswer: 3,
    explanation: `The smallest count in any table is 5 colonies, on the Experiment 2 plate exposed for 20 min. The 4% plate had 10 colonies, the lowest in Experiment 1 but not overall, and the 35°C plate had 30, the lowest in Experiment 3. The 10 min plate had 25.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `${PLATES}

In Experiment 3, the plate kept at 35°C had 30 colonies. In Experiment 2, the plate with the most similar number of colonies had been exposed for:`,
    options: [`1 min`, `5 min`, `10 min`, `20 min`],
    correctAnswer: 2,
    explanation: `In Experiment 2 the 10 min plate had 25 colonies, only 5 away from 30. The 5 min plate had 60 colonies (the count of the 25°C plate in Experiment 3, not the 35°C plate), the 20 min plate had 5, and the 1 min plate had 150.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${CHALK}

Assume that a 10°C rise in temperature changes the time by the same factor at every acid concentration. Based on Experiments 1 and 3, powdered chalk in 2.0 mol/L acid at 30°C would most likely take about:`,
    options: [`5 s`, `10 s`, `20 s`, `40 s`],
    correctAnswer: 1,
    explanation: `Start from powder in 2.0 mol/L acid at 20°C: 20 s (Experiment 1). Experiment 3 shows that going from 20°C to 30°C halves the time (40 s to 20 s), so 20 ÷ 2 = 10 s. Stopping at 20 s skips the temperature link, and 40 s doubles the time when it should be halved. A time of 5 s halves it twice.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `${CHALK}

The trial of Experiment 1 that used 0.5 mol/L acid took the same time as the trial of Experiment 3 that was run at:`,
    options: [`10°C`, `20°C`, `30°C`, `40°C`],
    correctAnswer: 0,
    explanation: `The 0.5 mol/L trial took 80 s, and 80 s appears in Experiment 3 at 10°C. Choosing 20°C names the temperature at which Experiment 1 itself was run, where 1.0 mol/L acid took 40 s. The 30°C and 40°C trials took 20 s and 10 s.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${CHALK}

Assume that temperature changes the reaction time of a lump of chalk by the same factor as it changes the time for powdered chalk. Based on Experiments 2 and 3, a lump of chalk in 1.0 mol/L acid would take about 60 s at which temperature?`,
    options: [`10°C`, `20°C`, `30°C`, `40°C`],
    correctAnswer: 3,
    explanation: `A lump takes 240 s at 20°C (Experiment 2). Experiment 3 shows the time is halved by each 10°C rise, so the lump takes about 120 s at 30°C and about 60 s at 40°C: a quarter of the time needs two halvings. Choosing 30°C applies only one halving, and 10°C would double the time to 480 s.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${TRAYS}

According to Experiments 1 and 3, which tray lost more soil: the bare tray on a 5° slope or the mulched tray on a 10° slope?`,
    options: [
      `The bare tray at 5°, which lost 40 g compared with 35 g`,
      `The bare tray at 5°, which lost 90 g compared with 35 g`,
      `The mulched tray at 10°, which lost 90 g compared with 40 g`,
      `The mulched tray at 10°, which lost 35 g compared with 10 g`,
    ],
    correctAnswer: 0,
    explanation: `Experiment 1 gives 40 g for bare soil at 5°, and Experiment 3 gives 35 g for straw mulch at 10°, so the bare tray lost slightly more. The value 90 g belongs to bare soil at 10°, not to the 5° tray or the mulched tray. The 10 g value belongs to grass.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `${TRAYS}

A soil loss of 150 g was measured in one trial of Experiment 1 and in one trial of Experiment 2. In which conditions did these two trials differ?`,
    options: [
      `Slope only`,
      `Water flow only`,
      `Slope and water flow`,
      `Slope, water flow and soil cover`,
    ],
    correctAnswer: 2,
    explanation: `The Experiment 1 trial was at 15° with 2 L/min, and the Experiment 2 trial was at 10° with 3 L/min, so both the slope and the flow differ. Naming only one of them reads just one heading. Both trials used bare soil, so the cover was the same.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${BEANS}

In which trial were the seedlings tallest?`,
    options: [
      `Experiment 1, 40 mL of water per day`,
      `Experiment 1, 80 mL of water per day`,
      `Experiment 2, 12 hours of light per day`,
      `Experiment 2, 16 hours of light per day`,
    ],
    correctAnswer: 3,
    explanation: `The largest height in either table is 17 cm, for 16 hours of light in Experiment 2. The 40 mL trial of Experiment 1 and the 12 hour trial of Experiment 2 both gave 15 cm, the best in Experiment 1 but not overall. The 80 mL trial had the most water but gave only 9 cm.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `${BEANS}

Seedlings are being grown with 12 hours of light and 40 mL of water per day. Based on both experiments, which single change would most likely produce taller seedlings?`,
    options: [
      `Increasing the light to 16 hours per day`,
      `Increasing the water to 80 mL per day`,
      `Decreasing the water to 20 mL per day`,
      `Decreasing the light to 8 hours per day`,
    ],
    correctAnswer: 0,
    explanation: `Twelve hours of light with 40 mL of water is the trial shared by both experiments (15 cm). From there, only 16 hours of light gave a greater height, 17 cm. More water (80 mL) gave 9 cm, so "more" is not always better; less water gave 11 cm and less light gave 10 cm.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },

  // ───────────────────── Part 3: Predicting New Trials ─────────────────────
  // Copied from the old act-science-experiments-act pool.
  {
    question: `Students wrapped identical jars of 80 °C water in foam of different thicknesses and timed how long each jar took to cool to 40 °C.

| Foam thickness (cm) | Cooling time (min) |
|---|---|
| 1 | 20 |
| 2 | 32 |
| 3 | 44 |
| 4 | 56 |

If a jar wrapped in 2.5 cm of foam had been tested, its cooling time would most likely have been closest to:`,
    options: [
      `26 min`,
      `32 min`,
      `38 min`,
      `50 min`,
    ],
    correctAnswer: 2,
    explanation: `A thickness of 2.5 cm lies halfway between 2 cm (32 min) and 3 cm (44 min), and the time rises a steady 12 min per centimeter, so about 38 min is expected. A time of 26 min fits a thickness between 1 and 2 cm, and 32 min is the result for 2 cm itself. A time of 50 min fits a thickness between 3 and 4 cm.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  // Copied from the old act-science-experiments-act pool.
  {
    question: `Students wrapped identical jars of 80 °C water in foam of different thicknesses and timed how long each jar took to cool to 40 °C.

| Foam thickness (cm) | Cooling time (min) |
|---|---|
| 1 | 20 |
| 2 | 32 |
| 3 | 44 |
| 4 | 56 |

If the students had also tested a jar wrapped in 6 cm of foam, its cooling time would most likely have been:`,
    options: [
      `less than 20 min`,
      `between 32 and 44 min`,
      `between 44 and 56 min`,
      `greater than 56 min`,
    ],
    correctAnswer: 3,
    explanation: `Cooling time rose steadily with foam thickness, reaching 56 min at 4 cm, so a thicker 6 cm wrap should take longer than 56 min (about 80 min if the pattern continues). Less than 20 min is shorter than even the thinnest foam produced. Times between 32 and 44 min fit thicknesses from 2 to 3 cm, and times between 44 and 56 min fit thicknesses from 3 to 4 cm, all thinner than 6 cm.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  // Copied from the old act-science-experiments-act pool.
  {
    question: `Students measured evaporation in grams per hour from dishes of water under a fan. Experiment 1 kept the fan at speed 1 and used dishes of 10, 20, and 40 cm². Experiment 2 used a 10 cm² dish at fan speeds 0, 1, 2, and 3. The students now want to test whether dissolving salt in the water changes the evaporation rate, in a way that can be compared with their earlier results. Which new experiment would best do this?`,
    options: [
      `Fresh water and salt water, both in 10 cm² dishes at fan speed 1, measuring grams lost per hour`,
      `Salt water only, in 10, 20, and 40 cm² dishes at fan speed 1, measuring grams lost per hour`,
      `Salt water in a 10 cm² dish at speed 2 and fresh water at speed 1, measuring grams lost per hour`,
      `Fresh water and salt water, both in 10 cm² dishes at fan speed 1, measuring water temperature`,
    ],
    correctAnswer: 0,
    explanation: `Comparing fresh and salt water while holding the dish at 10 cm² and the fan at speed 1, the shared condition of the earlier experiments, changes only the salt and measures the same outcome as before. Testing salt water alone at several dish sizes never compares it with fresh water. Running the two waters at different fan speeds adds a confound, and measuring temperature switches the dependent variable, so the results cannot be compared with the earlier evaporation rates.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `${RAMP}

Based on the results of Experiments 2 and 3, if a 1,000 g cart were released from a height of 20 cm on the felt ramp, its speed at the bottom would most likely be closest to:`,
    options: [`0.8 m/s`, `1.6 m/s`, `2.0 m/s`, `3.2 m/s`],
    correctAnswer: 1,
    explanation: `Experiment 3 gives 1.6 m/s for a 500 g cart on felt at 20 cm, and Experiment 2 shows that changing the mass does not change the speed, so 1.6 m/s still applies. A speed of 2.0 m/s is the smooth wood result and ignores the felt. Doubling to 3.2 m/s or halving to 0.8 m/s assumes that doubling the mass changes the speed.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `${RAMP}

Suppose Experiment 2 had been repeated with a ramp height of 40 cm instead of 20 cm. The speeds measured would most likely have been:`,
    options: [
      `higher for each heavier cart, from 2.0 m/s to 2.8 m/s.`,
      `about 2.0 m/s for every cart mass.`,
      `about 4.0 m/s for every cart mass.`,
      `about 2.8 m/s for every cart mass.`,
    ],
    correctAnswer: 3,
    explanation: `Experiment 1 shows a 500 g cart reaches 2.8 m/s from 40 cm, and Experiment 2 shows that mass does not change the speed, so every cart should reach about 2.8 m/s. Keeping 2.0 m/s ignores the higher ramp. Doubling to 4.0 m/s assumes speed doubles with height, but Experiment 1 gives 2.8 m/s, and nothing suggests the speed would start to depend on mass.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `${PLATES}

If a plate in Experiment 1 had been treated with 3% disinfectant, the number of colonies would most likely have been:`,
    options: [`fewer than 10.`, `between 10 and 60.`, `between 60 and 120.`, `more than 120.`],
    correctAnswer: 1,
    explanation: `In Experiment 1, 3% lies between 2% (60 colonies) and 4% (10 colonies), so the count should fall between 10 and 60. Between 60 and 120 fits a concentration between 1% and 2%. Fewer than 10 would need more than 4% disinfectant, and more than 120 would need less than 1%.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `${PLATES}

Suppose Experiment 2 had been carried out at 15°C instead of 25°C. Based on Experiment 3, the plate exposed for 5 min would most likely have had about how many colonies?`,
    options: [`30`, `60`, `90`, `150`],
    correctAnswer: 2,
    explanation: `A plate with 2% disinfectant, 5 min of exposure and 15°C is exactly the first trial of Experiment 3, which had 90 colonies. A count of 60 is the 25°C result and ignores the change, and 30 is the 35°C result, the effect of warming instead of cooling. The value 150 belongs to the 1 min plate of Experiment 2.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `${CHALK}

Suppose Experiment 2 had been repeated with 2.0 mol/L acid instead of 1.0 mol/L acid. The time for the small chips would most likely have been:`,
    options: [
      `more than 90 s, because Experiment 1 shows that more concentrated acid lengthens the time.`,
      `equal to 90 s, because Experiment 2 shows that acid concentration has no effect on the time.`,
      `less than 90 s, because Experiment 1 shows that more concentrated acid shortens the time.`,
      `less than 90 s, because Experiment 3 shows that more concentrated acid shortens the time.`,
    ],
    correctAnswer: 2,
    explanation: `Acid concentration was varied in Experiment 1, where the time fell from 80 s to 20 s as the concentration rose, so the chips should take less than their original 90 s. "More than 90 s" reads Experiment 1 backward. Experiment 2 used one concentration and Experiment 3 varied temperature, so neither can be the evidence for what concentration does.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `${CHALK}

If Experiment 3 had included a trial at 25°C, the time would most likely have been:`,
    options: [
      `less than 10 s.`,
      `between 10 s and 20 s.`,
      `between 20 s and 40 s.`,
      `between 40 s and 80 s.`,
    ],
    correctAnswer: 2,
    explanation: `In Experiment 3, 25°C lies between 20°C (40 s) and 30°C (20 s), so the time should fall between 20 s and 40 s. Between 40 s and 80 s fits a temperature from 10°C to 20°C, and between 10 s and 20 s fits 30°C to 40°C. Less than 10 s would need a temperature above 40°C.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `${TRAYS}

Suppose Experiment 3 had been repeated with a slope of 20° instead of 10°. Based on Experiment 1, the soil lost from each tray would most likely have been:`,
    options: [
      `greater than in Experiment 3.`,
      `the same as in Experiment 3.`,
      `less than in Experiment 3.`,
      `220 g for every type of cover.`,
    ],
    correctAnswer: 0,
    explanation: `Experiment 1 shows that a steeper slope washes off more soil (90 g at 10°, 220 g at 20°), so each tray should lose more than it did at 10°. "Less" reverses that trend, and "the same" assumes slope has no effect. The value 220 g is the result for bare soil only: Experiment 3 shows that mulch and grass lose less than bare soil does.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `${TRAYS}

Based on Experiments 2 and 3, a grass-covered tray on a 10° slope with a water flow of 4 L/min would most likely lose:`,
    options: [
      `less than 10 g of soil.`,
      `between 10 g and 200 g of soil.`,
      `between 200 g and 220 g of soil.`,
      `more than 220 g of soil.`,
    ],
    correctAnswer: 1,
    explanation: `Grass at 2 L/min lost 10 g, and Experiment 2 shows that a faster flow removes more soil, so expect more than 10 g. Bare soil at 4 L/min lost 200 g, and Experiment 3 shows grass loses less than bare soil, so expect less than 200 g. Less than 10 g ignores the faster flow, and the two highest ranges ignore the grass.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `${TRAYS}

If a trial with a water flow of 5 L/min had been added to Experiment 2, the soil lost would most likely have been:`,
    options: [
      `less than 40 g.`,
      `between 90 g and 150 g.`,
      `between 150 g and 200 g.`,
      `greater than 200 g.`,
    ],
    correctAnswer: 3,
    explanation: `In Experiment 2 the soil lost rose with every increase in flow, reaching 200 g at 4 L/min, so a flow of 5 L/min should remove more than 200 g. The two "between" ranges fit flows inside the table (2 to 3 L/min and 3 to 4 L/min). Less than 40 g would fit a flow below 1 L/min.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `${BEANS}

If Experiment 1 had included seedlings given 15 mL of water per day, their average height would most likely have been:`,
    options: [
      `less than 6 cm.`,
      `between 6 cm and 11 cm.`,
      `between 11 cm and 15 cm.`,
      `greater than 15 cm.`,
    ],
    correctAnswer: 1,
    explanation: `In Experiment 1, 15 mL lies between 10 mL (6 cm) and 20 mL (11 cm), so the height should fall between 6 cm and 11 cm. Between 11 cm and 15 cm fits an amount from 20 mL to 40 mL. Less than 6 cm would fit less than 10 mL, and no trial in Experiment 1 gave more than 15 cm.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `${BEANS}

Suppose Experiment 2 had been repeated with 80 mL of water per day instead of 40 mL. Based on Experiment 1, the seedlings grown with 12 hours of light would most likely have averaged about:`,
    options: [`9 cm`, `15 cm`, `17 cm`, `30 cm`],
    correctAnswer: 0,
    explanation: `Seedlings with 12 hours of light and 80 mL of water are exactly the last trial of Experiment 1, which averaged 9 cm. A height of 15 cm is the 40 mL result and ignores the change. Doubling 15 cm to 30 cm assumes that twice the water gives twice the height, but Experiment 1 shows the height fell at 80 mL, and 17 cm belongs to the 16 hour trial.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  // ───────────────────────── Last-ten-questions items (Dec 2026): the hardest of the section ─────────────────────────
  {
    question: `${YEAST_STUDY}
Based on the three experiments, 1 g of yeast in a 10% sugar solution at 30°C would most likely give off CO₂ at a rate closest to:`,
    options: [`10 mL/h`, `22 mL/h`, `44 mL/h`, `88 mL/h`],
    correctAnswer: 1,
    explanation: `Experiment 3 gives 88 mL/h for 4 g of yeast at 30°C and 10% sugar. Experiment 1 shows that the rate goes up in step with the mass of yeast, so 1 g gives one-fourth as much: 22 mL/h. Stopping at the table value gives 88. The value 44 is the rate for 2 g at 30°C in Experiment 2, and 10 is the rate for 1 g at 20°C, which ignores the warmer solution.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${YEAST_STUDY}
The students then tested 8 g of yeast at 30°C in 5% sugar. They expected 176 mL/h but measured 120 mL/h. Which explanation is consistent with all three experiments?`,
    options: [`The mass of yeast has no effect on the rate at 30°C.`, `Yeast works more slowly at 30°C than it does at 20°C.`, `At 30°C, sugar above 2% has no further effect on the yeast.`, `The sugar was enough for 4 g of yeast but too little for 8 g.`],
    correctAnswer: 3,
    explanation: `With 4 g of yeast, raising the sugar from 5% to 10% changed nothing, so 5% was already enough for that much yeast. Twice as much yeast uses sugar faster and can run short, which would hold the rate below double. The rate still rose from 88 to 120, so yeast mass does matter. Experiment 2 shows faster work at 30°C than at 20°C, and in Experiment 3 the rate rose from 60 to 88 between 2% and 5% sugar.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `${BEETLE_STUDY}
Before every experiment, the beetles had been kept in dry air for a day. A student suggests that the result of Experiment 3 shows only that the beetles were thirsty, not that they usually prefer moisture to darkness. Which result would best support the student's idea?`,
    options: [`Beetles kept in moist air for a day mostly choose the moist half in Experiment 3.`, `Beetles kept in moist air for a day mostly choose the dark half in Experiment 3.`, `Beetles kept in dry air for a day mostly choose the moist half in Experiment 2.`, `Beetles kept in moist air for a day mostly choose the dark half in Experiment 1.`],
    correctAnswer: 1,
    explanation: `If thirst caused the choice in Experiment 3, removing the thirst should reverse it. Beetles kept in moist air would then leave the lit, moist half and choose the dark, dry one. If they still chose moisture, the preference would not depend on thirst. Experiment 2 offers darkness on both sides, and Experiment 1 offers no moisture at all, so neither one sets the two preferences against each other, whatever the beetles do there.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${BEETLE_STUDY}
Suppose a chamber were divided into four equal parts: dark and moist, dark and dry, lit and moist, and lit and dry. Based on the three experiments, which list ranks the parts from the most to the fewest beetles after 1 hour?`,
    options: [`Dark moist, dark dry, lit moist, lit dry`, `Dark moist, lit moist, dark dry, lit dry`, `Lit moist, dark moist, dark dry, lit dry`, `Dark moist, dark dry, lit dry, lit moist`],
    correctAnswer: 1,
    explanation: `Build the ranking from the pairs that were tested. Experiment 2 puts dark moist above dark dry, Experiment 1 puts dark dry above lit dry, and Experiment 3 puts lit moist above dark dry. The part that combines both favored conditions belongs at the top, so the order is dark moist, lit moist, dark dry, lit dry. Placing dark dry second compares the 32 of Experiment 1 with the 26 of Experiment 3, but those counts came from different choices.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `${MAGNET_TUBE_STUDY}
Assume that length, wall thickness and material each change the time by a constant factor, whatever the other two are. Based on the three experiments, the magnet would fall through an aluminum tube 60 cm long with walls 1 mm thick in about:`,
    options: [`0.6 s`, `0.9 s`, `1.5 s`, `1.8 s`],
    correctAnswer: 1,
    explanation: `All three experiments share one trial: copper, 40 cm, 2 mm, 2.0 s. Change one feature at a time from there. A length of 60 cm makes the time 1.5 times as long (3.0 s), walls of 1 mm cut it in half (1.5 s), and aluminum makes it 1.2 ÷ 2.0 = 0.6 times as long: 0.9 s. Leaving out the material gives 1.5 s, leaving out the wall thickness gives 1.8 s, and leaving out the length gives 0.6 s.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${MAGNET_TUBE_STUDY}
A second magnet, the same size as the first but stronger, falls through a copper tube 40 cm long with walls 2 mm thick in 8.0 s. Assume that in metal tubes the stronger magnet always takes the same number of times as long as the first magnet, and that length and wall thickness act independently. In which tube would the stronger magnet take closest to 2.0 s?`,
    options: [`Copper, 40 cm long, walls 2 mm thick`, `Copper, 40 cm long, walls 1 mm thick`, `Copper, 20 cm long, walls 1 mm thick`, `Copper, 60 cm long, walls 1 mm thick`],
    correctAnswer: 2,
    explanation: `The stronger magnet takes 8.0 ÷ 2.0 = 4 times as long. For it to take 2.0 s, the first magnet must take 0.5 s in the same tube. The first magnet takes 1.0 s in a 20 cm tube with 2 mm walls, and walls of 1 mm cut that in half to 0.5 s. In the 40 cm tube with 1 mm walls the first magnet takes 1.0 s, so the stronger one takes 4.0 s. The 40 cm tube with 2 mm walls gives 2.0 s for the first magnet, not the stronger one.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `${HORMONE_STUDY}
When whole plants are sprayed, the stems receive the hormone at full strength, but only one-tenth of that strength reaches the roots. Based on the results, which spray strength would give the greatest stem growth while keeping root growth at 4 mm or more?`,
    options: [`1 mg/L`, `5 mg/L`, `10 mg/L`, `100 mg/L`],
    correctAnswer: 2,
    explanation: `The roots must be looked up at one-tenth of the spray strength. A 10 mg/L spray gives the stems 10 mg/L (9 mm of growth) and the roots 1 mg/L (4 mm), so both conditions are met. A 100 mg/L spray gives the roots 10 mg/L, and they grow only 1 mm. Using the same row of the table for both plant parts makes 10 mg/L look harmful to the roots and points to 1 mg/L. A spray of 5 mg/L would be safe, but the stems would grow less than at 10 mg/L.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${HORMONE_STUDY}
When a pea seedling is laid on its side, the hormone builds up along the lower side of both the stem and the root. Suppose the level is 10 mg/L on the lower side and 1 mg/L on the upper side. Based on the results of both experiments, in which directions will the stem and the root bend as they grow?`,
    options: [`Both the stem and the root will bend upward`, `Both the stem and the root will bend downward`, `The stem will bend downward, and the root will bend upward`, `The stem will bend upward, and the root will bend downward`],
    correctAnswer: 3,
    explanation: `A plant part bends away from the side that grows faster. In the stem the lower side grows 9 mm and the upper side 5 mm, so the stem is pushed upward. In the root the lower side grows only 1 mm and the upper side 4 mm, so the root bends downward. Using the stem data for both parts sends both upward. Reading the faster side as the direction of the bend turns both answers around.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
]

export const generateExitQuiz = makeLessonExitQuiz(EXIT_POOL, 'act-science-research-summaries-act')
