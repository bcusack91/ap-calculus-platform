export const lessonData = {
  topicSlug: 'act-reading-structure-function-foundations-act',
  sections: [
    {
      id: 'rsff1-build',
      type: 'text' as const,
      content: `# Text Structure & Function: Foundations

**Part 1 of 2 — How a Passage Is Built**

Most reading questions ask what a passage **says**. Structure questions ask how it is **built**: what order the ideas come in.

### Every paragraph has a job

A paragraph's **job** is what it does for the reader, not what it is about. Four common jobs:

- **sets up**: introduces a place, a person or an old way of doing things
- **gives a problem**: something goes wrong
- **gives a response**: someone tries to fix it
- **gives a result**: how things turned out

### Make a passage map

After each paragraph, write its job in a few words. That short list is your **passage map**.

### Worked example 1

> Paragraph 1: For forty years, the town of Rook had one public pool.
>
> Paragraph 2: In 2019, a crack in the floor forced the pool to close.
>
> Paragraph 3: Families raised money with car washes and bake sales.
>
> Paragraph 4: The pool opened again two summers later.

The passage as a whole moves from:

- a long-standing place, to a problem, to a response, to the result
- a problem, to a long-standing place, to a result, to a response
- a fundraiser, to a debate, to a new law, to the result
- a long-standing place, to a response, to a problem, to a debate

**Step 1.** Map it. Paragraph 1 sets up (the old pool). Paragraph 2 is a problem (the crack). Paragraph 3 is a response (raising money). Paragraph 4 is the result (it reopens).

**Step 2.** Read the map from top to bottom.

**Step 3.** Find the choice that matches every link in that order: the first one.

### Four common patterns

| Pattern | What it does | Clue words |
|---|---|---|
| **Time order** | events or steps in order | first, then, next, finally |
| **Problem-solution** | something goes wrong, then a fix | problem, so, as a result |
| **Claim and examples** | states a point, then backs it up | for example, in one case |
| **Compare-contrast** | puts two things side by side | while, but, unlike, both |

### Worked example 2

> Bread starts as flour, water, salt and yeast. First, the baker mixes them and kneads the dough. Next, the dough rests in a warm spot while the yeast makes gas bubbles that puff it up. Then the baker shapes the loaf. Finally, the heat of the oven sets the bread.

The passage is organized mainly by:

- comparing two kinds of bread
- following the steps of a process in order
- stating a claim and then giving examples
- describing a problem and then its fix

**Step 1.** Look for clue words: first, next, then, finally.

**Step 2.** Ask what most sentences do. Each one gives the next step.

**Step 3.** That is time order: the second choice.

### The beginner's trap

A wrong choice can name real things from the passage and still put them in the **wrong order**. Check every link, in order. One wrong link makes the whole choice wrong.`,
    },
    {
      id: 'rsff1-q1',
      type: 'quiz' as const,
      question: `The cafeteria at Lindell Middle School had a noise problem. With three hundred students eating at once, the room was so loud that friends at the same table had to shout to hear each other. Teachers on lunch duty went home with headaches. Last fall, the art classes painted large cloth panels and hung them from the ceiling, where the thick fabric soaks up sound. The change worked. Students now talk at a normal volume, and the panels have become a favorite part of the room.

The passage is best described as:`,
      options: [
        `a comparison of two school cafeterias and their rules`,
        `an account of a problem, a fix for it, and the result`,
        `a claim about art classes followed by several examples`,
        `a history of one school from its opening to the present`,
      ],
      correctAnswer: 1,
      explanation: `The first three sentences give the problem (a room too loud to talk in), the fourth gives the fix (cloth panels), and the last two give the result. Only one cafeteria appears, so the comparison choice is unsupported. The passage covers one change, not the school's whole history, so that choice is too broad, and no claim about art classes is made.`,
    },
    {
      id: 'rsff1-q2',
      type: 'quiz' as const,
      question: `My two grandmothers both kept gardens, but no one would ever confuse them. Grandma Ruth planted in straight rows and pulled every weed the day it appeared. She marked each row with a painted stick. Grandma Pilar let her garden grow wild, with squash vines climbing the fence and tomatoes coming up wherever last year's fruit had fallen. Ruth's garden looked like a picture in a seed catalog, and Pilar's looked like a jungle. Somehow, both fed the whole family all summer.

The passage is organized mainly by:`,
      options: [
        `following one garden from planting to harvest`,
        `presenting a problem in a garden and its solution`,
        `stating a claim about gardens and giving one example`,
        `contrasting the ways two people kept their gardens`,
      ],
      correctAnswer: 3,
      explanation: `Almost every sentence sets a fact about Ruth's garden against a fact about Pilar's, so the pattern is compare-contrast. The time-order choice fails because the passage does not follow one garden through a season. No problem is solved, and the passage gives two gardens side by side rather than one example of a claim.`,
    },
    {
      id: 'rsff1-q3',
      type: 'quiz' as const,
      question: `Long before people planted crops, ants were farming. Leafcutter ants in Central and South America do not eat the leaves they carry home. They chew them into a paste and feed it to a fungus, which they grow in underground gardens and then eat. Other ants keep aphids, tiny insects that suck sap from plants. The ants guard the aphids from ladybugs and, in return, collect the sweet liquid the aphids give off. Some ants even carry their aphids to fresh plants when the old ones dry out.

The passage is organized primarily as:`,
      options: [
        `a claim followed by examples that support it`,
        `the steps of one process told in time order`,
        `a problem followed by the way it was solved`,
        `a comparison of ants and people point by point`,
      ],
      correctAnswer: 0,
      explanation: `The first sentence makes a claim (ants farm), and the rest gives two examples: leafcutter ants growing fungus and other ants keeping aphids. People are mentioned only in the first sentence, so the comparison choice is built on one word. The passage describes two different kinds of farming, not one process in order, and no problem is solved.`,
    },
    {
      id: 'rsff1-q4',
      type: 'quiz' as const,
      question: `Paragraph 1: For thirty years, the Ortiz family sold their apples only at a wooden stand beside the highway.

Paragraph 2: When a new road opened in 2018, most drivers stopped passing the stand, and sales fell by half.

Paragraph 3: The family first tried lowering their prices, but few new customers came.

Paragraph 4: Then they began shipping boxes of apples to people who ordered online, and sales are now higher than ever.

The passage as a whole can best be described as moving from:`,
      options: [
        `a drop in sales, to a long-standing business, to a better fix, to a failed one`,
        `a new road, to an argument over prices, to a family quarrel, to the stand closing`,
        `a long-standing business, to a drop in sales, to a failed fix, to a better one`,
        `a long-standing business, to a failed fix, to a drop in sales, to a new road`,
      ],
      correctAnswer: 2,
      explanation: `Map each paragraph: the old stand, the drop in sales, the price cut that did not work, then online orders that did. The choice that starts with the drop in sales has the right pieces in the wrong order, and the one that puts the failed fix before the drop does the same. No argument or quarrel appears, and the stand never closes.`,
    },
  ],
}
