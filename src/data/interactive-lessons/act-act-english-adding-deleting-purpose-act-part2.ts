export const actEngAddDelPart2Data = {
  topicSlug: 'act-english-adding-deleting-purpose-act',
  sections: [
    {
      id: 'ead2-job',
      type: 'text' as const,
      content: `# Adding, Deleting & Writer's Purpose

**Part 2 of 3 — What a Sentence or Phrase Does**

Some questions ask what job a sentence is doing: "If the writer deleted the bracketed sentence, the paragraph would primarily **lose**..." or "The bracketed phrase primarily **serves to**..."

### The method

1. **Cover the choices.** Say in plain words what the bracketed part tells the reader: "it gives the number," "it says why."
2. **Match your words to a choice.** Check both halves: the **kind** of thing (example, evidence, reason, contrast, definition) and **what it is about**.
3. **Reject any choice that describes a different sentence.**

### Worked example: would lose

> The town of Oro Bay once emptied every winter. [In January 1998, only two of its nineteen shops stayed open.] Then a teacher started an ice-sculpture festival, and winter visitors now fill the hotels.

If the writer deleted the bracketed sentence, the paragraph would primarily lose:

- a detail that shows how quiet the town used to be in winter
- an explanation of why the teacher started a festival
- a description of the sculptures that draw visitors
- evidence that the festival has brought guests to the hotels

**In your own words:** a number showing how dead winter was. That is the first choice. The teacher's reasons and the sculptures are never described, and the hotels belong to the last sentence.

### Worked example: serves to

> The red dye is cheap and bright[, but it fades after a few washes].

The bracketed words **add a limit** to the praise before them. "Although," "though" and "but" phrases usually limit a claim.

### The trap

A wrong choice is often true of the paragraph but taken from **another sentence**, or it has the right topic and the wrong job.`
    },
    {
      id: 'ead2-q1',
      type: 'quiz' as const,
      question: `The city replaced the bus line on Fifth Avenue with a streetcar in 2021. [Ridership on the route rose from 4,000 to 9,500 trips a day within a year.] Shops along the avenue now stay open later to serve the evening crowds.

If the writer deleted the bracketed sentence, the paragraph would primarily lose:`,
      options: [
        `a reason the city chose a streetcar over a newer bus`,
        `figures showing how many more people use the route`,
        `a description of how the shops have changed their hours`,
        `a comparison of the cost of streetcars and buses`
      ],
      correctAnswer: 1,
      explanation: `In plain words, the sentence gives two numbers that show ridership more than doubled. That is figures showing how many more people use the route. The shops' later hours come from the last sentence, which would remain. The paragraph never gives the city's reason for choosing a streetcar and never mentions cost.`
    },
    {
      id: 'ead2-q2',
      type: 'quiz' as const,
      question: `The orchard's oldest trees are grafted[, meaning that a branch of one variety has been joined to the roots of another], which lets a single trunk bear three kinds of apples.

The bracketed phrase primarily serves to:`,
      options: [
        `explain a term that some readers may not know`,
        `argue that grafted trees produce better apples`,
        `describe how the orchard's apples are harvested`,
        `compare the orchard's oldest and youngest trees`
      ],
      correctAnswer: 0,
      explanation: `"Meaning that" signals a definition: the phrase tells the reader what "grafted" means. It makes no claim that the apples are better, so calling it an argument gives it the wrong job. Harvesting and the orchard's younger trees are never mentioned, so those choices describe words that are not in the sentence.`
    },
    {
      id: 'ead2-relevant',
      type: 'text' as const,
      content: `### The most relevant information

A third question type hands you four facts: **"Given that all the choices are true, which one provides the most relevant information at this point?"** Truth and grammar are settled. Judge one thing: **which fact is on the paragraph's focus?**

### The method

1. **Read one sentence before and one sentence after** the brackets. They tell you the focus at this point.
2. **Name the focus** in a few words.
3. **Pick the only choice on that focus.** The others are true facts about a different side of the subject: its history, its location, its popularity.

### Worked example

> The new footbridge over Kessel Creek has changed how students get to school. [The bridge is painted dark green.] Children from the east side used to ride a bus four miles around the creek; now most walk.

Given that all the choices are true, which one provides the most relevant information at this point?

- NO CHANGE
- The bridge was built by a firm from another county.
- The bridge cut the trip from the east side to ten minutes.
- The bridge is closed one week each spring for inspection.

**Steps 1 and 2.** Before: how students get to school. After: a bus ride replaced by a walk. Focus: the trip to school.

**Step 3.** Paint, the builder and the inspection are about the bridge but not the trip. The answer is **The bridge cut the trip from the east side to ten minutes.**

### The trap

All four choices mention the bridge, so that proves nothing. Look ahead: the sentence **after** the brackets often has a word such as "this" or "those" that only one choice sets up. NO CHANGE is right when the original is already on focus.`
    },
    {
      id: 'ead2-q3',
      type: 'quiz' as const,
      question: `The village of Sarn is known for its handmade brooms. [The village sits at the foot of a wooded ridge.] Each one is tied with waxed cord and trimmed by eye, a process that takes about an hour.

Given that all the choices are true, which one provides the most relevant information at this point in the paragraph?`,
      options: [
        `NO CHANGE`,
        `Makers there still shape every broom from local sorghum stalks.`,
        `The village holds a harvest fair in the first week of October.`,
        `Brooms of many kinds are sold in hardware stores everywhere.`
      ],
      correctAnswer: 1,
      explanation: `The sentence before introduces Sarn's handmade brooms and the sentence after describes how "each one" is tied and trimmed, so the focus is how the brooms are made. Only the choice about shaping every broom from sorghum stalks is on that focus, and it gives "each one" something to refer to. The ridge and the harvest fair are facts about the village, not the brooms, and the hardware-store choice is about brooms in general rather than Sarn's.`
    },
    {
      id: 'ead2-q4',
      type: 'quiz' as const,
      question: `Mapmaker Odile Brandt draws trail maps for hikers, and she tests every one on foot. [Brandt grew up in a city far from any mountains.] If a junction on the page does not match the junction on the ground, she redraws it that night.

Given that all the choices are true, which one is most relevant to the focus of the paragraph?`,
      options: [
        `NO CHANGE`,
        `She has won two awards for her maps of coastal towns.`,
        `Her maps are printed on paper that will not tear when wet.`,
        `She walks each trail with a draft map and a pencil in hand.`
      ],
      correctAnswer: 3,
      explanation: `The paragraph's focus is how Brandt tests her maps on foot: the sentence after the brackets compares the page with the ground. Walking each trail with a draft map is the only fact about that testing. Her childhood and her awards are about Brandt but not about testing, and the tear-proof paper is about the maps but not about checking them.`
    }
  ]
}
