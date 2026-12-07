import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-sampling-study-design`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Why is random assignment important in experiments?`]: {
    question: r`A coach lets each of 40 swimmers choose whether to follow a new training plan. The swimmers who chose the plan improved more than the others. Which change to the study would most strengthen the claim that the plan caused the improvement?`,
    options: [
      r`Pick the 40 swimmers at random from every team in the league`,
      r`Let 80 swimmers, instead of 40, choose whether to use the plan`,
      r`Flip a coin for each swimmer to decide who follows the plan`,
      r`Ask each swimmer to rate how much the plan seemed to help`,
    ],
    correctAnswer: 2,
    explanation: r`Random assignment (the coin flip) balances other differences, such as motivation, between the two groups, so a difference in improvement can be credited to the plan. Picking swimmers at random from the league only affects who the results apply to. A larger group of swimmers who still choose for themselves, or swimmers' own ratings, leaves the confounding in place.`,
  },
  [r`Can you conclude causation from an observational study?`]: {
    question: r`A researcher surveyed a random sample of 250 teenagers in a city. Those who play a musical instrument reported less daily screen time than those who do not. Nobody was told whether to play an instrument. Which conclusion is supported?`,
    options: [
      r`Playing an instrument is associated with less screen time for the city's teenagers`,
      r`Playing an instrument causes the city's teenagers to spend less time on screens`,
      r`Spending less time on screens causes the city's teenagers to play an instrument`,
      r`Playing an instrument has no relationship to screen time for the city's teenagers`,
    ],
    correctAnswer: 0,
    explanation: r`The teenagers were only observed, with no treatment assigned, so the study can show an association but not a cause. Both "causes" statements claim cause and effect, in one direction or the other, which an observational study cannot establish. The "no relationship" statement contradicts the data, which did show a link.`,
  },
  [r`What makes a sample representative of a population?`]: {
    question: r`A factory made 5,000 light bulbs in one day and wants to estimate the percent that are defective by testing 100 of them. Which way of choosing the 100 bulbs gives a sample that represents the whole day's production?`,
    options: [
      r`Test the first 100 bulbs that were made that morning`,
      r`Test 100 bulbs chosen by random number from all 5,000`,
      r`Test the 100 bulbs that workers choose to bring over`,
      r`Test 100 bulbs from the one machine nearest the office`,
    ],
    correctAnswer: 1,
    explanation: r`A sample is representative when every member of the population has an equal chance of being chosen, which the random numbers over all 5,000 bulbs provide. The first 100 bulbs and the bulbs from one machine leave out most of the day's production, and letting workers choose is a convenience sample. Each of those could differ in a consistent way from the rest of the bulbs.`,
  },
  [r`What is sampling bias?`]: {
    question: r`To estimate the percent of a city's residents who own a car, a planner surveys 800 people as they walk out of a downtown parking garage. How is the resulting estimate best described?`,
    options: [
      r`Too low, because people using a garage are less likely to own a car`,
      r`Unbiased, because 800 people is a large enough sample for a city`,
      r`Unbiased, because each person in the garage was asked the same way`,
      r`Too high, because people using a garage are more likely to own a car`,
    ],
    correctAnswer: 3,
    explanation: r`The selection method reaches mostly people who drove, so car owners are overrepresented and the estimate is likely too high. Saying "too low" reverses the direction of the bias. A large sample or a consistent question does not fix a method that leaves out residents who do not use the garage.`,
  },
  [r`What is the difference between a population parameter and a sample statistic?`]: {
    question: r`A college has 12,000 students. In a random sample of 150 of them, the mean commute time is 24 minutes. The registrar's records for all 12,000 students show that 31% live on campus. How should the two numbers be classified?`,
    options: [
      r`24 minutes is a statistic and 31% is a parameter`,
      r`24 minutes is a parameter and 31% is a statistic`,
      r`24 minutes is a statistic and 31% is a statistic`,
      r`24 minutes is a parameter and 31% is a parameter`,
    ],
    correctAnswer: 0,
    explanation: r`The 24 minutes comes from a sample of 150 students, so it is a statistic that estimates the mean for the whole college. The 31% comes from records of all 12,000 students, so it describes the entire population and is a parameter. The other choices swap the two labels or ignore that one number comes from a sample and the other from everyone.`,
  },
  [r`What does a survey's margin of error tell you?`]: {
    question: r`A forester measures a random sample of 400 trees in a forest. The sample mean height is 18 meters, and the margin of error is 1.5 meters. Which interpretation is most appropriate?`,
    options: [
      r`Most trees in the whole forest have a height between 16.5 and 19.5 meters`,
      r`The mean height of all trees in the forest is plausibly 16.5 to 19.5 meters`,
      r`Every one of the 400 sampled trees has a height from 16.5 to 19.5 meters`,
      r`The mean height of all trees in the forest is plausibly 18 to 19.5 meters`,
    ],
    correctAnswer: 1,
    explanation: r`The margin of error gives a plausible range for the population value being estimated, here the mean height of all trees: 18 − 1.5 = 16.5 to 18 + 1.5 = 19.5 meters. It says nothing about the heights of individual trees, in the forest or in the sample, which can vary far more widely. The range 18 to 19.5 adds the margin but forgets to subtract it.`,
  },
  [r`Two survey estimates, each with a margin of error, have overlapping ranges. Can you conclude one population value is larger?`]: {
    question: r`Random samples of voters in Town A and Town B were asked whether they support a new tax. In which case do the results support the conclusion that support is higher among all voters in Town A than in Town B?`,
    options: [
      r`A: 60%, B: 52%, each with a margin of error of 5 percentage points`,
      r`A: 57%, B: 52%, each with a margin of error of 3 percentage points`,
      r`A: 58%, B: 51%, each with a margin of error of 4 percentage points`,
      r`A: 56%, B: 51%, each with a margin of error of 2 percentage points`,
    ],
    correctAnswer: 3,
    explanation: r`With 56% and 51% and a margin of 2, the ranges are 54 to 58 and 49 to 53, which do not overlap, so Town A's value is plausibly larger in every case. With 60% and 52% (margin 5) the ranges are 55 to 65 and 47 to 57; with 57% and 52% (margin 3) they are 54 to 60 and 49 to 55; with 58% and 51% (margin 4) they are 54 to 62 and 47 to 55. Those three pairs overlap, so a bigger gap between the estimates is not enough by itself.`,
  },
  [r`Random sampling versus random assignment: what conclusion does each allow?`]: {
    question: r`A company randomly selects 120 of its employees. Of these, 60 chosen at random take a typing course and the other 60 do not. A month later the course group types faster on average. Which conclusion is best supported?`,
    options: [
      r`The course is linked to faster typing, but no cause can be shown`,
      r`The course causes faster typing, for employees of every company`,
      r`The course causes faster typing, for employees of this company`,
      r`The course causes faster typing, but only for the 120 in the study`,
    ],
    correctAnswer: 2,
    explanation: r`Random assignment to the course allows a cause-and-effect conclusion, and random selection from the company's employees lets that result be generalized to all employees of this company. Saying no cause can be shown ignores the random assignment. "Every company" goes beyond the population sampled, and "only the 120" ignores the random selection.`,
  },
  [r`An experiment has a control group. What is it for?`]: {
    question: r`A researcher gives a new cream to all 90 patients in a study of a skin rash, and 70 of them improve within two weeks. Which change would best let the researcher judge whether the cream is what made patients improve?`,
    options: [
      r`Randomly give half of the patients a cream with no medicine in it`,
      r`Give all 90 of the patients a double dose of the cream each day`,
      r`Let each patient decide whether to keep using the cream or stop`,
      r`Ask the 70 improved patients how well they think the cream works`,
    ],
    correctAnswer: 0,
    explanation: r`A control group that gets a cream with no medicine gives a baseline: it shows how many patients improve in two weeks without the treatment, so the two groups can be compared. A double dose for everyone still has no baseline. Letting patients choose removes the random placement, and asking improved patients their opinion measures belief, not the cream's effect.`,
  },
  [r`A poll reports 46 percent with a margin of error of 4 percentage points. Which claims does that support?`]: {
    question: r`A ballot measure passes only if more than 60% of voters support it. A poll of a random sample of voters reports 64% support with a margin of error of 5 percentage points. Which statement do the poll results support?`,
    options: [
      r`Support among all voters is exactly 64%, so the measure will pass`,
      r`Support among all voters is plausibly anywhere from 59% to 69%`,
      r`Support among all voters is above 60%, so the measure will pass`,
      r`Support among all voters is 64%, but 5% of answers were mistaken`,
    ],
    correctAnswer: 1,
    explanation: r`The poll supports a plausible range of 64 − 5 = 59 to 64 + 5 = 69 percent. Because values at or below 60% are inside that range, the poll does not establish that the measure will pass, and it never shows the true value is exactly 64%. The margin of error describes variation from sampling, not mistaken answers.`,
  },
  [r`How does the size of a random sample affect the margin of error?`]: {
    question: r`A town plans to survey a random sample of 400 residents and expects a margin of error of about 5 percentage points. Which change to the plan would give a smaller margin of error without making the survey biased?`,
    options: [
      r`Randomly sample 100 of the residents instead of 400`,
      r`Post the survey online and collect 5,000 responses`,
      r`Randomly sample 1,600 of the residents instead of 400`,
      r`Survey 1,600 shoppers at the busiest store in town`,
    ],
    correctAnswer: 2,
    explanation: r`A larger random sample gives a smaller margin of error, so going from 400 to 1,600 randomly chosen residents works. A random sample of 100 is smaller, so its margin of error is larger. The online survey and the store survey reach many people, but the people are not randomly chosen, and a big sample does not fix a biased method.`,
  },
}
