export const lessonData = {
  topicSlug: 'act-reading-structure-function-thirty-plus-act',
  sections: [
    {
      id: 'rsft3-focus',
      type: 'text' as const,
      content: `# Text Structure & Function: 30+

**Part 3 of 3 — Shifts in Focus and Time**

Reminder: a shift answer reads "from [before] to [after]," and both halves must be right, in order.

### Hard shifts change purpose, not topic

Easy shifts change the subject. Hard shifts keep the same subject but change **what the writer is doing with it**: from describing to **reconsidering**, from reporting a debate to **taking a side**, from a scene to **what it meant**. Clues: "I used to think," "I am no longer sure," "the real mistake," "not the whole truth."

Wrong options invent a topic change or misname the purpose.

### Worked hard example

> The first car I owned was a rusted hatchback whose driver's door opened only from the inside. For two years I climbed in through the passenger side every morning. I told everyone I kept it because I could not afford better. That was true, but not the whole truth. The car had belonged to my older sister, who left for the army the week I got my license, and every crooked dial in it was set where she had left it.

The passage shifts from:

- praising a car to complaining about the same car
- describing an old car to revealing why it mattered
- the narrator's view of a car to the sister's view
- explaining a choice to doubting it was ever made

**Reasoning.** The pivot is "That was true, but not the whole truth." Before it: the car's faults and a practical reason. After it: the real reason, the sister. Same subject, new purpose: the second option. The sister's own view never appears, and nothing is doubted.

**The trap.** When the subject stays the same, strong readers reach for a topic change. Name the writer's purpose on each side of the pivot.`,
    },
    {
      id: 'rsft3-q1',
      type: 'quiz' as const,
      question: `For three summers in high school I worked in my uncle's bicycle shop on Pine Street. It was a narrow room that smelled of rubber and grease, with wheels hanging from hooks in the ceiling like strange chandeliers. I learned to true a wheel and patch a tube in under five minutes. For years I believed that was what the job had given me: a set of skills. I see it differently now. What I carry from that room is the way my uncle spoke to customers who could not pay, as if the bill were a small matter between friends that could wait.

The passage shifts from:`,
      options: [
        `an account of skills learned to a new view of the job's real value`,
        `an account of the narrator's skills to an account of the uncle's skills`,
        `praise for the uncle's shop to criticism of the way it was run`,
        `memories of one summer to a forecast of the narrator's career`,
      ],
      correctAnswer: 0,
      explanation: `The pivot is "I see it differently now": before it, the narrator credits the job with repair skills; after it, with the uncle's kindness to customers. "An account of the uncle's skills" misreads the second half, since the uncle's manner, not his skills, is the point. The passage never criticizes the shop, and it covers three summers with no forecast, so "criticism" and "forecast" are unsupported.`,
    },
    {
      id: 'rsft3-q2',
      type: 'quiz' as const,
      question: `Scholars have argued for a century about whether the unsigned quilts of the Ellery valley belong in art museums or in history museums. One side says the quilts were household objects, made to keep families warm, and belong beside farm tools and cookware. The other side points to their bold geometric designs, which resemble paintings made decades later. Both camps assume that a quilt must be one thing or the other. I think that assumption is the real mistake. A woman who spent a winter deciding which scrap to set beside which was solving the same problems as any painter, and she was also keeping her children warm.

The passage shifts from:`,
      options: [
        `the author's own view of quilts to a summary of two older views`,
        `the history of quilting in the valley to the making of one quilt`,
        `a summary of a debate to the author's challenge to its premise`,
        `a defense of art museums to a defense of history museums`,
      ],
      correctAnswer: 2,
      explanation: `The first three sentences report the two sides; "I think that assumption is the real mistake" turns to the author's rejection of the either-or premise both share. "The author's own view ... to a summary of two older views" reverses the order of the halves. The author defends neither museum over the other, and no single quilt's making is described, so those options misread the passage.`,
    },
    {
      id: 'rsft3-time',
      type: 'text' as const,
      content: `### How a narrative handles time

Hard time items come in two forms: one sentence that **steps out** of the main time, or the **whole passage's** handling of time.

| Signal | Move |
|---|---|
| "would later," "years afterward," "she would regret" | flash-forward past the scene |
| "had" + verb, "as a child," "years earlier" | flashback before the scene |
| "now," "this morning," "today" | back to the main time |

Mark each sentence NOW, BEFORE or AFTER, then name the main time and where the passage glances away.

### Worked hard example

> The night before the recital, Jun practiced the opening bars until her wrists ached. Years later, teaching students of her own, she would tell them this was the night she stopped being afraid of the piano. Her first teacher had once rapped her knuckles for every wrong note. Now there was no one in the room but her. She played the bars once more, slowly, and closed the lid.

Which of the following best describes how the passage handles time?

- One evening is narrated, with a look ahead and a look back
- Events are told strictly in the order in which they occurred
- A memory of a teacher comes first, then a recital years later
- The recital itself is described, and then the night before it

**Reasoning.** Sentence 1 is NOW (the night before). Sentence 2 is AFTER ("years later... would tell"). Sentence 3 is BEFORE ("had once rapped"). Sentences 4 and 5 return to NOW. The main time is one evening with one glance forward and one back: the first option.

**The trap.** Sentence order is not event order: an early "would" sentence is a flash-forward, not the next event. The recital itself never appears.`,
    },
    {
      id: 'rsft3-q3',
      type: 'quiz' as const,
      question: `Ruben tied the last rope and stepped back from the trailer. Everything the family owned fit under one blue tarp. Twenty years earlier his father had packed a smaller trailer in this same driveway, arriving rather than leaving, and had stood exactly here to count the boxes twice. Ruben counted his boxes once and climbed into the truck. His daughter was already asleep in the back seat, her shoes still on. He started the engine and did not look at the house as he pulled away.

The third sentence ("Twenty years earlier his father had packed...") differs from the rest of the passage in that it:`,
      options: [
        `looks ahead to the family's arrival in their new home town`,
        `turns back to a time well before the scene narrated`,
        `presents the daughter's view of the family's move`,
        `describes the house as Ruben sees it while leaving`,
      ],
      correctAnswer: 1,
      explanation: `"Twenty years earlier" and "had packed" step back to the father's arrival, while every other sentence stays in the morning of Ruben's departure. "Looks ahead to the family's arrival" reverses the direction: the arrival is the father's, in the past, not the family's future one. The daughter is asleep and gives no view, and the sentence describes the father, not the house.`,
    },
    {
      id: 'rsft3-q4',
      type: 'quiz' as const,
      question: `I still have the brass compass my grandfather gave me, though it no longer points north. He handed it to me on the dock at Saltmarsh the summer I turned ten. Fog lay thick on the water that morning, and he made me steer the rowboat across the inlet by the needle alone, his hands folded in his lap the whole way. When the bow bumped the far shore, he said only, "Good." The compass sits on my desk now, beside the keyboard, and some mornings I turn it over in my hand before I start work.

Which of the following best describes how the passage handles time?`,
      options: [
        `A present scene is broken by a brief flash-forward to old age`,
        `Events of one foggy summer are told in the order they happened`,
        `A childhood morning is told, then a forecast of the narrator's future`,
        `A scene from childhood is framed by the narrator's present`,
      ],
      correctAnswer: 3,
      explanation: `The first and last sentences are in the present ("I still have," "sits on my desk now"), and the middle sentences tell one foggy morning from childhood, so the present frames the memory. "In the order they happened" ignores the present-day opening, and nothing looks ahead to the future, so the forecast and flash-forward options misread the frame.`,
    },
  ],
}
