export const lessonData = {
  topicSlug: 'sat-transitions-organization-advanced',
  sections: [
    {
      id: 'trans-adv-p3-drill-intro',
      type: 'text' as const,
      content: `# Transitions: Timed Drill

**Part 3 of 3 — Full Difficulty, Test Pace**

Four questions at full difficulty, with the families mixed. Aim for 45 to 60 seconds each.

1. Read the sentence with the blank and the one before it. State how they relate in a few words of your own ("grants it, then holds anyway"; "a guess, then its confirmation") before you look at the options.
2. Match your phrase to an option, then read the sentence with that option in place. If you start from the options, two of them will sound acceptable.

Start the clock.`
    },
    {
      id: 'trans-adv-p3-q1',
      type: 'quiz' as const,
      question: `Naturalists of the nineteenth century often financed their expeditions by selling specimens rather than by seeking patrons. The practice was not confined to obscure collectors. ______ Alfred Russel Wallace paid for eight years in the Malay Archipelago largely through the sale of the birds and insects he shipped home.

Which choice completes the text with the most logical transition?`,
      options: [
        `For example,`,
        `That is,`,
        `Nevertheless,`,
        `As a result,`
      ],
      correctAnswer: 0,
      explanation: `The second sentence makes a general claim (well-known naturalists did this too) and the last gives one named case of it: "For example." "That is" would mean Wallace's case restates the whole claim, but one naturalist is a single instance. "Nevertheless" is drawn by the "not" in the second sentence, yet Wallace supports that sentence, and "As a result" would make his sales a consequence of the practice being widespread.`
    },
    {
      id: 'trans-adv-p3-q2',
      type: 'quiz' as const,
      question: `The observatory sits beside a growing city whose nights brighten each decade, and its spectrograph was designed a generation ago. ______ the instrument continues to produce measurements of stellar composition that newer facilities cite as benchmarks.

Which choice completes the text with the most logical transition?`,
      options: [
        `Accordingly,`,
        `For instance,`,
        `In other words,`,
        `Nevertheless,`
      ],
      correctAnswer: 3,
      explanation: `The first sentence stacks two handicaps (light pollution and aging equipment) that would ordinarily predict declining output; the second reports benchmark-quality results anyway. "Nevertheless" marks precisely that defeated expectation. "Accordingly" is the reversed arrow: it claims the handicaps produced the excellent measurements. "For instance" would make the benchmark citations an example of the handicaps. "In other words" would mark a restatement, but the instrument's success is new information running against what preceded it.`
    },
    {
      id: 'trans-adv-p3-q3',
      type: 'quiz' as const,
      question: `The moth flies only after midnight, and the orchid it pollinates releases scent only in the hours before dawn. The two schedules overlap for less than ninety minutes. ______ the plant's entire reproductive chance each night is compressed into a window shorter than a feature film.

Which choice completes the text with the most logical transition?`,
      options: [
        `Nevertheless,`,
        `Consequently,`,
        `For example,`,
        `On the other hand,`
      ],
      correctAnswer: 1,
      explanation: `The third sentence draws the conclusion that follows from combining the two schedules described before it: a ninety-minute overlap means a ninety-minute reproductive window. That synthesis calls for the conclusion-marker "Consequently." "Nevertheless" would claim the narrow window exists despite the overlap, when it is the overlap restated as a consequence. "For example" would need the third sentence to be one instance of a generalization, but it is an inference. "On the other hand" signals opposition, and nothing here opposes.`
    },
    {
      id: 'trans-adv-p3-q4',
      type: 'quiz' as const,
      question: `Ring counting can date a timber to the exact year only when the bark edge survives, because the outermost ring marks the season the tree was felled. Sawmills, however, usually trimmed that edge away. ______ dendrochronologists can offer only a range of dates whose precision depends on how many outer rings were lost.

Which choice completes the text with the most logical transition?`,
      options: [
        `In addition,`,
        `By contrast,`,
        `In such cases,`,
        `For example,`
      ],
      correctAnswer: 2,
      explanation: `The third sentence describes what dendrochronologists do under the specific condition the second names (when the bark edge has been trimmed away), so the transition must mark that conditional trigger: "In such cases." "In addition" would present the date range as a routine further step rather than a fallback forced by a specific failure. "By contrast" would set the two dating outcomes against each other as rivals without capturing that one applies only when the other is impossible. "For example" would make the range-giving an instance of sawmill trimming, which it is not.`
    }
  ]
}
