export const lessonData = {
  topicSlug: 'sat-exponents-radicals-advanced',
  sections: [
    {
      id: 'expr-adv-p1-intro',
      type: 'text' as const,
      content: `# Exponents & Radicals: The 700-800 Patterns

**Part 1 of 3 — The Archetypes Hard-Tier Items Are Built From**

Easy exponent questions ask you to simplify. Hard ones hide a **conversion step** in front of the simplification, then ask for a quantity you were never solving for. Seven archetypes cover nearly the entire hard bank.

### Archetype 1: Force a Common Base

Every equation with unequal bases — $4$ and $8$, $9$ and $27$ and $81$, $\\frac{1}{2}$ and $4$ — is really one base in disguise. Rewrite both sides as powers of the smallest base, then **equal bases force equal exponents**.

$4^{2x+1} = 8^{x+2} \\;\\Rightarrow\\; 2^{4x+2} = 2^{3x+6} \\;\\Rightarrow\\; 4x + 2 = 3x + 6 \\;\\Rightarrow\\; x = 4$

Two conversion errors are planted every time: converting **neither** side (setting $2x+1 = x+2$, which gives $1$) and converting **only one** side ($4x + 2 = x + 2$, which gives $0$). Both produce a clean-looking integer that sits in the choices.

### Common Base Example 2: Three Bases at Once

**If $9^{x} \\cdot 27^{x+1} = 81^{3}$, what is the value of $x$?**

| Step | Work |
|------|------|
| Everything in base $3$ | $3^{2x} \\cdot 3^{3x+3} = 3^{12}$ |
| Multiplying adds exponents | $3^{5x+3} = 3^{12}$ |
| Equal exponents | $5x + 3 = 12$ → $x = \\frac{9}{5}$ |

**Planted choices:** $9$ (that is $5x$, one division short), $\\frac{12}{5}$ (the $+3$ dropped), and $\\frac{4}{5}$ (from writing $81^{3}$ as $3^{4+3}$ instead of $3^{4 \\cdot 3}$).

### Common Base Example 3: A Reciprocal Base, and a Different Question

**If $\\left(\\frac{1}{2}\\right)^{3x} = 4^{x-5}$, what is the value of $4^{x-5}$?**

| Step | Work |
|------|------|
| A reciprocal is a negative exponent | $2^{-3x} = 2^{2x-10}$ |
| Equal exponents | $-3x = 2x - 10$ → $x = 2$ |
| Answer the question | $4^{2-5} = 4^{-3} = \\frac{1}{64}$ |

**Planted choices:** $2$ (that is $x$), $64$ (the negative exponent dropped), and $\\frac{1}{16}$ (one power short).

### Common Base Example 4: A Quadratic Hiding in the Exponent

**The equation $2^{x^{2}} = 2^{3x} \\cdot 2^{10}$ has two real solutions. What is the positive difference between them?**

| Step | Work |
|------|------|
| Right side: add exponents | $2^{3x+10}$ |
| Equal exponents | $x^{2} = 3x + 10$ → $x^{2} - 3x - 10 = 0$ |
| Factor | $(x - 5)(x + 2) = 0$ → $x = 5$ or $x = -2$ |
| Positive difference | $5 - (-2) = 7$ |

**Planted choices:** $3$ (the sum of the solutions), $5$ (the larger solution), and $10$ (the size of their product).

### Archetype 2: Factor Out the Common Power

When powers are **added or subtracted**, you cannot combine exponents — you factor.

**If $5^{x+1} - 5^{x} = 100$, what is the value of $5^{x+2}$?**

| Step | Work |
|------|------|
| Factor out $5^{x}$ | $5^{x}(5 - 1) = 4 \\cdot 5^{x} = 100$ |
| Solve for the power | $5^{x} = 25$ |
| Answer the question | $5^{x+2} = 25 \\cdot 25 = 625$ |

**Planted choices:** $25$ (that is $5^{x}$), $2$ (that is $x$), and $125$ (that is $5^{x+1}$).

### Factoring Example 2: "The Same for Every $n$"

**For any integer $n$, what is the value of $\\frac{3^{n+2} + 3^{n}}{3^{n-1}}$?**

| Step | Work |
|------|------|
| Factor the top | $3^{n}(9 + 1) = 10 \\cdot 3^{n}$ |
| Rewrite the bottom | $3^{n-1} = \\frac{3^{n}}{3}$ |
| Divide | $10 \\cdot 3 = 30$ |

**Planted choices:** $10$ (the factor of $3$ from the bottom forgotten) and $27$ (from $3^{n+2} \\div 3^{n-1}$ alone). Any expression that is the same for every $n$ is a factor-and-cancel item.`
    },
    {
      id: 'expr-adv-p1-q1',
      type: 'quiz' as const,
      question: 'If $8^{3x-2} = 16^{x+3}$, what is the value of $x$?',
      options: [
        '$\\frac{5}{2}$',
        '$\\frac{9}{8}$',
        '$\\frac{18}{5}$',
        '$18$'
      ],
      correctAnswer: 2,
      explanation: 'Convert to base $2$: $8^{3x-2} = 2^{9x-6}$ and $16^{x+3} = 2^{4x+12}$. Equal bases force $9x - 6 = 4x + 12$, so $5x = 18$ and $x = \\frac{18}{5}$. The distractors: $\\frac{5}{2}$ comes from skipping the conversion entirely and setting $3x - 2 = x + 3$; $\\frac{9}{8}$ converts only the left side ($9x - 6 = x + 3$); and $18$ is the value of $5x$, the intermediate result one division short of the answer.'
    },
    {
      id: 'expr-adv-p1-q2',
      type: 'quiz' as const,
      question: 'If $2^{x+2} + 2^{x} = 80$, what is the value of $2^{x+3}$?',
      options: [
        '$4$',
        '$16$',
        '$64$',
        '$128$'
      ],
      correctAnswer: 3,
      explanation: 'Factor the common power: $2^{x+2} + 2^{x} = 2^{x}(4 + 1) = 5 \\cdot 2^{x} = 80$, so $2^{x} = 16$ and $x = 4$. The question asks for $2^{x+3} = 2^{7} = 128$. The distractors are the three values you pass through on the way: $4$ is $x$ itself, $16$ is $2^{x}$, and $64$ is $2^{x+2}$ — one power short of what was requested.'
    },
    {
      id: 'expr-adv-p1-arch3',
      type: 'text' as const,
      content: `### Archetype 3: Rational Exponents Are Scaling Rules

A statement like "$R$ is proportional to $M^{3/4}$" is not a formula to memorize — it is an instruction for what happens when the input is multiplied. **The exponent goes on the factor.**

If $M$ is multiplied by $16$, then $R$ is multiplied by $16^{3/4} = (\\sqrt[4]{16})^{3} = 8$. If $M$ is multiplied by $5$, then $R$ is multiplied by $5^{3/4}$, and nothing simplifies.

The signature trap is the **inverted exponent**: $5^{4/3}$ offered next to $5^{3/4}$. Read the exponent, then read it again.

### Scaling Example 2: Find the Constant, Then Use It

**A quantity $P$ varies with a width $w$ according to $P = kw^{3/2}$ for a constant $k$. When $w = 9$, $P = 54$. What is $P$ when $w = 25$?**

| Step | Work |
|------|------|
| Evaluate the power | $9^{3/2} = (\\sqrt{9})^{3} = 27$ |
| Find $k$ | $27k = 54$ → $k = 2$ |
| New input | $25^{3/2} = (\\sqrt{25})^{3} = 125$ |
| Answer | $P = 2(125) = 250$ |

**Planted choices:** $2$ (that is $k$), $150$ (treating $P$ as directly proportional: $54 \\cdot \\frac{25}{9}$), and $90$ (using the exponent $\\frac{1}{2}$: $54 \\cdot \\frac{5}{3}$).

### Scaling Example 3: A Negative Fractional Exponent

**For positive $a$ and $b$, $a^{2/3}b^{-1/2} = 12$ and $a = 27$. What is the value of $b$?**

| Step | Work |
|------|------|
| Substitute | $27^{2/3} = 9$, so $9b^{-1/2} = 12$ |
| Isolate | $b^{-1/2} = \\frac{4}{3}$ |
| Negative exponent means reciprocal | $b^{1/2} = \\frac{3}{4}$ |
| Square | $b = \\frac{9}{16}$ |

**Planted choices:** $\\frac{16}{9}$ (the negative sign ignored), $\\frac{3}{4}$ and $\\frac{4}{3}$ (the values on the way).

### Scaling Example 4: A System With Powers

**For positive numbers $x$ and $y$, $x^{3} = 5y$ and $y = 20x$. What is the value of $y$?**

| Step | Work |
|------|------|
| Substitute | $x^{3} = 5(20x) = 100x$ |
| Divide by $x$ (positive, so allowed) | $x^{2} = 100$ → $x = 10$ |
| Answer the question | $y = 20(10) = 200$ |

**Planted choices:** $10$ (that is $x$) and $100$ (that is $x^{2}$).`
    },
    {
      id: 'expr-adv-p1-q3',
      type: 'quiz' as const,
      question: 'For a certain species of tree, the mass $M$ of the trunk is proportional to $h^{5/2}$, where $h$ is the tree’s height. If two trees have the same shape and one is $4$ times as tall as the other, the mass of the taller trunk is how many times the mass of the shorter?',
      options: [
        '$32$',
        '$4^{2/5}$',
        '$10$',
        '$1024$'
      ],
      correctAnswer: 0,
      explanation: 'Write $M = kh^{5/2}$. Replacing $h$ with $4h$ gives $k(4h)^{5/2} = 4^{5/2} \\cdot kh^{5/2}$, and $4^{5/2} = (\\sqrt{4})^{5} = 2^{5} = 32$. The distractors: $4^{2/5} \\approx 1.74$ inverts the exponent, the single most common rational-exponent error. $10$ multiplies $4$ by $\\frac{5}{2}$ instead of raising to it. $1024 = 4^{5}$ applies the power but ignores the square root in the denominator of the exponent.'
    },
    {
      id: 'expr-adv-p1-q3b',
      type: 'quiz' as const,
      question: 'The time $T$, in minutes, that a kiln needs to fire a clay block varies with the block’s mass $m$, in kilograms, according to $T = km^{2/3}$ for a constant $k$. A block of mass $8$ kilograms needs $12$ minutes. How many minutes does a block of mass $216$ kilograms need?',
      options: [
        '$36$',
        '$54$',
        '$108$',
        '$324$'
      ],
      correctAnswer: 2,
      explanation: 'Since $8^{2/3} = (\\sqrt[3]{8})^{2} = 4$, the first block gives $4k = 12$, so $k = 3$. Then $216^{2/3} = (\\sqrt[3]{216})^{2} = 6^{2} = 36$, and $T = 3(36) = 108$. Stopping at $216^{2/3} = 36$ without multiplying by $k$ gives $36$; finding $k$ as $12 \\div 8$ gives $54$; and treating $T$ as directly proportional to $m$ gives $12 \\cdot 27 = 324$.'
    },
    {
      id: 'expr-adv-p1-arch45',
      type: 'text' as const,
      content: `### Archetype 4: Radical Equations Manufacture Fake Solutions

Squaring both sides is not a reversible step. It can create solutions the original equation never had.

**What is the sum of all values of $x$ that satisfy $\\sqrt{3x + 10} = x - 6$?**

| Step | Work |
|------|------|
| Square both sides | $3x + 10 = x^{2} - 12x + 36$ |
| Standard form | $x^{2} - 15x + 26 = 0$ → $(x - 2)(x - 13) = 0$ |
| Check $x = 13$ | $\\sqrt{49} = 7$ and $13 - 6 = 7$: valid |
| Check $x = 2$ | $\\sqrt{16} = 4$ but $2 - 6 = -4$: extraneous |
| Sum of the solutions | $13$ |

**A principal square root is never negative.** The design is deliberate: the answer for "never checked" ($2 + 13 = 15$) is a different choice from the answer for "checked" ($13$). You cannot skip the check and get lucky.

### Radical Example 2: Two Radicals

**If $\\sqrt{x + 16} - \\sqrt{x} = 2$, what is the value of $\\sqrt{x + 16}$?**

| Step | Work |
|------|------|
| Isolate one radical | $\\sqrt{x + 16} = 2 + \\sqrt{x}$ |
| Square | $x + 16 = 4 + 4\\sqrt{x} + x$ |
| Simplify | $12 = 4\\sqrt{x}$ → $\\sqrt{x} = 3$ → $x = 9$ |
| Answer the question | $\\sqrt{9 + 16} = 5$ |

**Planted choices:** $3$ (that is $\\sqrt{x}$), $9$ (that is $x$), and $25$ (that is $x + 16$).

### Radical Example 3: A Square-Root Model and "How Many More"

**A car's speed $v$, in miles per hour, and its skid length $d$, in feet, are related by $v = 3\\sqrt{2d}$. At one speed the skid length is $50$ feet. At three times that speed, how many MORE feet does the car skid?**

| Step | Work |
|------|------|
| Original speed | $v = 3\\sqrt{100} = 30$ |
| Three times the speed | $90 = 3\\sqrt{2d}$ → $\\sqrt{2d} = 30$ → $d = 450$ |
| How many MORE feet | $450 - 50 = 400$ |

**Planted choices:** $450$ (the new skid length), $150$ (assuming the length triples with the speed), and $100$ (assuming it doubles). Tripling the speed multiplies the length by $9$.

### Archetype 5: Simplify With Fractional and Negative Exponents

**For positive $a$ and $b$, which expression is equivalent to $\\left(\\frac{125a^{-9}}{64b^{6}}\\right)^{-2/3}$?**

| Step | Work |
|------|------|
| A negative outer exponent flips the fraction | $\\left(\\frac{64b^{6}}{125a^{-9}}\\right)^{2/3}$ |
| Move the negative power across the bar | $\\left(\\frac{64a^{9}b^{6}}{125}\\right)^{2/3}$ |
| Apply $\\frac{2}{3}$ to the numbers | $64^{2/3} = 16$ and $125^{2/3} = 25$ |
| Apply it to the variables | $a^{6}$ and $b^{4}$ |
| Result | $\\frac{16a^{6}b^{4}}{25}$ |

**Planted choices:** $\\frac{25a^{6}b^{4}}{16}$ (never flipped), $\\frac{16b^{4}}{25a^{6}}$ (the $a$ left on the wrong side), and $\\frac{4a^{6}b^{4}}{5}$ (the cube root taken but not squared).

### Simplifying Example 2: Dividing by a Negative Power

**For $x > 0$, simplify $\\frac{\\left(9x^{4}\\right)^{3/2}}{\\left(8x^{-3}\\right)^{1/3}}$.**

| Step | Work |
|------|------|
| Top | $9^{3/2}x^{6} = 27x^{6}$ |
| Bottom | $8^{1/3}x^{-1} = 2x^{-1}$ |
| Divide: subtracting a negative ADDS | $\\frac{27}{2}x^{6-(-1)} = \\frac{27}{2}x^{7}$ |

**Planted choices:** $\\frac{27}{2}x^{5}$ (the exponents subtracted as $6 - 1$) and $27x^{7}$ (the coefficient never divided).

### Simplifying Example 3: Roots of Different Kinds, Nested

**For $\\sqrt{5\\sqrt[3]{5\\sqrt{5}}} = 5^{k}$, what is the value of $k$?**

| Layer | Work |
|-------|------|
| Innermost | $\\sqrt{5} = 5^{1/2}$ |
| Times $5$, then cube root | $5^{3/2}$ → $5^{1/2}$ |
| Times $5$, then square root | $5^{3/2}$ → $5^{3/4}$ |

So $k = \\frac{3}{4}$. Work from the inside out, one layer at a time: multiply by the base (add $1$ to the exponent), then apply the root (divide the exponent by the index). **Planted choices:** $\\frac{3}{2}$ and $\\frac{1}{2}$, the exponents from the middle layers.

### Simplifying Example 4: A Cube Root With Variables

**For positive $x$ and $y$, write $\\sqrt[3]{250x^{8}y^{5}}$ in simplest radical form.**

| Step | Work |
|------|------|
| Split off perfect cubes | $250 = 125 \\cdot 2$, $x^{8} = x^{6} \\cdot x^{2}$, $y^{5} = y^{3} \\cdot y^{2}$ |
| Take them out | $5x^{2}y$ |
| Result | $5x^{2}y\\sqrt[3]{2x^{2}y^{2}}$ |

**Planted choices:** the form that takes $x^{4}$ or $y^{2}$ outside (treating the index as $2$), and the form that splits $250$ as $25 \\cdot 10$.`
    },
    {
      id: 'expr-adv-p1-arch45-q1',
      type: 'quiz' as const,
      question: 'If $\\sqrt{2x + 15} = -x$, what is the value of $x$?',
      options: [
        '$5$',
        '$-5$',
        '$3$',
        '$-3$'
      ],
      correctAnswer: 3,
      explanation: 'Squaring gives $2x + 15 = x^{2}$, so $x^{2} - 2x - 15 = 0$ and $(x - 5)(x + 3) = 0$, with candidates $5$ and $-3$. Check each in the original equation: at $x = -3$, $\\sqrt{9} = 3$ and $-(-3) = 3$, valid; at $x = 5$, $\\sqrt{25} = 5$ but $-x = -5$, so $5$ is extraneous. Throwing out the negative candidate without checking leaves $5$, and factoring with the signs reversed gives $3$ and $-5$, neither of which satisfies the equation.'
    },
    {
      id: 'expr-adv-p1-arch45-q2',
      type: 'quiz' as const,
      question: 'For $\\sqrt[3]{7\\sqrt{7\\sqrt[3]{7}}} = 7^{k}$, what is the value of $k$?',
      options: [
        '$\\frac{2}{3}$',
        '$\\frac{5}{9}$',
        '$\\frac{5}{3}$',
        '$\\frac{1}{18}$'
      ],
      correctAnswer: 1,
      explanation: 'Work from the inside out. The innermost root is $7^{1/3}$; times $7$ is $7^{4/3}$, and the square root makes it $7^{2/3}$; times $7$ is $7^{5/3}$, and the cube root makes it $7^{5/9}$, so $k = \\frac{5}{9}$. The values $\\frac{2}{3}$ and $\\frac{5}{3}$ are exponents from the layers on the way, and $\\frac{1}{18}$ multiplies $\\frac{1}{3} \\cdot \\frac{1}{2} \\cdot \\frac{1}{3}$ while ignoring the factor of $7$ under each root.'
    },
    {
      id: 'expr-adv-p1-arch67',
      type: 'text' as const,
      content: `### Archetype 6: Conjugates and the Clean Collapse

**Which expression is equivalent to $\\frac{10}{\\sqrt{7} + \\sqrt{2}}$?**

| Step | Work |
|------|------|
| Multiply top and bottom by the conjugate | $\\frac{10(\\sqrt{7} - \\sqrt{2})}{(\\sqrt{7} + \\sqrt{2})(\\sqrt{7} - \\sqrt{2})}$ |
| The bottom becomes an integer | $7 - 2 = 5$ |
| Divide the WHOLE top | $2\\sqrt{7} - 2\\sqrt{2}$ |

**Planted choices:** $10\\sqrt{7} - 10\\sqrt{2}$ (never divided by $5$), the version over $9$ (adding $7 + 2$), and $2\\sqrt{7} + 2\\sqrt{2}$ (multiplying by the same expression, not the conjugate).

### Conjugate Example 2: Built to Cancel

**What is the value of $\\frac{1}{\\sqrt{10} - 3} - \\frac{1}{\\sqrt{10} + 3}$?**

| Step | Work |
|------|------|
| First fraction | $\\frac{\\sqrt{10} + 3}{10 - 9} = \\sqrt{10} + 3$ |
| Second fraction | $\\frac{\\sqrt{10} - 3}{10 - 9} = \\sqrt{10} - 3$ |
| Subtract | $(\\sqrt{10} + 3) - (\\sqrt{10} - 3) = 6$ |

**Planted choices:** $0$ (assuming the two fractions are equal), $2\\sqrt{10}$ (adding instead of subtracting), and $-6$ (subtracting in the wrong order).

### Conjugate Example 3: Simplify First, Then Divide

**What is the value of $\\frac{\\sqrt{75} + \\sqrt{27}}{\\sqrt{3}}$?**

| Step | Work |
|------|------|
| Simplify each radical | $5\\sqrt{3} + 3\\sqrt{3} = 8\\sqrt{3}$ |
| Divide | $8$ |

**Planted choices:** $\\sqrt{34}$, from the illegal step $\\sqrt{75} + \\sqrt{27} = \\sqrt{102}$, and $34$, the same error with the radical dropped.

### Radicals in Geometry

A square with side $s$ has diagonal $s\\sqrt{2}$. **The diagonal of a square is $10$ centimeters. What is its perimeter?**

| Step | Work |
|------|------|
| Side | $s\\sqrt{2} = 10$ → $s = \\frac{10}{\\sqrt{2}} = 5\\sqrt{2}$ |
| Perimeter | $4s = 20\\sqrt{2}$ centimeters |

**Planted choices:** $5\\sqrt{2}$ (the side), $50$ (the area, $s^{2}$), and $40$ (treating $10$ as the side).

### Archetype 7: Scientific Notation With a Unit Step

Every scientific-notation hard item needs a unit conversion, and the answer in the OTHER unit is always a choice. Do the conversion first, on its own line.

**A canal carries $9.0 \\times 10^{11}$ liters of water per day at a constant rate. Which is closest to the rate in liters per SECOND?**

| Step | Work |
|------|------|
| Units first | $1$ day $= 24 \\times 3600 = 8.64 \\times 10^{4}$ seconds |
| Divide | $\\frac{9.0 \\times 10^{11}}{8.64 \\times 10^{4}} \\approx 1.04 \\times 10^{7}$ |

**Planted choices:** $6.25 \\times 10^{8}$ (per minute), $3.75 \\times 10^{10}$ (per hour), and $1.04 \\times 10^{8}$ (the right digits with the exponent off by one).

### Unit-Step Example 2: How Many Fit

**One virus particle has a mass of $2 \\times 10^{-15}$ grams. About how many particles have a combined mass of $5$ milligrams?**

| Step | Work |
|------|------|
| Same units | $5$ milligrams $= 5 \\times 10^{-3}$ grams |
| Divide | $\\frac{5 \\times 10^{-3}}{2 \\times 10^{-15}} = 2.5 \\times 10^{12}$ |

**Planted choices:** $2.5 \\times 10^{15}$ (no conversion) and $2.5 \\times 10^{18}$ (converted in the wrong direction).

### Unit-Step Example 3: Two Conversions

**Sound travels about $3.4 \\times 10^{2}$ meters per second in air. About how far does it travel in one hour, in KILOMETERS?**

| Step | Work |
|------|------|
| Seconds in an hour | $3.6 \\times 10^{3}$ |
| Distance in meters | $3.4 \\times 10^{2} \\times 3.6 \\times 10^{3} = 1.224 \\times 10^{6}$ |
| Meters to kilometers | $1.224 \\times 10^{3}$ kilometers |

**Planted choices:** $1.224 \\times 10^{6}$ (left in meters) and $2.04 \\times 10^{1}$ (one minute instead of one hour).

### The Question Behind the Question

Look at what the examples above actually ask for: not $x$, but $4^{x-5}$. Not $x$, but $y$. Not $x$, but $5^{x+2}$. Not the new skid length, but how many **more** feet. In every case the value you naturally produce first is a wrong answer choice. Circle the requested quantity before you start.`
    },
    {
      id: 'expr-adv-p1-arch67-q1',
      type: 'quiz' as const,
      question: 'Which expression is equivalent to $\\frac{\\sqrt{6} + \\sqrt{2}}{\\sqrt{6} - \\sqrt{2}}$?',
      options: [
        '$2 + \\sqrt{3}$',
        '$2 - \\sqrt{3}$',
        '$8 + 4\\sqrt{3}$',
        '$2 + 4\\sqrt{3}$'
      ],
      correctAnswer: 0,
      explanation: 'Multiply top and bottom by the conjugate $\\sqrt{6} + \\sqrt{2}$. The bottom becomes $6 - 2 = 4$ and the top becomes $(\\sqrt{6} + \\sqrt{2})^{2} = 6 + 2\\sqrt{12} + 2 = 8 + 4\\sqrt{3}$, so the result is $\\frac{8 + 4\\sqrt{3}}{4} = 2 + \\sqrt{3}$. Leaving the top undivided gives $8 + 4\\sqrt{3}$, dividing only the $8$ by $4$ gives $2 + 4\\sqrt{3}$, and a sign error on the middle term of the square gives $2 - \\sqrt{3}$.'
    },
    {
      id: 'expr-adv-p1-arch67-q2',
      type: 'quiz' as const,
      question: 'A glacier moves at a constant $2.5 \\times 10^{-6}$ meters per second. How far does it move in one day, in CENTIMETERS?',
      options: [
        '$2.16 \\times 10^{-1}$',
        '$9.0 \\times 10^{-1}$',
        '$2.16 \\times 10^{1}$',
        '$2.16 \\times 10^{-3}$'
      ],
      correctAnswer: 2,
      explanation: 'One day is $8.64 \\times 10^{4}$ seconds, so the distance is $2.5 \\times 10^{-6} \\times 8.64 \\times 10^{4} = 21.6 \\times 10^{-2} = 2.16 \\times 10^{-1}$ meters. Each meter is $10^{2}$ centimeters, giving $2.16 \\times 10^{1}$ centimeters. Leaving the answer in meters gives $2.16 \\times 10^{-1}$, dividing by $10^{2}$ instead of multiplying gives $2.16 \\times 10^{-3}$, and using one hour instead of one day gives $9.0 \\times 10^{-1}$.'
    }
  ]
};
