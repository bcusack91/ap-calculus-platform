export const lessonData = {
  topicSlug: 'sat-sentence-structure-advanced',
  sections: [
    {
      id: 'ss-adv-p3-drill-intro',
      type: 'text' as const,
      content: `# Sentence Structure: Timed Drill

**Part 3 of 3 — Full Difficulty, Test Pace**

Four questions that mix the types. Allow 45 to 60 seconds each.

1. **The blank is a whole clause:** find what the opener describes. That noun leads the answer.
2. **The blank is a verb:** strike what sits in between, find the subject (turn the sentence round if it opens with a place), then find the time marker.
3. **The blank follows *and*, *but*, *than* or *but also*:** copy the form of the first item.`
    },
    {
      id: 'ss-adv-p3-q1',
      type: 'quiz' as const,
      question: `Neither the county's three incorporated towns nor the unincorporated settlement at the crossroads ______ a full-time building inspector before the ordinance passed.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `were employing`,
        `have employed`,
        `employ`,
        `employed`
      ],
      correctAnswer: 3,
      explanation: `With "neither…nor" the verb agrees with the nearer subject, the singular "settlement," and "before the ordinance passed" sets the action in a closed past period, so "employed" is correct. "Were employing," "have employed" and "employ" are plural forms that agree with "towns," the farther half of the pair. "Have employed" and "employ" also fail on tense.`
    },
    {
      id: 'ss-adv-p3-q2',
      type: 'quiz' as const,
      question: `Having transcribed the interviews in the dialect the speakers actually used rather than in standard orthography, ______

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `the archive's usefulness to phonologists was greatly increased by Ramirez.`,
        `Ramirez produced an archive far more useful to phonologists than a standardized text would have been.`,
        `the archive Ramirez produced was far more useful to phonologists than a standardized text would have been.`,
        `it was phonologists who benefited most from the archive Ramirez produced.`
      ],
      correctAnswer: 1,
      explanation: `Only a person can have transcribed the interviews, so the main clause must open with "Ramirez." "The archive's usefulness" is an abstract noun that transcribed nothing, and it leaves Ramirez in a by-phrase. "The archive Ramirez produced" has "archive" as its subject, which is the product of the transcription and not the transcriber. The placeholder "it" gives the participle nothing to describe.`
    },
    {
      id: 'ss-adv-p3-q5',
      type: 'quiz' as const,
      question: `The expedition's aim that season was not to reach the summit but ______ the glacier's lower margin before the melt began.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `to survey`,
        `surveying`,
        `a survey of`,
        `it surveyed`
      ],
      correctAnswer: 0,
      explanation: `"Not" is followed by the infinitive "to reach," so "but" must be followed by an infinitive: "to survey." "Surveying" changes the form to an -ing word and "a survey of" to a noun, so neither matches "to reach." "It surveyed" begins a new clause, which leaves "not to reach the summit" without its second half.`
    },
    {
      id: 'ss-adv-p3-q4',
      type: 'quiz' as const,
      question: `The number of volunteers trained to staff the warning sirens in the villages along the estuary ______ every year since the near miss of 2018.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `have risen`,
        `has risen`,
        `rise`,
        `are rising`
      ],
      correctAnswer: 1,
      explanation: `Two checks apply. "The number of" takes a singular verb, because "volunteers," "sirens" and "villages" all sit inside the phrases that follow it. "Every year since…2018" is a span that reaches the present, which takes the present perfect. "Has risen" passes both; "have risen" fails on number, and "rise" and "are rising" fail on number and cannot reach back to 2018.`
    }
  ]
}
