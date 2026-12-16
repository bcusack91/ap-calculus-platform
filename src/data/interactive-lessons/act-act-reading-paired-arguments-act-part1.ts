export const actReadPairedPart1Data = {
  topicSlug: 'act-reading-paired-arguments-act',
  sections: [
    {
      id: 'rpa1-order',
      type: 'text' as const,
      content: `# Paired Passages & Arguments

**Part 1 of 3 — One Passage at a Time, Then Compare**

One Reading set can be a pair of shorter passages, **Passage A** and **Passage B**, on one subject. Questions come in three groups: A, B, then both.

### The order that works

1. Read A. Answer the A questions.
2. Read B. Answer the B questions.
3. Write a **position note** for each, a few words long. Then answer the "both" questions.

Questions on one passage add one trap: a choice that is true of the **other** passage.

### Worked example

> **Passage A:** Our town should replace the grass in Miller Park with native prairie plants. Prairie needs no watering once it is established, and it feeds bees and butterflies. The town spends 40,000 dollars a year mowing and watering that lawn.
>
> **Passage B:** Prairie is cheaper to keep; no one disputes that. But children play soccer in Miller Park, and waist-high plants cannot be played on. Convert the unused edges and leave the center as lawn.

According to Passage A, one advantage of prairie plants is that they:

- can be played on by children
- need no watering once established
- fit best along a park's edges
- cost 40,000 dollars a year to keep

### Reasoning

**Position notes:** A: replace lawn with prairie. B: prairie on the edges only.

The stem says Passage A, so look only there: "needs no watering once it is established."

- Edges is B's idea: **wrong passage**.
- Played on is what B says prairie cannot do: **contradicted**.
- 40,000 dollars is the cost of the lawn, not of prairie: **detail attached to the wrong thing**.

> Check the letter in the stem. The most tempting wrong answer comes from the other passage.`
    },
    {
      id: 'rpa1-q1',
      type: 'quiz' as const,
      question: `Passage A: Main Street should trade one of its two parking lanes for a protected bike lane. Counts taken in May found 400 cyclists a day squeezing between parked cars and traffic, and two were hit by opening car doors last year. Cities that have built protected lanes report that more people shop by bike, and a rack for ten bicycles fits in the space of a single parked car. The street belongs to everyone who uses it, not only to drivers.

Passage B: I own the hardware store on Main Street, and I am not against bicycles. But my customers carry out lumber, paint and bags of concrete, and they need to park near the door. Delivery trucks already block traffic because they have nowhere to pull over. Remove a parking lane and those trucks will stop in the bike lane itself. Elm Street, one block north, is wide, quiet and has few shops. Put the protected lane there, where it will serve cyclists without costing anyone a customer.

The main point of Passage B is that the protected bike lane:`,
      options: [
        `should not be built anywhere in the town`,
        `would hold ten bicycles in one parking space`,
        `belongs on Elm Street instead of Main Street`,
        `would stop delivery trucks from blocking traffic`
      ],
      correctAnswer: 2,
      explanation: `Passage B ends with its proposal: "Put the protected lane there," meaning Elm Street. The author says "I am not against bicycles" and wants a lane built, so "not anywhere" is contradicted. The bicycle rack is a detail from Passage A (wrong passage), and B predicts that trucks would stop in the bike lane, the reverse of "would stop delivery trucks from blocking traffic."`
    },
    {
      id: 'rpa1-q2',
      type: 'quiz' as const,
      question: `Passage A: My grandmother taught me the fiddle without a single sheet of paper. She played a phrase; I played it back; she shook her head and played it again. It took me a month to learn one reel that way. But what I learned was more than the notes. I learned where she leaned on a note and where she hurried, the small habits that made the tune hers and her mother's before her. No page could have held those.

Passage B: I learned the cello from printed scores, and I am grateful for it. At twelve I could open a book and play music written three hundred years earlier by a person I would never meet, in a country I had never seen. Players who learn only by ear are limited to the tunes someone near them happens to know. Notation is not a cage, as some folk musicians say. It is a library, and reading music is the card that lets you in.

According to Passage A, learning the reel by ear gave the author:`,
      options: [
        `the playing habits handed down in the family`,
        `music written three hundred years earlier`,
        `a quick way to master a tune within a week`,
        `the skill of reading notes from a printed page`
      ],
      correctAnswer: 0,
      explanation: `Passage A says the author learned "where she leaned on a note and where she hurried, the small habits that made the tune hers and her mother's before her." Music from three hundred years earlier is what the author of Passage B gained from scores (wrong passage). The reel took a month, and the grandmother used no paper, so the other two choices are contradicted.`
    },
    {
      id: 'rpa1-agree',
      type: 'text' as const,
      content: `### Where the authors agree

"Both authors would most likely agree that..." Test each choice **twice**, once against A and once against B. Drop it if either passage contradicts it or is silent about it.

Agreement usually sits in a **concession**, where one author grants the other a point ("certainly", "it is true that").

### Where they differ

Stems: "the main difference", "Unlike the author of Passage A, the author of Passage B...", "Passage B places more emphasis on...", "Which question do both passages address?"

Put the two position notes side by side. For "raised in B but not in A", sort the details into **A only, B only, both**.

### Worked example

> **Passage A:** Handwriting lessons belong in every elementary school. Children who write letters by hand learn to recognize them sooner. A keyboard can wait until fifth grade.
>
> **Passage B:** Writing by hand does help young children learn their letters. But most schoolwork from fourth grade on is typed, and slow typists fall behind. Schools should teach both skills from the first grade.

Both authors would most likely agree that:

- typing should wait until fifth grade
- handwriting helps children learn letters
- most schoolwork is now done by typing
- children should learn to type first

### Reasoning

A: hand writers recognize letters sooner. B concedes that writing by hand "does help." Both tests pass.

- Fifth grade is **A only**.
- Typed schoolwork is **B only**.
- Typing first is **contradicted** by both.

**The difference:** A would delay typing; B would teach both from the start. The question both address: when should children learn to type?

> The trap is a choice that one author clearly believes. It needs support from both.`
    },
    {
      id: 'rpa1-q3',
      type: 'quiz' as const,
      question: `Passage A: The empty lot on Dace Street has collected trash for a decade. Let the neighbors turn it into a community garden. A garden costs the city almost nothing: residents bring the tools, the seeds and the labor. In return the block gets fresh vegetables, a reason for neighbors to meet, and a lot that no one dumps in because someone is always watching it.

Passage B: A garden on the Dace Street lot would be an improvement, and it would cost little. But the lot is one of the last pieces of buildable land in a district where rents have risen by half in six years. Forty apartments could stand there. Tomatoes are pleasant; homes are necessary. Lend the lot to gardeners for now if you like, but do not promise it to them.

Both authors would most likely agree that a garden on the Dace Street lot would:`,
      options: [
        `be the best permanent use of the land`,
        `matter less than building new apartments`,
        `bring neighbors on the block together`,
        `be inexpensive for the city to set up`
      ],
      correctAnswer: 3,
      explanation: `Passage A says a garden "costs the city almost nothing," and Passage B concedes that "it would cost little," so the choice passes both tests. Permanent use is A's view only, and B argues against promising the lot. Apartments mattering more is B's view only. Neighbors meeting appears only in A; B is silent on it.`
    },
    {
      id: 'rpa1-q4',
      type: 'quiz' as const,
      question: `Passage A: The city's new white LED streetlights use half the electricity of the old orange lamps and last four times as long. They also make streets safer: drivers see pedestrians sooner under white light, and the police report fewer nighttime collisions on the streets converted so far. The savings alone will repay the cost of the lamps within six years. The city should finish converting every street by next year.

Passage B: No one doubts that LED lamps save electricity. The trouble is their color and their aim. Harsh white light scatters into the sky and into bedroom windows, and residents on converted streets report sleeping worse. Migrating birds, which steer by the stars, circle brightly lit blocks until they are exhausted. Warmer-colored LEDs with shields that point the light downward cost only slightly more and save just as much power. The city should install those instead.

Which concern is raised in Passage B but not in Passage A?`,
      options: [
        `The electricity that streetlights use`,
        `The effect of lighting on wildlife`,
        `Collisions on city streets at night`,
        `The length of time a lamp lasts`
      ],
      correctAnswer: 1,
      explanation: `Only Passage B mentions migrating birds circling lit blocks. Electricity is discussed in both passages (A: half the electricity; B: "save electricity"), so it is not unique to B. Nighttime collisions and how long the lamps last appear only in Passage A, which is the swapped-passage mistake.`
    }
  ]
}
