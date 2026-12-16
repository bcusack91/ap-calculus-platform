/**
 * Exit-quiz pool for the ACT Science lesson "Evaluating Hypotheses & Conclusions"
 * (yes/no plus reason, results that support or contradict a hypothesis, choosing the
 * justified conclusion, what the data do not show, new-information questions, two-part
 * and numeric claims), written from the 3-part lesson and tagged by exam-yield tier
 * (see ../lesson-built.ts).
 */
import { makeLessonExitQuiz, type LessonExitItem } from '../lesson-built'

export const EXIT_POOL: LessonExitItem[] = [
  // ───────────────────────── Part 1: Do the Data Support the Claim? ─────────────────────────
  {
    question: `A student hypothesized, "The mass of a pendulum's bob has no effect on the time it takes to complete one swing." She kept the string length at 1.0 m and recorded the results below.

| Bob mass (g) | Time per swing (s) |
|---|---|
| 50 | 2.01 |
| 100 | 2.00 |
| 200 | 2.01 |
| 400 | 2.00 |

Do the results support her hypothesis?`,
    options: [
      `No, because the swing time did not rise as the bob mass increased`,
      `Yes, because the swing time stayed about the same at every mass`,
      `No, because the swing times were not exactly equal in every trial`,
      `Yes, because the swing time rose steadily as the mass increased`,
    ],
    correctAnswer: 1,
    explanation: `A "no effect" hypothesis predicts that the time stays about the same as mass changes, and the times stayed within 0.01 s of 2.00 s while the mass grew eightfold. A time that did not rise is exactly what the hypothesis predicts, so treating that as a failure misreads the claim. Differences of 0.01 s are ordinary measurement variation, and the times did not rise steadily.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `A chemist hypothesized that Reaction T runs faster when more of Catalyst M is added. She timed how long each mixture took to turn cloudy, which marks the end of the reaction.

| Catalyst M (g) | Time to turn cloudy (s) |
|---|---|
| 0.5 | 38 |
| 1.0 | 52 |
| 2.0 | 75 |

What is the best response to these results?`,
    options: [
      `Accept the hypothesis, since more catalyst gave the larger number of seconds`,
      `Accept the hypothesis, since all three mixtures did eventually turn cloudy`,
      `Discard the results, since they disagree with the chemist's prediction`,
      `Revise or reject it, since more catalyst made the reaction take longer`,
    ],
    correctAnswer: 3,
    explanation: `A longer time to turn cloudy means a slower reaction, so adding more catalyst slowed Reaction T, the opposite of the prediction; the hypothesis must be revised or rejected. Reading the larger number of seconds as "faster" reverses the measure. Every mixture reacting says nothing about speed, and data are never discarded just because they contradict a prediction.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A student hypothesized that the height a ball bounces depends only on the height from which it is dropped. Her results are shown below.

| Trial | Drop height (cm) | Ball | Bounce height (cm) |
|---|---|---|---|
| 1 | 100 | Rubber | 72 |
| 2 | 150 | Rubber | 108 |
| 3 | 150 | Tennis | 81 |
| 4 | 200 | Tennis | 110 |

Which two trials, taken together, contradict the hypothesis?`,
    options: [`Trials 2 and 3`, `Trials 1 and 2`, `Trials 3 and 4`, `Trials 1 and 4`],
    correctAnswer: 0,
    explanation: `Trials 2 and 3 used the same 150 cm drop height but gave different bounce heights, so something besides drop height (the type of ball) matters, which breaks the word "only." Each of the other pairs compares different drop heights that gave different bounces, which is consistent with drop height mattering, as the hypothesis already claims.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A student hypothesizes, "As the salt content of soil increases, the height of bean plants decreases." Which finding would neither support nor weaken this hypothesis?`,
    options: [
      `Beans in saltier soil grew shorter than beans in less salty soil`,
      `Beans in saltier soil grew taller than beans in less salty soil`,
      `Beans in sandy soil grew more leaves than beans in clay soil`,
      `Beans in the saltiest soil were the shortest of all the beans`,
    ],
    correctAnswer: 2,
    explanation: `The hypothesis is about salt and plant height, so a finding about soil texture and leaf number does not test it either way. Shorter beans in saltier soil, including the saltiest soil producing the shortest beans, is the predicted pattern and supports the hypothesis. Taller beans in saltier soil is the opposite pattern and weakens it.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A microbiologist grew one bacterial strain in broth at five pH levels for 24 hours.

| pH | Cells (millions per mL) |
|---|---|
| 4 | 12 |
| 5 | 30 |
| 6 | 55 |
| 7 | 48 |
| 8 | 20 |

A student concludes that growth increases as pH increases from 4 to 8. Is this conclusion supported?`,
    options: [
      `Yes; growth rose from 12 to 55 between pH 4 and pH 6`,
      `Yes; growth at pH 8 was greater than growth at pH 4`,
      `No; growth fell from 55 to 20 between pH 6 and pH 8`,
      `No; growth was lowest of all at pH 4, the most acidic`,
    ],
    correctAnswer: 2,
    explanation: `The cell count peaked at pH 6 and then dropped to 48 and 20, so growth did not increase across the whole range. The rise from pH 4 to pH 6 is real but covers only part of the data, and comparing only the two ends hides the drop in between. The lowest count at pH 4 is a true fact, but it fits a rising trend rather than refuting one, so it gives the wrong reason for rejecting the claim.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `A student predicted that a candle burns longer under a larger glass jar. She lit identical candles and covered each with a jar.

| Jar volume (mL) | Burn time (s) |
|---|---|
| 250 | 9 |
| 500 | 18 |
| 1,000 | 37 |

Do the results support the prediction?`,
    options: [
      `No; the burn time rose as the jar volume rose.`,
      `Yes; the burn time fell as the jar volume rose.`,
      `No; the burn time fell as the jar volume rose.`,
      `Yes; the burn time rose as the jar volume rose.`,
    ],
    correctAnswer: 3,
    explanation: `"Burns longer" predicts larger burn times under larger jars, and the times rose from 9 s to 18 s to 37 s, so the prediction is supported. The two choices that say the burn time fell misread the table. Answering No because the time rose treats a longer burn as a shorter one.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `A student hypothesizes that tomato plants grow taller in soil mixed with compost than in soil without compost. Which of the following results would support this hypothesis?`,
    options: [
      `Plants with compost averaged 40 cm; plants without it averaged 31 cm.`,
      `Plants with compost averaged 31 cm; plants without it averaged 40 cm.`,
      `Plants with compost averaged 35 cm; plants without it averaged 35 cm.`,
      `Plants with compost had darker leaves than the plants without it had.`,
    ],
    correctAnswer: 0,
    explanation: `The hypothesis predicts greater height with compost, and 40 cm against 31 cm is that pattern. The reversed heights contradict the hypothesis, and equal heights show no effect. Leaf color is a different variable from height, so it neither supports nor contradicts a hypothesis about how tall the plants grow.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A student predicted that winding more coils of wire around an iron nail makes the nail a weaker electromagnet. She counted how many paper clips each nail lifted.

| Number of coils | Paper clips lifted |
|---|---|
| 10 | 3 |
| 20 | 7 |
| 30 | 10 |
| 40 | 14 |

Do the results support the prediction?`,
    options: [
      `Yes; the number of clips lifted fell as coils were added.`,
      `Yes; the number of clips lifted rose as coils were added.`,
      `No; the number of clips lifted rose as coils were added.`,
      `No; the number of clips lifted fell as coils were added.`,
    ],
    correctAnswer: 2,
    explanation: `A weaker magnet would lift fewer clips, so the prediction expects the count to fall as coils are added. The count rose from 3 to 14, the opposite, so the answer is No for that reason. Saying Yes because the count rose forgets what "weaker" predicts, and the two choices that say the count fell misread the table.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `A student left open dishes of water in closed rooms for 24 hours.

| Trial | Dish diameter (cm) | Air temperature (°C) | Water lost (mL) |
|---|---|---|---|
| 1 | 6 | 20 | 10 |
| 2 | 12 | 20 | 38 |
| 3 | 6 | 30 | 19 |
| 4 | 12 | 30 | 72 |

Which two trials, compared with each other, best support the hypothesis that raising the air temperature increases the amount of water lost from a dish?`,
    options: [`Trials 1 and 2`, `Trials 1 and 3`, `Trials 1 and 4`, `Trials 2 and 3`],
    correctAnswer: 1,
    explanation: `Trials 1 and 3 used the same 6 cm dish, so the rise in water lost from 10 mL to 19 mL goes with the change in temperature alone. Trials 1 and 2 were at the same temperature, so they say nothing about it. In Trials 1 and 4 and in Trials 2 and 3, the dish size changed along with the temperature, so the difference in water lost cannot be tied to temperature.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Small disks cut from a leaf sink in water at first and float once they have made enough oxygen by photosynthesis, so a shorter float time means faster photosynthesis. A student hypothesized that raising the light intensity speeds up photosynthesis only up to a point, beyond which more light makes no difference.

| Light intensity (units) | Time for disks to float (min) |
|---|---|
| 100 | 22 |
| 200 | 14 |
| 300 | 9 |
| 400 | 9 |
| 500 | 9 |

Do the results support the hypothesis?`,
    options: [
      `Yes; float time fell up to 300 units and then stayed at 9 min.`,
      `Yes; float time kept falling across the whole range of light.`,
      `No; float time fell as the light rose from 100 to 300 units.`,
      `No; float time never rose as the light intensity was increased.`,
    ],
    correctAnswer: 0,
    explanation: `The hypothesis predicts that photosynthesis speeds up (float time falls) and then stops changing. The times fell from 22 to 9 min by 300 units and stayed at 9 min after that, which is that pattern. The fall from 100 to 300 units agrees with the hypothesis, so it is not a reason for No, and the hypothesis never expects float time to rise. Float time did not keep falling after 300 units.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `A student hypothesized that the brand of battery has no effect on how long a flashlight stays lit. She ran three trials with each brand in the same flashlight.

| Brand | Trial 1 (h) | Trial 2 (h) | Trial 3 (h) |
|---|---|---|---|
| X | 5.1 | 4.8 | 5.3 |
| Y | 5.0 | 5.2 | 4.9 |

Are the results consistent with her hypothesis?`,
    options: [
      `No; Brand X had the longest single trial, at 5.3 hours.`,
      `No; the six trials did not all last exactly the same time.`,
      `Yes; every Brand Y trial outlasted every Brand X trial.`,
      `Yes; the two brands gave times in the same narrow range.`,
    ],
    correctAnswer: 3,
    explanation: `Brand X ran from 4.8 to 5.3 h and Brand Y from 4.9 to 5.2 h, with nearly equal averages (about 5.1 h and 5.0 h), so the brands do not differ by more than the trial-to-trial scatter. One longest trial does not show a brand effect when the same brand also had the shortest trial. Repeated trials never match exactly, and Brand Y did not outlast Brand X in every trial.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A student hypothesized that the solubility of Salt Z in water increases with temperature at all temperatures from 0°C to 100°C. She measured the mass of Salt Z that dissolved in 100 mL of water.

| Temperature (°C) | 20 | 40 | 60 | 80 |
|---|---|---|---|---|
| Salt Z dissolved (g) | 30 | 44 | 61 | 75 |

Which statement best evaluates the hypothesis in light of these data?`,
    options: [
      `It is fully confirmed, because solubility rose at every tested step.`,
      `It is contradicted, because solubility rose by unequal amounts.`,
      `It is supported from 20°C to 80°C but untested outside that range.`,
      `It is contradicted, because no trial was run at 0°C or at 100°C.`,
    ],
    correctAnswer: 2,
    explanation: `Solubility rose at every step from 20°C to 80°C, which agrees with the hypothesis there, but nothing was measured from 0°C to 20°C or from 80°C to 100°C, so the claim about "all temperatures" is only partly tested. Calling it fully confirmed ignores the untested ends. Unequal increases are still increases, and a missing trial leaves a claim untested, not contradicted.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },

  // ───────────────────────── Part 2: Choosing the Conclusion the Results Justify ─────────────────────────
  {
    question: `A gardener sprayed a new insecticide on 50 rose bushes and left 50 other rose bushes unsprayed. Aphids on the sprayed bushes dropped by 90%, while aphids on the unsprayed bushes did not change; no other plants or insects were studied. Which conclusion is best supported?`,
    options: [
      `The spray reduced aphids on the roses tested`,
      `The spray removes aphids from every kind of plant`,
      `The spray kills every insect that feeds on roses`,
      `The spray has no effect on insects besides aphids`,
    ],
    correctAnswer: 0,
    explanation: `The evidence covers only aphids on roses, so the supported conclusion is limited to the rose bushes that were tested. Extending the result to every kind of plant or every rose-feeding insect overgeneralizes beyond the evidence. Claiming no effect on other insects is also unsupported, because no other insects were studied at all.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Data from 40 towns show that towns with more fire trucks also have more fires each year. A council member concludes that fire trucks cause fires. Which alternative explanation best accounts for the data?`,
    options: [
      `Fire trucks are usually sent out to fires within minutes`,
      `Larger towns have both more buildings to burn and more trucks`,
      `Fires are recorded more carefully than truck purchases`,
      `Some towns share their fire trucks with neighboring towns`,
    ],
    correctAnswer: 1,
    explanation: `Town size is a third factor: a larger town has more buildings that can catch fire and also buys more trucks, so the two rise together without one causing the other. How quickly trucks respond does not explain why towns with more trucks have more fires. Record-keeping differences do not create a shared rise, and sharing trucks between towns would blur the pattern rather than explain it.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `A student grew pea plants in one greenhouse kept at 22 °C, giving them 8, 12, or 16 hours of lamp light per day, and found that the plants given more hours of light grew taller. Do the results show how temperature affects pea plant growth?`,
    options: [
      `Yes, because every plant was kept at 22 °C`,
      `No, because temperature was not varied`,
      `Yes, because plant height differed by group`,
      `No, because the plants grew in a greenhouse`,
    ],
    correctAnswer: 1,
    explanation: `Every plant grew at 22 °C, so temperature was a constant, and a study cannot show the effect of a variable it never changed. Keeping all plants at one temperature is exactly why temperature cannot be evaluated. Height differed among the groups because the hours of light changed, not the temperature, and growing plants in a greenhouse is not itself what prevents the conclusion.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A student hung loads from a spring and measured its stretch: 1 N stretched it 2.0 cm, 2 N stretched it 4.0 cm, and 3 N stretched it 6.0 cm. She concluded that a 20 N load is certain to stretch the spring exactly 40 cm. Which evaluation of this conclusion is best?`,
    options: [
      `It is supported, because the stretch doubled when the load doubled`,
      `It overreaches, because no load above 3 N was tested`,
      `It contradicts the data, because the stretch grew by less each time`,
      `It is supported, because 20 N lies between two tested loads`,
    ],
    correctAnswer: 1,
    explanation: `The steady 2 cm per newton pattern holds only from 1 to 3 N, and stating an exact, certain value at 20 N goes far beyond the tested range; the spring could bend permanently or stop stretching evenly. The doubling is real within the data, but it cannot make an untested value certain. The stretch grew by the same 2.0 cm each time, not by less, and 20 N lies outside the tested loads rather than between two of them.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A survey of 500 dog owners found that dogs taken on more walks per week had fewer joint problems. A student concludes that walking prevents joint problems in dogs. Which statement, if true, offers an alternative explanation for the survey's finding?`,
    options: [
      `Dogs that walk more often show fewer joint problems in the survey`,
      `Walking strengthens the muscles that support a dog's joints`,
      `Dogs with healthy joints are better able to go on more walks`,
      `Owners reported walks per week rather than walks per day`,
    ],
    correctAnswer: 2,
    explanation: `If healthy joints let dogs walk more, the cause runs backward, and walking need not prevent anything; a survey cannot rule this out. Restating that walking and joint health go together repeats the finding rather than explaining it another way. Strengthened muscles is a mechanism for the student's own conclusion, and the time unit for counting walks has no bearing on cause.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Researchers measured the chirp rate of one cricket species at four air temperatures.

| Air temperature (°C) | 15 | 20 | 25 | 30 |
|---|---|---|---|---|
| Chirps per minute | 62 | 95 | 128 | 161 |

Which conclusion stays within the scope of this study?`,
    options: [
      `All cricket species chirp faster as the air temperature rises from 15°C to 30°C`,
      `For this species, chirp rate will keep rising as the air warms above 30°C`,
      `For this species, chirp rate fell as air temperature rose from 15°C to 30°C`,
      `For this species, chirp rate rose as air temperature rose from 15°C to 30°C`,
    ],
    correctAnswer: 3,
    explanation: `The table shows chirp rate climbing from 62 to 161 per minute across the tested range for this one species, so that conclusion stays inside the data. Only one species was studied, so a claim about all crickets overreaches even within the tested temperatures, and nothing above 30°C was measured, so predicting the rise continues there goes beyond the data. Saying chirp rate fell reverses the trend.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Students measured the mass of Compound Q that dissolved in 100 mL of water at four temperatures.

| Water temperature (°C) | 10 | 30 | 50 | 70 |
|---|---|---|---|---|
| Compound Q dissolved (g) | 15 | 24 | 36 | 52 |

Which conclusion is supported by the results?`,
    options: [
      `Less Compound Q dissolved as the water temperature was raised.`,
      `Compound Q does not dissolve in water that is colder than 10°C.`,
      `More Compound Q dissolved at the higher temperatures tested.`,
      `All solid compounds dissolve better in warm water than in cold.`,
    ],
    correctAnswer: 2,
    explanation: `The mass dissolved rose from 15 g to 52 g as temperature rose from 10°C to 70°C, so more dissolved at the higher tested temperatures. Saying less dissolved reverses the trend. Nothing was measured below 10°C, and only Compound Q was studied, so the claims about colder water and about all solid compounds go beyond the data.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `A student grew 30 bean plants under red light and 30 bean plants under blue light for 4 weeks. The only measurement recorded was the height of each plant. Which of the following questions can the results answer?`,
    options: [
      `Did the beans grow taller under red light or under blue light?`,
      `Did the beans make more seeds under red light or under blue light?`,
      `Would the beans grow taller under green light than under red light?`,
      `Did the beans grow greener leaves under red light or under blue light?`,
    ],
    correctAnswer: 0,
    explanation: `Height was measured for plants under the two light colors, so the results can compare height under red and blue light. Seeds and leaf color were never measured, so the results say nothing about them. Green light was not one of the conditions, so a question about it lies outside what was tested.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The activity of an enzyme was measured at five pH values and at no others.

| pH | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|
| Activity (units) | 12 | 30 | 41 | 28 | 10 |

Which conclusion about this enzyme over the range from pH 5 to pH 9 is best supported by the results?`,
    options: [
      `The enzyme is most active at a pH of exactly 7.0.`,
      `The enzyme has no activity at any pH lower than 5.`,
      `The enzyme becomes more active as pH rises from 5 to 9.`,
      `The enzyme is most active somewhere between pH 6 and pH 8.`,
    ],
    correctAnswer: 3,
    explanation: `Activity rose to 41 units at pH 7 and was lower at pH 6 and pH 8 on either side, so the peak lies somewhere between pH 6 and pH 8. Because no values such as 6.5 or 7.5 were tested, "exactly 7.0" claims more than the data show: pH 7 is only the best tested value. Nothing below pH 5 was measured, and activity fell after pH 7, so it did not rise across the whole range.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Study 1: Researchers sampled 30 ponds and found that ponds with more nitrate in the water had more algae.

Study 2: The researchers filled 10 identical tanks with the same pond water, added nitrate to 5 of them, and kept all 10 in the same light and at the same temperature. After 2 weeks, the 5 tanks with added nitrate had about 3 times as much algae as the other 5.

Which conclusion is supported by Study 2 but not by Study 1 alone?`,
    options: [
      `Adding nitrate to the water caused more algae to grow.`,
      `Ponds that had more nitrate tended to have more algae.`,
      `A large amount of algae causes nitrate levels to rise.`,
      `Nitrate is the only factor that controls algae growth.`,
    ],
    correctAnswer: 0,
    explanation: `In Study 2 the researchers changed only the nitrate and kept everything else the same, so the extra algae can be tied to the nitrate: that is evidence of cause. Study 1 only observed ponds, so by itself it shows only that high-nitrate ponds tended to have more algae, and cannot rule out a third factor or a backward cause. Neither study shows algae raising nitrate, and neither tested any other factor, so "only" is unsupported.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A student placed 100 g of dry sand under a heat lamp at three distances.

| Lamp distance (cm) | Temperature rise in 10 min (°C) |
|---|---|
| 20 | 12 |
| 40 | 6 |
| 60 | 4 |

The student then wrote three statements:

I. The temperature rise was smaller when the lamp was farther away.
II. A larger mass of sand would warm more slowly under the lamp.
III. With the lamp 100 cm away, the sand's temperature would not rise.

Which of the statements is supported by the results?`,
    options: [`I only`, `II only`, `I and II only`, `I and III only`],
    correctAnswer: 0,
    explanation: `Statement I matches the table: the rise fell from 12°C to 6°C to 4°C as the distance grew. Statement II cannot be judged, because every trial used 100 g of sand, so mass never changed. Statement III is about a distance beyond anything tested, and the trend (a smaller but still positive rise) does not show the rise reaching zero.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },

  // ───────────────────────── Part 3: New Information and Two-Part Claims ─────────────────────────
  {
    question: `A gardener hypothesizes that her tomato plants are wilting because the soil is too dry, not because the air is too hot. Suppose that she waters the wilted plants and, with the air temperature unchanged at 34°C, they stand upright again within 2 hours. This finding:`,
    options: [
      `weakens the hypothesis, because the air was still at 34°C.`,
      `weakens the hypothesis, because the plants stood up quickly.`,
      `supports the hypothesis, because the plants wilted in hot air.`,
      `supports the hypothesis, because water alone revived the plants.`,
    ],
    correctAnswer: 3,
    explanation: `If dry soil is the cause, adding water should end the wilting even when the heat stays the same, and it did, so the finding supports the hypothesis. The unchanged 34°C air is what rules out heat, so it does not weaken her idea, and a quick recovery is what the hypothesis expects. That the plants wilted in hot air is the original observation, which fits either cause.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A solution is acidic if its pH is less than 7.

| Solution | pH |
|---|---|
| W | 3.1 |
| X | 6.8 |
| Y | 7.4 |
| Z | 9.0 |

A student claims that Solution Y is acidic. Is the claim correct?`,
    options: [
      `Yes; its pH of 7.4 is very close to 7.`,
      `No; its pH of 7.4 is greater than 7.`,
      `Yes; its pH is less than Solution Z's.`,
      `No; its pH is greater than Solution Z's.`,
    ],
    correctAnswer: 1,
    explanation: `The rule says acidic means a pH below 7, and 7.4 is above 7, so Solution Y is not acidic. Being close to 7 does not meet the rule, and having a lower pH than Solution Z compares Y with the wrong thing: the cutoff is 7, not another solution. Solution Y's pH is less than Solution Z's, not greater.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `A biologist measured adult birds of two species.

| Species | Mean wingspan (cm) | Mean mass (g) |
|---|---|---|
| G | 24 | 30 |
| H | 31 | 22 |

A student claims that Species H has both a larger wingspan and a greater mass than Species G. Do the data support this claim?`,
    options: [
      `No; Species H has the larger wingspan but the smaller mass.`,
      `No; Species H has the smaller wingspan and the smaller mass.`,
      `Yes; Species H has the larger wingspan and the larger mass.`,
      `Yes; Species H has a wingspan 7 cm larger than Species G's.`,
    ],
    correctAnswer: 0,
    explanation: `Species H has the larger wingspan (31 cm against 24 cm) but the smaller mass (22 g against 30 g), so the second half of the claim is false and the claim is not supported. Citing only the 7 cm wingspan difference checks half of the claim. The choices that give H the smaller wingspan or the larger mass misread the table.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `A biologist hypothesizes that fish in Lake N are dying because of low dissolved oxygen in the water.

| Month | Dissolved oxygen (mg/L) | Dead fish counted |
|---|---|---|
| May | 9 | 2 |
| June | 7 | 5 |
| July | 4 | 40 |
| August | 3 | 65 |

Suppose that in September the dissolved oxygen was 9 mg/L and 70 dead fish were counted. The September result would:`,
    options: [
      `support the hypothesis, because the most fish died in September.`,
      `support the hypothesis, because oxygen and deaths both went up.`,
      `weaken the hypothesis, because deaths stayed high with oxygen high.`,
      `weaken the hypothesis, because oxygen was lower than it was in May.`,
    ],
    correctAnswer: 2,
    explanation: `The hypothesis predicts few deaths when oxygen is high, as in May (9 mg/L, 2 dead fish). In September oxygen was back to 9 mg/L but 70 fish died, so something other than low oxygen must be killing fish, which weakens the hypothesis. A high death count supports the hypothesis only if oxygen is low, and September's oxygen equaled May's.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A student counted the flowers on plants given Plant Food A or Plant Food B.

| Week | Flowers with A | Flowers with B |
|---|---|---|
| 1 | 4 | 9 |
| 2 | 6 | 13 |
| 3 | 8 | 15 |

The student claims that in each of the three weeks, the plants given B had at least twice as many flowers as the plants given A. Do the data support this claim?`,
    options: [
      `Yes; B had more flowers than A in all three weeks.`,
      `Yes; B had at least twice as many in Weeks 1 and 2.`,
      `No; B had fewer flowers than A did in Week 3.`,
      `No; in Week 3, B had fewer than twice as many as A.`,
    ],
    correctAnswer: 3,
    explanation: `Twice A is 8, 12 and 16 for the three weeks. B had 9 and 13, which pass, but 15 in Week 3 is less than 16, so the claim fails for "each of the three weeks". More flowers in every week is true but is a weaker claim than "at least twice", and passing in two weeks out of three is not enough. B did not have fewer flowers than A in Week 3.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Volunteers washed their hands with or without Soap P, and the bacteria left on their skin were counted.

| Study | Water temperature (°C) | Bacteria per cm², no soap | Bacteria per cm², Soap P |
|---|---|---|---|
| 1 | 20 | 800 | 120 |
| 2 | 5 | 790 | 760 |

A student claims that Soap P cut the bacteria count by more than half in both studies. Do the results support this claim?`,
    options: [
      `Yes; the count with Soap P was lower in both studies.`,
      `No; in Study 2 the count fell only from 790 to 760.`,
      `No; in Study 1 the count with Soap P was above 100.`,
      `Yes; in Study 1 the count fell from 800 to 120.`,
    ],
    correctAnswer: 1,
    explanation: `In Study 1 the count dropped from 800 to 120, far more than half, but in Study 2 it dropped only from 790 to 760, nowhere near half, so the claim about both studies fails. A lower count in both studies is true but is not "more than half", and the Study 1 result covers only one of the two studies. A count above 100 in Study 1 has nothing to do with the claim.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Students measured the mean height of one plant species growing at three distances from a busy road.

| Distance from road (m) | 5 | 20 | 50 |
|---|---|---|---|
| Mean plant height (cm) | 20 | 28 | 35 |

They hypothesize that exhaust from cars stunts the plants' growth. Which of the following new findings would most weaken this hypothesis?`,
    options: [
      `Soil within 20 m of the road holds far more road salt than soil 50 m away.`,
      `The amount of exhaust in the air is greatest within 5 m of the road.`,
      `Plants grown in a chamber with added exhaust were shorter than usual.`,
      `Plants 100 m from the road were about as tall as plants 50 m from it.`,
    ],
    correctAnswer: 0,
    explanation: `Road salt in the soil is a second factor that also gets stronger near the road, so it could explain the short plants without any effect of exhaust; that weakens the hypothesis. More exhaust near the road and shorter plants in an exhaust chamber both fit the hypothesis. Plants leveling off far from the road, where little exhaust reaches, is also what the hypothesis would expect.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A material is called a superabsorber if it can absorb more than 50 times its own dry mass of water.

| Material | Dry mass (g) | Water absorbed (g) |
|---|---|---|
| J | 2 | 90 |
| K | 5 | 240 |
| L | 4 | 210 |
| M | 3 | 160 |

A student claims that Material K is a superabsorber. Is the claim correct?`,
    options: [
      `Yes; Material K absorbed 240 g, the most of the four materials.`,
      `Yes; Material K absorbed far more than 50 g of water.`,
      `No; Material K had the greatest dry mass of the four materials.`,
      `No; Material K absorbed 48 times its dry mass, which is under 50.`,
    ],
    correctAnswer: 3,
    explanation: `The rule compares water absorbed with dry mass: 240 ÷ 5 = 48, which is less than 50, so Material K is not a superabsorber. Absorbing the most water, or more than 50 g, uses the raw amount instead of the ratio the definition asks for. K does have the greatest dry mass, but that fact alone is not the test; the ratio is.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A researcher hypothesizes that bats of species B find flying insects by hearing the echoes of their own calls and do not need sight to do so. In a lit room, she will count the insects caught by bats with their eyes covered and by bats with their ears covered, and compare each count with that of bats with nothing covered. Which pair of results would support the hypothesis?`,
    options: [
      `Eyes covered: far fewer caught. Ears covered: about as many caught.`,
      `Eyes covered: far fewer caught. Ears covered: far fewer caught.`,
      `Eyes covered: about as many caught. Ears covered: far fewer caught.`,
      `Eyes covered: about as many caught. Ears covered: about as many caught.`,
    ],
    correctAnswer: 2,
    explanation: `If hearing is what the bats use, covering the ears should cut the catch sharply, and if sight is not needed, covering the eyes should change little. The reversed pair points to sight instead of hearing. A sharp drop with the eyes covered contradicts "do not need sight" even if the ears matter too, and no drop in either case would mean neither sense is needed, so hearing is not shown to matter.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Students wrapped identical ice cubes in cork or in wool and timed how long each cube took to melt completely.

| Material | Thickness (cm) | Time to melt (min) |
|---|---|---|
| Cork | 1 | 40 |
| Cork | 2 | 75 |
| Wool | 1 | 55 |
| Wool | 2 | 110 |

A student claims: "For both materials, doubling the thickness at least doubled the melting time, and wool kept the ice frozen longer than cork at each thickness." Do the data support this claim?`,
    options: [
      `Yes; wool's time doubled, and wool beat cork at both thicknesses.`,
      `No; cork's time rose from 40 min to 75 min, less than double.`,
      `No; ice wrapped in wool melted sooner than ice wrapped in cork.`,
      `Yes; the melting time rose for both materials at 2 cm thickness.`,
    ],
    correctAnswer: 1,
    explanation: `Check each part. Wool: 55 to 110 min is exactly double. Cork: 40 to 75 min is less than the 80 min that doubling requires, so "for both materials" fails and the whole claim fails. The first "Yes" choice checks wool and the comparison but skips cork, and a rise is not the same as a doubling. Wool's times were longer than cork's, so its ice melted later, not sooner.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Researchers recorded 25 apple orchards and found that orchards visited by more bees produced more fruit per tree. They hypothesize that pollination by the bees causes the trees to produce more fruit. Which of the following new results would give the strongest support for this hypothesis?`,
    options: [
      `In 20 more orchards, those with more bees again had more fruit per tree.`,
      `Orchards with more bees also had more wildflowers growing at the edges.`,
      `The apple trees in the orchards with more bees were older and taller.`,
      `Branches netted to keep bees out made far less fruit than open branches.`,
    ],
    correctAnswer: 3,
    explanation: `Netting some branches changes only whether bees can reach the flowers, so less fruit on the netted branches ties fruit directly to the bees. More orchards with the same pattern only repeats the association and cannot rule out a third factor. Extra wildflowers and older, taller trees are third factors of that kind: they offer other explanations, so they weaken the hypothesis instead of supporting it.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  // ───────────────────────── Last-ten-questions items (Dec 2026): the hardest of the section ─────────────────────────
  {
    question: `A student hypothesized that the product of a reaction slows the enzyme by competing with the starting material for the same spot on it, so that enough starting material can overcome the effect of the product completely. The student measured the rate of the reaction (units/min) with and without added product.

| Starting material (units) | 10 | 20 | 40 | 80 | 160 |
|---|---|---|---|---|---|
| Rate without added product | 4 | 6 | 8 | 9 | 9 |
| Rate with added product | 1 | 3 | 6 | 8 | 9 |

Do the results support the hypothesis?`,
    options: [`Yes; the added product lowered the rate at every amount of starting material.`, `Yes; the gap between the two rates shrank and was gone at 160 units.`, `No; the added product still lowered the rate at 10, 20, 40 and 80 units.`, `No; the rate without product stopped rising once it reached 9 units/min.`],
    correctAnswer: 1,
    explanation: `The hypothesis predicts more than a slower reaction: it predicts that the slowing will vanish when there is plenty of starting material. The gap is 3, 3, 2, 1 and then 0, which is that pattern. A lower rate at small amounts is part of the prediction, so it does not count against the hypothesis, and it was not lower at every amount. The leveling at 9 shows the enzyme's top speed, which the product does not change.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Volunteers planted tree seedlings by one of two methods. A year later, the survivors were counted.

| Site | Method P: planted | Method P: survived | Method Q: planted | Method Q: survived |
|---|---|---|---|---|
| Shaded | 10 | 2 | 90 | 27 |
| Sunny | 90 | 63 | 10 | 8 |
| Total | 100 | 65 | 100 | 35 |

A student concludes that Method P is the better way to plant seedlings, since 65 of 100 survived compared with 35 of 100. Do the data justify this conclusion?`,
    options: [`Yes, because Method P had the higher total survival at equal numbers planted.`, `Yes, because more Method P seedlings survived at the sunny site.`, `No, because Method Q had the higher survival rate at each kind of site.`, `No, because each method was tested on fewer than 200 seedlings.`],
    correctAnswer: 2,
    explanation: `Compare like with like. In shade, 2 of 10 (20%) survived with Method P and 27 of 90 (30%) with Method Q. In sun it was 63 of 90 (70%) and 8 of 10 (80%). Method Q did better at both sites; Method P leads in the totals only because most of its seedlings were planted in the sun, where survival is high. The counts of 63 and 8 look lopsided because 9 times as many Method P seedlings were planted there.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Study 1: Among 30 lakes, those visited by more ducks had more of a certain parasite in the water.

Study 2: Researchers stretched nets over 5 of 10 similar lakes so that ducks could not land on them. After two years, the parasite level had fallen from 40 to 10 units in the netted lakes and from 40 to 38 units in the others.

The researchers conclude that ducks are the main source of the parasite in the lakes. Which of the following facts would most weaken this conclusion?`,
    options: [`Ducks visited the lakes without nets about as often as they had before.`, `The netted lakes still had some of the parasite after two years.`, `Herons, which also carry the parasite, could not land on the netted lakes.`, `Ducks caught near the lakes had the parasite in their bodies.`],
    correctAnswer: 2,
    explanation: `Study 2 is strong evidence only if the nets changed nothing except the visits of ducks. If they also kept out herons that carry the parasite, the drop could be due to herons, and Study 1 cannot settle it, since it shows only an association. Steady duck visits at the other lakes make the comparison fair. A few parasites left over fit a main source, which need not be the only one. Infected ducks support the conclusion.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Steel samples were left in salt water, and the total mass each had lost was recorded after 1 month and after 2 months. A steel is called self-protecting if it loses less than half as much mass in the second month as in the first.

| Chromium (%) | 8 | 10 | 12 | 14 |
|---|---|---|---|---|
| Total lost after 1 month (mg) | 40 | 30 | 20 | 10 |
| Total lost after 2 months (mg) | 76 | 44 | 29 | 16 |

An engineer claims that every sample with at least 10% chromium is self-protecting. Do the data support this claim?`,
    options: [`Yes; each of those samples lost less mass in the second month than in the first.`, `Yes; the total mass lost after 2 months fell each time chromium was added.`, `No; the 10% sample lost 44 mg in 2 months, more than the 30 mg it lost in 1 month.`, `No; the 14% sample lost 6 mg in the second month, more than half of 10 mg.`],
    correctAnswer: 3,
    explanation: `The table gives totals, so subtract to get the loss in the second month: 36, 14, 9 and 6 mg. Half of the first-month losses is 20, 15, 10 and 5 mg. The 10% and 12% samples pass (14 < 15 and 9 < 10), but the 14% sample fails (6 > 5), so the claim is false. Losing less than in the first month is not enough; it must be less than half. A total is always at least as large as the first month's loss, so comparing 44 with 30 tests nothing.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A student hypothesized that doubling the temperature difference between a hot object and the room always doubles the rate at which the object loses heat.

| Temperature difference (°C) | 10 | 20 | 30 | 40 |
|---|---|---|---|---|
| Rate of heat loss (units) | 4 | 8 | 12 | 13 |

Which statement best evaluates the hypothesis?`,
    options: [`Supported, because the rate rose at every step`, `Supported, because the rate doubled from 10°C to 20°C`, `Contradicted, because the rate did not double from 20°C to 30°C`, `Contradicted, because the rate did not double from 20°C to 40°C`],
    correctAnswer: 3,
    explanation: `Look for pairs in which the difference doubles. From 10°C to 20°C the rate goes from 4 to 8, which fits, but from 20°C to 40°C it goes from 8 to only 13, not 16. The word "always" means that one failure is enough. Going from 20°C to 30°C does not double the difference, so it cannot test the hypothesis. A rate that rises at every step is a weaker claim than one that doubles.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A farmer split each of five fields in half and treated one half with a new fertilizer.

| Field | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Yield of treated half (bags) | 52 | 71 | 33 | 90 | 44 |
| Yield of untreated half (bags) | 50 | 68 | 30 | 88 | 42 |

A student says: "The means are 58.0 and 55.6. That gap is tiny compared with the differences from field to field, so the results give no evidence that the fertilizer works." Which is the best evaluation of the student's statement?`,
    options: [`It is sound, because the yields ranged from 30 to 90 bags.`, `It is sound, because no field gained more than 3 bags.`, `It is flawed, because the treated half did better in all five fields.`, `It is flawed, because the mean of the treated halves was higher.`],
    correctAnswer: 2,
    explanation: `Each treated half has its own partner in the same field, so the fair comparison is within fields. The treated half won by 2, 3, 3, 2 and 2 bags: a small gain, but the same direction every time. The large differences from field to field affect both halves alike and do not hide that. Pointing to the wide range repeats the student's mistake. A small gain is still a gain, and a higher mean alone would not answer the student, who already knows the means.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The seeds of one plant normally sprout only after a cold winter and then only in light. Scientists tested whether a chemical called G affects sprouting.

| Group | Weeks of cold | Light? | G added? | Sprouted (%) |
|---|---|---|---|---|
| 1 | 0 | yes | no | 0 |
| 2 | 8 | no | no | 4 |
| 3 | 8 | yes | no | 82 |
| 4 | 0 | yes | yes | 80 |
| 5 | 0 | no | yes | 79 |

Which conclusion is best supported by the results?`,
    options: [`G can take the place of both cold and light.`, `G can take the place of cold but not of light.`, `Cold and light cause the seeds to make their own G.`, `Either cold or light is enough to make most seeds sprout.`],
    correctAnswer: 0,
    explanation: `Group 4 had no cold, and Group 5 had neither cold nor light, yet with G about as many seeds sprouted as in Group 3, which had both. So G can replace both conditions. Stopping at Group 4 suggests that light is still needed, but Group 5 shows otherwise. Groups 1 and 2 show that cold alone or light alone is not enough. The idea that seeds make their own G may be true, but no group was tested for the G inside the seeds.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Hatchling sea turtles were released at night on a beach that slopes down to the sea.

| Trial | Brightest direction | Hatchlings that went toward the sea | Hatchlings that went away from the sea |
|---|---|---|---|
| 1 | the sea | 20 | 0 |
| 2 | a lamp uphill, away from the sea | 2 | 18 |
| 3 | none (completely dark) | 16 | 4 |

A researcher claims: "Hatchlings find their way by light alone, and the slope of the beach has no effect." Which is the best evaluation of this claim?`,
    options: [`It is supported, because in Trial 2 most hatchlings crawled uphill toward the lamp.`, `It is supported, because in Trial 3 some of the hatchlings went away from the sea.`, `It is not supported, because in Trial 1 the light and the slope pointed the same way.`, `It is not supported, because in Trial 3 most hatchlings went downhill without any light.`],
    correctAnswer: 3,
    explanation: `The claim has two parts. Trial 2 shows that light wins when the two cues disagree, which fits the first part. In Trial 3 there was no light to follow, and if slope had no effect about half should have gone each way, but 16 of 20 went downhill. So slope does have an effect when light is absent, and the word "alone" fails. Trial 1 cannot separate the cues, so it neither supports nor refutes the claim. Four strays in the dark do not show that slope is ignored.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  // ───────── December 2026: harder items for the 30+ quiz (all parts), added at the end so earlier positions stay put ─────────
  {
    question: `When bacteria are spread on a dish that contains an antibiotic, a few resistant ones survive and form colonies. A scientist hypothesized that contact with the antibiotic itself makes a small, constant fraction of any bacteria become resistant.

In Group 1, five equal samples from one large flask of bacteria were each spread on a dish. In Group 2, five small flasks were each started from a few bacteria and grown separately, and an equal sample from each was spread on a dish.

| Dish | 1 | 2 | 3 | 4 | 5 | Mean |
|---|---|---|---|---|---|---|
| Group 1 (colonies) | 11 | 9 | 10 | 12 | 8 | 10 |
| Group 2 (colonies) | 1 | 31 | 3 | 0 | 15 | 10 |

Which statement best evaluates the hypothesis?`,
    options: [`Contradicted, because the numbers varied so much more in Group 2`, `Supported, because the two groups had the same mean number of colonies`, `Contradicted, because the antibiotic killed most of the bacteria in each group`, `Supported, because colonies formed only after contact with the antibiotic`],
    correctAnswer: 0,
    explanation: `If contact with the antibiotic changed a constant fraction, every equal sample should give about 10 colonies, no matter which flask it came from. Group 1 fits that, but Group 2 ranges from 0 to 31. Something must have differed among the separate flasks before they met the antibiotic. The equal means hide this difference. Colonies can be counted only on the dishes, so their appearing there does not show when the resistance arose. That most bacteria die is part of the hypothesis, not evidence against it.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A student hypothesized that the caffeine in a drink, and not its sugar, shortens reaction time. Groups of volunteers were tested after having one of three drinks.

| Drink | Mean reaction time (ms) |
|---|---|
| Water | 270 |
| Water with sugar | 270 |
| Water with sugar and caffeine | 240 |

Which statement describes what the results show?`,
    options: [`Caffeine shortened reaction time, at least when sugar was present.`, `Sugar and caffeine must be taken together to shorten reaction time.`, `Sugar has no effect on reaction time, with or without caffeine.`, `Caffeine shortens reaction time whether or not sugar is present.`],
    correctAnswer: 0,
    explanation: `Adding caffeine to the sugar drink cut the time by 30 ms, so caffeine mattered in that setting. No group had caffeine without sugar, so the results cannot say whether caffeine works alone or needs the sugar. That leaves both "whether or not sugar is present" and "must be taken together" untested. Sugar did nothing by itself, but its effect in the presence of caffeine was never measured.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A biologist hypothesized that a certain frog calls ONLY on nights when the air is at least 15°C and rain has fallen in the past 24 hours.

| Night | Air temperature (°C) | Hours since last rain | Did frogs call? |
|---|---|---|---|
| 1 | 18 | 5 | yes |
| 2 | 19 | 40 | no |
| 3 | 12 | 3 | no |
| 4 | 16 | 30 | yes |
| 5 | 20 | 6 | no |

Which night's result contradicts the hypothesis?`,
    options: [`Night 2`, `Night 3`, `Night 5`, `Night 4`],
    correctAnswer: 3,
    explanation: `The word ONLY says that frogs never call unless both conditions are met. On Night 4 frogs called although the last rain was 30 hours earlier, so this night breaks the hypothesis. On Night 5 both conditions were met and the frogs were silent, which looks like a problem, but the hypothesis does not say that they call on every such night. On Nights 2 and 3 a condition was missing and the frogs were silent, as expected.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Engineers bent metal strips back and forth at different stresses until the strips broke. One engineer claims that each time the stress is lowered by 10 units, the lifetime of a strip doubles.

| Stress (units) | 100 | 90 | 80 | 60 | 50 |
|---|---|---|---|---|---|
| Lifetime (bends) | 1,000 | 2,000 | 4,000 | 16,000 | 24,000 |

Do the data support the claim?`,
    options: [`Yes; the lifetime doubled from 100 to 90 and again from 90 to 80.`, `No; the lifetime became only 1.5 times as long from 60 to 50.`, `Yes; the lifetime rose each time the stress was lowered.`, `No; the lifetime became 4 times as long from 80 to 60.`],
    correctAnswer: 1,
    explanation: `Check the size of each step. From 80 to 60 the stress falls by 20 units, which is two steps, so the lifetime should double twice and become 4 times as long. It does, so that jump supports the claim. From 60 to 50 is one step, and the lifetime should reach 32,000 but is only 24,000. The claim is about every step, so doubling twice at the start is not enough, and neither is a lifetime that merely keeps rising.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `After a year with ordinary weather, a farm agency picked the 20 fields with the lowest yields out of 400 and treated them with a soil spray. The next year, the mean yield of these 20 fields rose from 30 to 38 bags. The mean yield of the other 380 fields was 51 bags in both years.

An agent concludes that the spray raised the yields. What is the best evaluation of this conclusion?`,
    options: [`Justified, because the other fields show that the weather did not cause the rise`, `Not justified, because fields picked for unusually low yields often do better the next year`, `Justified, because the mean yield of the treated fields rose by more than one-fourth`, `Not justified, because the treated fields still yielded less than the other fields`],
    correctAnswer: 1,
    explanation: `The fields were picked because they were at the very bottom that year. Some were there partly through bad luck, such as pests or a late planting, and luck like that usually does not repeat, so their mean would tend to rise even without the spray. The steady 51 bags rules out better weather, but it does not rule this out. What is missing is a set of equally poor fields left untreated. Staying below the other fields does not matter, since the claim is only that yields rose.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The water in two similar lakes was becoming less clear. At the end of 2012, Lake T was treated with a chemical meant to slow the loss of clarity. Lake U was never treated. The table gives the depth (cm) at which a white disk could still be seen.

| Year | 2010 | 2011 | 2012 | 2013 | 2014 | 2015 |
|---|---|---|---|---|---|---|
| Lake T | 300 | 290 | 280 | 275 | 273 | 272 |
| Lake U | 220 | 200 | 180 | 170 | 166 | 164 |

Do the data show that the treatment slowed the loss of clarity in Lake T?`,
    options: [`No, because Lake T went on losing clarity after the treatment`, `Yes, because Lake T lost less clarity each year after the treatment than before it`, `No, because the yearly losses shrank by the same factor in Lake U`, `Yes, because Lake T lost less clarity than Lake U in every year`],
    correctAnswer: 2,
    explanation: `Look at the yearly losses. Lake T: 10, 10, then 5, 2, 1. Lake U: 20, 20, then 10, 4, 2. After 2012 the loss was cut to the same fraction in both lakes, so whatever slowed it also acted on the untreated lake. Lake T's smaller losses look like proof until Lake U is checked. Lake T was losing half as much as Lake U even before the treatment. Going on losing clarity would not rule out a treatment that only slows the loss.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A meter cannot detect a pesticide when its level is below 2 parts per billion (ppb).

| Soil sample | How the sample was tested | Meter reading |
|---|---|---|
| Before the rain | not diluted | 15 ppb |
| After the rain | diluted to 10 times its volume | none detected |

Which conclusion about the pesticide in the soil is justified?`,
    options: [`The rain washed away all of the pesticide.`, `The rain lowered the level to less than 2 ppb.`, `The level may have been the same after the rain.`, `The rain lowered the level by at least 13 ppb.`],
    correctAnswer: 2,
    explanation: `Diluting a sample to 10 times its volume cuts the level to one-tenth. "None detected" means that the diluted sample was below 2 ppb, so the soil itself could have held anything up to 20 ppb. Soil still at 15 ppb would read 1.5 ppb after dilution, which the meter would miss. The results therefore do not show any change at all. "Less than 2 ppb" and "at least 13 ppb" both forget the dilution.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A plant makes its purple pigment in several steps, turning one colorless compound into another until the last one becomes the pigment. Three white mutants each lack one working step. Scientists fed each mutant either Compound X or Compound Y, two of the colorless compounds.

| Mutant | Fed Compound X | Fed Compound Y |
|---|---|---|
| 1 | stayed white | turned purple |
| 2 | turned purple | turned purple |
| 3 | stayed white | stayed white |

Which conclusion do the results support?`,
    options: [`X is made before Y, and Mutant 1 lacks a step between X and Y.`, `X is made before Y, and Mutant 2 lacks a step between X and Y.`, `Y is made before X, and Mutant 3 lacks a step between Y and X.`, `Y is made before X, and Mutant 1 lacks a step between Y and X.`],
    correctAnswer: 0,
    explanation: `Feeding a compound helps only if it comes after the broken step. Mutant 1 can use Y but not X, so its broken step comes after X and before Y, which puts X first. Mutant 2 can use either one, so its broken step comes before both. Mutant 3 can use neither, so its broken step comes after both. If Y came before X, a mutant that could use Y would have to pass through X, so feeding it X would have worked too.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A quick test for a disease in cattle was tried on a herd of 110 cows whose health was already known.

| Cows | Number | Number with a positive test |
|---|---|---|
| Sick | 10 | 9 |
| Healthy | 100 | 10 |

A farmer says: "The test is right for 9 out of 10 cows, so if one cow from this herd tests positive, the chance that she is sick is about 90%." What is the best evaluation of this statement?`,
    options: [`Flawed, because most positive tests came from healthy cows`, `Sound, because 9 of the 10 sick cows tested positive`, `Flawed, because 1 of the 10 sick cows tested negative`, `Sound, because 90 of the 100 healthy cows tested negative`],
    correctAnswer: 0,
    explanation: `In all, 9 + 10 = 19 cows tested positive, and only 9 of them were sick, so a cow with a positive test has a little less than an even chance of being sick. The 90% figures are real, but they answer a different question: how often sick cows test positive and healthy cows test negative. There are so many more healthy cows that even their small share of wrong results outnumbers the right ones. The missed sick cow affects negative tests, not positive ones.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `To learn whether lamp color affects the number of moths a lamp attracts, students ran two lamps on one night. A student then learned that the white lamp had been brighter, so a third lamp was tested on a similar night.

| Lamp | Brightness (units) | Moths caught |
|---|---|---|
| White | 200 | 90 |
| Yellow | 100 | 20 |
| White | 100 | 60 |

Which conclusion do the three results support?`,
    options: [`Both matter, and the change in brightness made the larger difference.`, `Only color matters, because each white lamp caught more than the yellow lamp.`, `Only brightness matters, because the dimmer white lamp caught fewer moths.`, `Both matter, and the change in color made the larger difference.`],
    correctAnswer: 3,
    explanation: `Compare lamps that differ in one way at a time. The white lamps at 200 and 100 units differ only in brightness: 90 against 60, a difference of 30 moths. The white and yellow lamps at 100 units differ only in color: 60 against 20, a difference of 40. Both matter here, and color made the larger difference. Each "only" conclusion uses one of these comparisons and ignores the other.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `At a constant temperature, doubling the pressure on a certain gas always cuts its volume in half. A student measured the volume of one sealed sample of this gas.

| Trial | Pressure (kPa) | Temperature (K) | Volume (L) |
|---|---|---|---|
| 1 | 100 | 300 | 60 |
| 2 | 200 | 300 | 30 |
| 3 | 400 | 600 | 30 |

The student claims that temperature has no effect on the volume of the gas. Do the results support this claim?`,
    options: [`No, because pressure alone would have made the volume 15 L in Trial 3.`, `Yes, because the volume depended only on pressure in Trials 1 and 2.`, `No, because pressure and temperature both changed, so nothing can be concluded.`, `Yes, because the volume was 30 L at both 300 K and 600 K.`],
    correctAnswer: 0,
    explanation: `From Trial 2 to Trial 3 the pressure doubled, which by itself would cut the volume to 15 L. The volume stayed at 30 L, so the higher temperature must have doubled it. Equal volumes in Trials 2 and 3 show two effects canceling, not a lack of effect. Two variables did change together, but the rule for pressure is known, so its share can be removed. Trials 1 and 2 were at one temperature and cannot test the claim.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `When insects chew on a sagebrush plant, nearby plants start to make a bitter chemical. A scientist hypothesizes that the damaged plant gives off a gas that travels through the air to its neighbors. In the first test, however, all of the pots stood in one tray of water, so a signal could also have passed from root to root.

Which result would most weaken the hypothesis about the gas?`,
    options: [`One tray, with glass between the plants: the neighbor becomes bitter.`, `Separate trays, with open air between the plants: the neighbor becomes bitter.`, `One tray, with glass between the plants: the neighbor does not become bitter.`, `Separate trays, with glass between the plants: the neighbor does not become bitter.`],
    correctAnswer: 0,
    explanation: `To weaken the gas idea, block the air and see whether the signal still arrives. With glass between the plants and one shared tray, a neighbor that still becomes bitter did not need the gas. If it does not become bitter there, blocking the air stopped the signal, which supports the gas. A bitter neighbor in a separate tray with open air also supports the gas. With both paths blocked, no signal is expected under either idea.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `On a rocky shore, starfish eat mussels. A biologist hypothesized that starfish keep many species on the shore by eating mussels, which would otherwise take up all of the space.

| Plot | Animals removed | Species after 3 years |
|---|---|---|
| 1 | none | 15 |
| 2 | starfish | 8 |
| 3 | starfish and mussels | 14 |

How does the result for Plot 3 bear on the hypothesis?`,
    options: [`It contradicts it, because Plot 3 had fewer species than Plot 1.`, `It does not bear on it, because two kinds of animals were removed.`, `It supports it, because starfish mattered only where there were mussels.`, `It contradicts it, because many species lived there with no starfish.`],
    correctAnswer: 2,
    explanation: `The hypothesis says that starfish help other species only by holding back the mussels. If so, taking the mussels away should make starfish unnecessary, and Plot 3 kept 14 species without them. A high number with no starfish seems to go against the hypothesis until Plot 2 is considered: without starfish, numbers crashed only where mussels were left. Removing both animals is what makes the test useful. The difference between 14 and 15 is tiny beside the drop to 8.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
]

export const generateExitQuiz = makeLessonExitQuiz(EXIT_POOL, 'act-science-evaluating-hypotheses-act')
