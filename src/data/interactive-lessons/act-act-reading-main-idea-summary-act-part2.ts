export const actReadMainPart2Data = {
  topicSlug: 'act-reading-main-idea-summary-act',
  sections: [
    {
      id: 'rmi2-para',
      type: 'text' as const,
      content: `# Main Ideas & Summaries

**Part 2 of 3 — Paragraphs and Summaries**

### The main idea of one paragraph

"The main idea of the second paragraph is that…" is the same question, but the umbrella must fit **that paragraph only**.

1. **Fence off** the named paragraph and reread it.
2. Say what it adds in about ten words.
3. Reject any choice that belongs to **another paragraph** or to the **whole passage**. It may be true, but it was **not asked**.

### Worked example

> For forty years the weaver Ines Okoro sold her blankets at a roadside stand, and buyers treated them as souvenirs. Few asked who had made them.
>
> That changed when a traveling curator hung six of the blankets on a gallery wall. Seen upright and lit, the patterns no longer looked like decoration. Visitors noticed that each border repeated a rhythm of three and five, and that no two blankets resolved it the same way. Reviewers began to write of Okoro as a composer working in wool.

The main idea of the second paragraph is that:

- Okoro's blankets were sold for decades as roadside souvenirs.
- each blanket's border repeats a rhythm of three and five.
- a gallery showing led people to see Okoro's blankets as art.
- handmade objects are best judged when they hang in a gallery.

### Sorting the choices

| Choice | Verdict |
|------|------|
| Sold as souvenirs | **Not asked.** First paragraph. |
| Rhythm of three and five | **Too narrow.** One example. |
| Seen as art | **Correct.** Covers wall, borders and reviewers. |
| Handmade objects | **Too broad.** One weaver only. |`
    },
    {
      id: 'rmi2-q1',
      type: 'quiz' as const,
      question: `An octopus can change the color of its skin in less than a second. Its skin holds thousands of tiny sacs of pigment, each ringed by muscles. When the muscles pull a sac wide, its color spreads; when they relax, the color shrinks to a dot.

What puzzles biologists is how the animal chooses its colors. An octopus's eyes contain only one kind of light sensor, which should leave it colorblind, yet it matches red coral and green algae alike. One clue is that the skin itself contains light-sensing proteins like those in eyes. Some researchers suspect that the skin helps the octopus detect the colors around it.

The main idea of the second paragraph is that:`,
      options: [
        `how an apparently colorblind octopus matches colors is still a puzzle.`,
        `muscles stretch small sacs of pigment to spread color across the skin.`,
        `an octopus is able to change the color of its skin in under a second.`,
        `biologists have proved that an octopus sees color by means of its skin.`
      ],
      correctAnswer: 0,
      explanation: `The second paragraph opens with "What puzzles biologists", gives the problem (eyes that should be colorblind) and ends on a clue that researchers only "suspect" explains it, so its point is an open puzzle. The choices about pigment sacs and about speed are true but come from the first paragraph, so they were not asked. "Proved" is extreme: the paragraph offers a suspicion, not a proof.`
    },
    {
      id: 'rmi2-q2',
      type: 'quiz' as const,
      question: `Corinne Abel learned the piano by accompanying her church's choir, beginning at age eleven. An accompanist cannot rush ahead; she must wait for the singers to breathe. By sixteen, Abel says, she had learned that the space between two chords belonged to someone else.

Listeners now know her for those spaces. On her trio recordings, she often lets a full measure pass in silence while the bass and drums carry on. Critics who once called her playing thin have come to hear the pauses as her signature, and younger pianists have begun to imitate them.

The main idea of the first paragraph is that Abel:`,
      options: [
        `is known to listeners for the silences on her trio recordings.`,
        `began playing the piano for her church's choir at age eleven.`,
        `learned to leave space in her playing by accompanying singers.`,
        `was once dismissed by critics who described her playing as thin.`
      ],
      correctAnswer: 2,
      explanation: `The first paragraph explains where Abel's habit came from: waiting for a choir to breathe taught her to leave space between chords. Her age when she began is one detail inside that paragraph (too narrow). The silences on her recordings and the critics' early view are true, but both belong to the second paragraph, so they were not asked.`
    },
    {
      id: 'rmi2-summary',
      type: 'text' as const,
      content: `### The best summary

"Which of the following best summarizes the passage?" asks for the main point **plus the key steps**. Three checks:

- **Complete:** beginning, middle and end, not one stage. If one event leads to the next, it names the **whole chain**.
- **Accurate:** no fact changed, no order or cause reversed.
- **Nothing added:** no opinion, advice or outcome the passage lacks.

### Main point or detail?

Examples, numbers, names and quotations are **details** that support the point. Remove one: if the passage still makes its point, a choice built on it alone is too narrow.

### Worked example

> Leaves are green in summer because they are packed with chlorophyll, the pigment that captures sunlight. As autumn days shorten, a tree stops making chlorophyll, and the green fades. Yellow and orange pigments, present all along but hidden, then show through. Reds are different: they are made fresh in autumn from sugars trapped in the leaf, which is why sunny days and cool nights produce the most vivid reds. A cloudy, warm autumn leaves the reds dull, though the yellows arrive on schedule.

Which of the following best summarizes the passage?

- Leaves are green in summer because chlorophyll captures sunlight.
- As green fades in autumn, hidden yellows show and new reds form.
- Autumn colors were all hidden in the leaf by the green of summer.
- Sunny days and cool nights produce the most vivid red leaves.

### Sorting the choices

| Choice | Verdict |
|------|------|
| Green in summer | **Incomplete.** The starting point only. |
| Fades, yellows, new reds | **Correct.** Every stage, nothing changed. |
| All hidden by the green | **Inaccurate.** The reds are made fresh. |
| Sunny days, cool nights | **Too narrow.** One detail about one color. |`
    },
    {
      id: 'rmi2-q3',
      type: 'quiz' as const,
      question: `The Pell Street night market began in 2009, when three cooks set up folding tables in an empty parking lot. Crowds came, and so did inspectors: the city had no permit for selling food outdoors after dark, and it ordered the tables removed. Instead of leaving, the vendors formed an association, collected four thousand signatures, and asked the council to write a new permit. The council agreed the following spring. Today the market fills the lot with eighty stalls every weekend, and two other neighborhoods have copied the permit to start markets of their own.

Which of the following best summarizes the passage?`,
      options: [
        `City inspectors ordered the removal of an unpermitted market that three cooks had started.`,
        `An informal market survived a shutdown order by winning a new permit, and it thrived.`,
        `A city council set up a night market after residents signed a petition asking it for one.`,
        `Night markets improve every neighborhood that is willing to change its rules on permits.`
      ],
      correctAnswer: 1,
      explanation: `The passage is a chain: the market starts, the city orders it removed, the vendors win a new permit, and the market grows and is copied. Only one choice carries the chain from start to finish. The choice about the inspectors stops at the middle (incomplete), the council did not set up the market (inaccurate: the cooks did), and the claim about every neighborhood adds a judgment the passage never makes.`
    },
    {
      id: 'rmi2-q4',
      type: 'quiz' as const,
      question: `A natural pearl begins as an accident. A grain of grit or a tiny parasite slips inside an oyster's shell and lodges in the soft tissue. Unable to push the intruder out, the oyster coats it with nacre, the same glossy material that lines its shell. Layer follows layer for years, and the coated speck becomes a pearl. Because such accidents are rare, pearl farmers do not wait for them. They place a small bead inside each oyster by hand, return the oysters to the sea, and harvest the pearls two or three years later.

Which of the following best summarizes the passage?`,
      options: [
        `Natural pearls are rare because few oysters ever take in a grain of grit.`,
        `Pearl farmers place beads in oysters and harvest pearls a few years later.`,
        `Oysters make nacre to line their shells, and farmers collect it for sale.`,
        `Oysters coat intruders in nacre, a process farmers start on purpose.`
      ],
      correctAnswer: 3,
      explanation: `The passage has two halves: how an oyster turns an intruder into a pearl, and how farmers set that process off deliberately. The correct summary carries both. The choice about farmers and beads covers only the second half (incomplete), the choice about rarity is one linking detail (too narrow), and farmers harvest pearls, not the nacre lining of shells (inaccurate).`
    }
  ]
}
