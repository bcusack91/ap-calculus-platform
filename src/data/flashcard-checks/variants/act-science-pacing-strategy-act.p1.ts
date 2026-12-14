import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-science-pacing-strategy-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`ACT Science gives 40 questions in 40 minutes. How much time does a passage with 7 questions get, and when do you check the clock?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The first three Science passages hold 6, 7 and 7 questions. A student finishes the third passage when the clock shows 24 minutes used. Compared with the budget, the student is:`,
        options: [r`4 minutes ahead`, r`exactly on pace`, r`4 minutes behind`, r`16 minutes ahead`],
        correctAnswer: 2,
        explanation: r`Three passages with 6 + 7 + 7 = 20 questions get about 20 minutes, and 24 minutes have gone, so the student is 4 minutes behind. "4 minutes ahead" flips the comparison. "16 minutes ahead" is the time left in the section (40 − 24), not the gap from the budget, and the student is not on pace.`,
      },
      {
        question: r`A student spends 8 minutes on a Science passage that has 6 questions. By how many seconds did the student go over that passage's budget?`,
        options: [r`120 seconds`, r`20 seconds`, r`80 seconds`, r`480 seconds`],
        correctAnswer: 0,
        explanation: r`The budget is 6 minutes for 6 questions, so the student went 2 minutes over, and 2 × 60 = 120 seconds. "20 seconds" is the overrun per question (80 s spent against 60 s). "80 seconds" is the time spent per question, and "480 seconds" is the whole 8 minutes.`,
      },
      {
        question: r`With 10 minutes left in the Science section, a student still has 13 questions unanswered. At about a minute a question, how many of them will the student most likely have to guess on in the last minute?`,
        options: [r`about 10 of them`, r`all 13 of them`, r`none of them`, r`about 3 of them`],
        correctAnswer: 3,
        explanation: r`Ten minutes cover about 10 questions at a minute each, so about 13 − 10 = 3 will be left for the last-minute guesses. "About 10" is the number the student can work, not the number left over. "All 13" assumes no time at all, and "none" assumes 13 questions fit in 10 minutes.`,
      },
      {
        question: r`The Science clock shows 31 minutes used, and the student has 9 questions left in the section. Measured against a minute a question, the student is:`,
        options: [r`9 minutes behind`, r`exactly on pace`, r`9 minutes ahead`, r`1 minute behind`],
        correctAnswer: 1,
        explanation: r`The section has 40 − 31 = 9 minutes left for 9 questions, which is exactly a minute each, so the student is on pace. "9 minutes behind" and "9 minutes ahead" mistake the number of questions left for a gap. "1 minute behind" comes from a miscount of the time left.`,
      },
      {
        question: r`A student averages 80 seconds per Science question. At that rate, how many of the 40 questions will the student reach before the 40 minutes run out?`,
        options: [r`53 questions`, r`40 questions`, r`30 questions`, r`20 questions`],
        correctAnswer: 2,
        explanation: r`40 minutes is 40 × 60 = 2,400 seconds, and 2,400 ÷ 80 = 30 questions, leaving 10 for guesses. "53 questions" inverts the ratio (40 × 80 ÷ 60). "40 questions" ignores the slow rate, and "20 questions" uses the 20 extra seconds per question as if it were the count.`,
      },
      {
        question: r`A Science section's six passages hold 6, 7, 6, 7, 7 and 7 questions, in that order. A student who stays exactly on budget should finish the fourth passage at what clock reading?`,
        options: [r`26 minutes used`, r`24 minutes used`, r`28 minutes used`, r`4 minutes used`],
        correctAnswer: 0,
        explanation: r`The first four passages hold 6 + 7 + 6 + 7 = 26 questions, so they get about 26 minutes. "24 minutes" treats every passage as 6 questions, and "28 minutes" treats every passage as 7. "4 minutes" gives each passage a single minute instead of a minute per question.`,
      },
    ],
  },
  [r`A Science passage is either data representation, research summaries or conflicting viewpoints. On which formats do you go straight to the questions, and on which do you read everything first?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A Science passage describes three experiments on bean sprouting, and each experiment is followed by its own table of results. What is the best first move?`,
        options: [
          r`Read every experiment closely before any question`,
          r`Glance at each table's labels, then go to question 1`,
          r`Skip it, since experiments take longer than tables`,
          r`Read only the last experiment, then do the questions`,
        ],
        correctAnswer: 1,
        explanation: r`Experiments with tables of results make this a research-summaries passage, so glance at what each table measures and let the questions send you to the data. Reading every experiment closely is the conflicting-viewpoints plan and costs time here. Skipping the passage throws away its points, and reading only the last experiment leaves the student lost when a question points to the first.`,
      },
      {
        question: r`A student read every word of a passage with two graphs and a short introduction before looking at any question, and went 3 minutes over budget. Which change follows the lesson?`,
        options: [
          r`Read the two graphs more slowly the next time`,
          r`Read only the introduction and skip the graphs`,
          r`Treat it as a conflicting-viewpoints passage`,
          r`Glance at the axes, then go to the questions`,
        ],
        correctAnswer: 3,
        explanation: r`Graphs with a short introduction make a data-representation passage: glance at what each axis measures, then go to the questions and read only what they point to. Reading the graphs more slowly costs even more time. Skipping the graphs leaves nothing to answer from, and the full read belongs to conflicting viewpoints, which has no graphs to hunt through.`,
      },
    ],
  },
  [r`A stem reads 'According to Table 2, what was the oxygen level (mg/L) at 30°C?' What three directions does it give you?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Figure 2 is a line graph of time (h) on the x-axis against bacteria count (millions) on the y-axis for three cultures. The key shows circles for a culture at 20°C, squares for one at 30°C and triangles for one at 37°C. A stem asks: "According to Figure 2, what was the count for the 30°C culture at 6 h?" Where should the student read?`,
        options: [
          r`On the square line, above 6 h on the time axis`,
          r`On the circle line, above 6 h on the time axis`,
          r`On the square line, across from 6 on the count axis`,
          r`On the triangle line, above 30 h on the time axis`,
        ],
        correctAnswer: 0,
        explanation: r`The stem names the figure, the line (the 30°C culture, which the key marks with squares) and the place on the time axis (6 h), and the count is read off the y-axis there. The circle line is the 20°C culture, the wrong line. Reading 6 on the count axis uses the wrong axis, and 30 is a temperature, not a time.`,
      },
      {
        question: r`In the stem "According to Table 1, what was the pulse rate (beats/min) of Runner C?", which part tells the student which column to read?`,
        options: [
          r`The figure named first, Table 1`,
          r`The runner named in the stem, C`,
          r`The quantity, pulse rate in beats/min`,
          r`The opening words, "According to"`,
        ],
        correctAnswer: 2,
        explanation: r`The quantity asked for, with its unit, names the column: pulse rate in beats per minute. "Table 1" tells the student which figure to open, and the runner's name picks the row. "According to" only says the answer comes from the figure.`,
      },
    ],
  },
  [r`You find one of the four choices printed in the table. Why is that not enough to pick it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A table lists three moons of a distant planet.

| Moon | Radius (km) | Orbit time (days) |
|---|---|---|
| Ara | 400 | 6 |
| Bel | 900 | 14 |
| Cyr | 650 | 9 |

A question asks for the orbit time of Cyr, and a student chooses 14 days. What went wrong?`,
        options: [
          r`A number that is not in the table at all`,
          r`The right row, read in the wrong column`,
          r`A number made by adding two of the cells`,
          r`The right column, read in the wrong row`,
        ],
        correctAnswer: 3,
        explanation: r`14 is in the orbit-time column, but it belongs to Bel, one row up; Cyr's orbit time is 9 days. A right-row, wrong-column slip would give 650, Cyr's radius. 14 is printed in the table, and no two cells add to it.`,
      },
      {
        question: r`A stem asks for the boiling time of Pot 2, and a student spots the number 14 in Table 1, which lists pots, masses of water and boiling times. What must the student check before choosing 14?`,
        options: [
          r`That 14 appears in Table 1 at least once`,
          r`That 14 sits in the Pot 2 row and the time column`,
          r`That 14 is the largest value in the time column`,
          r`That 14 sits in the Pot 2 row, in any column`,
        ],
        correctAnswer: 1,
        explanation: r`The number must sit where the Pot 2 row and the boiling-time column cross. Appearing somewhere in the table proves nothing, since every wrong choice is also printed there. Being the largest time is irrelevant, and the Pot 2 row alone could hold the mass of water instead of the time.`,
      },
    ],
  },
  [r`A passage has three figures, and the stem does not say which one to use. How do you find the right figure?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Three figures each plot water temperature (°C) against time (min). Their titles are "Beaker in sunlight," "Beaker in shade" and "Beaker in a refrigerator." A stem asks for the temperature of the shaded beaker at 10 min. What tells the student which figure to use?`,
        options: [
          r`The titles, which name the condition tested`,
          r`The axis labels, which name the quantity`,
          r`The figure numbers, which match stem order`,
          r`The units, which differ from figure to figure`,
        ],
        correctAnswer: 0,
        explanation: r`The stem's condition (shade) matches one title, so the titles pick the figure. All three figures share the same axes and units, so neither can tell them apart here. Figure numbers carry no link to the order in which the stem mentions things.`,
      },
      {
        question: r`Table 1 lists the length (mm) of three worms: Worm A, 45; Worm B, 60; Worm C, 30. Table 2 lists their mass (g): Worm A, 30; Worm B, 45; Worm C, 60. How heavy was Worm C?`,
        options: [r`30 g`, r`45 g`, r`60 g`, r`90 g`],
        correctAnswer: 2,
        explanation: r`"How heavy" asks for a mass, and only Table 2 is in grams; its Worm C row reads 60 g. 30 is Worm C's length in millimeters, the right row in the wrong table, and it also matches Worm A's mass. 45 g belongs to Worm B, and 90 adds the length and mass together.`,
      },
    ],
  },
  [r`A stem reads 'For the mass that stretched the spring 8 cm, how long did 10 bounces take?' The stretch and the bounce times are in different tables. How do you work it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student tested three light bulbs.

Table 1

| Bulb | Power (W) |
|---|---|
| P | 40 |
| Q | 60 |
| R | 100 |

Table 2

| Bulb | Light output (lumens) | Life (hours) |
|---|---|---|
| P | 450 | 1,000 |
| Q | 800 | 1,500 |
| R | 1,600 | 750 |

What was the life of the bulb that used 60 W?`,
        options: [r`1,000 hours`, r`750 hours`, r`800 hours`, r`1,500 hours`],
        correctAnswer: 3,
        explanation: r`Find the clue first: in Table 1, the 60 W bulb is Bulb Q. Carry "Q" to Table 2 and read its life, 1,500 hours. 800 is Bulb Q's light output, the right row in the wrong column. 1,000 hours and 750 hours are the lives of the other two bulbs.`,
      },
      {
        question: r`A stem asks: "For the trial run at the highest temperature, how much gas was collected?" The temperatures are listed in Table 1 and the gas volumes in Table 2. Which line of working is correct?`,
        options: [
          r`Take the largest gas volume in Table 2 and give that as the answer`,
          r`Take the hottest trial's number from Table 1, read its gas in Table 2`,
          r`Take the highest temperature in Table 1 and give that as the answer`,
          r`Take the trial listed first in Table 2 and read its gas volume there`,
        ],
        correctAnswer: 1,
        explanation: r`This is a two-step stem: the clue (highest temperature) picks a trial in Table 1, and that trial's label is carried to Table 2 for the gas volume. The largest gas volume answers a different question, and the highest temperature is the clue, not the answer. The first trial in Table 2 need not be the hottest one.`,
      },
    ],
  },
  [r`A passage is about an enzyme, a mineral or a species you have never heard of. Do you need to understand the name?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Researchers grew the bacterium Thermus aquaticus with the antibiotic rifampicin at four concentrations and measured the diameter of each colony after 2 days. What was changed, and what was measured?`,
        options: [
          r`Changed: colony diameter; measured: rifampicin dose`,
          r`Changed: the bacterium; measured: the antibiotic`,
          r`Changed: rifampicin dose; measured: colony diameter`,
          r`Changed: number of days; measured: rifampicin dose`,
        ],
        correctAnswer: 2,
        explanation: r`The researchers set four concentrations of the antibiotic, so the dose was changed, and the colony diameter was what they recorded. Swapping the two reverses the experiment. Only one bacterium was used, and the 2 days were the same for every colony, so neither was changed.`,
      },
      {
        question: r`Researchers added the compound cycloheximide to yeast cultures and measured the protein made in 1 hour.

| Cycloheximide (µg/mL) | Protein made (µg) |
|---|---|
| 0 | 50 |
| 1 | 32 |
| 2 | 15 |
| 4 | 3 |

Of the concentrations tested, which was the lowest that cut the protein made to less than half the amount made with no cycloheximide?`,
        options: [r`2 µg/mL`, r`1 µg/mL`, r`4 µg/mL`, r`32 µg/mL`],
        correctAnswer: 0,
        explanation: r`Treat cycloheximide as a label for the thing added. Half of 50 µg is 25 µg; 1 µg/mL still allowed 32 µg, but 2 µg/mL cut it to 15 µg, so 2 µg/mL is the lowest. 4 µg/mL also cuts it below half but is not the lowest, and 32 is a protein mass from the wrong column.`,
      },
    ],
  },
  [r`A choice states a fact you know is true from biology class, but the passage never measures or mentions it. Do you pick it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A passage defines a "drought week" as a week with less than 1.0 cm of rain. The rainfall over four weeks was 0.8 cm in Week 1, 1.0 cm in Week 2, 2.5 cm in Week 3 and 0.4 cm in Week 4. By the passage's definition, how many of the four were drought weeks?`,
        options: [r`3 weeks`, r`2 weeks`, r`1 week`, r`4 weeks`],
        correctAnswer: 1,
        explanation: r`Use the definition exactly: less than 1.0 cm. Weeks 1 and 4 qualify, and Week 2, with exactly 1.0 cm, does not, so the answer is 2 weeks. "3 weeks" counts Week 2 by an everyday sense of "dry." "1 week" and "4 weeks" misread the numbers against the cutoff.`,
      },
      {
        question: r`A table shows that a cricket's chirp rate was 60 chirps per minute at 15°C, 90 at 20°C and 120 at 25°C. Which conclusion needs a fact from outside the passage?`,
        options: [
          r`Crickets chirped more at 25°C than at 15°C.`,
          r`The chirp rate doubled from 15°C to 25°C.`,
          r`The chirp rate rose as the temperature rose.`,
          r`Crickets chirp to attract mates on warm nights.`,
        ],
        correctAnswer: 3,
        explanation: r`The table says how often the cricket chirped, never why, so the claim about attracting mates needs outside knowledge. Chirping more at 25°C than at 15°C, doubling from 60 to 120, and rising with temperature can all be read straight from the numbers.`,
      },
    ],
  },
  [r`On a conflicting-viewpoints passage, what do you write down after reading each scientist's view?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Scientist 1: The fish in Lake Moro died in August because algae used up the oxygen in the water.

Scientist 2: The fish died because a heat wave warmed the lake, and warm water holds less oxygen.

On which point do the two scientists agree?`,
        options: [
          r`The fish died from a lack of oxygen.`,
          r`Algae used up the lake's oxygen.`,
          r`A heat wave warmed the lake water.`,
          r`The fish died from a disease in August.`,
        ],
        correctAnswer: 0,
        explanation: r`Both causes end in the same place: the water held too little oxygen for the fish. Algae is Scientist 1's cause only, and the heat wave is Scientist 2's only, so each is a point of split. Neither scientist mentions disease.`,
      },
      {
        question: r`Student 2: Ice on Fen Pond melts first near the drain pipe, because the pipe carries warm groundwater into the pond. If the pipe were blocked, the ice near it should melt no sooner than anywhere else.

Which note records Student 2's prediction rather than the cause?`,
        options: [
          r`Pipe carries warm groundwater into the pond`,
          r`Ice near the pipe melts first each spring`,
          r`Pipe blocked: ice there melts no earlier`,
          r`Pipe blocked: ice there melts even earlier`,
        ],
        correctAnswer: 2,
        explanation: r`The prediction is what should happen in a new case: block the pipe and the ice near it loses its head start. Warm groundwater is the cause, and the ice melting first near the pipe is the observation everyone accepts. "Melts even earlier" reverses the prediction.`,
      },
    ],
  },
  [r`A question describes a new finding and asks which scientist's explanation it supports. How do you test it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`More tomatoes cracked in a town's gardens in 2025 than in 2024.

Scientist 1: Heavy rain after dry spells made the fruit swell fast and split. Gardens watered on a steady schedule should have had few cracked tomatoes.

Scientist 2: A new variety sold in 2025 has thin skin. It should crack often, however it is watered.

Gardens that grew the new variety on a steady watering schedule had many cracked tomatoes. This finding weakens the explanation of:`,
        options: [r`Scientist 2 only.`, r`both scientists.`, r`neither scientist.`, r`Scientist 1 only.`],
        correctAnswer: 3,
        explanation: r`Scientist 1 predicted few cracks with steady watering, and these gardens cracked a lot, so the finding contradicts that view. Scientist 2 predicted the new variety would crack whatever the watering, which matches. So it weakens Scientist 1 only.`,
      },
      {
        question: r`Snow lasts longer on the north side of Mount Tal than on the south side.

Student 1: The north side gets less direct sunlight. Snow should last longer on any slope that is shaded from the sun.

Student 2: Cold north winds keep the north side colder. Snow should last longer on any slope that faces the north wind.

A slope that is shaded by cliffs and also faces the north wind keeps its snow longer than any other slope nearby. This finding is consistent with the explanation of:`,
        options: [r`Student 1 only.`, r`both students.`, r`Student 2 only.`, r`neither student.`],
        correctAnswer: 1,
        explanation: r`Test each prediction in turn. The slope is shaded, so Student 1 expects long-lasting snow, and it faces the north wind, so Student 2 expects the same. The finding matches both predictions, so it is consistent with both students and cannot settle which is right.`,
      },
    ],
  },
  [r`A conflicting-viewpoints choice states an idea from the passage correctly. What trap must you still check for?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Many oak leaves in a park turned brown in June.

Scientist 1: A fungus spread by spring rain infected the leaves. Trees that were sprayed with fungicide should have kept green leaves.

Scientist 2: A dry May left the roots short of water. Trees that were watered in May should have kept green leaves.

Which statement would Scientist 1 most likely make?`,
        options: [
          r`Watering the trees in May would have kept them green.`,
          r`A dry May left the oak roots short of water in June.`,
          r`Spraying fungicide would have kept the leaves green.`,
          r`The leaves turned brown because of an insect attack.`,
        ],
        correctAnswer: 2,
        explanation: r`Scientist 1 blames a fungus, so spraying fungicide is the fix that view predicts. Watering in May and the dry May are both real ideas from the passage, but they belong to Scientist 2, the swapped-view trap. Neither scientist mentions insects.`,
      },
      {
        question: r`The sea cliffs at Dunmore retreat about 1 m a year.

Geologist 1: Winter storm waves undercut the base of the cliffs until the rock above falls.

Geologist 2: Rain seeps into cracks at the top of the cliffs and freezes, splitting rock off.

Which statement correctly matches a cause to its geologist?`,
        options: [
          r`Geologist 2: freezing water splits the cliff top.`,
          r`Geologist 1: freezing water splits the cliff top.`,
          r`Geologist 2: storm waves undercut the cliff base.`,
          r`Geologist 1: rain seeps in to split the cliff top.`,
        ],
        correctAnswer: 0,
        explanation: r`Geologist 2 blames rain that freezes in the cracks at the top. The two statements that give Geologist 1 the freezing or the seeping rain, and the one that gives Geologist 2 the storm waves, each state a real idea but pin it on the wrong geologist.`,
      },
    ],
  },
  [r`Inside one Science passage, which questions do you answer first, and what do you do when the passage runs over its budget?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student is on question 5 of a 6-question Science passage. The passage's 6 minutes are used up, and question 5 is still not solved. What should the student do?`,
        options: [
          r`Keep working on question 5 until it is solved`,
          r`Choose a best answer, mark it and move on`,
          r`Leave 5 and 6 blank and start the next passage`,
          r`Skip question 6 so that question 5 gets done`,
        ],
        correctAnswer: 1,
        explanation: r`Over budget, the student picks a best answer, marks the question to revisit if time allows and moves on. Staying until it is solved, or trading away question 6 for it, spends time an easier point could use. Leaving both blank gives up points a guess or a quick lookup could win.`,
      },
      {
        question: r`With 3 minutes left in a passage's budget, a student can keep working on one hard question or answer three quick lookups in the next passage. Which choice is likely to earn more, and why?`,
        options: [
          r`The hard question, since hard items are worth more`,
          r`Either one, since the section is scored by passage`,
          r`The hard question, since lookups are often traps`,
          r`The three lookups, since each question is one point`,
        ],
        correctAnswer: 3,
        explanation: r`Every question is worth the same single point, so three quick lookups can earn three points where the hard question earns at most one. Hard questions carry no extra weight, and the section is scored by questions, not by passages. Lookups are fast when the row and column are checked, not traps to avoid.`,
      },
    ],
  },
  [r`Each choice joins two claims, such as 'the time fell, and it was shorter in stirred water.' How do you check them quickly?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student tested four soils.

| Soil | Air space (%) | Water held (mL) |
|---|---|---|
| Clay | 45 | 52 |
| Loam | 50 | 38 |
| Sand | 40 | 12 |
| Silt | 48 | 44 |

Which list orders the soils from the most water held to the least?`,
        options: [
          r`Clay, Silt, Loam, Sand`,
          r`Sand, Loam, Silt, Clay`,
          r`Loam, Silt, Clay, Sand`,
          r`Clay, Silt, Sand, Loam`,
        ],
        correctAnswer: 0,
        explanation: r`Test one piece at a time. The most water is 52 mL, Clay, so the lists starting with Sand or Loam are out. The least is 12 mL, Sand, so the list must end with Sand: Clay, Silt, Loam, Sand. The list starting with Loam orders the air-space column, and the reversed list runs from least to most.`,
      },
      {
        question: r`A student checks only the first half of each two-claim choice and takes the first choice that passes. Why does this often lose the point?`,
        options: [
          r`The second half is the part that is never tested`,
          r`A choice with two claims always has a false first half`,
          r`Wrong choices are often built with a true first half`,
          r`The second half only matters on Yes or No questions`,
        ],
        correctAnswer: 2,
        explanation: r`Two-claim choices usually come in pairs that share a true first half, so the first half alone cannot separate them; the second half must be tested on the choices left. The second half is tested on every such question, not only Yes or No ones, and the right answer itself has a true first half.`,
      },
    ],
  },
  [r`A question asks for the result at a condition between two tested ones, 'most likely closest to'. How do you cut choices before you calculate?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A table gives a seedling's height: 4.0 cm at week 2, 6.5 cm at week 4 and 9.0 cm at week 6. A question asks for the height at week 5, with the choices 5.0 cm, 7.8 cm, 78 cm and 7.8 mm. Which two choices does the unit-and-size check remove?`,
        options: [r`7.8 cm and 78 cm`, r`5.0 cm and 7.8 mm`, r`7.8 cm and 5.0 cm`, r`78 cm and 7.8 mm`],
        correctAnswer: 3,
        explanation: r`78 cm is ten times too large, and 7.8 mm is ten times too small, so the unit-and-size check removes both. 5.0 cm is in the right unit and size; the range check removes it instead, since week 5 must fall between 6.5 cm and 9.0 cm. 7.8 cm survives every check and is the answer.`,
      },
      {
        question: r`A student measured the current through a resistor at three voltages: 10 mA at 2 V, 20 mA at 4 V and 40 mA at 8 V. The current at 6 V would most likely be closest to:`,
        options: [r`15 mA`, r`30 mA`, r`45 mA`, r`300 mA`],
        correctAnswer: 1,
        explanation: r`6 V lies between 4 V and 8 V, so with this steady trend the current lies between 20 mA and 40 mA, and only 30 mA does. 15 mA falls between the 2 V and 4 V results, the wrong pair. 45 mA is more than the 8 V result, and 300 mA is ten times too large.`,
      },
    ],
  },
  [r`The choices are two 'Yes, because...' and two 'No, because...'. What do you check first?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Paper gliders with different wing areas were thrown with the same force.

| Wing area (cm²) | Distance flown (m) |
|---|---|
| 50 | 4 |
| 100 | 7 |
| 150 | 9 |
| 200 | 9 |

A student claims that a larger wing area always made the glider fly farther. Do the data support this claim?`,
        options: [
          r`Yes, because the distance rose at every step of area.`,
          r`Yes, because the 200 cm² glider flew farther than 50.`,
          r`No, because the distance did not rise from 150 to 200.`,
          r`No, because the distance fell at every step of area.`,
        ],
        correctAnswer: 2,
        explanation: r`Check the reasons first: the distance did not rise at every step and did not fall at every step, so those two choices misstate the table. Two true reasons are left. The 200 versus 50 comparison is true but cannot settle "always," while the flat step from 150 to 200 breaks the claim, so the answer is No.`,
      },
      {
        question: r`A student recorded hours of sleep and reaction time on a computer test.

| Sleep the night before (h) | Reaction time (ms) |
|---|---|
| 5 | 390 |
| 6 | 350 |
| 7 | 320 |
| 8 | 300 |

A student claims that more sleep went with faster reactions. Do the data support this claim?`,
        options: [
          r`Yes, because reaction time fell as sleep rose.`,
          r`Yes, because reaction time rose as sleep rose.`,
          r`No, because reaction time fell as sleep rose.`,
          r`No, because reaction time was the same each time.`,
        ],
        correctAnswer: 0,
        explanation: r`Check the reasons: reaction time went 390, 350, 320, 300, so "rose" and "the same each time" misstate the table. The two choices left share the true reason. A shorter reaction time is a faster reaction, so the reason supports the claim: Yes.`,
      },
    ],
  },
  [r`You have been stuck on one Science question for a minute, and later the last minute of the section arrives with questions still blank. What do you do in each case?`]: {
    kind: 'concept',
    more: [
      {
        question: r`After a minute on a hard Science question, a student has crossed out two of the four choices. Compared with leaving it blank, guessing between the other two gives:`,
        options: [
          r`a 1 in 4 chance of a point, at no risk`,
          r`a 1 in 2 chance of a point, at no risk`,
          r`a 1 in 2 chance of a point, but a penalty risk`,
          r`no gain, since a blank earns half a point`,
        ],
        correctAnswer: 1,
        explanation: r`With two choices left, a guess is right half the time, and a wrong answer costs nothing. "1 in 4" ignores the two choices already crossed out. There is no penalty for a wrong answer, and a blank earns nothing at all.`,
      },
      {
        question: r`Two students run out of time with 4 Science questions blank. Student X fills in a guess for all 4, and Student Y leaves them blank. Which statement is true?`,
        options: [
          r`Y is safer, since wrong guesses cost points.`,
          r`Both end with the same score on those four.`,
          r`X loses a point for each wrong guess made.`,
          r`X may gain points; Y's blanks cannot score.`,
        ],
        correctAnswer: 3,
        explanation: r`A blank can never score and a wrong answer costs nothing, so Student X can only gain on those four questions. The ideas that guessing is less safe or loses a point per miss come from a penalty the ACT does not have. The scores are equal only if every one of the guesses misses.`,
      },
    ],
  },
}
