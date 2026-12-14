export const actReadPurposePart3Data = {
  topicSlug: 'act-reading-purpose-tone-view-act',
  sections: [
    {
      id: 'rpt3-narrator',
      type: 'text' as const,
      content: `# Purpose, Tone & Point of View

**Part 3 of 3 — Whose View Is It?**

Before you answer, settle **who is telling** the story and **whose attitude** the question names.

| Narrator | How to spot it |
|---|---|
| First person, in the moment | "I", events as they happen |
| First person, looking back | "I" with "now", "years later" |
| Third person, one character | "she" or "he"; one person's thoughts only |

### Three pairs to keep apart

- The **narrator now** and the **narrator then**. "I thought" and "now" mark the gap.
- The **narrator** and a **character**. One can be angry while the other is amused.
- What a character **says** and **does**. When they disagree, the actions show the real attitude.

### Worked example

> At fifteen I was embarrassed by my mother's accent, and at school events I stood a little apart from her, as if we had arrived separately. She noticed, and began dropping me at the corner. It took me twenty years and a move abroad to understand what it had cost her to say anything at all in a room full of strangers. I call her every Sunday now and ask for the old stories, told her own way.

Which choice best describes how the narrator regards the mother's accent at fifteen and in the present?

- Embarrassed then; respectful now
- Proud then; embarrassed now
- Embarrassed then; still embarrassed now
- Indifferent then; curious now

### Reasoning

"At fifteen I was embarrassed" gives **then**. "It took me twenty years… to understand" and the Sunday calls give **now**: respect.

- Proud then: **reversed.**
- Still embarrassed: **ignores the shift.**
- Indifferent then: **contradicted.**

> The trap: answering for the wrong person or the wrong time.`
    },
    {
      id: 'rpt3-q1',
      type: 'quiz' as const,
      question: `My father timed everything. He timed the drive to my grandmother's house, the boiling of eggs, and my piano practice, announcing the results as though they mattered to the nation. At twelve I found this unbearable, and I once hid his stopwatch in the flour bin, where it stayed for a month. Now I have a daughter who is twelve. Last week I caught myself telling her that she had brushed her teeth in under forty seconds, and I heard, in my own voice, exactly the tone I used to dread. I bought her a stopwatch for her birthday. She has not hidden it yet.

The passage is best described as being told from the point of view of:`,
      options: [
        `an adult recalling a parent's habit with amused recognition.`,
        `a twelve-year-old who describes events as they happen.`,
        `an outside observer who reports a whole family's thoughts.`,
        `a parent who regrets how they once treated their daughter.`
      ],
      correctAnswer: 0,
      explanation: `"At twelve I found this unbearable" and "Now I have a daughter" mark a first-person narrator looking back, and hearing the father's tone in their own voice is recognition told with humor. The twelve-year-old choice names the narrator then, not the narrator who is telling. Only the narrator's thoughts are given, so there is no outside observer, and the stopwatch gift is a joke, not regret.`
    },
    {
      id: 'rpt3-q2',
      type: 'quiz' as const,
      question: `Nilufar had agreed to judge the village bread contest because no one else would. She walked down the table of loaves with a clipboard, nodding at each baker and writing nothing. The loaves were fine. They were exactly the loaves she had eaten here for thirty years, and she could have ranked them blindfolded. Then she reached the last entry, a flat, dark, lopsided thing made by the Osei boy, who was eleven. It smelled of something she could not name. She broke off a corner, and for the first time that morning she put down the clipboard.

The passage most strongly suggests that Nilufar regards the Osei boy's loaf with:`,
      options: [
        `the same boredom she feels toward the other loaves.`,
        `irritation that a child was allowed into the contest.`,
        `sudden curiosity after a morning of dull routine.`,
        `certainty that it deserves to win the first prize.`
      ],
      correctAnswer: 2,
      explanation: `Her actions carry the attitude: after "writing nothing" all morning, she breaks off a corner and puts down the clipboard "for the first time," because the loaf smells of "something she could not name." Boredom is her attitude toward the other loaves, so that choice answers for the wrong subject. Irritation has no support, and certainty about a prize is too strong, since she has only just tasted it.`
    },
    {
      id: 'rpt3-reported',
      type: 'text' as const,
      content: `### The author's view and the views the author reports

Authors often quote people they disagree with. A choice that is **stated in the passage but belongs to someone else** is the most common wrong answer here.

**Tag each claim with its owner.**

| Signal | Owner |
|---|---|
| "supporters claim", "critics say", "it is often said" | someone else |
| "in fact", "but", a judgment with no name attached | the author |

Then ask what the author **does** with the reported view: accept it, reject it, or accept part ("she is right that…, but…"). The author's own view usually comes **after the turn** and in the **last sentence**.

### Worked example

> Many town councils hold that brighter street lighting reduces crime. The security adviser Tobias Renn calls new lamps "the obvious cure". The record is less clear. When Calloway tripled the lighting in its center, thefts there fell by a fifth, but thefts on the darker streets nearby rose by almost as much. Renn is right that people feel safer under the lamps. But his cure assumes a thief who meets a bright street gives up. Calloway suggests the thief walks a block.

The author's view of brighter street lighting is that it:

- is the obvious cure for crime in town centers.
- makes residents feel less safe than before.
- may move crime elsewhere more than reduce it.
- should be removed from the center of Calloway.

### Reasoning

"The obvious cure" is Renn's. The turn is "The record is less clear", and everything after it is the author, who accepts one part (people feel safer) and rejects the main claim: the third choice.

- The obvious cure: **a reported view.**
- Feel less safe: **contradicted.**
- Should be removed: **extreme.**`
    },
    {
      id: 'rpt3-q3',
      type: 'quiz' as const,
      question: `Supporters of open-plan offices claim that removing walls gets employees talking. The architect Sven Lindqvist, who designed dozens of such offices, has called the cubicle "a box built to stop ideas." The evidence points the other way. When researchers fitted workers at two firms with sensors before and after a move to open plans, face-to-face conversation fell by about seventy percent, while email rose. People who can be overheard by everyone, it turns out, say less. The open office may save rent, but it does not deliver the collaboration its champions promise.

Which statement best expresses the author's own view of open-plan offices?`,
      options: [
        `They get employees talking by removing the walls.`,
        `They should be replaced by cubicles in every firm.`,
        `They cost companies more in rent than they save.`,
        `They fail to produce the collaboration they promise.`
      ],
      correctAnswer: 3,
      explanation: `"Supporters… claim" tags the first sentence as a reported view, and "The evidence points the other way" is the turn to the author, whose last sentence says the open office "does not deliver the collaboration its champions promise." The choice about getting employees talking is the supporters' view, not the author's. Replacing every open office is extreme, and the rent choice is contradicted by "may save rent."`
    },
    {
      id: 'rpt3-q4',
      type: 'quiz' as const,
      question: `For decades, textbooks stated that the giant stone spheres of the Diquel delta were shaped by river currents tumbling boulders over thousands of years. The geologist Amara Nwosu doubted it. Natural tumbling, she pointed out, produces rounded stones but not near-perfect spheres, and the spheres sit on ridges the river has never reached. Local farmers had long said the stones were carved by people, a claim earlier researchers dismissed as folklore. Nwosu's team has since found tool marks under the lichen on eleven spheres. The farmers, it seems, were right all along.

The author regards the farmers' claim about the spheres as one that:`,
      options: [
        `is folklore that science has no use for.`,
        `was correct and wrongly brushed aside.`,
        `is charming but impossible to test.`,
        `was first proposed by Amara Nwosu.`
      ],
      correctAnswer: 1,
      explanation: `The last sentence, with no name attached, is the author's own judgment: "The farmers, it seems, were right all along." "Folklore" is the view of the earlier researchers, a reported view the author rejects. The tool marks show the claim was tested, and the farmers held it "long" before Nwosu, so the other two choices are contradicted.`
    }
  ]
}
