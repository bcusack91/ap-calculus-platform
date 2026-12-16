import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-science-research-summaries-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Experiment 2 is described as 'The procedure of Experiment 1 was repeated, except that every ball was kept at 30°C and the yeast was 1 g, 2 g or 4 g.' What three things does that sentence tell you?`]: {
    question: r`Students dropped marbles into a tray of flour 5 cm deep and measured the width of each crater.

Experiment 1: A 20 g marble was dropped from 25 cm, 50 cm or 100 cm.

| Experiment 1 (20 g marble) | Crater width (cm) |
|---|---|
| 25 cm drop | 3.0 |
| 50 cm drop | 4.0 |
| 100 cm drop | 5.5 |

Experiment 2: The procedure of Experiment 1 was repeated, except that every marble was dropped from 50 cm and marbles of 10 g, 20 g or 40 g were used.

| Experiment 2 (50 cm drop) | Crater width (cm) |
|---|---|
| 10 g marble | 3.2 |
| 20 g marble | 4.0 |
| 40 g marble | 5.0 |

How deep was the flour in the trials of Experiment 2?`,
    options: [r`5 cm, the same depth as in Experiment 1`, r`Unknown, since Experiment 2 never states it`, r`Varied, along with the mass of the marble`, r`50 cm, the same as the fixed drop height`],
    correctAnswer: 0,
    explanation: r`The "except" sentence names only the drop height and the marble mass, so everything else, including the 5 cm of flour, stayed as in Experiment 1. A condition the sentence leaves out is not unknown: it carried over unchanged. Only the marble mass was newly varied, and 50 cm is the value at which the drop height was fixed, not the depth of the flour.`,
  },
  [r`What one-line map do you write next to each experiment in a Research Summaries passage, and how does it help on 'How did Experiment 2 differ from Experiment 1?'`]: {
    question: r`Students launched paper airplanes from the same rubber-band launcher and measured how far each one flew.

| Experiment 1 (no paper clips on the nose) | Distance (m) |
|---|---|
| Wingspan 10 cm | 4.0 |
| Wingspan 15 cm | 5.5 |
| Wingspan 20 cm | 6.0 |

Experiment 2 repeated the procedure, except that every plane had a 15 cm wingspan and 0, 1 or 2 paper clips were attached to its nose.

| Experiment 2 (15 cm wingspan) | Distance (m) |
|---|---|
| 0 paper clips | 5.5 |
| 1 paper clip | 6.5 |
| 2 paper clips | 4.5 |

Which one-line map correctly describes Experiment 2?`,
    options: [r`Wingspan varies; no clips on the nose`, r`Distance varies; wingspan fixed at 15 cm`, r`Clips vary; wingspan fixed at 15 cm`, r`Clips vary; wingspan fixed at 20 cm`],
    correctAnswer: 2,
    explanation: r`Experiment 2 changed the number of paper clips and held every wingspan at 15 cm. "Wingspan varies; no clips on the nose" is the map of Experiment 1, the usual trap. The distance is the measured result, not a condition that varies by design, and 20 cm was only one of the wingspans in Experiment 1.`,
  },
  [r`A choice says 'In Experiment 2, the rise of the dough was varied while the temperature was held at 30°C.' The rise is what the students measured. Why is the choice wrong?`]: {
    question: r`Students dropped a cube of raw potato into 20 mL of hydrogen peroxide and measured the height of the foam after 1 minute.

| Experiment 1 (25°C) | Foam height (mm) |
|---|---|
| 1 cm cube | 8 |
| 2 cm cube | 20 |
| 3 cm cube | 34 |

| Experiment 2 (2 cm cube) | Foam height (mm) |
|---|---|
| 10°C | 9 |
| 25°C | 20 |
| 40°C | 26 |

Which statement about Experiment 2 is accurate?`,
    options: [r`The foam height was varied, and the cube size was held at 2 cm.`, r`The temperature was varied, and the cube size was held at 2 cm.`, r`The foam height was held at 20 mm, and the temperature was varied.`, r`The cube size was varied, and the temperature was held at 25°C.`],
    correctAnswer: 1,
    explanation: r`In Experiment 2 the students set three temperatures and used a 2 cm cube every time. The foam height is what they measured, so a statement that it was varied or held at 20 mm describes the result as if it were a condition. Varying the cube size at 25°C is Experiment 1.`,
  },
  [r`A question asks what happened 'as the mass of yeast increased' but names no experiment. How do you find the table to use?`]: {
    question: r`Students timed how long a paper parachute took to fall 3 m.

| Experiment 1 (canopy 30 cm wide, 10 g load) | Fall time (s) |
|---|---|
| Strings 20 cm long | 2.2 |
| Strings 30 cm long | 2.5 |
| Strings 40 cm long | 2.3 |

| Experiment 2 (strings 30 cm long, 10 g load) | Fall time (s) |
|---|---|
| Canopy 20 cm wide | 1.6 |
| Canopy 30 cm wide | 2.5 |
| Canopy 40 cm wide | 3.4 |

| Experiment 3 (canopy 30 cm wide, strings 30 cm long) | Fall time (s) |
|---|---|
| 5 g load | 3.1 |
| 10 g load | 2.5 |
| 20 g load | 1.8 |

According to the results, as the width of the canopy increased, the fall time:`,
    options: [r`increased, then decreased`, r`decreased at every step`, r`stayed nearly the same`, r`increased at every step`],
    correctAnswer: 3,
    explanation: r`Canopy width was varied only in Experiment 2, where the fall time went 1.6 s, 2.5 s, 3.4 s, rising at every step. "Increased, then decreased" is the string-length pattern of Experiment 1, and "decreased at every step" is the load pattern of Experiment 3. In Experiments 1 and 3 the canopy width never changed, so they cannot show its effect.`,
  },
  [r`Experiment 1 kept the yeast at 2 g in every trial while it varied the temperature. Can Experiment 1 show what adding more yeast does to the rise?`]: {
    question: r`Students planted 20 radish seeds in each tray and counted how many sprouted within a week.

| Experiment 1 (soil at 20°C) | Seeds sprouted |
|---|---|
| 5 mL of water per day | 8 |
| 10 mL of water per day | 14 |
| 15 mL of water per day | 17 |

| Experiment 2 (10 mL of water per day) | Seeds sprouted |
|---|---|
| Soil at 10°C | 6 |
| Soil at 20°C | 14 |
| Soil at 30°C | 18 |

Which conclusion can be drawn from Experiment 1 alone?`,
    options: [r`Warmer soil led to more seeds sprouting with 10 mL of water.`, r`Soil temperature had no effect, since it stayed at 20°C.`, r`More water each day led to more seeds sprouting at 20°C.`, r`Cooler soil led to fewer seeds sprouting with 15 mL of water.`],
    correctAnswer: 2,
    explanation: r`Experiment 1 varied only the water, and the count rose from 8 to 17, so it supports the conclusion about water at 20°C. Every Experiment 1 tray was at 20°C, so Experiment 1 alone says nothing about soil temperature: neither that it helps nor that it has no effect. The warmer-soil result is true but comes from Experiment 2, and no trial tested cooler soil with 15 mL.`,
  },
  [r`A student claims dough always rises farther when it is kept warmer. In the temperature experiment the rise was 2.0, 4.5 and 3.0 cm at 20, 30 and 40°C. Is the claim supported?`]: {
    question: r`Students placed brine shrimp eggs in salt water and recorded the percent that hatched within 2 days.

| Experiment 1 (25°C) | Eggs hatched (%) |
|---|---|
| 10 g/L salt | 30 |
| 20 g/L salt | 55 |
| 30 g/L salt | 70 |
| 40 g/L salt | 45 |

| Experiment 2 (30 g/L salt) | Eggs hatched (%) |
|---|---|
| 20°C | 50 |
| 25°C | 70 |
| 30°C | 80 |

A student claims that every increase in salt concentration raised the percent of eggs that hatched. Which response is best supported?`,
    options: [r`No; in Experiment 1 hatching fell from 70% to 45%.`, r`Yes; in Experiment 1 hatching rose from 30% to 70%.`, r`Yes; in Experiment 2 hatching rose from 50% to 80%.`, r`No; in Experiment 2 hatching fell from 80% to 50%.`],
    correctAnswer: 0,
    explanation: r`Salt was varied in Experiment 1, and reading the whole column (30, 55, 70, 45) shows a fall from 30 g/L to 40 g/L, so "every increase" fails. The rise from 30% to 70% is real but stops before the last row. The Experiment 2 numbers come from changing the temperature, and Experiment 2 did not fall from 80% to 50% as the temperature rose.`,
  },
  [r`On a Yes/No claim question, two choices give the right Yes or No and both quote true numbers from the passage. What decides between them?`]: {
    question: r`Students counted the heartbeats per minute of water fleas viewed under a microscope.

| Experiment 1 (no caffeine) | Heartbeats per minute |
|---|---|
| Water at 15°C | 180 |
| Water at 20°C | 240 |
| Water at 25°C | 300 |

| Experiment 2 (water at 20°C) | Heartbeats per minute |
|---|---|
| 0 mg/L caffeine | 240 |
| 1 mg/L caffeine | 270 |
| 2 mg/L caffeine | 300 |

A student claims that caffeine raises a water flea's heart rate. Which choice gives the right answer with a valid reason?`,
    options: [r`Yes; in Experiment 1 the rate rose from 180 to 300.`, r`No; in Experiment 2 the rate fell from 300 to 240.`, r`Yes; at 20°C, both experiments gave a rate of 240.`, r`Yes; in Experiment 2 the rate rose from 240 to 300.`],
    correctAnswer: 3,
    explanation: r`Caffeine was varied only in Experiment 2, where the rate rose from 240 to 300 as the caffeine increased. The rise from 180 to 300 is true, but it comes from warmer water with no caffeine. Both experiments did give 240 at 20°C, but that is the shared trial with no caffeine and says nothing about its effect, and "fell from 300 to 240" reads the caffeine table backward.`,
  },
  [r`Whole tablets (Experiment 1) took 120, 90, 60 and 45 s at 10, 20, 30 and 40°C. A crushed tablet at 10°C (Experiment 2) took 60 s. At what temperature did a whole tablet take the same time?`]: {
    question: r`Students added 5 mL of lemon juice to 100 mL of milk and timed how long the milk took to curdle. Experiment 1 used whole milk. Experiment 2 repeated the procedure, except that skim milk was used.

| Milk temperature (°C) | Experiment 1, whole milk (s) | Experiment 2, skim milk (s) |
|---|---|---|
| 20 | 150 | 100 |
| 30 | 100 | 70 |
| 40 | 70 | 45 |
| 50 | 45 | 30 |

Which whole-milk trial took as long to curdle as the skim milk at 30°C?`,
    options: [r`The trial at 30°C`, r`The trial at 40°C`, r`The trial at 20°C`, r`The trial at 50°C`],
    correctAnswer: 1,
    explanation: r`The skim milk at 30°C took 70 s, and 70 s appears in the whole-milk column in the 40°C row. The whole milk at 30°C took 100 s, so staying in the same row skips the comparison. The 50°C whole-milk trial (45 s) matches the skim milk at 40°C, and the 20°C trial took 150 s.`,
  },
  [r`A question asks which conditions gave the fastest result 'of all the trials' or 'in either experiment'. What must you scan?`]: {
    question: r`Students grew algae in flasks for 1 week and counted the cells, in thousands per mL.

| Experiment 1 (12 h of light per day, 25°C) | Cells (thousands per mL) |
|---|---|
| 0 mg/L nitrate | 20 |
| 5 mg/L nitrate | 60 |
| 10 mg/L nitrate | 85 |

| Experiment 2 (5 mg/L nitrate, 25°C) | Cells (thousands per mL) |
|---|---|
| 6 h of light per day | 30 |
| 12 h of light per day | 60 |
| 18 h of light per day | 95 |

| Experiment 3 (5 mg/L nitrate, 12 h of light per day) | Cells (thousands per mL) |
|---|---|
| 15°C | 40 |
| 25°C | 60 |
| 35°C | 50 |

Of all the flasks in the three experiments, which conditions produced the most algae?`,
    options: [r`10 mg/L nitrate, 12 h of light, 25°C`, r`5 mg/L nitrate, 12 h of light, 35°C`, r`10 mg/L nitrate, 18 h of light, 25°C`, r`5 mg/L nitrate, 18 h of light, 25°C`],
    correctAnswer: 3,
    explanation: r`Scanning all three tables, the largest count is 95 thousand per mL, from 18 h of light with 5 mg/L nitrate at 25°C in Experiment 2. The 10 mg/L flask gave 85, the best in Experiment 1 but not overall, and the 35°C flask gave 50. No flask had 10 mg/L nitrate together with 18 h of light.`,
  },
  [r`Two experiments vary different things, but one set of conditions (2 g of yeast at 30°C) appears in both and gave a 4.5 cm rise each time. What is that trial, and what is it for?`]: {
    question: r`Students placed a small wind turbine in front of a fan and measured the voltage it produced.

| Experiment 1 (3 blades) | Voltage (V) |
|---|---|
| Fan on low | 1.2 |
| Fan on medium | 2.0 |
| Fan on high | 2.6 |

| Experiment 2 (fan on medium) | Voltage (V) |
|---|---|
| 2 blades | 1.6 |
| 3 blades | 2.0 |
| 4 blades | 2.2 |
| 6 blades | 1.9 |

A student notices that each experiment has a trial that produced 2.0 V and calls this a coincidence. Which response is best?`,
    options: [r`It is expected: both trials used 3 blades with the fan on medium.`, r`It is a coincidence: the two experiments varied different things.`, r`It is expected: 2.0 V is the most voltage the turbine can make.`, r`It is a coincidence: the fan speed was different in Experiment 2.`],
    correctAnswer: 0,
    explanation: r`The two 2.0 V trials had the same conditions, 3 blades and the fan on medium, so they are the shared trial run twice and should agree. Varying different things does not stop one trial from appearing in both experiments. The turbine reached 2.6 V on high, so 2.0 V is not its maximum, and Experiment 2 kept the fan on medium, the same setting as that Experiment 1 trial.`,
  },
  [r`Experiment 1 (lamp at 20 cm): 20 cm² gave 60 mA and 40 cm² gave 120 mA. Experiment 2 (20 cm² panel): the lamp at 10 cm gave 240 mA. About what current would a 40 cm² panel give with the lamp at 10 cm?`]: {
    question: r`Students coated metal keys with copper by passing a current through a copper solution, and measured the mass of copper deposited.

| Experiment 1 (current 1 A) | Copper deposited (g) |
|---|---|
| 10 min | 0.2 |
| 20 min | 0.4 |
| 40 min | 0.8 |

| Experiment 2 (20 min) | Copper deposited (g) |
|---|---|
| 1 A | 0.4 |
| 2 A | 0.8 |
| 3 A | 1.2 |

Assume the current changes the mass deposited by the same factor at every time. Based on Experiments 1 and 2, about how much copper would be deposited in 40 min at 3 A?`,
    options: [r`0.8 g`, r`1.2 g`, r`2.4 g`, r`2.0 g`],
    correctAnswer: 2,
    explanation: r`Start from 40 min at 1 A: 0.8 g (Experiment 1). Experiment 2 shows that going from 1 A to 3 A triples the mass (0.4 g to 1.2 g), so 0.8 × 3 = 2.4 g. A value of 0.8 g skips the current link and 1.2 g skips the time link. Adding the two readings, 0.8 + 1.2, gives 2.0 g.`,
  },
  [r`In a two-experiment prediction, the starting trial gave 240 mA and the other experiment's matching reading was 120 mA. A choice says 360 mA. What mistake made it?`]: {
    question: r`Students mixed yeast into sugar water and counted the gas bubbles released per minute.

| Experiment 1 (water at 25°C) | Bubbles per minute |
|---|---|
| 5 g of sugar | 12 |
| 10 g of sugar | 24 |
| 20 g of sugar | 48 |

| Experiment 2 (10 g of sugar) | Bubbles per minute |
|---|---|
| Water at 15°C | 12 |
| Water at 25°C | 24 |
| Water at 35°C | 36 |

Assume that doubling the sugar changes the rate by the same factor at every temperature. Which prediction for 20 g of sugar in water at 35°C uses a correct method?`,
    options: [r`84 bubbles per minute, by adding the readings 36 and 48`, r`72 bubbles per minute, by doubling the 35°C reading of 36`, r`48 bubbles per minute, by taking the 20 g reading at 25°C`, r`18 bubbles per minute, by halving the 35°C reading of 36`],
    correctAnswer: 1,
    explanation: r`Start from 10 g at 35°C: 36 bubbles per minute. Experiment 1 shows that going from 10 g to 20 g doubles the rate (24 to 48), so 36 × 2 = 72. Adding 36 and 48 adds two readings instead of applying an effect, the 25°C reading skips the temperature link, and halving runs the sugar effect backward.`,
  },
  [r`A trial at 5 V is added to the experiment that varied voltage, which tested 4.5 V (30 min) and 6 V (24 min) among others. Where does the new run time fall?`]: {
    question: r`Students put a jar of water in a solar cooker box for 1 hour and recorded the final water temperature.

| Experiment 1 (1 glass lid) | Water temperature (°C) |
|---|---|
| 0 reflector panels | 40 |
| 1 reflector panel | 52 |
| 2 reflector panels | 61 |
| 4 reflector panels | 75 |

| Experiment 2 (2 reflector panels) | Water temperature (°C) |
|---|---|
| No lid | 48 |
| 1 glass lid | 61 |
| 2 glass lids | 66 |

If a trial with 3 reflector panels had been added to Experiment 1, the water temperature would most likely have been:`,
    options: [r`between 61°C and 75°C.`, r`between 52°C and 61°C.`, r`between 48°C and 61°C.`, r`greater than 75°C.`],
    correctAnswer: 0,
    explanation: r`Reflector panels were varied in Experiment 1, and 3 panels lies between 2 panels, which gave 61°C, and 4 panels, which gave 75°C, so the temperature falls between those results. The range from 52°C to 61°C brackets 1 to 2 panels, and the range from 48°C to 61°C comes from the lid trials of Experiment 2. Greater than 75°C would need more than 4 panels.`,
  },
  [r`Loads of 100, 200, 300 and 400 g gave run times of 50, 42, 34 and 26 min. If a 500 g load had been tested, what would the run time most likely be?`]: {
    question: r`Students measured how much water a potted plant lost through its leaves in 1 hour.

| Experiment 1 (fan off) | Water lost (mL) |
|---|---|
| 15°C | 2 |
| 20°C | 4 |
| 25°C | 6 |
| 30°C | 8 |

| Experiment 2 (25°C) | Water lost (mL) |
|---|---|
| Fan off | 6 |
| Fan on low | 9 |
| Fan on high | 12 |

If a trial at 35°C had been added to Experiment 1, the water lost would most likely have been:`,
    options: [r`between 6 mL and 8 mL.`, r`between 2 mL and 4 mL.`, r`more than 8 mL, near 10 mL.`, r`less than 2 mL, near 0 mL.`],
    correctAnswer: 2,
    explanation: r`In Experiment 1 the water lost rose 2 mL for each 5°C, reaching 8 mL at 30°C, so 35°C lies beyond the table and should give more than 8 mL, about 10 mL. The range from 6 mL to 8 mL fits 25°C to 30°C, inside the table. The two lowest ranges run the trend in the wrong direction.`,
  },
  [r`Suppose Experiment 1 (load varied, battery fixed at 3 V) had been repeated with a 6 V battery. Experiment 1 never changed the voltage. How do you predict the new run times?`]: {
    question: r`Students left steel nails in jars of water for 1 week and measured the mass of rust that formed.

| Experiment 1 (water at 20°C) | Rust (g) |
|---|---|
| No salt | 0.10 |
| 2 g of salt per 100 mL | 0.25 |
| 4 g of salt per 100 mL | 0.40 |

| Experiment 2 (no salt) | Rust (g) |
|---|---|
| Water at 10°C | 0.06 |
| Water at 20°C | 0.10 |
| Water at 30°C | 0.16 |

The students reran Experiment 1 with every jar at 30°C instead of 20°C. Compared with the original results, the mass of rust at each salt level would most likely have been:`,
    options: [r`smaller, because Experiment 2 shows warmer water forms less rust.`, r`greater, because Experiment 2 shows warmer water forms more rust.`, r`greater, because Experiment 1 shows added salt forms more rust.`, r`the same, because Experiment 1 kept the water at 20°C.`],
    correctAnswer: 1,
    explanation: r`Temperature was varied in Experiment 2, where the rust rose from 0.06 g to 0.16 g as the water warmed, so every Experiment 1 result should go up at 30°C. "Smaller" reads that trend backward. Salt does increase rust, but that is not the change being made, and Experiment 1 keeping the water at 20°C is exactly why it cannot show what warmer water does.`,
  },
  [r`The students now want to test a new factor, tire type, and compare the results with their earlier ones (the shared trial was 3 V with a 200 g load). What should the new experiment do?`]: {
    question: r`Students launched plastic-bottle rockets powered by vinegar and baking soda and measured how high each one flew. Every rocket had 3 fins.

| Experiment 1 (50 mL of vinegar) | Height (m) |
|---|---|
| 5 g of baking soda | 4 |
| 10 g of baking soda | 7 |
| 15 g of baking soda | 8 |

| Experiment 2 (10 g of baking soda) | Height (m) |
|---|---|
| 25 mL of vinegar | 5 |
| 50 mL of vinegar | 7 |
| 75 mL of vinegar | 8 |

The students now want to find out whether the number of fins affects the height, in a way that can be compared with the earlier results. Which plan is best?`,
    options: [r`Rockets with 2, 3 or 4 fins, 10 g of soda and 50 mL of vinegar, timing each flight`, r`A 2-fin rocket with 5 g of soda and a 4-fin rocket with 15 g, measuring the height`, r`Rockets with 3 fins and 5 g, 10 g or 15 g of soda in 50 mL of vinegar, measuring the height`, r`Rockets with 2, 3 or 4 fins, 10 g of soda and 50 mL of vinegar, measuring the height`],
    correctAnswer: 3,
    explanation: r`The best plan changes only the number of fins, keeps 10 g of soda and 50 mL of vinegar (the trial shared by both experiments), and measures the same result, height. Timing each flight measures something the earlier trials did not record. Changing the fins and the soda together varies two things at once, and keeping 3 fins while changing the soda simply repeats Experiment 1.`,
  },
}
