export const actReadWordsPart3Data = {
  topicSlug: 'act-reading-words-in-context-act',
  sections: [
    {
      id: 'rwc3-choice',
      type: 'text' as const,
      content: `# Words & Phrases in Context

**Part 3 of 3 — How Word Choice Shapes Meaning**

Two words can name the same thing and say different things about it. The same small room can be *cozy* or *cramped*. The facts match. The **connotation**, the feeling a word carries, does not. The ACT asks what a chosen word **suggests** or **emphasizes**.

### The swap test

1. Swap the word for a neutral one (*marched* becomes *walked*).
2. Ask what idea was **lost** in the swap. That idea is the answer.
3. Check it against the rest of the passage.

### Worked example

> The council had promised a public hearing on the new landfill, and it kept the promise in its own fashion. The hearing was held on a weekday morning, and speakers were allowed two minutes each. Councilor Reyes thanked each one, glanced at the clock, and called the next name. By noon the council had processed forty residents, and the vote went ahead that afternoon exactly as planned.

The author's use of the word *processed* most strongly suggests that the council:

- studied each speaker's concerns in detail.
- treated the speakers as a task to get through.
- kept a written record of every remark.
- changed its plans because of the hearing.

### Working it

**Swap:** "the council had *heard* forty residents." **Lost:** the sense of an assembly line. Forms are processed; people are listened to. The residents were handled, not heard, and the clock and the two minutes agree.

- **Task to get through** names the lost idea. Correct.
- **Studied in detail** is reversed.
- **Written record** is a dictionary sense. The passage mentions no record.
- **Changed its plans** is contradicted by "exactly as planned".

**The trap:** defining the word instead of saying what it adds.`
    },
    {
      id: 'rwc3-q1',
      type: 'quiz' as const,
      question: `For decades, textbooks described the deep seafloor as a desert, a flat expanse of mud where almost nothing lived. Then a research submarine descending along a volcanic ridge passed over a crack in the rock where hot, mineral-rich water poured out. Around it the crew found tube worms as tall as a person, beds of white clams, and crabs crawling over one another. One geologist aboard wrote in the log that the vent was "an oasis". No sunlight had ever reached the place. The animals lived on bacteria that fed on chemicals in the water.

The geologist's use of the word "oasis" mainly serves to emphasize:`,
      options: [
        `how little water there was along the ridge.`,
        `how full of life the vent was amid barren mud.`,
        `how pleasant the crew found the deep seafloor.`,
        `how briefly the animals at the vent survived.`,
      ],
      correctAnswer: 1,
      explanation: `Swap "oasis" for "a place" and the contrast is lost: an oasis is a spot of life inside a desert, and the passage has just called the seafloor a desert. That contrast is the point. A shortage of water is the literal desert reading and makes no sense on the seafloor. Nothing says the crew found the place pleasant or that the animals died quickly.`
    },
    {
      id: 'rwc3-q2',
      type: 'quiz' as const,
      question: `Aunt Paloma did not walk into our kitchen that August; she arrived. Her trunk came first, carried by two men from the station, and then her hatboxes, and then Paloma herself, who paused in the doorway until everyone had looked up. She inspected the room the way a general inspects a camp. My mother, who had been cooking since dawn, wiped her hands and waited. "It will do," Paloma announced, and she handed me her gloves as though I had been hired for the purpose. I was nine. I took them.

The narrator's choice of the words "inspected" and "announced" most strongly suggests that Paloma:`,
      options: [
        `behaved as though she were in charge of the house.`,
        `felt nervous about how the family would receive her.`,
        `was grateful for the cooking the mother had done.`,
        `had come to examine the kitchen for needed repairs.`,
      ],
      correctAnswer: 0,
      explanation: `Swap in "looked at" and "said" and what disappears is authority: generals inspect and officials announce, so the words show Paloma acting like the one in command. Examining the kitchen for repairs is the literal sense of "inspected". Nervousness and gratitude are reversed by a guest who waits to be noticed and hands her gloves to a child.`
    },
    {
      id: 'rwc3-degree',
      type: 'text' as const,
      content: `### When two choices both seem to fit

On the hardest questions, more than one choice is close. Three tests separate them.

| Test | Ask | Example |
|---|---|---|
| **Degree** | How strong is the word? | *annoyed*, *angry* and *furious* are not equal |
| **Direction** | Is it positive, negative or neutral? | *firm* praises; *stubborn* blames |
| **Fit** | What kind of thing does it describe? | a *reserved* person is shy; a *reserved* seat is booked |

A choice that is **too strong** is as wrong as one that points the wrong way.

### Worked example

> Halvard Stein's first weather forecasts for the fishing fleet were mocked in the harbor. He was a schoolteacher, not a sailor. But the captains kept a quiet tally. After a season in which Stein was right eleven times out of twelve, the mockery faded into a guarded respect. Nobody praised him aloud. They simply began to stop by the schoolhouse on their way to the boats.

As it is used in the passage, the word *guarded* most nearly means:

- defended
- cautious
- suspicious
- wholehearted

### Working it

Predict: respect that is real but held back, since "nobody praised him aloud".

- **defended** is the familiar sense (a guarded gate). Fails on **fit**.
- **cautious** is respect given carefully and without display. Correct.
- **suspicious** is close, because a guarded person can be wary. But the mockery has *faded* and the captains now seek him out. Wrong **direction**.
- **wholehearted** is too strong. Open praise never comes. Fails on **degree**.

**The trap:** stopping at the first choice that is roughly right. Test every choice.`
    },
    {
      id: 'rwc3-q3',
      type: 'quiz' as const,
      question: `When the canal opened in 1840, the merchants of Easton predicted ruin for the smaller town of Weller, twelve miles upstream. Weller had no harbor and no bank. What it had was cheap land beside the new locks, and within a few years three flour mills stood there. Easton's newspaper at first ignored the mills, then joked about them. By 1850 the jokes had stopped. That year an Easton editor conceded, in a single sentence on the back page, that Weller was now shipping more flour than Easton, and he did not mention the town again for months.

As it is used in the passage, the word "conceded" most nearly means:`,
      options: [`proclaimed`, `surrendered`, `complained`, `acknowledged`],
      correctAnswer: 3,
      explanation: `The editor states an unwelcome fact in one sentence on the back page, so "conceded" means he admitted it without enthusiasm: "acknowledged". "Proclaimed" is too strong and points the wrong way, since a proclamation is loud and proud. "Surrendered" is another sense of the word (to concede a contest), but he gives nothing up, and "complained" adds a protest the passage never reports.`
    },
    {
      id: 'rwc3-q4',
      type: 'quiz' as const,
      question: `When the pianist Mara Lind returned to the stage after six years away, the hall was full and the critics were ready to be kind. Her playing, they agreed, was as clean as ever. But the reviews next morning were reserved. One praised her "undiminished technique" and said nothing else for three paragraphs. Another called the evening "a welcome return" and spent the rest of the column on the history of the hall. No one wrote that the concert was poor. No one wrote that they had been moved.

As it is used in the passage, the word "reserved" most nearly means:`,
      options: [`booked`, `harsh`, `restrained`, `timid`],
      correctAnswer: 2,
      explanation: `The reviews offer polite praise and hold back anything warmer, so they are restrained. "Harsh" fails on degree: the passage says no one called the concert poor. "Booked" is the familiar sense (a reserved seat), and "timid" fits a reserved person, not a set of reviews by critics who simply chose to say little.`
    },
  ],
}
