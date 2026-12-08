export const satTextStructurePurposePart3Data = {
  topicSlug: 'sat-text-structure-purpose',
  sections: [
    {
      id: 'tsp3-intro',
      type: 'text' as const,
      content: `# Overall Structure Questions

**Part 3 of 7 — Mapping the Order of Moves**

"Which choice best describes the overall structure of the text?" asks for the **order of the author's moves**, not the facts. Every sentence *says* something and also *does* a job: it states a view, gives evidence, raises a doubt. Structure is the sequence of those jobs, and the choices describe it in two or three beats.

### The Method

1. **Label** each sentence's job in one to three words.
2. **Compress** the labels into two or three beats.
3. **Match** a choice beat by beat: every beat must happen, in the same order, with the same relationship.

**Common patterns:** view → challenge; problem → solution; observation → explanation; question → hypothesis → test; general → specific.

### Worked Example

> (1) Books printed in the late 1800s often crumble when their pages are turned. (2) Librarians long blamed rough handling. (3) But chemist Dara Whitlock tested paper from four hundred such books, many never borrowed, and found the same damage in nearly all. (4) The cause, she concluded, was acid left in the paper when it was made.

Labels: problem, usual explanation, findings against it (the pivot), a different cause.

**Which choice best describes the overall structure of the text?**

| Choice | Verdict |
|---|---|
| It describes a problem and its usual explanation, then presents findings that point to a different cause. | **Correct.** Same beats, same order |
| It describes a problem and its usual explanation, then presents findings that confirm the explanation. | **Wrong relationship.** The findings undercut it |
| It presents a chemist's findings and then describes the problem that led her to collect them. | **Wrong order.** The problem comes first |
| It describes a problem, explains its cause, and then argues that libraries should stop lending old books. | **Invented beat.** No such argument appears |`,
    },
    {
      id: 'tsp3-quiz',
      type: 'multiple-choice' as const,
      content: `**Practice: Overall Structure**`,
      exercise: {
        questions: [
          {
            question: `Sea otters often float on their backs and use rocks to crack open clams and sea urchins. Researchers have long wondered whether this tool use is learned or inborn. A recent study offers a clue: otters raised in captivity without contact with adult otters still began using rocks, though they did so later and less skillfully than wild otters.

Which choice best describes the overall structure of the text?`,
            options: [
              `It raises a question about an animal, reports that the question cannot be answered, and suggests why.`,
              `It compares the behavior of two species and then explains which of them uses tools more skillfully.`,
              `It describes a behavior, explains its cause, and then argues that the behavior should be studied further.`,
              `It describes a behavior, raises a question about it, and then reports evidence relevant to the question.`,
            ],
            correctAnswer: 3,
            explanation: `Sentence 1 describes the rock-cracking behavior, sentence 2 raises the learned-or-inborn question, and sentence 3 reports a study that bears on it. The text does not say the question cannot be answered (the study "offers a clue"), it discusses only one species, and it calls for no further study.`,
          },
          {
            question: `Pianist Lena Moravec is often praised for the speed of her playing. That praise, while deserved, misses what is most original in her recordings of Chopin's nocturnes. Again and again, she lets a single note hang for a fraction of a second longer than the score suggests, so that the melody seems to hesitate before going on. It is these pauses, not her speed, that make her performances unlike anyone else's.

Which choice best describes the overall structure of the text?`,
            options: [
              `It praises a pianist's speed and then gives examples of the pieces in which her speed is most impressive.`,
              `It grants a common view of a pianist and then describes a quality that the view overlooks.`,
              `It criticizes a pianist's recordings and then explains how she could improve her performances of Chopin.`,
              `It compares two pianists' approaches to Chopin and then argues that one of the two approaches is better.`,
            ],
            correctAnswer: 1,
            explanation: `The text grants the common praise ("while deserved"), says it "misses" something, and then describes the pauses that the praise overlooks. The speed is acknowledged, not illustrated with examples; the author admires the recordings rather than criticizing them; and only one pianist is discussed.`,
          },
        ],
      },
    },
    {
      id: 'tsp3-text2',
      type: 'text' as const,
      content: `## Worked Example: Compressing Labels into Beats

> (1) Histories of medieval trade usually describe goods moving along roads and rivers. (2) Such accounts leave out one of the busiest routes of all: the frozen surface of rivers in winter. (3) Records from one northern town describe sledges carrying furs and grain hundreds of kilometers over river ice each January. (4) Historians who ignore the seasons, the records suggest, may badly underestimate how much trade took place.

Labels: common picture; what it leaves out (the pivot); evidence for the omission; implication. Sentences 2 and 3 do one job together, so the text compresses to three beats.

**Which choice best describes the overall structure of the text?**

| Choice | Verdict |
|---|---|
| It describes a common picture, identifies something it leaves out, and considers what follows from the omission. | **Correct.** Three beats, in order |
| It presents evidence about winter travel and then describes the common picture that the evidence supports. | **Wrong order.** The picture comes first |
| It describes a common picture of medieval trade and then explains why historians have abandoned it. | **Too strong.** The picture is incomplete, not abandoned |
| It describes a common picture, identifies something it leaves out, and proposes a new way to date records. | **Half right.** The third beat never happens |

### The Last Beat

Name the final move.

| If the last sentence... | The choice should say... |
|---|---|
| says what the finding means | draws an implication |
| says where the finding may not apply | notes a limit, qualifies |
| grants the other side a point | concedes, acknowledges |

**Relationship words.** *Supports* = agrees. *Complicates* or *qualifies* = partly disagrees. *Rejects* = fully disagrees. Showing that a view is incomplete complicates it.`,
    },
    {
      id: 'tsp3-quiz2',
      type: 'multiple-choice' as const,
      content: `**Advanced Practice: Every Beat, In Order**`,
      exercise: {
        questions: [
          {
            question: `Desert locusts usually live alone, avoiding one another. When crowded, however, they change color, grow stronger flight muscles, and begin to swarm. Biologist Hana Sato suspected that touch, not sight or smell, triggers the change. To test the idea, she brushed the hind legs of isolated locusts for several hours; those locusts began to behave like swarming locusts, while locusts that could only see or smell other locusts did not.

Which choice best describes the overall structure of the text?`,
            options: [
              `It describes a transformation, presents a hypothesis about its trigger, and then describes an experiment supporting it.`,
              `It describes a transformation, explains why it harms crops, and then proposes a method for preventing it entirely.`,
              `It presents a hypothesis about locust swarms, describes an experiment that disproved it, and then offers a new one.`,
              `It compares solitary insects with swarming insects and then argues that swarming insects are more successful.`,
            ],
            correctAnswer: 0,
            explanation: `Sentences 1 and 2 describe the change from solitary to swarming, sentence 3 gives Sato's hypothesis (touch is the trigger), and sentence 4 describes the brushing experiment whose results support it. Crops and prevention never come up, the experiment supported rather than disproved the hypothesis, and no claim about success is made.`,
          },
          {
            question: `For centuries, sailors navigated by the stars, and the skill is often thought to be lost to modern travelers. In the Pacific, however, navigators trained in traditional methods still guide canoes across thousands of kilometers of open ocean by reading star paths, ocean swells, and the flight of seabirds. In 1976, one such navigator guided a double-hulled canoe from Hawaii to Tahiti without instruments.

Which choice best describes the overall structure of the text?`,
            options: [
              `It describes a historical skill, explains how it was lost, and then argues that it should be taught in schools again.`,
              `It compares two methods of navigation and then explains why the older method is more accurate than the newer one.`,
              `It notes a widely held belief, presents a tradition that contradicts it, and then gives one notable example.`,
              `It describes a voyage from Hawaii to Tahiti and then explains why navigators began using instruments after 1976.`,
            ],
            correctAnswer: 2,
            explanation: `Sentence 1 gives the belief that star navigation is lost, sentence 2 ("however") presents Pacific navigators who still practice it, and sentence 3 offers the 1976 voyage as an example. The text says the skill survives rather than explaining how it was lost, makes no accuracy comparison, and presents the voyage last, not first.`,
          },
        ],
      },
    },
    {
      id: 'tsp3-dropdown',
      type: 'dropdown-select' as const,
      content: `**Structure Check** — Select the correct answer.`,
      exercise: {
        dropdowns: [
          `A structure answer must match the text's moves in the [same order|reverse order|order of importance|order of length]`,
          `A choice that includes a step the text never takes is [wrong even if its other steps fit|correct if most steps fit|usually the best choice|partly correct]`,
          `"Many assume X. However, a study found Y." follows the pattern [view, then challenge|problem, then solution|claim, then example|cause, then effect]`,
          `To map structure quickly, give each sentence [a one- to three-word label|a full summary|a vocabulary check|a score from 1 to 10]`,
        ],
        correctAnswers: [
          `same order`,
          `wrong even if its other steps fit`,
          `view, then challenge`,
          `a one- to three-word label`,
        ],
        hint1: `Order is part of structure.`,
        hint2: `One invented beat makes the whole choice wrong.`,
        hint3: `"However" after a common belief = challenge.`,
        explanation: `Structure answers must match the moves in order, with no invented beats. "Many assume... However" is the view-then-challenge pattern. Short labels make the map quick to build.`,
      },
    },
    {
      id: 'tsp3-summary',
      type: 'text' as const,
      content: `## Part 3 Summary

| Rule | Detail |
|---|---|
| Every beat | A choice with one invented beat is wrong |
| Same order | Right beats in the wrong order is still wrong |
| Same relationship | Supports vs. complicates vs. rejects |
| Last beat | Implication, limit, concession, or example: name it exactly |`,
    },
  ],
}
