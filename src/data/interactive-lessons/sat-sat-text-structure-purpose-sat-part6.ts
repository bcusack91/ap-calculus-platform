export const satTextStructurePurposePart6Data = {
  topicSlug: 'sat-text-structure-purpose',
  sections: [
    {
      id: 'tsp6-intro',
      type: 'text' as const,
      content: `# Trap Answers and Elimination

**Part 6 of 7 — Why Wrong Choices Look Right**

On harder structure and function questions, wrong choices are built from four patterns.

| Trap | How it fails |
|---|---|
| **Half right** | The first beat fits; a later beat is invented or wrong |
| **Reversed relationship** | Says *supports* where the text *challenges*, or *confirms* where it *complicates* |
| **Content, not function** | Repeats what the sentence says without naming its job |
| **Wrong target** | Names a real job, but one that a different sentence does |

If **any** part of a choice is wrong, the whole choice is wrong.

### Worked Example

> (1) A worn stone step looks like plain proof of age: centuries of feet, we assume, hollowed it out. (2) Yet mason Priya Raman notes that soft limestone can wear that deeply in sixty years of heavy use. (3) Hard granite laid beside it may show nothing after six hundred. (4) Wear, she concludes, measures traffic and stone as much as time.

**Which choice best describes the function of the first sentence in the text as a whole?**

| Choice | Verdict |
|---|---|
| It presents a natural assumption that the rest of the text shows to be unreliable. | **Correct.** "We assume" sets up the view; "Yet" turns against it |
| It presents a natural assumption that the rest of the text supports with examples. | **Half right, then reversed.** The examples undercut the assumption |
| It states that feet have hollowed out a stone step over several centuries. | **Content, not function.** It only repeats the sentence |
| It introduces the conclusion that a mason draws about wear and time. | **Wrong target.** The conclusion is sentence 4 |

**When two choices survive**, compare them word by word. The decider is usually one word: *rejects* or *complicates*, the *first* sentence or the *second*.`,
    },
    {
      id: 'tsp6-quiz',
      type: 'multiple-choice' as const,
      content: `**Practice: Spot the Trap**`,
      exercise: {
        questions: [
          {
            question: `In 1854, physician John Snow mapped cholera deaths in one London neighborhood and found that they clustered around a single water pump. At the time, most doctors believed cholera spread through foul air. Snow's map did not immediately change their minds, but it became one of the first pieces of evidence that the disease traveled through contaminated water.

Which choice best describes the overall structure of the text?`,
            options: [
              `It describes a study, notes the belief it challenged, and then explains how doctors quickly embraced it.`,
              `It describes a study, notes the belief it challenged, and then explains its long-term importance.`,
              `It describes a study, notes the belief it confirmed, and then explains why the study was later doubted.`,
              `It describes a study, notes the doctors who funded it, and then explains how it changed London's water.`,
            ],
            correctAnswer: 1,
            explanation: `Snow's map is described, the competing belief (foul air) is noted, and the last sentence explains the map's eventual importance as early evidence of waterborne spread. The text says the map "did not immediately change their minds," so "quickly embraced" cannot be right. Snow's map challenged the foul-air belief rather than confirming it, and no funders or changes to London's water are mentioned.`,
          },
          {
            question: `Many bird species sing at dawn, and the reason has long puzzled scientists. One idea is that sound carries farther in the still, cool air of early morning. Yet when researchers measured how far birdsong traveled at different times of day, they found little difference between dawn and midday. The dawn chorus, it seems, needs another explanation.

Which choice best describes the function of the second sentence in the text as a whole?`,
            options: [
              `It states that birdsong carries farther in cool, still morning air than at midday.`,
              `It explains why the researchers chose to measure birdsong only at dawn.`,
              `It presents an explanation that the findings described next fail to support.`,
              `It offers the conclusion that the text goes on to support with measurements.`,
            ],
            correctAnswer: 2,
            explanation: `The second sentence offers a possible explanation ("One idea is"), and the "Yet" sentence reports measurements that undercut it. Saying that birdsong "carries farther" restates the idea as if it were a fact, which is the content-not-function trap. The researchers measured at several times of day, not only at dawn, and the measurements contradict the idea rather than supporting it.`,
          },
        ],
      },
    },
    {
      id: 'tsp6-text2',
      type: 'text' as const,
      content: `## Stories and Poems: Find the Turn

Structure and function questions also use stories and poems, introduced by a line such as *"The following text is from a poem."* The method is the same.

In a literary text, the structure is almost always built around a **turn**.

| Pattern | Signal |
|---|---|
| Routine → break | "Every morning... This morning" |
| Expectation → reality | "had suggested," "turned out" |
| One view → changed view | "but," "then," "I thought" |

A function question usually targets the sentence or line that **sets up** the turn, **is** the turn, or **shows its result**.

### Worked Example

> The following text is from a poem. The speaker is walking home on a winter evening.
>
> All day I carried the argument with me, / Rehearsing what I should have said, and how. / Then snow began, so quiet on the road / I could not hear the sentences I'd made. / I let them fall behind me with my tracks.

**Which choice best describes the function of the line "Then snow began, so quiet on the road" in the text as a whole?**

| Choice | Verdict |
|---|---|
| It marks the moment when the speaker's attention begins to shift away from the quarrel. | **Correct.** Before it, rehearsing; after it, letting go |
| It explains what the argument was about and why the speaker lost it. | **Unstated cause.** The poem never says either |
| It shows that the speaker has decided to end a friendship for good. | **Invented plot.** No friendship or decision appears |
| It describes the weather on the evening the speaker walked home. | **Content, not function.** True, but it names no job |

Structure of the whole poem: *a speaker dwells on a quarrel, then a change in the scene lets them release it.*

**Stay on the page.** Literary wrong answers over-read: they invent plot, overstate an emotion, or supply a cause the text never gives.`,
    },
    {
      id: 'tsp6-quiz2',
      type: 'multiple-choice' as const,
      content: `**Advanced Practice: Stories and Poems**`,
      exercise: {
        questions: [
          {
            question: `The following text is from a poem. The speaker addresses an old oak tree.

You have stood here through a hundred winters, / Bare as a hand held open to the snow; / And every spring, without a word of thanks, / You dress yourself again in green, and grow.

Which choice best describes the overall structure of the text?`,
            options: [
              `The speaker praises the tree's beauty and then mourns that it has been cut down.`,
              `The speaker describes the tree in winter and then describes its renewal in spring.`,
              `The speaker asks the tree a question and then imagines how the tree would answer.`,
              `The speaker compares the tree with a person and then rejects that comparison.`,
            ],
            correctAnswer: 1,
            explanation: `The first two lines picture the bare tree through winters, and the last two describe it growing green again each spring. The tree is still standing, the speaker asks no question, and although the tree is compared with "a hand," the comparison is never rejected.`,
          },
          {
            question: `The following text is from a short story. Ana is a violinist preparing for an audition.

For weeks Ana had practiced the concerto's opening until her fingers moved through it without her. Now, in the waiting room, she tried to run it in her head and found nothing there, only the hum of the radiator and the muffled sound of someone else's scales through the wall. She looked down at her hands. They, at least, seemed calm.

Which choice best describes the function of the last two sentences in the text as a whole?`,
            options: [
              `They reveal that Ana has decided not to perform the concerto at the audition.`,
              `They explain why the music from the next room is making it hard to concentrate.`,
              `They show that Ana feels confident because she has practiced for many weeks.`,
              `They suggest that Ana's trained hands may still hold what her anxious mind has lost.`,
            ],
            correctAnswer: 3,
            explanation: `Her mind goes blank ("found nothing there"), but her hands, which had learned the piece "without her," seem calm; "at least" sets the hands against her anxious mind. Nothing suggests she will skip the concerto. The scales are part of the scene, not given as the cause of her blankness, and "at least" signals that only her hands are calm, not that she feels confident.`,
          },
        ],
      },
    },
    {
      id: 'tsp6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Trap Check** — Select the correct answer.`,
      exercise: {
        dropdowns: [
          `A choice that names a real job, but one done by a different sentence, has [the wrong target|too weak a verb|the right idea|the relationship reversed]`,
          `A choice whose first half fits but whose second half does not is [wrong|correct|partly correct and acceptable|the best choice]`,
          `A choice that is true in real life but not stated in the text is [outside the text|the best answer|a strong inference|too narrow]`,
          `A choice saying a sentence "supports" a claim it actually "challenges" has [the relationship reversed|too narrow a scope|too weak a verb|the right idea]`,
        ],
        correctAnswers: [
          `the wrong target`,
          `wrong`,
          `outside the text`,
          `the relationship reversed`,
        ],
        hint1: `Check which sentence actually does the job.`,
        hint2: `Every part of a choice must be true.`,
        hint3: `Answer from the text, not from the world.`,
        explanation: `A job done by another sentence is the wrong target. A half-right choice is wrong. Real-world truths that the text never states are outside the text. Supports-vs-challenges mix-ups reverse the relationship.`,
      },
    },
    {
      id: 'tsp6-summary',
      type: 'text' as const,
      content: `## Part 6 Summary

| Trap | Quick test |
|---|---|
| Half right | Test every beat to the last word |
| Reversed | Supports or challenges? Confirms or complicates? |
| Content, not function | Does the choice name a job, or just repeat the sentence? |
| Literary turn | Find the turn; the target sets it up, is it, or shows its result |`,
    },
  ],
}
