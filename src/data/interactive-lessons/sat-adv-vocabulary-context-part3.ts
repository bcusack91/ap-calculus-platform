export const lessonData = {
  topicSlug: 'sat-vocabulary-context-advanced',
  sections: [
    {
      id: 'advvc3-intro',
      type: 'text' as const,
      content: `# Vocabulary in Context: Timed Drill

**Part 3 of 3 — Four Items at Full Difficulty**

Pacing target: about 60 seconds per question. For each item, find the signal (a definition, a *rather than*, a negation, a preposition) or, if there is none, list the facts. Predict a phrase. Then eliminate each wrong option with words you can quote from the text. If an item passes 90 seconds, choose from the options still standing and move on.`
    },
    {
      id: 'advvc3-q1',
      type: 'quiz' as const,
      question: `Critics who expected scandal from the diplomat's memoirs were disappointed. Its six hundred pages record train timetables, dinner menus and the weather at each of his postings, in sentences that never vary in length or rise to an opinion. One reviewer, who had hoped for revelations about the treaty negotiations, summed the book up in a single word: ______.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: [
        'itinerant',
        'pedestrian',
        'scandalous',
        'concise'
      ],
      correctAnswer: 1,
      explanation: `The facts are timetables, menus and weather in sentences that "never vary in length or rise to an opinion," reported by a disappointed reviewer. A book that is dull and ordinary is "pedestrian" in the word's second sense. "Itinerant" describes a diplomat who moves between postings, not his book, and is planted for readers who connect "pedestrian" with travel. "Scandalous" is what the critics expected and did not get, and six hundred pages are not "concise."`
    },
    {
      id: 'advvc3-q2',
      type: 'quiz' as const,
      question: `The letters establish that each chemist read the other's publications closely, that they met twice at conferences, and that both were working on the same class of compounds in the same three years. What the letters do not contain is any exchange of data, drafts, or plans. Historians hoping to credit the discovery jointly must therefore be careful about what the archive licenses: the correspondence ______ a collaboration without documenting one.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: [
        'refutes',
        'commemorates',
        'suggests',
        'confirms'
      ],
      correctAnswer: 2,
      explanation: `"Without documenting one" sets the rung: the blank must fall short of proof while leaving a collaboration open. Close reading, two meetings and shared timing point toward joint work, so the letters "suggest" it. "Confirms" is a notch too strong and contradicts "without documenting." "Refutes" reverses the evidence, and "commemorates" would require a collaboration already known to have happened.`
    },
    {
      id: 'advvc3-q3',
      type: 'quiz' as const,
      question: `The marginal corrections in the manuscript are not ______ in the way a copyeditor's are, imposing one standard from the first page to the last; they answer each passage on its own terms, sometimes reversing on one page a change made on the page before. Whoever made them was reading, not regularizing.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: [
        'systematic',
        'responsive',
        'legible',
        'frequent'
      ],
      correctAnswer: 0,
      explanation: `The blank is negated, and the rejected quality is defined beside it: "imposing one standard from the first page to the last," which is "systematic." "Responsive" describes these corrections accurately, since they "answer each passage on its own terms," and that is why it cannot fill a blank the sentence denies. "Legible" and "frequent" do not mean "imposing one standard," so neither can be the quality the copyeditor comparison defines.`
    },
    {
      id: 'advvc3-q4',
      type: 'quiz' as const,
      question: `Whether the treaty produced the peace or merely ______ it is the question that divides the two schools. The fighting had slackened for more than a year before the delegations met; demobilization was already underway in three provinces; and the treaty's terms track, clause by clause, arrangements the local commanders had improvised on their own. On one reading, the diplomats ended a war. On the other, they signed its death certificate.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: [
        'prevented',
        'prolonged',
        'enforced',
        'ratified'
      ],
      correctAnswer: 3,
      explanation: `The scaffold sets the blank against "produced," and the closing image defines it: a death certificate records something that has already happened. To give formal approval to an existing state of affairs is to "ratify" it. "Enforced" is the near miss, because enforcing a peace makes it hold, which hands the treaty the causal power the second school denies. "Prolonged" makes the same causal claim, and "prevented" reverses the sentence.`
    }
  ]
}
