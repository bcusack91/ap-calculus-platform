import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-evidence-quantitative`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A question gives a text, a table and four options full of numbers. Which four things do you read in the table before any option?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A hiking guide describes two trails. The guide notes that the shorter trail has the bigger climb: ______

**Two trails in Harrow Park**

| Trail | Length (km) | Climb (m) |
|---|---|---|
| Ridge | 12 | 300 |
| Creek | 8 | 450 |

Which choice most effectively uses data from the table to complete the statement?`,
        options: [r`the Creek trail is 8 km long and climbs 450 m.`, r`the Creek trail is 450 km long and climbs 8 m.`, r`the Ridge trail is 12 km long and climbs 300 m.`, r`the Creek trail is 8 km long and climbs 300 m.`],
        correctAnswer: 0,
        explanation: r`The column headings give the units: Creek is 8 km long, the shorter trail, and climbs 450 m, the bigger climb. The option with 450 km and 8 m reads each number under the wrong heading. The Ridge option is accurate but describes the longer trail, and 300 m is Ridge's climb, not Creek's.`,
      },
      {
        question: r`A food writer compiled the table below.

**Median wait for a table (minutes)**

| Day | Cafe Lune | Bistro Oro |
|---|---|---|
| Friday | 25 | 40 |
| Sunday | 10 | 15 |

What does the number 25 in the table represent?`,
        options: [r`The median wait, in minutes, at Bistro Oro on a Friday`, r`The median wait, in minutes, at Cafe Lune on a Sunday`, r`The median wait, in minutes, at Cafe Lune on a Friday`, r`The number of tables in use at Cafe Lune on a Friday`],
        correctAnswer: 2,
        explanation: r`The title says every value is a median wait in minutes, and 25 sits in the Friday row under Cafe Lune. Bistro Oro's Friday value is 40, and Cafe Lune's Sunday value is 10. Nothing in the table counts tables, which the title rules out.`,
      },
    ],
  },
  [r`What two tests must an option pass on a table question?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A manager claims that the night shift packs more boxes per hour than the day shift does. One option reads: 'The day shift packed 52 boxes per hour on Monday and 55 on Tuesday.'

**Boxes packed per hour**

| Shift | Monday | Tuesday |
|---|---|---|
| Day | 52 | 55 |
| Night | 61 | 64 |

Which description of the option is correct?`,
        options: [r`It is inaccurate, but it does answer the claim.`, r`It is accurate, but it does not answer the claim.`, r`It is accurate, and it also answers the claim.`, r`It is inaccurate, and it misses the claim too.`],
        correctAnswer: 1,
        explanation: r`The numbers 52 and 55 are in the Day row under Monday and Tuesday, so the option is accurate. The claim compares the night shift with the day shift, and the option never mentions the night shift, so it fails the second test. An option has to pass both tests.`,
      },
      {
        question: r`A text claims that tomatoes cost more in winter than in summer. One option reads: 'Tomatoes cost 3.40 euros per kilogram in summer and 2.10 in winter.'

**Average price (euros per kilogram)**

| Vegetable | Summer | Winter |
|---|---|---|
| Tomatoes | 2.10 | 3.40 |
| Peppers | 2.80 | 3.10 |

Which description of the option is correct?`,
        options: [r`It addresses the claim, but its numbers come from the wrong row.`, r`It matches the table, but it compares the wrong two things.`, r`It matches the table, and it shows just what the claim says.`, r`It addresses the claim, but its numbers sit in the wrong columns.`],
        correctAnswer: 3,
        explanation: r`The option compares summer with winter for tomatoes, which is what the claim is about, but the table gives 2.10 for summer and 3.40 for winter, so the two numbers are swapped between columns. Both numbers are from the Tomatoes row, so the row is right. Because it fails the accuracy test, it cannot be the answer.`,
      },
    ],
  },
  [r`An option states numbers that are true to the table but compares something the text did not ask about. What is this trap called, and can the option be right?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text claims that Lot A is far busier on weekdays than on weekends.

**Cars parked at 9 a.m.**

| Lot | Weekday | Weekend |
|---|---|---|
| A | 80 | 20 |
| B | 140 | 35 |

Which option is accurate but does not answer the claim?`,
        options: [r`Lot B held 80 cars on weekdays, and Lot A held 140.`, r`Lot B held 140 cars on weekdays, and Lot A held 80.`, r`Lot A held 80 cars on weekdays and 20 on weekends.`, r`Lot A held 20 cars on weekdays and 80 on weekends.`],
        correctAnswer: 1,
        explanation: r`Lot B's 140 against Lot A's 80 is true to the table, but it compares two lots when the claim compares weekdays with weekends for Lot A: true but not asked. Lot A's 80 on weekdays and 20 on weekends is the option that does answer the claim. The other two options put numbers in the wrong cells, so they are not accurate.`,
      },
      {
        question: r`A text claims that a farm's east field yields more wheat than its west field. One option states, accurately, that both fields yielded more wheat in 2024 than in 2023.

Why can this option not be the answer?`,
        options: [r`It is accurate, but it compares years when the claim compares fields.`, r`It is accurate, but it compares fields when the claim compares years.`, r`It is inaccurate, since both of the fields yielded less in 2024.`, r`It is inaccurate, since it gives the east field's yield as the west's.`],
        correctAnswer: 0,
        explanation: r`The question says the option is accurate, so the problem is not its numbers. The claim is a comparison between the east field and the west field, and the option compares 2024 with 2023, a different question. This is the true-but-not-asked trap.`,
      },
    ],
  },
  [r`The words before a blank tell you which comparison to make. What do you do for 'highest' or 'least', for 'rose' or 'declined', and for 'gap' or 'difference'?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A travel writer compares rainfall in three towns. The writer notes that Brill was the wettest of the three in January: ______

**Average rainfall (mm)**

| Town | January | July |
|---|---|---|
| Avon | 30 | 85 |
| Brill | 55 | 70 |
| Cray | 45 | 90 |

Which choice most effectively uses data from the table to complete the statement?`,
        options: [r`it received 55 mm that month, against 45 mm in Cray and 30 mm in Avon.`, r`it received 55 mm that month, against 90 mm in Cray and 85 mm in Avon.`, r`it received 70 mm that month, against 45 mm in Cray and 30 mm in Avon.`, r`it received 70 mm in July, up from the 55 mm that it had in January.`],
        correctAnswer: 0,
        explanation: r`'Wettest in January' means scanning the January column: 55 for Brill, 45 for Cray and 30 for Avon. The option with 90 and 85 takes the other towns' values from the July column, and the option setting 70 against 45 and 30 takes Brill's value from July. The option comparing July's 70 with January's 55 reads Brill's row across the two months, which shows a change, not which town was wettest.`,
      },
      {
        question: r`A reviewer tested two phones when new and again after two years of use. The reviewer notes that the gap between the phones reverses with age: ______

**Average battery life (hours)**

| Phone | New | After 2 years |
|---|---|---|
| Model K | 20 | 14 |
| Model R | 18 | 16 |

Which choice most effectively uses data from the table to complete the statement?`,
        options: [r`Model K lasts 6 hours longer when new but 2 hours less after 2 years.`, r`Model R lasts 2 hours longer when new but 2 hours less after 2 years.`, r`Model K lasts 2 hours longer when new and 2 hours longer after 2 years.`, r`Model K lasts 2 hours longer when new but 2 hours less after 2 years.`],
        correctAnswer: 3,
        explanation: r`A gap means subtracting the two phones' values in the same column: 20 minus 18 is 2 hours in Model K's favor when new, and 16 minus 14 is 2 hours in Model R's favor after 2 years. The 6 comes from subtracting across Model K's own row. The other options swap the two phones or keep Model K ahead in both columns.`,
      },
    ],
  },
  [r`Is the row with the highest value also the row with the largest increase?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A manager compared three buildings. The manager writes that one building cut its water use far more than the others did: ______

**Monthly water use (thousand liters)**

| Building | March | April |
|---|---|---|
| North | 90 | 60 |
| South | 45 | 40 |
| West | 70 | 65 |

Which choice most effectively uses data from the table to complete the statement?`,
        options: [r`South, where use fell by 30 thousand liters.`, r`North, where use fell by 30 thousand liters.`, r`South, where use was the lowest in April.`, r`West, where use fell by 5 thousand liters.`],
        correctAnswer: 1,
        explanation: r`Subtract across each row: North fell by 30, South by 5 and West by 5, so North cut the most. South has the lowest April value, 40, but the lowest value is not the largest cut, and South's fall was 5, not 30. West's fall of 5 is accurate but is not far more than the others.`,
      },
      {
        question: r`In a table of sales, Row P goes from 10 in the first year to 40 in the second, and Row Q goes from 80 to 95.

Which statement do the numbers support?`,
        options: [r`Q has the higher value in both years and also the larger increase.`, r`P has the higher value in both years, but Q had the larger increase.`, r`Q has the higher value in both years, but P had the larger increase.`, r`P and Q had equal increases, but Q ended with the higher value.`],
        correctAnswer: 2,
        explanation: r`Q is higher in both years (80 and 95 against 10 and 40). P rose by 30 and Q rose by 15, so P had the larger increase. The highest value and the largest increase belong to different rows here, which is why each row needs its own subtraction.`,
      },
    ],
  },
  [r`A table has a column of counts and a column of percents. What does a percent tell you, and what does it not tell you?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A reporter compared two towns in the last election. The reporter notes that the higher turnout rate did not mean more votes cast: ______

**Voters and turnout**

| Town | Registered voters | Turnout |
|---|---|---|
| Alba | 5,000 | 60% |
| Bren | 2,000 | 75% |

Which choice most effectively uses data from the table to complete the statement?`,
        options: [r`Bren's rate was 75%, and that was 75 votes against Alba's 60 votes.`, r`Bren's rate was 60%, but that was 1,200 votes against Alba's 3,750.`, r`Bren's rate was 75%, but that was 1,500 votes against Alba's 3,000.`, r`Alba's rate was 60%, but that was 5,000 votes against Bren's 2,000.`],
        correctAnswer: 2,
        explanation: r`Bren has the higher rate, 75%, and 75% of 2,000 is 1,500 votes, fewer than Alba's 60% of 5,000, which is 3,000. The option with 75 votes and 60 votes treats the percents as counts. The option with 1,200 and 3,750 swaps the two rates, and the option with 5,000 and 2,000 treats registered voters as votes cast.`,
      },
      {
        question: r`A survey reports that 30% of a factory's night-shift workers and 20% of its day-shift workers drink coffee at work. It does not say how many workers are on each shift.

What can you conclude about the number of coffee drinkers on each shift?`,
        options: [r`Nothing about the counts, since the size of each shift is not given`, r`More night-shift workers than day-shift workers drink coffee at work`, r`Exactly 30 night-shift workers and 20 day-shift workers drink coffee`, r`Half of all the workers on the two shifts together drink coffee`],
        correctAnswer: 0,
        explanation: r`A percent is a share of a group and gives no count without the group's size: 30% of a small night shift could be fewer people than 20% of a large day shift. Saying more night-shift workers drink coffee assumes equal shifts. Reading 30 and 20 as people turns percents into counts, and percents of different groups cannot be added to make half.`,
      },
    ],
  },
  [r`What is the finger check, and what does it catch?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Two farms recorded their apple harvests.

**Apple harvest (crates)**

| Farm | 2021 | 2024 |
|---|---|---|
| Oakes | 300 | 420 |
| Birch | 250 | 430 |

Which option states a farm's increase correctly?`,
        options: [r`Birch's harvest grew by 120 crates, from 250 to 430.`, r`Birch's harvest grew by 180 crates, from 250 to 430.`, r`Oakes's harvest grew by 180 crates, from 300 to 420.`, r`Oakes's harvest grew by 130 crates, from 300 to 430.`],
        correctAnswer: 1,
        explanation: r`Redo each subtraction: 430 minus 250 is 180 for Birch, and 420 minus 300 is 120 for Oakes. The options that give Birch 120 or Oakes 180 attach one farm's increase to the other farm's numbers. Giving Oakes 130 takes 430 from the Birch row, so its end value is wrong.`,
      },
      {
        question: r`A wildlife report covers two wading birds at one marsh. The report notes that not every species became more common: ______

**Birds counted per survey**

| Species | 1990 | 2020 |
|---|---|---|
| Heron | 12 | 30 |
| Egret | 25 | 9 |

Which choice most effectively uses data from the table to complete the statement?`,
        options: [r`egret counts rose from 9 in 1990 to 25 in 2020.`, r`heron counts fell from 30 in 1990 to 12 in 2020.`, r`egret counts fell from 30 in 1990 to 12 in 2020.`, r`egret counts fell from 25 in 1990 to 9 in 2020.`],
        correctAnswer: 3,
        explanation: r`The statement needs a species that declined, and tracing the Egret row gives 25 under 1990 and 9 under 2020. The option with egrets rising from 9 to 25 swaps the two years. The heron option also swaps the years, since herons rose from 12 to 30, and a fall from 30 to 12 gives the egret the heron's numbers, also in swapped years.`,
      },
    ],
  },
  [r`Why can a single value from a table never support a claim about a change or a difference?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text claims that a new filter lowered the level of lead in a school's drinking water. One option states, accurately: 'After the filter was installed, lead in the water measured 3 parts per billion.'

Why can this option not support the claim?`,
        options: [r`One value cannot be trusted: at least three readings are needed.`, r`The value shows a rise: lead went up once the filter was installed.`, r`One value cannot show a drop: the level before the filter is needed.`, r`The value is off topic: the claim is about a filter and not lead.`],
        correctAnswer: 2,
        explanation: r`'Lowered' is a change, and a single reading after the filter shows where the level stood, not that it fell. The level before the filter is needed for comparison. Nothing in the option shows a rise, the number of readings is not the issue, and lead is exactly what the claim is about.`,
      },
      {
        question: r`A text claims that sales of a magazine 'dropped sharply after 2019.'

Which values from a table of yearly sales would you need in order to support the claim?`,
        options: [r`Sales in 2019 and sales in an earlier year`, r`Sales in 2019 and the price in a later year`, r`Sales in 2019 alone, if the figure is low`, r`Sales in 2019 and sales in a later year`],
        correctAnswer: 3,
        explanation: r`A drop after 2019 is a change, so it needs the value in 2019 and a value from a later year to compare with it. An earlier year shows what happened before 2019. A price is a different measure, and one figure alone, however low, cannot show that sales fell.`,
      },
    ],
  },
  [r`A claim has two parts ('A does this, but B does not'). An option gives accurate data for A only. Is it right?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A veterinarian claims: 'The vaccine reduced illness in calves, but not in adult cattle.'

What is the smallest set of values from a table that could support the whole claim?`,
        options: [r`Two: calves with the vaccine and adults with the vaccine`, r`Two: calves with the vaccine and calves without the vaccine`, r`Four: calves and adults, each with and without the vaccine`, r`One: the rate of illness among calves with the vaccine`],
        correctAnswer: 2,
        explanation: r`The claim has two parts. 'Reduced illness in calves' needs calves with and without the vaccine, and 'not in adult cattle' needs adults with and without it: four values. Two vaccinated groups show no effect of the vaccine at all, the two calf values cover only the first part, and one value shows no change.`,
      },
      {
        question: r`A text claims that a new night bus cut late-night taxi use downtown but had no effect on taxi use in the suburbs. One option reports, accurately, that taxi trips downtown fell from 900 to 500 per night.

What is the right verdict on the option?`,
        options: [r`Wrong: it is inaccurate about the trips made downtown.`, r`Right: it shows the larger of the two effects claimed.`, r`Right: accurate data on one part of a claim are enough.`, r`Wrong: it is half right, with nothing about the suburbs.`],
        correctAnswer: 3,
        explanation: r`The option covers the downtown part of the claim and leaves out the suburbs, so it is half right, and half right is wrong. The question says its numbers are accurate. Showing the larger effect, or one part accurately, is never enough when the claim has two parts.`,
      },
    ],
  },
  [r`On a table question that asks for data that weaken a claim, what are the three steps, and which wrong option is most tempting?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text claims that schools that added a breakfast program saw student absences fall. A table lists monthly absences at each of those schools before and after the program began.

If the claim is true, what should the table show for those schools, and what would weaken the claim?`,
        options: [r`Fewer absences after than before; a school with fewer after would weaken it.`, r`Fewer absences after than before; a school with more after would weaken it.`, r`More absences after than before; a school with fewer after would weaken it.`, r`The same absences after as before; any change at a school would weaken it.`],
        correctAnswer: 1,
        explanation: r`The claim says absences fell, so each school should show a smaller number after the program than before it. A school where absences rose shows something else, and that is the data that weaken the claim. A school with fewer absences afterward matches the claim and supports it.`,
      },
      {
        question: r`A text claims that a new bike path increased cycling to school at both schools it serves. The question asks for data that weaken the claim, and a student chooses: 'At Reed, cyclists rose from 40 to 65.'

**Students cycling to school per day**

| School | Before the path | After the path |
|---|---|---|
| Reed | 40 | 65 |
| Hale | 30 | 28 |

What is the right verdict on the student's choice?`,
        options: [r`It is accurate but supports the claim; the Hale row is what weakens it.`, r`It is accurate and weakens the claim; a rise at Reed is the problem.`, r`It is inaccurate; the number of cyclists at Reed fell from 65 to 40.`, r`It is inaccurate; 40 and 65 are the numbers for Hale and not Reed.`],
        correctAnswer: 0,
        explanation: r`Reed's row does read 40 before and 65 after, so the choice is accurate, but a rise is what the claim predicts, so it supports the claim. The row that shows something else is Hale, where cyclists went from 30 to 28. On a weaken question, accurate data that match the claim are the most tempting wrong option.`,
      },
    ],
  },
  [r`A claim says something happened at EVERY site or in ALL groups. How much data does it take to weaken it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A brochure claims that rents rose in all three of a city's districts. A table shows the North district going from 900 to 1,050, the Center district from 1,200 to 1,300, and the South district from 800 to 780.

Which statement about the claim is correct?`,
        options: [r`The South row is enough to weaken it, though two districts rose.`, r`Two rising rows outweigh one falling row, so the claim stands.`, r`The Center row weakens it, since the Center's rise was smallest.`, r`No one row can weaken it; most districts would have to fall.`],
        correctAnswer: 0,
        explanation: r`A claim about all three districts fails if even one district goes the other way, and the South fell from 800 to 780. It does not matter that two districts rose. The Center rose by 100, which fits the claim even though the North's rise of 150 was larger.`,
      },
      {
        question: r`A principal claims that the reading pass rate improved from fall to spring in every grade.

**Students passing the reading test**

| Grade | Fall | Spring |
|---|---|---|
| 6 | 70% | 78% |
| 7 | 66% | 66% |
| 8 | 81% | 85% |

Which choice best describes data from the table that weaken the claim?`,
        options: [r`Grade 6's pass rate rose from 70% in fall to 78% in spring.`, r`Grade 7's pass rate was 66% in fall and was still 66% in spring.`, r`Grade 8's pass rate fell from 85% in fall to 81% in spring.`, r`Grade 7's pass rate in fall was 66%, the lowest of that season.`],
        correctAnswer: 1,
        explanation: r`'Every grade' fails if one grade did not improve, and grade 7 stayed at 66%. Grade 6's rise is accurate but supports the claim. The grade 8 option swaps fall and spring, since grade 8 rose from 81% to 85%, and grade 7 having the lowest fall rate is one season only, so it shows no lack of improvement.`,
      },
    ],
  },
  [r`A claim says that one thing CAUSED a change. Which data in a table weaken it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Town A installed new streetlights, and its night accidents fell from 50 to 30 a month. An official claims that the lights caused the drop. In Town B, which installed no lights, night accidents went from 48 to 47 over the same period.

What do the Town B data do to the official's claim?`,
        options: [r`They fit the claim: without the lights, accidents barely changed.`, r`They weaken the claim: without the lights, accidents fell as much.`, r`They weaken the claim: Town B started with fewer accidents.`, r`They do nothing: a town with no lights cannot be compared.`],
        correctAnswer: 0,
        explanation: r`The group without the cause weakens a claim only if it changed just as much. Town B fell by 1 while Town A fell by 20, so the drop did not happen without the lights, and the data fit the claim. Town B's slightly lower starting number is not a change, and a town without the lights is exactly the comparison needed.`,
      },
      {
        question: r`A company says that its training course caused a rise in the sales of the employees who took it.

Which row of a sales table would you look at first to test for a weakness in the claim?`,
        options: [r`Employees who took the course, to see whether their sales really rose`, r`Employees who took the course twice, to see whose sales rose the most`, r`Employees who skipped the course, to see whether their sales rose too`, r`Employees who taught the course, to see what sales they expected`],
        correctAnswer: 2,
        explanation: r`A cause claim is tested with the group that did not get the cause. If employees who skipped the course had the same rise, something else raised sales. The row for employees who took the course only confirms the result the company reports, and the other rows are not comparisons without the cause.`,
      },
    ],
  },
  [r`An option sums up a table with a trend phrase such as 'fell steadily' or 'rose with each step.' How do you check it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`One option on a question about the table below reads: 'Membership grew each year, from 300 in 2022 to 350 in 2024.'

**Members of a cycling club**

| Year | Members |
|---|---|
| 2022 | 300 |
| 2023 | 290 |
| 2024 | 350 |

What is the right verdict on the option?`,
        options: [r`It describes the table wrongly: membership fell from 350 to 300.`, r`It describes the table correctly: 350 is larger than 300.`, r`It describes the table correctly: 290 is close to 300.`, r`It describes the table wrongly: membership dipped to 290 in 2023.`],
        correctAnswer: 3,
        explanation: r`The end values 300 and 350 are real, but 'each year' fails at the middle step, where membership fell from 300 to 290. Checking only the first and last values misses that dip. Membership did not fall from 350 to 300, and a dip of any size means it did not grow each year.`,
      },
      {
        question: r`A harbor report describes ferry traffic over one summer. The report notes that ridership jumped in midsummer and then leveled off: ______

**Average daily ferry passengers**

| Month | Passengers |
|---|---|
| June | 800 |
| July | 1,400 |
| August | 1,350 |

Which choice most effectively uses data from the table to complete the statement?`,
        options: [r`it rose from 800 in June to 1,350 in July and was 1,400 in August.`, r`it rose from 800 in June to 1,400 in July and was 1,350 in August.`, r`it rose with each month, from 800 in June to 1,400 in August.`, r`it fell with each month, from 1,400 in June to 800 in August.`],
        correctAnswer: 1,
        explanation: r`A jump and then leveling off means a large rise from June to July (800 to 1,400) and little change in August (1,350). The option with 1,350 in July swaps the last two months. 'Rose with each month' is wrong at the last step and gives August the July value, and 'fell with each month' reverses the table.`,
      },
    ],
  },
}
