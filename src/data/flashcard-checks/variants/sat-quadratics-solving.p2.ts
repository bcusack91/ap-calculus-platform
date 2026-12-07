import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-quadratics-solving`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Before you factor to solve $x^{2} - 3x = 10$, what must you do first?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A student solving $x^{2} - 4x = 21$ writes $x(x - 4) = 21$ and concludes that $x = 21$ or $x = 25$. What are the actual solutions?`,
        options: [r`$x = 7$ or $x = -3$`, r`$x = -7$ or $x = 3$`, r`$x = 0$ or $x = 4$`, r`$x = 3$ or $x = 7$`],
        correctAnswer: 0,
        explanation: r`Get $0$ on one side first: $x^{2} - 4x - 21 = 0$ factors as $(x - 7)(x + 3) = 0$, so $x = 7$ or $x = -3$. The pair $-7$ and $3$ has the signs of the factors read backwards, $0$ and $4$ solve $x(x - 4) = 0$ as if the $21$ were not there, and $3$ and $7$ are just two numbers that multiply to $21$.`,
      },
      {
        question: r`The width $w$, in meters, of a rectangular garden satisfies $w(w + 5) = 36$. What is the width of the garden?`,
        options: [r`$36$`, r`$31$`, r`$4$`, r`$9$`],
        correctAnswer: 2,
        explanation: r`Expand and get $0$ on one side: $w^{2} + 5w - 36 = 0$, so $(w + 9)(w - 4) = 0$ and the positive root is $w = 4$. The values $36$ and $31$ come from setting $w = 36$ or $w + 5 = 36$, which the zero product property does not allow, and $9$ is the length $w + 5$ (or the root $-9$ with its sign dropped), not the width.`,
      },
      {
        question: r`Liam rewrites $x^{2} + 6x = 16$ with $0$ on the right side, factors, and finds two values of $x$. When he adds those two values together, what total should he get?`,
        options: [r`$6$`, r`$26$`, r`$10$`, r`$-6$`],
        correctAnswer: 3,
        explanation: r`Rewrite as $x^{2} + 6x - 16 = 0$, which factors as $(x + 8)(x - 2) = 0$, so the solutions are $-8$ and $2$ and their sum is $-6$. The value $6$ comes from reading the roots as $8$ and $-2$, $26$ adds the false roots $16$ and $10$ from $x(x + 6) = 16$, and $10$ is the distance between the roots.`,
      },
      {
        question: r`Which equation is equivalent to $x^{2} - 9x = -20$ and is ready for the zero product property?`,
        options: [r`$(x + 4)(x + 5) = 0$`, r`$(x - 4)(x - 5) = 0$`, r`$x(x - 9) = 0$`, r`$(x - 4)(x - 5) = -20$`],
        correctAnswer: 1,
        explanation: r`Adding $20$ to both sides gives $x^{2} - 9x + 20 = 0$, and $x^{2} - 9x + 20 = (x - 4)(x - 5)$. The version with plus signs expands to $x^{2} + 9x + 20$, the version $x(x - 9) = 0$ drops the $-20$ entirely, and the version that still equals $-20$ moved the constant across without setting the other side to $0$.`,
      },
      {
        question: r`A number $x$ is greater than $0$ and satisfies $2x^{2} + x = 15$. Which number is $x$?`,
        options: [r`$15$`, r`$7$`, r`$2.5$`, r`$3$`],
        correctAnswer: 2,
        explanation: r`With $0$ on one side, $2x^{2} + x - 15 = 0$ factors as $(2x - 5)(x + 3) = 0$, so $x = 2.5$ or $x = -3$, and the positive one is $2.5$. The values $15$ and $7$ come from writing $x(2x + 1) = 15$ and setting $x = 15$ or $2x + 1 = 15$, and $3$ is the root $-3$ with its sign dropped.`,
      },
      {
        question: r`What is the product of the two solutions of the equation $x^{2} + 5x = 14$?`,
        options: [r`$-14$`, r`$14$`, r`$126$`, r`$0$`],
        correctAnswer: 0,
        explanation: r`Rewrite as $x^{2} + 5x - 14 = 0$, so $(x + 7)(x - 2) = 0$ and the solutions are $-7$ and $2$, whose product is $-14$. The value $14$ keeps the constant's sign from the original equation, $126$ multiplies the false roots $14$ and $9$ from $x(x + 5) = 14$, and $0$ comes from solving $x(x + 5) = 0$.`,
      },
    ],
  },
  [r`How do you solve an equation of the form $ax^{2} - k = 0$, such as $4x^{2} - 25 = 0$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the negative solution of the equation $25x^{2} - 4 = 0$?`,
        options: [r`$-\frac{5}{2}$`, r`$-\frac{4}{25}$`, r`$-\frac{2}{25}$`, r`$-\frac{2}{5}$`],
        correctAnswer: 3,
        explanation: r`Isolate the square: $x^{2} = \frac{4}{25}$, so $x = \pm\frac{2}{5}$ and the negative solution is $-\frac{2}{5}$. The value $-\frac{5}{2}$ inverts the fraction, $-\frac{4}{25}$ never takes the square root, and $-\frac{2}{25}$ takes the root of the numerator only.`,
      },
      {
        question: r`Which choice gives every solution of the equation $3x^{2} - 60 = 0$?`,
        options: [r`$x = 2\sqrt{5}$ only`, r`$x = \pm 2\sqrt{5}$`, r`$x = \pm 2\sqrt{15}$`, r`$x = \pm 20$`],
        correctAnswer: 1,
        explanation: r`Divide first: $x^{2} = 20$, so $x = \pm\sqrt{20} = \pm 2\sqrt{5}$. Listing only $2\sqrt{5}$ loses the negative root, $\pm 2\sqrt{15}$ takes the square root of $60$ without dividing by $3$, and $\pm 20$ stops at $x^{2} = 20$ without taking the root.`,
      },
      {
        question: r`The side length $s$ of a square tile, in centimeters, satisfies $5s^{2} - 80 = 0$. What is the side length?`,
        options: [r`$4$`, r`$8$`, r`$16$`, r`$40$`],
        correctAnswer: 0,
        explanation: r`Isolate the square: $s^{2} = 16$, so $s = \pm 4$, and a length must be positive, so $s = 4$. The value $8$ halves $16$ instead of taking its square root, $16$ is $s^{2}$ rather than $s$, and $40$ halves $80$ without ever dividing by $5$ or taking a square root.`,
      },
      {
        question: r`What is the product of the two solutions of the equation $4x^{2} - 9 = 0$?`,
        options: [r`$\frac{9}{4}$`, r`$-\frac{81}{16}$`, r`$-\frac{9}{4}$`, r`$-\frac{3}{2}$`],
        correctAnswer: 2,
        explanation: r`Here $x^{2} = \frac{9}{4}$, so the solutions are $\frac{3}{2}$ and $-\frac{3}{2}$, and their product is $-\frac{9}{4}$. The value $\frac{9}{4}$ multiplies the positive root by itself, $-\frac{81}{16}$ uses $\pm\frac{9}{4}$ with no square root taken, and $-\frac{3}{2}$ is one of the roots, not the product of the two.`,
      },
      {
        question: r`The number $-\frac{3}{2}$ is one solution of $8x^{2} - k = 0$, where $k$ is a constant. What is the value of $k$?`,
        options: [r`$-18$`, r`$12$`, r`$-12$`, r`$18$`],
        correctAnswer: 3,
        explanation: r`Substitute: $8\left(-\frac{3}{2}\right)^{2} - k = 0$ gives $8 \cdot \frac{9}{4} = 18 = k$. Squaring removes the negative sign, so $-18$ is wrong, and $12$ and $-12$ come from multiplying $8$ by $\frac{3}{2}$ without squaring it.`,
      },
      {
        question: r`The two numbers $\frac{5}{3}$ and $-\frac{5}{3}$ are the roots of which of the following?`,
        options: [r`$25x^{2} - 9 = 0$`, r`$9x^{2} - 25 = 0$`, r`$3x^{2} - 5 = 0$`, r`$9x^{2} + 25 = 0$`],
        correctAnswer: 1,
        explanation: r`From $9x^{2} - 25 = 0$, $x^{2} = \frac{25}{9}$ and $x = \pm\frac{5}{3}$. The equation $25x^{2} - 9 = 0$ gives the inverted pair $\pm\frac{3}{5}$, $3x^{2} - 5 = 0$ gives $\pm\sqrt{\frac{5}{3}}$ because the root was never taken, and $9x^{2} + 25 = 0$ needs $x^{2}$ to be negative, so it has no real solutions.`,
      },
    ],
  },
  [r`What are $a$, $b$ and $c$ for the quadratic formula when the equation is $3x^{2} = 5x - 1$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The equation $5x^{2} = 2x + 4$ is rewritten as $ax^{2} + bx + c = 0$ with $a = 5$. What are $b$ and $c$?`,
        options: [r`$b = 2$ and $c = 4$`, r`$b = -2$ and $c = 4$`, r`$b = -2$ and $c = -4$`, r`$b = 2$ and $c = -4$`],
        correctAnswer: 2,
        explanation: r`Subtract $2x$ and $4$ from both sides: $5x^{2} - 2x - 4 = 0$, so $b = -2$ and $c = -4$. Reading $2$ and $4$ straight off the right side keeps signs that belong to the other side of the equation, and the two mixed choices move only one of the two terms across.`,
      },
      {
        question: r`For the equation $3x^{2} = 7x - 2$, what is the value of $b^{2} - 4ac$ in the quadratic formula?`,
        options: [r`$25$`, r`$73$`, r`$43$`, r`$41$`],
        correctAnswer: 0,
        explanation: r`Standard form is $3x^{2} - 7x + 2 = 0$, so $a = 3$, $b = -7$, $c = 2$ and $b^{2} - 4ac = 49 - 24 = 25$. The value $73$ reads $c = -2$ off the original equation and gets $49 + 24$, $43$ leaves out the $4$ and computes $49 - 6$, and $41$ leaves out $a$ and computes $49 - 8$.`,
      },
      {
        question: r`After $x^{2} + 3 = 6x$ is put in standard form, $x = \frac{-b \pm \sqrt{b^{2} - 4ac}}{2a}$ produces which pair of values?`,
        options: [r`$-3 \pm \sqrt{6}$`, r`$3 \pm \sqrt{6}$`, r`$3 \pm 2\sqrt{6}$`, r`$3 \pm 2\sqrt{3}$`],
        correctAnswer: 1,
        explanation: r`Standard form is $x^{2} - 6x + 3 = 0$, so $x = \frac{6 \pm \sqrt{36 - 12}}{2} = \frac{6 \pm 2\sqrt{6}}{2} = 3 \pm \sqrt{6}$. Starting with $-3$ uses $b = 6$ instead of $b = -6$, keeping $2\sqrt{6}$ divides only the $6$ by $2$, and $2\sqrt{3}$ comes from $c = -3$, which makes the radicand $48$.`,
      },
      {
        question: r`For $2x^{2} = 5x + 3$, a student moves every term to the left side and then applies $x = \frac{-b \pm \sqrt{b^{2} - 4ac}}{2a}$. Which is the greater root?`,
        options: [r`$0.5$`, r`$1.5$`, r`$6$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`Standard form is $2x^{2} - 5x - 3 = 0$, so $x = \frac{5 \pm \sqrt{25 + 24}}{4} = \frac{5 \pm 7}{4}$, which is $3$ or $-\frac{1}{2}$. The value $0.5$ uses $b = 5$ and gets $\frac{-5 + 7}{4}$, $1.5$ uses $c = 3$ and gets $\frac{5 + 1}{4}$, and $6$ divides $12$ by $a$ instead of $2a$.`,
      },
      {
        question: r`Which expression gives the solutions of the equation $4x - 1 = 2x^{2}$?`,
        options: [r`$\frac{2 \pm \sqrt{2}}{2}$`, r`$\frac{-2 \pm \sqrt{2}}{2}$`, r`$\frac{2 \pm \sqrt{6}}{2}$`, r`$\frac{-2 \pm \sqrt{6}}{2}$`],
        correctAnswer: 0,
        explanation: r`Standard form is $2x^{2} - 4x + 1 = 0$, so $x = \frac{4 \pm \sqrt{16 - 8}}{4} = \frac{4 \pm 2\sqrt{2}}{4} = \frac{2 \pm \sqrt{2}}{2}$. The choices that start with $-2$ use $b = 4$ instead of $b = -4$, and the choices with $\sqrt{6}$ use $c = -1$, which makes the radicand $16 + 8 = 24$.`,
      },
      {
        question: r`Which line of working correctly substitutes into the quadratic formula for the equation $7x = 2x^{2} - 3$?`,
        options: [r`$x = \frac{-7 \pm \sqrt{49 + 24}}{4}$`, r`$x = \frac{7 \pm \sqrt{49 - 24}}{4}$`, r`$x = \frac{7 \pm \sqrt{49 + 24}}{4}$`, r`$x = \frac{-7 \pm \sqrt{49 - 24}}{4}$`],
        correctAnswer: 2,
        explanation: r`Standard form is $2x^{2} - 7x - 3 = 0$, so $a = 2$, $b = -7$, $c = -3$: $-b = 7$ and $b^{2} - 4ac = 49 + 24$. The lines that start with $-7$ use $b = 7$ as read from the original equation, and the lines with $49 - 24$ treat $c$ as $+3$.`,
      },
    ],
  },
}
