import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-evidence-quantitative`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`A question gives a text, a table and four options full of numbers. Which four things do you read in the table before any option?`]: {
    question: r`A ranger compiled the table below.

**Annual visitors to two parks (thousands)**

| Park | 2015 | 2025 |
|---|---|---|
| Pine Ridge | 40 | 65 |
| Salt Flats | 120 | 90 |

Which statement reads the table correctly?`,
    options: [r`Pine Ridge had only 65 visitors in 2025.`, r`Pine Ridge had 65,000 visitors in 2015.`, r`Salt Flats had 65,000 visitors in 2025.`, r`Pine Ridge had 65,000 visitors in 2025.`],
    correctAnswer: 3,
    explanation: r`The title says the values are in thousands, so the 65 in the Pine Ridge row and the 2025 column means 65,000 visitors. Reading it as 65 visitors ignores the units. The 2015 value for Pine Ridge is 40 thousand, and the Salt Flats value for 2025 is 90 thousand.`,
  },
  [r`What two tests must an option pass on a table question?`]: {
    question: r`A baker tested two flours. She notes that loaves made with rye flour rose less than loaves made with wheat flour: ______

**Average loaf height (cm)**

| Flour | After 1 hour | After 2 hours |
|---|---|---|
| Wheat | 9 | 14 |
| Rye | 6 | 8 |

Which choice most effectively uses data from the table to complete the statement?`,
    options: [r`after 2 hours, rye loaves stood 14 cm high and wheat loaves 8 cm.`, r`after 2 hours, rye loaves stood 8 cm high and wheat loaves 14 cm.`, r`wheat loaves stood 9 cm high after 1 hour and 14 cm after 2 hours.`, r`rye loaves stood 6 cm high after 1 hour and 8 cm after 2 hours.`],
    correctAnswer: 1,
    explanation: r`The statement compares rye with wheat, and the table gives 8 cm for rye and 14 cm for wheat after 2 hours, so that option is accurate and answers the claim. The option with 14 for rye and 8 for wheat answers the claim but swaps the rows. The other two are accurate, but each follows one flour over time and compares nothing with the other flour.`,
  },
  [r`An option states numbers that are true to the table but compares something the text did not ask about. What is this trap called, and can the option be right?`]: {
    question: r`A club's report notes that evening sessions drew more members than morning sessions in both months: ______

**Members attending, by session**

| Session | May | June |
|---|---|---|
| Morning | 30 | 34 |
| Evening | 48 | 51 |

Which choice most effectively uses data from the table to complete the statement?`,
    options: [r`morning sessions drew 48 in May and 51 in June, against 30 and 34 in the evening.`, r`evening sessions drew 48 in May and 51 in June, against 30 and 34 in the morning.`, r`morning attendance rose from 30 members in May to 34 members in June, a gain of 4.`, r`evening attendance rose from 48 members in May to 51 members in June, a gain of 3.`],
    correctAnswer: 1,
    explanation: r`The statement compares evening with morning in each month, and the table gives 48 against 30 in May and 51 against 34 in June. The two options about attendance rising from May to June are true to the table, but they compare months, which the statement did not ask about. The remaining option swaps the two rows.`,
  },
  [r`The words before a blank tell you which comparison to make. What do you do for 'highest' or 'least', for 'rose' or 'declined', and for 'gap' or 'difference'?`]: {
    question: r`A report states: 'Of the three clinics, Dover saw the largest decline in average wait time between 2020 and 2024.' The table lists each clinic's average wait in 2020 and in 2024.

What do you do in the table to check the statement?`,
    options: [r`Scan down the 2024 column to find the smallest single value`, r`Scan down the 2020 column to find the largest single value`, r`Read across each clinic's row and subtract to find its change`, r`Read Dover's row alone and note the value it shows for 2024`],
    correctAnswer: 2,
    explanation: r`A decline is a change over time, so read each clinic's row from 2020 to 2024 and subtract; 'largest' then means comparing those changes. Scanning one column finds the highest or lowest value in one year, which is a different comparison. Dover's row alone cannot show that its decline was the largest.`,
  },
  [r`Is the row with the highest value also the row with the largest increase?`]: {
    question: r`A school adviser reviewed club membership. The adviser's report names the club that gained the most members over the period: ______

**Club members**

| Club | 2020 | 2024 |
|---|---|---|
| Chess | 60 | 70 |
| Robotics | 25 | 55 |
| Drama | 40 | 50 |

Which choice most effectively uses data from the table to complete the statement?`,
    options: [r`Chess, which grew from 60 members to 70.`, r`Chess, which had 70 members in 2024.`, r`Robotics, which grew from 25 members to 55.`, r`Drama, which grew from 40 members to 55.`],
    correctAnswer: 2,
    explanation: r`Subtract across each row: Robotics gained 30, and Chess and Drama gained 10 each, so Robotics gained the most. Chess has the highest value, 70, but the highest value is not the largest increase, and its gain of 10 is accurate but not the most. The Drama option takes 55 from the Robotics row.`,
  },
  [r`A table has a column of counts and a column of percents. What does a percent tell you, and what does it not tell you?`]: {
    question: r`A trainer compiled the table below for two teams.

**Injuries last season**

| Team | Players | Percent injured |
|---|---|---|
| Hawks | 40 | 25% |
| Lions | 20 | 40% |

Which statement do the data support?`,
    options: [r`The Hawks had more injured players: 10, against 8 for the Lions.`, r`The Lions had more injured players: 40, against 25 for the Hawks.`, r`The Hawks had more injured players: 40, against 20 for the Lions.`, r`The Lions had more injured players: 16, against 10 for the Hawks.`],
    correctAnswer: 0,
    explanation: r`A percent is a share of its own group: 25% of 40 is 10 Hawks, and 40% of 20 is 8 Lions, so the Hawks had more injured players even with the lower percent. The option with 40 and 25 reads the percents as counts. The option with 40 and 20 uses the team sizes, and 16 is not 40% of 20.`,
  },
  [r`What is the finger check, and what does it catch?`]: {
    question: r`A student wrote this sentence about the table below: 'The East branch had 280 visits on Sunday.'

**Library visits last weekend**

| Branch | Saturday | Sunday |
|---|---|---|
| Main | 410 | 280 |
| East | 150 | 190 |

What does tracing 280 to its row and column show?`,
    options: [r`280 is East's Saturday value, and East's Sunday value is 190.`, r`280 is Main's Saturday value, and East's Sunday value is 150.`, r`280 is East's Sunday value, so the sentence is accurate.`, r`280 is Main's Sunday value, and East's Sunday value is 190.`],
    correctAnswer: 3,
    explanation: r`The number 280 sits in the Main row under Sunday. East's Sunday value is 190, so the sentence takes a number from the row above. East's Saturday value is 150 and Main's Saturday value is 410, so the other readings misplace the cells as well.`,
  },
  [r`Why can a single value from a table never support a claim about a change or a difference?`]: {
    question: r`A coach claims that the swimmers' resting heart rate fell during a twelve-week program.

**Average resting heart rate (beats per minute)**

| Group | Week 1 | Week 12 |
|---|---|---|
| Swimmers | 72 | 64 |
| Non-swimmers | 73 | 72 |

Which choice best describes data from the table that support the claim?`,
    options: [r`The swimmers' rate was 64 in week 1 and 72 in week 12.`, r`The swimmers' rate in week 12 was 64, the lowest in the table.`, r`The swimmers' rate was 72 in week 1 and 64 in week 12.`, r`The swimmers' rate in week 1 was 72, below the non-swimmers' 73.`],
    correctAnswer: 2,
    explanation: r`A fall is a change, so the support has to give the swimmers' two values in order: 72 in week 1 and 64 in week 12. The option with 64 as the lowest value gives one cell, which cannot show a fall. The week 1 comparison with non-swimmers is one moment in time, and the remaining option swaps the two weeks.`,
  },
  [r`A claim has two parts ('A does this, but B does not'). An option gives accurate data for A only. Is it right?`]: {
    question: r`A chemist claims that adding salt lowers the freezing point of water but that adding sand does not.

**Freezing point (°C)**

| Sample | Freezing point |
|---|---|
| Plain water | 0 |
| Water with salt | -6 |
| Water with sand | 0 |

Which choice best describes data from the table that support the claim?`,
    options: [r`Water froze at 0°C when plain and at -6°C once salt had been added to the sample.`, r`Water froze at 0°C when plain and at 0°C once sand had been added to the sample.`, r`Water with salt added froze at -6°C, the lowest freezing point shown in the table.`, r`Water froze at 0°C when plain, at -6°C with salt added and at 0°C with sand added.`],
    correctAnswer: 3,
    explanation: r`The claim has two parts, so the support needs plain water compared with both the salt sample and the sand sample. The option with only plain water and salt shows the first part, and the option with only plain water and sand shows the second: each is half right. The lowest value alone compares nothing.`,
  },
  [r`On a table question that asks for data that weaken a claim, what are the three steps, and which wrong option is most tempting?`]: {
    question: r`A trainer claims that runners who stretch before a race finish faster and report less soreness afterward than runners who do not stretch.

**Race results, by group**

| Group | Finish time (min) | Soreness (1 to 10) |
|---|---|---|
| Stretch | 52 | 6 |
| No stretch | 55 | 4 |

Which choice best describes data from the table that weaken the claim?`,
    options: [r`The stretch group reported soreness of 6, against 4 for the other group.`, r`The stretch group reported soreness of 4, against 6 for the other group.`, r`The stretch group finished in 52 minutes, against 55 for the other group.`, r`The stretch group finished in 55 minutes, against 52 for the other group.`],
    correctAnswer: 0,
    explanation: r`If the claim were true, the stretch group would show lower soreness, but the table shows 6 against 4, so the soreness column weakens the claim. The finish times of 52 against 55 are accurate but support the claim, which is the tempting mistake. The other two options swap the rows and do not match the table.`,
  },
  [r`A claim says something happened at EVERY site or in ALL groups. How much data does it take to weaken it?`]: {
    question: r`A manager claims that new registers shortened the average checkout time at both of the company's stores.

**Average checkout time (seconds)**

| Store | Old registers | New registers |
|---|---|---|
| Elm | 95 | 70 |
| Bay | 88 | 104 |

Which choice best describes data from the table that weaken the claim?`,
    options: [r`At Bay, checkout time fell from 104 seconds to 88 with the new registers.`, r`At Bay, checkout time rose from 88 seconds to 104 with the new registers.`, r`At Elm, checkout time fell from 95 seconds to 70 with the new registers.`, r`At Elm, checkout time was 95 seconds with the old registers, above Bay's 88.`],
    correctAnswer: 1,
    explanation: r`The claim covers both stores, so one store where the time got longer weakens it: at Bay it rose from 88 to 104 seconds. The option with Bay falling from 104 to 88 puts the numbers in the wrong columns. Elm's fall from 95 to 70 is accurate but supports the claim, and comparing the two stores under the old registers shows no change at all.`,
  },
  [r`A claim says that one thing CAUSED a change. Which data in a table weaken it?`]: {
    question: r`A chain ran a radio ad for one of its two stores. An executive claims that the ad caused that store's sales to rise.

**Average weekly sales (units)**

| Store | Before the ad | After the ad |
|---|---|---|
| With the ad | 200 | 260 |
| Without the ad | 190 | 250 |

Which choice best describes data from the table that weaken the claim?`,
    options: [r`Sales rose by 60 at the store without the ad, the same rise as at the store with it.`, r`Sales rose from 200 to 260 at the store with the ad, a gain of 60 units a week.`, r`Sales after the ad were 260 at the store with it, above the other store's 250.`, r`Sales before the ad were 190 at the store without it, below the other store's 200.`],
    correctAnswer: 0,
    explanation: r`The store without the ad rose from 190 to 250, a gain of 60, the same as the gain from 200 to 260 at the store with the ad. A group that never got the cause changed just as much, so the ad is probably not the reason. The rise at the store with the ad supports the claim, and comparing the stores at one time shows no change.`,
  },
  [r`An option sums up a table with a trend phrase such as 'fell steadily' or 'rose with each step.' How do you check it?`]: {
    question: r`A park ranger recorded the table below.

**Deer counted in the spring survey**

| Year | Deer |
|---|---|
| 2021 | 140 |
| 2022 | 155 |
| 2023 | 120 |

Which choice describes the data accurately?`,
    options: [r`The count rose from 140 to 155 and then fell to 120.`, r`The count fell steadily, from 140 in 2021 to 120 in 2023.`, r`The count rose steadily, from 120 in 2021 to 155 in 2023.`, r`The count held steady at about 140 in all three years.`],
    correctAnswer: 0,
    explanation: r`Step by step, the count went up from 140 to 155 and then down to 120. 'Fell steadily' uses the real first and last values but skips the rise in 2022. 'Rose steadily' puts 120 in the wrong year, and a swing from 155 to 120 is not holding steady.`,
  },
}
