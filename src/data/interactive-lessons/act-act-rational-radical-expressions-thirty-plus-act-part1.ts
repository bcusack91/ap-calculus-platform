export const lessonData = {
  topicSlug: 'act-rational-radical-expressions-thirty-plus-act',
  sections: [
    {
      id: 'rret1-hidden',
      type: 'text' as const,
      content: `# Rational & Radical Expressions: 30+

**Part 1 of 3 — Hidden Factors and Structure**

Reminder: factor completely, cancel factors only, and read undefined values from the original denominator. The hard items hide one of those steps.

### Unknown coefficients: rebuild the product

If a rational expression simplifies to a known result, then numerator = denominator × result. Multiply that product out and match coefficients. Do not try to factor a quadratic that contains an unknown.

**Worked example.** For all $x \\neq -4$, $\\frac{3x^2 + kx - 8}{x + 4} = 3x - 2$. What is $k$?

- Rebuild the top: $(x + 4)(3x - 2) = 3x^2 - 2x + 12x - 8 = 3x^2 + 10x - 8$.
- Match the $x$ terms: $k = 10$.
- Confirm with the constant: $4 \\cdot (-2) = -8$, which matches the given top, so the setup is right.

**Traps:** adding $4 + (-2)$ to get 2 ignores the leading 3, and dropping a sign gives $-10$ or $14$.

**Shortcut:** substitute any allowed value. With $x = 1$: $\\frac{3 + k - 8}{5} = 1$, so $k - 5 = 5$ and $k = 10$.

### Count undefined values in the original

A question may ask which or how many values make an expression undefined when it simplifies to something smaller. Factor the original denominator fully, including a lone factor of $x$.

**Worked example.** How many real values make $\\frac{x^2 - 5x}{x^3 - 25x}$ undefined?

$x^3 - 25x = x(x - 5)(x + 5)$, which is 0 at $x = 0$, $5$ and $-5$. That is **three** values.

**Traps:** simplifying first to $\\frac{1}{x + 5}$ shows only one value. Dividing $x^3 - 25x = 0$ by $x$ loses the 0 and gives two. A zero of the top never counts.`,
    },
    {
      id: 'rret1-q1',
      type: 'quiz' as const,
      question: `For all $x \\neq 3$, the expression $\\frac{2x^2 + kx - 15}{x - 3}$ is equivalent to $2x + 5$. What is the value of $k$?`,
      options: [`$-11$`, `$-1$`, `$1$`, `$11$`],
      correctAnswer: 1,
      explanation: `The top must equal $(x - 3)(2x + 5) = 2x^2 + 5x - 6x - 15 = 2x^2 - x - 15$, so $k = -1$. Subtracting the middle products in the wrong order gives 1. Using $x + 3$ for the denominator gives $11$, and making both middle products negative gives $-11$.`,
    },
    {
      id: 'rret1-q2',
      type: 'quiz' as const,
      question: `What are all real values of $x$ for which the expression $\\frac{x^2 - 3x}{x^3 - x^2 - 6x}$ is undefined?`,
      options: [`$-2$ only`, `$-2$ and $3$`, `$-2$, $0$, and $3$`, `$-3$, $0$, and $2$`],
      correctAnswer: 2,
      explanation: `Factor the original denominator: $x^3 - x^2 - 6x = x(x - 3)(x + 2)$, which is 0 at $x = 0$, $3$ and $-2$. Simplifying first to $\\frac{1}{x + 2}$ hides two values and leaves $-2$ only, and dividing out the $x$ loses the 0. Reading the signs straight off the factors gives $-3$, $0$, and $2$.`,
    },
    {
      id: 'rret1-chains',
      type: 'text' as const,
      content: `### Two-letter division

Keep the first fraction, flip the second, factor, then cancel. With two letters, track each letter's powers on its own: $\\frac{x^3 y}{x y^4} = \\frac{x^2}{y^3}$.

**Worked example.** For nonzero $m$ and $n$ with $2m \\neq -n$, which expression is equivalent to $\\frac{4m^2 - n^2}{mn^2} \\div \\frac{2m + n}{m^3 n}$?

- Flip and factor: $\\frac{(2m - n)(2m + n)}{mn^2} \\cdot \\frac{m^3 n}{2m + n}$.
- Cancel $2m + n$.
- Letters: $\\frac{m^3}{m} = m^2$ and $\\frac{n}{n^2} = \\frac{1}{n}$.
- Result: $\\frac{m^2(2m - n)}{n}$.

**Traps:** flipping the first fraction gives the reciprocal of the answer. Cancelling across the division sign before flipping wrecks the powers. Factoring $4m^2 - n^2$ as $(2m - n)^2$ leaves no factor to cancel.

### Geometry chains

The ACT hides a division inside a shape, then asks for one more step. Area divided by one side is the other side. Volume divided by base area is height.

**Worked example.** A rectangle has area $x^2 + 9x + 20$ and length $x + 5$, where $x > 0$. What is its perimeter?

- Width: $\\frac{(x + 4)(x + 5)}{x + 5} = x + 4$.
- Perimeter: $2[(x + 5) + (x + 4)] = 2(2x + 9) = 4x + 18$.

**Traps:** stopping at the width, and adding the two sides without doubling ($2x + 9$). When a second shape is involved, finish the first shape completely before you start the second.

**Fast check:** choose $x = 1$. The area is 30 and the length is 6, so the width is 5 and the perimeter is 22. The right choice gives 22 at $x = 1$.`,
    },
    {
      id: 'rret1-q3',
      type: 'quiz' as const,
      question: `For nonzero $a$ and $b$ with $a \\neq -3b$, which expression is equivalent to $\\frac{a^2 - 9b^2}{a^2 b} \\div \\frac{a + 3b}{ab^2}$?`,
      options: [`$\\frac{b(a - 3b)}{a}$`, `$\\frac{b(a + 3b)}{a}$`, `$\\frac{a}{b(a - 3b)}$`, `$\\frac{a - 3b}{a}$`],
      correctAnswer: 0,
      explanation: `Flip and factor: $\\frac{(a - 3b)(a + 3b)}{a^2 b} \\cdot \\frac{ab^2}{a + 3b}$. Cancel $a + 3b$; the letters leave $\\frac{ab^2}{a^2 b} = \\frac{b}{a}$, so the result is $\\frac{b(a - 3b)}{a}$. Flipping the first fraction instead gives the reciprocal, $\\frac{a}{b(a - 3b)}$, and cancelling the wrong binomial gives $\\frac{b(a + 3b)}{a}$. Cancelling every $b$ leaves $\\frac{a - 3b}{a}$.`,
    },
    {
      id: 'rret1-q4',
      type: 'quiz' as const,
      question: `A rectangle has an area of $2x^2 + 7x + 3$ square units and a length of $2x + 1$ units, where $x > 0$. A square has the same perimeter as the rectangle. Which expression gives the side length of the square, in units?`,
      options: [`$6x + 8$`, `$3x + 4$`, `$\\frac{3x + 4}{4}$`, `$\\frac{3x + 4}{2}$`],
      correctAnswer: 3,
      explanation: `The width is $\\frac{(2x + 1)(x + 3)}{2x + 1} = x + 3$, so the perimeter is $2(3x + 4) = 6x + 8$ and the square's side is $\\frac{6x + 8}{4} = \\frac{3x + 4}{2}$. Stopping at the perimeter gives $6x + 8$, and using length plus width as the side gives $3x + 4$. Dividing that undoubled sum by 4 gives $\\frac{3x + 4}{4}$.`,
    },
  ],
}
