export const lessonData = {
  topicSlug: 'act-counting-probability-thirty-plus-act',
  sections: [
    {
      id: 'cprt1-slots',
      type: 'text' as const,
      content: `# Counting & Probability: 30+

**Part 1 of 3 — Counting Under Restrictions**

Reminder: one slot per choice, multiply; "different" drops each later slot by one.

### The most restricted slot goes first

Hard digit questions put two rules on different slots: the first digit cannot be 0, and the last digit must be odd, even, or a multiple of 5. Fill the last digit first, then the first digit, then the middle.

When the two rules interact, **split into cases**. Whether the last digit is 0 changes how many choices the first digit has.

**Worked example.** How many 3-digit whole numbers have three different digits and are even?

- Ends in 0: first digit 9 choices (1 to 9), middle 8. That gives $9 \\times 8 = 72$.
- Ends in 2, 4, 6, or 8: last 4 choices, first 8 (not 0, not the last digit), middle 8. That gives $4 \\times 8 \\times 8 = 256$.
- Total: $72 + 256 = 328$.

**Trap.** The one-line count $5 \\times 8 \\times 8 = 320$ assumes the first digit always loses 2 options. When the last digit is 0, it loses only 1. Writing $5 \\times 9 \\times 8 = 360$ forgets that the last digit is already used.

### "At least one repeat": subtract the clean cases

Counting repeats directly means juggling pairs, triples, and quadruples. Count the opposite instead.

**Worked example.** A PIN has 4 digits (0 to 9), and digits may repeat. How many PINs have at least one repeated digit?

All PINs: $10^4 = 10{,}000$. No repeats: $10 \\times 9 \\times 8 \\times 7 = 5{,}040$. At least one repeat: $10{,}000 - 5{,}040 = 4{,}960$.

**Trap.** Counting "exactly one pair" and stopping misses PINs such as 7737 and 4444.`,
    },
    {
      id: 'cprt1-q1',
      type: 'quiz' as const,
      question: `How many whole numbers from 100 through 999 have three different digits and are divisible by 5?`,
      options: [`64`, `72`, `128`, `136`],
      correctAnswer: 3,
      explanation: `Split on the last digit. Ending in 0: $9 \\times 8 = 72$. Ending in 5: the first digit cannot be 0 or 5, so $8 \\times 8 = 64$. Total: $72 + 64 = 136$. The values 72 and 64 each count only one case, and 128 treats the ending-in-0 case as if 0 still had to be kept out of the first digit, doubling 64.`,
    },
    {
      id: 'cprt1-q2',
      type: 'quiz' as const,
      question: `A 4-letter string is made from the letters A, B, C, D, and E, and letters may repeat. How many such strings contain at least one repeated letter?`,
      options: [`120`, `360`, `505`, `625`],
      correctAnswer: 2,
      explanation: `All strings: $5^4 = 625$. Strings with four different letters: $5 \\times 4 \\times 3 \\times 2 = 120$. At least one repeat: $625 - 120 = 505$. The value 625 counts every string, and 120 counts the strings with no repeats. The value 360 counts only strings with exactly one pair and two other letters, missing cases such as AABB and AAAC.`,
    },
    {
      id: 'cprt1-hidden',
      type: 'text' as const,
      content: `### Forced order means a combination

If the arrangement is forced (digits in increasing order, names in alphabetical order), each set of items can appear in only one way. The count is the number of **sets**: a combination.

**Worked example.** A code uses 3 different letters from A to H, written in alphabetical order. How many codes are possible?

Choose the set: $\\frac{8 \\times 7 \\times 6}{3!} = \\frac{336}{6} = 56$. The 336 ordered codes include each set 6 times, and only one of those orders is alphabetical.

**Zero twist.** Digits in **increasing** order can never include 0, since it would come first. Digits in **decreasing** order can include 0, since it lands last. So 4-digit numbers with increasing digits use 9 digits, while decreasing ones use all 10.

### "At least one" across groups

**Worked example.** A 3-person team is chosen from 4 doctors and 6 nurses. How many teams include at least one doctor?

All teams: $\\frac{10 \\times 9 \\times 8}{6} = 120$. Teams with no doctor: $\\frac{6 \\times 5 \\times 4}{6} = 20$. At least one doctor: $120 - 20 = 100$.

**Trap.** "Pick 1 doctor, then any 2 of the other 9": $4 \\times 36 = 144$. That counts a team with two doctors twice, once for each doctor picked "first." The complement never double counts.

For "at least one of **each** kind," subtract both one-kind teams: all, minus all-doctor, minus all-nurse.`,
    },
    {
      id: 'cprt1-q3',
      type: 'quiz' as const,
      question: `How many 4-digit whole numbers have digits that strictly decrease from left to right, such as 9520 or 7431?`,
      options: [`126`, `210`, `840`, `5,040`],
      correctAnswer: 1,
      explanation: `Any 4 different digits from 0 to 9 can be written in decreasing order in exactly one way, and the largest digit leads, so 0 is never first: $\\frac{10 \\times 9 \\times 8 \\times 7}{4!} = \\frac{5040}{24} = 210$. The value 126 chooses from 1 to 9 only, wrongly leaving out 0. The value 5,040 counts every order, and 840 divides it by $3!$ instead of $4!$.`,
    },
    {
      id: 'cprt1-q4',
      type: 'quiz' as const,
      question: `A 4-person committee will be chosen from 6 juniors and 5 seniors. How many possible committees include at least one junior and at least one senior?`,
      options: [`310`, `315`, `325`, `1,080`],
      correctAnswer: 0,
      explanation: `All committees: $\\frac{11 \\times 10 \\times 9 \\times 8}{24} = 330$. All-junior committees: 15. All-senior committees: 5. So $330 - 15 - 5 = 310$. The value 315 removes only the all-junior committees and 325 only the all-senior ones. The value 1,080 picks one junior, one senior, then any 2 of the other 9, which counts many committees more than once.`,
    },
  ],
}
