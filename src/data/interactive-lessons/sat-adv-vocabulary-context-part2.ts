export const lessonData = {
  topicSlug: 'sat-vocabulary-context-advanced',
  sections: [
    {
      id: 'advvc2-intro',
      type: 'text' as const,
      content: `# Vocabulary in Context: Traps & Speed

**Part 2 of 3 — Why Strong Students Miss These, and How to Stop**

Part 1 dealt with items that announce their structure. Two kinds do not. In the first, no single phrase defines the blank, and the word must sum up evidence spread over the whole text, often with an everyday word used in its less common sense. In the second, two options point the same way and differ only in strength. Both punish fast elimination.`
    },
    {
      id: 'advvc2-summary',
      type: 'text' as const,
      content: `### Archetype 5: The Summary Blank

There is no colon and no *rather than*. The blank comes in the last sentence and names what the earlier sentences add up to.

The method changes: list the facts, say in your own words what they have in common, and only then look at the options. A summary word must be true of every sentence.

### Worked example: sum up the facts

> The city charter still requires the mayor to inspect the harbour chain each spring. The chain was sold for scrap in 1880, and the harbour it once closed has been a car park for sixty years. Every April the mayor walks to the car park, signs a ledger kept for the purpose, and goes back to work. The duty is ______.
>
> Which choice completes the text with the most logical and precise word or phrase?

**Options:** neglected / vestigial / fraudulent / burdensome

**List the facts.** The duty is still required. Its object is gone. It is still performed, in a few minutes.

**Sum up.** "A leftover that has lost its purpose."

**Match.** **Vestigial** means surviving as a remnant after its function has gone.

### The trap: one fact, not all of them

Each wrong option fits one fact and breaks another. **Neglected** fits "the chain was sold" and breaks "every April the mayor walks." **Fraudulent** fits the empty ritual but requires someone to be deceived, and the ledger is kept openly. **Burdensome** fits "requires" and breaks "goes back to work."

### Everyday words in their second sense

Hard items like plain words used in a sense you meet less often.

> Sailors' reports of waves thirty metres high were long filed with stories of sea serpents. The wave models of the day put the limit near fifteen metres, and a captain who claimed twice that was assumed to be boasting. Oceanographers continued to ______ such accounts until 1995, when a laser on a North Sea platform measured a wave of 25.6 metres.

**Options:** reduce / publish / entertain / discount

**Match.** The reports were treated as not worth believing. **Discount** here means to set aside as unreliable, not to lower a price.

**The trap.** **Reduce** is planted for the reader who thinks of the shop sense and looks for its synonym. **Entertain**, in its second sense, means to consider seriously: the reverse.

Other second senses: *betray* (reveal without meaning to), *check* (slow or stop), *sound* (well founded), *want* (lack), *pedestrian* (dull), *economy* (sparing use).`
    },
    {
      id: 'advvc2-sum-q1',
      type: 'quiz' as const,
      question: `The minister's reply to the petition is courteous throughout and concedes nothing. It calls the petitioners' complaint trivial, a matter for clerks. Yet the reply runs to four closely written pages, answers objections the petition never raised, and was sent by special messenger on the day the petition arrived. Its length and haste ______ an unease that its wording is careful to deny.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: [
        'conceal',
        'relieve',
        'betray',
        'invent'
      ],
      correctAnswer: 2,
      explanation: `List the facts: four pages, answers to objections nobody raised, and a special messenger, all for a complaint called "trivial." The form of the reply shows a worry that its words deny, and to "betray" in this sense is to reveal without meaning to. "Conceal" is what the wording does, not what the length and haste do, so it reverses the sentence. "Invent" would mean the unease is not real, and the evidence says it is.`
    },
    {
      id: 'advvc2-sum-q2',
      type: 'quiz' as const,
      question: `The orchestra's finances over the decade look stable in its annual reports: income matched spending in nine years of ten. The reports do not show how. In each of those years a single donor covered a shortfall of roughly a quarter of the budget, by a gift renewed annually and promised in no contract. When she died in 2014, the orchestra cancelled its season within three months. Its solvency had been ______ all along.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: [
        'precarious',
        'fictitious',
        'enviable',
        'accidental'
      ],
      correctAnswer: 0,
      explanation: `The facts: the books balanced, but only because of one gift "renewed annually and promised in no contract," and the season collapsed within three months of losing it. Solvency that is real but that easily lost is "precarious." "Fictitious" goes a notch too far, since income did match spending. "Enviable" describes only the surface of the annual reports, and "accidental" ignores that the gift was renewed on purpose every year.`
    },
    {
      id: 'advvc2-strength',
      type: 'text' as const,
      content: `### Archetype 6: Same Direction, Different Strength

On the hardest items two options point the same way. One is the answer. The other is one notch stronger, and a phrase in the text forbids the extra notch.

Think in ladders: *suggests, supports, establishes*; *questions, doubts, rejects*; *modest, minor, worthless*. Careful authors hedge and concede, so the answer is usually a lower rung than your first instinct.

### Worked example: find the rung

> Of the forty patients who followed the diet, thirty-one improved. There was no comparison group, the patients had chosen the diet themselves, and improvement was judged by the physician who prescribed it. The authors hide none of this. Their closing paragraph calls the results ______ and says that a controlled trial is the necessary next step.
>
> Which choice completes the text with the most logical and precise word or phrase?

**Options:** conclusive / meaningless / suggestive / deceptive

**Find the rung.** Thirty-one of forty is something. Three stated weaknesses mean it is not proof. A trial is "the necessary next step," so the result is worth following up. Prediction: "promising but unproven."

**Match.** **Suggestive** means pointing toward a conclusion without establishing it.

### The trap for the critical reader

**Meaningless** is built for you. You saw the flaws, and the flaws are real, but authors who thought the result meaningless would not call a trial the next step.

**Conclusive** is the top rung, and nobody who lists three weaknesses stands on it.

**Deceptive** accuses the authors, and "the authors hide none of this" rules it out. When two options survive, quote the phrase that forbids the stronger one.`
    },
    {
      id: 'advvc2-str-q1',
      type: 'quiz' as const,
      question: `No document records why the monastery moved its library into the tower in 1340. A chronicler writing a century later supposed that the monks feared flooding. The river did flood twice in the 1330s, and the ground-floor rooms show water damage of about that date. The tower was also the easiest building to defend, however, and raids were frequent in those years. The chronicler's explanation is ______: it fits what is known, and so does at least one other.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: [
        'authoritative',
        'baseless',
        'redundant',
        'plausible'
      ],
      correctAnswer: 3,
      explanation: `The colon sets the rung: the explanation "fits what is known, and so does at least one other." That is reasonable but unproven, or "plausible." "Authoritative" is too high, since a rival explanation fits equally well and the chronicler wrote a century after the event. "Baseless" is too low, because the floods and the water damage are a basis.`
    },
    {
      id: 'advvc2-str-q2',
      type: 'quiz' as const,
      question: `Ingrid Solheim admires the bridge's engineering and has said so at length in print. She also believes that it has ruined the view of the estuary, and she has said that at equal length. Asked last year whether the bridge should have been built, she replied that she had changed her mind four times since it opened. Her attitude toward the bridge is ______ rather than indifferent: she has two strong opinions, not none.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: [
        'impartial',
        'ambivalent',
        'hostile',
        'apathetic'
      ],
      correctAnswer: 1,
      explanation: `"Two strong opinions, not none" defines the blank: strong feelings that pull in opposite directions, which is "ambivalent." "Impartial" is the near miss. It also suggests balance, but an impartial person favors no side, and Solheim holds both views strongly and keeps changing her mind. "Apathetic" means the same as the denied "indifferent," and "hostile" keeps only one of her two opinions.`
    }
  ]
}
