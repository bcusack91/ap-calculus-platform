import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-science-pacing-strategy-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`ACT Science gives 40 questions in 40 minutes. How much time does a passage with 7 questions get, and when do you check the clock?`]: {
    question: r`A student begins a Science passage with 6 questions when the section clock shows 21 minutes used. Keeping to the budget, at what clock reading should the student finish this passage?`,
    options: [r`22 minutes used`, r`27 minutes used`, r`28 minutes used`, r`15 minutes used`],
    correctAnswer: 1,
    explanation: r`A set of 6 questions gets about 6 minutes, reading included, so 21 + 6 = 27 minutes used. "22 minutes" gives the whole passage a single minute, and "28 minutes" adds an extra minute for reading that the budget already covers. "15 minutes" subtracts the budget instead of adding it.`,
  },
  [r`A Science passage is either data representation, research summaries or conflicting viewpoints. On which formats do you go straight to the questions, and on which do you read everything first?`]: {
    question: r`A Science passage has no tables or graphs. Instead, two students each give a paragraph explaining why the frogs in a pond disappeared. What is the best first move?`,
    options: [
      r`Read the first question, then hunt for its answer.`,
      r`Skim the first sentence of each paragraph only.`,
      r`Skip the passage, since it has no data to read.`,
      r`Read the whole passage, noting each student's view.`,
    ],
    correctAnswer: 3,
    explanation: r`Two explanations in paragraphs make this a conflicting-viewpoints passage, so read all of it first, because every question depends on exactly what each student claims. Going straight to the questions works on data passages, not here. Skimming first sentences misses the predictions, which usually come last, and skipping the passage throws away a full set of points.`,
  },
  [r`A stem reads 'According to Table 2, what was the oxygen level (mg/L) at 30°C?' What three directions does it give you?`]: {
    question: r`Table 2 shows how far bread dough rose at three kitchen temperatures.

| Kitchen temperature (°C) | Rise after 1 h (cm) | Rise after 2 h (cm) |
|---|---|---|
| 18 | 1.5 | 3.0 |
| 24 | 2.5 | 5.5 |
| 30 | 4.0 | 7.5 |

According to Table 2, how far had the dough at 24°C risen after 2 hours?`,
    options: [r`5.5 cm`, r`2.5 cm`, r`7.5 cm`, r`4.0 cm`],
    correctAnswer: 0,
    explanation: r`The stem names the figure (Table 2), the row (the 24°C kitchen) and the column (rise after 2 h), and the cell where row and column cross is 5.5 cm. 2.5 cm is in the 24°C row but in the 1-hour column. 7.5 cm is in the 2-hour column but in the 30°C row, and 4.0 cm is in neither the right row nor the right column.`,
  },
  [r`You find one of the four choices printed in the table. Why is that not enough to pick it?`]: {
    question: r`A table lists three paper airplanes.

| Plane | Wingspan (cm) | Flight distance (m) |
|---|---|---|
| Dart | 20 | 15 |
| Glider | 30 | 18 |
| Stunt | 12 | 7 |

A question asks for the flight distance of the Stunt plane, and a student chooses 12. What went wrong?`,
    options: [
      r`The right column, read in the wrong row`,
      r`A number that is not in the table at all`,
      r`The right row, read in the wrong column`,
      r`A number made by adding two of the cells`,
    ],
    correctAnswer: 2,
    explanation: r`12 sits in the Stunt row, but in the wingspan column; the flight distance in that row is 7 m. A right-column, wrong-row slip would give 15 or 18, the other planes' distances. 12 is printed in the table, and it is not a sum of any two cells.`,
  },
  [r`A passage has three figures, and the stem does not say which one to use. How do you find the right figure?`]: {
    question: r`A passage has three graphs. Figure 1 plots water depth (m) against distance from shore (km). Figure 2 plots water temperature (°C) against depth (m). Figure 3 plots fish caught per hour against water temperature (°C). A question asks how deep the water was 3 km from shore. Which figure answers it?`,
    options: [
      r`Figure 2, since its axis gives depth in meters`,
      r`Figure 3, since it covers the fish caught there`,
      r`Figure 1, since it pairs depth with distance`,
      r`Figures 2 and 3 read together in two steps`,
    ],
    correctAnswer: 2,
    explanation: r`The stem gives a distance in kilometers and asks for a depth, and only Figure 1 has both a distance axis and a depth axis. Figure 2 shows depth too, but against temperature, so it cannot be entered at 3 km. Figure 3 has neither quantity, and no two-step route is needed when one figure carries both.`,
  },
  [r`A stem reads 'For the mass that stretched the spring 8 cm, how long did 10 bounces take?' The stretch and the bounce times are in different tables. How do you work it?`]: {
    question: r`Three balls were dropped from 100 cm.

Table 1

| Ball | Bounce height (cm) |
|---|---|
| Red | 60 |
| Blue | 45 |
| Green | 75 |

Table 2

| Ball | Mass (g) |
|---|---|
| Red | 58 |
| Blue | 52 |
| Green | 45 |

What was the mass of the ball that bounced 45 cm?`,
    options: [r`52 g`, r`45 g`, r`58 g`, r`75 g`],
    correctAnswer: 0,
    explanation: r`Find the clue in the table that lists it: in Table 1, the 45 cm bounce belongs to the Blue ball. Carry "Blue" to Table 2 and read its mass, 52 g. 45 g is the Green ball's mass, picked by matching the digits in the wrong table. 58 g is the Red ball, and 75 is the Green ball's bounce height.`,
  },
  [r`A passage is about an enzyme, a mineral or a species you have never heard of. Do you need to understand the name?`]: {
    question: r`A passage reports that researchers extracted a protein called ferredoxin-X from four species of algae and measured how fast it transferred electrons at four temperatures. A student has never heard of ferredoxin-X. What is the best move?`,
    options: [
      r`Work out what ferredoxin-X does before reading on`,
      r`Skip every question in the set that names the protein`,
      r`Answer from what biology class says such proteins do`,
      r`Treat it as a label; find what changed and was measured`,
    ],
    correctAnswer: 3,
    explanation: r`The name is only a label, like "Sample 3"; what matters is what was changed (species and temperature) and what was measured (the transfer rate). Puzzling over the word wastes time the numbers do not need. Skipping the set throws away points, and answers built from outside facts are wrong when the passage does not back them up.`,
  },
  [r`A choice states a fact you know is true from biology class, but the passage never measures or mentions it. Do you pick it?`]: {
    question: r`Pea plants were grown in soil with three salt levels, and the area of their leaves was measured.

| Salt in soil (g/kg) | Leaf area (cm²) |
|---|---|
| 0 | 40 |
| 2 | 31 |
| 4 | 18 |

Which statement is supported by the table?`,
    options: [
      r`Salt harms plants by drawing water out of root cells.`,
      r`Leaf area was smaller at each higher level of salt.`,
      r`Leaf area was largest at the middle level of salt.`,
      r`Pea plants need salt in order to make chlorophyll.`,
    ],
    correctAnswer: 1,
    explanation: r`Leaf area went 40, 31, 18 as salt rose, so it was smaller at each higher level. How salt harms roots may be true, but the passage never measures water in root cells, so the data cannot back it. The middle level gave neither the largest area, and chlorophyll is never mentioned.`,
  },
  [r`On a conflicting-viewpoints passage, what do you write down after reading each scientist's view?`]: {
    question: r`Scientist 1: The town's wells went dry in 2023 because a new quarry pumps groundwater out of the rock below the town. If the quarry stops pumping, the wells should refill within a year.

Which note best records Scientist 1's view?`,
    options: [
      r`Cause: quarry pumping; predicts: refill if pumping stops`,
      r`Cause: a dry summer; predicts: wells refill after rain`,
      r`Wells dry; quarry new; 2023; town; groundwater; rock`,
      r`Cause: quarry pumping; predicts: wells stay dry for good`,
    ],
    correctAnswer: 0,
    explanation: r`A good note holds the view's cause (quarry pumping) and its prediction (the wells refill once pumping stops) in a few words. The dry-summer note records a cause Scientist 1 never gives. The list of words has no cause or prediction in it, and "stay dry for good" reverses the prediction.`,
  },
  [r`A question describes a new finding and asks which scientist's explanation it supports. How do you test it?`]: {
    question: r`Bees in an orchard visited far fewer flowers in 2025 than in 2024.

Scientist 1: A new pesticide sprayed on the orchard in 2025 confused the bees. Bees should have visited normally in nearby orchards that were not sprayed.

Scientist 2: The spring of 2025 was colder, and bees fly less in cold air. Bees in every orchard in the region should have visited fewer flowers in 2025, sprayed or not.

A nearby orchard that was not sprayed also had far fewer bee visits in 2025. This finding supports the explanation of:`,
    options: [r`Scientist 1 only.`, r`neither scientist.`, r`Scientist 2 only.`, r`both scientists.`],
    correctAnswer: 2,
    explanation: r`Test the finding against each prediction. Scientist 1 predicted normal visits in unsprayed orchards, and this orchard contradicts that. Scientist 2 predicted fewer visits everywhere, sprayed or not, and this orchard matches. So it supports Scientist 2 only, not both and not neither.`,
  },
  [r`A conflicting-viewpoints choice states an idea from the passage correctly. What trap must you still check for?`]: {
    question: r`Dew forms on a lawn on some nights but not on others.

Student 1: Dew forms on clear nights. With no clouds, the grass loses heat to the open sky and cools below the dew point.

Student 2: Dew forms on calm nights. Wind mixes warmer air down onto the grass and keeps it from cooling.

According to Student 2, dew is more likely when:`,
    options: [
      r`the night sky is clear.`,
      r`the night air is calm.`,
      r`the night sky is cloudy.`,
      r`the night wind is strong.`,
    ],
    correctAnswer: 1,
    explanation: r`Student 2 ties dew to calm nights, because wind keeps the grass from cooling. "The night sky is clear" is a real idea from the passage, but it is Student 1's, the swapped-view trap. A cloudy sky works against Student 1's cooling, and a strong wind is what Student 2 says prevents dew.`,
  },
  [r`Inside one Science passage, which questions do you answer first, and what do you do when the passage runs over its budget?`]: {
    question: r`A Science passage has 7 questions. Six of them each ask for one value from a table, and question 4 needs data from three figures combined. Which plan follows the lesson?`,
    options: [
      r`Spend question 4's extra time first, since it is hard.`,
      r`Skip question 4 and leave its answer blank for good.`,
      r`Answer the questions in printed order, 1 through 7.`,
      r`Answer the six lookups, then go back to question 4.`,
    ],
    correctAnswer: 3,
    explanation: r`Quick lookups come first, and the slow question gets whatever time is left in the passage's budget. Starting with question 4 risks spending the six quick points' time on one point, and printed order does the same when the slow question sits in the middle. A blank can never score, so question 4 still gets an answer.`,
  },
  [r`Each choice joins two claims, such as 'the time fell, and it was shorter in stirred water.' How do you check them quickly?`]: {
    question: r`Figure 1 is a line graph of video playing time (h) on the x-axis against battery charge (%) on the y-axis for two phones. The solid line (Phone A) goes from 100% at 0 h to 70% at 2 h and 40% at 4 h. The dashed line (Phone B) goes from 100% at 0 h to 85% at 2 h and 70% at 4 h.

Which statement is supported by Figure 1?`,
    options: [
      r`As playing time went on, charge fell, and Phone A kept more charge at 2 h and 4 h.`,
      r`As playing time went on, charge fell, and Phone B kept more charge at 2 h and 4 h.`,
      r`As playing time went on, charge rose, and Phone B kept more charge at 2 h and 4 h.`,
      r`As playing time went on, charge rose, and Phone A kept more charge at 2 h and 4 h.`,
    ],
    correctAnswer: 1,
    explanation: r`Test one half first: both lines drop as time goes on, so the two "charge rose" choices are out. Then test the other half on the two left: at 2 h Phone B has 85% against 70%, and at 4 h it has 70% against 40%. The choice naming Phone A has a true first half and a false second half.`,
  },
  [r`A question asks for the result at a condition between two tested ones, 'most likely closest to'. How do you cut choices before you calculate?`]: {
    question: r`A mug of coffee cooled on a desk.

| Time (min) | Temperature (°C) |
|---|---|
| 0 | 80 |
| 10 | 64 |
| 20 | 52 |
| 40 | 36 |

A question asks for the temperature at 30 min, "most likely closest to," with the choices 58°C, 44°C, 30°C and 4.4°C. Which choices can be crossed out without any arithmetic?`,
    options: [
      r`Only the 58°C and 30°C choices`,
      r`Only the 30°C and 4.4°C choices`,
      r`Only the 58°C and 4.4°C choices`,
      r`The 58°C, 30°C and 4.4°C choices`,
    ],
    correctAnswer: 3,
    explanation: r`30 min lies between 20 min and 40 min, so the answer lies between 52°C and 36°C. Range removes 58°C (warmer than at 20 min) and 30°C (cooler than at 40 min), and size removes 4.4°C, ten times too small. Only 44°C is left, so every pair that leaves out one of the three cuts too few.`,
  },
  [r`The choices are two 'Yes, because...' and two 'No, because...'. What do you check first?`]: {
    question: r`A lamp shone ultraviolet (UV) light through plastic film coated with sunscreens of different SPF values, and a sensor measured the UV that passed through.

| SPF | UV passing through (%) |
|---|---|
| 0 | 100 |
| 15 | 7 |
| 30 | 3 |
| 50 | 2 |

A student claims that a higher SPF blocked more UV. Do the data support this claim?`,
    options: [
      r`Yes, because less UV passed as the SPF rose.`,
      r`Yes, because more UV passed as the SPF rose.`,
      r`No, because less UV passed as the SPF rose.`,
      r`No, because the UV passed was the same each time.`,
    ],
    correctAnswer: 0,
    explanation: r`Check the reasons first: the UV passing went 100, 7, 3, 2, so "more UV passed" and "the same each time" misstate the table and are out. The two choices left share the true reason. Less UV getting through means more was blocked, so the reason supports the claim: Yes.`,
  },
  [r`You have been stuck on one Science question for a minute, and later the last minute of the section arrives with questions still blank. What do you do in each case?`]: {
    question: r`One minute is left in the Science section. A student has five questions still blank and has narrowed one other question to two choices. What should the student do?`,
    options: [
      r`Leave the five blank, since a wrong answer loses points.`,
      r`Spend the whole minute on the two-choice question.`,
      r`Pick one of the two, then fill in all five blanks.`,
      r`Fill in only the blanks they can narrow to two first.`,
    ],
    correctAnswer: 2,
    explanation: r`A wrong answer costs nothing and a blank can never score, so take one of the two left and put a guess on every blank. Leaving blanks to avoid a penalty misunderstands the scoring. Spending the minute on one question, or narrowing first, leaves some of the five blank when time runs out.`,
  },
}
