export const actSysWordPart1Data = {
  topicSlug: 'act-systems-word-problems-act',
  sections: [
    {
      id: 'swp1-translate',
      type: 'text' as const,
      content: `
# Systems & Linear Word Problems

**Part 1 of 3 — Translating Words and One-Variable Problems**

### Turning words into algebra

Translate one phrase at a time.

| Words | Algebra |
|---|---|
| sum, more than, increased by | $+$ |
| difference, decreased by, less than | $-$ |
| product, times, twice, of | $\\times$ |
| quotient, per, each | $\\div$ |
| is, equals, the result is | $=$ |

Two phrases cause most of the errors:

- **"Less than" reverses the order.** "5 less than a number" is $n - 5$, not $5 - n$.
- **"Times the sum" needs parentheses.** "Twice the sum of a number and 3" is $2(n + 3)$. "The sum of twice a number and 3" is $2n + 3$.

### Worked example: a sentence

*Four less than 3 times a number is the same as the number increased by 10. What is the number?*

1. "3 times a number" is $3n$. "Four less than" that is $3n - 4$.
2. "The number increased by 10" is $n + 10$.
3. "Is the same as" is the equals sign: $3n - 4 = n + 10$, so $2n = 14$ and $n = 7$.

Check: $21 - 4 = 17$ and $7 + 10 = 17$.

### Worked example: a cost expression

The ACT often asks only for the expression. The pattern is **total = fixed amount + (rate)(number of units)**.

*A shop rents bikes for a flat fee of 15 dollars plus 6 dollars per hour. Which expression gives the cost, in dollars, of renting a bike for $h$ hours?*

The 15 is paid once. The 6 is paid every hour, so it multiplies $h$: the cost is $15 + 6h$.

**Trap:** $(15 + 6)h$ charges the flat fee every hour, and $15h + 6$ swaps the two roles. If unsure, test a number: 2 hours should cost 27 dollars, and only $15 + 6h$ gives 27.
      `,
    },
    {
      id: 'swp1-q1',
      type: 'quiz' as const,
      question: 'Which equation represents the statement "Nine more than half of a number $n$ is 5 less than the number"?',
      options: [
        '$\\frac{n}{2} + 9 = n - 5$',
        '$\\frac{n}{2} + 9 = 5 - n$',
        '$\\frac{n + 9}{2} = n - 5$',
        '$2n + 9 = n - 5$',
      ],
      correctAnswer: 0,
      explanation: 'Half of the number is $\\frac{n}{2}$, and nine more than that is $\\frac{n}{2} + 9$. "5 less than the number" starts at $n$ and subtracts 5, giving $n - 5$. Writing $5 - n$ keeps the English word order, which "less than" reverses. $\\frac{n + 9}{2}$ takes half of the sum instead of adding 9 to the half, and $2n$ doubles the number instead of halving it.',
    },
    {
      id: 'swp1-q2',
      type: 'quiz' as const,
      question: 'A plumber charges a 45-dollar visit fee plus 30 dollars for each half hour of work. Which expression gives the total charge, in dollars, for a visit with $h$ hours of work?',
      options: ['$75h$', '$45 + 15h$', '$45 + 30h$', '$45 + 60h$'],
      correctAnswer: 3,
      explanation: 'Each hour contains two half hours, so the hourly rate is $2(30) = 60$ dollars and the charge is $45 + 60h$. $45 + 30h$ treats the half-hour rate as an hourly rate, and $45 + 15h$ halves the rate when it should be doubled. $75h$ charges the visit fee again every hour. Test $h = 1$: the charge should be $45 + 30 + 30 = 105$ dollars.',
    },
    {
      id: 'swp1-onevar',
      type: 'text' as const,
      content: `
### One unknown, one equation

1. Give a letter to the quantity the question asks about.
2. Write every other quantity using that letter.
3. Write the equation and solve. If the same amount is described in two ways, set the two expressions equal.
4. Reread the question. Answer what it asks.

### Cost and age

*A gym charges a 40-dollar joining fee plus 25 dollars per month. Priya has paid 215 dollars in all. For how many months has she paid?*

$40 + 25m = 215$, so $25m = 175$ and $m = 7$.

If a fee covers the first unit, the rate applies to one fewer unit: 8 dollars for the first pound and 2 dollars for each additional pound is $8 + 2(w - 1)$.

*Ana is 4 times as old as her son. In 6 years she will be 3 times as old as he is then. How old is Ana now?*

Son now: $s$. Ana now: $4s$. In 6 years both are 6 older: $4s + 6 = 3(s + 6)$, so $4s + 6 = 3s + 18$ and $s = 12$. Ana is 48.

**Trap:** 12, the son's age, will be a choice. Add the 6 years to both people. For "years ago," subtract from both.

### Consecutive integers

Consecutive integers are $n$, $n + 1$, $n + 2$. Consecutive **even** or **odd** integers are $n$, $n + 2$, $n + 4$, because odd numbers are also 2 apart.

*The sum of three consecutive odd integers is 51. What is the smallest?*

$n + (n + 2) + (n + 4) = 51$, so $3n + 6 = 51$ and $n = 15$.

### Mixtures

Rule: **(amount)(strength)** for each part adds up to (total amount)(final strength). Pure juice is 100%, and water is 0%.

*A 20% cocoa mix is blended with a 60% cocoa mix to make 10 pounds of a 30% blend. How many pounds of the 20% mix are used?*

Let $x$ be the pounds of 20% mix. The other $10 - x$ pounds are 60% mix.

$0.20x + 0.60(10 - x) = 0.30(10)$, so $6 - 0.40x = 3$ and $x = 7.5$.

**Trap:** the two amounts are $x$ and $10 - x$, not $x$ and $x$. If the total is not given, it is $x$ plus the known amount.
      `,
    },
    {
      id: 'swp1-q3',
      type: 'quiz' as const,
      question: 'Tom is 5 years younger than twice Raj\'s age. The sum of their ages is 43. How old is Tom?',
      options: ['16', '19', '27', '32'],
      correctAnswer: 2,
      explanation: 'Let Raj be $r$, so Tom is $2r - 5$. Then $r + 2r - 5 = 43$, so $3r = 48$ and $r = 16$, which makes Tom $2(16) - 5 = 27$. 16 is Raj\'s age, the value of the variable but not what the question asks. 32 doubles Raj\'s age and forgets to subtract 5, and 19 subtracts 5 from 43 and then halves, as if the two were the same age.',
    },
    {
      id: 'swp1-q4',
      type: 'quiz' as const,
      question: 'How many ounces of a 10% sugar syrup must be added to 6 ounces of a 40% sugar syrup to make a syrup that is 20% sugar?',
      options: ['18', '12', '6', '3'],
      correctAnswer: 1,
      explanation: 'Let $x$ be the ounces of 10% syrup. The total is $x + 6$ ounces, so $0.10x + 0.40(6) = 0.20(x + 6)$. That gives $0.10x + 2.4 = 0.20x + 1.2$, so $0.10x = 1.2$ and $x = 12$. 18 is the total amount of syrup, not the amount added. 6 assumes equal amounts, which would give 25%, and 3 reverses the 2-to-1 ratio of the two syrups.',
    },
  ],
}
