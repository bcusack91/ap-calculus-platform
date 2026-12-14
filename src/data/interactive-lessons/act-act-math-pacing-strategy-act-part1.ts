export const actMathPacingPart1Data = {
  topicSlug: 'act-math-pacing-strategy-act',
  sections: [
    {
      id: 'mps1-pacing',
      type: 'text' as const,
      content: `# Math Strategy & Pacing

**Part 1 of 3 — Pacing and the Question Asked**

ACT Math is **45 questions in 50 minutes**, about 67 seconds each. Every question has four choices and counts the same, a calculator is allowed, and a wrong answer costs nothing. The questions get harder as you go, and the last third is the hardest.

### Two-pass pacing

- **Pass 1:** work in order and answer every question you can do in about a minute. After two reads with no plan, or 90 seconds, bubble a guess, circle the number and move on.
- **Pass 2:** return to the circled questions, easiest first.
- **Checkpoints:** question 20 by minute 19, question 30 by minute 31, question 40 by minute 43.
- Never leave a blank.

### Read the last line first

Wrong choices are often **partial answers**: correct numbers that answer a different question. Underline exactly what is asked before you solve, and reread it before you bubble.

**Worked example.** The length of a rectangle is 4 cm more than twice its width, and its perimeter is 44 cm. What is its area, in square centimeters? Choices: 6, 16, 44, 96.

1. Asked for: **area**.
2. Half the perimeter is $w + (2w + 4) = 22$, so $w = 6$.
3. Length: $2(6) + 4 = 16$. Area: $6 \\times 16 = 96$.

The width 6 and the length 16 are both choices. Only 96 answers the question.

### Solve for the expression

If $5x - 2 = 18$ and the question asks for $5x + 4$, do not find $x$. Add 6 to both sides: $5x + 4 = 24$. In the same way, $4a + 10b = 30$ gives $2a + 5b = 15$ by halving, and $x^2 - y^2$ is the product $(x + y)(x - y)$.

**Trap:** stopping at $x$ when the question wants $x + 3$, $2x$, or the other variable.`,
    },
    {
      id: 'mps1-q1',
      type: 'quiz' as const,
      question: 'The sum of three consecutive odd integers is 81. What is the greatest of the three integers?',
      options: ['25', '27', '28', '29'],
      correctAnswer: 3,
      explanation: 'The middle integer is $81 \\div 3 = 27$, so the three are 25, 27 and 29, and the question asks for the greatest: 29. 27 is the middle integer and 25 is the least, both correct numbers that answer a different question. 28 treats the integers as consecutive (26, 27, 28) instead of consecutive odd.',
    },
    {
      id: 'mps1-q2',
      type: 'quiz' as const,
      question: 'A class has 32 students, all juniors or seniors. The ratio of juniors to seniors is 3 to 5. How many more seniors than juniors are in the class?',
      options: ['4', '8', '12', '20'],
      correctAnswer: 1,
      explanation: 'The ratio has $3 + 5 = 8$ parts, so each part is $32 \\div 8 = 4$ students: 12 juniors and 20 seniors, a difference of 8. 12 and 20 are the two group sizes, found on the way but not what "how many more" asks for. 4 is the size of one part.',
    },
    {
      id: 'mps1-traps',
      type: 'text' as const,
      content: `### Unit traps

Compare the units given with the units asked for, and convert **before** you compute.

- Lengths convert by the factor: 1 yard = 3 feet.
- Areas convert by the factor **squared**: 1 square yard = 9 square feet.
- Volumes convert by the factor **cubed**: 1 cubic yard = 27 cubic feet.

**Worked example.** A rectangular floor is 15 feet by 12 feet. Carpet costs 30 dollars per square yard. What does carpet for the floor cost, in dollars? Choices: 20, 600, 1,800, 5,400.

1. The price is per square **yard**, but the sizes are in **feet**.
2. Convert first: 15 feet = 5 yards and 12 feet = 4 yards.
3. Area: $5 \\times 4 = 20$ square yards. Cost: $20 \\times 30 = 600$ dollars.

1,800 divides the 180 square feet by 3 instead of 9, 5,400 never converts, and 20 is the area, a partial answer.

### NOT, EXCEPT and LEAST

In a "which is NOT" question, three choices pass the test and the answer is the one that fails. Circle the word, then test every choice.

**Worked example.** Which of the following is NOT a solution of $x^2 - 4x \\ge 5$? Choices: $-2$, $-1$, 4, 5.

- $-2$: $4 + 8 = 12$, pass. $-1$: $1 + 4 = 5$, pass.
- 4: $16 - 16 = 0$, fail. 5: $25 - 20 = 5$, pass.

The answer is 4. Stopping at the first choice that works picks $-2$.

### Three more wording traps

- A percent change is measured from the **original** value: a price that rises from 40 to 50 dollars goes up $\\frac{10}{40} = 25\\%$, not 20%.
- "How many **more**" asks for a difference, not a total.
- "How many **remain**" asks for what is left, not what was used.`,
    },
    {
      id: 'mps1-q3',
      type: 'quiz' as const,
      question: 'A cyclist rides at a constant speed of 18 miles per hour. How many feet does the cyclist travel in 10 seconds? (1 mile = 5,280 feet)',
      options: ['26.4', '264', '1,584', '15,840'],
      correctAnswer: 1,
      explanation: 'Convert first: 18 miles per hour is $18 \\times 5{,}280 = 95{,}040$ feet per hour, and dividing by 3,600 seconds gives 26.4 feet per second, so 10 seconds covers 264 feet. 26.4 is the distance in 1 second, a partial answer. 1,584 divides by 60 only once, which gives feet per minute, and 15,840 multiplies that by 10.',
    },
    {
      id: 'mps1-q4',
      type: 'quiz' as const,
      question: 'Which of the following points does NOT lie on the line $3x - 2y = 12$?',
      options: ['$(0, 6)$', '$(2, -3)$', '$(4, 0)$', '$(6, 3)$'],
      correctAnswer: 0,
      explanation: 'Test every point: $(2, -3)$ gives $6 + 6 = 12$, $(4, 0)$ gives $12 - 0 = 12$, and $(6, 3)$ gives $18 - 6 = 12$, so all three are on the line. $(0, 6)$ gives $0 - 12 = -12$, so it is the one point not on the line. Picking $(2, -3)$ or $(4, 0)$ answers the question as if the NOT were missing.',
    },
  ],
}
