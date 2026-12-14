export const actReadGenresPart3Data = {
  topicSlug: 'act-reading-passage-genres-act',
  sections: [
    {
      id: 'rpg3-humanities',
      type: 'text' as const,
      content: `# The Four Passage Types

**Part 3 of 3 — Humanities & Reading by Type**

### Humanities: a writer with a point of view

**Humanities** passages are about art, music, literature or ideas. Many are **memoir or personal essay**, written as "I." The writer has opinions and shows them, so read for the **voice**: what the author admires, doubts, or has come to believe.

- **Tag each opinion with its owner.** The author's own view often arrives late, after "I."
- **Read the personal story for its point.** An anecdote shows what the author learned or values.

### Worked example

> When Odile Ferrand's first quilts were shown in 1988, reviewers praised the stitching and called the designs "pleasant, in a domestic way." I stood in front of one last winter: a field in three grays, cut by a single red thread that might be a road or a wound. Pleasant is not the word. It took me ten minutes to walk away.

The author's attitude toward Ferrand's quilts is best described as:

- mild approval of their careful stitching.
- puzzlement at what the designs depict.
- deep admiration for their unsettling power.
- agreement with the early reviewers.

### Reasoning

Tag the owners. "Pleasant" belongs to the **reviewers**. The **author** speaks from "I stood": a thread that "might be a road or a wound," then "Pleasant is not the word," then ten minutes unable to leave. That is **deep admiration for their unsettling power**.

Mild approval is the reviewers' view, which the author rejects outright. The doubt about the thread is part of the praise.

### The trap

The most quotable opinion is often **someone else's**. Before answering about the author's attitude, find where the author speaks in their own voice.`,
    },
    {
      id: 'rpg3-q1',
      type: 'quiz' as const,
      question: `The town band in which my father played trombone was, according to the regional paper, "earnest but frequently flat." My father clipped the review and pinned it over his music stand. I heard that band every Fourth of July for eighteen years, and the paper was right about the pitch. What it missed was the sound of forty neighbors who had worked all day and still showed up to practice at night. I have since sat in fine concert halls. Nothing I heard there was ever played for me by people I knew.

The author would most likely describe the regional paper's review as:`,
      options: [
        `unfair in every detail and written out of spite.`,
        `the main reason the author's father kept practicing.`,
        `kinder to the band than its playing deserved.`,
        `accurate about the playing but blind to its worth.`,
      ],
      correctAnswer: 3,
      explanation: `The author speaks in their own voice twice: "the paper was right about the pitch," and "What it missed was" the neighbors who showed up. So the review is accurate but misses what mattered. "Unfair in every detail" is contradicted by the author's agreement about the pitch, and spite is never suggested. The father pinning up the clipping does not make it his reason for practicing, and nothing says the review was too kind.`,
    },
    {
      id: 'rpg3-q2',
      type: 'quiz' as const,
      question: `My first editor returned every draft with the same note in green ink: "Who is this for?" I thought it a lazy comment. I wanted line edits, crossed-out adjectives, proof that she had read closely. For a year I answered her question in my head with a shrug. Then I wrote a piece about my grandfather's hardware store and found I was choosing each detail for my cousins, who had stocked its shelves with me. It was the first draft she sent back with no green ink at all.

The author most likely includes the detail about the draft that came back "with no green ink at all" in order to:`,
      options: [
        `show that the editor had stopped reading the drafts.`,
        `suggest that writing for real readers improved the work.`,
        `prove that personal subjects are easier to write about.`,
        `reveal that the editor preferred stories about families.`,
      ],
      correctAnswer: 1,
      explanation: `The anecdote has a point: the one draft written with particular readers in mind (the cousins) is the one that needed no note, so the editor's question had been the real lesson. An editor who stopped reading is contradicted by her steady attention to every draft. Personal subjects being easier, and the editor liking family stories, are plausible but unsupported: the passage ties the change to knowing whom the piece was for.`,
    },
    {
      id: 'rpg3-type',
      type: 'text' as const,
      content: `### One section, four ways to read

Know the type from the first lines, then read for what its questions ask.

| Type | Looks like | Read for | Questions lean on |
|---|---|---|---|
| Literary narrative | characters, dialogue | wants, feelings, turns | inference, shifts |
| Social science | researchers, surveys | claim, evidence, concession | main claim, whose view |
| Humanities | "I," art, memory | the author's voice | attitude, anecdotes |
| Natural science | terms, tests, numbers | question through result | details, purpose of a step |

The ACT also asks: "The passage is best described as…" Answer with the type's **shape** and the passage's own subject.

### Worked example

> I learned to tune pianos from a man who refused to use the electronic meter I had saved for. He made me strike one note and listen until I could hear it waver against its neighbor. I own a better meter now, and I use it. But I check its verdict the old way, and twice it has been wrong.

The passage is best described as:

- a report on a study of tuning methods.
- an argument that electronic meters should be abandoned.
- a story about a quarrel between a teacher and a student.
- a personal account of how the author came to trust a trained ear.

### Reasoning

"I learned" marks a **humanities memoir**, so expect a lesson the author took away. The author still checks the meter by ear. It is **a personal account of coming to trust a trained ear**.

There is no study, so it is not a report. The author still uses a meter, so "abandoned" is too strong. There is a refusal but no quarrel.

### The trap

Reading every passage the same way. Hunting for a thesis in a story, or for feelings in a research report, wastes time. Let the type decide what you track.`,
    },
    {
      id: 'rpg3-q3',
      type: 'quiz' as const,
      question: `Glaciers move, though too slowly to see. Snow that falls on the upper slopes is pressed into ice by the weight of later snow. Once the ice is roughly fifty meters thick, its lower layers begin to bend under the load and creep downhill, somewhat as cold honey spreads on a plate. Meltwater that reaches the base speeds things up by letting the whole mass slide over the rock. A glacier therefore flows fastest in summer and along its center, where less friction holds it back.

The passage is best described as:`,
      options: [
        `a personal account of an expedition across a glacier.`,
        `an argument that glaciers are melting faster than before.`,
        `an explanation of the process by which glaciers move.`,
        `a comparison of two scientists' views on glacier ice.`,
      ],
      correctAnswer: 2,
      explanation: `This is natural science of the process kind: each sentence adds a step (snow pressed to ice, ice bending and creeping, meltwater letting it slide), ending with where flow is fastest. There is no "I" and no journey, so it is not a personal account. Meltwater is mentioned only as part of how a glacier moves, not as evidence of faster melting, and no scientists or competing views appear.`,
    },
    {
      id: 'rpg3-q4',
      type: 'quiz' as const,
      question: `Coach Ferris read the relay lineup aloud, and Bea's name was not in it. She had run anchor all season. She zipped her bag with care, tooth by tooth, and told Lorna, who had her spot, that the baton sticks if your hand is damp. Then she sat on the lowest bleacher with the stopwatch nobody had asked her to hold. When Lorna came around the last turn in second place, Bea was on her feet before she knew it, shouting a name that was not her own.

The passage is best described as:`,
      options: [
        `a portrait of a runner whose hurt gives way to loyalty.`,
        `an account of a coach explaining a hard choice to a team.`,
        `an argument that relay teams depend on their anchors.`,
        `a description of the methods runners use to pass a baton.`,
      ],
      correctAnswer: 0,
      explanation: `This is literary narrative, so the passage is about a person and a turn: Bea's hurt shows in the slow zipping of her bag, and her loyalty in the advice, the stopwatch, and the shout for Lorna. The coach only reads a lineup and explains nothing, so that choice is contradicted. A story makes no argument, and the baton tip is one detail of Bea's generosity, far too narrow to describe the passage.`,
    },
  ],
}
