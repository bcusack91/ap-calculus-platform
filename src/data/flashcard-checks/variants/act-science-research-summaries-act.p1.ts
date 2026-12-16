import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-science-research-summaries-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Experiment 2 is described as 'The procedure of Experiment 1 was repeated, except that every ball was kept at 30°C and the yeast was 1 g, 2 g or 4 g.' What three things does that sentence tell you?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Students blew soap bubbles with a wand and timed how long each bubble lasted before it popped.

Experiment 1: Solutions with 0 mL, 5 mL or 10 mL of glycerin in 100 mL of soapy water were tested in a room at 40% humidity.

| Experiment 1 (40% humidity) | Bubble lifetime (s) |
|---|---|
| 0 mL glycerin | 8 |
| 5 mL glycerin | 20 |
| 10 mL glycerin | 31 |

Experiment 2: The procedure of Experiment 1 was repeated, except that every solution had 5 mL of glycerin and the room's humidity was set at 20%, 40% or 60%.

| Experiment 2 (5 mL glycerin) | Bubble lifetime (s) |
|---|---|
| 20% humidity | 12 |
| 40% humidity | 20 |
| 60% humidity | 29 |

Which statement about Experiment 2 is NOT supported by the description?`,
        options: [r`The same kind of wand was used as in Experiment 1.`, r`Every solution held 5 mL of glycerin in it.`, r`The humidity of the room was 40% in every trial.`, r`The humidity was set to more than one value.`],
        correctAnswer: 2,
        explanation: r`The "except" sentence makes humidity the newly varied condition (20%, 40% and 60%), so it was not 40% in every trial; 40% was its fixed value only in Experiment 1. The glycerin was fixed at 5 mL, and the wand, which the sentence does not mention, stayed as in Experiment 1. Those three statements are all supported.`,
      },
      {
        question: r`Students set plates of sugar at different distances from an ant nest and counted the ants that arrived within 10 minutes.

| Experiment 1 (10 g of sugar) | Ants arriving |
|---|---|
| Plate 1 m away | 42 |
| Plate 2 m away | 25 |
| Plate 4 m away | 9 |

| Experiment 2 (plate 2 m away) | Ants arriving |
|---|---|
| 5 g of sugar | 18 |
| 10 g of sugar | 25 |
| 20 g of sugar | 30 |

Which sentence correctly introduces Experiment 2?`,
        options: [r`Experiment 1 was repeated, except that each plate was 2 m away and held 5 g, 10 g or 20 g of sugar.`, r`Experiment 1 was repeated, except that each plate held 10 g of sugar and was 1 m, 2 m or 4 m away.`, r`Experiment 1 was repeated, except that each plate was 2 m away and drew 18, 25 or 30 ants.`, r`Experiment 1 was repeated, except that each plate was 4 m away and held 5 g, 10 g or 20 g of sugar.`],
        correctAnswer: 0,
        explanation: r`An "except" sentence names the newly varied condition (the sugar, 5 g to 20 g) and the newly fixed one with its value (the distance, 2 m). The sentence with 10 g at 1 m, 2 m or 4 m describes Experiment 1 itself. The ant counts are results, not conditions the students set, and the plates in Experiment 2 were 2 m away, not 4 m.`,
      },
    ],
  },
  [r`What one-line map do you write next to each experiment in a Research Summaries passage, and how does it help on 'How did Experiment 2 differ from Experiment 1?'`]: {
    kind: 'concept',
    more: [
      {
        question: r`Students cut apple slices and timed how long each slice took to turn brown.

| Experiment 1 (20°C, no lemon juice) | Time to brown (min) |
|---|---|
| Variety A | 12 |
| Variety B | 20 |
| Variety C | 35 |

| Experiment 2 (variety A, 20°C) | Time to brown (min) |
|---|---|
| 0 drops of lemon juice | 12 |
| 1 drop of lemon juice | 30 |
| 2 drops of lemon juice | 55 |

| Experiment 3 (variety A, no lemon juice) | Time to brown (min) |
|---|---|
| 5°C | 40 |
| 20°C | 12 |
| 35°C | 6 |

Which one-line map describes Experiment 3?`,
        options: [r`Lemon juice varies; variety A at 20°C`, r`Variety varies; 20°C with no lemon juice`, r`Browning time varies; variety A at 20°C`, r`Temperature varies; variety A, no lemon juice`],
        correctAnswer: 3,
        explanation: r`Experiment 3 changed the temperature and kept variety A with no lemon juice. The lemon juice map belongs to Experiment 2 and the variety map to Experiment 1, so they describe the wrong experiment. The browning time is the measured result, which never goes in a map as the thing that varies.`,
      },
      {
        question: r`Students blew across the top of a glass bottle partly filled with water and measured the pitch of the sound.

| Experiment 1 (500 mL bottle) | Pitch (Hz) |
|---|---|
| 100 mL of water | 180 |
| 200 mL of water | 220 |
| 300 mL of water | 290 |

| Experiment 2 (200 mL of water) | Pitch (Hz) |
|---|---|
| 330 mL bottle | 410 |
| 500 mL bottle | 220 |
| 750 mL bottle | 150 |

How did Experiment 1 differ from Experiment 2?`,
        options: [r`Bottle size was varied, and the water was held at 200 mL.`, r`Water amount was varied, and the bottle was held at 500 mL.`, r`Pitch was varied, and the bottle size was held at 500 mL.`, r`Water amount was varied, and the bottle was held at 750 mL.`],
        correctAnswer: 1,
        explanation: r`This stem names Experiment 1 first, so its map is the answer: water varies, bottle 500 mL. Varying the bottle size with 200 mL of water is the map of Experiment 2, the trap when the order is reversed. Pitch is the measured result, and 750 mL was one of the Experiment 2 bottles, not the fixed bottle of Experiment 1.`,
      },
    ],
  },
  [r`A choice says 'In Experiment 2, the rise of the dough was varied while the temperature was held at 30°C.' The rise is what the students measured. Why is the choice wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Students wound a string around a toy top, pulled it, and timed how long the top spun.

| Experiment 1 (on a wood floor) | Spin time (s) |
|---|---|
| 2 wraps of string | 14 |
| 4 wraps of string | 25 |
| 6 wraps of string | 33 |

| Experiment 2 (4 wraps of string) | Spin time (s) |
|---|---|
| Glass surface | 31 |
| Wood floor | 25 |
| Carpet | 9 |

Which of these was recorded in Experiment 2 rather than chosen by the students?`,
        options: [r`The spin time of the top`, r`The surface under the top`, r`The number of string wraps`, r`The mass of the top used`],
        correctAnswer: 0,
        explanation: r`The spin time is the result: the students recorded it after each pull. They chose the surface (the condition Experiment 2 varied) and fixed the string at 4 wraps. The mass of the top was also set by the students, since they picked which top to use.`,
      },
      {
        question: r`A biologist counted the seeds that birds took from a feeder in 1 hour.

| Study 1 (feeders 1 m high) | Seeds taken |
|---|---|
| Sunflower seeds | 85 |
| Millet seeds | 40 |
| Corn kernels | 20 |

| Study 2 (sunflower seeds) | Seeds taken |
|---|---|
| Feeder 0.5 m high | 50 |
| Feeder 1 m high | 85 |
| Feeder 2 m high | 110 |

In Study 2, the number of seeds taken was:`,
        options: [r`a condition the biologist varied along with the height.`, r`a condition held constant so the heights could be compared.`, r`the result the biologist recorded at each feeder height.`, r`the condition Study 2 varied in place of the seed type.`],
        correctAnswer: 2,
        explanation: r`The biologist set the feeder height and the seed type, then counted the seeds taken, so the count is the recorded result. It was not held constant: it went from 50 to 110. Study 2 varied the feeder height in place of the seed type, and a result is never a condition that is varied or fixed.`,
      },
    ],
  },
  [r`A question asks what happened 'as the mass of yeast increased' but names no experiment. How do you find the table to use?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Students spread a layer of glue on wood and timed how long it took to set.

| Experiment 1 (20°C, layer 1 mm thick) | Setting time (min) |
|---|---|
| No water mixed in | 10 |
| 5 mL of water mixed in | 15 |
| 10 mL of water mixed in | 22 |

| Experiment 2 (no water, layer 1 mm thick) | Setting time (min) |
|---|---|
| 10°C | 18 |
| 20°C | 10 |
| 30°C | 6 |

| Experiment 3 (20°C, no water) | Setting time (min) |
|---|---|
| Layer 1 mm thick | 10 |
| Layer 2 mm thick | 14 |
| Layer 3 mm thick | 20 |

Which experiment shows the effect of mixing water into the glue, and what was that effect?`,
        options: [r`Experiment 2; the time decreased from 18 min to 6 min.`, r`Experiment 1; the time increased from 10 min to 22 min.`, r`Experiment 3; the time increased from 10 min to 20 min.`, r`Experiment 1; the time decreased from 22 min to 10 min.`],
        correctAnswer: 1,
        explanation: r`Water was varied only in Experiment 1, and reading that table from top to bottom (more water going down) the time rose from 10 min to 22 min. The Experiment 2 and Experiment 3 results are real, but they show the effects of temperature and layer thickness with no water added. "Decreased from 22 min to 10 min" reads the Experiment 1 table from the bottom up.`,
      },
      {
        question: r`Students pushed copper and zinc strips into lemons to make a battery and measured the brightness of an LED connected to it.

| Experiment 1 (strips 2 cm apart) | Brightness (lux) |
|---|---|
| 1 lemon | 10 |
| 2 lemons | 24 |
| 3 lemons | 35 |

| Experiment 2 (2 lemons) | Brightness (lux) |
|---|---|
| Strips 1 cm apart | 30 |
| Strips 2 cm apart | 24 |
| Strips 4 cm apart | 15 |

Based on the results of Experiment 2 only, which conclusion is supported?`,
        options: [r`Adding more lemons made the LED brighter.`, r`Moving the strips apart made the LED brighter.`, r`Adding more lemons had no effect on the LED.`, r`Moving the strips apart made the LED dimmer.`],
        correctAnswer: 3,
        explanation: r`The stem names Experiment 2, which varied the strip spacing: the brightness fell from 30 lux to 15 lux as the strips moved apart. Adding lemons did make the LED brighter, but that comes from Experiment 1, which the stem excludes, and Experiment 2 used 2 lemons every time. "Brighter" reads the spacing table backward.`,
      },
    ],
  },
  [r`Experiment 1 kept the yeast at 2 g in every trial while it varied the temperature. Can Experiment 1 show what adding more yeast does to the rise?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Students put a small foam boat in a tray of water at 20°C, touched a drop of dish soap to a notch in its back, and measured how far the boat moved.

| Experiment 1 (boat 10 cm long, water at 20°C) | Distance (cm) |
|---|---|
| 1 drop of soap | 40 |
| 2 drops of soap | 65 |
| 3 drops of soap | 80 |

| Experiment 2 (2 drops of soap, water at 20°C) | Distance (cm) |
|---|---|
| Boat 5 cm long | 90 |
| Boat 10 cm long | 65 |
| Boat 20 cm long | 35 |

Which question can NOT be answered from either experiment?`,
        options: [r`Does adding soap drops change the distance?`, r`Which tested boat length went the farthest?`, r`Does warmer water change the distance?`, r`Does boat length change the distance?`],
        correctAnswer: 2,
        explanation: r`The water was at 20°C in every trial of both experiments, so neither can show what warmer water does. Experiment 1 varied the soap drops and Experiment 2 varied the boat length, so both of those questions can be answered. Experiment 2 also shows that the 5 cm boat went the farthest of the lengths tested.`,
      },
      {
        question: r`Students dropped paper helicopters from a height of 2 m and timed the fall.

| Experiment 1 (1 paper clip on the base) | Fall time (s) |
|---|---|
| Blades 4 cm long | 1.2 |
| Blades 6 cm long | 1.6 |
| Blades 8 cm long | 2.0 |

| Experiment 2 (blades 6 cm long) | Fall time (s) |
|---|---|
| 0 paper clips | 2.1 |
| 1 paper clip | 1.6 |
| 2 paper clips | 1.3 |

A student says Experiment 1 shows that the number of paper clips does not matter, because every helicopter carried one clip and the fall times still changed. What is wrong with this reasoning?`,
        options: [r`Experiment 1 held the clips at one, so it cannot show their effect.`, r`Experiment 1 varied the clips, so it shows they have a large effect.`, r`Nothing; Experiment 1 shows the clips matter less than the blades do.`, r`Experiment 2 also held the clips at one, so neither shows their effect.`],
        correctAnswer: 0,
        explanation: r`A condition held fixed throughout an experiment has no effect you can see in that experiment, so Experiment 1 says nothing about clips; its times changed because the blades changed. Experiment 1 did not vary the clips. Experiment 2 did vary them (0, 1 and 2 clips), and the time fell from 2.1 s to 1.3 s, so the clips do matter.`,
      },
    ],
  },
  [r`A student claims dough always rises farther when it is kept warmer. In the temperature experiment the rise was 2.0, 4.5 and 3.0 cm at 20, 30 and 40°C. Is the claim supported?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Students shone a light through water mixed with clay and measured the percent of the light that passed through.

| Experiment 1 (water 5 cm deep) | Light passing through (%) |
|---|---|
| 0 g/L clay | 95 |
| 1 g/L clay | 70 |
| 2 g/L clay | 50 |
| 3 g/L clay | 35 |

| Experiment 2 (1 g/L clay) | Light passing through (%) |
|---|---|
| Water 2 cm deep | 85 |
| Water 5 cm deep | 70 |
| Water 10 cm deep | 45 |

A student claims that each added gram of clay per liter lowered the light passing through. Which response is best supported?`,
        options: [r`No; in Experiment 1 the light rose from 35% to 95%.`, r`No; each added gram lowered the light by less.`, r`Yes; in Experiment 2 the light fell from 85% to 45%.`, r`Yes; in Experiment 1 the light fell at every step.`],
        correctAnswer: 3,
        explanation: r`Reading the whole clay column (95, 70, 50, 35), every step goes down, so the claim holds for each added gram. The drops do shrink (25, 20, 15), but each one is still a drop. "Rose from 35% to 95%" reads the table backward, and the Experiment 2 fall comes from deeper water, not more clay.`,
      },
      {
        question: r`Students placed a model sailboat in front of a fan and measured its speed.

| Experiment 1 (fan on medium) | Speed (m/s) |
|---|---|
| Sail area 100 cm² | 0.4 |
| Sail area 200 cm² | 0.7 |
| Sail area 300 cm² | 0.9 |
| Sail area 400 cm² | 0.9 |

| Experiment 2 (sail area 200 cm²) | Speed (m/s) |
|---|---|
| Fan on low | 0.4 |
| Fan on medium | 0.7 |
| Fan on high | 1.1 |

A student claims that a larger sail always made the boat faster. Is the claim supported?`,
        options: [r`Yes; the speed rose from 0.4 m/s to 0.9 m/s overall.`, r`No; the speed did not change from 300 cm² to 400 cm².`, r`Yes; the speed rose from 0.4 m/s to 1.1 m/s in Experiment 2.`, r`No; the speed fell from 0.9 m/s to 0.4 m/s as the sail grew.`],
        correctAnswer: 1,
        explanation: r`The last row matters: going from 300 cm² to 400 cm², the speed stayed at 0.9 m/s, so a larger sail did not always help. The overall rise from 0.4 to 0.9 m/s ignores that last step. The Experiment 2 rise comes from the fan, not the sail, and the speed never fell as the sail grew.`,
      },
    ],
  },
  [r`On a Yes/No claim question, two choices give the right Yes or No and both quote true numbers from the passage. What decides between them?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Students put pieces of banana in jars with fruit flies and counted the new flies that hatched within 2 weeks.

| Experiment 1 (25°C) | New flies |
|---|---|
| 10 g of banana | 30 |
| 20 g of banana | 55 |
| 40 g of banana | 90 |

| Experiment 2 (20 g of banana) | New flies |
|---|---|
| 15°C | 20 |
| 20°C | 40 |
| 25°C | 55 |
| 30°C | 55 |

A student claims that the amount of banana has no effect on how many flies hatch. Which choice gives the right answer with a valid reason?`,
        options: [r`No; in Experiment 1 the count rose from 30 to 90 with more banana.`, r`No; in Experiment 2 the count rose from 20 to 55 as it got warmer.`, r`Yes; in Experiment 2 the count stayed at 55 from 25°C to 30°C.`, r`Yes; in Experiment 1 the count fell from 90 to 30 with more banana.`],
        correctAnswer: 0,
        explanation: r`Banana mass was varied in Experiment 1, where the count rose from 30 to 90, so the claim is wrong. The Experiment 2 numbers are true, but that experiment held the banana at 20 g and changed the temperature, so they cannot answer a question about banana. "Fell from 90 to 30" reads the Experiment 1 table backward.`,
      },
      {
        question: r`Students soaked cubes of gelatin in water for 1 hour and measured how much each cube swelled.

| Experiment 1 (water at 20°C) | Swelling (mm) |
|---|---|
| No salt | 6 |
| 1 g of salt per 100 mL | 4 |
| 2 g of salt per 100 mL | 2 |

| Experiment 2 (no salt) | Swelling (mm) |
|---|---|
| Water at 10°C | 3 |
| Water at 20°C | 6 |
| Water at 30°C | 9 |

A student claims that gelatin swells more in warmer water. Which result is the best evidence for this claim?`,
        options: [r`In Experiment 1, swelling fell from 6 mm to 2 mm.`, r`In Experiment 1, swelling rose from 2 mm to 6 mm.`, r`In Experiment 2, swelling rose from 3 mm to 9 mm.`, r`In Experiment 2, swelling fell from 9 mm to 3 mm.`],
        correctAnswer: 2,
        explanation: r`Temperature was varied in Experiment 2, and as the water warmed from 10°C to 30°C the swelling rose from 3 mm to 9 mm. "Fell from 9 mm to 3 mm" reads that table backward. Both Experiment 1 choices come from changing the salt at a fixed 20°C, so they cannot show what warmer water does.`,
      },
    ],
  },
  [r`Whole tablets (Experiment 1) took 120, 90, 60 and 45 s at 10, 20, 30 and 40°C. A crushed tablet at 10°C (Experiment 2) took 60 s. At what temperature did a whole tablet take the same time?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Students placed a drop of dye in a dish of water and timed how long the color took to spread to the edge. Experiment 1 used still water, with times recorded in minutes. Experiment 2 used gently stirred water, with times recorded in seconds.

| Experiment 1 (still water) | Time (min) |
|---|---|
| 20°C | 6 |
| 30°C | 4 |
| 40°C | 3 |
| 50°C | 2 |

| Experiment 2 (stirred water) | Time (s) |
|---|---|
| 20°C | 180 |
| 30°C | 120 |
| 40°C | 90 |
| 50°C | 60 |

The stirred water at 20°C took the same time as the still water at which temperature?`,
        options: [r`20°C`, r`50°C`, r`30°C`, r`40°C`],
        correctAnswer: 3,
        explanation: r`The stirred water at 20°C took 180 s, which is 3 min, and 3 min is the still-water time at 40°C. Staying at 20°C ignores the comparison (the still water there took 6 min). The 50°C still-water trial took 2 min, or 120 s, which matches the stirred water at 30°C, and the 30°C trial took 4 min.`,
      },
      {
        question: r`Students timed how long ice pops took to freeze at different freezer settings.

| Experiment 1 (plain water) | Freezing time (min) |
|---|---|
| −5°C | 120 |
| −10°C | 80 |
| −15°C | 60 |
| −20°C | 45 |

| Experiment 2 (sugar water) | Freezing time (min) |
|---|---|
| −20°C | 55 |
| −15°C | 75 |
| −10°C | 100 |
| −5°C | 150 |

At a setting of −10°C, how much longer did the sugar water take to freeze than the plain water?`,
        options: [r`5 min`, r`20 min`, r`40 min`, r`25 min`],
        correctAnswer: 1,
        explanation: r`Find −10°C in each table on its own: the sugar water took 100 min and the plain water 80 min, so 100 − 80 = 20 min. The tables list the settings in opposite orders, so matching the second rows (75 and 80) gives 5 min. Using the −15°C plain-water time gives 40 min, and taking both numbers from the sugar table (100 − 75) gives 25 min.`,
      },
    ],
  },
  [r`A question asks which conditions gave the fastest result 'of all the trials' or 'in either experiment'. What must you scan?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Students played a tone behind a wall panel and measured the sound level on the other side, in decibels (dB).

| Experiment 1 (panels 2 cm thick, no air gap) | Sound level (dB) |
|---|---|
| Foam | 50 |
| Cork | 55 |
| Wood | 62 |

| Experiment 2 (foam, no air gap) | Sound level (dB) |
|---|---|
| 1 cm thick | 58 |
| 2 cm thick | 50 |
| 4 cm thick | 41 |

| Experiment 3 (foam 2 cm thick) | Sound level (dB) |
|---|---|
| No air gap | 50 |
| 1 cm air gap | 46 |
| 2 cm air gap | 44 |

Of all the panels tested, which let the least sound through?`,
        options: [r`Foam 2 cm thick with no air gap`, r`Foam 2 cm thick with a 2 cm air gap`, r`Foam 4 cm thick with no air gap`, r`Cork 2 cm thick with no air gap`],
        correctAnswer: 2,
        explanation: r`The lowest sound level in any table is 41 dB, from the 4 cm foam panel in Experiment 2. The panel with a 2 cm air gap gave 44 dB, the best in Experiment 3 but not overall, and the 2 cm foam panel with no gap gave 50 dB, the best in Experiment 1. Cork let through 55 dB.`,
      },
      {
        question: r`Students kept cut flowers in vases and recorded how many hours each flower stayed fresh.

| Experiment 1 (water at 20°C) | Hours fresh |
|---|---|
| 0 g/L sugar | 72 |
| 5 g/L sugar | 84 |
| 10 g/L sugar | 96 |

| Experiment 2 (5 g/L sugar) | Hours fresh |
|---|---|
| Water at 10°C | 120 |
| Water at 20°C | 84 |
| Water at 30°C | 60 |

A student says that the vase with 10 g/L of sugar kept its flower fresh the longest of the whole study. Is the student correct?`,
        options: [r`No; the flower at 10°C with 5 g/L sugar lasted 120 h.`, r`Yes; at 10 g/L the flower lasted 96 h, the most in Experiment 1.`, r`Yes; the flower at 10 g/L lasted longer than the one at 0 g/L.`, r`No; the flower at 30°C with 5 g/L sugar lasted only 60 h.`],
        correctAnswer: 0,
        explanation: r`Scanning both tables, the longest time is 120 h, at 10°C with 5 g/L sugar in Experiment 2, which beats the 96 h at 10 g/L. The 96 h is the best only within Experiment 1, and beating the 0 g/L vase does not make it the longest overall. The 60 h flower is the shortest, so it cannot disprove a claim about the longest.`,
      },
    ],
  },
  [r`Two experiments vary different things, but one set of conditions (2 g of yeast at 30°C) appears in both and gave a 4.5 cm rise each time. What is that trial, and what is it for?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Students snapped glow sticks, placed them in water baths, and measured their brightness after 10 minutes.

| Experiment 1 (sticks 15 cm long) | Brightness (lux) |
|---|---|
| Water at 10°C | 20 |
| Water at 20°C | 35 |
| Water at 30°C | 50 |
| Water at 40°C | 60 |

| Experiment 2 (water at 20°C) | Brightness (lux) |
|---|---|
| Sticks 10 cm long | 25 |
| Sticks 15 cm long | 35 |
| Sticks 20 cm long | 50 |

Each experiment has a trial that gave 50 lux. Were those two trials run under the same conditions?`,
        options: [r`Yes; both were 15 cm sticks in water at 20°C.`, r`No; one was a 15 cm stick at 30°C, one a 20 cm stick at 20°C.`, r`Yes; equal brightness means the conditions were equal.`, r`No; one was a 15 cm stick at 20°C, one a 20 cm stick at 30°C.`],
        correctAnswer: 1,
        explanation: r`Check the conditions: the 50 lux trial of Experiment 1 was a 15 cm stick at 30°C, and the one in Experiment 2 was a 20 cm stick at 20°C, so the match is a coincidence. The shared trial is a 15 cm stick at 20°C, which gave 35 lux in both. Equal results alone do not prove equal conditions, and the other "No" choice swaps the temperatures.`,
      },
      {
        question: r`Students watered boxes of soil and counted the earthworms that came to the surface within 10 minutes.

| Experiment 1 (soil at 15°C) | Earthworms |
|---|---|
| 100 mL of water | 2 |
| 200 mL of water | 6 |
| 400 mL of water | 11 |

| Experiment 2 (200 mL of water) | Earthworms |
|---|---|
| Soil at 5°C | 1 |
| Soil at 15°C | not recorded |
| Soil at 25°C | 9 |

The count for the 15°C trial of Experiment 2 was lost. Based on the results, the most likely count is:`,
        options: [r`5 earthworms`, r`11 earthworms`, r`2 earthworms`, r`6 earthworms`],
        correctAnswer: 3,
        explanation: r`Soil at 15°C with 200 mL of water is the shared trial: Experiment 1 ran exactly those conditions and counted 6 earthworms. Averaging the neighbors 1 and 9 gives 5, which ignores the trial already run. The counts 11 and 2 belong to 400 mL and 100 mL of water.`,
      },
    ],
  },
  [r`Experiment 1 (lamp at 20 cm): 20 cm² gave 60 mA and 40 cm² gave 120 mA. Experiment 2 (20 cm² panel): the lamp at 10 cm gave 240 mA. About what current would a 40 cm² panel give with the lamp at 10 cm?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Students built model greenhouses, placed them under a lamp for 1 hour, and recorded the air temperature inside.

| Experiment 1 (glass roof) | Temperature (°C) |
|---|---|
| White soil | 28 |
| Tan soil | 31 |
| Black soil | 35 |

| Experiment 2 (black soil) | Temperature (°C) |
|---|---|
| No roof | 27 |
| Plastic roof | 32 |
| Glass roof | 35 |

Assume that changing the roof changes the temperature by the same number of degrees for every soil color. Based on Experiments 1 and 2, a greenhouse with white soil and a plastic roof would most likely reach about:`,
        options: [r`28°C`, r`25°C`, r`31°C`, r`32°C`],
        correctAnswer: 1,
        explanation: r`Start from white soil under glass: 28°C. Experiment 2 shows that swapping glass for plastic lowers the temperature by 3 degrees (35 to 32), so 28 − 3 = 25°C. Staying at 28°C skips the roof link, and 32°C is the plastic roof over black soil, which skips the soil link. Adding the 3 degrees instead of subtracting gives 31°C.`,
      },
      {
        question: r`Students timed how long a garden hose took to fill a 10 L bucket.

| Experiment 1 (hose 1 cm wide) | Fill time (s) |
|---|---|
| Low water pressure | 240 |
| Medium water pressure | 160 |
| High water pressure | 120 |

| Experiment 2 (medium water pressure) | Fill time (s) |
|---|---|
| Hose 1 cm wide | 160 |
| Hose 2 cm wide | 40 |

Assume the wider hose shortens the fill time by the same factor at every pressure. Based on both experiments, a 2 cm hose at high pressure would most likely fill the bucket in about:`,
        options: [r`40 s`, r`120 s`, r`60 s`, r`30 s`],
        correctAnswer: 3,
        explanation: r`Start from the 1 cm hose at high pressure: 120 s. Experiment 2 shows the 2 cm hose cuts the time to a quarter (160 s to 40 s), so 120 ÷ 4 = 30 s. A time of 40 s skips the pressure link and 120 s skips the hose link. Halving to 60 s assumes twice the width means half the time, but the table shows a factor of 4.`,
      },
      {
        question: r`Students added yeast to apple juice and measured the volume of gas produced in 1 day.

| Experiment 1 (25°C) | Gas produced (mL) |
|---|---|
| 100 mL of juice | 20 |
| 200 mL of juice | 40 |
| 400 mL of juice | 80 |

| Experiment 2 (200 mL of juice) | Gas produced (mL) |
|---|---|
| 15°C | 10 |
| 25°C | 40 |
| 35°C | 70 |

Assume the gas produced is proportional to the volume of juice at every temperature. Based on both experiments, about how much juice at 15°C would be needed to produce 40 mL of gas?`,
        options: [r`400 mL`, r`800 mL`, r`200 mL`, r`100 mL`],
        correctAnswer: 1,
        explanation: r`At 15°C, 200 mL of juice gave 10 mL of gas (Experiment 2). Getting 40 mL, four times as much, needs four times the juice: 200 × 4 = 800 mL. A volume of 200 mL is the answer at 25°C, so it skips the temperature link, and 400 mL would give only 20 mL at 15°C. A volume of 100 mL runs the proportion backward.`,
      },
      {
        question: r`Students ran water down a stream table filled with sand and measured the mass of sand carried off in 1 minute.

| Experiment 1 (slope 5°) | Sand carried (g) |
|---|---|
| Flow 1 L/min | 5 |
| Flow 2 L/min | 20 |
| Flow 3 L/min | 45 |

| Experiment 2 (flow 1 L/min) | Sand carried (g) |
|---|---|
| Slope 5° | 5 |
| Slope 10° | 10 |
| Slope 20° | 20 |

Assume a change in slope changes the sand carried by the same factor at every flow. Based on Experiments 1 and 2, a flow of 2 L/min on a 20° slope would most likely carry about:`,
        options: [r`20 g`, r`40 g`, r`5 g`, r`80 g`],
        correctAnswer: 3,
        explanation: r`Start from 2 L/min on a 5° slope: 20 g (Experiment 1). Experiment 2 shows that going from 5° to 20° multiplies the sand by 4 (5 g to 20 g), so 20 × 4 = 80 g. Answering 20 g skips the slope link, and 40 g adds the two 20 g readings. Dividing by 4 instead gives 5 g.`,
      },
      {
        question: r`Students timed how long a phone battery took to charge fully.

| Experiment 1 (10 W charger) | Charging time (h) |
|---|---|
| 2,000 mAh battery | 1 |
| 3,000 mAh battery | 1.5 |
| 4,000 mAh battery | 2 |

| Experiment 2 (2,000 mAh battery) | Charging time (min) |
|---|---|
| 5 W charger | 120 |
| 10 W charger | 60 |
| 20 W charger | 30 |

Assume the charger changes the time by the same factor for every battery. Based on both experiments, about how long would a 4,000 mAh battery take on a 20 W charger?`,
        options: [r`60 min`, r`120 min`, r`30 min`, r`240 min`],
        correctAnswer: 0,
        explanation: r`Start from the 4,000 mAh battery on the 10 W charger: 2 h, which is 120 min. Experiment 2 shows that going from 10 W to 20 W halves the time (60 min to 30 min), so 120 ÷ 2 = 60 min. A time of 120 min skips the charger link, 30 min is the 2,000 mAh result, and 240 min doubles the time instead of halving it.`,
      },
      {
        question: r`Students grew duckweed in tanks and counted the plants after 2 weeks.

| Experiment 1 (12 h of light per day) | Plants |
|---|---|
| 1 drop of fertilizer | 40 |
| 2 drops of fertilizer | 80 |
| 4 drops of fertilizer | 160 |

| Experiment 2 (1 drop of fertilizer) | Plants |
|---|---|
| 6 h of light per day | 20 |
| 12 h of light per day | 40 |
| 18 h of light per day | 60 |

Assume each condition changes the count by the same factor at every value of the other. Compared with a tank given 1 drop and 12 h of light, a tank given 2 drops and 6 h of light would most likely have:`,
        options: [r`about four times as many plants`, r`about twice as many plants`, r`about the same number of plants`, r`about half as many plants`],
        correctAnswer: 2,
        explanation: r`Start from 1 drop with 6 h of light: 20 plants. Experiment 1 shows that 2 drops doubles the count, so 20 × 2 = 40, the same as the 40 plants with 1 drop and 12 h. "Twice as many" uses only the fertilizer link, and "half as many" uses only the light link. "Four times as many" runs the light effect the wrong way, as if less light doubled the count.`,
      },
    ],
  },
  [r`In a two-experiment prediction, the starting trial gave 240 mA and the other experiment's matching reading was 120 mA. A choice says 360 mA. What mistake made it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Students measured how far a battery-powered toy boat traveled in 10 seconds.

| Experiment 1 (1 battery) | Distance (m) |
|---|---|
| Small propeller | 2 |
| Medium propeller | 3 |
| Large propeller | 4 |

| Experiment 2 (medium propeller) | Distance (m) |
|---|---|
| 1 battery | 3 |
| 2 batteries | 6 |
| 3 batteries | 9 |

Assume a second battery changes the distance by the same factor for every propeller. A student predicts 6 m for a boat with a large propeller and 2 batteries. What did the student do wrong?`,
        options: [r`Added the large-propeller reading to the 2-battery reading`, r`Applied the battery effect backward to the large propeller`, r`Used the medium, 2-battery reading and skipped the propeller`, r`Tripled the large-propeller reading instead of doubling it`],
        correctAnswer: 2,
        explanation: r`The correct chain starts from the large propeller with 1 battery (4 m) and doubles it for 2 batteries: 8 m. The student's 6 m is the medium-propeller, 2-battery reading, so the propeller link was skipped. Adding the readings would give 10 m, applying the effect backward 2 m, and tripling 12 m.`,
      },
      {
        question: r`Students hung mesh nets in a fog chamber and collected the water that dripped off in 1 hour.

| Experiment 1 (net area 1 m²) | Water collected (mL) |
|---|---|
| Wind 1 m/s | 30 |
| Wind 2 m/s | 60 |
| Wind 4 m/s | 120 |

| Experiment 2 (wind 2 m/s) | Water collected (mL) |
|---|---|
| Net area 1 m² | 60 |
| Net area 2 m² | 120 |
| Net area 3 m² | 180 |

Assume the water collected is proportional to net area at every wind speed. Which line of working gives the best prediction for a 3 m² net in a 4 m/s wind?`,
        options: [r`120 mL × 3 = 360 mL`, r`120 mL + 180 mL = 300 mL`, r`180 mL ÷ 2 = 90 mL`, r`180 mL × 3 = 540 mL`],
        correctAnswer: 0,
        explanation: r`Start from the 1 m² net at 4 m/s (120 mL) and apply the area effect: 3 m² collects three times as much, 360 mL. Adding 120 mL and 180 mL adds two readings instead of applying an effect. Halving 180 mL runs the wind effect backward, and multiplying 180 mL by 3 applies the area effect to a reading that already has the 3 m² net.`,
      },
    ],
  },
  [r`A trial at 5 V is added to the experiment that varied voltage, which tested 4.5 V (30 min) and 6 V (24 min) among others. Where does the new run time fall?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Students passed a current through an LED and measured how brightly it glowed.

| Experiment 1 (red LED) | Brightness (lux) |
|---|---|
| 5 mA | 40 |
| 10 mA | 85 |
| 15 mA | 120 |
| 20 mA | 150 |

| Experiment 2 (10 mA) | Brightness (lux) |
|---|---|
| Red LED | 85 |
| Green LED | 110 |
| Blue LED | 70 |

An extra trial with the red LED gave 100 lux. The current in that trial was most likely:`,
        options: [r`between 5 mA and 10 mA.`, r`between 10 mA and 15 mA.`, r`between 15 mA and 20 mA.`, r`greater than 20 mA.`],
        correctAnswer: 1,
        explanation: r`Work the bracket in reverse: 100 lux lies between 85 lux (10 mA) and 120 lux (15 mA), so the current was between 10 mA and 15 mA. The range from 5 mA to 10 mA fits 40 to 85 lux, and 15 mA to 20 mA fits 120 to 150 lux. More than 20 mA would give more than 150 lux.`,
      },
      {
        question: r`Students punched a hole in the bottom of a can of water and timed how long the can took to drain.

| Experiment 1 (hole 4 mm wide) | Draining time (s) |
|---|---|
| Water 20 cm deep | 55 |
| Water 30 cm deep | 70 |
| Water 40 cm deep | 80 |
| Water 50 cm deep | 90 |

| Experiment 2 (water 20 cm deep) | Draining time (s) |
|---|---|
| Hole 8 mm wide | 15 |
| Hole 6 mm wide | 25 |
| Hole 4 mm wide | 55 |
| Hole 2 mm wide | 210 |

If a hole 5 mm wide had been tested in Experiment 2, the draining time would most likely have been:`,
        options: [r`between 15 s and 25 s.`, r`between 55 s and 210 s.`, r`between 70 s and 80 s.`, r`between 25 s and 55 s.`],
        correctAnswer: 3,
        explanation: r`The holes are listed from widest to narrowest, and 5 mm sits between 6 mm (25 s) and 4 mm (55 s), so the time falls between 25 s and 55 s. The range from 15 s to 25 s brackets 6 mm to 8 mm, and 55 s to 210 s brackets 2 mm to 4 mm. The range from 70 s to 80 s comes from Experiment 1, where the depth changed and the hole did not.`,
      },
    ],
  },
  [r`Loads of 100, 200, 300 and 400 g gave run times of 50, 42, 34 and 26 min. If a 500 g load had been tested, what would the run time most likely be?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Students timed how long a spoonful of syrup took to flow 10 cm down a tilted plate.

| Experiment 1 (plate tilted 30°) | Flow time (s) |
|---|---|
| Syrup at 20°C | 80 |
| Syrup at 30°C | 60 |
| Syrup at 40°C | 40 |
| Syrup at 50°C | 20 |

| Experiment 2 (syrup at 30°C) | Flow time (s) |
|---|---|
| Plate tilted 15° | 95 |
| Plate tilted 30° | 60 |
| Plate tilted 45° | 45 |

If syrup at 10°C had been tested in Experiment 1, the flow time would most likely have been:`,
        options: [r`greater than 80 s.`, r`between 60 s and 80 s.`, r`less than 20 s.`, r`between 20 s and 40 s.`],
        correctAnswer: 0,
        explanation: r`A temperature of 10°C lies beyond the cold end of the table, and the time grows by 20 s for each 10°C cooler, so expect more than 80 s, about 100 s. The range from 60 s to 80 s fits 20°C to 30°C, inside the table. The two shortest ranges fit warmer syrup, running the trend the wrong way.`,
      },
      {
        question: r`Students left cans of water in the sun and measured how much the water temperature rose.

| Experiment 1 (black cans) | Temperature rise (°C) |
|---|---|
| 1 h in the sun | 6 |
| 2 h in the sun | 12 |
| 3 h in the sun | 18 |
| 4 h in the sun | 24 |

| Experiment 2 (2 h in the sun) | Temperature rise (°C) |
|---|---|
| White can | 4 |
| Gray can | 8 |
| Black can | 12 |

If a black can had been left in the sun for 5 h, its temperature rise would most likely have been about:`,
        options: [r`24°C`, r`21°C`, r`30°C`, r`36°C`],
        correctAnswer: 2,
        explanation: r`The rise grows 6°C for each extra hour, reaching 24°C at 4 h, so one more step past the table gives 30°C. A rise of 24°C stops at the last measured value, and 21°C fits a time between 3 h and 4 h. A rise of 36°C adds two steps when 5 h is only one step past 4 h.`,
      },
    ],
  },
  [r`Suppose Experiment 1 (load varied, battery fixed at 3 V) had been repeated with a 6 V battery. Experiment 1 never changed the voltage. How do you predict the new run times?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Students counted how many times per minute a cricket chirped.

| Experiment 1 (bright light) | Chirps per minute |
|---|---|
| 18°C | 60 |
| 22°C | 90 |
| 26°C | 120 |
| 30°C | 150 |

| Experiment 2 (22°C) | Chirps per minute |
|---|---|
| Bright light | 90 |
| Dim light | 100 |
| Darkness | 110 |

Suppose Experiment 1 had been repeated in darkness. At 22°C, the cricket would most likely have chirped about how many times per minute?`,
        options: [r`90`, r`120`, r`100`, r`110`],
        correctAnswer: 3,
        explanation: r`A cricket at 22°C in darkness is exactly the darkness trial of Experiment 2, which gave 110 chirps per minute. Keeping 90 ignores the change to darkness, and 100 is the dim-light result. A value of 120 is the 26°C result from the original Experiment 1.`,
      },
      {
        question: r`Students filled unglazed clay pots with water and measured the mass of water that seeped out and evaporated in 1 day.

| Experiment 1 (pots in the shade) | Water lost (g) |
|---|---|
| Walls 0.5 cm thick | 120 |
| Walls 1 cm thick | 90 |
| Walls 2 cm thick | 50 |

| Experiment 2 (walls 1 cm thick) | Water lost (g) |
|---|---|
| Shade | 90 |
| Partial sun | 140 |
| Full sun | 200 |

Suppose Experiment 2 had been repeated with pots whose walls were 2 cm thick. Compared with the original results, the water lost in each location would most likely have been:`,
        options: [r`greater, because Experiment 1 shows thicker walls lose more water.`, r`smaller, because Experiment 1 shows thicker walls lose less water.`, r`greater, because Experiment 2 shows full sun increases the loss.`, r`the same, because Experiment 2 kept every wall 1 cm thick.`],
        correctAnswer: 1,
        explanation: r`Wall thickness was varied in Experiment 1, where the loss fell from 90 g to 50 g as the walls went from 1 cm to 2 cm, so every Experiment 2 result should drop. "Thicker walls lose more water" reads that table backward. Full sun does raise the loss, but sunlight is not the change being made, and Experiment 2 keeping the walls at 1 cm is why it cannot show what thicker walls do.`,
      },
    ],
  },
  [r`The students now want to test a new factor, tire type, and compare the results with their earlier ones (the shared trial was 3 V with a 200 g load). What should the new experiment do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Students shook dish soap in a jar holding 100 mL of water and measured the height of the foam.

| Experiment 1 (water at 20°C) | Foam height (cm) |
|---|---|
| 1 drop of soap | 3 |
| 2 drops of soap | 6 |
| 4 drops of soap | 9 |

| Experiment 2 (2 drops of soap) | Foam height (cm) |
|---|---|
| Water at 10°C | 4 |
| Water at 20°C | 6 |
| Water at 40°C | 8 |

To test whether hard water changes the foam, a student plans to shake 2 drops of soap in 100 mL of hard water at 40°C and compare the foam height with the 2-drop trial at 20°C. What is the main problem with this plan?`,
        options: [r`It changes the water type and the temperature at once.`, r`It measures a different result from the earlier trials.`, r`It uses 2 drops of soap, an amount never used before.`, r`It uses 100 mL of water instead of the earlier amount.`],
        correctAnswer: 0,
        explanation: r`The plan compares hard water at 40°C with ordinary water at 20°C, so any difference could come from the water type or the temperature. It does measure the same result, foam height. Two drops of soap and 100 mL of water are exactly the amounts used before, which is what a good plan should keep.`,
      },
      {
        question: r`Students hung a string in a sugar solution (200 g of sugar per 100 mL of water) and measured how long the sugar crystals on it grew in 3 days.

| Experiment 1 (20°C) | Crystal length (mm) |
|---|---|
| Cotton string | 12 |
| Wool string | 9 |
| Nylon string | 2 |

| Experiment 2 (cotton string) | Crystal length (mm) |
|---|---|
| 10°C | 8 |
| 20°C | 12 |
| 30°C | 15 |

The students next want to vary the amount of sugar in the solution, in a way that can be compared with both earlier experiments. At what settings should they hold the other conditions?`,
        options: [r`Wool string at 20°C`, r`Cotton string at 30°C`, r`Cotton string at 20°C`, r`Nylon string at 10°C`],
        correctAnswer: 2,
        explanation: r`Cotton string at 20°C is the trial shared by both experiments (12 mm in each), so holding the new experiment there links it to both. Wool at 20°C appears only in Experiment 1 and cotton at 30°C only in Experiment 2. Nylon at 10°C was never tested, so nothing could be compared with it.`,
      },
    ],
  },
}
