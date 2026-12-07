import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-polynomial-division-zeros-graphs`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
export const variants: Record<string, CardCheckVariants> = {
  ["What is the Factor Theorem?"]: {
    kind: "calc",
    more: [
      {
        question: "The polynomial $p$ is defined by $p(x) = x^{3} - 4x^{2} + x + 6$. Which binomial is a factor of $p(x)$?",
        options: ["$x - 2$", "$x + 2$", "$x - 1$", "$x + 3$"],
        correctAnswer: 0,
        explanation: "$p(2) = 8 - 16 + 2 + 6 = 0$, so $x - 2$ is a factor. For $x + 2$ test $p(-2) = -20$, for $x - 1$ test $p(1) = 4$, and for $x + 3$ test $p(-3) = -60$; none of these is zero, so none of those binomials is a factor.",
      },
      {
        question: "The expression $x^{3} - 2x^{2} + kx - 6$ can be divided by $x - 3$ with nothing left over. What number is $k$?",
        options: ["$1$", "$-1$", "$-17$", "$-3$"],
        correctAnswer: 1,
        explanation: "Nothing left over means $x - 3$ is a factor, so substituting $3$ gives zero: $27 - 18 + 3k - 6 = 0$, so $3k = -3$ and $k = -1$. The value $1$ is a sign slip, $-17$ comes from substituting $-3$ in place of $3$, and $-3$ comes from leaving out the constant $-6$.",
      },
      {
        question: "The binomial $x + 7$ is a factor of a polynomial $h(x)$. Which statement must be true?",
        options: ["$h(7) = 0$", "$h(0) = -7$", "$h(-7) = 0$", "$h(0) = 7$"],
        correctAnswer: 2,
        explanation: "A factor $x - c$ means $h(c) = 0$. Here $x + 7 = x - (-7)$, so $c = -7$ and $h(-7) = 0$. Writing $h(7) = 0$ forgets the sign flip, and the two statements about $h(0)$ describe a $y$-intercept, which a factor does not fix.",
      },
      {
        question: "It is known that $p(x) = x^{3} + kx - 4$ can be written as $(x - 2)$ times another polynomial, where $k$ is a number. What is $p(3)$?",
        options: ["$-2$", "$29$", "$-25$", "$17$"],
        correctAnswer: 3,
        explanation: "Because $x - 2$ is a factor, $p(2) = 8 + 2k - 4 = 0$, so $k = -2$. Then $p(3) = 27 - 6 - 4 = 17$. The value $-2$ is $k$ itself, $29$ uses $k = 2$, and $-25$ is $p(-3)$.",
      },
      {
        question: "A student wants to know whether $x + 1$ is a factor of $p(x) = x^{3} + 2x^{2} - 5$. Which conclusion is correct?",
        options: ["Yes, since $p(-1) = 0$", "No, since $p(-1) = -4$", "Yes, since $p(1) = 0$", "Yes, since $p(-5) = 0$"],
        correctAnswer: 1,
        explanation: "To test $x + 1$, substitute $-1$: $p(-1) = -1 + 2 - 5 = -4$. That is not zero, so $x + 1$ is not a factor. The claim $p(-1) = 0$ is an arithmetic slip, $p(1)$ is $-2$ and would test $x - 1$ anyway, and $p(-5) = -80$ uses the constant term as the test value.",
      },
      {
        question: "For $p(x) = x^{3} - 6x^{2} + 11x - 6$, $p(1) = 0$, so $p(x) = (x - 1)(x^{2} + bx + 6)$ for a constant $b$. What is the value of $b$?",
        options: ["$-5$", "$5$", "$-6$", "$-7$"],
        correctAnswer: 0,
        explanation: "Since $p(1) = 0$, $x - 1$ is a factor. Matching the $x^{2}$ terms of $(x - 1)(x^{2} + bx + 6)$ gives $b - 1 = -6$, so $b = -5$; the $x$ terms check: $6 - b = 11$. The value $5$ is a sign slip, $-6$ copies the coefficient of $x^{2}$, and $-7$ subtracts $1$ where it should add.",
      },
    ],
  },
  ["If a polynomial has degree $n$, how many zeros can it have at most?"]: {
    kind: "calc",
    more: [
      {
        question: "The height of a model glider above a ridge is given by a polynomial of degree $7$ in the time $t$. At most how many different times can the height equal zero?",
        options: ["$6$", "$8$", "$7$", "$14$"],
        correctAnswer: 2,
        explanation: "A polynomial of degree $n$ has at most $n$ distinct zeros, so a degree $7$ polynomial is zero at no more than $7$ times. The value $6$ is the largest number of turning points, $8$ adds one, and $14$ doubles the degree.",
      },
      {
        question: "The function $f(x) = (x - 5)^{4}(x + 2)$ has degree $5$. How many distinct zeros does $f$ have?",
        options: ["$5$", "$4$", "$1$", "$2$"],
        correctAnswer: 3,
        explanation: "The zeros are $x = 5$ and $x = -2$, so there are $2$ distinct zeros even though the degree is $5$. A repeated factor gives the same zero again, not a new one. The value $5$ is the degree, $4$ is the multiplicity of the zero at $5$, and $1$ overlooks the factor $x + 2$.",
      },
      {
        question: "A polynomial has exactly $6$ distinct real zeros. Which of these numbers could NOT be its degree?",
        options: ["$5$", "$6$", "$7$", "$9$"],
        correctAnswer: 0,
        explanation: "A polynomial of degree $n$ has at most $n$ distinct zeros, so $6$ distinct zeros need a degree of at least $6$. Degree $5$ is impossible. Degrees $6$, $7$ and $9$ are all possible, because zeros can repeat or fail to be real.",
      },
      {
        question: "Counted with multiplicity, how many zeros does $p(x) = (x - 1)^{2}(x + 4)^{3}(x - 7)$ have?",
        options: ["$3$", "$5$", "$7$", "$6$"],
        correctAnswer: 3,
        explanation: "Counted with multiplicity, the number of zeros equals the degree: $2 + 3 + 1 = 6$. The value $3$ counts the distinct zeros only, $5$ leaves out the factor $x - 7$, whose exponent is $1$, and $7$ is one of the zeros, not a count.",
      },
      {
        question: "The graph of $y = (x^{2} - 9)^{2}(x^{2} - 1)$, an expression of degree $6$, is drawn in the $xy$-plane. At how many different points does it meet the $x$-axis?",
        options: ["$6$", "$2$", "$4$", "$3$"],
        correctAnswer: 2,
        explanation: "$x^{2} - 9 = 0$ gives $x = 3$ and $x = -3$, and $x^{2} - 1 = 0$ gives $x = 1$ and $x = -1$: $4$ different points. The value $6$ is the degree, which counts the zeros $3$ and $-3$ twice each, $2$ counts one zero per bracket, and $3$ misses one of the four.",
      },
      {
        question: "A student says that a polynomial with exactly $8$ distinct real zeros might have degree $6$. What is the least degree such a polynomial can have?",
        options: ["$6$", "$8$", "$7$", "$9$"],
        correctAnswer: 1,
        explanation: "A polynomial of degree $n$ has at most $n$ distinct zeros, so $8$ distinct zeros need degree at least $8$, and $(x - 1)(x - 2)\\cdots(x - 8)$ shows $8$ is enough. Degrees $6$ and $7$ allow at most $6$ and $7$ zeros, and $9$ is possible but not the least.",
      },
    ],
  },
  ["What is the Remainder Theorem?"]: {
    kind: "calc",
    more: [
      {
        question: "Without carrying out the division, find the number left over when $p(x) = x^{3} - 3x^{2} + 5$ is divided by $x - 4$.",
        options: ["$-107$", "$5$", "$21$", "$16$"],
        correctAnswer: 2,
        explanation: "The remainder is $p(4) = 64 - 48 + 5 = 21$. The value $-107$ is $p(-4)$, from using the wrong sign, $5$ is only the constant term, and $16$ leaves out the constant term.",
      },
      {
        question: "A teacher builds a division exercise so that a chosen number is left over: dividing $x^{2} + kx + 3$ by $x + 2$ must leave exactly $11$. What must the constant $k$ be?",
        options: ["$2$", "$9$", "$-9$", "$-2$"],
        correctAnswer: 3,
        explanation: "Dividing by $x + 2$ means substituting $-2$: $4 - 2k + 3 = 11$, so $-2k = 4$ and $k = -2$. The value $2$ comes from substituting $+2$, and $9$ and $-9$ come from setting the expression equal to $-11$ or mixing up the signs while solving.",
      },
      {
        question: "A table for a polynomial $p$ lists $p(5) = -2$ and $p(-5) = 9$. Without knowing the formula for $p$, what number is left over when $p(x)$ is divided by $x + 5$?",
        options: ["$9$", "$-2$", "$5$", "$-5$"],
        correctAnswer: 0,
        explanation: "Dividing by $x + 5 = x - (-5)$ leaves the remainder $p(-5) = 9$. The value $-2$ is $p(5)$, the remainder for the divisor $x - 5$. The values $5$ and $-5$ are inputs, not remainders.",
      },
      {
        question: "A polynomial can be written as $p(x) = (x - 6)\\,q(x) + 4$, where $q(x)$ is a polynomial. What is the value of $p(6)$?",
        options: ["$0$", "$4$", "$6$", "$10$"],
        correctAnswer: 1,
        explanation: "Substituting $x = 6$ makes the first part $(0)\\,q(6) = 0$, so $p(6) = 4$: the remainder on division by $x - 6$ is the value at $6$. The value $0$ would be true only if $x - 6$ were a factor, $6$ is the input, and $10$ adds the input to the remainder.",
      },
      {
        question: "A student uses substitution in place of long division to work out $(2x^{4} - 3x + 1) \\div (x + 1)$. What number is left over?",
        options: ["$0$", "$6$", "$2$", "$1$"],
        correctAnswer: 1,
        explanation: "The remainder is the value at $x = -1$: $2(1) - 3(-1) + 1 = 2 + 3 + 1 = 6$. The value $0$ comes from substituting $+1$, $2$ comes from taking $(-1)^{4}$ as $-1$, and $1$ is only the constant term.",
      },
      {
        question: "The polynomial $p(x) = x^{2} - 2x + 3$ is divided by each binomial below. Which divisor leaves a remainder of $11$?",
        options: ["$x - 2$", "$x - 11$", "$x + 1$", "$x + 2$"],
        correctAnswer: 3,
        explanation: "Dividing by $x + 2$ leaves $p(-2) = 4 + 4 + 3 = 11$. Dividing by $x - 2$ leaves $p(2) = 3$, dividing by $x + 1$ leaves $p(-1) = 6$, and dividing by $x - 11$ leaves $p(11) = 102$; the remainder is the value of $p$, not the number in the divisor.",
      },
    ],
  },
  ["When you set up polynomial long division or synthetic division, what do you do with a missing term, such as the $x^{2}$ term in $x^{3} + 4x - 1$?"]: {
    kind: "calc",
    more: [
      {
        question: "To divide $x^{3} - 8$ by $x - 2$ with synthetic division, which coefficients go in the top row?",
        options: ["$1,\\ 0,\\ 0,\\ -8$", "$1,\\ -8$", "$1,\\ 0,\\ -8$", "$1,\\ 0,\\ 0,\\ 0,\\ -8$"],
        correctAnswer: 0,
        explanation: "$x^{3} - 8 = x^{3} + 0x^{2} + 0x - 8$, so the row is $1, 0, 0, -8$: one entry for every power from $x^{3}$ down to the constant. The rows with no zero or one zero skip missing terms, and the row with three zeros belongs to $x^{4} - 8$.",
      },
      {
        question: "Before long division by $x + 1$, how should the dividend $3x^{4} + 2x - 9$ be written?",
        options: ["$3x^{4} + 2x^{3} + 0x^{2} + 0x - 9$", "$3x^{4} + 0x^{3} + 0x^{2} + 0x - 9$", "$3x^{4} + 0x^{3} + 0x^{2} + 2x - 9$", "$3x^{4} + 0x^{3} + 2x^{2} + 0x - 9$"],
        correctAnswer: 2,
        explanation: "The $x^{3}$ and $x^{2}$ terms are missing, so each gets a coefficient of $0$ while $2x$ stays in the $x$ column. The other versions move the $2$ to the $x^{3}$ or $x^{2}$ column or drop it, which changes the polynomial.",
      },
      {
        question: "The polynomial $x^{5} - 4x^{2} + 6$ is divided by $x - 1$ using synthetic division. How many numbers belong in the row for the dividend?",
        options: ["$3$", "$5$", "$4$", "$6$"],
        correctAnswer: 3,
        explanation: "The row needs one entry for each power from $x^{5}$ down to the constant: $1, 0, 0, -4, 0, 6$, which is $6$ numbers. The value $3$ counts only the terms that are written, $5$ is the degree, and $4$ fills in only one of the three missing terms.",
      },
      {
        question: "Using a placeholder for the missing term, what is the quotient when $x^{3} + 2x - 12$ is divided by $x - 2$?",
        options: ["$x^{2} + 4x - 4$", "$x^{2} + 2x + 6$", "$x^{2} + 2x - 6$", "$x^{2} - 2x + 6$"],
        correctAnswer: 1,
        explanation: "With the row $1, 0, 2, -12$ and the value $2$: bring down $1$, then $0 + 2 = 2$, then $2 + 4 = 6$, then $-12 + 12 = 0$. The quotient is $x^{2} + 2x + 6$ with remainder $0$. The option with $4x - 4$ comes from the row $1, 2, -12$ with no placeholder, and the other two have sign slips.",
      },
      {
        question: "A student divides $4x^{3} - x + 5$ by $x + 1$ using synthetic division with the row $4,\\ -1,\\ 5$ and gets a remainder of $10$. What is the remainder when the row is written correctly?",
        options: ["$10$", "$8$", "$2$", "$0$"],
        correctAnswer: 2,
        explanation: "The correct row is $4, 0, -1, 5$. With $-1$: bring down $4$, then $0 - 4 = -4$, then $-1 + 4 = 3$, then $5 - 3 = 2$. The value $10$ is the result of the row with no placeholder, $8$ comes from using $+1$, and $0$ would mean $x + 1$ is a factor, which it is not.",
      },
      {
        question: "The polynomial $5x^{3} + 2x^{2} - 4$ has no $x$ term. Which list gives its coefficients in the order needed for synthetic division?",
        options: ["$5,\\ 2,\\ 0,\\ -4$", "$5,\\ 2,\\ -4$", "$5,\\ 0,\\ 2,\\ -4$", "$5,\\ 2,\\ -4,\\ 0$"],
        correctAnswer: 0,
        explanation: "The polynomial is $5x^{3} + 2x^{2} + 0x - 4$, so the list is $5, 2, 0, -4$. Leaving out the zero shifts $-4$ into the $x$ column, putting the zero second treats the $x^{2}$ term as the missing one, and putting it last makes the polynomial $5x^{3} + 2x^{2} - 4x$.",
      },
    ],
  },
  ["How do you write the result of dividing $p(x)$ by $d(x)$ when there is a remainder?"]: {
    kind: "calc",
    more: [
      {
        question: "Dividing $x^{2} + 5x + 9$ by $x + 2$ gives a quotient of $x + 3$ and a remainder of $3$. Which expression is equal to $\\frac{x^{2} + 5x + 9}{x + 2}$?",
        options: ["$x + 3 + \\frac{3}{x + 3}$", "$x + 3 + \\frac{3}{x + 2}$", "$x + 3 - \\frac{3}{x + 2}$", "$x + 3 + \\frac{x + 2}{3}$"],
        correctAnswer: 1,
        explanation: "The result is the quotient plus the remainder over the divisor: $x + 3 + \\frac{3}{x + 2}$. Putting the remainder over $x + 3$ uses the quotient as the denominator, the minus sign changes a remainder of $3$ into $-3$, and $\\frac{x + 2}{3}$ turns the fraction upside down.",
      },
      {
        question: "Dividing $x^{2} - 4x + 1$ by $x - 1$ gives a quotient of $x - 3$ and a remainder of $-2$. Which expression is equal to $\\frac{x^{2} - 4x + 1}{x - 1}$?",
        options: ["$x - 3 - \\frac{2}{x - 1}$", "$x - 3 + \\frac{2}{x - 1}$", "$x - 3 - \\frac{2}{x - 3}$", "$x - 1 - \\frac{2}{x - 3}$"],
        correctAnswer: 0,
        explanation: "Quotient plus remainder over divisor gives $x - 3 + \\frac{-2}{x - 1} = x - 3 - \\frac{2}{x - 1}$. The version with a plus sign loses the negative remainder, and the other two put the remainder over the quotient $x - 3$ where the divisor $x - 1$ belongs.",
      },
      {
        question: "For $x \\neq 1$, $\\frac{3x^{2} + 2x + 7}{x - 1} = 3x + 5 + \\frac{k}{x - 1}$, where $k$ is a constant. What is the value of $k$?",
        options: ["$2$", "$7$", "$12$", "$-12$"],
        correctAnswer: 2,
        explanation: "$k$ is the remainder. Since $(x - 1)(3x + 5) = 3x^{2} + 2x - 5$, the remainder is $7 - (-5) = 12$; as a check, the value of the numerator at $x = 1$ is $3 + 2 + 7 = 12$. The value $2$ comes from $7 - 5$, $7$ copies the constant term, and $-12$ has the sign reversed.",
      },
      {
        question: "For $x \\neq -4$, $\\frac{p(x)}{x + 4} = x - 2 + \\frac{5}{x + 4}$, where $p(x)$ is a polynomial. Which expression is $p(x)$?",
        options: ["$x^{2} + 2x - 8$", "$x^{2} + 2x - 13$", "$x^{2} + 7x + 12$", "$x^{2} + 2x - 3$"],
        correctAnswer: 3,
        explanation: "Multiply back: $p(x) = (x + 4)(x - 2) + 5 = x^{2} + 2x - 8 + 5 = x^{2} + 2x - 3$. Stopping at $x^{2} + 2x - 8$ forgets the remainder, $x^{2} + 2x - 13$ subtracts it, and $x^{2} + 7x + 12$ multiplies the remainder by the divisor a second time.",
      },
      {
        question: "A polynomial $p(x)$ is divided by $x + 2$, and the result is written as $4x - 7 + \\frac{9}{x + 2}$. What are the quotient and the remainder?",
        options: ["Quotient $9$, remainder $4x - 7$", "Quotient $4x - 7$, remainder $9$", "Quotient $4x - 7$, remainder $-9$", "Quotient $4x + 2$, remainder $9$"],
        correctAnswer: 1,
        explanation: "The result has the form quotient plus remainder over divisor, so the quotient is $4x - 7$ and the remainder is the numerator $9$. Swapping them reverses the two roles, $-9$ changes the sign of the remainder, and $4x + 2$ mixes the divisor into the quotient.",
      },
      {
        question: "Which expression is equal to $\\frac{6x + 7}{2x + 1}$ for $x \\neq -\\frac{1}{2}$?",
        options: ["$3 + \\frac{7}{2x + 1}$", "$3 + \\frac{10}{2x + 1}$", "$3x + \\frac{4}{2x + 1}$", "$3 + \\frac{4}{2x + 1}$"],
        correctAnswer: 3,
        explanation: "$2x + 1$ goes into $6x + 7$ three times: $3(2x + 1) = 6x + 3$, leaving a remainder of $7 - 3 = 4$. So the result is $3 + \\frac{4}{2x + 1}$. A numerator of $7$ never subtracts the $3$, $10$ adds it, and $3x$ is not the quotient because $6x \\div 2x = 3$.",
      },
    ],
  },
  ["How are the zeros, the $x$-intercepts and the factors of a polynomial related?"]: {
    kind: "calc",
    more: [
      {
        question: "The graph of a quadratic function in the $xy$-plane crosses the $x$-axis at $-3$ and at $7$. Which equation could define the function?",
        options: ["$y = (x - 3)(x + 7)$", "$y = (x + 3)(x + 7)$", "$y = (x + 3)(x - 7)$", "$y = (x - 3)(x - 7)$"],
        correctAnswer: 2,
        explanation: "An $x$-intercept at $r$ means the factor $(x - r)$: $-3$ gives $(x + 3)$ and $7$ gives $(x - 7)$. The other three keep the sign of one or both intercepts and so have a zero at $3$ or at $-7$.",
      },
      {
        question: "The function $p(x) = x(x - 4)(x + 9)$ is graphed in the $xy$-plane. At which $x$-values does the graph meet the $x$-axis?",
        options: ["$-9$, $0$ and $4$", "$-4$, $0$ and $9$", "$-9$ and $4$ only", "$-4$ and $9$ only"],
        correctAnswer: 0,
        explanation: "The graph meets the axis at the zeros, one for each factor: $x = 0$, $x - 4 = 0$ gives $4$, and $x + 9 = 0$ gives $-9$. The lists with $-4$ and $9$ forget that the sign flips between a factor and its zero, and the lists with only two numbers miss the zero from the factor $x$.",
      },
      {
        question: "The points $(2, 0)$ and $(-5, 0)$ lie on the graph of $y = x^{2} + bx + c$, where $b$ and $c$ are constants. What is the value of $b$?",
        options: ["$-3$", "$3$", "$-10$", "$7$"],
        correctAnswer: 1,
        explanation: "The $x$-intercepts $2$ and $-5$ give the factors $(x - 2)(x + 5) = x^{2} + 3x - 10$, so $b = 3$. The value $-3$ comes from the factors $(x + 2)(x - 5)$, $-10$ is $c$, and $7$ adds $2$ and $5$ without their signs.",
      },
      {
        question: "Two of the factors of a polynomial are $(x + 1)$ and $(x - 8)$. What is the distance between the two $x$-intercepts that these factors give?",
        options: ["$7$", "$8$", "$9$", "$1$"],
        correctAnswer: 2,
        explanation: "The factors give the $x$-intercepts $-1$ and $8$, which are $8 - (-1) = 9$ units apart. The value $7$ uses $1$ and $8$ with no sign flip on the first, and $8$ and $1$ are single numbers read from the factors, not a distance.",
      },
      {
        question: "The function $p$ is defined by $p(x) = (3x - 6)(x + 5)$. What is the sum of the $x$-coordinates of the $x$-intercepts of the graph of $y = p(x)$?",
        options: ["$3$", "$1$", "$-1$", "$-3$"],
        correctAnswer: 3,
        explanation: "$3x - 6 = 0$ gives $x = 2$ and $x + 5 = 0$ gives $x = -5$, so the sum is $2 + (-5) = -3$. The value $3$ flips both signs, $1$ uses $6$ and $-5$ without dividing by $3$, and $-1$ adds the constants $-6$ and $5$ as they stand.",
      },
      {
        question: "The only zeros of a polynomial $f$ are $-1$ and $6$. Which pair of points must both lie on the graph of $y = f(x)$ in the $xy$-plane?",
        options: ["$(-1, 0)$ and $(6, 0)$", "$(1, 0)$ and $(-6, 0)$", "$(0, -1)$ and $(0, 6)$", "$(0, 1)$ and $(0, -6)$"],
        correctAnswer: 0,
        explanation: "A zero $r$ means $f(r) = 0$, so the point $(r, 0)$ is on the graph: $(-1, 0)$ and $(6, 0)$. The pair $(1, 0)$ and $(-6, 0)$ flips the signs, which is done for factors and not for intercepts, and points of the form $(0, r)$ are on the $y$-axis.",
      },
    ],
  },
  ["What does the multiplicity of a zero tell you about the graph there?"]: {
    kind: "calc",
    more: [
      {
        question: "At how many points does the graph of $y = (x - 2)^{2}(x + 1)^{2}(x - 5)$ touch the $x$-axis and turn back without passing to the other side?",
        options: ["$3$", "$1$", "$5$", "$2$"],
        correctAnswer: 3,
        explanation: "The graph touches and turns back at zeros of even multiplicity. The zeros $2$ and $-1$ each have multiplicity $2$, so there are $2$ such points; at $x = 5$, with multiplicity $1$, the graph crosses. The value $3$ counts every zero, $1$ counts the crossing point, and $5$ is the degree.",
      },
      {
        question: "In the $xy$-plane, the graph of a polynomial touches the $x$-axis at $x = -3$ and turns back, and it crosses the $x$-axis at $x = 2$. Which equation could define the polynomial?",
        options: ["$y = (x + 3)^{2}(x - 2)$", "$y = (x + 3)(x - 2)^{2}$", "$y = (x - 3)^{2}(x + 2)$", "$y = (x - 3)(x + 2)^{2}$"],
        correctAnswer: 0,
        explanation: "Touching at $-3$ needs an even power on $(x + 3)$, and crossing at $2$ needs an odd power on $(x - 2)$. Putting the square on $(x - 2)$ swaps the two behaviors, and the versions with $(x - 3)$ and $(x + 2)$ have their zeros at $3$ and $-2$.",
      },
      {
        question: "The function $f$ is defined by $f(x) = x^{3}(x - 7)^{4}$. What does the graph of $y = f(x)$ do at $x = 0$ and at $x = 7$?",
        options: ["It touches the $x$-axis at $x = 0$ and crosses it at $x = 7$", "It crosses the $x$-axis at $x = 0$ and crosses it at $x = 7$", "It crosses the $x$-axis at $x = 0$ and touches it at $x = 7$", "It touches the $x$-axis at $x = 0$ and touches it at $x = 7$"],
        correctAnswer: 2,
        explanation: "The zero at $0$ has multiplicity $3$, which is odd, so the graph crosses there. The zero at $7$ has multiplicity $4$, which is even, so the graph touches and turns back. A repeated zero touches only when its multiplicity is even, so the other three descriptions are wrong at one zero or both.",
      },
      {
        question: "The graph of $y = (x - 1)^{k}(x + 4)$ touches the $x$-axis at $x = 1$ without crossing it, where $k$ is a positive integer. Which could be the value of $k$?",
        options: ["$1$", "$4$", "$3$", "$5$"],
        correctAnswer: 1,
        explanation: "The graph touches without crossing only at a zero of even multiplicity, and $4$ is the only even value offered. With $k = 1$, $3$ or $5$ the multiplicity is odd, so the graph would cross the axis at $x = 1$.",
      },
      {
        question: "The function $f$ is defined by $f(x) = (x - 3)^{2}(x + 2)$, and $f(2) = 4$. Which statement describes the values of $f(x)$ for $x$ close to $3$ but not equal to $3$?",
        options: ["Positive on both sides of $x = 3$", "Negative on both sides of $x = 3$", "Positive on the left of $x = 3$ only", "Negative on the left of $x = 3$ only"],
        correctAnswer: 0,
        explanation: "The zero at $3$ has even multiplicity, so the graph touches the axis and stays on the same side. Because $f(2) = 4$ is positive, it is positive on both sides; for example $f(4) = 6$. A change of sign at $3$ would need an odd multiplicity, and near $3$ both $(x - 3)^{2}$ and $(x + 2)$ are positive.",
      },
      {
        question: "A student sketches $y = (x + 5)^{3}(x - 2)^{2}(x - 9)$ and must mark where the curve passes through the $x$-axis to the other side. Which $x$-values should be marked?",
        options: ["$x = 2$ and $x = 9$", "$x = -5$ and $x = 2$", "$x = -5$ and $x = 9$", "$x = 5$ and $x = -9$"],
        correctAnswer: 2,
        explanation: "The graph crosses at zeros of odd multiplicity: $-5$ (multiplicity $3$) and $9$ (multiplicity $1$). At $x = 2$ the multiplicity is $2$, so the graph only touches, which rules out the two pairs that include $2$. The pair $5$ and $-9$ has the signs of the zeros wrong.",
      },
    ],
  },
  ["How do the degree and the leading coefficient set a polynomial's end behavior?"]: {
    kind: "concept",
    more: [
      {
        question: "In the $xy$-plane, the graph of a polynomial function $f$ goes down on the far left and down on the far right. Which could define $f$?",
        options: ["$f(x) = 2x^{6} - x^{3} + 1$", "$f(x) = -2x^{6} + x^{3} + 1$", "$f(x) = -2x^{5} + x^{3} + 1$", "$f(x) = 2x^{5} - x^{3} + 1$"],
        correctAnswer: 1,
        explanation: "Both ends going down needs an even degree with a negative leading coefficient, which is $-2x^{6} + x^{3} + 1$. With $2x^{6}$ both ends go up, and the two functions of degree $5$ have ends that go opposite ways.",
      },
      {
        question: "The function $g$ is defined by $g(x) = (3 - x)(x + 1)^{2}(x + 4)$. Which describes the ends of the graph of $y = g(x)$ in the $xy$-plane?",
        options: ["Up on the left and up on the right", "Down on the left and up on the right", "Up on the left and down on the right", "Down on the left and down on the right"],
        correctAnswer: 3,
        explanation: "Multiplying the leading terms gives $(-x)(x^{2})(x) = -x^{4}$: even degree, negative leading coefficient, so both ends go down. Both ends up overlooks the negative sign in $(3 - x)$, and the two answers with opposite ends would need an odd degree.",
      },
    ],
  },
  ["Must a polynomial of odd degree have a real zero?"]: {
    kind: "concept",
    more: [
      {
        question: "Exactly one of these functions has no real zeros. Which one is it?",
        options: ["$y = x^{3} + 9$", "$y = x^{5} + 9$", "$y = x^{4} - 9$", "$y = x^{4} + 9$"],
        correctAnswer: 3,
        explanation: "$x^{4} + 9$ is at least $9$ for every real $x$, so it is never zero; an even degree does not force a real zero. The functions of degree $3$ and $5$ have odd degree, so each must cross the $x$-axis, and $x^{4} - 9 = 0$ when $x^{2} = 3$.",
      },
      {
        question: "A student says that every cubic polynomial with real coefficients has at least one real zero. Which reason supports the claim?",
        options: ["Its two ends go opposite ways, so it crosses the $x$-axis", "Its two ends go the same way, so it crosses the $x$-axis", "Its degree is $3$, so it crosses the $x$-axis $3$ times", "Its graph has $2$ turning points, one on each side of the axis"],
        correctAnswer: 0,
        explanation: "An odd degree sends one end up and the other down, so the graph must cross the $x$-axis somewhere. Ends that go the same way describe an even degree, a cubic can have just one real zero, as $x^{3} + 1$ does, and a cubic need not have any turning points, as $x^{3}$ shows.",
      },
    ],
  },
  ["How do you write a polynomial from its zeros and one other point?"]: {
    kind: "calc",
    more: [
      {
        question: "A quadratic function has zeros $1$ and $5$, so it can be written as $y = a(x - 1)(x - 5)$. Its graph passes through the point $(3, -12)$. What is the value of $a$?",
        options: ["$-3$", "$1$", "$3$", "$12$"],
        correctAnswer: 2,
        explanation: "Substitute the point: $-12 = a(3 - 1)(3 - 5) = a(2)(-2) = -4a$, so $a = 3$. The value $-3$ loses the negative from $(3 - 5)$, $1$ assumes the leading coefficient without checking the point, and $12$ is the $y$-value with its sign dropped.",
      },
      {
        question: "A quadratic function has zeros $-3$ and $2$, and its graph in the $xy$-plane crosses the $y$-axis at $(0, 12)$. Which equation defines the function?",
        options: ["$y = 2(x + 3)(x - 2)$", "$y = -2(x + 3)(x - 2)$", "$y = (x + 3)(x - 2)$", "$y = -2(x - 3)(x + 2)$"],
        correctAnswer: 1,
        explanation: "Write $y = a(x + 3)(x - 2)$ and substitute $(0, 12)$: $12 = a(3)(-2) = -6a$, so $a = -2$. With $a = 2$ the $y$-intercept is $-12$, with $a = 1$ it is $-6$, and $-2(x - 3)(x + 2)$ has its zeros at $3$ and $-2$.",
      },
      {
        question: "The graph of a cubic function $p$ meets the $x$-axis only at $x = -1$, $x = 0$ and $x = 2$, and it passes through the point $(1, 6)$. What is $p(3)$?",
        options: ["$36$", "$12$", "$-12$", "$-36$"],
        correctAnswer: 3,
        explanation: "Write $p(x) = a\\,x(x + 1)(x - 2)$. Then $p(1) = a(1)(2)(-1) = -2a = 6$, so $a = -3$, and $p(3) = -3(3)(4)(1) = -36$. The value $36$ uses $a = 3$, $12$ assumes $a = 1$, and $-12$ uses $a = -1$.",
      },
      {
        question: "A quadratic function has zeros $-4$ and $4$, and its graph passes through the point $(0, -8)$. In the form $y = a(x + 4)(x - 4)$, what is the value of $a$?",
        options: ["$\\frac{1}{2}$", "$-\\frac{1}{2}$", "$2$", "$-2$"],
        correctAnswer: 0,
        explanation: "Substitute the point: $-8 = a(4)(-4) = -16a$, so $a = \\frac{-8}{-16} = \\frac{1}{2}$. The value $-\\frac{1}{2}$ loses a negative sign, and $2$ and $-2$ divide $16$ by $8$, the wrong way round.",
      },
      {
        question: "The graph of a quadratic function touches the $x$-axis only at $x = 2$ and passes through the point $(0, -12)$. Which equation defines the function?",
        options: ["$y = 3(x - 2)^{2}$", "$y = -3(x - 2)^{2}$", "$y = -3(x + 2)^{2}$", "$y = -12(x - 2)^{2}$"],
        correctAnswer: 1,
        explanation: "A single touching point at $2$ means $y = a(x - 2)^{2}$. Substituting $(0, -12)$ gives $-12 = a(4)$, so $a = -3$. With $a = 3$ the graph passes through $(0, 12)$, $(x + 2)^{2}$ puts the zero at $-2$, and $a = -12$ uses the $y$-intercept as the leading coefficient.",
      },
      {
        question: "The path of a water jet is modeled by a quadratic function whose zeros are $x = 0$ and $x = 12$, where $x$ is the horizontal distance in meters. The jet is $10$ meters high at $x = 2$. According to the model, how high is it, in meters, at $x = 6$?",
        options: ["$36$", "$10$", "$18$", "$30$"],
        correctAnswer: 2,
        explanation: "Write $y = a\\,x(x - 12)$. At $x = 2$: $10 = a(2)(-10) = -20a$, so $a = -\\frac{1}{2}$. At $x = 6$: $y = -\\frac{1}{2}(6)(-6) = 18$. The value $36$ assumes $a = -1$, $10$ repeats the given height, and $30$ scales the height in proportion to $x$.",
      },
    ],
  },
  ["How do you find a polynomial's $y$-intercept, and why is it the fastest check when matching an equation to a graph?"]: {
    kind: "calc",
    more: [
      {
        question: "The function $p$ is defined by $p(x) = 4x^{3} - 7x^{2} + 2x - 9$. Which point is the $y$-intercept of the graph of $y = p(x)$ in the $xy$-plane?",
        options: ["$(-9, 0)$", "$(0, 4)$", "$(0, 9)$", "$(0, -9)$"],
        correctAnswer: 3,
        explanation: "Substituting $x = 0$ leaves only the constant term, so the $y$-intercept is $(0, -9)$. The point $(-9, 0)$ is on the $x$-axis, $(0, 4)$ uses the leading coefficient, and $(0, 9)$ drops the negative sign.",
      },
      {
        question: "Four sketches are compared with the equation $y = (x + 2)(x - 3)(x + 4)$ by checking the point where $x = 0$. What is $y$ at that point?",
        options: ["$24$", "$3$", "$-24$", "$9$"],
        correctAnswer: 2,
        explanation: "Substitute $x = 0$ and multiply the constants: $(2)(-3)(4) = -24$. The value $24$ loses the negative sign, $3$ adds the constants $2 - 3 + 4$, and $9$ adds them without their signs.",
      },
      {
        question: "A graph of $y = -(x + 2)^{2}(x - 5)$ is drawn in the $xy$-plane. What is the $y$-coordinate of the point where it crosses the $y$-axis?",
        options: ["$-20$", "$20$", "$10$", "$-10$"],
        correctAnswer: 1,
        explanation: "At $x = 0$: $-(2)^{2}(-5) = -(4)(-5) = 20$. The value $-20$ ignores the negative sign in front, $10$ forgets to square the $2$, and $-10$ makes both of those slips.",
      },
      {
        question: "The graph of a cubic function crosses the $y$-axis at $18$. Which equation could define the function?",
        options: ["$y = 2(x + 3)(x - 1)(x - 3)$", "$y = 2(x - 3)(x + 1)(x + 3)$", "$y = (x + 3)(x - 1)(x - 3)$", "$y = 3(x + 3)(x - 1)(x - 3)$"],
        correctAnswer: 0,
        explanation: "Substituting $x = 0$ in $2(x + 3)(x - 1)(x - 3)$ gives $2(3)(-1)(-3) = 18$. The version with the signs reversed gives $2(-3)(1)(3) = -18$, the one with no number in front gives $9$, and the one with $3$ in front gives $27$.",
      },
      {
        question: "The function $f$ is defined by $f(x) = (x - 4)^{2} + 3$. What is the $y$-intercept of the graph of $y = f(x)$?",
        options: ["$3$", "$19$", "$-13$", "$11$"],
        correctAnswer: 1,
        explanation: "Substitute $x = 0$: $(-4)^{2} + 3 = 16 + 3 = 19$. The value $3$ is the $y$-coordinate of the vertex, $-13$ takes $(-4)^{2}$ as $-16$, and $11$ doubles $4$ where it should be squared.",
      },
      {
        question: "The height of a ball, in meters, $t$ seconds after it is thrown is modeled by $h(t) = -2(t - 6)(t + 1)$. According to the model, from what height, in meters, is the ball thrown?",
        options: ["$12$", "$-12$", "$6$", "$-6$"],
        correctAnswer: 0,
        explanation: "The ball is thrown at $t = 0$: $h(0) = -2(-6)(1) = 12$. The value $-12$ loses a negative sign, $6$ is the time at which the ball lands, and $-6$ leaves out the factor $-2$ in front.",
      },
    ],
  },
  ["A polynomial's graph has $3$ turning points and crosses the $x$-axis $4$ times. What is the least possible degree?"]: {
    kind: "calc",
    more: [
      {
        question: "The graph of a polynomial function has exactly $9$ turning points and crosses the $x$-axis at exactly $4$ points. What is the least possible degree of the polynomial?",
        options: ["$9$", "$4$", "$10$", "$13$"],
        correctAnswer: 2,
        explanation: "The degree is at least the number of turning points plus one, $9 + 1 = 10$, and at least the number of real zeros, $4$. The larger requirement is $10$. The value $9$ forgets the plus one, $4$ uses only the zeros, and $13$ adds the two counts.",
      },
      {
        question: "The graph of a polynomial function has exactly $1$ turning point and crosses the $x$-axis at exactly $2$ points. What is the least possible degree of the polynomial?",
        options: ["$1$", "$3$", "$4$", "$2$"],
        correctAnswer: 3,
        explanation: "The degree is at least $1 + 1 = 2$ from the turning point and at least $2$ from the zeros, so the least degree is $2$, as for a parabola. The value $1$ is the number of turning points, $3$ adds the two counts, and $4$ is possible but not the least.",
      },
      {
        question: "A polynomial has degree $8$. Its graph can change between rising and falling at most how many times?",
        options: ["$8$", "$9$", "$4$", "$7$"],
        correctAnswer: 3,
        explanation: "A polynomial of degree $n$ has at most $n - 1$ turning points, so the most here is $8 - 1 = 7$. The value $8$ is the greatest number of real zeros, $9$ adds one where it should subtract, and $4$ halves the degree.",
      },
      {
        question: "The graph of a polynomial function has exactly $7$ turning points and crosses the $x$-axis at exactly $4$ points. What is the least possible degree of the polynomial?",
        options: ["$8$", "$7$", "$4$", "$11$"],
        correctAnswer: 0,
        explanation: "Turning points need a degree of at least $7 + 1 = 8$, and the zeros need a degree of at least $4$, so the least possible degree is $8$. The value $7$ forgets the plus one, $4$ uses only the zeros, and $11$ adds the two counts.",
      },
      {
        question: "A student sketches four curves, each claimed to be a polynomial function of degree $6$. The curves have $1$, $3$, $5$ and $6$ turning points. Which number of turning points shows that a curve cannot be right?",
        options: ["$5$", "$6$", "$3$", "$1$"],
        correctAnswer: 1,
        explanation: "A polynomial of degree $6$ has at most $6 - 1 = 5$ turning points, so $6$ is impossible. The numbers $5$, $3$ and $1$ are all possible for degree $6$; for example $y = x^{6}$ has $1$ turning point.",
      },
      {
        question: "The graph of a polynomial function has exactly $3$ turning points and crosses the $x$-axis at exactly $2$ points. Which of these could NOT be the degree of the polynomial?",
        options: ["$4$", "$6$", "$3$", "$8$"],
        correctAnswer: 2,
        explanation: "Three turning points need a degree of at least $3 + 1 = 4$, so degree $3$ is impossible: a cubic has at most $2$ turning points. Degrees $4$, $6$ and $8$ all allow $3$ turning points and $2$ crossings, since those are only upper limits.",
      },
    ],
  },
}
