export const lessonData = {
  topicSlug: 'act-reading-structure-function-thirty-plus-act',
  sections: [
    {
      id: 'rsft2-endings',
      type: 'text' as const,
      content: `# Text Structure & Function: 30+

**Part 2 of 3 — The Function of Key Sentences**

Reminder: a function answer names a job. Test it against the sentence before and the sentence after.

### Final sentences that push back

Hard last sentences rarely just sum up. Common jobs:

| Job | Signal |
|---|---|
| **complicates** a contrast or claim | "Yet," "however," an unexpected link |
| **balances** change with continuity | "each stage changed it, yet..." |
| **weighs** evidence | "both," "somewhat more," "though" |

Fastest test: does the sentence **go with** the passage's direction or **push against** it? When it pushes against, options that say it "extends" or "repeats" the earlier point are traps.

### Worked hard example

> The town's two newspapers spent forty years as enemies. The *Ledger* backed every mayor the *Courier* attacked, and their reporters raced each other to every fire and flood. Each paper ran cartoons mocking the other's owner. When a fire destroyed the *Courier*'s printing press in 1961, however, the *Ledger* printed its rival's paper on its own presses for six weeks, free of charge.

The final sentence mainly serves to:

- add one more example of the rivalry between the papers
- explain why the *Courier* had lost so many readers
- complicate the picture of rivalry with an act of help
- show that the two papers merged after the 1961 fire

**Reasoning.** The first three sentences build the rivalry. "However" pushes against it: the rival helps. That complicates the contrast, the third option. Lost readers and a merger are never stated.

**The trap.** A last sentence about the same two parties is not automatically "one more example": the first option misses its direction.`,
    },
    {
      id: 'rsft2-q1',
      type: 'quiz' as const,
      question: `The building on the main square of Oberly has been many things. It opened in 1790 as a covered grain market, with open arches where farmers backed in their carts. In the 1850s the arches were bricked up and the hall became the town's first school. During the First World War it served as a hospital, and in the 1930s a projector and screen turned it into a cinema. Since 1978 it has housed the town council. Each new use brought new walls, windows and stairs, yet the oak beams that carpenters raised in 1790 still carry the roof.

The final sentence of the passage mainly serves to:`,
      options: [
        `list one more use the building has been put to`,
        `argue that the 1978 remodeling went too far`,
        `explain why the arches were bricked up in the 1850s`,
        `set a lasting feature against the many changes`,
      ],
      correctAnswer: 3,
      explanation: `The passage lists one change after another, and the final sentence pushes against that run with "yet": the original beams have survived every change. It names no new use, so "list one more use" reads it as more of the same. The passage never judges the 1978 work and never explains the bricked-up arches, so those options are unsupported.`,
    },
    {
      id: 'rsft2-q2',
      type: 'quiz' as const,
      question: `Why do some songbirds lay speckled eggs? One idea is camouflage: brown spots help eggs blend into a nest of twigs and leaves. Another holds that the pigment in the spots strengthens the shell where the mother bird gets too little calcium to build a thick one. Researchers tested both ideas in a songbird that nests in woods with thin, acidic soils, where calcium is scarce. Speckles were heavier where the soil held less calcium, as the strength idea predicts, but eggs in open nests were also more heavily marked than eggs in covered ones.

The final sentence of the passage mainly serves to:`,
      options: [
        `show that the evidence lends support to both ideas`,
        `show that the camouflage idea has been ruled out`,
        `describe how the researchers measured soil calcium`,
        `show that soil alone controls the look of the eggs`,
      ],
      correctAnswer: 0,
      explanation: `The sentence reports a result that fits the strength idea (more speckles where calcium is scarce) and then, after "but," a result that fits camouflage (more marking in exposed nests). Saying camouflage is ruled out ignores the second half, and "soil alone" is too strong for the same reason. No measuring method is described, so that option is unsupported.`,
    },
    {
      id: 'rsft2-pivots',
      type: 'text' as const,
      content: `### Pivot sentences in arguments

A short "But" or "Yet" sentence after an explanation usually **introduces doubt about the explanation**, not about the finding. Ask which one it attacks: the pattern itself, or why the pattern happens. Hard wrong options swap these, or call the pivot a description of the study that follows.

### Sentences in narrative

In a literary passage a key sentence often **connects** times or feelings: a memory explains a present action, or a small gesture shows what a character will not say aloud. The right option names that link. Wrong options invent motives the passage never states (resentment, fear, a prediction).

### Worked hard example

> Marisol stood at the edge of the pool while her nephew clung to the ladder. At his age she had refused to put her face in the water for a whole summer, and her swim teacher, a patient man named Mr. Ibe, had sat beside her on the steps every morning without once telling her to hurry. Her nephew looked up at her. Marisol sat down on the top step, put her feet in the water, and said nothing at all.

The last sentence mainly serves to:

- show that Marisol is still afraid of the water
- suggest that Marisol is angry with her nephew
- show her repeating the patience once shown to her
- reveal that Marisol never learned how to swim

**Reasoning.** The middle sentence is a memory: Mr. Ibe sat beside her and never hurried her. The last sentence echoes his act: she sits on the step and says nothing. The function is that link between memory and action, the third option.

**The trap.** Fear and anger read emotion into silence: plausible but unsupported. The echo is what the text proves.`,
    },
    {
      id: 'rsft2-q3',
      type: 'quiz' as const,
      question: `Students who take music lessons tend to score higher on math tests than students who do not. Many parents have read this as proof that learning an instrument trains the mind for numbers. Perhaps it does. Yet music lessons cost money and take hours of practice, and the families able to pay for lessons and keep a child practicing are often the same families able to provide tutors, quiet rooms and help with homework. When researchers compared students from families with similar incomes, the gap in math scores shrank to almost nothing.

The sentence beginning "Yet music lessons cost money" mainly serves to:`,
      options: [
        `show that music lessons lower students' math scores`,
        `explain why parents choose particular instruments`,
        `offer a different reason the score gap might exist`,
        `prove that tutoring alone raises math test scores`,
      ],
      correctAnswer: 2,
      explanation: `The sentence follows the parents' explanation and suggests another cause: families who can afford lessons can also afford other help. It does not deny the finding, so saying lessons lower scores contradicts the passage. "Prove" and "alone" make the tutoring option too strong, and the choice of instruments is never discussed.`,
    },
    {
      id: 'rsft2-q4',
      type: 'quiz' as const,
      question: `Every spring Grandpa Hal planted more tomatoes than any family could eat, and every August he left grocery bags of them on the neighbors' porches before dawn, unsigned. When Nadia asked why he never knocked, he only shrugged. He died the winter she turned twenty. This year Nadia has a garden of her own, small and badly weeded, with four tomato plants that have done better than she deserved. Early one Saturday in August she filled a paper bag, walked to the house next door, and set it down by the mat without ringing.

The last sentence of the passage mainly serves to:`,
      options: [
        `show Nadia giving up the garden her grandfather kept`,
        `show Nadia carrying on her grandfather's quiet habit`,
        `reveal that Nadia resents the neighbors next door`,
        `explain why Hal refused to knock on his neighbors' doors`,
      ],
      correctAnswer: 1,
      explanation: `Leaving the bag early in the morning, without ringing, repeats exactly what Hal did, so the sentence links Nadia's action to his habit. Resentment is an invented motive, and the sentence shows her keeping a garden, not giving one up. Hal's reason for not knocking is never explained; he "only shrugged."`,
    },
  ],
}
