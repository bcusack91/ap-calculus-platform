export const lessonData = {
  topicSlug: 'act-reading-inferences-thirty-plus-act',
  sections: [
    {
      id: 'rint2-under',
      type: 'text' as const,
      content: `# Inferences: 30+

**Part 2 of 3 — Beneath the Surface of a Narrative**

Reminder: collect the actions and trust them over the words. The hardest narrative items hide the feeling more deeply.

### Understated feelings

In a top-level literary passage, often a narrator looking back years later, the feeling is never named. Look for:

- **A habit that outlasts its reason:** keeping a tool or a routine no longer needed.
- **A slip:** a remark that shows where the mind really is, followed by a quick change of subject.
- **A repeated act:** the narrator doing, years later, the very thing they once resented.

The right answer is usually **mild** ("still thought about," "has come to see"). Strong answers ("regretted," "planned to") claim more than a slip can show.

### Worked example

> My brother sold his boat the winter he turned sixty and told everyone his back was glad of it. He moved inland, two hours from the coast. Yet every morning he listened to the marine forecast for a harbor he no longer sailed, and when I visited in March he remarked, while pouring coffee, that it would be a poor day for the harbor mouth. Then he asked if I wanted toast.

The narrator's account most strongly suggests that the brother:

- intends to buy another boat soon.
- still feels tied to his life on the water.
- regrets having moved to an inland town.
- listens to the forecast purely out of habit.

**Reasoning.** A forecast he no longer needs, a slip about the harbor, then a quick turn to toast: his mind stays on the sea. The second choice says that and no more.

**Traps.** "Regrets moving" and "buy another boat" are **too strong**: nothing shows a plan or a verdict on the move. "Purely out of habit" is the cautious-sounding trap; the slip about the harbor shows feeling, not just routine.`,
    },
    {
      id: 'rint2-q1',
      type: 'quiz' as const,
      question: `After my mother retired from the city orchestra, she gave her cello to the high school and told everyone she was glad to have her evenings back. She took up gardening and joined a book club. But when the kitchen radio played a symphony, she would stop pruning the roses by the window, and the fingers of her left hand would press along the handle of the shears. She never spoke of it, and if she noticed me watching, she asked whether I wanted tea.

The narrator's account most strongly suggests that the mother:`,
      options: [
        `regretted giving her cello to the high school.`,
        `missed playing more than she let others know.`,
        `disliked hearing orchestra music on the radio.`,
        `planned to rejoin the orchestra the next year.`,
      ],
      correctAnswer: 1,
      explanation: `She says she is glad to be done, but her fingers press out notes on the shears when a symphony plays, and she changes the subject when watched. The mild, supported reading is that she misses playing more than she admits. Regretting the gift and planning to rejoin are too strong: nothing shows a verdict or a plan. Disliking the music is reversed, since she stops to listen.`,
    },
    {
      id: 'rint2-q2',
      type: 'quiz' as const,
      question: `When I was nine, my father taught me to ride a bicycle on the gravel lane behind our house. He ran beside me with one hand on the seat, saying "I've got you, I've got you," and I pedaled all the way to the end of the lane before I turned and saw him standing far behind, his hands in his pockets. I was furious with him for a whole afternoon. I have since taught two children of my own to ride, and I find that I say the same three words, and that I let go at about the same place.

It can reasonably be inferred that the narrator:`,
      options: [
        `still resents being fooled on the gravel lane.`,
        `thinks the father let go far too early.`,
        `was a more patient teacher than the father.`,
        `now sees why the father let go when he did.`,
      ],
      correctAnswer: 3,
      explanation: `The narrator now uses the father's exact words and lets go at the same place, which shows they have come to understand his method. The anger lasted "a whole afternoon," long ago, so present resentment is contradicted by the repeated act. "Far too early" is reversed: the narrator lets go at the same spot. Being more patient is outside the text, since the passage compares no teaching styles.`,
    },
    {
      id: 'rint2-motive',
      type: 'text' as const,
      content: `### Motives that compete

Hard motive items offer two or three reasons that each fit the **action**. Only one fits the **odd detail**: the step the character did not need to take. Ask why they did *this* rather than the simpler thing.

- Someone **hides their own opinion** or the names: they want a judgment their view has not shaped.
- Someone **delays an easy-looking yes** (more pay, a promotion): look at the ordinary scene just after, which shows what the yes would cost.
- Someone **pretends to need help**: they are giving the other person something.

### Worked example

> The new manager offered Teodor the weekend shift at a higher rate. He said he would let her know. That Saturday he walked, as he had for six years, to the field where he coached the under-tens, and stayed after to roll up the nets. On the walk home he stopped at the bulletin board and read, for a long time, a notice asking for a new coach.

Teodor most likely delays his answer about the shift because:

- he doubts the higher rate is worth the extra hours.
- taking it would end his Saturdays with the team.
- he hopes the manager will raise the offer further.
- he has already decided to leave his job entirely.

**Reasoning.** The scene right after the offer is a Saturday of coaching, and the walk home ends at a notice seeking a coach: he is weighing what the weekend shift would take from him.

**Traps.** "Doubts the rate" and "raise the offer" fit the delay but explain neither the coaching scene nor the notice: **outside the text**. "Leave his job entirely" is **too strong**.`,
    },
    {
      id: 'rint2-q3',
      type: 'quiz' as const,
      question: `Kofi had solved the puzzle box his grandfather built for him in a single evening, sliding each hidden panel in the right order. But when his grandfather asked at breakfast how it was going, Kofi frowned, said the third panel had him stuck, and asked for a hint. The old man's face brightened. He spent the next hour at the table beside Kofi, explaining how he had cut each joint, though Kofi could have opened the box with his eyes closed.

Kofi most likely says he is stuck in order to:`,
      options: [
        `give his grandfather the pleasure of helping him.`,
        `hide the fact that he had broken the puzzle box.`,
        `get his grandfather to build a harder puzzle box.`,
        `learn the secret of the third panel he had missed.`,
      ],
      correctAnswer: 0,
      explanation: `Kofi had already solved the box, so his request is a pretense, and what follows is his grandfather brightening and spending an hour sharing how he made it. Giving him that pleasure fits both the pretense and the result. Learning a missed secret is contradicted, since Kofi could open the box with his eyes closed. A broken box and a harder box are never mentioned, so those choices are outside the text.`,
    },
    {
      id: 'rint2-q4',
      type: 'quiz' as const,
      question: `In nineteen years of the kitchen's soup contest, no cook with less than a year on staff had ever won. Head chef Amara Diallo tasted the new cook's entry early in the day and thought it the best in the room. Before the other three judges arrived, she moved the bowls along the counter so that their numbered cards no longer matched the order in which the cooks had served them, and she kept the list of which bowl was whose in her apron pocket. Only after the judges had ranked the same bowl first did she take out the list.

Diallo most likely rearranges the bowls because she:`,
      options: [
        `wants to make certain that the new cook's soup wins.`,
        `had already forgotten which cook made each soup.`,
        `wants the soups judged without regard to who made them.`,
        `hopes to test whether judges can tell each cook's style.`,
      ],
      correctAnswer: 2,
      explanation: `The odd detail is the scrambled order with the key kept hidden, set against a history in which new cooks never won. She wants the soups ranked on taste alone, not on who cooked them. Rigging a win is reversed: hiding the names gives her favorite no help. Forgetting is contradicted by the list in her pocket, and testing the judges' ability to spot a style is plausible but unsupported.`,
    },
  ],
}
