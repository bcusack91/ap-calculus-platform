export const lessonData = {
  topicSlug: 'sat-functions-advanced',
  sections: [
    {
      id: 'fn-adv-p1-intro',
      type: 'text' as const,
      content: `# Functions: The 700-800 Patterns

**Part 1 of 3 — The Archetypes Hard-Tier Items Are Built From**

Hard function items are chains: two or three rules stacked end to end. The arithmetic is easy. The difficulty is which link of the chain the last sentence asks about, because every value you pass on the way is an answer choice.

### Archetype 1: Backward Through a Rate Chain

**A plumber's charge $C$, in dollars, is a linear function of the hours $h$ a job takes: $C(2) = 155$, $C(4) = 245$ and $C(6) = 335$. The plumber installs $6$ fittings per hour. One job was charged $290$ dollars. How many fittings were installed?**

| Step | Work |
|------|------|
| Rate from the table | $\\frac{245 - 155}{4 - 2} = 45$ dollars per hour |
| Fixed fee | $155 - 45(2) = 65$, so $C(h) = 45h + 65$ |
| Backward through $C$ | $45h + 65 = 290$, so $h = 5$ hours |
| Forward through the last link | $5 \\times 6 = 30$ fittings |

**Planted choices:** $5$ is the number of hours, where the algebra ends. $38.7$ divides the whole $290$ by $45$ without removing the fee first, then multiplies by $6$. Strip the fixed fee before any division.

### Rate Chain Example 2: A Unit Conversion Inside the Chain

**A sign shop charges $0.50$ dollars per centimeter of banner plus a flat $15$ dollars. Orders are recorded in inches, using $1$ inch $= 2.54$ centimeters. One banner cost $142$ dollars. How many inches long was it?**

| Step | Work |
|------|------|
| Chain | inches ($\\times 2.54$) → centimeters ($\\times 0.50$, then $+ 15$) → dollars |
| Remove the fee | $142 - 15 = 127$ |
| Centimeters | $127 \\div 0.50 = 254$ |
| Inches | $254 \\div 2.54 = 100$ |

**Planted choices:** $254$ is the length in centimeters. $645.2$ converts the wrong way, $254 \\times 2.54$. $111.8$ keeps the fee in: $142 \\div 0.50 \\div 2.54$.

**Size check for any conversion:** an inch is longer than a centimeter, so the number of inches must be smaller than $254$. That alone removes $645.2$.

### The Habit That Beats Both

Write the chain with units on one line before touching numbers. Solve. Then read the last sentence again and name the units of your number. If your value is among the choices in the wrong units, you built the right chain and stopped one link early.`
    },
    {
      id: 'fn-adv-p1-q1',
      type: 'quiz' as const,
      question: 'An industrial oven bakes $20$ trays per hour. The function $f(n) = 0.45n + 25$ gives the cost, in dollars, of a batch of $n$ trays, where the $\\$25$ is a one-time firing charge per batch. One batch cost $\\$79$. For how many hours did the oven run on that batch?',
      options: [
        '$2.7$',
        '$6$',
        '$8.8$',
        '$120$'
      ],
      correctAnswer: 1,
      explanation: 'Chain: hours $\\rightarrow$ trays $\\rightarrow$ dollars. Solve $0.45n + 25 = 79$: $0.45n = 54$, so $n = 120$ trays, and $120 \\div 20 = 6$ hours. (Equivalently the oven costs $0.45 \\times 20 = \\$9$ per hour plus $\\$25$, so $9t + 25 = 79$ gives $t = 6$.) The traps: $120$ is the number of TRAYS — the intermediate the algebra naturally ends at, in the wrong units. $8.8$ drops the $\\$25$ firing charge, giving $79 \\div 0.45 = 175.6$ trays and $175.6 \\div 20 = 8.8$ hours. $2.7$ correctly removes the charge to get $\\$54$ but then divides by the TRAY rate $20$ instead of the cost-per-hour rate $9$.'
    },
    {
      id: 'fn-adv-p1-q4',
      type: 'quiz' as const,
      question: 'A candle burns so that its height, in centimeters, $t$ hours after it is lit is $H(t) = 24 - 1.5t$. The mass of wax remaining, in grams, when the height is $H$ centimeters is $m(H) = 35H$. How many MINUTES after the candle is lit does the mass of wax remaining reach $525$ grams?',
      options: [
        '$6$',
        '$15$',
        '$360$',
        '$540$'
      ],
      correctAnswer: 2,
      explanation: 'Work backward: $35H = 525$ gives $H = 15$ centimeters, then $24 - 1.5t = 15$ gives $1.5t = 9$ and $t = 6$ hours, which is $6 \\times 60 = 360$ minutes. $6$ is the time in hours, one conversion short of what is asked, and $15$ is the height in centimeters, an earlier step. $540$ comes from treating the $9$ centimeters burned as $9$ hours, skipping the division by $1.5$.'
    },
    {
      id: 'fn-adv-p1-tables',
      type: 'text' as const,
      content: `### Archetype 2: Compositions From a Table, Outside In

When the equation is $f(g(x)) = k$, start at the OUTER function and read the table backward. To evaluate $g(f(3))$, start inside. All three examples use this table.

| $x$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|-----|-----|-----|-----|-----|-----|-----|
| $f(x)$ | $5$ | $4$ | $2$ | $6$ | $3$ | $1$ |
| $p(x)$ | $4$ | $6$ | $1$ | $5$ | $2$ | $3$ |

### Table Example 1: A Formula Inside a Table

**The function $g$ is defined by $g(x) = 4x - 3$. If $f(g(x)) = 3$, what is the value of $x$?**

| Step | Work |
|------|------|
| Which input gives $f$ an output of $3$? | $f(5) = 3$, so $g(x) = 5$ |
| Undo $g$ | $4x - 3 = 5$, so $x = 2$ |

**Planted choices:** $5$ is $g(x)$, found and reported. $17$ is $g(5)$: the right input for $f$, then $g$ applied forward when it had to be undone. $1.5$ ignores $f$ and solves $4x - 3 = 3$.

### Table Example 2: A Shift Inside the Parentheses

**The function $h$ is defined by $h(x) = f(x + 3) - 2$. If $h(k) = 4$, what is the value of $k$?**

| Step | Work |
|------|------|
| Peel the outside | $f(k + 3) - 2 = 4$, so $f(k + 3) = 6$ |
| Read the table backward | $f(4) = 6$, so $k + 3 = 4$ |
| Solve | $k = 1$ |

**Planted choices:** $6$ is the output $f(k + 3)$. $4$ is the input to $f$, which is $k + 3$ and not $k$. $7$ undoes the shift in the wrong direction, $4 + 3$.

### Table Example 3: One Order Gives $k$, the Other Order Is the Question

**If $p(f(k)) = 5$, what is the value of $f(p(k))$?**

| Step | Work |
|------|------|
| Outer function first | $p(4) = 5$, so $f(k) = 4$ |
| Read $f$ backward | $f(2) = 4$, so $k = 2$ |
| Now the other order, inside first | $p(2) = 6$, then $f(6) = 1$ |

**Planted choices:** $4$ is $f(k)$ and $6$ is $p(k)$, each one step short.

### What Every Table Item Plants

- The value of the inner expression ($g(x)$, $k + 3$, $3x$), reported as if it were $x$.
- The right table entry run through the formula forward when the formula had to be undone.
- The answer to the other order. $f(p(k))$ and $p(f(k))$ are different numbers, so say which function is applied first before you touch the table.`
    },
    {
      id: 'fn-adv-p2-q1',
      type: 'quiz' as const,
      question: 'The table gives values of the function $f$: $f(-1) = 8$, $f(0) = 5$, $f(1) = 1$, $f(2) = -2$, $f(3) = 6$, $f(4) = 9$. The function $g$ is defined by $g(x) = f(3x) - 4$. For what value of $x$ does $g(x) = 2$?',
      options: [
        '$1$',
        '$2$',
        '$3$',
        '$9$'
      ],
      correctAnswer: 0,
      explanation: 'From $g(x) = 2$: $f(3x) - 4 = 2$, so $f(3x) = 6$. The table gives $f(3) = 6$, so $3x = 3$ and $x = 1$. The traps: $3$ is the value of $3x$ — the intermediate that still has to be divided by $3$, and the most-chosen wrong answer. $9$ comes from reading the rule as $g(x) = f\\left(\\frac{x}{3}\\right) - 4$, treating the horizontal compression as a stretch. $2$ comes from ignoring $f$ entirely and solving $3x - 4 = 2$.'
    },
    {
      id: 'fn-adv-p1-q5',
      type: 'quiz' as const,
      question: 'The functions $f$ and $g$ are defined on the set $\\{1, 2, 3, 4, 5\\}$. For $f$: $f(1) = 4$, $f(2) = 1$, $f(3) = 5$, $f(4) = 2$, $f(5) = 3$. For $g$: $g(1) = 3$, $g(2) = 5$, $g(3) = 4$, $g(4) = 1$, $g(5) = 2$. If $k$ is the value for which $g(f(k)) = 4$, what is the value of $f(g(k))$?',
      options: [
        '$5$',
        '$3$',
        '$2$',
        '$1$'
      ],
      correctAnswer: 3,
      explanation: 'Since $g(3) = 4$, the condition needs $f(k) = 3$, and $f(5) = 3$, so $k = 5$. In the other order, $g(5) = 2$ and then $f(2) = 1$. $3$ is $f(k)$, a step from the first half, and $2$ is $g(k)$, where you land if you stop before applying $f$. $5$ comes from reading the condition as $f(g(k)) = 4$, which gives $k = 4$, and then computing $g(f(4)) = g(2) = 5$.'
    },
    {
      id: 'fn-adv-p1-transform',
      type: 'text' as const,
      content: `### Archetype 3: Transformations, Inside and Outside

- **Inside the parentheses** acts on $x$ and does the opposite of what it looks like. $f(x - 2)$ moves the graph RIGHT $2$. $f(2x)$ compresses it toward the $y$-axis: every $x$-coordinate is halved.
- **Outside** acts on $y$ and does what it looks like. $f(x) + 4$ moves up $4$, $-f(x)$ reflects across the $x$-axis, and $0.9f(x)$ makes every height $10\\%$ smaller.

### Transformation Example 1: The Order of the Steps

**The graph of $y = f(x)$ passes through $(3, 4)$. It is translated $2$ units right and $5$ units down, and the result is then reflected across the $x$-axis to give $y = g(x)$. What is $g(5)$?**

| Step | Work |
|------|------|
| After the translation | $y = f(x - 2) - 5$ |
| The reflection negates everything already there | $g(x) = -\\left[f(x - 2) - 5\\right] = -f(x - 2) + 5$ |
| Evaluate | $g(5) = -f(3) + 5 = -4 + 5 = 1$ |

**Planted choices:** $-1$ is $f(3) - 5$, the reflection forgotten. $-9$ is $-f(3) - 5$, right only if the reflection had come FIRST.

### Transformation Example 2: Which Point Must Be on the New Graph

**The point $(6, 5)$ is on the graph of $y = f(x)$. The graph of $g$ is the graph of $f$ stretched horizontally away from the $y$-axis by a factor of $3$ and then translated $2$ units down. Which point must be on the graph of $g$?**

Here $g(x) = f\\left(\\frac{x}{3}\\right) - 2$. To use $f(6) = 5$ you need $\\frac{x}{3} = 6$, so $x = 18$ and $g(18) = 5 - 2 = 3$. The point is $(18, 3)$.

**Planted choices:** $(2, 3)$ compresses when it should stretch. $(18, 5)$ forgets the shift. $(6, 3)$ forgets the stretch.

### Transformation Example 3: The Word-Problem Version

**The function $d(t)$ gives the distance, in kilometers, a cyclist has ridden $t$ minutes after starting. A second cyclist starts $10$ minutes LATER and, after any given riding time, has covered $10\\%$ less distance than the first had after the same riding time. Which function gives the second cyclist's distance $t$ minutes after the FIRST cyclist started?**

At time $t$ the second cyclist has been riding for $t - 10$ minutes: a later start means a smaller input. Less distance scales the output. The answer is $0.9d(t - 10)$.

**Planted choices:** $0.9d(t + 10)$ treats the later starter as having ridden longer. $d(0.9t - 10)$ puts the percent on the time. $0.9d(t) - 10$ turns a $10$-minute delay into $10$ kilometers.

### Size Checks for Transformations

- Started later: younger at time $t$, so the input is smaller.
- Compressed toward the $y$-axis: the $x$-coordinate shrinks. Stretched: it grows.
- Reflected last: every earlier vertical shift changes sign with it.`
    },
    {
      id: 'fn-adv-p1-q2',
      type: 'quiz' as const,
      question: 'The graph of $y = f(x)$ passes through the points $(5, -3)$ and $(-3, 8)$. The graph of $f$ is translated $4$ units to the left and $1$ unit up, and the resulting graph is then reflected across the $x$-axis to produce the graph of $y = g(x)$. What is the value of $g(1)$?',
      options: [
        '$-9$',
        '$-2$',
        '$2$',
        '$4$'
      ],
      correctAnswer: 2,
      explanation: 'Left $4$ and up $1$ gives $y = f(x + 4) + 1$. Reflecting across the $x$-axis negates the whole expression: $g(x) = -\\big[f(x + 4) + 1\\big] = -f(x + 4) - 1$. Then $g(1) = -f(5) - 1 = -(-3) - 1 = 2$. The traps: $-2$ is $f(5) + 1$, the value after the translation with the reflection forgotten. $4$ reflects only the $f$ term and leaves the $+1$ positive, $-f(5) + 1$. $-9$ shifts in the wrong direction — using $f(x - 4)$ sends you to $f(-3) = 8$, giving $-8 - 1$.'
    },
    {
      id: 'fn-adv-p1-q6',
      type: 'quiz' as const,
      question: 'The function $p(t)$ gives the number of subscribers a streaming service had $t$ months after it launched. A rival service launched $4$ months EARLIER and, at every corresponding age, has had $30$ percent more subscribers than the first service had at that age. Which function gives the number of subscribers of the rival service $t$ months after the FIRST service launched?',
      options: [
        '$1.3p(t - 4)$',
        '$1.3p(t + 4)$',
        '$p(1.3t + 4)$',
        '$1.3p(t) + 4$'
      ],
      correctAnswer: 1,
      explanation: 'When the first service is $t$ months old, the rival is $t + 4$ months old, and the first service at that age had $p(t + 4)$ subscribers. Thirty percent more scales the output by $1.3$, giving $1.3p(t + 4)$. $1.3p(t - 4)$ treats the earlier launch as a younger service, $p(1.3t + 4)$ applies the percent to the time instead of the subscriber count, and $1.3p(t) + 4$ turns a $4$-month head start into $4$ extra subscribers.'
    },
    {
      id: 'fn-adv-p1-compose',
      type: 'text' as const,
      content: `### Archetype 4: Composition Order, Decided by Units

Suppose $w(a)$ gives the liters of water needed to irrigate $a$ acres, and $c(v)$ gives the cost, in dollars, of pumping $v$ liters. The chain is acres → liters → dollars, so the cost of irrigating $A$ acres is $c(w(A))$.

The INNER function is the one whose input matches what you have (acres). The OUTER function is the one whose output matches what you want (dollars). $w(c(A))$ feeds an acreage into a function that expects liters. $w(A)$ stops one link early. $w(A) \\cdot c(A)$ multiplies two outputs where one had to be fed into the other.

### Composition Example 2: What Does This Expression Mean

**The function $s(n)$ gives the staff hours a banquet hall needs to serve $n$ guests, and $c(h)$ gives the payroll cost, in dollars, of $h$ staff hours. Neither function is assumed to be proportional. What does $c(s(240)) - c(s(180))$ represent?**

Track units. $s(240)$ and $s(180)$ are staff hours, and $c$ turns each into dollars: the additional payroll cost of serving $240$ guests rather than $180$.

**Planted choices:** "the additional staff hours" is $s(240) - s(180)$, one link short. "The payroll cost of serving $60$ guests" is $c(s(60))$, which equals the difference only when both functions are proportional. A fixed amount cancels in the difference and not in $c(s(60))$.

### Composition Example 3: A Change Pushed Through Two Linear Rules

**An elastic cord's length, in centimeters, under a load of $w$ newtons is $L(w) = 1.5w + 20$. The function $I(L) = \\frac{L}{2.5}$ converts centimeters to inches. The load rises from $30$ newtons to $80$ newtons. By how many inches does the cord lengthen?**

$I(L(30)) = \\frac{65}{2.5} = 26$ and $I(L(80)) = \\frac{140}{2.5} = 56$, so the change is $30$ inches. **Faster:** in a change the constants cancel and only the slopes matter: $\\frac{1.5}{2.5} = 0.6$ inches per newton, and $0.6 \\times 50 = 30$.

**Planted choices:** $50$ is the change in the input, $75$ is the change in centimeters, and $56$ is the final reading.`
    },
    {
      id: 'fn-adv-p1-q3',
      type: 'quiz' as const,
      question: 'At a bakery, the function $k(p)$ gives the number of cakes that can be made from $p$ pounds of dough, and the function $d(m)$ gives the number of pounds of dough that can be prepared with $m$ minutes of mixer time. The bakery has $M$ minutes of mixer time available tomorrow. Which expression gives the number of cakes the bakery can make?',
      options: [
        '$d(k(M))$',
        '$k(d(M))$',
        '$k(M) \\cdot d(M)$',
        '$k(M)$'
      ],
      correctAnswer: 1,
      explanation: 'Track units. The bakery starts with minutes, and $d$ is the function that accepts minutes, so $d(M)$ is the number of pounds of dough. The function $k$ accepts pounds and returns cakes, so apply it next: $k(d(M))$ cakes. The inner function matches the units you HAVE; the outer function matches the units you WANT. The traps: $d(k(M))$ uses both functions in the wrong order, treating $M$ minutes as pounds of dough and then treating a number of cakes as minutes. $k(M)$ skips the mixer link entirely and treats $M$ minutes as pounds. $k(M) \\cdot d(M)$ multiplies two outputs instead of feeding one into the other, and it too treats $M$ as pounds inside $k$.'
    },
    {
      id: 'fn-adv-p2-q3',
      type: 'quiz' as const,
      question: 'A museum uses two functions: $n(d)$ gives the number of visitors on day $d$, and $r(v)$ gives the total revenue, in dollars, produced by $v$ visitors. Neither function is assumed to be proportional, because the museum receives a fixed daily operating credit. Which of the following best describes what $r(n(30)) - r(n(12))$ represents?',
      options: [
        'The number of additional visitors on day $30$ compared with day $12$',
        'The revenue, in dollars, that $18$ additional visitors would produce',
        'The average revenue, in dollars, per visitor from day $12$ to day $30$',
        'The additional revenue, in dollars, on day $30$ compared with day $12$'
      ],
      correctAnswer: 3,
      explanation: '$n(30)$ and $n(12)$ are visitor counts; applying $r$ to each converts them to dollar amounts, and a difference of two dollar amounts is a difference in revenue. The traps: the additional-visitors option stops one link early — that would be $n(30) - n(12)$, measured in visitors, not dollars. The 18-visitors option is the signature distractor for this archetype: it would require $r$ and $n$ to be directly proportional, and the stem explicitly mentions a fixed daily credit, so $r(n(30)) - r(n(12))$ need not equal the revenue from $18$ visitors. The average-revenue option describes a quotient, not a difference.'
    }
  ]
};
