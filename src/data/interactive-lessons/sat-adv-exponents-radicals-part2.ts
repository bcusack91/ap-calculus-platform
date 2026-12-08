export const lessonData = {
  topicSlug: 'sat-exponents-radicals-advanced',
  sections: [
    {
      id: 'expr-adv-p2-traps',
      type: 'text' as const,
      content: `# Exponents & Radicals: Traps & Speed

**Part 2 of 3 — Distractor Autopsy and Faster Routes**

Hard-tier exponent items are graded on a single skill: **not stopping early, and not stopping late**. Here are the five distractor species, in the order they appear most often.

### Species 1: The Intermediate Value

The most common wrong answer in this entire topic is a number that is genuinely correct — just not the one asked for.

- Solve $9^{x} \\cdot 27^{x+1} = 81^{3}$ and you get $5x = 9$. Both $9$ and $\\frac{9}{5}$ are choices.
- Solve $x^{3} = 5y$ with $y = 20x$ and you get $x = 10$. The question asks for $y = 200$.
- Solve $\\sqrt{x+16} - \\sqrt{x} = 2$ and you get $\\sqrt{x} = 3$, then $x = 9$, then $x + 16 = 25$. **All three** are choices; the answer is $\\sqrt{x+16} = 5$.
- Find $k = 2$ in $P = kw^{3/2}$, and $2$ is a choice.

**Countermeasure:** before you compute anything, underline the requested expression and write it at the top of your scratch space. Then the last line of your work has to match that symbol, not just be a number.

### Species 2: The Unit Trap in Scientific Notation

Every scientific-notation hard item plants the *other* unit as an answer.

- Per day $\\rightarrow$ per second: the per-**minute** and per-**hour** answers are both choices.
- Meters $\\rightarrow$ kilometers: the correct number of **meters** is a choice.
- Milligrams or kilograms $\\rightarrow$ grams: the answer that skipped the power of ten is a choice.

**Countermeasure:** do the unit conversion FIRST, in a separate line, before you touch the leading numbers. $1$ day $= 8.64 \\times 10^{4}$ s. $1$ hour $= 3.6 \\times 10^{3}$ s. $1$ kg $= 10^{3}$ g. Write it down, then divide.

### Species 3: The Dropped Negative

$b^{-1/2} = \\frac{4}{3}$ does **not** give $b = \\frac{16}{9}$. The negative exponent means a reciprocal: $b^{1/2} = \\frac{3}{4}$, so $b = \\frac{9}{16}$. Both will be offered, as will the intermediates $\\frac{4}{3}$ and $\\frac{3}{4}$.

### Species 4: The Kept Extraneous Root

Whenever a radical equation asks for the **sum** of the solutions, the sum-of-all-candidates is a choice and the sum-of-valid-ones is the answer. Check every candidate in the ORIGINAL equation.

### Species 5: The Illegal Radical Move

$\\sqrt{75} + \\sqrt{27} \\neq \\sqrt{102}$. Radicals add only after they are simplified to a **common radicand**: $5\\sqrt{3} + 3\\sqrt{3} = 8\\sqrt{3}$. The $\\sqrt{102}$ route and its follow-on both appear as choices, so students who make the error still find a home for their answer.`
    },
    {
      id: 'expr-adv-p2-traps-q1',
      type: 'quiz' as const,
      question: 'For positive numbers $p$ and $q$, $p^{3/2}q^{-1/2} = 20$ and $p = 4$. What is the value of $q$?',
      options: [
        '$\\frac{25}{4}$',
        '$\\frac{4}{25}$',
        '$\\frac{5}{2}$',
        '$\\frac{2}{5}$'
      ],
      correctAnswer: 1,
      explanation: 'Since $4^{3/2} = (\\sqrt{4})^{3} = 8$, the equation is $8q^{-1/2} = 20$, so $q^{-1/2} = \\frac{5}{2}$. The negative exponent means a reciprocal: $q^{1/2} = \\frac{2}{5}$, and squaring gives $q = \\frac{4}{25}$. Dropping the negative sign and squaring $\\frac{5}{2}$ gives $\\frac{25}{4}$; the values $\\frac{5}{2}$ and $\\frac{2}{5}$ are steps on the way, not $q$.'
    },
    {
      id: 'expr-adv-p2-traps-q2',
      type: 'quiz' as const,
      question: 'What is the value of $\\left(\\sqrt{45} + \\sqrt{20}\\right)^{2}$?',
      options: [
        '$25$',
        '$65$',
        '$95$',
        '$125$'
      ],
      correctAnswer: 3,
      explanation: 'Simplify to a common radicand first: $\\sqrt{45} + \\sqrt{20} = 3\\sqrt{5} + 2\\sqrt{5} = 5\\sqrt{5}$, and $(5\\sqrt{5})^{2} = 25 \\cdot 5 = 125$. Adding the radicands to get $\\sqrt{65}$ and then squaring gives $65$, the illegal radical move. Squaring only the $5$ in $5\\sqrt{5}$ gives $25$, and expanding with the middle term $\\sqrt{900} = 30$ counted once instead of twice gives $95$.'
    },
    {
      id: 'expr-adv-p2-speed',
      type: 'text' as const,
      content: `### Speed Techniques

**Convert every radical to a rational exponent immediately.** $\\frac{\\sqrt[4]{x^{3}} \\cdot \\sqrt{x}}{\\sqrt[8]{x}}$ looks like a puzzle and is actually $\\frac{3}{4} + \\frac{1}{2} - \\frac{1}{8} = \\frac{9}{8}$ — one common denominator and you are done. Never manipulate radical signs when exponents will do the work.

**Work nested radicals from the inside out, one layer at a time.** Each layer is "multiply by the base (add $1$ to the exponent), then apply the root (divide by the index)." The exponents from the middle layers are all planted as answers, so count your layers.

**Conjugates: the denominator becomes an integer, always.** $(\\sqrt{a} - b)(\\sqrt{a} + b) = a - b^{2}$. After multiplying, the most-missed step is dividing the *whole* numerator by that integer — the un-divided numerator is a standing distractor.

**Look for the collapse.** Expressions like $\\frac{1}{\\sqrt{10}-3} - \\frac{1}{\\sqrt{10}+3}$ are built so the radicals cancel and an integer falls out. If your answer to a "what is the value of" item still has a radical in it, re-check: these items usually resolve cleanly.

**Recognize $a^{2} - b^{2}$ in exponent form.** $\\frac{4^{x} - 1}{2^{x} - 1} = \\frac{(2^{x})^{2} - 1}{2^{x} - 1} = 2^{x} + 1$. Factoring beats solving.

**Desmos note:** for a single-variable exponential equation, graph both sides and read the intersection — but only *after* you have identified what the question asks for. Desmos gives you $x$; the item usually wants an expression such as $4^{x-5}$.`
    },
    {
      id: 'expr-adv-p2-q1',
      type: 'quiz' as const,
      question: 'What is the sum of all values of $x$ that satisfy $\\sqrt{5x + 11} = x + 1$?',
      options: [
        '$3$',
        '$5$',
        '$-2$',
        '$6$'
      ],
      correctAnswer: 1,
      explanation: 'Squaring gives $5x + 11 = x^{2} + 2x + 1$, so $x^{2} - 3x - 10 = 0$ and $(x-5)(x+2) = 0$, with candidates $x = 5$ and $x = -2$. Check in the ORIGINAL equation: at $x = 5$, $\\sqrt{36} = 6$ and $5 + 1 = 6$, valid; at $x = -2$, $\\sqrt{1} = 1$ but $-2 + 1 = -1$, so it is extraneous. The only solution is $5$, so the sum is $5$. The distractors: $3$ is the sum of BOTH candidates — the answer of someone who never checked. $-2$ is the extraneous root alone. $6$ is the common value of both sides at $x = 5$, not a solution.'
    },
    {
      id: 'expr-adv-p2-q2',
      type: 'quiz' as const,
      question: 'For positive $x$ and $y$, which of the following is equivalent to $\\left(\\frac{16x^{8}}{81y^{-4}}\\right)^{-3/4}$?',
      options: [
        '$\\frac{27}{8x^{6}y^{3}}$',
        '$\\frac{8x^{6}y^{3}}{27}$',
        '$\\frac{27y^{3}}{8x^{6}}$',
        '$\\frac{3}{2x^{2}y}$'
      ],
      correctAnswer: 0,
      explanation: 'The negative outer exponent flips the fraction first: $\\left(\\frac{81y^{-4}}{16x^{8}}\\right)^{3/4} = \\left(\\frac{81}{16x^{8}y^{4}}\\right)^{3/4}$, since $y^{-4}$ in the numerator moves down as $y^{4}$. Now $81^{3/4} = 27$, $16^{3/4} = 8$, $(x^{8})^{3/4} = x^{6}$, and $(y^{4})^{3/4} = y^{3}$, giving $\\frac{27}{8x^{6}y^{3}}$. The distractors: $\\frac{8x^{6}y^{3}}{27}$ applies the exponent correctly but never flips for the negative sign. $\\frac{27y^{3}}{8x^{6}}$ flips but leaves $y$ on the wrong side of the bar. $\\frac{3}{2x^{2}y}$ uses $81^{1/4} = 3$ and $16^{1/4} = 2$, taking the fourth root but dropping the cube.'
    },
    {
      id: 'expr-adv-p2-q3',
      type: 'quiz' as const,
      question: 'A single bacterium has a mass of $4 \\times 10^{-13}$ grams. Asked how many such bacteria have a combined mass of $2$ kilograms, a student computes $2 \\div \\left(4 \\times 10^{-13}\\right) = 5 \\times 10^{12}$. Which change to the student\'s work gives the correct count?',
      options: [
        'Replace the $2$ with $2 \\times 10^{-3}$ before dividing.',
        'Replace the $2$ with $2 \\times 10^{3}$ before dividing.',
        'Multiply $2$ by $4 \\times 10^{-13}$ instead of dividing.',
        'Replace the $10^{-13}$ with $10^{13}$ before dividing.'
      ],
      correctAnswer: 1,
      explanation: 'The bacterium’s mass is in GRAMS but the target mass is in KILOGRAMS, so the division mixes units. Convert first: one kilogram is $10^{3}$ grams, so $2$ kg $= 2 \\times 10^{3}$ g, and $\\frac{2 \\times 10^{3}}{4 \\times 10^{-13}} = 0.5 \\times 10^{16} = 5 \\times 10^{15}$ bacteria. The traps: using $2 \\times 10^{-3}$ converts in the wrong direction (grams to kilograms), giving only $5 \\times 10^{9}$; a larger unit must become MORE of the smaller unit. Multiplying gives $8 \\times 10^{-13}$, which is the mass of two bacteria, not a count. Changing $10^{-13}$ to $10^{13}$ misreads the tiny mass as a huge one and gives $5 \\times 10^{-14}$, a count smaller than one.'
    }
  ]
};
