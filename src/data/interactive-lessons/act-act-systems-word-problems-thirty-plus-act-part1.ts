export const lessonData = {
  topicSlug: 'act-systems-word-problems-thirty-plus-act',
  sections: [
    {
      id: 'swpt1-mix',
      type: 'text' as const,
      content: `# Systems & Linear Word Problems: 30+

**Part 1 of 3 — One-Unknown Twists**

### Mixtures where the total moves

Reminder: (amount)(strength) is the amount of pure substance. Hard items change the total, so track the pure substance and the total separately.

| Action on $x$ units | Pure substance | Total |
|---|---|---|
| Add pure substance | $+x$ | $+x$ |
| Add water | same | $+x$ |
| Evaporate water | same | $-x$ |
| Drain, refill with pure | $-(\\text{strength})x + x$ | same |

**Worked example.** *A 30-liter radiator holds a 20% antifreeze solution. How many liters must be drained and replaced with pure antifreeze to make the solution 40% antifreeze?*

Antifreeze now: $0.20(30) = 6$ liters. Draining $x$ liters removes $0.20x$ of it, and the refill adds $x$. The total stays 30:

$6 - 0.20x + x = 0.40(30)$, so $0.80x = 6$ and $x = 7.5$.

**Trap:** treating it as "add pure" gives $6 + x = 0.40(30 + x)$ and $x = 10$, the answer to a different question. Decide first whether the total grows, shrinks or stays fixed.

### One quantity, two descriptions

If a story reaches the same total in two ways, write both expressions and set them equal.

*If each club member pays 6 dollars, the club is 20 dollars short of a banner's price. If each pays 8 dollars, 4 dollars is left over.* With $n$ members, $6n + 20 = 8n - 4$, so $n = 12$ and the price is $6(12) + 20 = 92$ dollars.

**Trap:** "short" means the price is the amount collected plus the shortfall; "left over" means it is the amount collected minus the extra. The question usually asks for the price, so $n = 12$ is a planted choice.`,
    },
    {
      id: 'swpt1-q1',
      type: 'quiz' as const,
      question: `A 50-ounce saltwater solution is 6% salt. How many ounces of water must evaporate to leave a solution that is 10% salt?`,
      options: [`$33\\frac{1}{3}$`, `$30$`, `$20$`, `$2$`],
      correctAnswer: 2,
      explanation: `The salt stays at $0.06(50) = 3$ ounces while the total drops to $50 - x$, so $3 = 0.10(50 - x)$, which gives $50 - x = 30$ and $x = 20$. 30 is the new total, not the amount that evaporates. 2 applies the 4-point rise in percent to the 50 ounces, and $33\\frac{1}{3}$ scales the total by $\\frac{10}{6}$ instead of $\\frac{6}{10}$.`,
    },
    {
      id: 'swpt1-q2',
      type: 'quiz' as const,
      question: `At a banquet, if 4 guests sit at each table, 10 guests have no seat. If 6 guests sit at each table, every guest has a seat, every seat at the used tables is filled, and exactly 2 tables are left empty. How many guests are at the banquet?`,
      options: [`$54$`, `$34$`, `$30$`, `$11$`],
      correctAnswer: 0,
      explanation: `With $t$ tables, the number of guests is $4t + 10$ and also $6(t - 2)$. Then $4t + 10 = 6t - 12$, so $t = 11$ and there are $4(11) + 10 = 54$ guests. 11 is the number of tables. 30 ignores the 2 empty tables by solving $4t + 10 = 6t$, and 34 subtracts 2 seats instead of 2 tables by using $6t - 2$.`,
    },
    {
      id: 'swpt1-relations',
      type: 'text' as const,
      content: `### Consecutive integers with a condition

Name the smallest $n$ and step by 2 for odd or even. The condition names one specific integer, so build exactly that one.

**Worked example.** *For three consecutive even integers, three times the smallest is 10 more than the sum of the other two. What is the middle integer?*

The integers are $n$, $n + 2$ and $n + 4$. Then $3n = (n + 2) + (n + 4) + 10$, so $3n = 2n + 16$ and $n = 16$. The integers are 16, 18 and 20, and the middle one is **18**.

Check: $3(16) = 48$ and $18 + 20 + 10 = 48$.

**Trap:** 16 is $n$. Hard items ask for the middle or largest, or tie the condition to the largest, so reread both the condition and the question before answering.

### Ages at two different times

Write both ages **now**, then shift both by the same number of years for each time the story names.

**Worked example.** *In 8 years, Ines will be twice as old as Theo will be then. Four years ago, Ines was 4 times as old as Theo was then. How old is Ines now?*

Let $I$ and $T$ be their ages now.
- In 8 years: $I + 8 = 2(T + 8)$, so $I = 2T + 8$.
- Four years ago: $I - 4 = 4(T - 4)$, so $I = 4T - 12$.

Set the two expressions for $I$ equal: $2T + 8 = 4T - 12$, so $T = 10$ and $I = 28$. Check: in 8 years they are 36 and 18, and four years ago they were 24 and 6.

**Trap:** shifting only one person. The setup $I + 8 = 2T$ moves Ines 8 years ahead but leaves Theo in the present. Also, 36 and 24 (Ines at the other two times) are planted choices.`,
    },
    {
      id: 'swpt1-q3',
      type: 'quiz' as const,
      question: `The sum of five consecutive odd integers is 15 less than 6 times the smallest of the five. What is the largest of the five integers?`,
      options: [`$-5$`, `$29$`, `$35$`, `$43$`],
      correctAnswer: 3,
      explanation: `Write the integers as $n$, $n + 2$, $n + 4$, $n + 6$ and $n + 8$, so the sum is $5n + 20$. Then $5n + 20 = 6n - 15$, so $n = 35$ and the largest is $35 + 8 = 43$. 35 is the smallest integer, and 29 spaces the integers 1 apart, which gives $5n + 10 = 6n - 15$ and $n = 25$. $-5$ ties the condition to the largest instead, since $5n + 20 = 6(n + 8) - 15$ gives $n = -13$.`,
    },
    {
      id: 'swpt1-q4',
      type: 'quiz' as const,
      question: `Six years ago, a mother was 5 times as old as her son. In 6 years, she will be twice as old as he will be then. How old is the mother now?`,
      options: [`$10$`, `$20$`, `$26$`, `$40$`],
      correctAnswer: 2,
      explanation: `With ages $M$ and $S$ now, $M - 6 = 5(S - 6)$ gives $M = 5S - 24$, and $M + 6 = 2(S + 6)$ gives $M = 2S + 6$. Then $5S - 24 = 2S + 6$, so $S = 10$ and $M = 26$ (check: 20 and 4 six years ago, 32 and 16 in six years). 10 is the son's age and 20 is the mother's age six years ago. 40 shifts only the son's age, from $M = 5(S - 6)$ and $M = 2(S + 6)$.`,
    },
  ],
}
