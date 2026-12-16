export const actReadPairedPart2Data = {
  topicSlug: 'act-reading-paired-arguments-act',
  sections: [
    {
      id: 'rpa2-relate',
      type: 'text' as const,
      content: `# Paired Passages & Arguments

**Part 2 of 3 — How One Author Answers the Other**

"Which choice best describes the relationship between the passages?" asks what Passage B does to Passage A's claim. Pick the verb.

| B's move | What it means |
|---|---|
| **Challenges** | disputes A's main claim |
| **Qualifies** | accepts part, limits the rest |
| **Extends** | accepts A and adds to it |
| **Offers another explanation** | accepts A's facts, names a different cause |

**Qualifies** is the most common and the most often missed. A "but" in B does not mean B rejects everything. If B first grants A a point, B qualifies.

### Worked example

> **Passage A:** The village of Orlu doubled its rice harvest in ten years. The reason is the new seed its farmers adopted, which bears more grain on each stalk.
>
> **Passage B:** Orlu's harvest did double. But the same years brought a canal that waters the fields all season. Villages nearby that planted the new seed without a canal saw their harvests rise only slightly.

Which choice best describes the relationship between the passages?

- B denies that Orlu's harvest increased
- B gives further proof that the seed caused the increase
- B accepts the increase but credits a different cause
- B applies A's finding to several nearby villages

### Reasoning

"Orlu's harvest did double" accepts A's fact. Then B credits the canal, with the nearby villages as evidence. B **offers another explanation**.

- "Denies" is **contradicted** by B's first sentence.
- "Further proof" is **reversed**: the nearby villages weaken A's claim.
- "Applies A's finding" misreads why those villages are mentioned.

> B's first sentence usually tells you whether B grants anything.`
    },
    {
      id: 'rpa2-q1',
      type: 'quiz' as const,
      question: `Passage A: Standing desks are good for office workers. People who sit for eight hours a day have higher rates of back pain and heart disease than people who move around, and a desk that lets a worker stand removes hours of sitting. In one firm that gave standing desks to its staff, reports of back pain fell by a third within a year. Every office should offer them.

Passage B: Standing desks do relieve back pain for many workers, and offices are right to offer them. But standing still is not exercise. The heart benefits that researchers have found come from movement: walking, climbing stairs, even pacing during a phone call. A worker who stands motionless for six hours has traded one fixed posture for another and may develop sore feet and swollen legs instead. The desk helps the back; only moving helps the heart.

Which choice best describes the relationship between the passages?`,
      options: [
        `B accepts one benefit A claims but limits another`,
        `B rejects A's view that offices should offer desks`,
        `B extends A's argument to workers outside offices`,
        `B explains A's back-pain result by another cause`
      ],
      correctAnswer: 0,
      explanation: `Passage B grants the back-pain benefit ("do relieve back pain") and agrees offices should offer the desks, then denies that standing alone helps the heart, so B qualifies A. "Rejects" is contradicted by "offices are right to offer them." B stays with office workers, and it accepts the back-pain result without proposing a different cause for it.`
    },
    {
      id: 'rpa2-q2',
      type: 'quiz' as const,
      question: `Passage A: The cheap paperback, sold for a quarter in drugstores and train stations from the 1930s on, changed who could own books. A hardcover novel then cost about as much as a day's wages for a factory worker. Paperbacks put the same novel in a coat pocket for the price of a sandwich, and sales reached into the millions within a few years.

Passage B: The paperback's low price mattered, and so did where it was sold. Most small towns in those years had no bookstore at all, but nearly every one had a drugstore, a newsstand or a bus depot with a wire rack. Readers who had never set foot in a bookstore, and might have felt unwelcome in one, bought novels alongside aspirin. The paperback did not only make books cheaper. It carried them to places where books had never been for sale.

Which choice best describes how Passage B relates to Passage A?`,
      options: [
        `B disputes A's claim that paperbacks sold very widely`,
        `B argues that price had no effect on who owned books`,
        `B agrees with A and adds a second reason for the change`,
        `B turns to a subject unrelated to who could own books`
      ],
      correctAnswer: 2,
      explanation: `Passage B opens by accepting A's point ("low price mattered") and adds "so did where it was sold," a second reason, so B extends A. B never questions the sales, and "did not only make books cheaper" keeps price as a cause, so "disputes A's claim" and "price had no effect" are both contradicted. B stays on the same subject, who could get books.`
    },
    {
      id: 'rpa2-respond',
      type: 'text' as const,
      content: `### How would B respond?

"The author of Passage B would most likely respond to Passage A's claim that ... by..."

1. Find the exact claim in A that the stem names.
2. Find the sentence in B that bears on it.
3. Choose the answer built from **B's own reasoning**, at B's strength. If B concedes part, the right answer concedes part.

### Applying a view to a new case

"The author of Passage A would most likely approve of..." State the author's **principle** in one line, then find the case that fits it.

### Worked example

> **Passage A:** A city mural should be chosen by the people who will walk past it every day. When Dunmore let residents vote on three designs, the winning mural was never vandalized: the neighborhood felt it was theirs.
>
> **Passage B:** Votes reward the familiar. Residents pick the design that looks like art they already know. Hire a strong artist and let the neighborhood grow into the work.

The author of Passage B would most likely respond to Passage A's account of the Dunmore vote by saying that:

- the vote probably produced a safe, familiar design
- the mural was most likely vandalized after all
- residents should have chosen among more designs
- no artist should accept a public commission

### Reasoning

B's sentence on voting is "Votes reward the familiar." Aim it at Dunmore: the winner was probably the safe choice.

- Vandalism: B never doubts A's facts. **Unsupported.**
- More designs is still a vote, which B opposes. **Contradicted.**
- B wants an artist hired. **Reversed.**

**A new case:** A's principle is that the people who live with a thing should choose it. A would approve of residents picking their own playground's design.

> A sensible response that appears nowhere in B's passage is wrong.`
    },
    {
      id: 'rpa2-q3',
      type: 'quiz' as const,
      question: `Passage A: Elementary schools should stop assigning homework. Studies of children under eleven find almost no link between the hours of homework they do and how well they score on tests. What homework does produce at that age is arguments at the kitchen table and less time for sleep and play, both of which young children need in order to learn.

Passage B: It is true that homework does little for a young child's test scores. Scores are not the only thing school is for. A second grader who takes home a single page of sums, does it, and brings it back the next morning is practicing something no test measures: the habit of finishing a task that no one is standing over. Ten minutes a night is enough to build that habit. Take it away, and the first real assignments of middle school arrive with no preparation.

The author of Passage B would most likely respond to Passage A's point about test scores by:`,
      options: [
        `citing studies in which homework raised young children's scores`,
        `granting it but arguing that homework builds a habit tests miss`,
        `claiming that sleep and play matter less than test scores`,
        `proposing that homework should begin only in middle school`
      ],
      correctAnswer: 1,
      explanation: `Passage B opens "It is true that homework does little for a young child's test scores," then argues that homework trains "the habit of finishing a task," which "no test measures." Citing studies of higher scores contradicts B's own concession. B never ranks sleep and play against scores, and B wants ten minutes a night in the early grades, the reverse of waiting for middle school.`
    },
    {
      id: 'rpa2-q4',
      type: 'quiz' as const,
      question: `Passage A: A restorer's job is to return a painting to the moment the artist finished it. Centuries of soot and yellowed varnish are not part of the work; they are dirt. When cleaners removed the brown film from the ceiling frescoes at Castel Mora, the dull figures turned out to be dressed in bright green and orange. Those colors are what the painter chose, and viewers have a right to see them.

Passage B: Every cleaning is a gamble. Solvents that lift old varnish can also lift the thin final glazes a painter laid on top, and what is removed cannot be put back. At Castel Mora the colors are brighter, but some of the soft shadows that gave the figures their roundness are gone, and no one can say whether dirt or the painter put them there. When in doubt, a restorer should do less. A dim painting can be cleaned by a later generation with better tools. A stripped one is lost.

Based on Passage B, its author would most likely approve of a restorer who:`,
      options: [
        `removes all old varnish so that the first colors show`,
        `repaints faded shadows to match the artist's style`,
        `cleans a fresco quickly before soot does more harm`,
        `tests a solvent on one corner and stops if glaze lifts`
      ],
      correctAnswer: 3,
      explanation: `B's principle is "When in doubt, a restorer should do less," because what is removed cannot be put back. Testing a small area and stopping at the first sign of damage applies that caution. Removing all the varnish is Passage A's position (wrong passage). Repainting and hurrying both do more to the painting, not less, and nothing in B supports them.`
    }
  ]
}
