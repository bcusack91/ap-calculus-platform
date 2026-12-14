import type { SAQItem } from '@/components/FullLengthPracticeExam'
import { ELEVATION_RESIDUAL_PLOT } from './figures'

/**
 * AP Statistics practice exam, form 2: Section II, built to the revised 2026–27 course (first exam
 * May 2027). Four 10-point questions in 90 minutes, each 12.5% of the exam, in the published order:
 *   Q1 Multi-Focus on Practices 1 and 2: a warm-up experiment (variables, blocking, matched pairs,
 *      scope of conclusions, the three-component investigative question)
 *   Q2 Multi-Focus on Practices 3 and 4: elevation and July temperature (regression, residuals,
 *      residual plot, r squared, extrapolation)
 *   Q3 Inference: a complete chi-square test for homogeneity (activities at three parks)
 *   Q4 Multi-Focus on Practices 2, 3, and 4: bread weights (normal model, sampling distribution of a
 *      mean, one-sample t-interval, a claim, and bias in a proposed sampling method)
 * Each rubric line is one point, so every question sums to 10. Graphing calculator (plus the built-in
 * Desmos) and the formula sheet and tables are allowed.
 */

export const FRQS: SAQItem[] = [
  /* ---- Q1: Multi-Focus on Practices 1 and 2 ---- */
  {
    type: 'saq',
    topic: 'frq-1-practices-1-2',
    prompt: `**Question 1: Multi-Focus on Practices 1 and 2 (10 points)**

A sports scientist wants to know whether a dynamic warm-up (jogging, skipping and lunges) increases the vertical jump height of high school athletes compared with a static stretching warm-up. Forty-eight athletes at one high school volunteered for the study: 12 basketball players, 12 volleyball players, 12 soccer players and 12 cross-country runners. Each athlete will complete one of the two warm-ups, and then the athlete's vertical jump height, in centimeters, will be measured.

Use the given information to respond to parts A, B, C, D, and E.`,
    parts: [
      {
        letter: 'A',
        question: '(i) Identify the explanatory variable and the response variable in this experiment. (ii) Identify the treatments and the experimental units.',
        rubric: [
          { id: 'a1', label: '1 pt: Explanatory and response variables', description: 'The explanatory variable is the type of warm-up (dynamic or static stretching). The response variable is vertical jump height, in centimeters.' },
          { id: 'a2', label: '1 pt: Treatments and experimental units', description: 'The treatments are the dynamic warm-up and the static stretching warm-up. The experimental units are the 48 athletes (the volunteers).' },
        ],
      },
      {
        letter: 'B',
        question: 'Because athletes in some sports train for jumping much more than athletes in others, the scientist decides to block by sport. (i) Describe how to randomly assign the treatments to the athletes in a randomized block design. (ii) Explain why blocking by sport is a reasonable choice for this experiment.',
        rubric: [
          { id: 'b1', label: '1 pt: Random assignment within every block', description: 'Within each sport (a block of 12 athletes), randomly assign 6 athletes to the dynamic warm-up and 6 to static stretching, with a described random mechanism. For example: number the 12 athletes in the block from 1 to 12, use a random number generator to choose 6 different numbers, give those athletes the dynamic warm-up and give the other 6 static stretching; repeat separately for each of the four sports. A method that randomizes all 48 athletes at once, or that does not describe the random mechanism, does not earn the point.' },
          { id: 'b2', label: '1 pt: Why sport is a good blocking variable', description: 'Sport is likely associated with jump height (volleyball and basketball players train to jump, while cross-country runners do not), so jump heights vary by sport. Blocking separates this variation from the comparison of the warm-ups, so the treatments are compared within groups of similar athletes and the comparison is more precise.' },
        ],
      },
      {
        letter: 'C',
        question: 'A colleague suggests a matched pairs design instead: each athlete completes both warm-ups, on two days one week apart, and jump height is measured after each warm-up. (i) Explain one statistical advantage of this design over the randomized block design. (ii) Explain why the order of the two warm-ups should be randomly determined for each athlete.',
        rubric: [
          { id: 'c1', label: '1 pt: Advantage of the matched pairs design', description: 'Each athlete is compared with themselves, so differences in natural jumping ability from athlete to athlete are removed from the comparison of the warm-ups. This reduces variability and gives a more precise comparison (more power to detect a difference).' },
          { id: 'c2', label: '1 pt: Why the order is randomized', description: 'Something about the first or second session, such as practice with the jump test, fatigue, or a change in fitness during the week, could affect jump height. Randomizing the order balances these order effects between the two warm-ups so that they are not confounded with the type of warm-up.' },
        ],
      },
      {
        letter: 'D',
        question: 'The randomized block design is carried out, and the athletes who completed the dynamic warm-up had a significantly greater mean jump height. Explain whether a cause-and-effect conclusion can be drawn and to whom the conclusion applies.',
        rubric: [
          { id: 'd1', label: '1 pt: Causation and scope, both justified', description: 'Because the warm-ups were randomly assigned, the scientist can conclude that the dynamic warm-up causes a greater mean jump height. Because the athletes were volunteers from one school, not a random sample, the conclusion applies only to athletes similar to those in the study (not to all high school athletes). Both parts are required.' },
        ],
      },
      {
        letter: 'E',
        question: 'Determine a valid investigative question for this study. Make sure all three components of a valid investigative question are included in your response.',
        rubric: [
          { id: 'e1', label: '1 pt: First component: the variables of interest', description: 'Names the type of warm-up (dynamic or static stretching) and vertical jump height.' },
          { id: 'e2', label: '1 pt: Second component: the parameters and the direction of the alternative', description: 'The mean vertical jump heights for the two warm-ups, with the direction "greater" for the dynamic warm-up. For example: "Does a dynamic warm-up cause a greater mean vertical jump height than a static stretching warm-up?" A question about whether the means are "different" or "equal" does not match the scientist\'s goal.' },
          { id: 'e3', label: '1 pt: Third component: the type of conclusion and the population', description: 'States a cause-and-effect conclusion (the warm-up "causes" or "increases" jump height, justified by random assignment) for high school athletes similar to the 48 volunteers. "All high school athletes" or "the 48 athletes in the study" does not earn the point.' },
        ],
      },
    ],
    sampleResponse:
      'A. (i) Explanatory: type of warm-up (dynamic or static). Response: vertical jump height in cm. (ii) Treatments: dynamic warm-up and static stretching. Experimental units: the 48 volunteer athletes.\n\nB. (i) Separate the athletes into four blocks by sport. In each block, number the 12 athletes 1 to 12 and use a random number generator to pick 6 different numbers; those athletes do the dynamic warm-up and the other 6 do static stretching. Repeat in every block. (ii) Volleyball and basketball players practice jumping and probably jump higher than cross-country runners, so sport accounts for a lot of the variation in jump height. Blocking removes that variation from the comparison of the two warm-ups, so the comparison is more precise.\n\nC. (i) Each athlete serves as their own comparison, so differences in natural jumping ability between athletes do not affect the comparison of the warm-ups, which makes it more precise. (ii) Athletes might jump higher in the second session because they have practiced the test, or lower because of fatigue. Randomizing the order spreads these effects evenly across both warm-ups so they are not confounded with the warm-up type.\n\nD. Yes, a cause-and-effect conclusion is reasonable because the warm-ups were randomly assigned. However, the athletes were volunteers from one school, so the conclusion applies only to high school athletes similar to these 48.\n\nE. Does a dynamic warm-up cause a greater mean vertical jump height than a static stretching warm-up for high school athletes similar to those in the study?',
  },

  /* ---- Q2: Multi-Focus on Practices 3 and 4 ---- */
  {
    type: 'saq',
    topic: 'frq-2-practices-3-4',
    figureHtml: ELEVATION_RESIDUAL_PLOT,
    prompt: `**Question 2: Multi-Focus on Practices 3 and 4 (10 points)**

A climate researcher recorded the elevation, in kilometers, and the mean July high temperature, in degrees Celsius (°C), for 10 weather stations in a mountain region.

| Station | A | B | C | D | E | F | G | H | I | J |
|---|---|---|---|---|---|---|---|---|---|---|
| Elevation (km) | 0.5 | 0.8 | 1.1 | 1.3 | 1.6 | 1.9 | 2.1 | 2.4 | 2.6 | 2.8 |
| Mean July high (°C) | 29.6 | 25.8 | 25.0 | 22.0 | 22.3 | 19.3 | 19.3 | 15.2 | 14.3 | 14.1 |

The least-squares regression line for predicting mean July high temperature from elevation is

$$\\widehat{\\text{temperature}} = 31.98 - 6.60(\\text{elevation})$$

with correlation $r = -0.985$ and coefficient of determination $r^2 = 0.970$. The residual plot for the line is shown above.

Use the given information to respond to parts A, B, C, D, and E. Show the work that leads to your answers.`,
    parts: [
      {
        letter: 'A',
        question: 'Describe the relationship between elevation and mean July high temperature for these 10 stations.',
        rubric: [
          { id: 'a1', label: '1 pt: Direction and form', description: 'The association is negative (stations at higher elevations tend to have lower mean July high temperatures) and linear.' },
          { id: 'a2', label: '1 pt: Strength, in context', description: 'The linear association between elevation and mean July high temperature is strong ($r = -0.985$ is close to −1). The description must refer to elevation and temperature.' },
        ],
      },
      {
        letter: 'B',
        question: '(i) Interpret the slope of the least-squares regression line in context. (ii) Interpret the $y$-intercept of the line in context.',
        rubric: [
          { id: 'b1', label: '1 pt: Slope interpreted as a predicted change', description: 'For each additional 1 kilometer of elevation, the predicted mean July high temperature decreases by about 6.60 °C. The interpretation must say "predicted" (or "on average") and give the direction; saying the temperature "decreases by exactly 6.60 °C" does not earn the point.' },
          { id: 'b2', label: '1 pt: Intercept interpreted', description: 'The predicted mean July high temperature at an elevation of 0 kilometers (sea level) is 31.98 °C. (A note that 0 km is outside the 0.5 to 2.8 km range of the data, so this value is an extrapolation, is good practice but not required.)' },
        ],
      },
      {
        letter: 'C',
        question: 'Station D is at an elevation of 1.3 kilometers. (i) Calculate the residual for Station D. (ii) Interpret the residual in context.',
        rubric: [
          { id: 'c1', label: '1 pt: Residual calculated', description: 'Predicted $= 31.98 - 6.60(1.3) = 23.40$ °C, so residual = actual − predicted $= 22.0 - 23.40 = -1.40$ °C.' },
          { id: 'c2', label: '1 pt: Residual interpreted', description: 'Station D\'s actual mean July high temperature is 1.40 °C lower than the temperature predicted by the regression line for a station at 1.3 km (the line overestimates its temperature).' },
        ],
      },
      {
        letter: 'D',
        question: '(i) Based on the residual plot, explain whether a linear model is appropriate for these data. (ii) Interpret $r^2 = 0.970$ in the context of this study.',
        rubric: [
          { id: 'd1', label: '1 pt: Linear model appropriate, from the residual plot', description: 'Yes. The residuals are scattered randomly above and below 0 with no curved pattern (and no fanning), so a linear model is appropriate for the relationship between elevation and mean July high temperature.' },
          { id: 'd2', label: '1 pt: r squared interpreted', description: 'About 97.0% of the variation in mean July high temperature is explained by the linear relationship with elevation. Saying "97% of the data are on the line" or interpreting it as the percent of stations predicted correctly does not earn the point.' },
        ],
      },
      {
        letter: 'E',
        question: 'A hiking club wants to use the line to predict the mean July high temperature at a summit with an elevation of 4.2 kilometers. (i) Calculate the predicted value. (ii) Explain whether this prediction is reliable.',
        rubric: [
          { id: 'e1', label: '1 pt: Prediction calculated', description: '$31.98 - 6.60(4.2) = 4.26$ °C.' },
          { id: 'e2', label: '1 pt: Not reliable, because it is an extrapolation', description: 'The prediction is not reliable: 4.2 km is far outside the range of elevations in the data (0.5 to 2.8 km), so it is an extrapolation, and there is no evidence that the linear pattern continues at that elevation.' },
        ],
      },
    ],
    sampleResponse:
      'A. There is a strong, negative, linear association between elevation and mean July high temperature for these stations ($r = -0.985$): stations at higher elevations tend to have lower July highs.\n\nB. (i) For each additional kilometer of elevation, the predicted mean July high temperature decreases by about 6.60 °C. (ii) At an elevation of 0 km (sea level), the predicted mean July high temperature is 31.98 °C, although 0 km is outside the range of the data.\n\nC. (i) Predicted: 31.98 − 6.60(1.3) = 23.40 °C. Residual: 22.0 − 23.40 = −1.40 °C. (ii) Station D\'s mean July high is 1.40 °C lower than the line predicts for a station at 1.3 km.\n\nD. (i) The residual plot shows no pattern; the residuals are randomly scattered above and below 0. So a linear model is appropriate. (ii) About 97.0% of the variation in mean July high temperature is explained by the linear relationship with elevation.\n\nE. (i) 31.98 − 6.60(4.2) = 4.26 °C. (ii) This is not reliable. The data only include elevations from 0.5 to 2.8 km, so predicting at 4.2 km is extrapolation, and the linear trend may not continue that high.',
  },

  /* ---- Q3: Inference ---- */
  {
    type: 'saq',
    topic: 'frq-3-inference',
    prompt: `**Question 3: Inference (10 points)**

A state park agency wants to know whether the primary activity of adult visitors differs among three of its parks. Independent random samples of adult visitors were selected at Lakeview, Ridge, and Canyon parks during one summer, and each selected visitor was asked for their primary activity during the visit. The results are shown.

| Park | Hiking | Water activities | Camping | Total |
|---|---|---|---|---|
| Lakeview | 48 | 52 | 20 | 120 |
| Ridge | 55 | 20 | 25 | 100 |
| Canyon | 42 | 18 | 20 | 80 |
| Total | 145 | 90 | 65 | 300 |

At the $\\alpha = 0.05$ level of significance, complete the appropriate inference procedure to determine whether there is convincing statistical evidence that the distribution of primary activity differs among adult summer visitors to the three parks.

Use the given information to respond to parts A, B, C, and D.`,
    parts: [
      {
        letter: 'A',
        question: 'Name the two variables in this study. For each one, state whether it is categorical or quantitative.',
        rubric: [
          { id: 'a1', label: '1 pt: Variables identified', description: 'The two variables are the park (Lakeview, Ridge, or Canyon) and the visitor\'s primary activity (hiking, water activities, or camping).' },
          { id: 'a2', label: '1 pt: Variables classified', description: 'Both variables are categorical.' },
        ],
      },
      {
        letter: 'B',
        question: 'Name the inference procedure that is appropriate for this study.',
        rubric: [
          { id: 'b1', label: '1 pt: Chi-square test for homogeneity', description: 'A chi-square test for homogeneity, because separate (independent) random samples were taken from three populations and each visitor was classified by one categorical variable. A chi-square test of independence (one sample classified on two variables) does not earn the point.' },
        ],
      },
      {
        letter: 'C',
        question: 'Carry out the procedure: state the hypotheses, check the conditions, and calculate the test statistic and the p-value.',
        rubric: [
          { id: 'c1', label: '1 pt: Hypotheses in context', description: '$H_0$: The distribution of primary activity is the same for all adult summer visitors at Lakeview, Ridge, and Canyon. $H_a$: The distribution of primary activity differs for at least one of the three parks. Hypotheses must refer to the populations (all adult summer visitors), not the samples.' },
          { id: 'c2', label: '1 pt: Random condition', description: 'The data come from three independent random samples of adult visitors, one at each park.' },
          { id: 'c3', label: '1 pt: 10% condition', description: 'Each sample (120, 100, and 80 visitors) is less than 10% of all adult summer visitors to that park, so the observations within each sample can be treated as independent.' },
          { id: 'c4', label: '1 pt: Large counts condition, with expected counts', description: 'Expected count = (row total)(column total)/(grand total). The expected counts are 58, 36, 26 (Lakeview); 48.33, 30, 21.67 (Ridge); 38.67, 24, 17.33 (Canyon). All are at least 5. Showing the smallest expected count (17.33) with the statement that all are at least 5 earns the point.' },
          { id: 'c5', label: '1 pt: Test statistic, degrees of freedom and p-value', description: '$\\chi^2 = \\sum \\frac{(O - E)^2}{E} \\approx 17.18$ with $df = (3 - 1)(3 - 1) = 4$, giving p-value $\\approx 0.0018$.' },
          { id: 'c6', label: '1 pt: Comparison with the significance level', description: 'Because the p-value (about 0.0018) is less than $\\alpha = 0.05$, reject $H_0$.' },
        ],
      },
      {
        letter: 'D',
        question: 'State and justify a conclusion in context.',
        rubric: [
          { id: 'd1', label: '1 pt: Conclusion in context', description: 'Because the p-value of about 0.0018 is less than 0.05, there is convincing statistical evidence that the distribution of primary activity differs among adult summer visitors to the three parks. (For example, a much larger share of Lakeview visitors chose water activities: 52/120 ≈ 0.43, compared with 0.20 at Ridge and about 0.23 at Canyon.) The conclusion must be about the populations and in context.' },
        ],
      },
    ],
    sampleResponse:
      'A. Park (Lakeview, Ridge, Canyon) and primary activity (hiking, water activities, camping); both are categorical.\n\nB. Chi-square test for homogeneity.\n\nC. H₀: The distribution of primary activity is the same for all adult summer visitors at the three parks. Hₐ: The distribution of primary activity is not the same for all three parks. Conditions: the data are three independent random samples, one from each park; 120, 100, and 80 are each less than 10% of all adult summer visitors to their parks; the expected counts (58, 36, 26, 48.33, 30, 21.67, 38.67, 24, 17.33) are all at least 5. χ² = Σ(O − E)²/E ≈ 17.18 with df = (3 − 1)(3 − 1) = 4, so the p-value ≈ 0.0018. Because 0.0018 < 0.05, reject H₀.\n\nD. Because the p-value (0.0018) is less than α = 0.05, there is convincing statistical evidence that the distribution of primary activity differs among adult summer visitors to Lakeview, Ridge, and Canyon. For example, about 43% of the Lakeview sample chose water activities, compared with 20% at Ridge and about 23% at Canyon.',
  },

  /* ---- Q4: Multi-Focus on Practices 2, 3, and 4 ---- */
  {
    type: 'saq',
    topic: 'frq-4-practices-2-3-4',
    prompt: `**Question 4: Multi-Focus on Practices 2, 3, and 4 (10 points)**

A bakery uses a machine to make sourdough loaves. According to the machine's manufacturer, the weights of the loaves are approximately normally distributed with mean 680 grams and standard deviation 12 grams.

Later, the bakery manager suspects that the machine is no longer producing loaves with a mean weight of 680 grams. She selects a random sample of 25 loaves from the thousands of loaves made during one week. The sample mean weight is 675.0 grams and the sample standard deviation is 11.0 grams, and a dotplot of the 25 weights shows no strong skewness and no outliers.

Use the given information to respond to parts A, B, C, D, E, and F. Show all work for calculations.`,
    parts: [
      {
        letter: 'A',
        question: 'Assume the manufacturer\'s description is correct. (i) Calculate the proportion of loaves that weigh less than 660 grams. (ii) Calculate the weight at the 90th percentile of the distribution of loaf weights.',
        rubric: [
          { id: 'a1', label: '1 pt: Proportion below 660 grams, with work', description: '$z = (660 - 680)/12 \\approx -1.67$, so the proportion is about 0.048 (0.0478 from technology; 0.0475 from a table with $z = -1.67$). Work must show the normal model (the mean and standard deviation, or the z-score).' },
          { id: 'a2', label: '1 pt: 90th percentile, with work', description: 'The 90th percentile of the standard normal distribution is $z \\approx 1.28$, so the weight is $680 + 1.28(12) \\approx 695.4$ grams.' },
        ],
      },
      {
        letter: 'B',
        question: 'The bakery sells packages of 4 loaves. Assume the manufacturer\'s description is correct, and let $\\bar{x}$ be the mean weight of 4 randomly selected loaves. (i) Describe the sampling distribution of $\\bar{x}$, including its shape, center, and variability, and justify the shape. (ii) Calculate the probability that the mean weight of the 4 loaves is less than 672 grams.',
        rubric: [
          { id: 'b1', label: '1 pt: Shape (justified), center and variability', description: 'Normal, because the population of loaf weights is approximately normal (the sample size of 4 is too small to rely on the central limit theorem). Mean $\\mu_{\\bar{x}} = 680$ grams and standard deviation $\\sigma_{\\bar{x}} = 12/\\sqrt{4} = 6$ grams. All three features and the justification for the shape are required.' },
          { id: 'b2', label: '1 pt: Probability calculated', description: '$z = (672 - 680)/6 \\approx -1.33$, so $P(\\bar{x} < 672) \\approx 0.091$ (0.0918 from a table with $z = -1.33$).' },
        ],
      },
      {
        letter: 'C',
        question: 'Calculate the probability that a single randomly selected loaf weighs less than 672 grams, and explain why this probability is different from your answer to part B (ii).',
        rubric: [
          { id: 'c1', label: '1 pt: Single-loaf probability with a reason for the difference', description: '$z = (672 - 680)/12 \\approx -0.67$, so the probability is about 0.25 (0.2525). It is larger than 0.091 because the mean of 4 loaves varies less than a single loaf (standard deviation 6 grams versus 12 grams), so a mean of 4 loaves is less likely to fall far below 680 grams. Both the probability and the explanation are required.' },
        ],
      },
      {
        letter: 'D',
        question: 'Use the manager\'s sample. (i) Name the procedure you would use to estimate the mean weight of all loaves made that week, and verify its conditions. (ii) Construct a 95% confidence interval. (iii) Interpret the interval in context.',
        rubric: [
          { id: 'd1', label: '1 pt: Procedure named and conditions verified', description: 'A one-sample t-interval for $\\mu$, the true mean weight of all loaves made that week. Random: a random sample of loaves. 10%: 25 loaves are less than 10% of the thousands made that week. Normal: the dotplot of the sample shows no strong skewness or outliers (or the population is described as approximately normal), so the t procedure is appropriate even though $n = 25$ is less than 30.' },
          { id: 'd2', label: '1 pt: Interval calculated', description: 'With df = 24, $t^* = 2.064$. $SE = 11.0/\\sqrt{25} = 2.2$, so the interval is $675.0 \\pm 2.064(2.2) = 675.0 \\pm 4.54$, or about (670.46, 679.54) grams.' },
          { id: 'd3', label: '1 pt: Interval interpreted', description: 'We are 95% confident that the interval from 670.46 to 679.54 grams captures the true mean weight of all loaves the machine made that week. Saying "95% of loaves weigh between" these values, or giving a probability that the mean is in this particular interval, does not earn the point.' },
        ],
      },
      {
        letter: 'E',
        question: 'Does the interval from part D give convincing evidence that the mean weight of the loaves made that week is different from 680 grams? Explain.',
        rubric: [
          { id: 'e1', label: '1 pt: Yes, because 680 is not in the interval', description: 'Yes. Every plausible value in the interval (670.46 to 679.54 grams) is below 680 grams, so 680 is not a plausible value for the true mean weight, and the interval gives convincing evidence that the mean weight that week differs from (is less than) 680 grams.' },
        ],
      },
      {
        letter: 'F',
        question: 'Instead of a random sample, a worker suggests weighing the first 25 loaves that the machine makes on Monday morning. Explain why this method could produce a biased estimate of the mean weight of all loaves made that week.',
        rubric: [
          { id: 'f1', label: '1 pt: Bias explained in context', description: 'This is a convenience sample of loaves made at one time. The first loaves of the week could systematically differ from loaves made later (for example, the machine may run differently as it warms up, or one batch of dough may be heavier or lighter), so the sample mean could be consistently too high or too low as an estimate of the mean weight for the whole week. The response must connect the method to a systematic difference, not only say "it is not random."' },
        ],
      },
    ],
    sampleResponse:
      'A. (i) z = (660 − 680)/12 ≈ −1.67, so the proportion is about 0.048. (ii) The 90th percentile has z ≈ 1.28, so the weight is 680 + 1.28(12) ≈ 695.4 g.\n\nB. (i) The sampling distribution of x̄ is normal, because the population of weights is normal, with mean 680 g and standard deviation 12/√4 = 6 g. (ii) z = (672 − 680)/6 ≈ −1.33, so P(x̄ < 672) ≈ 0.091.\n\nC. z = (672 − 680)/12 ≈ −0.67, so P ≈ 0.25. A mean of 4 loaves has a smaller standard deviation (6 g) than one loaf (12 g), so it is less likely to be as far below 680.\n\nD. (i) One-sample t-interval for μ, the true mean weight of all loaves made that week. The loaves were randomly selected, 25 is less than 10% of the thousands made that week, and the dotplot shows no strong skew or outliers. (ii) df = 24, t* = 2.064: 675.0 ± 2.064(11.0/√25) = 675.0 ± 4.54, or (670.46, 679.54). (iii) We are 95% confident that the interval from 670.46 g to 679.54 g captures the true mean weight of all loaves the machine made that week.\n\nE. Yes. 680 g is not in the interval; all plausible values for the mean are below 680 g, so there is convincing evidence that the mean differs from 680 g.\n\nF. The first loaves made on Monday morning may not be like the rest of the week\'s loaves; for example, the machine might cut more dough while it is warming up. Then the sample would consistently overestimate (or underestimate) the mean weight of all of the week\'s loaves.',
  },
]
