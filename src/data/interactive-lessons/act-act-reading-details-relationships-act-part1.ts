export const actReadDetailsPart1Data = {
  topicSlug: 'act-reading-details-relationships-act',
  sections: [
    {
      id: 'rdr1-locate',
      type: 'text' as const,
      content: `# Details & Relationships

**Part 1 of 3 — Finding Stated Details**

Detail questions are the most checkable on ACT Reading: the answer is printed in the passage. The stems read "According to the passage..." or "The passage states that...". Most misses come from answering from memory.

### Locate, then verify

1. **Pick a search word** from the stem: a name, a number, a date or an unusual term.
2. **Find it and read the sentences around it.** The answer is often one sentence before or after the search word.
3. **Match the choice to that sentence.** If you cannot point to the words that prove a choice, do not pick it.

### Worked example

> The Dunmore lighthouse was lit in 1874 to mark a reef that had sunk eleven ships in a decade. In 1931 its oil lamp was replaced by an electric beacon, and the keeper's job shrank to weekly inspections. The tower was closed in 1968, after ships began to navigate by radio signals. Volunteers reopened it in 1990 as a museum.

According to the passage, the lighthouse was closed after:

- an electric beacon replaced the oil lamp.
- ships began to navigate by radio signals.
- the reef had sunk eleven ships in a decade.
- volunteers decided to turn it into a museum.

### Checking each choice

**Search word:** "closed" leads to the third sentence, which gives the reason: radio signals.

| Choice | Verdict |
|------|------|
| Electric beacon | **Wrong time.** That was 1931. |
| Radio signals | **Correct.** |
| Eleven ships sunk | **True but not asked.** It is why the tower was built. |
| Volunteers, museum | **Wrong time.** That was 1990. |

> The trap: every wrong choice here uses real words from the passage. A choice can be true and still not answer this question.`
    },
    {
      id: 'rdr1-q1',
      type: 'quiz' as const,
      question: `The Namib fog beetle lives in one of the driest places on Earth, where rain may not fall for years. Before dawn, when fog rolls in from the ocean, the beetle climbs to the crest of a dune and tilts its body into the wind, head down. Tiny bumps on its back catch droplets of fog. When a droplet grows heavy enough, it slides down smooth, waxy channels between the bumps and into the beetle's mouth. Engineers have copied the pattern of bumps and channels to build nets that harvest drinking water from fog.

According to the passage, water reaches the beetle's mouth by:`,
      options: [
        `dripping from nets that the beetle strings across a dune.`,
        `soaking in through the tiny bumps that cover its back.`,
        `sliding down waxy channels between the bumps on its back.`,
        `running off the crest of the dune after a rare desert rain.`
      ],
      correctAnswer: 2,
      explanation: `Search for "mouth": the fourth sentence says a heavy droplet "slides down smooth, waxy channels between the bumps and into the beetle's mouth." The bumps catch the droplets but nothing soaks through them, so that choice uses the right words with the wrong meaning. The nets belong to the engineers, not the beetle, and rain is mentioned only to say how rarely it falls.`
    },
    {
      id: 'rdr1-q2',
      type: 'quiz' as const,
      question: `The summer I turned twelve, my grandmother put me in charge of the ferry bell. Our ferry was only a flat barge on a cable, and the bell hung from a post on the east bank. Travelers rang it to call us over. My job was to listen for it from the porch and run to wake my uncle, who worked the winch. Grandmother collected the fares herself and kept them in a coffee tin under her bed. I was not allowed to touch the tin, though I knew exactly how much was in it.

According to the passage, the narrator's job was to:`,
      options: [
        `collect the fares from travelers and store them in a tin.`,
        `work the winch that pulled the barge along its cable.`,
        `ring the bell on the east bank to call for the ferry.`,
        `listen for the bell and then go to wake the uncle.`
      ],
      correctAnswer: 3,
      explanation: `The sentence beginning "My job was" answers it: listen from the porch and run to wake the uncle. The other three choices are real tasks in the passage given to the wrong person: the grandmother collected the fares, the uncle worked the winch, and travelers rang the bell.`
    },
    {
      id: 'rdr1-except',
      type: 'text' as const,
      content: `### EXCEPT and NOT questions

Some detail stems are reversed: "The passage mentions all of the following EXCEPT:" or "Which of the following is NOT described in the passage?" Here **three choices are in the passage and the one that is missing is the answer**.

### The method

1. Circle **EXCEPT** or **NOT**. Most misses come from forgetting it.
2. Check every choice against the text. Mark it **T** if the passage says it and **F** if it does not.
3. The answer is the single **F**.

The odd one out comes in two forms: a thing the passage never mentions, or a thing the passage mentions but says is **not** so.

### Worked example

> Each Saturday the Almar Street market fills a parking lot. Farmers sell peaches, sweet corn and jars of honey. A retired machinist sharpens knives while customers wait, and a high school band plays near the entrance for tips. The market once had a bakery stall, but it closed last spring when its owner moved away.

The passage indicates that all of the following can be found at the market now EXCEPT:

- honey sold in jars.
- a knife-sharpening service.
- bread from a bakery stall.
- live music played by students.

### Marking the choices

| Choice | Mark | Where |
|------|------|------|
| Honey in jars | T | "jars of honey" |
| Knife sharpening | T | "sharpens knives" |
| Bakery stall | **F** | "it closed last spring" |
| Student music | T | "a high school band" |

The answer is the bakery stall.

> The trap: "bakery" is in the passage, so a skimming reader marks it T. Mentioned is not the same as true: read the whole sentence around each match.`
    },
    {
      id: 'rdr1-q3',
      type: 'quiz' as const,
      question: `When the Brightwater branch library reopened in 2021, books were only part of what it offered. A workshop in the basement lends out power drills, sewing machines and a telescope. On Tuesday evenings a retired accountant helps residents fill out tax forms at no charge, and on Saturdays teenagers run a repair table for bicycles. The librarians had also hoped to add a recording studio, but the town council voted down the funds. Visits to the branch have doubled since the reopening.

The passage mentions all of the following as services the branch offers EXCEPT:`,
      options: [
        `a studio for making recordings.`,
        `equipment that residents can borrow.`,
        `help with filling out tax forms.`,
        `a table for repairing bicycles.`
      ],
      correctAnswer: 0,
      explanation: `Mark each choice: the workshop lends drills, sewing machines and a telescope (T), the accountant helps with tax forms (T), and teenagers run the bicycle table (T). The recording studio is mentioned, but only as something the librarians hoped for before the council "voted down the funds", so it is the one service not offered. Picking any other choice means the word EXCEPT was forgotten.`
    },
    {
      id: 'rdr1-q4',
      type: 'quiz' as const,
      question: `Emperor penguins breed during the Antarctic winter, when temperatures drop below minus 40 degrees. Several features keep them alive. A layer of fat beneath the skin holds in body heat, and stiff, overlapping feathers block the wind. The birds also crowd together in huddles of several thousand, taking turns on the cold outer edge. Their feet lose little heat because the blood flowing down to them warms the blood flowing back. Unlike many birds, emperors build no nest; the male balances the single egg on his feet for two months.

Which of the following is NOT described in the passage as a way emperor penguins keep warm?`,
      options: [
        `Crowding together in large huddles`,
        `Having a layer of fat under the skin`,
        `Sheltering inside a nest they build`,
        `Having feathers that block the wind`
      ],
      correctAnswer: 2,
      explanation: `Fat, wind-blocking feathers and huddles are each named in the passage as features that keep the birds alive. The last sentence says emperors "build no nest", so sheltering in a nest is contradicted by the passage and is the answer. The three other choices are all stated, which is exactly why they are wrong on a NOT question.`
    }
  ]
}
