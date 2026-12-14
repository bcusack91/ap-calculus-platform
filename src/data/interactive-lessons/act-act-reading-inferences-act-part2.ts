export const actReadInferPart2Data = {
  topicSlug: 'act-reading-inferences-act',
  sections: [
    {
      id: 'rin2-feel',
      type: 'text' as const,
      content: `# Inferences

**Part 2 of 3 — Feelings and Motives in Narrative**

Literary narratives rarely say "she was nervous." They show a plate left untouched, and the question asks what you can infer.

### Inferring a feeling

1. **Collect the clues:** what the character does and says.
2. **Name the one feeling** that explains all of the clues before you read the choices.
3. **Stop at the feeling.** If a man goes pale reading a letter, the letter troubled him. You cannot infer what it said.

When a character's **words and actions disagree, trust the actions**.

### Worked example

> Odalys had told everyone the recital "didn't matter." On the morning of the recital she was at the piano before six, playing the same eight bars until her brother banged on the wall. At breakfast she pushed her eggs around the plate, and when her mother asked whether she wanted a ride, she answered a question about the weather instead.

It can reasonably be inferred that Odalys:

- is anxious about the recital.
- has decided to skip the recital.
- expects to play badly at the recital.
- does not care how the recital goes.

### Reading the clues

Practicing the same bars before six, not eating, and not hearing her mother's question all point to one feeling: she is **anxious**.

"Does not care" takes her words at face value and ignores what she does, so it is **reversed**. "Expects to play badly" goes **too far**: nerves are shown, a prediction is not.

### The trap

The tempting wrong answer adds a second step: not just nervous but sure she will fail. Choose the feeling the actions show, and nothing more.`,
    },
    {
      id: 'rin2-q1',
      type: 'quiz' as const,
      question: `When the bus pulled away, Tomas was still waving, though the windows were tinted and he could not have said which seat his sister had taken. He stood on the curb until the bus turned at the pharmacy. Then he walked home the long way, past the school and the empty ball field, and let himself in without turning on the lights. Her cereal bowl was still in the sink. He washed it, dried it, and set it back on the low shelf where she always kept it.

It can reasonably be inferred that Tomas feels:`,
      options: [
        `annoyed that his sister left a mess behind.`,
        `relieved to have the house to himself.`,
        `sad that his sister has gone away.`,
        `worried that his sister took the wrong bus.`,
      ],
      correctAnswer: 2,
      explanation: `He keeps waving after he can no longer see her, lingers on the curb, walks home the long way, leaves the lights off, and handles her bowl with care. Sadness at her leaving explains every one of those actions. Annoyance and relief are reversed: a brother glad to see her go would not wave at tinted windows or put her bowl back in its place. Nothing in the passage hints at a wrong bus, so that choice is outside the text.`,
    },
    {
      id: 'rin2-q2',
      type: 'quiz' as const,
      question: `"Take it, I never use it," Aunt Reni said, sliding the camera across the table. Jun had seen it on her shelf all his life, its leather strap worn pale where her hand went. She showed him the shutter, then showed him again, then wrote the film size on a card in case he forgot. When he lifted the camera to his eye she reached out, almost touched the lens, and folded her hands in her lap.

The passage most strongly suggests that Aunt Reni:`,
      options: [
        `finds giving up the camera harder than she lets on.`,
        `doubts that Jun will ever learn to use the camera.`,
        `has hardly touched the camera in recent years.`,
        `regrets the offer and wants the camera returned.`,
      ],
      correctAnswer: 0,
      explanation: `Her words are casual, but the strap is worn pale by her hand, she lingers over the instructions, and she reaches for the lens before stopping herself. The actions show the camera matters to her more than "I never use it" admits. "Has hardly touched" takes her words at face value and is contradicted by the worn strap. "Wants the camera returned" is too strong: she folds her hands and lets him keep it.`,
    },
    {
      id: 'rin2-motive',
      type: 'text' as const,
      content: `### Inferring a motive

A motive question asks **why** a character does something: "The narrator most likely does X because…" or "…in order to…".

1. **Find the action** in the passage.
2. **Read just before it** for what the character knows or wants, and **just after it** for what the action leads to.
3. Choose the reason that fits **both**.

### Worked example

> Mr. Abara had run the hardware store for thirty years and could find any bolt in the dark. When his grandson Chidi started working Saturdays, the old man began asking him where things were. "Quarter-inch washers?" he would call across the aisle, standing an arm's length from the bin. Chidi would hunt, find them, and shout the answer. By March the boy could walk a customer straight to anything.

Mr. Abara most likely asks Chidi where items are in order to:

- hide the fact that his own memory is failing.
- keep Chidi too busy to talk with customers.
- help Chidi learn where everything is kept.
- decide whether Chidi should inherit the store.

### Reading before and after

**Before:** Mr. Abara can find any bolt in the dark, and he asks while standing beside the bin. He does not need the answer. **After:** by March, Chidi knows the whole store. The questions are meant to **teach Chidi the store**.

A failing memory is **reversed**: his memory is excellent. Keeping Chidi from customers clashes with the last sentence, where Chidi is serving them. Who inherits the store is **outside the text**.

### The trap

A wrong motive is often the first reason that comes to mind from the action alone. An old man asking where things are sounds like forgetfulness until you read the sentences around it.`,
    },
    {
      id: 'rin2-q3',
      type: 'quiz' as const,
      question: `Coach Lindqvist posted the relay order on Thursday. Wren, the fastest sprinter on the team, was listed second instead of last. At practice the coach had the four girls run handoffs for an hour. Wren's passes were clean every time. It was Dara, the third runner, who had twice reached back too early the week before and dropped the baton when it came from one of the slower girls. With Wren passing to her, Dara did not drop it once.

It can reasonably be inferred that the coach placed Wren second in the relay mainly to:`,
      options: [
        `punish Wren for missing earlier practices.`,
        `let the slowest runner take the final leg.`,
        `keep Wren from tiring before the finish.`,
        `give Dara a more dependable handoff.`,
      ],
      correctAnswer: 3,
      explanation: `The second runner passes to the third, and the third runner, Dara, had been dropping the baton until Wren's clean passes reached her. The motive that fits both the problem before and the result after is a more dependable handoff for Dara. Missed practices and tiring are outside the text: the passage mentions neither. Nothing says who runs last, so the choice about the slowest runner is unsupported.`,
    },
    {
      id: 'rin2-q4',
      type: 'quiz' as const,
      question: `The letter from the conservatory came on a Tuesday. Halima read it at the mailbox, folded it into her coat, and said nothing at dinner while her father talked about the shop: the new lease, the second oven, how in two years she would be running the front counter and he could finally rest his knees. She cleared the plates. Later he found her practicing scales with the door shut, very softly, as if the sound might break something.

Halima most likely says nothing about the letter at dinner because she:`,
      options: [
        `has already decided to give up her music.`,
        `is reluctant to disturb her father's plans.`,
        `did not understand what the letter said.`,
        `wants to surprise him with the news later.`,
      ],
      correctAnswer: 1,
      explanation: `Just before and during her silence, her father describes a future in which she runs the shop, and afterward she practices softly behind a shut door. Her silence fits someone unwilling to upset those plans with news from a music school. Giving up music is reversed, since she goes on practicing that night. A happy surprise is unsupported: hiding the letter and playing "as if the sound might break something" show unease, not excitement.`,
    },
  ],
}
