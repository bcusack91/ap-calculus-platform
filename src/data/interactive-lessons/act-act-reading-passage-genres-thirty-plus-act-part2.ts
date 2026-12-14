export const lessonData = {
  topicSlug: 'act-reading-passage-genres-thirty-plus-act',
  sections: [
    {
      id: 'rpgt2-concede',
      type: 'text' as const,
      content: `# The Four Passage Types: 30+

**Part 2 of 3 — Social and Natural Science: Concessions and Predictions**

Reminder: social science runs on claim, evidence and limits. Hard questions live in the **limits**.

### The concession chain

Strong passages run claim, evidence, objection, reply. The reply usually **concedes part** and **keeps the core**. "Would most likely agree," "the reply indicates" and "the detail functions to" all target that balance. The right answer is **partial** ("explains some but not all"). Giving the critic everything, or nothing, is the trap.

### Worked example

> Economists long assumed that teen summer jobs vanished because minimum wages rose. Labor researcher Ilse Brandt points instead to summer school. Between 2000 and 2020, the share of teens taking July courses doubled in the districts she studied, and teen job rates fell fastest where enrollment rose most. Critics note that wages rose in those same years. Brandt accepts this, but she observes that in districts where wages rose and enrollment did not, teen job rates barely changed.

Brandt's observation about districts where enrollment did not rise functions mainly to:
- prove that wages have no effect on teen jobs.
- show that the critics' wage figures are wrong.
- suggest that enrollment explains much of the drop.
- introduce the cost of summer school courses.

### Reasoning

Wages rose, enrollment did not, and jobs barely moved: enrollment looks like a large cause, though wages keep a role. "Prove... no effect" is extreme, since Brandt "accepts" the wage point. Nothing says the critics' figures are wrong, and cost never comes up.

### The trap

"Barely changed" is not "did not change." Match the passage's degree (*some*, *part*, *largely*), not just its direction.`,
    },
    {
      id: 'rpgt2-q1',
      type: 'quiz' as const,
      question: `When the city of Halden made its public buses free in 2019, officials predicted that car traffic downtown would fall sharply. Transportation researcher Marguerite Obi found that bus ridership rose 35 percent in the first year, but downtown car traffic fell only 3 percent. Most new riders, she discovered, had previously walked or biked. Supporters of the program argue that a 3 percent drop still matters on crowded streets. Obi agrees that it matters, but she points out that the city of Tarn, which added bus lanes instead of cutting fares, saw its car traffic fall 11 percent over the same period.

The detail about Tarn functions mainly to:`,
      options: [
        `show that free fares made Halden's traffic worse.`,
        `prove that Halden's program had no benefit at all.`,
        `explain why most new riders in Halden used to walk.`,
        `suggest that another approach may cut traffic more.`,
      ],
      correctAnswer: 3,
      explanation: `Obi grants that Halden's 3 percent drop matters, then sets it beside Tarn's 11 percent drop under a different policy, which points to bus lanes as possibly more effective. "No benefit at all" is extreme, since Obi agrees the drop matters, and "made traffic worse" is contradicted by the drop itself. The detail about former walkers is true but is not what the Tarn comparison is doing.`,
    },
    {
      id: 'rpgt2-q2',
      type: 'quiz' as const,
      question: `Psychologist Hal Brennan argues that students remember more when they take notes by hand than when they type them. In his study of 240 college students, those who wrote by hand scored 18 points higher on a quiz a week after a lecture than those who typed. Brennan's explanation is that writing by hand is slower, which forces students to summarize rather than copy word for word. Critics point out that the students chose their own method, and those who prefer handwriting may simply be more careful students. Brennan responds that when he assigned the methods at random in a second study, the gap remained but narrowed to 12 points.

Brennan's response to his critics indicates that students' own study habits:`,
      options: [
        `explain the entire gap between the two groups.`,
        `explain some of the gap but not all of it.`,
        `have no connection to how much students remember.`,
        `matter more than the method of taking notes.`,
      ],
      correctAnswer: 1,
      explanation: `When the methods were assigned at random, the gap shrank from 18 to 12 points: the shrinking is the part habits explained, and the 12 points that remained belong to the method. "The entire gap" ignores the 12 points that survived, and "no connection" ignores the 6 that vanished. Habits account for about 6 points against the method's 12, so "matter more" reverses the numbers.`,
    },
    {
      id: 'rpgt2-predict',
      type: 'text' as const,
      content: `### Two positions, one hinge

When a passage sets two views against each other, "would most likely disagree about whether" asks for the **exact hinge**: the one claim that one side asserts and the other denies. Wrong choices name something **both accept**, something only **one side discusses**, or a topic **neither** addresses. Ask both sides "yes or no?": only the hinge gets opposite answers.

### Predicting from a hypothesis

Natural science hard items ask: "If hypothesis X alone were correct, what would researchers expect?" Work it as a chain:

1. State the cause that X names.
2. Find the condition where that cause is present, and the one where it is absent.
3. Predict the behavior in each, **ignoring the actual results**: the question asks for an expectation, not what happened.

### Worked example

> Some songbirds sing at night near cities. One hypothesis holds that artificial light fools the birds into acting as if dawn had come. A second holds that the birds sing at night to avoid daytime traffic noise. Researchers recorded birds in quiet, brightly lit parks and in noisy, dark rail yards.

If the light hypothesis alone were correct, researchers would most likely expect night singing to be common:
- in the noisy, dark rail yards only.
- in the quiet, brightly lit parks.
- in neither place, since both are urban.
- about equally in both places.

### Reasoning

Light is the named cause, and only the parks have it, so night song belongs in the parks. "Rail yards only" applies the noise hypothesis. "Equally in both" ignores the one variable that matters. "Neither" treats being urban as the cause, which no hypothesis says.

### The trap

Strong students grab the **actual results** or blend the hypotheses. "Alone" means one cause works and the other does nothing.`,
    },
    {
      id: 'rpgt2-q3',
      type: 'quiz' as const,
      question: `In the nineteenth century, many farmers believed that crop rotation helped mainly by resting the soil, as if land grew tired the way people do. Soil scientist Ruth Adebayo, studying 60 wheat fields over ten years, offers a different account. Fields that alternated wheat with beans gave 20 percent more wheat than fields planted with wheat every year, but fields left empty every other year gave almost no extra wheat. Adebayo argues that rotation works because bean plants add nitrogen to the soil, not because the soil gets a rest. She grants that empty fields may suffer less from weeds, but she calls that benefit small.

Based on the passage, the nineteenth-century farmers and Adebayo would most likely disagree about whether:`,
      options: [
        `rotation helps mainly because the soil rests.`,
        `rotating crops can raise later wheat harvests.`,
        `weeds are less common in fields left empty.`,
        `beans are worth growing for their own value.`,
      ],
      correctAnswer: 0,
      explanation: `The farmers credit rest, and Adebayo says rotation works "not because the soil gets a rest" but because beans add nitrogen: that is the hinge. Both sides accept that rotation helps, so that choice names shared ground. Weeds are discussed only by Adebayo, and the value of beans as a crop is a topic neither side addresses.`,
    },
    {
      id: 'rpgt2-q4',
      type: 'quiz' as const,
      question: `Many squirrels bury nuts in autumn. One hypothesis holds that a squirrel finds its buried nuts again mainly by remembering where it dug. A second hypothesis holds that squirrels find nuts mainly by smell, so any buried nut, theirs or another squirrel's, is equally easy to find. To compare the ideas, researchers let each of 12 squirrels bury 10 nuts in a fenced yard, then buried 10 more nuts in the same yard themselves. Two days later each squirrel was let back in alone. The squirrels dug up their own nuts far more often than the researchers' nuts.

If the smell hypothesis alone were correct, researchers would most likely have expected the squirrels to dig up:`,
      options: [
        `only nuts in spots the squirrel itself had dug.`,
        `far more of their own nuts than the others.`,
        `both kinds of nuts at about the same rate.`,
        `none of the nuts, since smells fade within days.`,
      ],
      correctAnswer: 2,
      explanation: `If smell alone guided the squirrels, every buried nut would be equally easy to find, so the two kinds of nuts should be dug up at about the same rate. "Only nuts in spots the squirrel had dug" applies the memory hypothesis, and "far more of their own" is the actual result, not the smell prediction. Fading smells is a mechanism the passage never states.`,
    },
  ],
}
