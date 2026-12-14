export const lessonData = {
  topicSlug: 'act-reading-details-relationships-thirty-plus-act',
  sections: [
    {
      id: 'rdrt3-compare',
      type: 'text' as const,
      content: `# Details & Relationships: 30+

**Part 3 of 3 — Comparisons of Degree and Exact Paraphrase**

Reminder: sort each side into its own column. A difference gives each side its own trait; a similarity must hold for both.

### Comparisons of degree

Hard comparisons ask **which is more** or **by how much**: milder, earlier, larger, fewer. The traps flip the direction or compare the wrong pair. Before reading the choices, write the comparison as an inequality, such as *1210 ash < 1080 ash*.

### Two people, one passage

When a passage gives two scholars' views, the stem may ask what they **disagree** about. Build three rows: each one's claim, each one's evidence, and any sentence with *both*. The answer names the question their **claims** answer differently. A point both accept is never a disagreement.

### Worked hard example

> Two botanists ask why the Kell fir grows wild only on north-facing slopes. Ana Ruiz argues that its seedlings need shade, since south slopes get twice the sun. Tomas Berg notes that seedlings planted in shaded south-slope plots still died, and blames the dry summer soil of south slopes. Both accept that adult firs survive on south slopes once planted there.

The botanists disagree about:

- whether adult firs can survive on south slopes.
- why seedlings fail on south-facing slopes.
- how much more sun the south slopes receive.
- whether the Kell fir grows wild on north slopes.

**Reasoning.** Claims: Ruiz, too little shade; Berg, dry soil. Both claims answer one question differently: **why seedlings fail on south-facing slopes**. Adult survival is the "both" row. The sun figure and the north-slope fact go undisputed.

> The trap: a choice built from the "both" sentence sounds like a debate topic. Agreement is never the answer to a disagreement stem.`
    },
    {
      id: 'rdrt3-q1',
      type: 'quiz' as const,
      question: `Layers of ice in the Halden ice cap can be counted like tree rings, one for each year. Glaciologist Mirela Pop measured the volcanic ash in the layers for two eruptions of the nearby Tarn volcano. The eruption of 1210 is famous: the town's chronicles describe ash darkening the sky for weeks. Yet Pop found that the layer for 1210 holds less than half the ash of the layer for 1080, an eruption the chronicles barely mention. She suggests that the 1210 eruption seemed larger because it struck in summer, when the town's harvest was still in the fields.

According to the passage, Pop's measurements showed that the 1210 eruption:`,
      options: [
        `left more ash in the ice than the 1080 eruption.`,
        `left less ash than a lesser-known earlier one.`,
        `was too small to leave any ash in the ice layers.`,
        `darkened the sky over the town for several weeks.`
      ],
      correctAnswer: 1,
      explanation: `The 1210 layer holds "less than half the ash" of the 1080 layer, and the chronicles barely mention 1080, so 1210 left less ash than a lesser-known earlier eruption. The "more ash" choice flips the direction of the comparison, and "too small to leave any ash" overstates it. The darkened sky comes from the chronicles, not from Pop's measurements.`
    },
    {
      id: 'rdrt3-q2',
      type: 'quiz' as const,
      question: `Why did the people of the Corva islands stop building stone towers around 1200? Archaeologist Lidia Moss argues that the towers were lookouts against raiders and that building ended once a treaty brought peace to the region; she points out that the last towers date to within a decade of the treaty. Her colleague Kofi Mensah doubts this. Many towers, he notes, face inland, away from the sea where raiders would have come, and he reads them instead as monuments that rival families built to display their wealth. In his view, building stopped when a single family took control of the islands and no longer needed to compete. Both agree that the towers were built by island families rather than by outsiders.

The passage indicates that Moss and Mensah disagree about:`,
      options: [
        `who built the towers across the islands.`,
        `when the last of the towers were built.`,
        `what the towers were first built to do.`,
        `whether raiders ever came from the sea.`
      ],
      correctAnswer: 2,
      explanation: `Moss calls the towers lookouts against raiders, while Mensah calls them monuments to family wealth, so they disagree about the towers' purpose. Who built them is the point both accept, so that choice comes from the agreement sentence. Mensah never disputes the dating of the last towers, and neither scholar questions whether raiders came by sea.`
    },
    {
      id: 'rdrt3-paraphrase',
      type: 'text' as const,
      content: `### Exact paraphrase of a person's view

The hardest paraphrase items ask for one person's view when the passage also reports a view that person rejects: critics, visitors, an earlier writer. Three checks:

1. **Whose words?** Separate the person's view from the view they argue against. The rejected view is the most tempting wrong answer.
2. **Same strength.** "Some," "often" and "may" must not become "all," "always" or "proves."
3. **Same scope.** A choice about the whole when the text speaks of one part, or the reverse, is wrong even if every word is borrowed.

### Worked hard example

> Reviewers praised the novelist Ines Varga for her "realism," by which they meant her long descriptions of kitchens and factory floors. Varga thought the praise missed the point. She described a room, she said, only so that readers would know exactly what her characters could see there, and she cut any detail a character would not notice.

According to the passage, Varga included descriptions of places mainly to:

- give readers a realistic picture of working life.
- show what her characters themselves noticed.
- please the reviewers who praised her realism.
- record every detail of kitchens and factories.

**Reasoning.** "A realistic picture" is the reviewers' view, which Varga says misses the point. "Every detail" breaks the scope, since she cut details. Pleasing reviewers is unstated. Her own reason, in her words, is that readers know what the characters could see. Answer: **show what her characters themselves noticed**.

> The trap: the rejected view comes first and owns the passage's key word, "realism." Find the sentence where the person speaks, then paraphrase only that.`
    },
    {
      id: 'rdrt3-q3',
      type: 'quiz' as const,
      question: `Visitors to the Arden Gardens often call their designer, Paulo Reis, a lover of wildness, because the beds look overgrown and the paths wander without apparent plan. Reis rejected the label. Every "wild" bed, he wrote, was replanted each spring from a drawing, and the paths wandered on purpose, so that a walker could never see more than one garden room at a time. What he wanted was for each turn of the path to feel like a discovery, and he admitted that achieving that took more control, not less.

According to the passage, Reis's chief aim in laying out the paths was to:`,
      options: [
        `let walkers come on each room as a surprise.`,
        `let the gardens grow as wild as nature allowed.`,
        `keep each bed as the spring drawing showed it.`,
        `allow walkers to see the whole garden at once.`
      ],
      correctAnswer: 0,
      explanation: `Reis wanted each turn "to feel like a discovery," and he kept walkers from seeing more than one room at a time, which is coming on each room as a surprise. Letting the gardens grow wild is the visitors' label, the view he rejected. The spring drawings concern the beds rather than the paths, and seeing the whole garden at once is the opposite of his plan.`
    },
    {
      id: 'rdrt3-q4',
      type: 'quiz' as const,
      question: `A survey of 600 small farms in the Lenn Valley asked owners how they had responded to three dry summers in a row. Most had cut back on water-hungry crops such as corn, and about a third had dug new wells. A smaller group, roughly one farm in ten, had switched part of its land to grazing sheep, which need far less water. The survey's author, economist Joan Hale, cautions that farms that had given up entirely were not surveyed, since no one was left to answer, so the results may make the valley's farmers look more adaptable than they were.

According to the passage, Hale believes the survey results:`,
      options: [
        `prove that farmers in the valley adapted well.`,
        `show that most farms switched land to sheep.`,
        `are wrong because too few farms were asked.`,
        `may overstate how well farmers adapted.`
      ],
      correctAnswer: 3,
      explanation: `Hale says the missing farms mean the results "may make the valley's farmers look more adaptable than they were," which is the hedged claim that they may overstate adaptation. "Prove that farmers adapted well" turns her caution into its opposite, and "most farms switched to sheep" stretches one farm in ten into a majority. She never says 600 farms was too few; her concern is which farms were left out.`
    }
  ]
}
