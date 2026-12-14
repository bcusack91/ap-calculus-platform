import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-science-evaluating-hypotheses-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`A Science question gives a claim, a table and four choices: two begin 'Yes' and two begin 'No'. What are the four steps of the method?`]: {
    question: r`A student grew bean seedlings under lamps for 14 days and predicted that the seedlings would grow taller with more hours of light each day.

| Light per day (h) | Mean height after 14 days (cm) |
|---|---|
| 4 | 6 |
| 8 | 11 |
| 12 | 15 |
| 16 | 15 |
| 20 | 12 |

Do the results support the student's prediction?`,
    options: [
      r`Yes; mean height was greater at 12 h than at 4 h.`,
      r`No; mean height was greater at 12 h than at 4 h.`,
      r`No; mean height was lower at 20 h than at 12 h.`,
      r`Yes; mean height was greatest at 12 h and 16 h.`,
    ],
    correctAnswer: 2,
    explanation: r`The prediction says height should rise with every added hour of light, so every row must be checked. Height rose to 15 cm, stayed there at 16 h and fell to 12 cm at 20 h, so the verdict is No, and the drop from 12 h to 20 h is the true reason. The rise from 4 h to 12 h agrees with the prediction, so it cannot be a reason for No, and a Yes ignores the last rows of the table.`,
  },
  [r`Two choices give the same true reason, 'the time to dissolve fell as the temperature rose', one after 'Yes' and one after 'No'. How do you choose?`]: {
    question: r`A student hypothesized that warmer pond water holds less dissolved oxygen. Samples of the same pond water were brought to four temperatures.

| Water temperature (°C) | Dissolved oxygen (mg/L) |
|---|---|
| 10 | 11 |
| 15 | 10 |
| 20 | 9 |
| 25 | 8 |

Do the results support the hypothesis?`,
    options: [
      r`Yes; dissolved oxygen fell as the water temperature rose.`,
      r`No; dissolved oxygen fell as the water temperature rose.`,
      r`Yes; dissolved oxygen rose as the water temperature rose.`,
      r`No; dissolved oxygen rose as the water temperature rose.`,
    ],
    correctAnswer: 0,
    explanation: r`"Holds less oxygen when warmer" predicts that oxygen falls as temperature rises, and it fell from 11 to 8 mg/L, so the verdict is Yes with that reason. The No choice with the same true fact treats a fall as if it went against the hypothesis, when a fall is exactly what it predicts. The two choices saying oxygen rose misread the table.`,
  },
  [r`A claim says seeds sprout 'sooner' with more water, and the table column is 'Days to germinate'. What does a larger number in that column mean?`]: {
    question: r`A student predicted that a larger fan blade would cool a cup of hot cocoa more quickly. Each cup started at 70°C and was timed until it reached 40°C.

| Fan blade diameter (cm) | Time to cool to 40°C (min) |
|---|---|
| 10 | 18 |
| 20 | 13 |
| 30 | 9 |

Do the results support the prediction?`,
    options: [
      r`No; the time to cool fell as the blade diameter rose.`,
      r`Yes; the time to cool rose as the blade diameter rose.`,
      r`No; the cocoa cooled slowest with the 30 cm blade.`,
      r`Yes; the time to cool fell as the blade diameter rose.`,
    ],
    correctAnswer: 3,
    explanation: r`Cooling more quickly means fewer minutes, so the prediction expects the times to fall as the blade gets larger, and they fell from 18 to 13 to 9 min. Answering No because the time fell reads fewer minutes as slower cooling. The 30 cm blade gave the shortest time, so it cooled the cocoa fastest, not slowest, and the times did not rise.`,
  },
  [r`A hypothesis says, 'As X increases, Y increases.' What does it predict, and which results contradict it?`]: {
    question: r`A student hypothesizes that as the mass of a toy truck increases, the distance it rolls before stopping on carpet increases. Each truck is pushed off the same ramp, and the planned masses are 100 g, 200 g and 300 g. Which set of stopping distances would contradict the hypothesis?`,
    options: [
      r`100 g: 40 cm; 200 g: 52 cm; 300 g: 61 cm`,
      r`100 g: 40 cm; 200 g: 40 cm; 300 g: 40 cm`,
      r`100 g: 31 cm; 200 g: 45 cm; 300 g: 72 cm`,
      r`100 g: 22 cm; 200 g: 37 cm; 300 g: 49 cm`,
    ],
    correctAnswer: 1,
    explanation: r`The hypothesis predicts a longer distance at each greater mass, so distances that stay at 40 cm while the mass triples contradict it: no rise is not a rise. The other three sets all rise with mass, whether quickly, slowly or by growing amounts, so each fits the hypothesis. The size of the rise does not matter, only its direction.`,
  },
  [r`A hypothesis says, 'X has no effect on Y.' Which results contradict it, and do swing times of 2.00 s and 2.01 s count as a change?`]: {
    question: r`A student hypothesized that the shape of a container has no effect on how long 500 mL of water takes to freeze. Three trials were run for each shape in the same freezer.

| Container | Trial 1 (min) | Trial 2 (min) | Trial 3 (min) |
|---|---|---|---|
| Round cup | 142 | 138 | 145 |
| Square cup | 140 | 144 | 139 |
| Shallow tray | 61 | 58 | 63 |

Which statement best evaluates the hypothesis?`,
    options: [
      r`Contradicted; the tray froze far faster than either cup.`,
      r`Supported; the round and square cup times overlap closely.`,
      r`Contradicted; the round and square cup times were not equal.`,
      r`Supported; every container froze in less than three hours.`,
    ],
    correctAnswer: 0,
    explanation: r`"No effect" predicts about the same freezing time for every shape, and the tray took about 60 min while both cups took about 140 min, a clear change. The round and square cups do overlap, but that covers only two of the three shapes. Their small differences are trial-to-trial scatter, not an effect, and freezing within three hours says nothing about whether shape mattered.`,
  },
  [r`A hypothesis says, 'Y depends only on X.' What kind of result contradicts it?`]: {
    question: r`A florist hypothesizes that the number of days cut tulips last in a vase depends only on the temperature of the room. Tulips in plain water gave these results.

| Room temperature (°C) | Vase life (days) |
|---|---|
| 15 | 12 |
| 20 | 9 |
| 25 | 6 |

Which additional result would contradict the hypothesis?`,
    options: [
      r`At 30°C, tulips in plain water lasted only 4 days.`,
      r`At 15°C, tulips in plain water again lasted 12 days.`,
      r`At 20°C, tulips with sugar in the water lasted 13 days.`,
      r`At 10°C, tulips in plain water lasted 14 days or more.`,
    ],
    correctAnswer: 2,
    explanation: r`If temperature were the only factor, tulips at 20°C would always last about 9 days. Lasting 13 days at the same 20°C once sugar was added shows that something else matters too, which breaks "only". Fewer days at 30°C and more days at 10°C follow the temperature trend, and a repeat of 12 days at 15°C matches the first result, so all three fit the hypothesis.`,
  },
  [r`A hypothesis links two variables, and one choice reports a result about a third variable (minutes to boil, when the hypothesis is about boiling temperature). Does that result support or contradict it?`]: {
    question: r`A student hypothesizes that wind speed affects how quickly a wet towel dries. Identical wet towels were hung in front of a fan.

| Wind speed (m/s) | Time to dry (min) |
|---|---|
| 0 | 95 |
| 2 | 70 |
| 4 | 48 |

The student then made four more observations. Which one would neither support nor weaken the hypothesis?`,
    options: [
      r`A towel in a 6 m/s wind dried in about 30 minutes.`,
      r`A towel in a 4 m/s wind dried in about 95 minutes.`,
      r`A towel in a 2 m/s wind again dried in 70 minutes.`,
      r`A thicker towel held more water than the thin ones.`,
    ],
    correctAnswer: 3,
    explanation: r`The hypothesis is about wind speed and drying time, and how much water a thicker towel holds reports neither one, so it cannot test the hypothesis. A 30-minute drying time at 6 m/s extends the trend and a repeat of 70 minutes at 2 m/s confirms it, so both support it. A 95-minute time at 4 m/s, the same as with no wind, would weaken it.`,
  },
  [r`The stem asks, 'Which conclusion is supported by the results?' What four faults let you reject a choice at once?`]: {
    question: r`Students grew one variety of tomato with four daily amounts of water and weighed the ripe fruit.

| Water per day (mL) | 100 | 200 | 300 | 400 |
|---|---|---|---|---|
| Mean fruit mass (g) | 48 | 75 | 96 | 97 |

Which conclusion is supported by the results?`,
    options: [
      r`Fruit mass rose by a large amount with each added 100 mL.`,
      r`For this variety, fruit at 300 mL outweighed fruit at 100 mL.`,
      r`Every tomato variety makes heavier fruit with 300 mL or more.`,
      r`At 500 mL, this variety's fruit would weigh at least 97 g.`,
    ],
    correctAnswer: 1,
    explanation: r`Comparing two rows, 96 g against 48 g, is safely true, so that conclusion is supported. The mass rose only 1 g from 300 to 400 mL, so "a large amount with each added 100 mL" misstates the trend. "Every tomato variety" changes the subject and uses an absolute word, and nothing was measured at 500 mL, so that choice leaves the tested range.`,
  },
  [r`One choice says only 'mass was greater at 600 lux than at 200 lux'; another says 'mass increased with every increase in light'. Why is the modest one often right?`]: {
    question: r`An ecologist counted fireflies flashing in one meadow on evenings with different air temperatures. A graph shows air temperature (°C) on the x-axis and fireflies counted per hour on the y-axis, with five points joined by straight lines: (14, 3), (18, 11), (22, 19), (26, 12) and (30, 4). Which conclusion is best supported?`,
    options: [
      r`Fireflies in this meadow are most active at exactly 22°C.`,
      r`Firefly counts rose with every rise in the air temperature.`,
      r`No fireflies flash in this meadow when it is below 14°C.`,
      r`Of the temperatures tested, 22°C had the most fireflies.`,
    ],
    correctAnswer: 3,
    explanation: r`The highest point is 19 fireflies at 22°C, so 22°C is the best tested temperature, which is all the data can safely show. "Exactly 22°C" claims too much, since the true peak could lie anywhere between 18°C and 26°C. Counts fell after 22°C, so they did not rise with every rise, and no evening below 14°C was observed.`,
  },
  [r`Every trial in a study was run at 25°C, and only plant height was recorded. What can the results not show?`]: {
    question: r`An engineering class built three bridge models from the same balsa wood, each 40 cm long, using three truss designs. The only measurement was the load each model held before breaking.

| Design | Length (cm) | Wood | Load held (N) |
|---|---|---|---|
| A | 40 | Balsa | 32 |
| B | 40 | Balsa | 45 |
| C | 40 | Balsa | 27 |

Which conclusion can these results support?`,
    options: [
      r`Design B held more load than the other two designs.`,
      r`Shorter models of each design would hold more load.`,
      r`Design B was also the lightest of the three models.`,
      r`Pine models would hold more load than balsa models.`,
    ],
    correctAnswer: 0,
    explanation: r`Design was the only thing that changed and load was the thing measured, so comparing loads across designs is supported: 45 N beats 32 N and 27 N. Length and wood type were held constant, so the results cannot show their effects. The models were never weighed, so no conclusion about which was lightest is supported.`,
  },
  [r`Researchers only counted lakes and found that lakes with more motorboats had fewer frogs. What kind of conclusion is justified?`]: {
    question: r`A health survey asked 1,200 adults how many hours they usually sleep each night and how many colds they had in the past year.

| Usual sleep per night (h) | Mean colds in past year |
|---|---|
| 5 | 3.4 |
| 6 | 2.6 |
| 7 | 1.9 |
| 8 | 1.5 |

Which conclusion is justified by the survey?`,
    options: [
      r`Sleeping 8 hours a night keeps adults from catching colds.`,
      r`Getting more sleep causes adults to catch fewer colds.`,
      r`Adults who slept more tended to report fewer colds.`,
      r`Hours of sleep and number of colds were not related.`,
    ],
    correctAnswer: 2,
    explanation: r`The survey only recorded what adults reported, so it shows an association: more sleep went with fewer colds. Claiming that more sleep causes fewer colds, or that 8 hours keeps colds away, needs a controlled experiment, since a third factor such as stress could affect both. Saying the two were not related contradicts the steady fall from 3.4 to 1.5 colds.`,
  },
  [r`A question asks for 'another explanation' of a pattern found in records. What must the right choice do, and what two traps sit beside it?`]: {
    question: r`Records from 12 schools were grouped by the number of snack vending machines in each school.

| Vending machines | Absences per student per year |
|---|---|
| 0 to 2 | 6 |
| 3 to 5 | 8 |
| 6 to 8 | 11 |

A principal concludes that snacks from the machines make students sick. Which of the following, if true, would offer another explanation for the records?`,
    options: [
      r`Schools with more vending machines had more absences per student.`,
      r`Schools with more machines are larger, and illness spreads faster.`,
      r`Sugary snacks can weaken the body's defenses against illness.`,
      r`Absences were counted per student rather than per school.`,
    ],
    correctAnswer: 1,
    explanation: r`School size is a third factor: larger schools have more machines and also more crowding, so absences could rise with the number of machines without the snacks causing anything. Repeating that schools with more machines had more absences restates the finding. Snacks weakening the body is a reason the principal could be right, and how absences were counted does not explain the pattern.`,
  },
  [r`'Suppose a later trial showed...' asks whether a new finding supports or weakens a hypothesis. How do you decide?`]: {
    question: r`A student hypothesizes that the leaves of a houseplant turn yellow because of poor drainage in the pot, not because of low light. Two groups of 20 plants were set by a bright window.

| Group | Pot drainage | Light | Plants with yellow leaves (of 20) |
|---|---|---|---|
| 1 | Poor | Bright | 17 |
| 2 | Good | Bright | 2 |

Suppose a later trial finds that 16 of 20 plants in well-draining pots in a dim corner grew yellow leaves. This new finding:`,
    options: [
      r`supports the hypothesis, because Group 1 had 17 yellow plants.`,
      r`weakens the hypothesis, because good drainage did not stop yellowing.`,
      r`supports the hypothesis, because the dim plants had good drainage.`,
      r`weakens the hypothesis, because Group 2 had only 2 yellow plants.`,
    ],
    correctAnswer: 1,
    explanation: r`The hypothesis predicts green leaves whenever drainage is good, but the new plants had good drainage and still yellowed in dim light, so low light can also cause yellowing and the hypothesis is weakened. The choices that cite Group 1 or Group 2 answer from the original table and ignore the new trial. Good drainage in the new trial is the reason the result is a problem, not support.`,
  },
  [r`The stem gives a rule, such as 'a good insulator lets less than 5 units of heat through per minute' or 'absorbs more than 50 times its own mass'. How do you test a row against it?`]: {
    question: r`A sunscreen is labeled water resistant if it keeps at least 80% of its protection rating after 40 minutes in water.

| Sunscreen | Rating before water | Rating after 40 min in water |
|---|---|---|
| P | 30 | 27 |
| Q | 40 | 30 |
| R | 50 | 42 |
| S | 20 | 15 |

A student claims that Sunscreen R is water resistant. Is the claim correct?`,
    options: [
      r`No; R lost 8 points, more than either P or S lost.`,
      r`No; R kept a rating of 42, which is less than 80.`,
      r`Yes; R had the highest rating after the water test.`,
      r`Yes; R kept 84% of its rating, which is at least 80%.`,
    ],
    correctAnswer: 3,
    explanation: r`The rule is a ratio, so divide first: 42 ÷ 50 = 0.84, or 84%, which meets the 80% cutoff. Comparing 42 with 80 treats the percent as a rating. Losing more points than P or S and having the highest final rating both compare R with other rows, which is not the test the rule sets.`,
  },
  [r`A student claims Alloy S is both denser than Alloy R and has a higher melting point. When is a claim joined by 'and' or 'both' supported?`]: {
    question: r`Students tested Fertilizer F on bean plants in two studies, one in a greenhouse and one outdoors.

| Study | Mean height, no fertilizer (cm) | Mean height, Fertilizer F (cm) |
|---|---|---|
| 1 (greenhouse) | 24 | 31 |
| 2 (outdoors) | 22 | 21 |

A student claims that Fertilizer F increased mean plant height in both studies. Do the results support the claim?`,
    options: [
      r`No; in Study 2 the plants given F were not taller.`,
      r`Yes; in Study 1 the plants given F were 7 cm taller.`,
      r`Yes; plants given F averaged 26 cm over both studies.`,
      r`No; in Study 1 the plants given F were not taller.`,
    ],
    correctAnswer: 0,
    explanation: r`Check each study: in Study 1, 31 cm beats 24 cm, but in Study 2, 21 cm is less than 22 cm, so the claim about both studies fails. The 7 cm gain in Study 1 is true but covers only half the claim. Pooling the studies into one 26 cm average hides the study where F did not help, and in Study 1 the plants given F were taller.`,
  },
  [r`A claim names an amount: 'more than twice as great' or 'cut in half each time the length doubled'. How do you test it?`]: {
    question: r`A student launched a ball from a spring launcher at four compressions and measured how far it flew.

| Spring compression (cm) | 2 | 3 | 4 | 8 |
|---|---|---|---|---|
| Distance flown (cm) | 50 | 80 | 110 | 230 |

The student claims that each time the compression doubled, the distance more than doubled. Do the data support the claim?`,
    options: [
      r`No; from 2 cm to 3 cm the distance rose by only 30 cm.`,
      r`No; from 4 cm to 8 cm the distance rose by only 120 cm.`,
      r`Yes; from 2 to 4 cm and 4 to 8 cm it more than doubled.`,
      r`Yes; the distance rose every time the compression rose.`,
    ],
    correctAnswer: 2,
    explanation: r`The doublings are 2 cm to 4 cm (50 to 110, more than 100) and 4 cm to 8 cm (110 to 230, more than 220), so the claim holds both times. Going from 2 cm to 3 cm is not a doubling, so it does not test the claim. A rise of 120 cm from 110 cm is more than double, and a distance that merely rose is a weaker claim than "more than doubled".`,
  },
}
