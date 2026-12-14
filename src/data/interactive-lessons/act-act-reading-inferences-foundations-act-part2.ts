export const lessonData = {
  topicSlug: 'act-reading-inferences-foundations-act',
  sections: [
    {
      id: 'rinf2-why',
      type: 'text' as const,
      content: `# Inferences: Foundations

**Part 2 of 2 — Motives, Patterns and Assumptions**

Part 1 joined clues to find a fact or a feeling. This part uses the same prove-it test on three more kinds of question.

### Motives: why did they do it?

A **motive** is the reason a person does something. The stem looks like "Sam most likely does this in order to..." or "...because...".

1. Find the action.
2. Read just **before** it: what does the person know or want?
3. Read just **after** it: what does the action lead to?
4. Pick the reason that fits both.

### Worked example 1

> Every night after dinner, Sam fills a bowl with water and sets it on the back porch. The old stray cat that lives under the shed comes out, drinks, and curls up on the porch mat. Last week Sam also put an old towel in a box beside the bowl.

Sam most likely sets out the bowl in order to:

- help take care of the stray cat.
- keep the cat away from the shed.
- water the plants on the porch.
- train the cat to come inside.

**Before:** a stray cat lives nearby. **After:** the cat drinks and rests. The towel in a box fits too. Sam is **taking care of the cat**. Plants and coming inside are never mentioned. Keeping the cat away is the opposite of what happens.

### Patterns: what do the details share?

Some stems ask you to **describe** a person: "Based on the passage, X can best be described as...". The passage gives several details. Your job is to find what they all have **in common**.

1. List every detail.
2. Say in your own words what they share.
3. Pick the choice that fits **every** detail, not just one.

### Worked example 2

> Coach Ruiz drives two players home after every late practice. She bought the team a water cooler with her own money. When a player misses a game because a parent is sick, she calls to ask how the family is doing.

Coach Ruiz can best be described as someone who:

- cares about her players' lives.
- wants to win every single game.
- is strict about attendance.
- spends too much money.

Rides home, a cooler, a call about family: all three show she **cares about her players**. Winning is never mentioned. Her call is kind, not strict. The cooler is one detail, not a pattern of spending.

### Assumptions: the missing link

Sometimes a person in a passage reasons: "This happened, so my plan will work." An **assumption** is the idea they believe but never say. Ask: **what must they believe for the plan to work?**

Example: Lee's friend got better grades after studying with music on, so Lee starts studying with music. Lee assumes **the music is what raised the friend's grades**.

### The beginner's trap

The trap is a choice that fits **one** clue. A good answer fits **all** of them: the before and the after, and every detail in the list.`,
    },
    {
      id: 'rinf2-q1',
      type: 'quiz' as const,
      question: `The storm knocked out the power just after dinner. Ines's four-year-old sister began to cry in the dark hallway. Their parents had stepped next door to help a neighbor and would be back in a few minutes. Ines found a flashlight, held it under her own chin, and pulled the silliest face she could. Her sister stopped crying and giggled. Then Ines handed her the flashlight, and the two of them made shadow animals on the wall until the lights came back on.

Ines most likely makes a silly face in order to:`,
      options: [
        `check that the flashlight's batteries work.`,
        `give her sister a scare as a joke.`,
        `calm and cheer up her frightened sister.`,
        `show her sister how the power gets fixed.`,
      ],
      correctAnswer: 2,
      explanation: `Before the face, her sister is crying in the dark. After it, her sister giggles and they play together. The reason that fits both is to cheer up her frightened sister. A scare is the opposite of what Ines wants, since the sister was already afraid. The batteries and fixing the power are never mentioned, so those choices are outside the text.`,
    },
    {
      id: 'rinf2-q2',
      type: 'quiz' as const,
      question: `Mr. Duarte always parked his truck at the far end of the store's lot, under the one big oak tree, even when the spaces by the door were empty. The oak was the only tree in the whole lot, and its branches spread wide enough to cover three spaces. His truck was old, and its air conditioner had stopped working years ago. On hot July afternoons, other shoppers came back to cars with seats too hot to touch. Mr. Duarte climbed into a cab that was still cool.

Mr. Duarte most likely parks under the oak tree because:`,
      options: [
        `the tree keeps his truck in the shade.`,
        `the spaces near the door are always full.`,
        `he wants extra exercise from the long walk.`,
        `his truck is too large for other spaces.`,
      ],
      correctAnswer: 0,
      explanation: `Join the clues: he parks under a big tree, and on hot days his truck stays cool while other cars get too hot to touch. The tree's shade explains both. "Always full" is contradicted, because the passage says the spaces by the door were often empty. Exercise and the size of the truck are never mentioned, so they fail the prove-it test.`,
    },
    {
      id: 'rinf2-q3',
      type: 'quiz' as const,
      question: `Mrs. Lindgren, the school librarian, keeps a box of spare pencils on the front desk for anyone who forgets one. She learns every student's name by the second week of school. When a student cannot find a book, she walks with them to the shelf instead of just pointing. And she keeps the library open thirty minutes after the last bell so students who ride the late bus have a warm place to wait. On Fridays she reads the first chapter of a new book aloud at lunch for anyone who wants to listen.

Based on the passage, Mrs. Lindgren can best be described as someone who:`,
      options: [
        `is very strict about the library's rules.`,
        `cares mostly about keeping books in order.`,
        `is too busy to spend time with students.`,
        `goes out of her way to help students.`,
      ],
      correctAnswer: 3,
      explanation: `Spare pencils, learning names, walking students to shelves and staying late all share one idea: she makes an extra effort for students. "Too busy for students" is the opposite of what the details show. Rules and keeping books in order are never mentioned, so those choices are outside the text and fit none of the four details.`,
    },
    {
      id: 'rinf2-q4',
      type: 'quiz' as const,
      question: `Ravi's tomato plants, which he waters once a week, grew only knee-high this summer. His neighbor's tomato plants, which she waters every morning, grew taller than the fence. The two neighbors buy their seedlings at the same garden shop every spring, and both gardens get full sun all afternoon. Ravi has noticed that the soil in his beds is dry and cracked by midweek. Ravi has decided to water his own plants every morning next summer, expecting them to grow as tall as his neighbor's.

Ravi's plan depends on the assumption that:`,
      options: [
        `his neighbor waters her plants too often.`,
        `daily watering is what made her plants tall.`,
        `tomato plants can grow without sunlight.`,
        `every kind of plant grows best with daily water.`,
      ],
      correctAnswer: 1,
      explanation: `Ravi copies the daily watering because he believes it caused the tall plants; if something else did, such as better soil, his plan would not work. "Waters too often" is the opposite of what he believes, or he would not copy her. "Every kind of plant" is too strong, since his plan is only about tomatoes, and sunlight is never mentioned.`,
    },
  ],
}
