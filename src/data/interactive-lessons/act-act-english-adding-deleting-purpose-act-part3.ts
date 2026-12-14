export const actEngAddDelPart3Data = {
  topicSlug: 'act-english-adding-deleting-purpose-act',
  sections: [
    {
      id: 'ead3-goal',
      type: 'text' as const,
      content: `# Adding, Deleting & Writer's Purpose

**Part 3 of 3 — Meeting a Stated Goal**

When a stem says more than "Which choice is correct?", it is handing you a **goal**: "Which choice most vividly describes...", "gives the most specific detail about...", "best emphasizes...". The goal is the whole question.

### The method

1. **Mark the goal words:** the quality wanted (vivid, specific) and what it is about.
2. **Forget which choice sounds best.** All four are grammatical, and the shortest has no advantage here.
3. **Test each choice against the goal.** Only one does exactly what the stem asks.

### Worked example

> Ansel's bakery is known for its rye bread, [which is made with care].

Which choice provides the most specific detail about how the bread is made?

- NO CHANGE
- which customers have praised for twenty years
- which is made in a way few other bakeries use
- which rises for two days before baking in a brick oven

**Goal:** specific, and about **how the bread is made**.

| Choice | Verdict |
|------|------|
| made with care | About making, but vague. |
| praised for twenty years | Specific, but about popularity. |
| a way few bakeries use | About making, still vague. |
| rises two days, brick oven | **Specific and about making.** |

### Two-part goals

A stem may name two things: "emphasize both the speed and the danger of the river." Wrong choices do one half. The answer does **both**.

### The trap

The tempting wrong choice is specific or vivid about the **wrong thing**, like "praised for twenty years." NO CHANGE is right when the original already meets the goal, so test it like any other choice.`
    },
    {
      id: 'ead3-q1',
      type: 'quiz' as const,
      question: `The storm reached the harbor at noon, and [the waves were big].

Which choice most vividly describes the force of the waves?`,
      options: [
        `NO CHANGE`,
        `the waves were larger than usual for the season`,
        `the waves tossed fishing boats onto the pier like toys`,
        `the waves could be seen from the hills above town`
      ],
      correctAnswer: 2,
      explanation: `The goal is a vivid picture of the waves' force, and boats thrown onto a pier "like toys" lets the reader see that force at work. "Big" and "larger than usual" state size in vague terms with no picture. Being visible from the hills is about how far away the waves could be seen, not about how hard they hit.`
    },
    {
      id: 'ead3-q2',
      type: 'quiz' as const,
      question: `The museum's newest exhibit displays [forty quilts sewn by local women between 1850 and 1900].

Which choice gives the most specific information about what the exhibit contains?`,
      options: [
        `NO CHANGE`,
        `a large number of items that were made by hand long ago`,
        `objects that visitors of every age will enjoy seeing`,
        `a collection that took the staff two years to gather`
      ],
      correctAnswer: 0,
      explanation: `The original already names what is on display (quilts), how many (forty), who made them and when, so it meets the goal and NO CHANGE is right. "A large number of items" and "objects" are vague about the contents. "Two years to gather" is specific, but about the staff's work, not about what the exhibit contains.`
    },
    {
      id: 'ead3-whole',
      type: 'text' as const,
      content: `### Did the essay do its job?

The last question on a passage sometimes asks: **"Suppose the writer's primary purpose had been to [goal]. Would this essay accomplish that purpose?"**

### The method

1. **Sum up the essay in one line** before reading the choices.
2. **Set that line beside the goal.** Compare **scope** and **kind** of writing.
3. **Check the reason** against the essay.

| The goal is... | Answer |
|------|------|
| the same subject and scope as the essay | Yes |
| broader than the essay (a whole craft; one painter) | No |
| a different side of the subject | No |
| a different kind of writing (argue; it only describes) | No |

### Worked example

> For forty years, Delia Okafor has hand-painted the signs for shops on Canal Street. She mixes her own colors and sketches each letter in chalk first. Okafor is now teaching the craft to two apprentices.

Suppose the writer's primary purpose had been to describe the history of sign painting in the United States. Would this essay accomplish that purpose?

- Yes, because it explains how Okafor mixes colors and sketches letters.
- Yes, because it shows that Okafor is passing her craft on to others.
- No, because it focuses on one painter rather than the craft's national history.
- No, because it never explains how Okafor's apprentices were chosen.

**One line:** a profile of one sign painter. **Goal:** a craft's history across a country. Far broader, so No. The apprentices have nothing to do with that goal, so the answer is **No, because it focuses on one painter rather than the craft's national history.**

### The trap

Both Yes reasons are **true of the essay**. True is not enough: the reason must connect the essay to the stated goal.`
    },
    {
      id: 'ead3-q3',
      type: 'quiz' as const,
      question: `Every October, the town of Pell holds a lantern walk. Children carry paper lanterns they made at school down Main Street to the lake, where a band plays. The walk began in 1988 as a way to mark the end of the harvest, and it now draws about two thousand people.

Suppose the writer's primary purpose had been to describe a community tradition. Would this essay accomplish that purpose?`,
      options: [
        `Yes, because it tells what happens at the walk, how it began, and how many attend.`,
        `Yes, because it explains step by step how the children build their paper lanterns.`,
        `No, because it describes only one event rather than traditions around the world.`,
        `No, because it never names the band that plays for the crowd beside the lake.`
      ],
      correctAnswer: 0,
      explanation: `In one line, the essay describes Pell's yearly lantern walk, and the goal is to describe a community tradition, so subject and scope match and the answer is Yes. The essay never explains how the lanterns are built, so that Yes reason is false. The goal asks for "a" tradition, not traditions worldwide, and the band's name has nothing to do with the goal.`
    },
    {
      id: 'ead3-q4',
      type: 'quiz' as const,
      question: `An essay describes how Tomas Vega trained for his first marathon at age sixty: the early runs around his block, the knee injury that stopped him for a month, and the morning he finished the race in just under five hours.

Suppose the writer's primary purpose had been to explain the health benefits of running for older adults. Would this essay accomplish that purpose?`,
      options: [
        `Yes, because it shows that a sixty-year-old was able to finish a marathon.`,
        `Yes, because it describes the injury that Vega suffered while training.`,
        `No, because it does not say which marathon Vega decided to enter.`,
        `No, because it tells one runner's story and does not discuss health benefits.`
      ],
      correctAnswer: 3,
      explanation: `The essay is a narrative about one man's training, while the goal is an explanation of health benefits for older adults in general: a different side of the subject and a broader scope, so No. Both Yes reasons are true of the essay but neither is a health benefit explained. Which marathon he entered is a missing detail that the goal never asked for.`
    }
  ]
}
