import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-science-evaluating-hypotheses-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A Science question gives a claim, a table and four choices: two begin 'Yes' and two begin 'No'. What are the four steps of the method?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A lab technician predicted that adding more salt to a bucket of crushed ice would make the ice bath colder.

| Salt added per liter of ice (g) | Bath temperature (°C) |
|---|---|
| 0 | 0 |
| 50 | −4 |
| 100 | −8 |
| 150 | −12 |

Do the results support the technician's prediction?`,
        options: [
          r`No; the bath temperature fell as more salt was added.`,
          r`Yes; the bath temperature fell as more salt was added.`,
          r`Yes; the bath was coldest when no salt had been added.`,
          r`No; the bath temperature rose as more salt was added.`,
        ],
        correctAnswer: 1,
        explanation: r`"Colder" predicts a falling temperature as salt is added, and the temperature fell from 0°C to −12°C at every step, so the verdict is Yes with that reason. The No choice with the same true fact treats the predicted result as a failure. The bath was warmest, not coldest, with no salt, and the temperature never rose.`,
      },
      {
        question: r`A student predicted that tadpoles grow faster in warmer water and recorded the mean mass each group gained in 10 days.

| Water temperature (°C) | Mean mass gained (g) |
|---|---|
| 18 | 0.20 |
| 21 | 0.32 |
| 24 | 0.41 |
| 27 | 0.38 |

Which line of reasoning correctly evaluates the prediction?`,
        options: [
          r`Mass gain rose from 18°C to 24°C, so the prediction is supported.`,
          r`Mass gain was largest at 24°C, so the prediction is supported.`,
          r`Mass gain was smallest at 18°C, so the prediction is supported.`,
          r`Mass gain fell from 24°C to 27°C, so the prediction is not supported.`,
        ],
        correctAnswer: 3,
        explanation: r`The prediction says growth should rise with every rise in temperature, so every row must fit. Gain dropped from 0.41 g to 0.38 g between 24°C and 27°C, so the prediction fails over that step. The other three lines each rest on a true fact but stop before checking the last row of the table.`,
      },
    ],
  },
  [r`Two choices give the same true reason, 'the time to dissolve fell as the temperature rose', one after 'Yes' and one after 'No'. How do you choose?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student hypothesized that heavier marbles roll a shorter distance across the floor after leaving the same ramp.

| Marble mass (g) | Distance rolled (cm) |
|---|---|
| 5 | 82 |
| 10 | 95 |
| 20 | 118 |

Do the results support the hypothesis?`,
        options: [
          r`Yes; the distance rolled rose as the marble mass rose.`,
          r`Yes; the distance rolled fell as the marble mass rose.`,
          r`No; the distance rolled rose as the marble mass rose.`,
          r`No; the distance rolled fell as the marble mass rose.`,
        ],
        correctAnswer: 2,
        explanation: r`"Shorter distance for heavier marbles" predicts the distance falls as mass rises, but it rose from 82 cm to 118 cm, the opposite, so the verdict is No with that reason. The Yes choice with the same true fact ignores what the hypothesis predicted. The two choices saying the distance fell misread the table.`,
      },
      {
        question: r`A student hypothesized that the area of a toy boat's sail does not change how long the boat takes to cross a pool with a fan blowing behind it.

| Sail area (cm²) | Time to cross (s) |
|---|---|
| 100 | 40 |
| 200 | 28 |
| 300 | 19 |

Do the results support the hypothesis?`,
        options: [
          r`Yes; the crossing time fell as the sail area rose.`,
          r`No; the crossing time fell as the sail area rose.`,
          r`Yes; the crossing time stayed about the same throughout.`,
          r`No; the crossing time rose as the sail area rose.`,
        ],
        correctAnswer: 1,
        explanation: r`"Does not change" predicts about the same time at every sail area, but the time fell from 40 s to 19 s, a clear change, so the verdict is No. The Yes choice with that same true fact treats a change as if it agreed with a "no change" claim. The times did not stay the same, and they did not rise.`,
      },
    ],
  },
  [r`A claim says seeds sprout 'sooner' with more water, and the table column is 'Days to germinate'. What does a larger number in that column mean?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A food scientist predicted that apple slices turn brown more slowly when dipped in stronger lemon juice.

| Lemon juice strength (% juice in water) | Time until slices browned (min) |
|---|---|
| 0 | 12 |
| 25 | 25 |
| 50 | 41 |
| 100 | 60 |

Do the results support the prediction?`,
        options: [
          r`Yes; the time until browning rose as the juice got stronger.`,
          r`No; the time until browning rose as the juice got stronger.`,
          r`Yes; the slices browned fastest in the 100% lemon juice.`,
          r`No; the slices browned slowest in plain water with no juice.`,
        ],
        correctAnswer: 0,
        explanation: r`Browning more slowly means more minutes before the slices brown, so the prediction expects the times to rise with juice strength, and they rose from 12 to 60 min. Answering No because the time rose reads more minutes as faster browning. The 100% juice gave the longest time, so slices there browned slowest, and plain water gave the shortest time, so slices there browned fastest.`,
      },
      {
        question: r`Students timed how long a toy car took to travel 2 m with different numbers of batteries. One student claims that each added battery made the car faster.

| Number of batteries | Time to travel 2 m (s) |
|---|---|
| 1 | 8 |
| 2 | 5 |
| 3 | 3 |
| 4 | 3 |

Do the data support the claim?`,
        options: [
          r`Yes; the travel time fell each time a battery was added.`,
          r`No; the travel time rose each time a battery was added.`,
          r`No; the travel time did not change from 3 to 4 batteries.`,
          r`Yes; the travel time was the longest with only 1 battery.`,
        ],
        correctAnswer: 2,
        explanation: r`Faster means fewer seconds for the same 2 m, so each added battery should lower the time. The time fell from 8 s to 5 s to 3 s but stayed at 3 s with the fourth battery, so the fourth battery did not make the car faster and the claim fails. The time did not fall at every step or rise at any step, and the long time with 1 battery fits the claim instead of proving all of it.`,
      },
    ],
  },
  [r`A hypothesis says, 'As X increases, Y increases.' What does it predict, and which results contradict it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A baker hypothesizes that as the amount of yeast in a dough increases, the dough rises higher in 1 hour.

| Yeast (g) | 2 | 4 | 6 | 8 | 10 |
|---|---|---|---|---|---|
| Rise in 1 hour (cm) | 3 | 5 | 7 | 7 | 6 |

Over which range of yeast amounts does every step go against the hypothesis?`,
        options: [
          r`From 2 g to 6 g`,
          r`From 2 g to 4 g`,
          r`From 4 g to 8 g`,
          r`From 6 g to 10 g`,
        ],
        correctAnswer: 3,
        explanation: r`The hypothesis predicts a higher rise with every added gram of yeast. From 6 g to 8 g the rise stayed at 7 cm, and from 8 g to 10 g it fell to 6 cm, so both steps go against the prediction. From 2 g to 6 g the rise climbed from 3 cm to 7 cm, which fits the hypothesis, so the ranges from 2 g to 4 g and from 2 g to 6 g go against it nowhere, and the range from 4 g to 8 g includes the step from 4 g to 6 g, which fits it.`,
      },
      {
        question: r`A student dropped a paper helicopter from 2 m in a room kept at four different humidity levels and timed each fall.

| Relative humidity (%) | 30 | 50 | 70 | 90 |
|---|---|---|---|---|
| Fall time (s) | 2.41 | 2.40 | 2.42 | 2.41 |

These results contradict which of the following hypotheses?`,
        options: [
          r`As the humidity increases, the fall time increases.`,
          r`The humidity has no effect on the fall time.`,
          r`The fall time depends on the length of the wings.`,
          r`The fall time is about 2.4 s at each humidity level.`,
        ],
        correctAnswer: 0,
        explanation: r`An "as humidity increases, fall time increases" hypothesis predicts longer times at higher humidity, but the times stayed within 0.02 s of each other, and staying flat is not a rise. Those flat times are exactly what a "no effect" hypothesis and an "about 2.4 s at each level" statement predict. Wing length was never changed, so the results do not test it.`,
      },
    ],
  },
  [r`A hypothesis says, 'X has no effect on Y.' Which results contradict it, and do swing times of 2.00 s and 2.01 s count as a change?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A coach hypothesized that the brand of running shoe has no effect on a sprinter's 100 m time. The same sprinter ran three trials in each brand.

| Brand | Trial 1 (s) | Trial 2 (s) | Trial 3 (s) |
|---|---|---|---|
| X | 13.4 | 13.6 | 13.5 |
| Y | 13.5 | 13.4 | 13.6 |
| Z | 13.6 | 13.5 | 13.4 |

Which statement best evaluates the hypothesis?`,
        options: [
          r`Contradicted; the times were not equal in every trial.`,
          r`Supported; each brand's trials fell in the same narrow range.`,
          r`Contradicted; Brand X beat Brand Y in the first trial.`,
          r`Supported; Brand Y gave the fastest time in every trial.`,
        ],
        correctAnswer: 1,
        explanation: r`Every brand ran from 13.4 s to 13.6 s, so the trials overlap completely and the averages are equal, which is what "no effect" predicts. Repeated trials never match exactly, so unequal times are scatter, not an effect. One trial where Brand X beat Brand Y is outweighed by other trials going the other way, and Brand Y was not fastest in every trial.`,
      },
      {
        question: r`A student played music at four volumes near trays of 100 radish seeds each, kept in the same conditions otherwise. A graph shows volume (decibels) on the x-axis and the percent of seeds that sprouted on the y-axis, with four points: (0, 82), (40, 81), (60, 83) and (80, 82). The student concludes that music at 60 decibels raised sprouting, because 83% was the highest value. Which evaluation of the conclusion is best?`,
        options: [
          r`Supported; the highest value was recorded at 60 decibels.`,
          r`Supported; sprouting at 80 decibels beat that at 40.`,
          r`Not supported; the values differ by only about 1 percent.`,
          r`Not supported; sprouting fell steadily as volume rose.`,
        ],
        correctAnswer: 2,
        explanation: r`The four values sit within 2 points of each other, 81% to 83%, which is ordinary scatter between trays, so the data show no clear effect of volume. Picking out the highest point or one pair of points reads scatter as an effect. Sprouting did not fall steadily; it went 82, 81, 83, 82.`,
      },
    ],
  },
  [r`A hypothesis says, 'Y depends only on X.' What kind of result contradicts it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student hypothesizes that how far a paper airplane glides depends only on the angle at which it is thrown. The same airplane was thrown twice at each angle.

| Trial | Throw angle | Distance (m) |
|---|---|---|
| 1 | 10° | 6.2 |
| 2 | 20° | 7.8 |
| 3 | 10° | 6.1 |
| 4 | 20° | 7.9 |

Do the results contradict the hypothesis?`,
        options: [
          r`Yes; the two angles gave clearly different distances.`,
          r`Yes; Trials 1 and 3 differed by 0.1 m at the same angle.`,
          r`No; the plane flew about 6 m at both of the angles tested.`,
          r`No; each angle gave about the same distance on both tries.`,
        ],
        correctAnswer: 3,
        explanation: r`"Only" is broken when the same angle gives clearly different distances, and here each angle repeated its distance within 0.1 m, so nothing contradicts the hypothesis. Different distances at different angles fit it, since angle is supposed to matter. A 0.1 m gap between two throws is scatter, and the plane flew about 8 m, not 6 m, at 20°.`,
      },
      {
        question: r`A student hypothesizes that how long a candle burns depends only on its height.

| Candle | Height (cm) | Wax | Burn time (h) |
|---|---|---|---|
| 1 | 10 | Paraffin | 4.0 |
| 2 | 10 | Beeswax | 5.5 |
| 3 | 15 | Paraffin | 6.0 |

Which statement about the results is correct?`,
        options: [
          r`Candles 1 and 3 contradict it, since their heights differ.`,
          r`Candles 1 and 2 contradict it, since their heights match.`,
          r`Candles 2 and 3 contradict it, since both burned over 5 h.`,
          r`No pair contradicts it, since taller candles burned longer.`,
        ],
        correctAnswer: 1,
        explanation: r`Candles 1 and 2 have the same 10 cm height but burned 4.0 h and 5.5 h, so something besides height (the wax) matters, which breaks "only". Candles of different heights burning for different times fit the hypothesis. Taller candles burning longer is true for the paraffin pair, but it does not rescue the hypothesis from the same-height pair.`,
      },
    ],
  },
  [r`A hypothesis links two variables, and one choice reports a result about a third variable (minutes to boil, when the hypothesis is about boiling temperature). Does that result support or contradict it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A gardener hypothesizes that the amount of fertilizer given to a tomato plant affects how many tomatoes it produces.

| Fertilizer per week (g) | Mean tomatoes per plant |
|---|---|
| 0 | 12 |
| 5 | 18 |
| 10 | 23 |

The gardener then made four more observations. Which one tests the hypothesis?`,
        options: [
          r`Plants given 15 g of fertilizer made 27 tomatoes each.`,
          r`Plants given 15 g of fertilizer grew 20 cm taller.`,
          r`Plants given 5 g of fertilizer had darker green leaves.`,
          r`Plants given 10 g of fertilizer flowered a week sooner.`,
        ],
        correctAnswer: 0,
        explanation: r`The hypothesis links fertilizer to the number of tomatoes, so only a result that reports tomato counts can test it, and 27 tomatoes at 15 g extends the rising trend. Plant height, leaf color and flowering date are other variables the hypothesis never mentions. Those results neither support nor weaken it, however interesting they are.`,
      },
      {
        question: r`A student hypothesizes that caffeine raises heart rate. Adult volunteers drank coffee with different amounts of caffeine, and their heart rates were measured 30 minutes later.

| Caffeine (mg) | Mean heart rate (beats/min) |
|---|---|
| 0 | 68 |
| 100 | 74 |
| 200 | 81 |

Which statement about a possible new result is NOT correct?`,
        options: [
          r`A rate of 88 beats/min after 300 mg would support it.`,
          r`A rate of 68 beats/min after 300 mg would weaken it.`,
          r`Feeling more alert after 200 mg would not test it.`,
          r`Sleeping less after 200 mg would weaken it.`,
        ],
        correctAnswer: 3,
        explanation: r`Sleep is a variable the hypothesis never mentions, so a result about sleep neither supports nor weakens it, which makes the claim that it would weaken the hypothesis the incorrect statement. A higher rate at 300 mg continues the rise and supports it, while a rate back at the no-caffeine value of 68 would weaken it. Alertness is also a different variable, so saying it does not test the hypothesis is correct.`,
      },
    ],
  },
  [r`The stem asks, 'Which conclusion is supported by the results?' What four faults let you reject a choice at once?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Students timed snails of one species crawling for 10 minutes at four air temperatures.

| Air temperature (°C) | 10 | 15 | 20 | 25 |
|---|---|---|---|---|
| Distance crawled in 10 min (cm) | 12 | 19 | 26 | 33 |

A student concludes that a snail of this species will crawl about 40 cm in 10 minutes at 30°C. Why is this conclusion not supported?`,
        options: [
          r`It misstates the trend shown in the table.`,
          r`It speaks about a different species of snail.`,
          r`It goes beyond the range of temperatures tested.`,
          r`It relies on an absolute word such as "always".`,
        ],
        correctAnswer: 2,
        explanation: r`No trial was run above 25°C, so a value at 30°C leaves the tested range, even though it follows the pattern. The conclusion keeps the trend's direction (distance rises with temperature), stays with the same species and uses no absolute word, so the other three faults do not apply.`,
      },
      {
        question: r`Students mixed one kind of yeast with warm water and different amounts of sugar. A graph shows sugar added (g) on the x-axis and the volume of gas made in 10 minutes (mL) on the y-axis, with five points joined by straight lines: (1, 6), (2, 14), (3, 22), (4, 22) and (5, 22). Which conclusion is supported by the results?`,
        options: [
          r`Gas volume stopped rising once the sugar reached 3 g.`,
          r`Gas volume rose with every added gram of sugar.`,
          r`All yeast mixtures make no more than 22 mL of gas.`,
          r`With 6 g of sugar, the gas volume would fall below 22 mL.`,
        ],
        correctAnswer: 0,
        explanation: r`The volume climbed to 22 mL at 3 g and stayed at 22 mL at 4 g and 5 g, so it stopped rising within the tested range. Saying it rose with every gram misstates the trend. "All yeast mixtures" changes the subject and uses an absolute word, and 6 g lies outside the tested range.`,
      },
    ],
  },
  [r`One choice says only 'mass was greater at 600 lux than at 200 lux'; another says 'mass increased with every increase in light'. Why is the modest one often right?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A baker measured how much one bread dough rose in 1 hour at five temperatures.

| Temperature (°C) | 20 | 25 | 30 | 35 | 40 |
|---|---|---|---|---|---|
| Rise in 1 hour (cm) | 2.0 | 3.5 | 4.6 | 4.1 | 1.8 |

A student claims that the dough's best rising temperature must be exactly 30°C. Which response is best?`,
        options: [
          r`Agree; 30°C gave the largest rise of the five temperatures.`,
          r`Disagree; the best value may lie between 25°C and 35°C.`,
          r`Disagree; the rise was greatest at 35°C, not at 30°C.`,
          r`Agree; the rise fell on both sides of 30°C in the table.`,
        ],
        correctAnswer: 1,
        explanation: r`30°C is only the best tested value; with no trials at 28°C or 32°C, the true best temperature could lie anywhere between the neighbors, 25°C and 35°C. The largest tested rise and the drop on both sides are true facts, but they do not make the peak exact. The rise at 35°C (4.1 cm) was smaller than at 30°C.`,
      },
      {
        question: r`A middle school compared two reading programs with 30 students each, all from Grade 7, over one semester.

| Program | Students | Mean gain in reading score (points) |
|---|---|---|
| A | 30 | 12 |
| B | 30 | 9 |

Which conclusion is best supported?`,
        options: [
          r`Program A raises reading scores for students of every age.`,
          r`Program A will always beat Program B by at least 3 points.`,
          r`Program A proves itself to be the best reading program.`,
          r`In this study, Program A's group gained more than B's.`,
        ],
        correctAnswer: 3,
        explanation: r`The safe conclusion only compares the two measured groups: 12 points against 9 points. "Every age" goes beyond the Grade 7 students tested, "always ... at least 3 points" turns one result into a rule, and "best reading program" compares A with programs never tested. The modest statement is the only one the data fully back.`,
      },
    ],
  },
  [r`Every trial in a study was run at 25°C, and only plant height was recorded. What can the results not show?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student timed how long identical ice cubes took to melt on plates of four metals. Every trial was run in the same room at 22°C.

| Plate metal | Time to melt (min) |
|---|---|
| Aluminum | 6 |
| Copper | 5 |
| Steel | 11 |
| Iron | 9 |

Do the results show how room temperature affects melting time?`,
        options: [
          r`Yes; melting time changed from one metal to another.`,
          r`No; the copper plate melted the ice the fastest.`,
          r`No; every trial was run at the same room temperature.`,
          r`Yes; every trial was run at the same room temperature.`,
        ],
        correctAnswer: 2,
        explanation: r`Room temperature was held at 22°C, and a study can only show the effect of something it changed, so it cannot judge room temperature. The melting times did change, but because the metal changed. Copper being fastest is a result about metals, and the constant temperature is the reason for No, not for Yes.`,
      },
      {
        question: r`Researchers grew one wheat variety in plots given three amounts of nitrogen. The only measurement recorded was the mass of grain harvested from each plot.

| Nitrogen added per plot (g) | Grain harvested per plot (kg) |
|---|---|
| 0 | 21 |
| 500 | 34 |
| 1,000 | 40 |

Which question can these results NOT answer?`,
        options: [
          r`Did more nitrogen go with more grain harvested per plot?`,
          r`Did adding nitrogen change the protein content of the grain?`,
          r`Was more grain harvested with 1,000 g than with 500 g?`,
          r`Did the harvest rise less from 500 g to 1,000 g than from 0 g?`,
        ],
        correctAnswer: 1,
        explanation: r`Protein content was never measured, so the results cannot say anything about it. The grain masses answer the other three: more nitrogen went with more grain, 40 kg beat 34 kg, and the rise from 500 g to 1,000 g (6 kg) was smaller than the rise from 0 g to 500 g (13 kg).`,
      },
    ],
  },
  [r`Researchers only counted lakes and found that lakes with more motorboats had fewer frogs. What kind of conclusion is justified?`]: {
    kind: 'concept',
    more: [
      {
        question: r`City records show that neighborhoods with more street lights had fewer car break-ins last year.

| Street lights per block | Car break-ins per 1,000 residents |
|---|---|
| 0 to 2 | 14 |
| 3 to 5 | 9 |
| 6 or more | 5 |

Which follow-up study could best show that street lights cause fewer break-ins?`,
        options: [
          r`Compare break-in records from 50 more neighborhoods.`,
          r`Survey residents on whether they feel safer at night.`,
          r`Count the street lights again in the same neighborhoods.`,
          r`Add lights to some matched streets but not to others.`,
        ],
        correctAnswer: 3,
        explanation: r`Adding lights to some streets and not to matched others changes one factor while keeping the rest alike, which is a controlled experiment and the only way to show cause. More records only repeat the association and cannot rule out a third factor such as wealthier neighborhoods having both. A survey of feelings and a recount of lights measure nothing about cause.`,
      },
      {
        question: r`A survey of 420 high school students asked how many days a week they eat breakfast and recorded their scores on a math test.

| Breakfast (days per week) | 0 to 2 | 3 to 5 | 6 to 7 |
|---|---|---|---|
| Mean test score | 71 | 76 | 82 |

A student says the survey proves that eating breakfast raises test scores. Which response is best?`,
        options: [
          r`The survey shows a link but cannot show that one causes the other.`,
          r`The survey proves it, since scores rose with each breakfast level.`,
          r`The survey shows no link, since both were only self-reported.`,
          r`The survey proves it, since more than 400 students took part.`,
        ],
        correctAnswer: 0,
        explanation: r`A survey only observes, so it shows that more breakfast went with higher scores, an association. A third factor, such as more sleep or a steadier home routine, could raise both, so cause is not shown. A steady rise and a large sample make the link clearer but do not turn it into cause, and the scores plainly do rise with breakfast, so "no link" is wrong.`,
      },
    ],
  },
  [r`A question asks for 'another explanation' of a pattern found in records. What must the right choice do, and what two traps sit beside it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A survey of 400 adults found that people who keep more houseplants report lower stress.

| Houseplants owned | 0 | 1 to 3 | 4 or more |
|---|---|---|---|
| Mean stress rating (1 to 10) | 6.8 | 5.9 | 4.7 |

A reporter concludes that houseplants lower stress. Which of the following, if true, would offer another explanation for the survey results?`,
        options: [
          r`People under less stress have more time to care for plants.`,
          r`Adults with more houseplants reported lower stress ratings.`,
          r`Houseplants clean indoor air, which may help people relax.`,
          r`Stress was rated from 1 to 10 instead of from 1 to 5.`,
        ],
        correctAnswer: 0,
        explanation: r`If calmer people are the ones with time to keep many plants, the cause runs backward: low stress leads to more plants, not the other way round. Repeating that plant owners reported lower stress restates the finding. Cleaner air is a reason the reporter could be right, and the rating scale does not explain the pattern.`,
      },
      {
        question: r`First-aid records from 30 beach days show that days with more ice cream sold also had more sunburn cases.

| Ice cream cones sold that day | Under 200 | 200 to 400 | Over 400 |
|---|---|---|---|
| Mean sunburn cases that day | 3 | 7 | 12 |

A lifeguard concludes that eating ice cream somehow raises sunburn risk. Which of the following is NOT another explanation for the records?`,
        options: [
          r`Hot, sunny days bring more ice cream buyers and more sun.`,
          r`Crowded days bring more people to buy cones or to burn.`,
          r`Sunburn cases were highest on the days with the most cones sold.`,
          r`Sunburned visitors may buy ice cream to help cool down.`,
        ],
        correctAnswer: 2,
        explanation: r`Saying sunburn was highest on the days with the most cones sold only restates the pattern, so it explains nothing. Hot, sunny weather and large crowds are third factors that raise both counts, and sunburned visitors buying cones to cool down is a cause running backward. Those three are real alternative explanations.`,
      },
    ],
  },
  [r`'Suppose a later trial showed...' asks whether a new finding supports or weakens a hypothesis. How do you decide?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student hypothesizes that a species of moth is drawn to lamps by their ultraviolet (UV) light, not by their visible light. Each lamp was left on for 1 hour in the same field.

| Lamp | Light given off | Moths caught in 1 h |
|---|---|---|
| 1 | UV and visible | 48 |
| 2 | Visible only | 6 |

Suppose a later trial finds that a lamp giving off only UV light caught 45 moths in 1 hour. This new finding:`,
        options: [
          r`weakens the hypothesis, because the lamp gave off no visible light.`,
          r`supports the hypothesis, because the visible-only lamp drew 6 moths.`,
          r`weakens the hypothesis, because it drew fewer moths than Lamp 1.`,
          r`supports the hypothesis, because UV alone drew about as many moths.`,
        ],
        correctAnswer: 3,
        explanation: r`The hypothesis predicts that UV light alone should draw most of the moths, and 45 is close to the 48 caught with both kinds of light, so the finding supports it. Citing the 6 moths at Lamp 2 answers from the original table and ignores the new trial. A gap of 3 moths is scatter, and the absence of visible light is exactly what makes the result useful, not a weakness.`,
      },
      {
        question: r`A student hypothesizes that earthworms come to the surface after rain because the soil fills with water, not because of the sound of raindrops.

| Plot treatment | Worms at the surface in 1 h |
|---|---|
| Soaked from below by buried pipes (silent) | 30 |
| Left dry and silent | 2 |

Which new finding would most weaken the hypothesis?`,
        options: [
          r`Plots soaked from below a second time brought up 29 worms.`,
          r`Dry plots played a recording of rain brought up 25 worms.`,
          r`Dry plots left silent a second time brought up only 3 worms.`,
          r`Plots soaked from below during real rain brought up 34 worms.`,
        ],
        correctAnswer: 1,
        explanation: r`The hypothesis predicts few worms in dry soil whatever the sound, so 25 worms in dry plots with only a rain recording shows that sound can bring worms up and weakens it. A second soaking with 29 worms and a second silent dry plot with 3 worms repeat the original results. Soaked plots in real rain bringing up 34 worms fits the hypothesis too.`,
      },
    ],
  },
  [r`The stem gives a rule, such as 'a good insulator lets less than 5 units of heat through per minute' or 'absorbs more than 50 times its own mass'. How do you test a row against it?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A snack counts as low sodium if one serving has 140 mg of sodium or less.

| Snack | Sodium per package (mg) | Servings per package |
|---|---|---|
| Crackers | 420 | 3 |
| Pretzels | 600 | 4 |
| Chips | 450 | 5 |
| Popcorn | 260 | 2 |

A student claims that the pretzels are low sodium. Is the claim correct?`,
        options: [
          r`No; one serving holds 150 mg, which is more than 140 mg.`,
          r`Yes; one serving holds 150 mg, which is close to 140 mg.`,
          r`No; the package holds 600 mg, the most of any snack.`,
          r`Yes; the 600 mg is split across 4 servings per package.`,
        ],
        correctAnswer: 0,
        explanation: r`The rule is per serving, so divide first: 600 ÷ 4 = 150 mg, which is more than the 140 mg limit. Being close to the limit does not meet it. The package total is not the test, and splitting 600 mg into 4 servings is the right first step but still gives 150 mg per serving.`,
      },
      {
        question: r`A stream is safe for wading if its current moves slower than 0.5 m/s. Students timed a float on four streams for 10 seconds each.

| Stream | Distance the float traveled in 10 s (m) |
|---|---|
| J | 3 |
| K | 6 |
| L | 8 |
| M | 4 |

A student claims that Stream K is safe for wading. Is the claim correct?`,
        options: [
          r`Yes; the float moved 6 m, which is less than 10 m.`,
          r`Yes; Stream K's current was slower than Stream L's current.`,
          r`No; the float moved 0.6 m each second, faster than 0.5 m/s.`,
          r`No; the float moved 6 m, which is more than 0.5 m.`,
        ],
        correctAnswer: 2,
        explanation: r`The rule is a speed, so divide distance by time: 6 m ÷ 10 s = 0.6 m/s, which is faster than the 0.5 m/s limit. Comparing 6 m with 10 m mixes a distance with the time, and comparing 6 m with 0.5 m compares a distance with a speed. Being slower than Stream L is not the test the rule sets.`,
      },
      {
        question: r`A battery passes a quality test if its voltage drops by less than 0.2 V after 1 hour of use.

| Battery | Starting voltage (V) | Voltage after 1 h (V) |
|---|---|---|
| U | 1.60 | 1.35 |
| V | 1.55 | 1.30 |
| W | 1.60 | 1.45 |
| X | 1.50 | 1.25 |

A technician claims that Battery W passes the test. Is the claim correct?`,
        options: [
          r`No; it ended at 1.45 V, which is below its 1.60 V start.`,
          r`No; its voltage drop of 0.15 V is more than zero.`,
          r`Yes; its voltage dropped by 0.15 V, less than 0.2 V.`,
          r`Yes; it ended at 1.45 V, which is above 0.2 V.`,
        ],
        correctAnswer: 2,
        explanation: r`The test is about the drop, so subtract: 1.60 − 1.45 = 0.15 V, which is less than the 0.2 V limit, so W passes. Every battery ends below its start, and the rule allows some drop, so neither of those is a reason to fail it. Comparing the final 1.45 V with 0.2 V uses the wrong quantity.`,
      },
      {
        question: r`A veterinarian considers a dog overweight if its mass is more than 1.2 times its ideal mass.

| Dog | Ideal mass (kg) | Actual mass (kg) |
|---|---|---|
| 1 | 10 | 13 |
| 2 | 30 | 33 |
| 3 | 25 | 28 |
| 4 | 40 | 45 |

A student claims that Dog 3 is overweight. Is the claim correct?`,
        options: [
          r`Yes; Dog 3 is 3 kg above its ideal mass of 25 kg.`,
          r`Yes; Dog 3 has the greatest mass of the four dogs.`,
          r`No; Dog 3 has the smallest ideal mass of the dogs.`,
          r`No; its limit is 30 kg, and it weighs only 28 kg.`,
        ],
        correctAnswer: 3,
        explanation: r`Multiply first: 1.2 × 25 kg = 30 kg, and 28 kg is not more than 30 kg, so Dog 3 is not overweight. Being 3 kg above the ideal mass is true but is not the test. Dog 4 (45 kg) has the greatest mass and Dog 1 (10 kg) has the smallest ideal mass, so those choices misread the table.`,
      },
      {
        question: r`A sports drink is labeled low sugar if it contains less than 60 g of sugar per liter. Students tested 500 mL bottles of four drinks.

| Drink | Sugar in a 500 mL bottle (g) |
|---|---|
| S | 20 |
| T | 35 |
| U | 50 |
| V | 28 |

A student claims that Drink T is low sugar. Is the claim correct?`,
        options: [
          r`Yes; it holds 35 g, which is less than 60 g.`,
          r`No; it holds 70 g per liter, which is not under 60.`,
          r`Yes; it holds less sugar than Drink U, the sweetest.`,
          r`No; it holds 35 g, over half of the 60 g limit.`,
        ],
        correctAnswer: 1,
        explanation: r`The rule is per liter but the bottles hold 500 mL, so double: 35 g × 2 = 70 g per liter, which is not less than 60 g. Comparing 35 g with 60 g skips the unit conversion. Holding less than Drink U compares rows instead of using the cutoff, and being over half the limit is not part of the rule.`,
      },
      {
        question: r`A tree species is called fast-growing if its height after 5 years is more than 4 times its height at planting.

| Species | Height at planting (cm) | Height after 5 years (cm) |
|---|---|---|
| Oak | 50 | 180 |
| Poplar | 40 | 220 |
| Pine | 30 | 110 |
| Maple | 60 | 230 |

A student claims that the maple is fast-growing. Is the claim correct?`,
        options: [
          r`No; 4 times 60 cm is 240 cm, and the maple reached 230 cm.`,
          r`Yes; the maple was the tallest of the four after 5 years.`,
          r`Yes; the maple's 230 cm is more than 4 times 50 cm.`,
          r`No; the maple grew 170 cm, less than the poplar's 180 cm.`,
        ],
        correctAnswer: 0,
        explanation: r`Multiply the maple's own planting height: 4 × 60 = 240 cm, and 230 cm is not more than 240 cm, so the maple is not fast-growing. Being the tallest compares rows instead of applying the rule, and using 50 cm takes the oak's planting height. The maple did grow less than the poplar, but that comparison is not the test.`,
      },
    ],
  },
  [r`A student claims Alloy S is both denser than Alloy R and has a higher melting point. When is a claim joined by 'and' or 'both' supported?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student tested two jacket fabrics.

| Fabric | Time to dry after soaking (min) | Warmth rating (1 to 10) |
|---|---|---|
| M | 40 | 7 |
| N | 65 | 5 |

The student claims that Fabric M both dries faster and is warmer than Fabric N. Do the data support the claim?`,
        options: [
          r`No; M took fewer minutes to dry than N did.`,
          r`Yes; M dried in less time and had the higher warmth rating.`,
          r`No; M was rated warmer but took longer to dry than N.`,
          r`Yes; M took more minutes to dry and was rated warmer.`,
        ],
        correctAnswer: 1,
        explanation: r`Check each part: drying faster means fewer minutes, and 40 min is less than 65 min, so part one is true; 7 is higher than 5, so part two is true. Both parts hold, so the claim is supported. Treating fewer minutes as slower drying leads to a wrong No, and M did not take more minutes or longer to dry.`,
      },
      {
        question: r`A chemist timed the same reaction with Catalyst P and with Catalyst Q in two experiments.

| Experiment | Temperature (°C) | Time with P (s) | Time with Q (s) |
|---|---|---|---|
| 1 | 20 | 90 | 60 |
| 2 | 40 | 45 | 50 |

The chemist claims that in both experiments, the reaction finished sooner with Catalyst Q than with Catalyst P. Do the results support the claim?`,
        options: [
          r`Yes; with Q the reaction took 30 s less in Experiment 1.`,
          r`No; with Q the reaction took longer in Experiment 1.`,
          r`Yes; both reactions finished faster in Experiment 2.`,
          r`No; with Q the reaction took longer in Experiment 2.`,
        ],
        correctAnswer: 3,
        explanation: r`Check each experiment: in Experiment 1, Q took 60 s against 90 s, so Q was sooner, but in Experiment 2, Q took 50 s against 45 s, so Q was slower. The claim fails because it holds in only one experiment. The 30 s gain in Experiment 1 covers half the claim, faster reactions at 40°C do not compare the catalysts, and Q was sooner, not slower, in Experiment 1.`,
      },
    ],
  },
  [r`A claim names an amount: 'more than twice as great' or 'cut in half each time the length doubled'. How do you test it?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A student measured the rate of a reaction at four temperatures.

| Temperature (°C) | 20 | 30 | 40 | 50 |
|---|---|---|---|---|
| Reaction rate (units) | 8 | 13 | 19 | 25 |

The student claims that the rate at 50°C was at least three times the rate at 20°C. Do the data support the claim?`,
        options: [
          r`No; the rate rose by only 6 units from 40°C to 50°C.`,
          r`No; the rate at 30°C was less than double that at 20°C.`,
          r`Yes; 3 times 8 is 24, and the rate at 50°C was 25.`,
          r`Yes; the rate rose at every step from 20°C to 50°C.`,
        ],
        correctAnswer: 2,
        explanation: r`Three times the 20°C rate is 3 × 8 = 24, and 25 is at least 24, so the claim is supported. The size of the last step and the 30°C row do not test a claim about 50°C against 20°C. A rate that rose at every step shows the direction, not the amount the claim names.`,
      },
      {
        question: r`A student placed lead sheets of different thicknesses in front of a radiation source and counted the radiation that got through in 1 minute.

| Lead thickness (mm) | 1 | 2 | 4 | 8 |
|---|---|---|---|---|
| Counts per minute | 800 | 450 | 200 | 110 |

The student claims that each time the thickness doubled, the count was cut at least in half. Do the data support the claim?`,
        options: [
          r`No; from 1 mm to 2 mm the count fell only from 800 to 450.`,
          r`Yes; from 2 mm to 4 mm the count fell from 450 to 200.`,
          r`Yes; the count fell every time the thickness was doubled.`,
          r`No; from 2 mm to 4 mm the count fell by less than half.`,
        ],
        correctAnswer: 0,
        explanation: r`Half of 800 is 400, and the count at 2 mm was 450, more than 400, so the first doubling did not cut the count in half and the claim fails. (The doubling from 4 mm to 8 mm also falls short: 110 is more than 100.) The drop from 450 to 200 is more than half, so it passes, and a count that merely fell is not the same as halving.`,
      },
      {
        question: r`A farmer grew corn in three fields that were the same except for fertilizer.

| Fertilizer | None | G | H |
|---|---|---|---|
| Yield per row (kg) | 40 | 58 | 65 |

The farmer claims that the yield with Fertilizer G was more than 50% greater than the yield with no fertilizer. Do the data support the claim?`,
        options: [
          r`Yes; the yield with G was 18 kg greater than with none.`,
          r`Yes; 58 kg is more than 50 kg, so the gain beat 50%.`,
          r`No; the yield with G was lower than with Fertilizer H.`,
          r`No; a 50% gain needs 60 kg, and G gave only 58 kg.`,
        ],
        correctAnswer: 3,
        explanation: r`A 50% gain on 40 kg is 20 kg, so the yield had to pass 60 kg, and 58 kg falls short. An 18 kg gain is real but is only 45% of 40 kg. Comparing 58 kg with 50 kg mistakes the percent for a mass, and Fertilizer H is not part of the claim.`,
      },
      {
        question: r`A student heated 1 L of water on the same burner with and without a lid on the pot.

| Trial | Lid | Time to boil (min) |
|---|---|---|
| 1 | No | 15 |
| 2 | Yes | 9 |

The student claims that with the lid, the water took less than two-thirds of the time it took without the lid. Do the data support the claim?`,
        options: [
          r`No; with the lid, the water still took 9 minutes to boil.`,
          r`Yes; two-thirds of 15 min is 10 min, and 9 min is less.`,
          r`No; the lid saved only 6 minutes, less than two-thirds.`,
          r`Yes; the water boiled sooner with the lid than without.`,
        ],
        correctAnswer: 1,
        explanation: r`Two-thirds of 15 min is 10 min, and 9 min is less than 10 min, so the claim is supported. Comparing the 6 minutes saved with "two-thirds" mixes up the time saved with the time taken. Boiling sooner gives only the direction, and 9 minutes alone says nothing until it is compared with 10 minutes.`,
      },
      {
        question: r`A student measured the power from groups of identical solar panels at noon.

| Number of panels | 1 | 2 | 3 | 4 | 8 |
|---|---|---|---|---|---|
| Power (W) | 50 | 100 | 150 | 190 | 380 |

The student claims that each time the number of panels doubled, the power doubled. Do the data support the claim?`,
        options: [
          r`Yes; from 4 to 8 panels the power rose from 190 W to 380 W.`,
          r`Yes; the power rose by about 50 W with each added panel.`,
          r`No; from 2 to 4 panels the power rose from 100 W to only 190 W.`,
          r`No; from 3 to 4 panels the power rose by only 40 W.`,
        ],
        correctAnswer: 2,
        explanation: r`The doublings are 1 to 2, 2 to 4 and 4 to 8 panels. From 2 to 4, doubling 100 W would give 200 W, but the power was only 190 W, so the claim fails. The 4-to-8 doubling passes but covers only one step, 3 to 4 panels is not a doubling, and a steady gain per panel is not what the claim says.`,
      },
      {
        question: r`A student timed a reaction at three concentrations of an enzyme.

| Enzyme concentration (units) | 1 | 2 | 4 |
|---|---|---|---|
| Reaction time (s) | 80 | 38 | 21 |

The student claims that each time the enzyme concentration doubled, the reaction time was cut by more than half. Do the data support the claim?`,
        options: [
          r`No; from 2 to 4 units the time fell from 38 s to only 21 s.`,
          r`Yes; from 1 to 2 units the time fell from 80 s to 38 s.`,
          r`Yes; the reaction time fell each time the enzyme doubled.`,
          r`No; from 1 to 2 units the time fell by more than 40 s.`,
        ],
        correctAnswer: 0,
        explanation: r`Half of 38 s is 19 s, so cutting the time by more than half from 2 to 4 units needed a time below 19 s, and 21 s falls short. The first doubling passes (38 s is below 40 s), but it is only one of the two doublings. A time that merely fell is a weaker claim, and a drop of more than 40 s agrees with the claim, so it cannot be a reason for No.`,
      },
    ],
  },
}
