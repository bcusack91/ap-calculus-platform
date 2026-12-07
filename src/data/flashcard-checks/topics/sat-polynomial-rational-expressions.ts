import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-polynomial-rational-expressions`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Can you cancel terms (things being added) in a rational expression?`]: {
    question: r`Which expression is equal to $\frac{x-2}{x+4}$ for every value of $x$ at which both are defined?`,
    options: [r`$\frac{(x-2)+(x+7)}{(x+4)+(x+7)}$`, r`$\frac{(x-2)-(x+7)}{(x+4)-(x+7)}$`, r`$\frac{(x-2)(x+7)}{(x+4)(x+7)}$`, r`$\frac{(x-2)^{2}}{(x+4)^{2}}$`],
    correctAnswer: 2,
    explanation: r`Only a common FACTOR cancels, so multiplying the top and the bottom by $(x+7)$ leaves the value unchanged. Adding $(x+7)$ to both, or subtracting it from both, changes the value because terms that are added cannot be cancelled. Squaring both parts gives the square of the fraction, not the fraction.`,
  },
  [r`What is an extraneous solution?`]: {
    question: r`A student solves $\frac{x^{2}}{x-4} = \frac{16}{x-4}$ by multiplying both sides by $x-4$, which gives $x^{2} = 16$. What is the complete solution of the original equation?`,
    options: [r`$x = -4$ only`, r`$x = 4$ only`, r`$x = 4$ and $x = -4$`, r`No value of $x$ works`],
    correctAnswer: 0,
    explanation: r`$x^{2} = 16$ gives $x = 4$ and $x = -4$, but $x = 4$ makes the denominator $x - 4$ zero, so it is extraneous and is thrown out. $x = -4$ checks: both sides equal $-2$. Keeping both answers skips the check, keeping $4$ keeps the wrong one, and saying nothing works discards a valid answer.`,
  },
  [r`How do you add two fractions with different denominators?`]: {
    question: r`For $x \neq 0$, which single fraction is equal to $\frac{x}{4} + \frac{2}{3x}$?`,
    options: [r`$\frac{x+2}{3x+4}$`, r`$\frac{x+2}{12x}$`, r`$\frac{3x^{2}+8}{3x+4}$`, r`$\frac{3x^{2}+8}{12x}$`],
    correctAnswer: 3,
    explanation: r`The LCD is $12x$: $\frac{x}{4} = \frac{3x^{2}}{12x}$ and $\frac{2}{3x} = \frac{8}{12x}$, so the sum is $\frac{3x^{2}+8}{12x}$. Adding tops and adding bottoms gives $\frac{x+2}{3x+4}$. Putting the old numerators over the LCD without converting them gives $\frac{x+2}{12x}$, and adding the denominators instead of using the LCD gives $\frac{3x^{2}+8}{3x+4}$.`,
  },
  [r`How do you divide rational expressions?`]: {
    question: r`A student divides one rational expression by another: $\frac{x+4}{x-1} \div \frac{x+4}{2x}$. After flipping, factoring and cancelling, which result is correct wherever the expressions are defined?`,
    options: [r`$\frac{x-1}{2x}$`, r`$\frac{2x}{x-1}$`, r`$\frac{(x+4)^{2}}{2x(x-1)}$`, r`$\frac{2x(x+4)}{x-1}$`],
    correctAnswer: 1,
    explanation: r`Flip the second fraction and multiply: $\frac{x+4}{x-1} \cdot \frac{2x}{x+4}$, and the factor $(x+4)$ cancels to leave $\frac{2x}{x-1}$. Multiplying without flipping gives $\frac{(x+4)^{2}}{2x(x-1)}$. Flipping the first fraction instead gives $\frac{x-1}{2x}$, and failing to cancel $(x+4)$ after the flip leaves it in the numerator.`,
  },
  [r`When is a rational expression equal to zero?`]: {
    question: r`A function is defined by $h(x) = \frac{(x-6)(x+2)}{x+2}$. Which input or inputs make the output of $h$ zero?`,
    options: [r`$x = -2$ only`, r`$x = 6$ only`, r`$x = -6$ only`, r`$x = 6$ and $x = -2$`],
    correctAnswer: 1,
    explanation: r`A fraction is zero where its numerator is zero and its denominator is not. The numerator is zero at $x = 6$ and $x = -2$, but $x = -2$ also makes the denominator zero, so the expression is undefined there and only $x = 6$ works. $x = -6$ comes from a sign slip when reading the factor $(x-6)$.`,
  },
  [r`After simplifying $\frac{(x-3)(x+2)}{(x-3)(x+5)}$ to $\frac{x+2}{x+5}$, is $x = 3$ in the domain?`]: {
    question: r`A student simplifies $\frac{(x+1)(x-6)}{(x+1)(x+4)}$ to $\frac{x-6}{x+4}$. At which values of $x$ is the ORIGINAL expression undefined?`,
    options: [r`$x = -4$ only`, r`$x = 6$ and $x = -4$`, r`$x = 1$ and $x = 4$`, r`$x = -1$ and $x = -4$`],
    correctAnswer: 3,
    explanation: r`The original denominator $(x+1)(x+4)$ is zero at $x = -1$ and $x = -4$, and cancelling $(x+1)$ does not put $x = -1$ back in the domain. Answering $x = -4$ only reads the restriction from the simplified form. $x = 6$ is a zero of the numerator, and $x = 1$ and $x = 4$ have the signs reversed.`,
  },
  [r`How do you solve a rational equation?`]: {
    question: r`What is the solution of $\frac{2}{x} + \frac{1}{3} = \frac{4}{x}$?`,
    options: [r`$x = 6$`, r`$x = 18$`, r`$x = -12$`, r`$x = 2$`],
    correctAnswer: 0,
    explanation: r`Multiply every term by the LCD $3x$: $6 + x = 12$, so $x = 6$, and it checks because $\frac{1}{3} + \frac{1}{3} = \frac{4}{6}$. Getting $18$ comes from adding $\frac{2}{x}$ to the right side instead of subtracting it. Getting $-12$ comes from adding tops and bottoms on the left, and $2$ comes from not multiplying every term by the full LCD.`,
  },
  [r`What is a rational expression, and what is the first step in simplifying one?`]: {
    question: r`A teacher writes $\frac{x^{2}-x-12}{x^{2}-16}$ on the board and asks the class to reduce it by factoring the top and the bottom. Assuming $x \neq 4$ and $x \neq -4$, which reduced form is correct?`,
    options: [r`$\frac{x-3}{x-4}$`, r`$\frac{x+12}{16}$`, r`$\frac{x+3}{x+4}$`, r`$\frac{x+3}{x-4}$`],
    correctAnswer: 2,
    explanation: r`Factor first: $\frac{(x-4)(x+3)}{(x-4)(x+4)}$, then cancel $(x-4)$ to get $\frac{x+3}{x+4}$. $\frac{x+12}{16}$ comes from crossing out the $x^{2}$ terms, which are not factors. $\frac{x-3}{x-4}$ comes from factoring the top with the wrong signs, and $\frac{x+3}{x-4}$ from cancelling $(x+4)$ instead of $(x-4)$.`,
  },
  [r`How do you simplify a fraction of monomials such as $\frac{6x^{3}}{15x}$?`]: {
    question: r`A rectangle has an area of $12x^{5}$ square units and a length of $18x^{2}$ units, where $x > 0$. Which expression gives its width (area divided by length) in units?`,
    options: [r`$\frac{2x^{7}}{3}$`, r`$\frac{2x^{3}}{3}$`, r`$\frac{3x^{3}}{2}$`, r`$\frac{2}{3x^{3}}$`],
    correctAnswer: 1,
    explanation: r`$\frac{12x^{5}}{18x^{2}}$: divide $12$ and $18$ by $6$ to get $\frac{2}{3}$, and subtract exponents, $5 - 2 = 3$, to get $\frac{2x^{3}}{3}$. An exponent of $7$ comes from adding the exponents. $\frac{3x^{3}}{2}$ flips the number part, and $\frac{2}{3x^{3}}$ puts the leftover power of $x$ on the bottom.`,
  },
  [r`What does $\frac{a - b}{b - a}$ simplify to?`]: {
    question: r`The top and the bottom of $\frac{x^{2}-25}{5-x}$ contain factors that are opposites of each other. Assuming $x \neq 5$, which reduced form is correct?`,
    options: [r`$x + 5$`, r`$x - 5$`, r`$5 - x$`, r`$-x - 5$`],
    correctAnswer: 3,
    explanation: r`$x^{2} - 25 = (x-5)(x+5)$ and $5 - x = -(x - 5)$, so the fraction is $\frac{(x-5)(x+5)}{-(x-5)} = -(x+5) = -x - 5$. Answering $x + 5$ treats $x - 5$ and $5 - x$ as the same factor and loses the minus sign. $x - 5$ and $5 - x$ keep the wrong factor after cancelling.`,
  },
  [r`A numerator has a common factor, as in $\frac{3x + 12}{x + 4}$. How do you simplify?`]: {
    question: r`Both the top and the bottom of $\frac{6x-18}{x^{2}-3x}$ have a common factor that can be pulled out. Assuming $x \neq 0$ and $x \neq 3$, which reduced form is correct?`,
    options: [r`$\frac{6}{x}$`, r`$\frac{6}{x-3}$`, r`$\frac{12}{x}$`, r`$\frac{x}{6}$`],
    correctAnswer: 0,
    explanation: r`Factor both parts first: $\frac{6(x-3)}{x(x-3)}$, then cancel $(x-3)$ to get $\frac{6}{x}$. $\frac{12}{x}$ comes from cancelling term by term, $\frac{6x}{x^{2}}$ and $\frac{-18}{-3x}$, and adding the results. $\frac{6}{x-3}$ cancels the wrong factor, and $\frac{x}{6}$ is upside down.`,
  },
  [r`For what values is a rational expression undefined?`]: {
    question: r`A calculator shows an error when certain numbers are entered for $x$ in $\frac{x-1}{x^{2}-5x-14}$, because it is asked to divide by zero. Which inputs cause the error?`,
    options: [r`$x = -7$ and $x = 2$`, r`$x = 1$ only`, r`$x = 7$ and $x = -2$`, r`$x = 0$ and $x = 5$`],
    correctAnswer: 2,
    explanation: r`Set the denominator to zero: $x^{2} - 5x - 14 = (x-7)(x+2) = 0$, so $x = 7$ and $x = -2$. $x = -7$ and $x = 2$ have the signs reversed. $x = 1$ is where the numerator is zero, which makes the expression $0$, not undefined, and $x = 0$ and $x = 5$ come from ignoring the $-14$.`,
  },
  [r`Substituting $x = c$ into a rational expression gives $\frac{0}{0}$. What does that tell you?`]: {
    question: r`In a rational expression $\frac{p(x)}{q(x)}$, where $p$ and $q$ are polynomials, $p(4) = 0$ and $q(4) = 0$. Which statement must be true?`,
    options: [r`$(x - 4)$ is a factor of $q(x)$ but not $p(x)$`, r`$(x - 4)$ is a factor of both $p(x)$ and $q(x)$`, r`The value of the expression at $x = 4$ is $0$`, r`The value of the expression at $x = 4$ is $1$`],
    correctAnswer: 1,
    explanation: r`A polynomial that equals $0$ at $x = 4$ has $(x - 4)$ as a factor, and here that is true of both the top and the bottom. The expression is undefined at $x = 4$ because the denominator is zero, so it has no value there, neither $0$ nor $1$. Since $p(4) = 0$, $(x - 4)$ cannot fail to be a factor of $p(x)$.`,
  },
  [r`On the graph of a rational function, what is the difference between a hole and a vertical asymptote?`]: {
    question: r`Which statement describes the graph of $f(x) = \frac{x^{2}-49}{x^{2}-6x-7}$?`,
    options: [r`Hole at $x = 7$, vertical asymptote at $x = -1$`, r`Hole at $x = -1$, vertical asymptote at $x = 7$`, r`Vertical asymptotes at $x = 7$ and at $x = -1$`, r`Hole at $x = -7$, vertical asymptote at $x = 1$`],
    correctAnswer: 0,
    explanation: r`Factor: $\frac{(x-7)(x+7)}{(x-7)(x+1)}$. The factor $(x-7)$ cancels, so $x = 7$ is a hole, and $(x+1)$ stays in the denominator, so $x = -1$ is a vertical asymptote. Swapping them mixes up which factor cancels, two asymptotes skips the factoring, and $x = -7$ is a zero of the numerator only.`,
  },
  [r`How do you find the coordinates of a hole?`]: {
    question: r`When $f(x) = \frac{x^{2}+3x-4}{x^{2}+6x+8}$ is reduced, one factor cancels, which leaves a single missing point on the curve. What are the coordinates of that missing point?`,
    options: [r`$\left(-4, 0\right)$`, r`$\left(-4, -\frac{5}{2}\right)$`, r`$\left(4, \frac{1}{2}\right)$`, r`$\left(-4, \frac{5}{2}\right)$`],
    correctAnswer: 3,
    explanation: r`Factor: $\frac{(x+4)(x-1)}{(x+4)(x+2)}$ simplifies to $\frac{x-1}{x+2}$, so the hole is at $x = -4$ with $y = \frac{-5}{-2} = \frac{5}{2}$. A $y$-value of $0$ treats $\frac{0}{0}$ as zero, and $-\frac{5}{2}$ loses a sign when dividing two negatives. Using $x = 4$ takes the wrong sign for the zero of $(x+4)$.`,
  },
  [r`A rational function simplifies to a line, such as $\frac{2x^{2} + 3x - 2}{x + 2} = 2x - 1$. What does its graph look like?`]: {
    question: r`When $g(x) = \frac{3x^{2}-5x-2}{x-2}$ is plotted, every point lies along one linear path, but the path has one gap. What are the coordinates of the gap?`,
    options: [r`$(2, 0)$`, r`$(-2, -5)$`, r`$(2, 7)$`, r`$(0, 1)$`],
    correctAnswer: 2,
    explanation: r`$3x^{2} - 5x - 2 = (3x+1)(x-2)$, so $g(x) = 3x + 1$ with the point at $x = 2$ missing, and $3(2) + 1 = 7$. $(2, 0)$ uses the numerator's value instead of the simplified line. $(-2, -5)$ uses the wrong sign for the zero of $(x-2)$, and $(0, 1)$ is the line's $y$-intercept, which is still on the graph.`,
  },
  [r`How do you find the horizontal asymptote of a rational function?`]: {
    question: r`Four rational functions are listed below. As $x$ grows very large, the outputs of exactly one of them get closer and closer to $2$. Which one?`,
    options: [r`$f(x) = \frac{6x^{2}+1}{3x^{2}-5}$`, r`$f(x) = \frac{2x^{3}+1}{x^{2}-5}$`, r`$f(x) = \frac{2x+1}{x^{2}-5}$`, r`$f(x) = \frac{3x^{2}+2}{6x^{2}+1}$`],
    correctAnswer: 0,
    explanation: r`With equal degrees the asymptote is the ratio of leading coefficients, $\frac{6}{3} = 2$. When the top has the higher degree ($x^{3}$ over $x^{2}$) there is no horizontal asymptote, and when the top has the lower degree ($x$ over $x^{2}$) it is $y = 0$. $\frac{3x^{2}+2}{6x^{2}+1}$ has $y = \frac{1}{2}$: the $2$ there is the ratio of the constants, which does not matter.`,
  },
  [r`What does a horizontal asymptote tell you about a function?`]: {
    question: r`A pond is stocked with fish, and the number of fish $t$ years later is modeled by $P(t) = \frac{600t + 50}{t + 2}$ for $t \geq 0$. What does the model predict as $t$ becomes very large?`,
    options: [r`It levels off near $25$ fish`, r`It levels off near $300$ fish`, r`It grows without any upper limit`, r`It levels off near $600$ fish`],
    correctAnswer: 3,
    explanation: r`The degrees are equal, so the horizontal asymptote is the ratio of leading coefficients, $\frac{600}{1} = 600$, and that is the long-run value. $25$ is $P(0)$, the starting value, not the long-run one. $300$ divides $600$ by the constant $2$, and unlimited growth would need the top to have a higher degree than the bottom.`,
  },
  [r`How do you find the $x$-intercept and the $y$-intercept of $f(x) = \frac{x - 4}{x + 6}$?`]: {
    question: r`The graph of $f(x) = \frac{2x-6}{x+4}$ crosses each coordinate axis exactly once. Where does it cross the horizontal axis, and where does it cross the vertical axis?`,
    options: [r`$x$-intercept $-4$, $y$-intercept $-\frac{3}{2}$`, r`$x$-intercept $3$, $y$-intercept $-\frac{3}{2}$`, r`$x$-intercept $-3$, $y$-intercept $\frac{3}{2}$`, r`$x$-intercept $-\frac{3}{2}$, $y$-intercept $3$`],
    correctAnswer: 1,
    explanation: r`The numerator $2x - 6$ is zero at $x = 3$ (the denominator is $7$ there), and $f(0) = \frac{-6}{4} = -\frac{3}{2}$. $x = -4$ is the zero of the denominator, a vertical asymptote and not an intercept. The other two choices reverse the signs or swap which value belongs to which axis.`,
  },
  [r`How do you multiply rational expressions?`]: {
    question: r`Two rational expressions are multiplied: $\frac{x^{2}-1}{x+5} \cdot \frac{2x+10}{x-1}$. After factoring and cancelling, which product is correct wherever the expressions are defined?`,
    options: [r`$x + 1$`, r`$2x - 2$`, r`$2x + 2$`, r`$2x + 10$`],
    correctAnswer: 2,
    explanation: r`Factor: $\frac{(x-1)(x+1)}{x+5} \cdot \frac{2(x+5)}{x-1}$. The factors $(x-1)$ and $(x+5)$ cancel, leaving $2(x+1) = 2x + 2$. $x + 1$ drops the factor $2$ taken out of $2x + 10$. $2x - 2$ cancels $(x+1)$ instead of $(x-1)$, and $2x + 10$ cancels $x^{2} - 1$ against $x - 1$ as if they were the same.`,
  },
  [r`How do you add or subtract rational expressions that already have the same denominator?`]: {
    question: r`For $x \neq 2$, what is $\frac{3x+1}{x-2} - \frac{x-5}{x-2}$ as a single fraction?`,
    options: [r`$\frac{2x-4}{x-2}$`, r`$\frac{4x-4}{x-2}$`, r`$\frac{2x+6}{2x-4}$`, r`$\frac{2x+6}{x-2}$`],
    correctAnswer: 3,
    explanation: r`Keep the denominator and subtract the whole second numerator: $3x + 1 - (x - 5) = 3x + 1 - x + 5 = 2x + 6$. $2x - 4$ on top comes from not distributing the minus to the $-5$. $4x - 4$ comes from adding instead of subtracting, and a denominator of $2x - 4$ comes from adding the denominators too.`,
  },
  [r`How do you find the LCD of two rational expressions?`]: {
    question: r`Two rational expressions have denominators $x^{2}-4x$ and $x^{2}-16$. What is their least common denominator?`,
    options: [r`$x(x-4)(x+4)$`, r`$x(x-4)^{2}(x+4)$`, r`$(x-4)(x+4)$`, r`$x(x-4)$`],
    correctAnswer: 0,
    explanation: r`Factor: $x^{2} - 4x = x(x-4)$ and $x^{2} - 16 = (x-4)(x+4)$. Take each different factor once: $x(x-4)(x+4)$. Multiplying the two denominators together counts $(x-4)$ twice, which is a common denominator but not the least one. The other two choices are each just one of the denominators and leave out a factor of the other.`,
  },
  [r`When you combine $\frac{4}{x + 3} + \frac{1}{x - 3}$ over one denominator, what does each numerator get multiplied by?`]: {
    question: r`When $\frac{3}{x-2} - \frac{2}{x+5}$ is written as one fraction with denominator $(x-2)(x+5)$, what is the numerator?`,
    options: [r`$x + 11$`, r`$x - 16$`, r`$x + 19$`, r`$5x + 11$`],
    correctAnswer: 2,
    explanation: r`Each numerator is multiplied by the factor its own denominator is missing: $3(x+5) - 2(x-2) = 3x + 15 - 2x + 4 = x + 19$. $x + 11$ comes from not distributing the minus to the $-4$. $x - 16$ multiplies each numerator by its own denominator, $3(x-2) - 2(x+5)$, and $5x + 11$ adds instead of subtracting.`,
  },
  [r`What is a complex fraction, and what is the fastest way to simplify one?`]: {
    question: r`The expression $\frac{\frac{2}{x} + \frac{1}{5}}{\frac{2}{x} - \frac{1}{5}}$ has small fractions in both its top and its bottom. Assuming $x \neq 0$ and $x \neq 10$, which equivalent expression has no fractions inside it?`,
    options: [r`$\frac{10-x}{10+x}$`, r`$\frac{10+x}{10-x}$`, r`$\frac{2+x}{2-x}$`, r`$\frac{x+10}{x-10}$`],
    correctAnswer: 1,
    explanation: r`Multiply the top and the bottom by the LCD of the small fractions, $5x$: the top becomes $10 + x$ and the bottom becomes $10 - x$. $\frac{2+x}{2-x}$ comes from not multiplying $\frac{2}{x}$ by the $5$. $\frac{x+10}{x-10}$ reverses the subtraction in the bottom, and $\frac{10-x}{10+x}$ swaps the top and the bottom.`,
  },
  [r`How do you simplify $\frac{1}{2 + \frac{1}{x}}$ or $\frac{\frac{1}{x}}{x + 3}$?`]: {
    question: r`The denominator of $\frac{3}{1 + \frac{2}{x}}$ contains a fraction of its own. Assuming $x \neq 0$ and $x \neq -2$, which equivalent expression is a single ordinary fraction?`,
    options: [r`$\frac{3x}{x+2}$`, r`$\frac{3x+6}{x}$`, r`$\frac{3}{x+2}$`, r`$\frac{6+3x}{2}$`],
    correctAnswer: 0,
    explanation: r`Make the bottom one fraction: $1 + \frac{2}{x} = \frac{x+2}{x}$. Dividing $3$ by it means multiplying by its reciprocal: $3 \cdot \frac{x}{x+2} = \frac{3x}{x+2}$. $\frac{3x+6}{x}$ multiplies without flipping. $\frac{3}{x+2}$ loses the $x$ from the reciprocal, and $\frac{6+3x}{2}$ comes from wrongly splitting the division across the two terms of the denominator, $3 + \frac{3x}{2}$.`,
  },
  [r`How do you rewrite $x^{-1} + y^{-1}$ as a single fraction?`]: {
    question: r`For positive numbers $x$ and $y$, which expression is equal to $\left(x^{-1} + y^{-1}\right)^{-1}$?`,
    options: [r`$\frac{x+y}{xy}$`, r`$x + y$`, r`$\frac{1}{x+y}$`, r`$\frac{xy}{x+y}$`],
    correctAnswer: 3,
    explanation: r`Inside the parentheses, $\frac{1}{x} + \frac{1}{y} = \frac{x+y}{xy}$, and the outer exponent $-1$ takes the reciprocal: $\frac{xy}{x+y}$. $\frac{x+y}{xy}$ stops before the outer reciprocal. $x + y$ applies the exponent $-1$ to each term separately, and $\frac{1}{x+y}$ just adds the bases. Check with $x = 1$ and $y = 2$: the value is $\frac{2}{3}$.`,
  },
  [r`After clearing denominators, your only answer is an excluded value. What is the solution of the equation?`]: {
    question: r`What is the solution of $\frac{1}{x-3} + \frac{1}{x} = \frac{3}{x(x-3)}$?`,
    options: [r`$x = 3$ only`, r`$x = 0$ only`, r`No solution`, r`$x = 6$ only`],
    correctAnswer: 2,
    explanation: r`Multiplying every term by $x(x-3)$ gives $x + (x - 3) = 3$, so $x = 3$. But $x = 3$ makes the denominator $x - 3$ zero, so it is excluded and the equation has no solution. Keeping $x = 3$ skips the check. $x = 0$ is the other excluded value, and $x = 6$ comes from stopping at $2x = 6$.`,
  },
  [r`$\frac{x^{2} + kx - 10}{x - 2}$ simplifies to a polynomial with no remainder. How do you find $k$?`]: {
    question: r`The numerator of $\frac{x^{2}+kx-8}{x+4}$ is divisible by the denominator, so the quotient is $x + c$ for some number $c$ with nothing left over. What must the constant $k$ equal?`,
    options: [r`$k = -2$`, r`$k = 2$`, r`$k = 6$`, r`$k = 4$`],
    correctAnswer: 1,
    explanation: r`$(x+4)$ must be a factor of the top, so the top is $0$ at $x = -4$: $16 - 4k - 8 = 0$, so $k = 2$, and $x^{2} + 2x - 8 = (x+4)(x-2)$. $k = -2$ comes from substituting $x = 4$ instead of $x = -4$. $k = 6$ comes from adding the $8$ instead of subtracting it, and $k = 4$ just copies the number in the denominator.`,
  },
  [r`How do you write the time for a trip, and the rate at which a job gets done, as rational expressions?`]: {
    question: r`A delivery truck drives $150$ miles on a highway at $x$ miles per hour and then $40$ miles through town at $x - 20$ miles per hour, where $x > 20$. Which expression gives the total driving time in hours?`,
    options: [r`$150x + 40(x - 20)$`, r`$\frac{x}{150} + \frac{x - 20}{40}$`, r`$\frac{190}{2x - 20}$`, r`$\frac{150}{x} + \frac{40}{x - 20}$`],
    correctAnswer: 3,
    explanation: r`Time is distance divided by rate, found separately for each part: $\frac{150}{x}$ hours plus $\frac{40}{x-20}$ hours. Multiplying distance by rate does not give a time. $\frac{x}{150} + \frac{x-20}{40}$ has each fraction upside down, and $\frac{190}{2x-20}$ divides the total distance by the sum of the two rates.`,
  },
  [r`Two workers (or pipes) do a job together. What equation gives the time together?`]: {
    question: r`One printer can print a run of posters in $10$ hours working alone, and a second printer can print the same run in $15$ hours alone. How long do they take to print the run working together at those rates?`,
    options: [r`$6$ hours`, r`$25$ hours`, r`$12.5$ hours`, r`$5$ hours`],
    correctAnswer: 0,
    explanation: r`Rates add: $\frac{1}{10} + \frac{1}{15} = \frac{3}{30} + \frac{2}{30} = \frac{1}{6}$ of the run per hour, so the run takes $6$ hours. $25$ hours adds the two times and $12.5$ hours averages them, but working together must be faster than either printer alone. $5$ hours subtracts the times.`,
  },
  [r`You travel the same distance at two different speeds. How do you find the average speed for the whole trip?`]: {
    question: r`A courier rides $40$ miles to a town at $10$ miles per hour and returns along the same $40$ miles at $40$ miles per hour. What is the courier's average speed for the whole round trip?`,
    options: [r`$25$ miles per hour`, r`$20$ miles per hour`, r`$16$ miles per hour`, r`$50$ miles per hour`],
    correctAnswer: 2,
    explanation: r`Total time is $\frac{40}{10} + \frac{40}{40} = 4 + 1 = 5$ hours for $80$ miles, so the average speed is $\frac{80}{5} = 16$ miles per hour. $25$ is the plain average of the two speeds, which ignores that more time is spent at the slower speed. $50$ adds the speeds, and $20$ multiplies them and takes the square root.`,
  },
  [r`Average cost is $A(x) = \frac{F + vx}{x}$. How do you find the number of units for a target average cost?`]: {
    question: r`A club pays $2100$ dollars to rent a hall plus $15$ dollars per guest for food, so the average cost per guest for $g$ guests is $\frac{2100 + 15g}{g}$ dollars. How many guests make the average cost exactly $20$ dollars?`,
    options: [r`$105$ guests`, r`$420$ guests`, r`$140$ guests`, r`$60$ guests`],
    correctAnswer: 1,
    explanation: r`Set $\frac{2100 + 15g}{g} = 20$ and multiply by $g$: $2100 + 15g = 20g$, so $2100 = 5g$ and $g = 420$. $105$ comes from $\frac{2100}{20}$, which ignores the $15$ dollars per guest. $140$ comes from $\frac{2100}{15}$, and $60$ comes from adding $20$ and $15$ instead of subtracting.`,
  },
  [r`Pure acid is added to a solution. How do you write the new concentration?`]: {
    question: r`A tank holds $10$ liters of a solution that is $20$ percent acid by volume. How many liters of pure acid must be added to make the solution $50$ percent acid?`,
    options: [r`$6$ liters`, r`$3$ liters`, r`$16$ liters`, r`$10$ liters`],
    correctAnswer: 0,
    explanation: r`The tank starts with $2$ liters of acid, and adding $x$ liters changes both the acid and the total: $\frac{2 + x}{10 + x} = \frac{1}{2}$ gives $4 + 2x = 10 + x$, so $x = 6$. $3$ liters comes from adding $x$ to the top only. $16$ liters is the new total volume, not the amount added, and $10$ liters leaves out the acid already in the tank.`,
  },
  [r`A fixed cost is shared equally. If more people join, each pays less. What equation do you write?`]: {
    question: r`A group of friends rents a cabin for $240$ dollars, split equally. If $2$ more friends join, each person pays $10$ dollars less. How many friends are in the ORIGINAL group?`,
    options: [r`$8$ friends`, r`$4$ friends`, r`$6$ friends`, r`$12$ friends`],
    correctAnswer: 2,
    explanation: r`$\frac{240}{n} - \frac{240}{n+2} = 10$ gives $480 = 10n(n+2)$, so $n(n+2) = 48$ and $n = 6$. Check: $40$ dollars each drops to $30$ dollars each. $8$ is the size of the group after the two friends join. With $4$ friends the drop is $20$ dollars, and $12$ friends does not give a whole-dollar drop of $10$.`,
  },
  [r`The top of a ratio rises by one percent and the bottom by another. How does the ratio change?`]: {
    question: r`A shop's average sale is its revenue divided by its number of customers. This year revenue rose by $40$ percent and the number of customers rose by $12$ percent. How did the average sale change?`,
    options: [r`It increased by $28$ percent`, r`It increased by $52$ percent`, r`It decreased by $20$ percent`, r`It increased by $25$ percent`],
    correctAnswer: 3,
    explanation: r`Divide the growth factors: $\frac{1.40}{1.12} = 1.25$, a $25$ percent increase. $28$ percent comes from subtracting the percents and $52$ percent from adding them. A $20$ percent decrease comes from dividing the wrong way, $\frac{1.12}{1.40} = 0.8$.`,
  },
}
