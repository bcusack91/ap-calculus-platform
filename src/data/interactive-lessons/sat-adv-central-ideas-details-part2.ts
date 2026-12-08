export const lessonData = {
  topicSlug: 'sat-central-ideas-details-advanced',
  sections: [
    {
      id: 'advci2-intro',
      type: 'text' as const,
      content: `# Central Ideas & Details: Traps & Speed

**Part 2 of 3 — Inference Items and the Wrong Answers They Plant**

"Which choice does the text most strongly suggest?" is not an invitation to speculate. The answer is the smallest statement that must hold if every sentence of the text is true. It is usually modest, and it often joins two details the text leaves side by side.

**Archetype 5: inference from evidence.** The text lays out facts and leaves the conclusion to you. List what is established, then take one step.

### Worked example

> A sixteenth-century map of the Varn estuary bears corrections in a second, darker ink: three sandbars are redrawn and several depths are altered. Because the map later hung in a merchant's house, the corrections have usually been put down to an owner amusing himself. But the darker ink also appears in the compass rose and the scale bar, which were drawn before the coastline was added, and the paper shows no sign of having been remounted.

**Which choice does the text most strongly suggest about the corrections?**

- They make the map more accurate than any other chart of the estuary from the period.
- They show that the merchant who owned the map never used it to plan voyages.
- They were added after the map was remounted for display in the merchant's house.
- They were made by someone who took part in drawing the map, not by a later owner.

### Reasoning

1. **Established**: the same ink is in the compass rose and the scale bar; those were drawn first; nothing was remounted.
2. **One step**: whoever used the dark ink was present when the map was made. The corrections come from a maker: the last option.

The evidence is about **who** made the corrections. An option about anything else (how good the map is, how it was used) has changed the subject.

### The trap

- "More accurate than any other chart" is the attractive one: corrections sound like improvements. But the text compares no charts.
- "Never used it" hangs an absolute on nothing.
- "After the map was remounted" contradicts a stated detail. Hard items often include an option that a careless reading of a "no" sentence produces.

### When the evidence runs out

Some texts list evidence for a thing (letters describing a symphony, two announced premieres) and then its absence (no score, copyists who recall other work).

The inference is the cautious one: **the surviving record does not establish that the thing existed**.

Not "it never existed," not "the composer lied," not "it was destroyed." Each of those tells a story. The text reports only what the record can and cannot show.`
    },
    {
      id: 'advci2-q5',
      type: 'quiz' as const,
      question: `When a library extended its closing time from 6 p.m. to 10 p.m., total visits rose by 12 percent. Gate records, however, showed no rise in the number of different people who visited in a month, and loan records showed no rise in books borrowed. Nearly all the added visits were made by about two hundred existing members, most of them students, who now stayed or returned in the evening to use the reading room.

Which choice does the text most strongly suggest?`,
      options: [
        'Longer hours drew in new members, most of them students who came to study.',
        'Longer hours showed that students have no interest in borrowing books.',
        'Longer hours increased use of the library without bringing in new users.',
        'Longer hours should be dropped, since the number of loans did not increase.'
      ],
      correctAnswer: 2,
      explanation: `Visits rose, but the count of different visitors did not, and the added visits came from "existing members." Joined, those facts say more use by the same people. The new-members option contradicts the gate records. The no-interest option turns one flat loan figure into a claim about all students, and the dropped option adds a recommendation.`
    },
    {
      id: 'advci2-q6',
      type: 'quiz' as const,
      question: `In her memoir, the mountaineer Ilse Brandauer describes reaching the summit of Kharat on her 1931 expedition, giving the hour, the wind and the view to the north in detail. Her two companions turned back below the final ridge and next saw her at camp that night. The expedition's photographs end at the ridge; Brandauer wrote that her camera had frozen. The view she describes matches the one from the summit, but it also matches the view from a lower shoulder that later climbers, in cloud, have often mistaken for it.

Which choice does the text most strongly suggest?`,
      options: [
        'Brandauer\'s account fits her having reached the summit but does not establish that she did.',
        'Brandauer knowingly claimed a summit she had not reached, as her companions later revealed.',
        'Brandauer stopped at the lower shoulder and not the summit, as the view she describes confirms.',
        'Brandauer\'s companions doubted her account because the photographs ended at the ridge.'
      ],
      correctAnswer: 0,
      explanation: `No witness, no photograph, and a described view that fits two places: the evidence is consistent with the summit and cannot confirm it. The knowingly-claimed option invents deceit and a revelation by the companions that the text never reports. The lower-shoulder option makes the opposite error, treating a view that fits both places as proof of one. Nothing says what the companions believed.`
    },
    {
      id: 'advci2-literary',
      type: 'text' as const,
      content: `### Archetype 6: The literary inference

*From a short story. Wren is clearing out her late aunt's flat.*

> She had brought boxes and a list, and meant to finish by Sunday. In the kitchen she found the blue teapot she had been told as a child never to touch. She filled it, out of something like defiance, and sat with it at the window. The list stayed in her coat. When the light went she was still there, and it struck her that nobody had told her to hurry, and that she did not mind the dark.

**Which choice does the text most strongly suggest about Wren?**

- She is too upset by her aunt's death to begin the work she came to do.
- She finds herself content to linger in the flat instead of keeping to her plan.
- She resents her aunt for having forbidden her to touch the teapot as a child.
- She has decided to move into the flat herself once it has been cleared.

### Reasoning: find the planted phrase

The narrator rarely names the feeling, but hard items plant a phrase or an action that settles it. Find it before reading the options, which are written to supply the feeling you expected.

1. **Set-up**: boxes, a list, a deadline. That is the plan.
2. **Planted phrases**: "The list stayed in her coat"; "she did not mind the dark." Stated in negatives, as these items like to do, they add up to ease.
3. **Match**: content to linger, plan set aside. The second option.

### The trap, and actions as statements

- "Too upset" is the feeling a reader brings to a dead aunt's flat. Nothing shows distress, and "did not mind" points the other way.
- "Resents" grows from "defiance," which ends in sitting quietly with a teapot. "Move in" turns one evening into a future the text never mentions.
- **Actions count.** A gardener who finds the shed door ajar, says nothing, and starts counting the tools each evening has become watchful, no more. Infer the state the action requires and stop.`
    },
    {
      id: 'advci2-q7',
      type: 'quiz' as const,
      question: `The following is adapted from a short story.

After the sale of the house went through, Tomás drove past it exactly once. He slowed at the corner, saw that the new owners had already taken down the fence he had spent a whole summer building, and found, to his surprise, that what he felt was lighter than anything he had braced himself for.

Which choice does the text most strongly suggest about Tomás?`,
      options: [
        'He regrets the sale now that he has seen what the new owners have done.',
        'He is less troubled by the changes to the house than he had expected to be.',
        'He is angry that the fence he spent a summer building has been removed.',
        'He plans to stop driving past the house so as to avoid further distress.'
      ],
      correctAnswer: 1,
      explanation: `The planted phrase is the last clause: he had "braced himself" and what he felt was "lighter," "to his surprise." That is less distress than expected. Regret and anger are the feelings the vanished fence invites, and the final clause rules both out. "Exactly once" reports what he did, not a plan made to avoid distress.`
    },
    {
      id: 'advci2-q8',
      type: 'quiz' as const,
      question: `The following is adapted from a novel. Anselm has taught at the village school for thirty years.

When the new mistress proposed moving the desks into a ring, Anselm told her that rows had served well enough since before she was born, and he said the same to the caretaker, twice. He stayed late that Thursday. On Friday the children came in to find his own classroom arranged in a horseshoe, with his chair at the open end, and when the new mistress passed the door he was looking very intently at the register.

Which choice does the text most strongly suggest about Anselm?`,
      options: [
        'He remains convinced that desks in rows are the best arrangement for teaching.',
        'He has rearranged his classroom in order to mock the new mistress\'s proposal.',
        'He stayed late on Thursday because he had fallen behind in keeping the register.',
        'He has taken up an idea he dismissed and would rather not be seen to admit it.'
      ],
      correctAnswer: 3,
      explanation: `What Anselm says and what he does part ways, and the action is the evidence: he stayed late and rebuilt his own room along the lines he had dismissed. His sudden study of the register as she passes shows him avoiding her eye, which fits embarrassment, not mockery, since mockery would want an audience. The still-convinced option takes his earlier words over his Friday classroom, and the register option misreads a detail: staying late is when the desks were moved.`
    }
  ]
}
