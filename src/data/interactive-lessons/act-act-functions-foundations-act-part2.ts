export const lessonData = {
  topicSlug: 'act-functions-foundations-act',
  sections: [
    {
      id: 'funf2-building',
      type: 'text' as const,
      content: `# Functions: Foundations

**Part 2 of 2 — Domain, Range and New Functions**

### Domain: the inputs that are allowed

The **domain** is every input the function can accept. A fraction breaks when its bottom is 0, because you cannot divide by zero.

**Worked example 1.** Which value of $x$ is not in the domain of $f(x) = \\frac{x + 4}{x - 3}$?

- Step 1. Look only at the bottom, the **denominator**: $x - 3$.
- Step 2. Set it equal to 0: $x - 3 = 0$.
- Step 3. Solve: $x = 3$.

So $x = 3$ is not allowed. **The beginner trap** is using the top. Here $x = -4$ makes the top 0, and $\\frac{0}{-7} = 0$ is a fine output.

### Range: the outputs that come out

The **range** is every output. On a graph, the domain is how far the graph runs left to right (the $x$-values). The range is how far it runs bottom to top (the $y$-values). For the segment from $(1, 2)$ to $(7, 10)$, the domain is $1 \\leq x \\leq 7$ and the range is $2 \\leq y \\leq 10$.

### Composition: one function inside another

$g(f(x))$ means: do $f$ first, then put that answer into $g$. Work from the inside out.

**Worked example 2.** If $f(x) = x - 2$ and $g(x) = 3x$, what is $g(f(5))$?

- Step 1. Inside first: $f(5) = 5 - 2 = 3$.
- Step 2. Put 3 into $g$: $g(3) = 3 \\cdot 3 = 9$.

So $g(f(5)) = 9$. Doing $g$ first gives $f(g(5)) = f(15) = 13$, a different answer.

### Inverse: run the rule backward

The **inverse** $f^{-1}$ undoes $f$. If $f(2) = 7$, then $f^{-1}(7) = 2$. So $f^{-1}(7)$ asks: which input gave 7? The $-1$ is not an exponent. It does not mean $\\frac{1}{f}$.

To find the inverse rule, undo each step. If $f(x) = x + 5$, the inverse subtracts 5: $f^{-1}(x) = x - 5$.

### Piecewise: pick the right rule first

A **piecewise** function uses different rules for different inputs. Say $f(x) = 2x$ for $x < 1$ and $f(x) = x + 6$ for $x \\geq 1$. To find $f(4)$, ask which condition 4 fits. It fits $x \\geq 1$, so use the second rule: $f(4) = 4 + 6 = 10$.

### Moving a graph

- $f(x) + 3$ moves the graph **up** 3. $f(x) - 3$ moves it **down** 3.
- A number inside, as in $f(x + 3)$, moves the graph sideways instead.
- Reflecting over the $y$-axis changes the sign of $x$: $(4, 1)$ becomes $(-4, 1)$.
- Reflecting over the $x$-axis changes the sign of $y$: $(4, 1)$ becomes $(4, -1)$.`,
    },
    {
      id: 'funf2-q1',
      type: 'quiz' as const,
      question: `For which value of $x$ is the function $g(x) = \\frac{3x - 6}{x + 5}$ undefined?`,
      options: [`$-5$`, `$-2$`, `$2$`, `$5$`],
      correctAnswer: 0,
      explanation: `The function is undefined where the denominator is zero: $x + 5 = 0$ at $x = -5$. The value 2 makes the numerator zero, which gives an output of 0 and is allowed. The value 5 comes from a sign slip when solving $x + 5 = 0$, and $-2$ comes from a sign slip on the numerator.`,
    },
    {
      id: 'funf2-q2',
      type: 'quiz' as const,
      question: `If $f(x) = 2x + 1$ and $g(x) = x - 7$, what is $f(g(10))$?`,
      options: [`$3$`, `$7$`, `$14$`, `$63$`],
      correctAnswer: 1,
      explanation: `Work from the inside: $g(10) = 3$, then $f(3) = 2(3) + 1 = 7$. Stopping after the inside step gives 3. Doing $f$ first gives $g(f(10)) = g(21) = 14$, and multiplying $f(10) \\cdot g(10) = 21 \\cdot 3$ gives 63.`,
    },
    {
      id: 'funf2-q3',
      type: 'quiz' as const,
      question: `A function $h$ has an inverse, and $h(-1) = 5$, $h(2) = 8$, $h(5) = 3$, and $h(8) = 0$. What is $h^{-1}(5)$?`,
      options: [`$5$`, `$3$`, `$\\frac{1}{5}$`, `$-1$`],
      correctAnswer: 3,
      explanation: `$h^{-1}(5)$ asks which input gives an output of 5, and $h(-1) = 5$, so the answer is $-1$. The value 3 is $h(5)$, which uses 5 as an input instead of an output. The value $\\frac{1}{5}$ treats the inverse as a reciprocal, and 5 simply repeats the output.`,
    },
    {
      id: 'funf2-q4',
      type: 'quiz' as const,
      question: `The graph of $y = |x|$ is moved 5 units down. Which equation describes the new graph?`,
      options: [`$y = |x| + 5$`, `$y = |x + 5|$`, `$y = |x| - 5$`, `$y = |x - 5|$`],
      correctAnswer: 2,
      explanation: `Moving down changes every output, so subtract 5 outside the absolute value: $y = |x| - 5$. Adding 5 outside moves the graph up instead. The two choices with 5 inside the bars move the graph sideways: $|x + 5|$ moves it left and $|x - 5|$ moves it right.`,
    },
    {
      id: 'funf2-q5',
      type: 'quiz' as const,
      question: `A function is defined by $g(x) = 2x + 5$ for $x < 3$ and $g(x) = x^2$ for $x \\geq 3$. What is $g(4)$?`,
      options: [`$8$`, `$13$`, `$16$`, `$29$`],
      correctAnswer: 2,
      explanation: `First pick the rule. The input 4 fits $x \\geq 3$, so use $x^2$: $4^2 = 16$. Using the other rule gives $2(4) + 5 = 13$. Adding the results of both rules gives 29, and doubling 4 instead of squaring it gives 8.`,
    },
    {
      id: 'funf2-q6',
      type: 'quiz' as const,
      question: `The function $f(x) = x - 9$ takes 9 off any number. Which rule is its inverse, $f^{-1}(x)$?`,
      options: [`$x + 9$`, `$9 - x$`, `$\\frac{1}{x - 9}$`, `$\\frac{x}{9}$`],
      correctAnswer: 0,
      explanation: `The function subtracts 9, so its inverse undoes that by adding 9: $f^{-1}(x) = x + 9$. Check: $f(20) = 11$, and $11 + 9 = 20$. The $-1$ is not an exponent, so $\\frac{1}{x - 9}$ is wrong. Changing signs gives $9 - x$, and dividing by 9 undoes multiplying, not subtracting.`,
    },
    {
      id: 'funf2-q7',
      type: 'quiz' as const,
      question: `A function is graphed as one straight piece that starts at the point $(0, -2)$ and ends at the point $(4, 6)$, with both points included. Which describes its range?`,
      options: [`$0 \\leq y \\leq 4$`, `$-2 \\leq y \\leq 6$`, `$0 \\leq y \\leq 6$`, `$-2 \\leq y \\leq 4$`],
      correctAnswer: 1,
      explanation: `The range is the set of $y$-values, from the lowest point to the highest: $-2$ up to 6. The numbers 0 and 4 are the $x$-values, which give the domain. The other two answers each mix one $x$-value with one $y$-value.`,
    },
    {
      id: 'funf2-q8',
      type: 'quiz' as const,
      question: `Point $Q(3, -7)$ is reflected over the x-axis. What are the coordinates of its image?`,
      options: [`$(-3, -7)$`, `$(3, 7)$`, `$(-3, 7)$`, `$(-7, 3)$`],
      correctAnswer: 1,
      explanation: `Reflecting over the x-axis flips the point up or down, so $x$ stays 3 and the sign of $y$ changes: $(3, 7)$. Changing the sign of $x$ instead gives $(-3, -7)$, the reflection over the y-axis. Changing both signs gives $(-3, 7)$, and $(-7, 3)$ swaps the two numbers.`,
    },
  ],
}
