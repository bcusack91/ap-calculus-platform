export const satRwCentralIdeasPart1Data = {
  topicSlug: 'sat-central-ideas',
  sections: [
    {
      id: 'ci1-main',
      type: 'text' as const,
      content: `# Central Ideas & Details

**Part 1 of 3 — The Main Idea of an Informational Text**

The stem is always the same: "Which choice best states the main idea of the text?" The **main idea** is the one point the whole text is built to make.

### The method

1. Read the text and ask: **what is it about, and what does it say about that?**
2. Say the answer in your own words before you read the choices.
3. Pick the choice that matches. It must cover the **whole** text and claim **nothing more** than the text does.

### Worked example

> Mangrove trees grow along tropical coasts with their roots standing in salt water. Those tangled roots slow incoming waves, so villages behind a belt of mangroves suffer less flood damage in storms. The roots also trap mud that would otherwise wash out to sea. Engineer Lita Sorano calculates that a healthy mangrove belt protects a coast as well as a concrete seawall does, at a fraction of the cost.

Which choice best states the main idea of the text?

- Mangrove roots trap mud that would otherwise wash out to sea.
- Mangrove forests protect coastlines effectively and cheaply.
- Tropical trees are important to the people who live near them.
- Concrete seawalls should be replaced with mangrove forests.

### Sorting the four choices

**In your own words:** mangroves protect coasts and cost less than a wall.

| Choice | Verdict |
|------|------|
| Roots trap mud | **Too narrow.** True, but only one detail. |
| Protect effectively and cheaply | **Correct.** Covers waves, mud and cost. |
| Tropical trees are important | **Too broad.** The text is about one kind of tree. |
| Seawalls should be replaced | **Not supported.** The text compares; it never recommends. |

> A true statement can still be the wrong answer: it may be only one piece of the text.`
    },
    {
      id: 'ci1-q1',
      type: 'quiz' as const,
      question: `Paper made before 1850 was produced mostly from cotton and linen rags, and books printed on it often remain white and flexible today. Later paper was made from wood pulp treated with acidic chemicals. Over decades the acid breaks down the paper's fibers, turning pages yellow and brittle. As a result, librarians often find that a book from 1790 is in better condition than one from 1890.

Which choice best states the main idea of the text?`,
      options: [
        `Acidic chemicals break down paper fibers and turn the pages of a book yellow.`,
        `Thanks to how it was made, older rag paper has outlasted later wood-pulp paper.`,
        `Librarians must work hard to preserve the books of every century in their collections.`,
        `Wood pulp replaced cotton and linen rags because it was much cheaper to produce.`
      ],
      correctAnswer: 1,
      explanation: `The whole text contrasts two kinds of paper and ends on the result: the older book is in better shape. The choice about acid is true but too narrow, since it leaves out rag paper and the comparison. The text never says why wood pulp replaced rags, and it says nothing about how hard librarians work.`
    },
    {
      id: 'ci1-q2',
      type: 'quiz' as const,
      question: `When the ceramic artist Tomiko Hara opens her kiln, she does not know exactly what she will find. She brushes her bowls with a glaze made of wood ash, and the fire decides the rest: where flames touch the clay, the glaze runs green; where ash settles, it turns rough and gray. Hara could use an electric kiln that would give identical results every time. For thirty years she has refused, explaining that a bowl she fully controlled would have nothing to tell her.

Which choice best states the main idea of the text?`,
      options: [
        `Hara's glaze of wood ash runs green wherever the flames of the kiln touch the clay.`,
        `Hara believes that electric kilns produce bowls of poorer quality than wood kilns do.`,
        `Hara has spent thirty years learning how to control the fire inside her kiln.`,
        `Hara values the unpredictable results of wood firing over the control she could have.`
      ],
      correctAnswer: 3,
      explanation: `No single sentence states the point, so add the pieces up: the fire decides, an electric kiln would give control, and Hara refuses it. The green glaze is one detail (too narrow). The text says electric kilns give identical results, not poor ones, and Hara gives up control of the fire, so the choice about learning to control it is reversed.`
    },
    {
      id: 'ci1-pivot',
      type: 'text' as const,
      content: `### The pivot: yet, however, but

Many SAT texts open with what people usually believe and then turn, with a word such as **yet, however, but** or **although**. What comes **after** the turn is the author's point: the main idea is the correction, not the view being corrected.

1. Find the pivot word.
2. Label the old view before it and the new finding after it.
3. Choose the new finding.

### Worked example

> Historians long believed that the medieval town of Aldersey declined because its harbor filled with silt, leaving ships unable to dock. However, harbor tax rolls studied by historian Miriam Okafor show ships still unloading there seventy years after the town's population began to fall. What had changed, Okafor found, was the wool trade: buyers had moved to a rival market inland. The silt, she argues, came late to a town that was already emptying.

Which choice best states the main idea of the text?

- Aldersey's harbor filled with silt until ships could no longer dock in the town.
- Aldersey declined because it lost the wool trade, not because its harbor silted up.
- Okafor has shown that silt never had any effect on the harbor at Aldersey.
- Tax rolls show ships unloading at Aldersey long after its population began to fall.

### Sorting the four choices

The pivot is "However". Before it: silt ruined the town. After it: the wool trade left first.

| Choice | Verdict |
|------|------|
| Harbor filled with silt | **Old view only.** It stops before the pivot. |
| Lost the wool trade | **Correct.** The new finding against the old view. |
| Silt never had any effect | **Too strong.** The silt "came late"; it did come. |
| Tax rolls show ships | **Too narrow.** The evidence, not the point. |

> Check strength: "never", "all", "proves" and "should" are wrong unless the text is that strong too.`
    },
    {
      id: 'ci1-q3',
      type: 'quiz' as const,
      question: `Young sunflowers famously turn to follow the sun across the sky, and many people assume that mature ones do the same. But a mature sunflower stops moving and faces east for the rest of its life. Researchers have found a reason: flowers that face east warm up faster in the morning, and bees visit warm flowers far more often than cool ones. When the researchers turned potted sunflowers to face west, those plants received fewer visits than their east-facing neighbors.

Which choice best states the main idea of the text?`,
      options: [
        `Mature sunflowers stay facing east, a position that helps them attract bees.`,
        `Sunflowers of every age turn through the day to follow the sun across the sky.`,
        `Bees are more likely to visit a flower that is warm than one that is cool.`,
        `Sunflowers that are turned to face west are unable to attract any bees at all.`
      ],
      correctAnswer: 0,
      explanation: `The pivot is "But": after it, the text says mature sunflowers face east and explains what they gain. The choice about every age is the assumption the text corrects. The bees' preference for warm flowers is one step in the explanation (too narrow), and "unable to attract any bees" is too strong, because west-facing plants received fewer visits, not none.`
    },
    {
      id: 'ci1-q4',
      type: 'quiz' as const,
      question: `Museums often assume that longer wall labels teach visitors more. Curator Ines Baptista tested the idea by rewriting one gallery's 150-word labels in 50 words. Visitors not only read the short labels more often; they also spent longer looking at the paintings and later recalled more about them. Yet Baptista does not conclude that labels should disappear. In a gallery she left with no labels at all, visitors moved through fastest and recalled least.

Which choice best states the main idea of the text?`,
      options: [
        `Visitors walked fastest and recalled least in a gallery that had no labels at all.`,
        `Museums should take down wall labels so that visitors attend to the paintings.`,
        `Short labels served visitors better than either long labels or no labels did.`,
        `Longer labels teach museum visitors more because they hold more information.`
      ],
      correctAnswer: 2,
      explanation: `The text has two findings and the answer must hold both: short labels beat long ones, and having no labels was worst of all. The choice about the unlabeled gallery is only the last detail. Taking labels down is the conclusion Baptista rejects after "Yet", and the choice about longer labels is the assumption her test overturned.`
    }
  ]
}
