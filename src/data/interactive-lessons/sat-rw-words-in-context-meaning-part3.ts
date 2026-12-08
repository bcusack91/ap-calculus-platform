export const satRwWordsInContextMeaningPart3Data = {
  topicSlug: 'sat-words-in-context-meaning',
  sections: [
    {
      id: 'wm3-tone',
      type: 'text' as const,
      content: `# Words in Context: Meaning, Tone & Secondary Senses

**Part 3 of 3 — Tone, Connotation and Register**

### Blanks decided by attitude

Some blank items ("Which choice completes the text with the most logical and precise word or phrase?") offer options that share one core meaning. Finding the clue in the text, the method of the companion topic on context clues, gives you that core meaning. These items then ask a second question: which word carries the right attitude?

**Connotation** is the feeling a word carries on top of its meaning.

| Approving | Neutral | Disapproving |
|---|---|---|
| thrifty | careful with money | stingy |
| confident | sure | arrogant |
| curious | interested | nosy |
| determined | firm | stubborn |
| famous | well known | notorious |

### The method: find the stance, then sort the options

1. Whose opinion does the blank report: the writer's, or that of someone the writer describes?
2. What is their stance: **admiring, critical, neutral or cautious**? Look for words such as "admire", "praise", "complain", "dismiss" and "merely".
3. Mark each option plus, minus or neutral. Cross out every option with the wrong sign.

### Worked example

> Reviewers who admire Chidi Okafor's first novel point to its ______ prose. No sentence runs longer than it needs to, they note, and a scene that another writer would stretch over a chapter is finished in a page.

Which choice completes the text with the most logical and precise word or phrase?

- meager
- stingy
- economical
- elaborate

**Core meaning.** Short sentences, a chapter done in a page: the prose uses few words. That removes **elaborate**, which is reversed.

**Stance.** The blank reports the view of reviewers who "admire" the book, so the word must be a plus.

- **meager** and **stingy** both say "few", but as a complaint: too little, held back from the reader. Minus.
- **economical** says "few" as praise: nothing wasted. **Correct.**`
    },
    {
      id: 'wm3-q1',
      type: 'quiz' as const,
      question: `The historian Oluwaseun Adeyemi has little patience for the general's memoir. Its author, she notes, describes every retreat as a "repositioning" and every defeat as a lesson he had meant to teach his officers. Her review calls the book ______, a portrait painted by its own subject with the flaws left out.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: ['confident', 'self-serving', 'self-reliant', 'ambitious'],
      correctAnswer: 1,
      explanation: `Adeyemi "has little patience" for a book that hides its author's failures, so the word must be critical and must mean that the general writes to make himself look good: "self-serving". "Confident" and "ambitious" describe a bold author without blaming him, which does not match her stance. "Self-reliant" is praise for someone who depends on no one, and the text says nothing of that.`
    },
    {
      id: 'wm3-q2',
      type: 'quiz' as const,
      question: `For eleven years the astronomer Marit de Vries returned to the same patch of sky, recording one faint star on every clear night, long after her colleagues had moved on to more fashionable problems. Her biographer plainly approves: he describes her as ______ and credits the habit with the discovery that made her name.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: ['stubborn', 'obsessive', 'rigid', 'persistent'],
      correctAnswer: 3,
      explanation: `All four words describe someone who keeps at one thing, so the stance decides. The biographer "plainly approves" and credits the habit with her discovery, which calls for the admiring word, "persistent". "Stubborn" and "rigid" present the same habit as a refusal to change, and "obsessive" presents it as unhealthy; each is a criticism.`
    },
    {
      id: 'wm3-strength',
      type: 'text' as const,
      content: `### Strength: how far does the word go?

| Mild | Stronger | Strongest |
|---|---|---|
| suggest | show | prove |
| dislike | resent | loathe |
| concern | alarm | panic |

Words that point the same way differ in how far they go. If the text mentions a small sample, a single site, or words such as "may" and "further study", choose the mild word. A strong word has to be earned ("in every case").

Sentences shaped like **"not X but ______"** or **"less X than ______"** name a word that goes too far, or not far enough, and ask for its neighbor.

### Register

**Register** is how formal or how dramatic a word is. The right option sounds like the text around it. A measured report on a two percent drop in sales does not call the drop "catastrophic" or "a letdown".

### Worked example

> Excavating a hillside village, Anjali Devi found eleven fragments of pottery made from coastal clay. Eleven fragments are not many, and Devi stops short of calling the village a trading post. The pottery, she writes, ______ that the villagers had some contact with the coast, and only further digging will show how regular it was.

Which choice completes the text with the most logical and precise word or phrase?

- suggests
- proves
- disproves
- announces

**Stance.** Cautious: "not many", "stops short of", "only further digging will show".

- **disproves** is reversed: coastal clay is evidence for contact.
- **proves** points the right way but is too strong for eleven fragments and a writer who "stops short".
- **announces** is the wrong register and the wrong action: it describes a public declaration, not what evidence does.
- **suggests** gives the evidence its due and no more. **Correct.**`
    },
    {
      id: 'wm3-q3',
      type: 'quiz' as const,
      question: `The new bus lanes did not end congestion on Harbor Street, and no one at the transit office claims that they did. Average travel times fell by about two minutes on a trip of twenty-five. The lanes, the office's report concludes, have ______ the problem, and further changes will be needed before most riders notice a difference.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: ['eased', 'solved', 'worsened', 'ignored'],
      correctAnswer: 0,
      explanation: `Travel times fell a little, and more changes are still needed, so the lanes have helped slightly: "eased". "Solved" points the right way but is too strong, since the text says the lanes "did not end congestion". "Worsened" is reversed, and "ignored" cannot be right because the lanes were built to deal with the problem.`
    },
    {
      id: 'wm3-q4',
      type: 'quiz' as const,
      question: `The first audiences for the symphony were not hostile. Newspaper accounts describe polite applause, a hall half empty by the final movement, and reviews that ran to a single paragraph. The work was met less with anger than with ______, a response its composer reportedly found harder to bear than outrage would have been.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: ['contempt', 'acclaim', 'indifference', 'curiosity'],
      correctAnswer: 2,
      explanation: `"Less with anger than with" asks for a weaker response than anger, and polite applause, an emptying hall and one-paragraph reviews show an audience that did not much care: "indifference". "Contempt" is a strong, hostile feeling, and the text says the audiences "were not hostile". "Acclaim" is reversed, and "curiosity" does not fit listeners who left early and reviewers who wrote almost nothing.`
    }
  ]
}
