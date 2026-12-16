export const lessonData = {
  topicSlug: 'act-counting-probability-foundations-act',
  sections: [
    {
      id: 'cprf2-counting',
      type: 'text' as const,
      content: `# Counting & Probability: Foundations

**Part 2 of 2 — Counting Choices and "And"**

### The counting principle

When you make one choice and then another choice, **multiply** the number of options. Draw a blank, called a **slot**, for each choice, write its number of options in it, and multiply.

**Worked example.** A sandwich uses 1 of 3 breads, 1 of 5 fillings, and 1 of 2 sauces. How many different sandwiches are possible?

- **Step 1.** Three choices, so three slots.
- **Step 2.** Fill them: 3, 5, and 2.
- **Step 3.** Multiply: $3 \\times 5 \\times 2 = 30$.

**Trap.** Adding $3 + 5 + 2 = 10$ counts single items, not whole sandwiches.

### Yes-or-no choices

If each item is a 2-way choice (a light on or off), every slot holds a 2. Five lights give $2 \\times 2 \\times 2 \\times 2 \\times 2 = 2^5 = 32$ patterns, not $5 \\times 2 = 10$.

### Putting things in a row

To line up different things, fill the spots one at a time. Each item used cannot be used again, so each slot has one fewer choice.

**Worked example.** In how many orders can 5 different books stand on a shelf?

- **Step 1.** The first spot can hold any of the 5 books.
- **Step 2.** The next spots have 4, then 3, then 2, then 1 choice.
- **Step 3.** $5 \\times 4 \\times 3 \\times 2 \\times 1 = 120$.

This product is written $5!$ and read "5 **factorial**."

### Does order matter?

Swap two of the chosen items. If the result changes (jobs, prizes, a code), order matters, so use slots. If it stays the same (a team, a group), order does not matter.

### Pairs

When each person shakes hands with every other person once, multiply the number of people by one less, then divide by 2. For 6 people: $6 \\times 5 = 30$, and each handshake was counted twice, so there are 15.

### "And" for separate events

Two events are **independent** when one does not change the chance of the other, like a coin flip and a die roll. For "this **and** that," multiply.

**Worked example.** A coin is flipped and a die is rolled. What is the probability of heads and a 6?

- **Step 1.** $P(\\text{heads}) = \\frac{1}{2}$ and $P(6) = \\frac{1}{6}$.
- **Step 2.** Multiply: $\\frac{1}{2} \\times \\frac{1}{6} = \\frac{1}{12}$.

**Trap.** Adding gives $\\frac{2}{3}$. Needing two things to happen makes the chance smaller, not bigger.`,
    },
    {
      id: 'cprf2-q1',
      type: 'quiz' as const,
      question: `A bike shop sells one model in 6 colors, 3 frame sizes, and 2 seat styles. Each bike has one color, one frame size, and one seat style. How many different versions of the bike are possible?`,
      options: [`11`, `12`, `18`, `36`],
      correctAnswer: 3,
      explanation: `Each choice is a separate slot, so multiply: $6 \\times 3 \\times 2 = 36$. The value 11 adds the choices instead of multiplying. The value 18 leaves out the seat styles, and 12 leaves out the frame sizes.`,
    },
    {
      id: 'cprf2-q2',
      type: 'quiz' as const,
      question: `Six different potted plants will be placed in a row on a windowsill. In how many different orders can the plants be placed?`,
      options: [`21`, `36`, `120`, `720`],
      correctAnswer: 3,
      explanation: `Fill the 6 spots one at a time: $6 \\times 5 \\times 4 \\times 3 \\times 2 \\times 1 = 720$. The value 21 adds $6 + 5 + 4 + 3 + 2 + 1$ instead of multiplying, and 36 is $6 \\times 6$. The value 120 is $5!$, which starts the countdown at 5 instead of 6.`,
    },
    {
      id: 'cprf2-q3',
      type: 'quiz' as const,
      question: `At a meeting, each of 8 people shakes hands once with every other person. How many handshakes take place?`,
      options: [`16`, `28`, `56`, `64`],
      correctAnswer: 1,
      explanation: `Each person shakes 7 hands, so $8 \\times 7 = 56$, but each handshake was counted twice, once for each person, so there are $56 \\div 2 = 28$. The value 56 forgets to divide by 2, and 64 is $8 \\times 8$, which has people shaking their own hands. The value 16 is $8 \\times 2$.`,
    },
    {
      id: 'cprf2-q4',
      type: 'quiz' as const,
      question: `A spinner has 4 equal sections, and 1 of them is yellow. The spinner is spun once and a fair coin is flipped once. What is the probability that the spinner lands on yellow and the coin lands heads?`,
      options: [`$\\frac{1}{8}$`, `$\\frac{1}{6}$`, `$\\frac{1}{4}$`, `$\\frac{3}{4}$`],
      correctAnswer: 0,
      explanation: `The spin and the flip are independent, so multiply: $\\frac{1}{4} \\times \\frac{1}{2} = \\frac{1}{8}$. Adding the two probabilities gives $\\frac{3}{4}$. The value $\\frac{1}{4}$ ignores the coin, and $\\frac{1}{6}$ adds the 4 sections and the 2 coin sides to get a bottom number of 6.`,
    },
    {
      id: 'cprf2-q5',
      type: 'quiz' as const,
      question: `A code is made by setting each of 6 lights to either on or off. How many different codes are possible?`,
      options: [`$12$`, `$32$`, `$36$`, `$64$`],
      correctAnswer: 3,
      explanation: `Each light is a slot with 2 choices, so multiply 2 six times: $2^6 = 64$. Multiplying 6 by 2 gives 12, and squaring 6 gives 36. Stopping after five 2s gives 32.`,
    },
    {
      id: 'cprf2-q6',
      type: 'quiz' as const,
      question: `For which of these selections would picking the same people or items in a different order give a different result?`,
      options: [`Choosing 3 of 10 books to take on a trip`, `Choosing 4 of 9 friends to invite to dinner`, `Choosing 2 of 8 toppings to put on a pizza`, `Choosing a president and a secretary from 12 members`],
      correctAnswer: 3,
      explanation: `Swap the two people chosen and see if the result changes. A president and a secretary have different jobs, so swapping them gives a different result, and order matters. The same 3 books, the same 4 friends or the same 2 toppings are the same group in any order.`,
    },
  ],
}
