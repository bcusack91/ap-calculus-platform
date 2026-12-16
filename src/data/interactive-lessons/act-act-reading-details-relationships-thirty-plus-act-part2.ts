export const lessonData = {
  topicSlug: 'act-reading-details-relationships-thirty-plus-act',
  sections: [
    {
      id: 'rdrt2-causes',
      type: 'text' as const,
      content: `# Details & Relationships: 30+

**Part 2 of 3 — Disputed Causes and Tangled Timelines**

Reminder: the cause follows *because* and *due to*; the effect follows *so* and *as a result*. Hard cause items add a second voice.

### Two explanations in one passage

Many hard passages give a **popular explanation**, then a researcher's **better one**. Label both before reading the choices:

| Whose view | Role |
|------|------|
| Popular or earlier | the explanation being corrected |
| Researcher or record | what the stem usually asks for |

Then check the stem's owner. "According to Kim" wants Kim's cause; "the passage indicates" wants what the passage treats as fact.

### Reversed causes

When a passage corrects a story, the popular cause is often really an **effect**: the mill closed because the workers had left, not the reverse. Hard wrong choices flip that arrow.

### Worked hard example

> Locals say the Brask canal fell silent in the 1880s because the new railway stole its freight. Shipping records disagree. Barge traffic had already fallen by two-thirds by 1875, after drought left the canal too shallow for loaded barges three summers running and merchants moved their contracts to wagon firms. The railway reached Brask in 1881, when there was little canal freight left to take.

According to the passage, canal traffic declined mainly because:

- the railway took away its freight.
- merchants turned to the railway in 1881.
- low water kept loaded barges from moving.
- wagon firms cut their prices to win contracts.

**Reasoning.** The railway is the locals' view; the records name the drought. Answer: **low water kept loaded barges from moving**. The 1881 choice is too late to explain a fall that was mostly over by 1875, and the wagon prices are unstated.

> The trap: the popular cause comes first and sounds settled. Ask whose explanation the stem wants.`
    },
    {
      id: 'rdrt2-q1',
      type: 'quiz' as const,
      question: `For decades, guidebooks explained the collapse of the Halvard fishing fleet by pointing to a ban on herring nets that the national government imposed in 1964. Historian Ruth Asante, working from the harbor's own landing books, rejects that account. The herring catch, she found, had been shrinking since the early 1950s, as larger trawlers from abroad fished the same banks year-round. By 1964 the Halvard boats were landing a fifth of their former haul, and many owners had already sold their boats. The ban, in Asante's view, was the government's response to a fishery that was already emptied, not the reason the fleet failed.

According to Asante, the fleet failed mainly because:`,
      options: [
        `the 1964 ban on herring nets ended the catch.`,
        `owners sold off their boats before the ban.`,
        `foreign trawlers had fished out the banks.`,
        `the government closed the banks in 1950.`
      ],
      correctAnswer: 2,
      explanation: `Asante traces the shrinking catch to larger foreign trawlers fishing the banks year-round, which is the fished-out banks in other words. The net ban is the guidebooks' explanation, which she rejects as a response rather than a cause. The owners selling their boats is an effect of the shrinking catch, and no closure in 1950 is mentioned.`
    },
    {
      id: 'rdrt2-q2',
      type: 'quiz' as const,
      question: `The Kessler Opera House closed in 1931, and the usual story is that a fire that year ruined it. The fire was real, but it was small: it scorched one dressing room, and the insurer paid for repairs within a month. The account books show a long slide instead. Touring companies had stopped booking the hall after 1924, when the railway cut the town's passenger service, and without them the house lost money for six straight seasons. By 1929 the owners had begun selling the seats and the stage machinery. They closed the doors because nothing was left to stage.

According to the passage, touring companies stopped booking the opera house because:`,
      options: [
        `the railway had ended passenger service.`,
        `a fire had damaged one of its dressing rooms.`,
        `the owners had sold the seats and the stage.`,
        `it had lost money for six seasons in a row.`
      ],
      correctAnswer: 0,
      explanation: `The companies stopped coming "after 1924, when the railway cut the town's passenger service." The six losing seasons and the sale of the seats are reversed: both followed from losing the touring companies. The fire is the usual story's cause, and it came in 1931, seven years too late to explain the bookings.`
    },
    {
      id: 'rdrt2-timelines',
      type: 'text' as const,
      content: `### Tangled timelines

Hard sequence passages stack "had" verbs and hide one event inside a clause. Three rules:

- **A reported event dates from when it happened**, not from when a character learns of it. A letter read today can describe something months old.
- **"By then" and "already"** place an event before the anchor they mention.
- **Write a number line** of dates or anchors and place every choice on it before answering.

### How strong is the causal claim?

Some stems ask which statement about a cause "is best supported." Match the passage's **strength**. If other changes happened at the same time, or an expert says a factor "may have" helped, the supported answer is hedged: one cause among several. "Only," "proved" and reversed choices fail.

### Worked hard example

> Dev read his brother's email on the train platform, the morning his new job began. It said their grandmother's shop had been sold in March, a week after Dev had accepted the job by phone. Dev had applied in January, on the day his brother first warned him that the shop was struggling.

Which of the following happened first?

- Dev reads his brother's email.
- The grandmother's shop is sold.
- Dev accepts the new job by phone.
- Dev's brother warns him about the shop.

**Number line.** January: the warning, and the application that same day. Early March: Dev accepts. A week later: the shop is sold. Later still: the job begins and Dev reads the email. First: **Dev's brother warns him about the shop**.

> The trap: the sale sits in a "had been" clause and feels like the oldest event, yet it came after the acceptance. Date every event.`
    },
    {
      id: 'rdrt2-q3',
      type: 'quiz' as const,
      question: `By the time Hana opened the box of her father's slides, the projector she had bought to view them had already broken twice. The box had arrived in May, sent by her aunt, who had found it while clearing out the farmhouse after the funeral. Hana had left it unopened through the summer. In the first slide she held up to the window, her father stood beside a car she had never seen, on a road she knew: the road to the farm, before it was paved. Her aunt had once told her that the paving was finished the year Hana was born.

Which of the following events happened first?`,
      options: [
        `Hana buys a projector to view the slides.`,
        `Hana's aunt clears out the farmhouse.`,
        `The road to the farm is paved.`,
        `Hana's father poses beside a car.`
      ],
      correctAnswer: 3,
      explanation: `The slide shows the road "before it was paved," so the photograph of the father predates the paving, which itself came the year Hana was born. Choosing the paving misses that the photo shows the road before it. The aunt's clearing out and the projector both came after the funeral, decades later.`
    },
    {
      id: 'rdrt2-q4',
      type: 'quiz' as const,
      question: `In the fall of 2021, Linden High School moved its start time from 7:30 to 8:30 a.m. By spring, average attendance in first-period classes had risen from 88 to 94 percent. The district newsletter announced that the later start had "solved" the attendance problem. That same fall, however, the school also added a second bus route and began texting parents whenever a student missed first period. A researcher who reviewed the numbers wrote that the later start "likely played a part" but that the data could not show how large a part.

Which statement about the rise in attendance is best supported by the passage?`,
      options: [
        `The later start time by itself explains the whole rise.`,
        `The later start was probably one of several causes.`,
        `The texts to parents, not the start time, caused the rise.`,
        `The rise in attendance led the school to start later.`
      ],
      correctAnswer: 1,
      explanation: `Two other changes came the same fall, and the researcher says only that the later start "likely played a part," so a hedged claim of one cause among several fits. The "by itself" choice repeats the newsletter's overstatement, and crediting the texts alone is just as unproven. "The rise in attendance led the school to start later" reverses the order: the start time changed before attendance rose.`
    }
  ]
}
