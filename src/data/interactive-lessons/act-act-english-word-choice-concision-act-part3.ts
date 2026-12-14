export const actEngWordsPart3Data = {
  topicSlug: 'act-english-word-choice-concision-act',
  sections: [
    {
      id: 'ewc3-tone',
      type: 'text' as const,
      content: `# Word Choice & Concision

**Part 3 of 3 — Style, Tone and Combining Sentences**

### Tone: match the passage

Most ACT passages are written in a clear, fairly formal voice. A tone question asks which choice sounds like **the rest of the passage**. The stem is often "Which choice best maintains the tone of the passage?"

There are two kinds of wrong answer:

- **Too casual:** slang and chatty phrases (*super cool, a total mess, stuff*).
- **Too inflated:** stiff wording that uses long words to say something simple.

### Worked example

> The study followed 400 commuters for a full year. Its results [blew everyone's minds].

- NO CHANGE
- were a total shocker
- surprised the researchers
- engendered considerable astonishment among all personnel

The passage is plain and factual. "Blew everyone's minds" and "a total shocker" are slang. The last choice is inflated. "Surprised the researchers" matches the passage.

**Match, do not upgrade.** If the passage is a relaxed, funny first-person story, the stiff formal choice is the one that breaks the tone.

### Connotation

Words with the same basic meaning can carry different feelings. *Thrifty* praises and *cheap* criticizes. *Confident* praises and *arrogant* criticizes.

> The coach admired how [stubborn] her players were, even when they trailed by twenty points.

"Admired" calls for a word of praise. *Stubborn*, *obstinate* and *pigheaded* all criticize. *Determined* praises, so it is the one that fits.

### The trap

Three of the choices may have the right dictionary meaning. Find the word in the sentence or the stem that shows the writer's attitude (*admired, criticized, feared*) and match the feeling, not just the meaning.`
    },
    {
      id: 'ewc3-q1',
      type: 'quiz' as const,
      question: `The 1936 expedition mapped more than 300 miles of unknown coastline. Its leader, Captain Rhea Dalton, [was super good at] navigating by the stars.

Which choice best maintains the tone of the passage?`,
      options: [
        `NO CHANGE`,
        `was skilled at`,
        `totally nailed`,
        `evinced a prodigious aptitude regarding`,
      ],
      correctAnswer: 1,
      explanation: `The passage reports facts in a plain, formal voice, and "was skilled at" matches it. "Was super good at" and "totally nailed" are slang. "Evinced a prodigious aptitude regarding" errs the other way: it is inflated, using heavy words for a simple idea.`
    },
    {
      id: 'ewc3-q2',
      type: 'quiz' as const,
      question: `The reviewer clearly admired the young chef, describing her menu as [reckless], with flavors no one else in the city had tried to pair.

Which choice best conveys the reviewer's admiration?`,
      options: [
        `NO CHANGE`,
        `careless`,
        `daring`,
        `rash`,
      ],
      correctAnswer: 2,
      explanation: `All four words describe taking risks, but only "daring" praises the risk-taker, which fits a reviewer who admired the chef. "Reckless," "careless" and "rash" all suggest poor judgment, so they criticize where the sentence calls for praise.`
    },
    {
      id: 'ewc3-combine',
      type: 'text' as const,
      content: `### Combining sentences

The stem is "Which choice most effectively combines the sentences?" The best combination says everything **once**, in one correct sentence, and keeps the logical link between the ideas.

**Method**

1. Decide which idea is the main one.
2. Fold the other facts into a phrase or clause beside the noun they describe.
3. Check the result against the four wrong-answer types.

| Wrong-answer type | What it looks like |
|------|------|
| Comma splice | two full sentences joined by only a comma |
| Dangling opener | the opening phrase sits beside the wrong noun |
| Wrong link | *because* or *although* where the logic does not fit |
| Wordy chain | *and ... and ...* with the subject repeated |

### Worked example

> Dr. Ilsa Marwick is a soil scientist. She spent ten years studying the farms of the river delta.

Which choice most effectively combines the sentences?

- Dr. Ilsa Marwick is a soil scientist, she spent ten years studying the farms of the river delta.
- A soil scientist, ten years were spent by Dr. Ilsa Marwick studying the farms of the river delta.
- Dr. Ilsa Marwick, a soil scientist, spent ten years studying the farms of the river delta.
- Dr. Ilsa Marwick is a soil scientist, and she is someone who spent ten years studying the farms of the river delta.

The first is a comma splice. In the second, "A soil scientist" sits beside "ten years", as if the years were the scientist. The last is grammatical but repeats the subject and adds "someone who". The third tucks "a soil scientist" in beside her name and says everything once.

### The trap

A short combination can still change the meaning, for example by turning one person into two or a contrast into a cause. If the original sentences contrast, the combination needs a contrast word such as *although* or *but*.`
    },
    {
      id: 'ewc3-q3',
      type: 'quiz' as const,
      question: `The cellist practiced in the stairwell. The stairwell's echo made every note sound richer.

Which choice most effectively combines the two sentences?`,
      options: [
        `The cellist practiced in the stairwell, the echo there made every note sound richer.`,
        `The cellist practiced in the stairwell, where the echo made every note sound richer.`,
        `Practicing in the stairwell, the echo made every note sound richer for the cellist.`,
        `The cellist practiced in the stairwell, and it had an echo, and it made every note sound richer.`,
      ],
      correctAnswer: 1,
      explanation: `"Where the echo made every note sound richer" attaches the second fact to "stairwell" and says everything once. Joining the two sentences with only a comma is a comma splice. "Practicing in the stairwell, the echo" makes the echo the one practicing, and the "and it ... and it" version is a wordy chain.`
    },
    {
      id: 'ewc3-q4',
      type: 'quiz' as const,
      question: `Marisol Vega is a retired welder. She teaches a metal sculpture class at the community center on Tuesdays.

Which choice most effectively combines the two sentences?`,
      options: [
        `Marisol Vega is a retired welder, she teaches a metal sculpture class at the community center on Tuesdays.`,
        `A retired welder, a metal sculpture class is taught by Marisol Vega at the community center on Tuesdays.`,
        `Marisol Vega is a retired welder, and she is a person who teaches a metal sculpture class at the community center on Tuesdays.`,
        `Marisol Vega, a retired welder, teaches a metal sculpture class at the community center on Tuesdays.`,
      ],
      correctAnswer: 3,
      explanation: `Placing "a retired welder" right beside the name folds the first sentence into the second, so the subject appears once. The version with only a comma between two full sentences is a comma splice. "A retired welder, a metal sculpture class" makes the class the welder, and "and she is a person who" pads the sentence with words that add nothing.`
    },
  ],
}
