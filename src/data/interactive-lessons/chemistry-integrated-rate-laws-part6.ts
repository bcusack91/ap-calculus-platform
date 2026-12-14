export const chemIntegratedRateLawsPart6Data = {
  topicSlug: 'integrated-rate-laws',
  sections: [
    {
      id: 'ir6-intro',
      type: 'text' as const,
      content: `# 🔧 Problem-Solving Workshop

**Part 6 of 7 — Mixed Order Identification and Calculations**

---

### Practice Makes Perfect

This workshop features multi-step problems that mirror the AP Chemistry exam format. Each problem requires you to combine concepts from previous parts and show your work clearly.

> 🔑 **Why this matters:** The AP Chemistry exam rewards students who can apply concepts to unfamiliar problems — structured practice is the best preparation.

---

### What You'll Master in Part 6
- Working through complete multi-step problems from start to finish
- Building problem-solving strategies you can apply on the AP exam
- Identifying which concepts to apply and in what order`
    },
    {
      id: 'ir6-strategy-review',
      type: 'text' as const,
      content: `
## 🛠️ Problem-Solving Flowchart

---

### Step 1: Identify the Order

| Method | How It Works | Result |
|--------|-------------|--------|
| **Graphical** | Plot [A], ln[A], and 1/[A] vs. $t$ | The **linear** plot reveals the order |
| **Successive half-lives** | Compare $t_{1/2}$ values | Equal = 1st order; unequal = not 1st order |
| **Initial rates** | Compare experiments (covered earlier) | Change [A], observe rate change |

---

### Step 2: Find $k$ from the Linear Plot

| Order | Linear Plot | Slope |
|-------|------------|-------|
| Zero | [A] vs. $t$ | $-k$ |
| First | $\\ln$[A] vs. $t$ | $-k$ |
| Second | $1/$[A] vs. $t$ | $+k$ |

---

### Step 3: Solve the Problem

Use the appropriate integrated rate law to find:
- Concentration at any time
- Time to reach a certain concentration
- Half-life ($t_{1/2} = 0.693/k$), for first-order reactions only

> ⚠️ **Always check the units of $k$** to confirm the order you identified. Wrong units = wrong order!
      `
    },
    {
      id: 'ir6-problem-1',
      type: 'input-boxes' as const,
      content: `
**Problem 1: Order Identification** 🧮

| $t$ (min) | $[A]$ (M) |
|----------|----------|
| 0 | 0.800 |
| 10 | 0.400 |
| 20 | 0.200 |
| 30 | 0.100 |

**1)** What is the order of the reaction? (enter 0, 1, or 2)

**2)** What is k? (in $\\text{min}^{-1}$, to 3 significant figures)

**3)** What is [A] at t = 50 min? (in M, to 3 significant figures)
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['1', '0.0693', '0.0250'],
        hint1: 'Check: $t_{1}/_{2}$ from 0.800→0.400 = 10 min. From 0.400→0.200 = 10 min. Constant → first-order.',
        hint2: 'k = $0.693/t_{1}/_{2}$ = 0.693/10 = 0.0693 $\\text{min}^{-1}$.',
        hint3: '[A] = 0.800 × $e^{-0.0693 \\times 50}$ = 0.800 × $e^{-3.465}$ = 0.800 × 0.0313 = 0.0250 M (50 min is exactly 5 half-lives).',
        explanation: '1) Constant half-lives (10 min each) → first-order. 2) k = 0.693/10 = 0.0693 $\\text{min}^{-1}$. 3) 50 min is exactly 5 half-lives, so [A] = $0.800 \\times (1/2)^{5}$ = 0.0250 M (the same as $0.800e^{-0.0693\\times 50}$).'
      }
    },
    {
      id: 'ir6-problem-2',
      type: 'multiple-choice' as const,
      content: `
**Problem 2: Data Table Analysis** 🎯

| $t$ (s) | $[B]$ (M) | $1/[B]$ |
|---------|----------|--------|
| 0 | 0.500 | 2.00 |
| 50 | 0.333 | 3.00 |
| 100 | 0.250 | 4.00 |
| 150 | 0.200 | 5.00 |
      `,
      exercise: {
        questions: [
          {
            question: 'What is the reaction order?',
            options: [
              'Zero',
              'First',
              'Second',
              'Cannot be determined'
            ],
            correctAnswer: 2,
            explanation: 'Δ(1/[B]) = 1.00 per 50 s, consistently → 1/[B] vs t is linear → second-order.'
          },
          {
            question: 'What is k?',
            options: [
              '0.020 M/s',
              '0.020 $\\text{s}^{-1}$',
              '0.020 $M^{-1}s^{-1}$',
              '0.020 $M^{-2}s^{-1}$'
            ],
            correctAnswer: 2,
            explanation: 'Slope = Δ(1/[B])/Δt = 1.00/50 = 0.020 $M^{-1}s^{-1}$. For second-order, slope = +k, and the units of k are $M^{-1}s^{-1}$. M/s belongs to zero-order, $\\text{s}^{-1}$ to first-order and $M^{-2}s^{-1}$ to third-order.'
          },
          {
            question: 'Using the integrated rate law, at what time will [B] reach 0.100 M?',
            options: [
              '232 s',
              '500 s',
              '400 s',
              '300 s'
            ],
            correctAnswer: 2,
            explanation: '1/[B] = kt + 1/[B]$ {}_{0}$, so 10.0 = 0.020t + 2.00, giving 0.020t = 8.00 and t = 400 s. Dividing 10.0 by k without subtracting 1/[B]$ {}_{0}$ gives 500 s, 232 s treats the reaction as first-order with a constant 100 s half-life, and 300 s is when [B] reaches 0.125 M.'
          }
        ]
      }
    },
    {
      id: 'ir6-problem-3',
      type: 'input-boxes' as const,
      content: `
**Problem 3: Working Backwards** 🧮

A first-order reaction has a half-life of 25.0 minutes. The initial concentration is 1.20 M.

**1)** What is k? (in $\\text{min}^{-1}$, to 3 significant figures)

**2)** What is [A] after 75.0 minutes? (in M, to 3 significant figures)

**3)** How long until [A] = 0.10 M? (in minutes, to 3 significant figures)
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['0.0277', '0.15', '89.7'],
        hint1: 'k = 0.693/25.0 = 0.0277 $\\text{min}^{-1}$.',
        hint2: '75 min = 3 half-lives. [A] = 1.20 × $(1/2)^{3}$ = 1.20/8 = 0.15 M.',
        hint3: 'ln(0.10/1.20) = −0.0277t. ln(0.0833) = −2.485 = −0.0277t. t = 89.7 min.',
        explanation: '1) k = 0.693/25.0 = 0.0277 $\\text{min}^{-1}$. 2) 75/25 = 3 half-lives: 1.20 × $(1/2)^{3}$ = 0.15 M. 3) t = −ln(0.10/1.20)/0.0277 = 2.485/0.0277 = 89.7 min.'
      }
    },
    {
      id: 'ir6-problem-4',
      type: 'dropdown-select' as const,
      content: `
**Problem 4: Conceptual Matching** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: 'A reaction whose rate is independent of [A] is',
            options: ['zero-order in A', 'first-order in A', 'second-order in A', 'undefined']
          },
          {
            label: 'A reaction where [A] decreases exponentially is',
            options: ['zero-order', 'first-order', 'second-order', 'all orders']
          },
          {
            label: 'A straight-line plot of 1/[A] vs t shows',
            options: ['zero-order kinetics', 'first-order kinetics', 'second-order kinetics', 'no kinetics']
          },
          {
            label: 'Successive half-lives of 50 s, 50 s and 50 s mean the order is',
            options: ['zero', 'first', 'second', 'third']
          }
        ],
        correctAnswers: ['zero-order in A', 'first-order', 'second-order kinetics', 'first'],
        hint1: 'Rate = k[A]$ {}^{0}$ = k, independent of [A].',
        hint2: 'Exponential decay: [A] = [A]$ {}_{0}e^{-kt}$ → first-order.',
        hint3: 'Only one order has a constant half-life.',
        explanation: 'Zero-order in A: rate independent of [A]. First-order: exponential decay. Linear 1/[A] vs t: second-order. Constant half-lives → first-order.'
      }
    },
    {
      id: 'ir6-challenge',
      type: 'input-boxes' as const,
      content: `
**Challenge Problem** 🧮

A certain reaction is second-order with $k = 0.10$ $M^{-1}s^{-1}$ and $[A]_0 = 2.0$ M.

**1)** What is [A] at t = 5.0 s? (in M, to 3 significant figures)

**2)** How long total until 87.5% of A has reacted? (in seconds, to 3 significant figures)

**3)** How many seconds does it take [A] to fall from 1.00 M to 0.500 M? (to 3 significant figures)
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['1.00', '35.0', '10.0'],
        hint1: '1/[A] = kt + 1/[A]$ {}_{0}$ = 0.10(5.0) + 1/2.0 = 0.50 + 0.50 = 1.00, so [A] = 1.00 M.',
        hint2: '87.5% reacted → 12.5% remains → [A] = 0.25 M. 1/[A] = kt + 1/[A]$ {}_{0}$. 1/0.25 = 0.10t + 1/2.0. 4.0 = 0.10t + 0.50. 0.10t = 3.5. t = 35.0 s.',
        hint3: '[A] = 0.500 M when 1/[A] = 2.00: 2.00 = 0.10t + 0.50, so t = 15.0 s. It reached 1.00 M at 5.0 s.',
        explanation: '1) 1/[A] = 0.10(5.0) + 0.50 = 1.00 → [A] = 1.00 M. 2) [A] = 0.25 M: 1/0.25 = 0.10t + 0.50 → 4.0 = 0.10t + 0.50 → t = 35.0 s. 3) [A] = 0.500 M at t = (2.00 − 0.50)/0.10 = 15.0 s, so falling from 1.00 M (at 5.0 s) to 0.500 M takes 15.0 − 5.0 = 10.0 s. The first halving took 5.0 s and the second took 10.0 s, which is why half-life is used only for first-order reactions.'
      }
    },
    {
      id: 'ir6-exit-quiz',
      type: 'multiple-choice' as const,
      content: `
**Part Check: Problem-Solving Workshop** ✅
      `,
      exercise: {
        questions: [
          {
            question: 'A reaction has [A]$ {}_{0}$ = 0.60 M. After 10 min, [A] = 0.40 M. After 20 min, [A] = 0.20 M. The reaction is:',
            options: [
              'Zero-order',
              'First-order',
              'Second-order',
              'Cannot determine with this data'
            ],
            correctAnswer: 0,
            explanation: 'Δ[A] = −0.20 per 10 min in both intervals → constant rate of change → zero-order.'
          },
          {
            question: 'For the same reaction, what is [A] at t = 30 min?',
            options: [
              '0.10 M',
              '0.05 M',
              '0.00 M',
              '0.13 M'
            ],
            correctAnswer: 2,
            explanation: 'Zero-order: [A] decreases by 0.20 per 10 min. At 30 min: 0.60 − 0.020(30) = 0.60 − 0.60 = 0.00 M. The reaction is complete.'
          }
        ]
      }
    }
  ]
}
