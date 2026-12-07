import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-sampling-study-design`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Why is random assignment important in experiments?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A farm has 60 plots, all included in a study. The researcher put a new fertilizer on the 30 plots nearest the river and none on the other 30. The river plots produced more corn. Which best explains why this does not show that the fertilizer caused the higher yield?`,
        options: [
          r`The river plots may differ in other ways, such as wetter soil`,
          r`A study of 60 plots is too small to show any cause at all`,
          r`The 60 plots were not a random sample of the farm's plots`,
          r`Corn yield cannot be measured the same way on every plot`,
        ],
        correctAnswer: 0,
        explanation: r`The fertilizer was not assigned at random, so the two groups of plots differ in more than the fertilizer: being near the river could itself raise the yield. Random assignment would spread such differences evenly over both groups. Sample size is not the problem, all of the farm's plots were in the study so nothing needed sampling, and yield can be measured.`,
      },
      {
        question: r`A researcher has 50 volunteers. A random number generator places 25 of them in a group that takes a vitamin and 25 in a group that does not. What does this random step accomplish?`,
        options: [
          r`It makes the 50 volunteers represent all adults in the country`,
          r`It makes the margin of error smaller than a larger sample would`,
          r`It makes the two groups alike, on average, before the treatment`,
          r`It makes sure that every volunteer reports the results honestly`,
        ],
        correctAnswer: 2,
        explanation: r`Placing people in groups at random balances their other traits (age, diet, health) across the two groups, so a later difference can be credited to the vitamin. Representing a larger population needs random selection of the participants, not random placement into groups. Random assignment does nothing to the margin of error or to how honestly people report.`,
      },
    ],
  },
  [r`Can you conclude causation from an observational study?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A report states: "In a study of 3,000 adults, those who chose to drink green tea every day had lower cholesterol, so drinking green tea lowers cholesterol." Which is the best criticism of the report's conclusion?`,
        options: [
          r`A group of 3,000 adults is too small to show any link at all`,
          r`Tea drinkers may differ in other habits that affect cholesterol`,
          r`Cholesterol is something that a study has no way of measuring`,
          r`A cause can be shown only when the two quantities rise together`,
        ],
        correctAnswer: 1,
        explanation: r`The adults chose for themselves whether to drink tea, so this is an observational study and shows only an association. People who drink green tea may also eat or exercise differently, and those habits could explain the lower cholesterol. The sample is not small, cholesterol can be measured, and the direction of a link has nothing to do with whether it is causal.`,
      },
      {
        question: r`A researcher wants to study sleep and memory in 80 adults. Which of these designs could show only an association between sleep and memory, not cause and effect?`,
        options: [
          r`Assign the adults by coin flip to sleep 6 or 8 hours, then test memory`,
          r`Draw names to pick which 40 adults nap before taking a memory test`,
          r`Use a random number to set each adult's bedtime, then test memory`,
          r`Record how long the adults say they usually sleep, then test memory`,
        ],
        correctAnswer: 3,
        explanation: r`Recording how long people already sleep is an observational study: the researcher assigns nothing, so it can show only an association. In the other three designs chance decides each adult's sleep (coin flip, drawn names, random number), which makes them randomized experiments that can support cause and effect.`,
      },
    ],
  },
  [r`What makes a sample representative of a population?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A librarian wants to estimate the mean number of books read per year by the 900 students at a school. A computer selects 60 names at random from the list of all 900. A colleague objects that only 60 of the 900 were asked. Which response is correct?`,
        options: [
          r`The sample is not representative, because 60 is under half of 900`,
          r`The sample is not representative, because a computer chose the names`,
          r`The sample is representative, because each student had an equal chance`,
          r`The sample is representative, because the librarian knows the students`,
        ],
        correctAnswer: 2,
        explanation: r`A sample is representative when it is chosen at random from the whole population, so that every member has an equal chance of being picked. It does not need to include half of the population, and a computer's random choice is exactly what is wanted. Knowing the students has nothing to do with it.`,
      },
      {
        question: r`A school has three lunch periods. To estimate how all of its students feel about the menu, a teacher stands at the cafeteria door during first lunch and questions whichever students she happens to see. Why is her sample not representative of the school?`,
        options: [
          r`Students in the other two lunches had no chance of being chosen`,
          r`Students in one lunch period are too few to give any estimate`,
          r`Students in a cafeteria are not able to judge the school's menu`,
          r`Students must be questioned in writing for a sample to be random`,
        ],
        correctAnswer: 0,
        explanation: r`For a representative sample every member of the population needs an equal chance of selection, and here two thirds of the lunch periods were left out entirely. "Whoever she happens to see" is a convenience sample, not a random one. The number of students, where they are, and whether the questions are written do not decide whether a sample is representative.`,
      },
    ],
  },
  [r`What is sampling bias?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A streaming service wants to estimate the percent of its 2 million subscribers who are satisfied. It emails a survey to the 5,000 subscribers who watched the most hours last month. Which change would remove the sampling bias?`,
        options: [
          r`Email the survey to the 50,000 who watched the most hours`,
          r`Email the survey to the same 5,000 a second time, a month later`,
          r`Email a shorter survey to the 5,000 who watched the most hours`,
          r`Email the survey to 5,000 subscribers who are chosen at random`,
        ],
        correctAnswer: 3,
        explanation: r`The bias comes from how the sample was selected: the heaviest viewers are likely more satisfied than subscribers in general. Only choosing subscribers at random fixes the selection method. Asking more heavy viewers, asking the same ones again, or shortening the survey all keep the same unrepresentative group.`,
      },
      {
        question: r`A town of 30,000 residents is deciding whether to extend library hours. A survey of 400 people, picked at random from those who checked out a book last month, finds that 85% want longer hours. What is the best reason the 85% may not estimate the percent for the whole town?`,
        options: [
          r`The people surveyed numbered 400, too few for a town of 30,000`,
          r`The people surveyed were all library users, not typical residents`,
          r`The people surveyed were picked at random, which hides opinions`,
          r`The people surveyed were asked about hours, which cannot be polled`,
        ],
        correctAnswer: 1,
        explanation: r`The sample was drawn only from people who use the library, and they are more likely than other residents to want longer hours, so the selection method makes the sample unrepresentative of the town. A sample of 400 is large enough for an estimate, random selection is a strength (the problem is the list it was drawn from), and opinions about hours can be surveyed.`,
      },
    ],
  },
  [r`What is the difference between a population parameter and a sample statistic?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A biologist nets a random sample of 50 fish from a lake and finds a mean length of 30 cm. She uses this to estimate the mean length of all fish in the lake. How is the mean length of all fish in the lake best described?`,
        options: [
          r`A parameter, whose value is unknown and is being estimated`,
          r`A parameter, whose value is known to be exactly 30 cm`,
          r`A statistic, whose value is unknown and is being estimated`,
          r`A statistic, whose value is known to be exactly 30 cm`,
        ],
        correctAnswer: 0,
        explanation: r`A number that describes the whole population (all fish in the lake) is a parameter, and it is usually unknown. The 30 cm comes from the 50 sampled fish, so it is the statistic, and it only estimates the parameter. The population mean need not equal 30 cm exactly.`,
      },
      {
        question: r`A state has 4 million registered voters. Which of the following quantities is a sample statistic rather than a population parameter?`,
        options: [
          r`The percent of all the voters in the state who favor a law`,
          r`The mean age of every registered voter living in the state`,
          r`The percent of 500 randomly chosen voters who favor a law`,
          r`The share of the state's 4 million voters who are under 30`,
        ],
        correctAnswer: 2,
        explanation: r`A statistic is computed from a sample, here the 500 voters who were chosen, and is used to estimate the matching value for everyone. The other three quantities each describe all of the state's voters, so they are parameters, whether or not anyone knows their values.`,
      },
    ],
  },
  [r`What does a survey's margin of error tell you?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A report on a random sample of shoppers says the percent of all shoppers who use a store's app is plausibly between 31% and 39%. The range was built as estimate ± margin of error. What were the sample estimate and the margin of error?`,
        options: [
          r`Estimate 35%, margin of error 8 points`,
          r`Estimate 35%, margin of error 4 points`,
          r`Estimate 31%, margin of error 8 points`,
          r`Estimate 39%, margin of error 4 points`,
        ],
        correctAnswer: 1,
        explanation: r`The estimate is the middle of the range, $(31 + 39) \div 2 = 35$, and the margin of error is the distance from the middle to either end, $39 - 35 = 4$ points. A margin of 8 is the full width of the range, not half of it. Taking 31% or 39% as the estimate puts the estimate at an end of the range instead of its center.`,
      },
      {
        question: r`A town has 15,000 registered voters. In a random sample of them, 40% plan to vote in the next election, with a margin of error of 3 percentage points. Which range for the number of all registered voters who plan to vote is plausible?`,
        options: [
          r`Between 5,997 and 6,003 voters`,
          r`Between 6,000 and 6,450 voters`,
          r`Between 5,820 and 6,180 voters`,
          r`Between 5,550 and 6,450 voters`,
        ],
        correctAnswer: 3,
        explanation: r`The plausible percent runs from 37% to 43%. Then $0.37 \times 15{,}000 = 5{,}550$ and $0.43 \times 15{,}000 = 6{,}450$. The range 5,997 to 6,003 treats the margin as 3 voters, 5,820 to 6,180 takes 3% of the 6,000 instead of 3 percentage points of all voters, and 6,000 to 6,450 goes only upward from the estimate.`,
      },
      {
        question: r`In a random sample of a city's workers, the mean commute time is 26.4 minutes, with a margin of error of 1.8 minutes. Which value is NOT a plausible mean commute time for all of the city's workers?`,
        options: [
          r`28.5 minutes`,
          r`24.9 minutes`,
          r`27.8 minutes`,
          r`28.0 minutes`,
        ],
        correctAnswer: 0,
        explanation: r`The plausible range is $26.4 - 1.8 = 24.6$ to $26.4 + 1.8 = 28.2$ minutes. The value 28.5 is above 28.2, so it is outside the range. The values 24.9, 27.8 and 28.0 all lie between 24.6 and 28.2.`,
      },
      {
        question: r`A poll of a random sample estimates that 45% of a county's adults own a bicycle. Using the poll's margin of error, the report says the percent for all adults is plausibly as high as 52%. What is the lowest plausible percent?`,
        options: [
          r`45%`,
          r`41.5%`,
          r`38%`,
          r`31%`,
        ],
        correctAnswer: 2,
        explanation: r`The margin of error is $52 - 45 = 7$ points, and the range extends the same distance below the estimate: $45 - 7 = 38\%$. Answering 45% forgets that the range also goes below the estimate, 41.5% subtracts only half the margin, and 31% subtracts the margin twice.`,
      },
      {
        question: r`In a random sample of 500 students at a large university, 210 say they have a part-time job. The margin of error for the percent is 4 percentage points. Which range is plausible for the percent of all students at the university who have a part-time job?`,
        options: [
          r`42% to 46%`,
          r`38% to 46%`,
          r`34% to 50%`,
          r`40% to 44%`,
        ],
        correctAnswer: 1,
        explanation: r`The sample percent is $210 \div 500 = 42\%$, so the plausible range is $42 - 4 = 38\%$ to $42 + 4 = 46\%$. The range 42% to 46% goes only above the estimate, 34% to 50% applies the margin twice, and 40% to 44% applies only half of it.`,
      },
      {
        question: r`A random sample of teenagers in a state reports a mean of 2.4 hours of homework per night, with a margin of error of 15 minutes. Which range is plausible for the mean for all teenagers in the state?`,
        options: [
          r`2.25 to 2.55 hours`,
          r`2.40 to 2.65 hours`,
          r`2.275 to 2.525 hours`,
          r`2.15 to 2.65 hours`,
        ],
        correctAnswer: 3,
        explanation: r`Fifteen minutes is $15 \div 60 = 0.25$ hour, so the range is $2.4 - 0.25 = 2.15$ to $2.4 + 0.25 = 2.65$ hours. The range 2.25 to 2.55 treats 15 minutes as 0.15 hour, 2.40 to 2.65 goes only above the estimate, and 2.275 to 2.525 uses half of the margin.`,
      },
    ],
  },
  [r`Two survey estimates, each with a margin of error, have overlapping ranges. Can you conclude one population value is larger?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Random samples of two brands of light bulb were tested. Brand X had a mean life of 1,200 hours with a margin of error of 40 hours. Brand Y had a mean life of 1,150 hours with a margin of error of 30 hours. Do the data support the claim that the mean life of all Brand X bulbs is greater?`,
        options: [
          r`Yes, since the sample mean 1,200 is greater than the sample mean 1,150`,
          r`Yes, since the gap of 50 hours is greater than each margin of error`,
          r`No, since the ranges 1,160 to 1,240 and 1,120 to 1,180 overlap`,
          r`No, since the two samples would need the same margin of error`,
        ],
        correctAnswer: 2,
        explanation: r`Brand X's range is $1{,}200 \pm 40$, or 1,160 to 1,240, and Brand Y's is $1{,}150 \pm 30$, or 1,120 to 1,180. Both contain the values from 1,160 to 1,180, so the two true means could be equal. Comparing only the sample means ignores the margins, and comparing the gap with one margin at a time is not the test: the ranges themselves must not overlap. The margins do not have to match.`,
      },
      {
        question: r`A poll of a random sample in City X finds 47% support for a bike lane, and a poll in City Y finds 41%. Both polls have the same margin of error, a whole number of percentage points. What is the largest margin of error for which the two ranges do not overlap?`,
        options: [
          r`2 percentage points`,
          r`3 percentage points`,
          r`5 percentage points`,
          r`6 percentage points`,
        ],
        correctAnswer: 0,
        explanation: r`With margin $m$, the ranges stay apart when $41 + m < 47 - m$, so $2m < 6$ and $m < 3$. The largest whole number is 2, giving 45 to 49 and 39 to 43. With 3 both ranges contain 44, so they overlap. Answers of 5 or 6 compare the 6-point gap with one margin instead of with the two margins together.`,
      },
      {
        question: r`A random sample from School A finds that 35% of students walk to school, with a margin of error of 3 percentage points. A sample from School B has the same margin of error. What is the smallest whole-number percent for School B's sample that supports the conclusion that a larger share of all students walk at School B?`,
        options: [
          r`36%`,
          r`39%`,
          r`41%`,
          r`42%`,
        ],
        correctAnswer: 3,
        explanation: r`School A's range is 32% to 38%. School B's range must lie entirely above 38, so $B - 3 > 38$ and $B > 41$: the smallest whole number is 42, with range 39% to 45%. At 41% the range 38% to 44% still shares the value 38 with School A's. Choosing 36% compares only the estimates, and 39% clears School A's range but ignores School B's own margin.`,
      },
      {
        question: r`Random samples at three schools gave these mean test scores: School P, 74 with a margin of error of 3; School Q, 76 with a margin of error of 2; School R, 80 with a margin of error of 2.5. Which conclusion about the means for all students do the data support?`,
        options: [
          r`School R is higher than School P and School Q`,
          r`School R is higher than School P, and no more`,
          r`School Q is higher than School P, and no more`,
          r`School R is higher than Q, and Q higher than P`,
        ],
        correctAnswer: 1,
        explanation: r`The ranges are P: 71 to 77, Q: 74 to 78, and R: 77.5 to 82.5. Only P and R do not overlap (77 is below 77.5), so only "R is higher than P" is supported. Q and R share 77.5 to 78, and P and Q share 74 to 77, so neither of those pairs can be ordered even though the sample means differ.`,
      },
      {
        question: r`A mayor's approval was 44% in a March poll and 49% in a June poll. Each poll used a random sample and had a margin of error of 3 percentage points. Which values are plausible in BOTH months, showing that the polls do not establish a rise in approval?`,
        options: [
          r`46% to 47%`,
          r`44% to 49%`,
          r`41% to 52%`,
          r`47% to 49%`,
        ],
        correctAnswer: 0,
        explanation: r`March's range is $44 \pm 3$, or 41% to 47%, and June's is $49 \pm 3$, or 46% to 52%. The values from 46% to 47% are in both, so approval may not have changed. The range 44% to 49% just lists the two estimates, 41% to 52% is everything covered by either range, and 47% to 49% subtracts the margin from neither estimate correctly.`,
      },
      {
        question: r`In a random sample of 200 customers at Store 1, 90 were satisfied. In a random sample of 200 customers at Store 2, 112 were satisfied. Each percent has a margin of error of 5 percentage points. Do the data support the claim that a larger percent of all customers are satisfied at Store 2?`,
        options: [
          r`No, because the ranges 35% to 55% and 46% to 66% overlap`,
          r`No, because the two samples of 200 were chosen separately`,
          r`Yes, because the ranges 40% to 50% and 51% to 61% are apart`,
          r`Yes, because any gap between two sample percents is real`,
        ],
        correctAnswer: 2,
        explanation: r`The sample percents are $90 \div 200 = 45\%$ and $112 \div 200 = 56\%$, so the ranges are 40% to 50% and 51% to 61%. They do not overlap, so the data support a larger percent at Store 2. The ranges 35% to 55% and 46% to 66% apply the margin twice. Separate samples are fine, and a gap between sample percents counts only when the ranges are apart.`,
      },
    ],
  },
  [r`Random sampling versus random assignment: what conclusion does each allow?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Study 1 randomly selected 200 students from a school district and recorded who uses flashcards and each student's test score. Study 2 took 200 volunteers from one school and randomly assigned half of them to use flashcards. Which statement about the two designs is correct?`,
        options: [
          r`Study 1 can show cause and effect; Study 2 can generalize to the district`,
          r`Both studies can show cause and effect and generalize to the district`,
          r`Neither study can show cause and effect or generalize to the district`,
          r`Study 1 can generalize to the district; Study 2 can show cause and effect`,
        ],
        correctAnswer: 3,
        explanation: r`Study 1 has random selection from the district, so its results generalize to the district, but nothing was assigned, so it shows only an association. Study 2 has random assignment, so it can show cause and effect, but its volunteers from one school do not represent the district. Each study has one kind of randomness and gets only the conclusion that kind allows.`,
      },
      {
        question: r`A researcher randomly assigns 100 volunteer runners to one of two shoe designs and compares injury rates. She wants the result to apply to all 2,000 members of a city running club. What should she change?`,
        options: [
          r`Assign the 100 volunteer runners to the shoes in alphabetical order`,
          r`Choose the 100 runners at random from all 2,000 of the club's members`,
          r`Let each of the 100 volunteer runners choose the shoe they prefer`,
          r`Double the study so that 200 volunteer runners are randomly assigned`,
        ],
        correctAnswer: 1,
        explanation: r`Generalizing to a population needs random selection from that population, so the 100 runners should be drawn at random from the 2,000 members. Assigning by alphabet or by the runners' own choice would give up the random assignment that supports cause and effect. Using more volunteers still leaves a group that chose itself.`,
      },
    ],
  },
  [r`An experiment has a control group. What is it for?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Sixty students are placed at random into two groups of 30. One group uses a new study app for a month and the other studies as usual. On average, scores rise 8 points in the app group and 6 points in the other group. What does the comparison show?`,
        options: [
          r`About 2 points of the app group's gain can be credited to the app`,
          r`About 8 points of the app group's gain can be credited to the app`,
          r`About 6 points of the app group's gain can be credited to the app`,
          r`About 14 points of the app group's gain can be credited to the app`,
        ],
        correctAnswer: 0,
        explanation: r`The control group is the baseline: students gained 6 points with no app, so only the extra $8 - 6 = 2$ points can be credited to the app. Crediting all 8 points ignores the baseline, 6 points is the gain that happened without the app, and 14 adds the two gains instead of comparing them.`,
      },
      {
        question: r`A farmer tests a new feed on 80 hens placed at random into two groups: 40 hens get the new feed and 40 keep the usual feed. What is the role of the 40 hens that keep the usual feed?`,
        options: [
          r`They make the 80 hens stand for the hens on every farm`,
          r`They make the margin of error for the study equal zero`,
          r`They show how many eggs hens lay without the new feed`,
          r`They show which of the hens would choose the new feed`,
        ],
        correctAnswer: 2,
        explanation: r`The hens on the usual feed are the control group: they give the baseline that the new-feed group is compared with, so a difference can be credited to the feed. Representing other farms would need random selection from those farms. A control group does not remove the margin of error, and the hens were placed by chance, not by choice.`,
      },
    ],
  },
  [r`A poll reports 46 percent with a margin of error of 4 percentage points. Which claims does that support?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A poll of a random sample of a city's voters reports that 53% favor a new stadium, with a margin of error of 2 percentage points. Which statement about all of the city's voters do the results support?`,
        options: [
          r`Exactly 53% favor it, since the sample was chosen at random`,
          r`A majority favor it, since the range 51% to 55% is above 50%`,
          r`A majority is not shown, since the range 49% to 57% has 50%`,
          r`About 2% of the people polled gave an answer that was wrong`,
        ],
        correctAnswer: 1,
        explanation: r`The plausible range is $53 - 2 = 51\%$ to $53 + 2 = 55\%$. Every value in it is above 50%, so a majority is supported. A sample never pins down the exact percent, the range 49% to 57% applies the margin twice, and the margin of error describes sampling variation, not wrong answers.`,
      },
      {
        question: r`A poll of a random sample of voters has a margin of error of 3 percentage points. What is the smallest whole-number percent the poll could report that supports the claim that more than half of all voters favor a candidate?`,
        options: [
          r`51%`,
          r`53%`,
          r`54%`,
          r`56%`,
        ],
        correctAnswer: 2,
        explanation: r`The whole range must be above 50%, so the low end must satisfy $p - 3 > 50$, which gives $p > 53$: the smallest whole number is 54, with range 51% to 57%. At 53% the range starts at exactly 50%, which is not more than half, and at 51% the range reaches down to 48%. A result of 56% works but is not the smallest.`,
      },
      {
        question: r`A poll of a random sample of a town's residents reports that 44% support a curfew, with a margin of error of 5 percentage points. Which claim about all of the town's residents do the results support?`,
        options: [
          r`Fewer than half of the residents support it`,
          r`Exactly 44% of the residents support it`,
          r`Fewer than 40% of the residents support it`,
          r`At least 45% of the residents support it`,
        ],
        correctAnswer: 0,
        explanation: r`The plausible range is $44 - 5 = 39\%$ to $44 + 5 = 49\%$. All of it is below 50%, so "fewer than half" is supported. The exact value 44% is not established. "Fewer than 40%" and "at least 45%" each fit only part of the range, so the poll supports neither.`,
      },
      {
        question: r`A county has 50,000 adults. In a random sample of them, 38% have a library card, with a margin of error of 3 percentage points. Which claim about the adults in the county do the results support?`,
        options: [
          r`Exactly 19,000 of them have a library card`,
          r`More than 19,000 of them have a library card`,
          r`Fewer than 19,000 of them have a library card`,
          r`Fewer than 21,000 of them have a library card`,
        ],
        correctAnswer: 3,
        explanation: r`The plausible range is 35% to 41%, which is $0.35 \times 50{,}000 = 17{,}500$ to $0.41 \times 50{,}000 = 20{,}500$ adults. Every value in the range is below 21,000, so that claim is supported. The figure 19,000 is just 38% of 50,000: the true count may be exactly that, above it or below it, so none of those three claims is established.`,
      },
      {
        question: r`A poll of a random sample of voters reports 57% support for a plan, with a margin of error of 3 percentage points. Which statement about support among all voters is NOT supported by the poll?`,
        options: [
          r`Support among all voters is more than 50%`,
          r`Support among all voters may be as low as 54%`,
          r`Support among all voters may be as high as 60%`,
          r`Support among all voters is no less than 57%`,
        ],
        correctAnswer: 3,
        explanation: r`The plausible range is $57 - 3 = 54\%$ to $57 + 3 = 60\%$. Values below 57% are in the range, so "no less than 57%" is not supported. The whole range is above 50%, so a majority is supported, and 54% and 60% are the two ends of the plausible range.`,
      },
      {
        question: r`A candidate needs more than 50% of the vote to win. A poll of a random sample of voters reports 48% for the candidate, with a margin of error of 3 percentage points. Which statement is correct?`,
        options: [
          r`A loss is established: 48% is less than the 50% needed`,
          r`A win and a loss are both plausible: the range is 45% to 51%`,
          r`A loss is established: the range is 46.5% to 49.5%`,
          r`A win is established: 48% plus 3 points is more than 50%`,
        ],
        correctAnswer: 1,
        explanation: r`The plausible range is $48 - 3 = 45\%$ to $48 + 3 = 51\%$, which holds values on both sides of 50%, so the poll settles neither a win nor a loss. Reading 48% as exact ignores the margin, the range 46.5% to 49.5% uses only half the margin, and looking only at the top of the range ignores everything below it.`,
      },
    ],
  },
  [r`How does the size of a random sample affect the margin of error?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Three polls asked the same question of random samples from the same city, with sample sizes of 250, 1,000 and 4,000. Their margins of error, in some order, were 1.5, 3 and 6 percentage points. Which matching is correct?`,
        options: [
          r`250: 1.5 points; 1,000: 3 points; 4,000: 6 points`,
          r`250: 3 points; 1,000: 6 points; 4,000: 1.5 points`,
          r`250: 6 points; 1,000: 3 points; 4,000: 1.5 points`,
          r`250: 1.5 points; 1,000: 6 points; 4,000: 3 points`,
        ],
        correctAnswer: 2,
        explanation: r`A larger random sample gives a smaller margin of error, so the margins must fall as the sample size rises: 6 points for 250, 3 points for 1,000 and 1.5 points for 4,000. The matching that rises with sample size has the relationship backwards, and the other two do not put the margins in a steady order at all.`,
      },
      {
        question: r`A city wants to estimate the percent of its residents who favor a new park. An online poll open to anyone drew 50,000 responses. A separate survey questioned a random sample of 800 residents. Which result is the better estimate for all residents, and why?`,
        options: [
          r`The sample of 800, since a large size does not remove bias`,
          r`The poll of 50,000, since its margin of error is far smaller`,
          r`The poll of 50,000, since a large size removes any bias`,
          r`The sample of 800, since small samples have smaller margins`,
        ],
        correctAnswer: 0,
        explanation: r`The online poll is a voluntary response sample: people chose to answer, so it is biased, and collecting more responses does not fix a biased method. The random sample of 800 is representative, with a margin of error that honestly describes it. Smaller samples have larger margins of error, not smaller ones, so that reason is wrong even though it names the right survey.`,
      },
    ],
  },
}
