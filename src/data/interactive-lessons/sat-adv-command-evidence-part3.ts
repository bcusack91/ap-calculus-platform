export const lessonData = {
  topicSlug: 'sat-command-evidence-advanced',
  sections: [
    {
      id: 'advce3-intro',
      type: 'text' as const,
      content: `# Command of Evidence: Timed Drill

**Part 3 of 3 — Four Items at Full Difficulty**

Pacing target: 60 seconds per question; a table item can finish in 45. Before you read the options:

1. Write the claim's shape: "A and B," "A but not B," "X only when Y," or "this account, not its rival." On a table item, also decide whether the student credits the cause or doubts it.
2. In a quotation item, underline the restriction that a wrong quotation will break.
3. Eliminate by shape first. Do arithmetic last, and only for the options still standing.`
    },
    {
      id: 'advce3-q1',
      type: 'quiz' as const,
      question: `A student is testing whether a stadium's new express entry lanes shortened waits overall or shortened them for some fans at other fans' expense. About 30 percent of fans used the express lanes. She compiles entry data from the season before and the season after the change.

**Median entry wait, minutes**

| Lanes | Season before | Season after |
|---|---|---|
| General lanes | 12 | 19 |
| Express lanes (new) | not open | 4 |

The student concludes that the express lanes shortened waits for their users while lengthening them for everyone else.

Which choice most effectively uses data from the table to support the student's conclusion?`,
      options: [
        'Express-lane users waited a median of only 4 minutes, a third of the general lanes\' wait the season before.',
        'Express users waited 4 minutes, while general-lane waits rose from 12 minutes before the change to 19 after.',
        'General-lane waits rose from 12 minutes before the change to 19 minutes after it, an increase of 7 minutes.',
        'Express users waited 4 minutes after the change, and general-lane users waited 19 minutes in the same season.'
      ],
      correctAnswer: 1,
      explanation: `The conclusion has two clauses, shorter for express users and longer for everyone else, so the evidence needs the 4-minute wait and the rise from 12 to 19 together. The express-only option supports the first clause and the general-lanes-only option the second. The option giving 4 and 19 in the same season shows a gap but not that general-lane waits grew.`
    },
    {
      id: 'advce3-q2',
      type: 'quiz' as const,
      question: `In her essays, the potter Halima Osei repeatedly denies that craft skill can be transmitted in words. A student claims that Osei's own teaching, as she describes it, relies on staged demonstration and not on explanation: she arranges for students to see what she will not tell them.

Which quotation from Osei's essays most effectively illustrates the student's claim?`,
      options: [
        '"No sentence I have ever spoken, however carefully I chose it, has taught a single student how to center clay."',
        '"My own teacher was nearly silent for my first year at the wheel, and I resented every week of that silence."',
        '"Students ask me again and again for the rule, and each time I tell them, as plainly as I can, that there is no rule."',
        '"When a student\'s cylinders collapse, I sit at the next wheel and throw one slowly, never saying it is for them."'
      ],
      correctAnswer: 3,
      explanation: `The claim needs the positive practice, an arranged and wordless demonstration, and the next-wheel quotation shows it: she sits where she can be watched, throws slowly, and does not say why. The center-clay quotation restates her denial that words teach, which is the premise and not the practice. The silent-teacher quotation concerns her teacher, and the no-rule quotation is a spoken exchange with no demonstration in it.`
    },
    {
      id: 'advce3-q3',
      type: 'quiz' as const,
      question: `Historians have long held that a hilltop fortress fell in a single assault around 1200. Reyhan argues instead that it was abandoned gradually as caravan routes shifted to a coastal road. A student wants archaeological evidence favoring Reyhan's gradual-abandonment account over the assault account.

Which finding, if true, most directly supports Reyhan's account?`,
      options: [
        'The final layers hold no weapons or ash, the storerooms were emptied, and several doorways were bricked shut from outside.',
        'The fortress walls show repairs made in at least four different centuries, the latest of them shortly before the year 1200.',
        'A chronicle from a rival city, written around 1190, describes the fortress as the wealthiest stronghold in the whole region.',
        'A thin layer of ash, dated to around 1200, covers the floors of two rooms beside the fortress\'s main gate and guardhouse.'
      ],
      correctAnswer: 0,
      explanation: `An assault leaves weapons and burning; emptied storerooms and doorways sealed from outside mean people packed and left, which only the abandonment account predicts. The repairs show long occupation, which fits either account. The ash layer is the assault account's evidence, and the chronicle's report of wealth says nothing about how the fortress ended.`
    },
    {
      id: 'advce3-q4',
      type: 'quiz' as const,
      question: `A grocery chain claims that its coupon campaign is winning new customers. A student examines the redemption data.

**Coupon campaign**

| Measure | Figure |
|---|---|
| Shoppers who redeemed a coupon | 8,200 |
| Redeemers enrolled in the loyalty program before the campaign | 7,400 |
| Median store visits by redeemers in the year before the campaign | 14 |

The student concludes that the campaign mostly discounted purchases by people who were already regular customers.

Which choice most effectively uses data from the table to support the student's conclusion?`,
      options: [
        'A total of 8,200 shoppers redeemed at least one coupon, so the campaign reached a large number of customers.',
        'About 800 redeemers were not loyalty members, which shows that the coupons brought new shoppers to the chain.',
        'Of the 8,200 redeemers, 7,400 were already loyalty members, and redeemers had a median of 14 prior visits.',
        'The 800 redeemers who were not loyalty members, unlike the other 7,400, had a median of zero prior visits.'
      ],
      correctAnswer: 2,
      explanation: `The conclusion is about who the redeemers were before the campaign, and the correct option says so twice: 7,400 of 8,200 were already members, with a median of 14 visits in the prior year. The 8,200 total shows the coupons were used, not by whom. The 800 non-members are the chain's evidence, and the table gives no visit figure for them, so the "zero prior visits" option is not in the data.`
    }
  ]
}
