export const actCountProbPart1Data = {
  topicSlug: 'act-counting-probability-act',
  sections: [
    {
      id: 'cpr1-slots',
      type: 'text' as const,
      content: `# Counting & Probability

**Part 1 of 3 — Counting: Slots, Permutations & Combinations**

### The counting principle

If one choice can be made in $a$ ways and a separate choice in $b$ ways, the pair can be made in $a \\times b$ ways. Draw a blank (a **slot**) for each choice, fill in its number of options, and multiply.

**Worked example.** A locker code is 2 letters followed by 2 digits. The letters come from A through E and may repeat. The digits (0 through 9) must be different. How many codes are possible?

Slots: $5 \\times 5 \\times 10 \\times 9 = 2{,}250$.

"May repeat" keeps every slot full. "Different" or "distinct" drops each later slot by one.

**Trap.** Adding the slots (29) instead of multiplying them.

### Restrictions first, and arranging everything

When one slot has a special rule, fill that slot **first**.

**Worked example.** Five runners are assigned to 5 lanes. Maya must take one of the two outside lanes. How many lineups are possible?

Maya has 2 choices. The other four fill the remaining lanes in $4 \\times 3 \\times 2 \\times 1 = 24$ ways. Total: $2 \\times 24 = 48$.

Arranging all $n$ different objects in a row gives $n!$ (**n factorial**) orders: $4! = 24$, $5! = 120$, $6! = 720$.

When every item is a yes or no choice (a switch on or off), each slot holds 2, so $n$ items give $2^n$ outcomes.

### "At least one": count the opposite

at least one = total $-$ none

**Worked example.** How many 3-digit codes that use the digits 1 through 5, with repeats allowed, have at least one repeated digit?

Total: $5 \\times 5 \\times 5 = 125$. No repeats: $5 \\times 4 \\times 3 = 60$. At least one repeat: $125 - 60 = 65$.`,
    },
    {
      id: 'cpr1-q1',
      type: 'quiz' as const,
      question: `A password is 2 digits followed by 3 letters. The digits (0 through 9) may repeat. The letters come from A, B, C, and D and must all be different. How many passwords are possible?`,
      options: ['29', '2,160', '2,400', '6,400'],
      correctAnswer: 2,
      explanation: `Slots: $10 \\times 10 \\times 4 \\times 3 \\times 2 = 2{,}400$. 6,400 lets the letters repeat ($100 \\times 64$), and 2,160 makes the digits different as well ($90 \\times 24$). 29 adds the slots instead of multiplying them.`,
    },
    {
      id: 'cpr1-q2',
      type: 'quiz' as const,
      question: `Six students will sit in a row of 6 chairs for a panel. Omar and Priya must sit in the two end chairs, in either order. In how many different ways can the six students be seated?`,
      options: ['48', '120', '240', '720'],
      correctAnswer: 0,
      explanation: `Fill the restricted chairs first: Omar and Priya can take the ends in 2 ways. The other four students fill the middle chairs in $4! = 24$ ways, so there are $2 \\times 24 = 48$ seatings. 720 is $6!$, which ignores the restriction, and 240 is $2 \\times 5!$, which pins only one student to an end.`,
    },
    {
      id: 'cpr1-order',
      type: 'text' as const,
      content: `### Does order matter?

Ask: if two chosen items swap places, is the result different?

- **Yes** (president and treasurer, first and second place, a code): a **permutation**. Use slots.
- **No** (a committee, a team, a set of toppings): a **combination**.

### Permutations

**Worked example.** Ten bands enter a contest. In how many ways can first, second, and third place be awarded?

$10 \\times 9 \\times 8 = 720$. On a calculator this is 10 nPr 3.

### Combinations

Count as if order mattered, then divide by the number of orders of the chosen items.

**Worked example.** A coach picks 3 of 10 players to carry equipment. How many groups are possible?

Ordered picks: $10 \\times 9 \\times 8 = 720$. Each group of 3 was counted $3! = 6$ times, so there are $720 \\div 6 = 120$ groups. On a calculator: 10 nCr 3.

**Trap.** Both 720 and 120 will be choices. Decide on order first.

**Pairs.** "Each person shakes hands with every other person" and "each team plays every other team once" are choose-2 questions. For 7 people: $\\frac{7 \\times 6}{2} = 21$ handshakes. The 2 removes the double count.

### Choosing from two groups

Count each group, then **multiply**.

**Worked example.** A panel needs 2 of 4 teachers and 3 of 6 students. How many panels are possible?

Teachers: $\\frac{4 \\times 3}{2} = 6$. Students: $\\frac{6 \\times 5 \\times 4}{6} = 20$. Panels: $6 \\times 20 = 120$.

**Trap.** Adding $6 + 20 = 26$. The panel needs teachers **and** students, so multiply.

"At least one" works for groups too: all groups minus the groups with none.`,
    },
    {
      id: 'cpr1-q3',
      type: 'quiz' as const,
      question: `A club with 12 members will elect a president and a secretary. No member may hold both offices. In how many different ways can the two offices be filled?`,
      options: ['66', '132', '144', '1,320'],
      correctAnswer: 1,
      explanation: `The offices are different, so order matters: $12 \\times 11 = 132$. 66 divides by 2 as if the two jobs were the same, and 144 lets one member hold both offices. 1,320 fills a third office that does not exist.`,
    },
    {
      id: 'cpr1-q4',
      type: 'quiz' as const,
      question: `For a trip, Dara will pack 2 of her 5 novels and 2 of her 4 biographies. How many different sets of 4 books can she pack?`,
      options: ['60', '126', '240', '3,024'],
      correctAnswer: 0,
      explanation: `Novels: $\\frac{5 \\times 4}{2} = 10$ pairs. Biographies: $\\frac{4 \\times 3}{2} = 6$ pairs. Multiply: $10 \\times 6 = 60$. 240 skips the division by 2 for each pair ($20 \\times 12$), and 126 chooses any 4 of the 9 books without keeping 2 of each kind.`,
    },
  ],
}
