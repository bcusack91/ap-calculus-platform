export const satRwWordsInContextMeaningPart2Data = {
  topicSlug: 'sat-words-in-context-meaning',
  sections: [
    {
      id: 'wm2-older',
      type: 'text' as const,
      content: `# Words in Context: Meaning, Tone & Secondary Senses

**Part 2 of 3 — Secondary Senses, Older Texts and Figurative Language**

### Why older texts appear

Many of these items use fiction and essays from the 1800s and early 1900s, because familiar words often had a different main meaning then. Jane Austen opens *Pride and Prejudice* (1813) this way:

> It is a truth universally acknowledged, that a single man in possession of a good **fortune**, must be in want of a wife.

"Fortune" here is wealth, not luck, and "in want of" means in need of. You do not have to memorize old meanings. The method does not change; just expect the modern meaning to be the trap.

### Senses that come up in older writing

| Word | Often means |
|---|---|
| want | lack, need |
| sensible of | aware of |
| intelligence | news |
| humour | mood |
| address | way of speaking; skill |
| discover | reveal, show |

### Worked example

> The letter came on a Thursday, and with it the first **intelligence** we had received of my brother since his ship left Halifax in the spring. My mother read it through twice before she would let any of us speak.

As used in the text, what does the word "intelligence" most nearly mean?

- cleverness
- news
- secrecy
- judgment

**Own word first.** Something arrives in a letter and is "received of my brother". That is information about him.

### Testing the four options

- **cleverness** is the modern meaning. "The first cleverness we had received of my brother" makes no sense: you cannot receive a person's cleverness by post.
- **judgment** is a near neighbor of the modern meaning and fails the same way.
- **secrecy** comes from spy stories ("intelligence services"). The letter does the opposite of hiding things.
- **news** fits a letter, fits "received of", and explains why the mother reads it twice. **Correct.**

The words next to the target often decide the item. Here they are "received of": only news is received.`
    },
    {
      id: 'wm2-q1',
      type: 'quiz' as const,
      question: `My aunt's house stood at the end of the lane, and though it was large, it showed everywhere a want of care: the gate hung by one hinge, the garden had gone to seed, and no one had thought to mend the broken pane in the hall.

As used in the text, what does the word "want" most nearly mean?`,
      options: ['desire', 'request', 'excess', 'lack'],
      correctAnswer: 3,
      explanation: `A hanging gate, a garden gone to seed and an unmended pane all show that care is missing, so "want" means "lack". "Desire" is the modern meaning, and "request" is close to it; a house cannot show a wish for care through broken things. "Excess" is reversed: the house has too little care, not too much.`
    },
    {
      id: 'wm2-q2',
      type: 'quiz' as const,
      question: `Mr. Hale thanked the company for their welcome, and added that he was fully sensible of the honour they did him in asking a stranger to speak at their table; he only feared that he should prove unequal to it.

As used in the text, what does the word "sensible" most nearly mean?`,
      options: ['reasonable', 'aware', 'doubtful', 'practical'],
      correctAnswer: 1,
      explanation: `Mr. Hale is thanking his hosts, so he is saying that he knows and feels the honour they have done him: he is "aware" of it. "Reasonable" and "practical" are the modern meanings, and neither can be followed by "of the honour". "Doubtful" is a context word drawn from his fear of proving unequal, but he doubts himself, not the honour.`
    },
    {
      id: 'wm2-figurative',
      type: 'text' as const,
      content: `### Literal or figurative?

A **literal** word names the physical thing. A **figurative** use borrows a physical word for an idea. A river can erode a cliff (literal); delays can erode trust (figurative).

- In texts about people, ideas and events, the physical meaning is usually the trap.
- In science texts, the physical or technical meaning is often right and the idea meaning is the trap: a "depression" in rock, a "culture" of bacteria.

Before testing options, ask: **what is the word attached to?** Something you could touch, or an idea?

### Worked example

> Two dry summers had **eroded** the farmers' confidence in the old planting calendar. They still consulted it each March, but more and more of them also waited for the first rain before putting seed in the ground.

As used in the text, what does the word "eroded" most nearly mean?

- washed away
- weakened
- destroyed
- revealed

**What is it attached to?** "Confidence", an idea. The use is figurative.

### Testing the four options

- **washed away** is the literal meaning, which belongs to soil and rock. Dry summers wash nothing away.
- **revealed** is a context word: erosion can uncover things, but nothing hidden comes to light here.
- **destroyed** goes too far. The farmers "still consulted" the calendar, so some confidence is left. A limiting phrase like this one separates a total word from a partial one.
- **weakened** matches a slow, partial loss, which "more and more of them" describes. **Correct.**`
    },
    {
      id: 'wm2-q3',
      type: 'quiz' as const,
      question: `The survey team walked the lava field in parallel lines, flagging every depression deeper than a meter. Rainwater collects in these low spots and stays for weeks, and the team suspected that the insects they were studying bred nowhere else on the island.

As used in the text, what does the word "depression" most nearly mean?`,
      options: ['sadness', 'decline', 'hollow', 'pressure'],
      correctAnswer: 2,
      explanation: `The word is attached to a physical place that has a depth and collects rainwater, so the meaning is literal: a "hollow" in the ground. "Sadness" is the everyday meaning and "decline" is the economic one; neither can be a meter deep or hold water. "Pressure" echoes the verb "depress" (to press down) and names a force, not a place.`
    },
    {
      id: 'wm2-q4',
      type: 'quiz' as const,
      question: `In public, the two composers praised each other's work. In private, each harbored a suspicion that the other had borrowed a theme without credit, and neither suspicion was spoken aloud in the thirty years they shared a concert hall.

As used in the text, what does the word "harbored" most nearly mean?`,
      options: ['held', 'sheltered', 'voiced', 'anchored'],
      correctAnswer: 0,
      explanation: `Each composer kept a suspicion in mind for thirty years without saying it, so "harbored" means "held". "Sheltered" is the more literal meaning (to harbor a traveler), which suits a person given protection, not a thought. "Voiced" is reversed, because the suspicions were never spoken, and "anchored" comes from the noun "harbor" and is not a meaning of the verb.`
    }
  ]
}
