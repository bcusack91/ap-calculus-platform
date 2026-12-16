export const actExpRootPart2Data = {
  topicSlug: 'act-exponents-roots-act',
  sections: [
    {
      id: 'exr2-roots',
      type: 'text' as const,
      content: `# Exponents, Roots & Scientific Notation

**Part 2 of 3 — Roots and Fractional Exponents**

A **square root** undoes squaring: $\\sqrt{49} = 7$ because $7^2 = 49$. The symbol $\\sqrt{\\ }$ means the non-negative root only. A **cube root** undoes cubing: $\\sqrt[3]{64} = 4$ and $\\sqrt[3]{-8} = -2$. Know the squares up to $15^2$ and the cubes up to $5^3$.

### Simplifying a radical

Pull out the largest perfect-square factor: $\\sqrt{72} = \\sqrt{36} \\cdot \\sqrt{2} = 6\\sqrt{2}$. If a square factor is still inside, keep going.

With variables, halve the exponent: $\\sqrt{x^6} = x^3$ for positive $x$. So $\\sqrt{18x^6y^3} = \\sqrt{9x^6y^2} \\cdot \\sqrt{2y} = 3x^3y\\sqrt{2y}$.

The rules are $\\sqrt{a} \\cdot \\sqrt{b} = \\sqrt{ab}$ and $\\frac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\frac{a}{b}}$. There is **no** such rule for adding.

### Adding and multiplying radicals

Radicals with the same inside add like like terms: $5\\sqrt{3} + 2\\sqrt{3} = 7\\sqrt{3}$. Simplify each one first.

**Worked example.** Which of the following equals $\\sqrt{48} + \\sqrt{27} - \\sqrt{3}$?

$\\sqrt{48} = 4\\sqrt{3}$ and $\\sqrt{27} = 3\\sqrt{3}$, so the total is $4\\sqrt{3} + 3\\sqrt{3} - \\sqrt{3} = 6\\sqrt{3}$.

To multiply, pair outside with outside and inside with inside: $(2\\sqrt{6})(5\\sqrt{3}) = 10\\sqrt{18} = 10 \\cdot 3\\sqrt{2} = 30\\sqrt{2}$.

### Worked example

A square has sides of length $\\sqrt{12} + \\sqrt{3}$ inches. What is its area, in square inches?

Simplify before squaring: $\\sqrt{12} = 2\\sqrt{3}$, so the side is $3\\sqrt{3}$. Area $= (3\\sqrt{3})^2 = 9 \\cdot 3 = 27$.

**Calculator check:** $\\sqrt{12} + \\sqrt{3} \\approx 5.196$, and $5.196^2 \\approx 27$. Turning radical choices into decimals always works.

### The traps

- $\\sqrt{a + b}$ is not $\\sqrt{a} + \\sqrt{b}$: $\\sqrt{9 + 16} = \\sqrt{25} = 5$, not 7.
- $(3\\sqrt{3})^2$ squares both parts: $9 \\cdot 3 = 27$, not $3 \\cdot 3 = 9$.`
    },
    {
      id: 'exr2-q1',
      type: 'quiz' as const,
      question: `A rectangle has a length of $\\sqrt{80}$ meters and a width of $\\sqrt{45}$ meters. What is the perimeter of the rectangle, in meters?`,
      options: [`$7\\sqrt{5}$`, `$14\\sqrt{5}$`, `$10\\sqrt{5}$`, `$60$`],
      correctAnswer: 1,
      explanation: `$\\sqrt{80} = 4\\sqrt{5}$ and $\\sqrt{45} = 3\\sqrt{5}$, so the perimeter is $2(4\\sqrt{5} + 3\\sqrt{5}) = 14\\sqrt{5}$. $7\\sqrt{5}$ adds one length and one width without doubling. $10\\sqrt{5}$ adds under the radical, $2\\sqrt{125}$, which is not allowed, and 60 is the area $\\sqrt{80} \\cdot \\sqrt{45} = \\sqrt{3600}$.`
    },
    {
      id: 'exr2-q2',
      type: 'quiz' as const,
      question: `What is the value of $(3\\sqrt{2})^2 \\cdot \\sqrt[3]{-27}$?`,
      options: [`$-54$`, `$-36$`, `$-18$`, `$54$`],
      correctAnswer: 0,
      explanation: `Square both parts: $(3\\sqrt{2})^2 = 9 \\cdot 2 = 18$. The cube root of $-27$ is $-3$ because $(-3)^3 = -27$, so the product is $-54$. $-18$ squares only the radical, getting $3 \\cdot 2 = 6$. $54$ takes the cube root as positive 3, and $-36$ computes the square as $3 \\cdot 2^2 = 12$.`
    },
    {
      id: 'exr2-frac',
      type: 'text' as const,
      content: `### Fractional exponents

A fractional exponent is a root written as a power: $x^{1/2} = \\sqrt{x}$ and $x^{1/3} = \\sqrt[3]{x}$. In general,

$$x^{m/n} = \\left(\\sqrt[n]{x}\\right)^m$$

The **denominator is the root** and the numerator is the power. Take the root first to keep the numbers small.

**Worked example.** What is the value of $27^{2/3}$? Cube root first: $\\sqrt[3]{27} = 3$. Then square: $3^2 = 9$.

**With a negative sign.** $16^{-3/4}$: fourth root of 16 is 2, cubed is 8, and the negative exponent gives the reciprocal, $\\frac{1}{8}$.

### Using the exponent rules on radicals

Every exponent rule still works. Rewrite each radical as a power, then add, subtract or multiply the fractions.

**Worked example.** For positive $x$, $\\sqrt[4]{x^3} \\cdot \\sqrt{x} = x^k$. What is $k$?

$x^{3/4} \\cdot x^{1/2} = x^{3/4 + 2/4} = x^{5/4}$, so $k = \\frac{5}{4}$.

To **undo** a fractional exponent, raise both sides to its reciprocal. If $x^{2/3} = 9$, then $x = 9^{3/2} = (\\sqrt{9})^3 = 27$.

### Estimating roots

Trap the number between two perfect squares (or cubes).

- $\\sqrt{70}$: $64 < 70 < 81$, so it is between 8 and 9, and closer to 8.
- $\\sqrt[3]{50}$: $27 < 50 < 64$, so it is between 3 and 4.

**Worked example.** Which integer is closest to $\\sqrt{150}$? $12^2 = 144$ and $13^2 = 169$. Since 150 is much closer to 144, the answer is 12.

To compare radicals without a calculator, square them: $3\\sqrt{5}$ squares to 45 and $4\\sqrt{3}$ squares to 48, so $4\\sqrt{3}$ is larger. If $\\sqrt{n}$ is between 5 and 6, then $n$ is between 25 and 36.

### The traps

- Multiplying by the fraction: $27^{2/3}$ is 9, not $27 \\cdot \\frac{2}{3} = 18$.
- Swapping the jobs: in $x^{2/3}$ the 3 is the root. It is $\\sqrt[3]{x^2}$, not $\\sqrt{x^3}$.`
    },
    {
      id: 'exr2-q3',
      type: 'quiz' as const,
      question: `What is the value of $\\left(\\frac{1}{32}\\right)^{-3/5}$?`,
      options: [`$-8$`, `$\\frac{1}{8}$`, `$8$`, `$19.2$`],
      correctAnswer: 2,
      explanation: `The negative exponent flips the fraction: $32^{3/5}$. The fifth root of 32 is 2, and $2^3 = 8$. $\\frac{1}{8}$ ignores the negative sign in the exponent, and $-8$ treats that sign as making the answer negative. $19.2$ multiplies 32 by $\\frac{3}{5}$.`
    },
    {
      id: 'exr2-q4',
      type: 'quiz' as const,
      question: `A storage cube has a volume of 200 cubic inches. The length of one edge of the cube, in inches, is between which two consecutive integers?`,
      options: [`5 and 6`, `6 and 7`, `14 and 15`, `66 and 67`],
      correctAnswer: 0,
      explanation: `The edge is $\\sqrt[3]{200}$. Since $5^3 = 125$ and $6^3 = 216$, and 200 is between them, the edge is between 5 and 6. 14 and 15 comes from taking the square root ($14^2 = 196$), and 66 and 67 comes from dividing 200 by 3. 6 and 7 would need a volume above 216.`
    }
  ]
}
