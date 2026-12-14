export const actNumFracPctPart2Data = {
  topicSlug: 'act-numbers-fractions-percents-act',
  sections: [
    {
      id: 'nfp2-ops',
      type: 'text' as const,
      content: `# Numbers, Fractions & Percents

**Part 2 of 3 — Fractions & Decimals**

### Adding and subtracting

Fractions need a **common denominator** before you add or subtract. Scale each numerator along with its denominator.

$\\frac{5}{6} + \\frac{3}{8} = \\frac{20}{24} + \\frac{9}{24} = \\frac{29}{24} = 1\\frac{5}{24}$

For mixed numbers, change to improper fractions first:

$3\\frac{1}{4} - 1\\frac{2}{3} = \\frac{13}{4} - \\frac{5}{3} = \\frac{39}{12} - \\frac{20}{12} = \\frac{19}{12} = 1\\frac{7}{12}$

> Trap: never add straight across. $\\frac{1}{2} + \\frac{1}{3}$ is $\\frac{5}{6}$, not $\\frac{2}{5}$.

### Multiplying and dividing

Multiply straight across: $\\frac{3}{8} \\times \\frac{4}{9} = \\frac{12}{72} = \\frac{1}{6}$. To divide, **multiply by the reciprocal** of the second fraction. Mixed numbers become improper fractions first: $1\\frac{1}{2} \\times 2\\frac{2}{3} = \\frac{3}{2} \\times \\frac{8}{3} = 4$.

**Worked example.** A ribbon $5\\frac{1}{4}$ yards long is cut into pieces $\\frac{3}{8}$ yard long. "How many fit" means divide: $\\frac{21}{4} \\div \\frac{3}{8} = \\frac{21}{4} \\times \\frac{8}{3} = 14$ pieces.

### A fraction of what is left

**Worked example.** Dev reads $\\frac{2}{5}$ of a book on Saturday and $\\frac{1}{3}$ of the remaining pages on Sunday. Then 80 pages are left. How long is the book?

1. After Saturday, $\\frac{3}{5}$ of the book remains.
2. Sunday leaves $\\frac{2}{3}$ of that: $\\frac{3}{5} \\times \\frac{2}{3} = \\frac{2}{5}$ of the book.
3. So $\\frac{2}{5}$ of the book is 80 pages. Divide: $80 \\div \\frac{2}{5} = 200$ pages.

> Trap: adding $\\frac{2}{5} + \\frac{1}{3}$. The second fraction is of the remainder, not of the whole book. When a fraction of the whole equals a known amount, divide the amount by the fraction.`
    },
    {
      id: 'nfp2-q1',
      type: 'quiz' as const,
      question: `Tara walked $2\\frac{5}{6}$ miles on Monday and $1\\frac{3}{4}$ miles on Tuesday. How many miles did she walk in all?`,
      options: [`$1\\frac{1}{12}$`, `$3\\frac{7}{12}$`, `$3\\frac{4}{5}$`, `$4\\frac{7}{12}$`],
      correctAnswer: 3,
      explanation: `As improper fractions, $\\frac{17}{6} + \\frac{7}{4} = \\frac{34}{12} + \\frac{21}{12} = \\frac{55}{12} = 4\\frac{7}{12}$. $3\\frac{4}{5}$ adds the fractions straight across to get $\\frac{8}{10}$. $3\\frac{7}{12}$ finds $\\frac{19}{12}$ for the fraction parts but drops the extra whole mile, and $1\\frac{1}{12}$ subtracts instead of adding.`
    },
    {
      id: 'nfp2-q2',
      type: 'quiz' as const,
      question: `A pot holds $4\\frac{1}{2}$ cups of soup. How many servings of $\\frac{3}{4}$ cup each can be poured from the pot?`,
      options: [`$6$`, `$5\\frac{1}{4}$`, `$3\\frac{3}{4}$`, `$3\\frac{3}{8}$`],
      correctAnswer: 0,
      explanation: `"How many fit" means divide: $\\frac{9}{2} \\div \\frac{3}{4} = \\frac{9}{2} \\times \\frac{4}{3} = 6$ servings. $3\\frac{3}{8}$ multiplies the two amounts instead of flipping the second one. $5\\frac{1}{4}$ adds them and $3\\frac{3}{4}$ subtracts them.`
    },
    {
      id: 'nfp2-compare',
      type: 'text' as const,
      content: `### Converting

- **Fraction to decimal:** divide the top by the bottom. $\\frac{3}{8} = 3 \\div 8 = 0.375$
- **Decimal to fraction:** write it over 10, 100 or 1,000 and reduce. $0.36 = \\frac{36}{100} = \\frac{9}{25}$

### Comparing and ordering

Turn every number into a decimal on the calculator, written to the same number of places.

**Worked example.** Order $\\frac{4}{7}$, $0.56$, $\\frac{5}{9}$ and $0.6$ from least to greatest.

$\\frac{4}{7} \\approx 0.571$, $0.56 = 0.560$, $\\frac{5}{9} \\approx 0.556$, $0.6 = 0.600$

The order is $\\frac{5}{9}$, $0.56$, $\\frac{4}{7}$, $0.6$.

> Trap: more digits does not mean a larger number. $0.56$ is less than $0.6$ because $0.56 < 0.60$.

**Halfway between.** The number halfway between two numbers is their average: add them and divide by 2. Halfway between $\\frac{1}{3}$ and $\\frac{1}{2}$ is $\\left(\\frac{2}{6} + \\frac{3}{6}\\right) \\div 2 = \\frac{5}{6} \\div 2 = \\frac{5}{12}$.

### Repeating decimals

Some fractions give a block of digits that repeats forever: $\\frac{1}{7} = 0.142857142857...$, where the block 142857 has **6 digits**.

**Worked example.** What is the 20th digit after the decimal point in $\\frac{1}{7}$?

1. The block length is 6.
2. $20 \\div 6 = 3$ with remainder 2.
3. The remainder gives the position inside the block. The 2nd digit of 142857 is **4**.

If the remainder is 0, the digit is the **last** one in the block.

> Trap: using the quotient 3 instead of the remainder 2. The remainder tells you how far into the next block to go.`
    },
    {
      id: 'nfp2-q3',
      type: 'quiz' as const,
      question: `Which of the following numbers is less than $\\frac{3}{5}$?`,
      options: [`$\\frac{5}{8}$`, `$0.61$`, `$\\frac{7}{12}$`, `$\\frac{2}{3}$`],
      correctAnswer: 2,
      explanation: `$\\frac{3}{5} = 0.6$. As decimals, $\\frac{5}{8} = 0.625$, $\\frac{7}{12} \\approx 0.583$ and $\\frac{2}{3} \\approx 0.667$, so only $\\frac{7}{12}$ is below 0.6. Picking $\\frac{5}{8}$ or $\\frac{2}{3}$ comes from comparing numerators and denominators by eye instead of dividing. $0.61$ is close to 0.6 but above it.`
    },
    {
      id: 'nfp2-q4',
      type: 'quiz' as const,
      question: `The decimal form of $\\frac{5}{13}$ is $0.384615384615...$, where the block 384615 repeats forever. What is the 100th digit after the decimal point?`,
      options: [`1`, `3`, `4`, `6`],
      correctAnswer: 3,
      explanation: `The block has 6 digits, and $100 \\div 6 = 16$ with remainder 4, so the 100th digit is the 4th digit of 384615, which is 6. The digit 4 is the 3rd in the block and 1 is the 5th, each from a count that is off by one. The digit 3 is the first in the block, which would be right only if the remainder were 1.`
    },
  ]
}
