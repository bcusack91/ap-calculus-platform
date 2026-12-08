export const lessonData = {
  topicSlug: 'sat-functions-advanced',
  sections: [
    {
      id: 'fn-adv-p2-traps',
      type: 'text' as const,
      content: `# Functions: Traps & Speed

**Part 2 of 3 — Percents, Final Steps and Whole Numbers**

Three places where a correct chain still produces a wrong answer: a percent inside it, a step left over after the algebra, and a result that has to be a whole number.

### Trap 1: A Percent Inside the Chain

A percent is one more link. Multiply by the decimal for the part that is KEPT.

**A garage charges $G(h) = 4 + 2.5h$ dollars to park for $h$ hours. A validation stamp takes $20\\%$ off whatever the garage charges. After the stamp, a driver paid $13.20$ dollars. How many hours was the car parked?**

| Step | Work |
|------|------|
| The driver pays $80\\%$ | $0.8(4 + 2.5h) = 13.20$ |
| Undo the percent first | $4 + 2.5h = 16.50$ |
| Solve | $2.5h = 12.50$, so $h = 5$ |

**Planted choices:** $16.5$ is the full charge. $3.68$ ignores the stamp. $24.8$ divides by $0.2$, the part taken off.

### Percent Example 2: Working Back to the Amount You Start With

**A payment service converts dollars to pesos at $18$ pesos per dollar and then deducts a fee of $4\\%$ of the pesos. A sender wants the recipient to receive $8{,}640$ pesos. How many dollars must be sent?**

| Step | Work |
|------|------|
| Pesos received from $d$ dollars | $18d \\times 0.96 = 17.28d$ |
| Solve | $17.28d = 8{,}640$, so $d = 500$ |

**Planted choices:** $480$ ignores the fee, $8{,}640 \\div 18$. $499.20$ adds $4\\%$ to the pesos needed, but adding $4\\%$ does not undo a $4\\%$ deduction: divide by $0.96$.

### Trap 2: One Step Left After the Algebra

**A van uses $g(m) = \\frac{m}{16}$ gallons of diesel to travel $m$ miles, and diesel costs $4.20$ dollars per gallon. The van's route is $28$ miles each way. It makes $5$ round trips a week, and the fuel cost is split equally among $3$ shops. What is each shop's weekly fuel cost?**

| Step | Work |
|------|------|
| Miles | $2 \\times 28 \\times 5 = 280$ |
| Gallons | $280 \\div 16 = 17.5$ |
| Total cost | $17.5 \\times 4.20 = 73.50$ dollars |
| Each shop | $73.50 \\div 3 = 24.50$ dollars |

**Planted choices:** $73.50$ is the total. $12.25$ counts each trip one way. $17.5$ is the gallons.

The words that signal a leftover step: **each**, **round trip**, **exceeds**, **how many more**, and a unit in the question that differs from the unit in the rule.

### Speed: Collapse the Rates First

When every link is a plain rate, multiply the rates into one constant. A filler does $16$ jars per minute, a jar holds $0.25$ kilogram of honey, and honey costs $6$ dollars per kilogram. For "how many jars use $1{,}800$ dollars of honey," one jar costs $0.25 \\times 6 = 1.50$ dollars, so the answer is $1{,}800 \\div 1.50 = 1{,}200$ jars. The minutes ($75$) and the kilograms ($300$) are both choices, and neither is needed.`
    },
    {
      id: 'fn-adv-p2-q2',
      type: 'quiz' as const,
      question: 'A recording studio charges $C(h) = 45 + 30h$ dollars for a session lasting $h$ hours, where the $\\$45$ is a fixed engineer\'s fee. An arts grant reimburses $35$ percent of whatever the studio charges. After the reimbursement, a musician\'s out-of-pocket cost for one session was $\\$126.75$. How many hours long was the session?',
      options: [
        '$195$',
        '$2.725$',
        '$5$',
        '$10.6$'
      ],
      correctAnswer: 2,
      explanation: 'Out-of-pocket is $65$ percent of the charge: $0.65(45 + 30h) = 126.75$. Divide by $0.65$: $45 + 30h = 195$, so $30h = 150$ and $h = 5$ hours. The traps: $195$ is the studio\'s full CHARGE in dollars — the intermediate value, not a number of hours. $10.6$ divides by the complement $0.35$ instead of $0.65$, giving $126.75 \\div 0.35 = 362.14$ and then $(362.14 - 45) \\div 30$. $2.725$ ignores the reimbursement entirely and solves $45 + 30h = 126.75$.'
    },
    {
      id: 'fn-adv-p2-q4',
      type: 'quiz' as const,
      question: 'A ticket site sells seats for a concert at $\\$50$ each. The site keeps a commission of $20$ percent of ticket sales and passes the rest to the venue, and the venue separately pays the site a flat listing fee of $\\$200$. How many seats must be sold for the venue to come out with exactly $\\$7{,}800$ after the fee?',
      options: [
        '$200$',
        '$195$',
        '$192$',
        '$160$'
      ],
      correctAnswer: 0,
      explanation: 'The venue keeps $80$ percent of each $\\$50$ seat, which is $\\$40$, so $40n - 200 = 7{,}800$, giving $40n = 8{,}000$ and $n = 200$. $195$ divides $7{,}800$ by $40$ without first adding back the listing fee. $160$ ignores the commission, $8{,}000 \\div 50$, and $192$ adds $20$ percent to the $\\$8{,}000$ needed and divides by $50$, which does not undo a $20$ percent deduction.'
    },
    {
      id: 'fn-adv-p2-speed',
      type: 'text' as const,
      content: `### Trap 3: Whole Units and Boundaries

Solve for the exact boundary first. The wording then decides what to do with it.

- **At most, without going over:** round DOWN.
- **Sold only in whole packs, must have enough:** round UP, then price the whole packs.
- **Fewer than, more than:** the boundary value itself fails.

**Tiling a floor of $a$ square meters takes $h(a) = 0.5a + 3$ hours, and $t$ hours of labor cost $c(t) = 48t$ dollars. The labor budget is $1{,}500$ dollars. What is the greatest whole number of square meters that can be tiled?**

| Step | Work |
|------|------|
| Compose | $c(h(a)) = 48(0.5a + 3) = 24a + 144$ |
| Budget | $24a + 144 \\le 1{,}500$, so $a \\le 56.5$ |
| Whole meters, not over budget | $56$ |

**Planted choices:** $57$ rounds up and costs $1{,}512$ dollars. $62$ drops the $3$ set-up hours. $31$ is the number of hours the budget buys.

### Boundary Example 2: "Fewer Than" Excludes the Boundary

**With $p$ pumps running, a tank empties in $T(p) = \\frac{180}{p}$ minutes. In week $w$ of a project, $p(w) = 3 + w$ pumps are running. In which week is the tank first emptied in FEWER than $15$ minutes?**

| Step | Work |
|------|------|
| Compose | $\\frac{180}{3 + w} < 15$ |
| $3 + w$ is positive, so multiply | $180 < 15(3 + w)$, so $w > 9$ |
| First whole week | $10$ |

**Planted choices:** $9$ is the boundary, where the time is exactly $15$ minutes. $12$ is the number of pumps at the boundary.

### Boundary Example 3: Whole Packs Round Up

**A pool needs $35$ grams of chlorine per day. Chlorine is sold only in sealed $400$-gram tubs at $12$ dollars each. What does chlorine cost for a $90$-day season?**

The season needs $35 \\times 90 = 3{,}150$ grams, which is $3{,}150 \\div 400 = 7.875$ tubs. Seven tubs are not enough, so buy $8$: the cost is $8 \\times 12 = 96$ dollars.

**Planted choices:** $84$ rounds down to $7$ tubs. $94.50$ pays for $7.875$ tubs, which cannot be bought. $3{,}150$ is the grams.

### A Link That Is Not Linear

**A square solar array has side $s(n) = 2n$ meters after $n$ rows are installed. Its area is $A(s) = s^{2}$ square meters, and an array of area $A$ produces $P(A) = 0.15A$ kilowatts. How many rows produce $135$ kilowatts?**

Undo one link at a time, last link first: $0.15A = 135$ gives $A = 900$. Then $s^{2} = 900$ gives $s = 30$. Then $2n = 30$ gives $n = 15$.

**Planted choices:** $900$ and $30$ are the two steps on the way. $225$ halves $900$ where a square root was needed, then halves again. A circle works the same way: from $\\pi r^{2} = A$, divide by $\\pi$ and then take the square root.`
    },
    {
      id: 'fn-adv-p2-q5',
      type: 'quiz' as const,
      question: 'A caterer needs $h(g) = 0.25g + 6$ staff hours to serve $g$ guests, where the $6$ hours are for setting up. The function $c(t) = 36t$ gives the cost, in dollars, of $t$ staff hours. A client has budgeted $\\$1{,}000$ for staff. What is the greatest number of guests the caterer can serve without going over the budget?',
      options: [
        '$111$',
        '$88$',
        '$87$',
        '$27$'
      ],
      correctAnswer: 2,
      explanation: 'The cost of serving $g$ guests is $c(h(g)) = 36(0.25g + 6) = 9g + 216$, so $9g + 216 \\le 1{,}000$ gives $g \\le 87.1$, and the greatest whole number is $87$. $88$ rounds up and costs $\\$1{,}008$, which is over the budget. $111$ leaves out the $6$ set-up hours, $1{,}000 \\div 9$, and $27$ is the number of whole staff hours the budget buys, not a number of guests.'
    },
    {
      id: 'fn-adv-p2-q6',
      type: 'quiz' as const,
      question: 'At a download speed of $s$ megabytes per second, a certain file downloads in $T(s) = \\frac{480}{s}$ seconds. During hour $h$ of the evening, where $h$ is a whole number from $1$ to $12$, the speed on a network is $s(h) = 34 - 2h$ megabytes per second. What is the last hour $h$ during which the file downloads in FEWER than $20$ seconds?',
      options: [
        '$4$',
        '$5$',
        '$6$',
        '$24$'
      ],
      correctAnswer: 0,
      explanation: 'Require $\\frac{480}{34 - 2h} < 20$. The speed is positive for these hours, so $480 < 20(34 - 2h)$, which gives $24 < 34 - 2h$ and $h < 5$, so the last such hour is $4$ (speed $26$, about $18.5$ seconds). $5$ is the boundary, where the download takes exactly $20$ seconds, which is not fewer than $20$. $24$ is the speed at that boundary, and $6$ comes from failing to reverse the inequality when dividing by $-2$, which gives $h > 5$ and points to hour $6$.'
    }
  ]
};
