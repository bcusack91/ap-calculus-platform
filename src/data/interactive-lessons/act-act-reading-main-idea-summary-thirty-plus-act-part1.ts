export const lessonData = {
  topicSlug: 'act-reading-main-idea-summary-thirty-plus-act',
  sections: [
    {
      id: 'rmit1-survivor',
      type: 'text' as const,
      content: `# Main Ideas & Summaries: 30+

**Part 1 of 3 — Turns and Qualified Claims**

Reminder: the main idea covers the whole passage. On hard items it is the **final weighed position**, built over several moves and rarely stated up front.

### Three setups that hide the point

- **Rejected ideas, then a survivor**, usually hedged.
- **Failed tries, then a lesson**: the point is what the pattern of tries taught.
- **Hype, then an audit**: early claims, then mixed findings.

### Worked example

> Why do some city songbirds sing at night? One idea blamed streetlights that fool birds into sensing dawn, yet birds sang on unlit blocks too. Another blamed warmth, but night singing peaked in cold months. Ecologist Ana Ferro found that it tracked daytime traffic: the louder a road by day, the more birds sang after dark, when they could be heard. Ferro calls the noise link the strongest lead so far, not a settled answer.

The main idea of the passage is that night singing in city birds:
- is caused by streetlights that make birds mistake night for dawn.
- most likely lets birds be heard over noise, though this is unproven.
- has been fully explained by recent research on traffic noise.
- is more common in the cold months than in the warmer ones.

**Reasoning.** Two ideas fall; one survives with a hedge. The second choice keeps both. The first is a **rejected idea**. The fourth is **true but narrow**: evidence used to knock out warmth.

**Trap.** "Fully explained" names the right cause, so strong students take it. It is **extreme**: it erases "not a settled answer." On hard items the strength of the claim is part of the answer.`
    },
    {
      id: 'rmit1-q1',
      type: 'quiz' as const,
      question: `On the hillsides above Lake Orrin, nearly every pine leans toward the north. Visitors usually blame the wind, but the strongest winds there blow from the north, which should push the trunks the other way. Others guess that the trees lean toward sunlight, yet at that latitude the sun stands in the southern sky. Soil scientist Halvard Ness offers a third account. The slopes there face north, and each spring the thawing top layer of soil slides a few millimeters downhill, tilting young roots with it. Over decades, the creep adds up. Ness has measured the movement on only one slope so far and calls his idea the one explanation that fits the facts he has, pending tests on other hillsides.

The main idea of the passage is that the pines above Lake Orrin:`,
      options: [
        `lean because the strong northern winds have pushed them for years.`,
        `lean toward sunlight that reaches the slopes from the southern sky.`,
        `prove that slow soil creep has tilted every tree on such slopes.`,
        `most likely lean from soil creep, an idea still awaiting tests.`
      ],
      correctAnswer: 3,
      explanation: `The passage knocks out wind and sunlight, then presents soil creep as the explanation that fits so far, with more tests to come; the right choice keeps both the cause and the hedge. The wind and sunlight choices are rejected ideas, and each points the wrong way, since a north wind or a southern sun would tilt the trees south. The choice that says the pines "prove" creep tilted every tree is extreme, because Ness has measured only one slope.`
    },
    {
      id: 'rmit1-q2',
      type: 'quiz' as const,
      question: `For eleven years I wrote the obituaries for the Corley Ledger, and my first ones were lists: born here, worked there, survived by these. Families thanked me politely and, I suspect, never read them twice. So I began interviewing friends and printing their praise, and the pieces grew warmer and more alike. Everyone was generous; everyone lit up a room. The change came with a retired mail carrier named Hollis. His daughter mentioned that he had learned which dogs on his route liked to be greeted by name. I built the whole piece around that one habit. It was the only obituary I wrote that strangers clipped and mailed to me, and after it I stopped asking families what their relative was like and started asking what that person did.

The main idea of the passage is that:`,
      options: [
        `one telling habit can show a person more truly than a list or praise.`,
        `families rarely read the obituaries that newspapers print about them.`,
        `the warm praise of friends is the most important part of an obituary.`,
        `a retired mail carrier named Hollis knew every dog on his route by name.`
      ],
      correctAnswer: 0,
      explanation: `The narrator tries lists, then praise, and finds both fall flat; the Hollis piece shows that one specific habit captures a person best, which is why the narrator changes the question they ask families. The praise choice is reversed, since praise made the pieces "more alike." The choice about families not reading obituaries overstates a guess about the narrator's early work, and the Hollis detail is the example, not the point it proves.`
    },
    {
      id: 'rmit1-position',
      type: 'text' as const,
      content: `### The author's overall position

Hard items often ask for the author's **overall position**. Map three moves:

1. **Grant**: the point the author concedes to the other side.
2. **Answer**: the author's response, which sets the direction (for or against).
3. **Limit**: the condition or scope: "only where," "on balance," "mainly for."

The right answer keeps the **direction and the limit**. Wrong answers: the grant as the verdict (**reversed**), the direction without the limit (**extreme**), or true evidence bent into a verdict the author refuses (**overturned**).

### Worked example

> When the town of Pell offered remote workers a thousand-dollar moving grant, boosters predicted a rebirth. Economist Rosa Ilin tracked the program for four years. About two hundred newcomers arrived, and the café and hardware store had their best years. But most newcomers worked for distant firms and shopped online, so the gains reached two or three businesses while rents rose for everyone. Ilin calls the grant a narrow success: real money came in, but it reached few local hands.

The main idea of the passage is that Pell's moving grant:
- revived the town's whole economy, as its supporters predicted.
- brought real gains that reached only a few local businesses.
- failed because newcomers shopped online instead of in town.
- raised rents for the people who already lived in Pell.

**Reasoning.** Grant: newcomers came and two shops boomed. Answer and limit: a success, but narrow. The second choice keeps both. The first repeats the **hype** the passage audits. The fourth is **true but narrow**.

**Trap.** "Failed because newcomers shopped online" uses real evidence, but Ilin calls the grant a success. When evidence and verdict pull apart, the author's verdict wins.`
    },
    {
      id: 'rmit1-q3',
      type: 'quiz' as const,
      question: `Hundreds of public libraries have stopped charging late fines in the past decade. The case for the change is strong. Fines brought in little money, often less than the staff time spent collecting them, and they kept poorer families away; in several cities, card use among children rose by a fifth once fines ended. Critics worry that books will simply stop coming back, and the worry is not baseless. Libraries that dropped fines and did nothing else saw more books go missing. Those that paired the change with automatic renewals and reminder texts saw return rates hold steady. Ending fines, in other words, is worth doing, but only as part of a plan to keep the books moving.

Which choice best summarizes the author's overall position?`,
      options: [
        `Ending late fines does more harm than good, since books stop coming back.`,
        `Late fines cost libraries more in staff time than the money they collect.`,
        `Dropping fines is worthwhile if libraries also act to get books returned.`,
        `Every library should end late fines at once, whatever its other policies.`
      ],
      correctAnswer: 2,
      explanation: `The author grants the critics' worry, answers that fines should still go, and limits the claim to libraries that also use renewals and reminders; only "worthwhile if libraries also act to get books returned" keeps that condition. The "more harm than good" choice is reversed, since it turns the conceded worry into the verdict. The staff-time choice is one piece of evidence (too narrow), and "whatever its other policies" is extreme because it drops the "only as part of a plan" limit.`
    },
    {
      id: 'rmit1-q4',
      type: 'quiz' as const,
      question: `When the state of Varnell made its community colleges tuition-free in 2019, the governor promised that it would open college to families who had never been able to afford it. Sociologist Pavel Orrin followed the first four classes. Enrollment did climb by nearly a quarter. But Orrin found that most of the new students came from middle-income homes. Students from the poorest families already had grants that covered tuition; what kept them out was the cost of rent, bus fare and child care, which the program did not touch. Orrin supports keeping the program, but he says it has so far helped mainly the students its backers worried about least.

The main idea of the passage is that Varnell's free-tuition program:`,
      options: [
        `opened college to the poorest families, just as the governor had promised.`,
        `raised enrollment but helped mostly students who were not the poorest.`,
        `should be ended because it failed to help students from poor families.`,
        `increased the number of community college students by about a quarter.`
      ],
      correctAnswer: 1,
      explanation: `Orrin confirms a real gain in enrollment but finds it went mainly to middle-income students, since tuition was never the poorest students' barrier. The choice about opening college to the poorest families repeats the governor's hype, which the passage audits and corrects. The "should be ended" choice is contradicted, because Orrin supports keeping the program, and the one-quarter rise is a single supporting fact.`
    }
  ]
}
