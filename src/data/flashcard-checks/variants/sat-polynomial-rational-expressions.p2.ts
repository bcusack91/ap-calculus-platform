import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-polynomial-rational-expressions`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Substituting $x = c$ into a rational expression gives $\frac{0}{0}$. What does that tell you?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Substituting $x = 3$ into $\frac{x^{2}-9}{x^{2}-5x+6}$ gives $\frac{0}{0}$. What does the graph of $y = \frac{x^{2}-9}{x^{2}-5x+6}$ have at $x = 3$?`,
        options: [r`A single hole at $x = 3$`, r`A vertical asymptote at $x = 3$`, r`An $x$-intercept at $x = 3$`, r`A $y$-intercept at $y = 3$`],
        correctAnswer: 0,
        explanation: r`A result of $\frac{0}{0}$ means $(x - 3)$ is a factor of both parts: $\frac{(x-3)(x+3)}{(x-3)(x-2)}$. That factor cancels, so the graph has a hole at $x = 3$. A vertical asymptote needs a factor that stays in the denominator (here $x - 2$), and an $x$-intercept needs the function to be defined there, which it is not.`,
      },
      {
        question: r`For which value of $x$ does substituting into $\frac{x^{2}-x-12}{x^{2}-16}$ give $\frac{0}{0}$, showing that the top and the bottom share a factor?`,
        options: [r`$x = -4$`, r`$x = 4$`, r`$x = -3$`, r`$x = 3$`],
        correctAnswer: 1,
        explanation: r`The top factors as $(x - 4)(x + 3)$ and the bottom as $(x - 4)(x + 4)$, so the shared factor is $(x - 4)$ and $x = 4$ gives $\frac{0}{0}$. At $x = -4$ only the bottom is zero ($\frac{8}{0}$), at $x = -3$ only the top is zero, and at $x = 3$ neither is zero.`,
      },
    ],
  },
  [r`On the graph of a rational function, what is the difference between a hole and a vertical asymptote?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The denominator of $f(x) = \frac{x^{2}+3x-10}{x^{2}-4}$ is zero at two values of $x$. At which one does the graph have a hole rather than a vertical asymptote?`,
        options: [r`$x = -2$`, r`$x = -5$`, r`$x = 2$`, r`$x = 5$`],
        correctAnswer: 2,
        explanation: r`Factor: $\frac{(x+5)(x-2)}{(x-2)(x+2)}$. The factor $(x - 2)$ cancels, so $x = 2$ is a hole. The factor $(x + 2)$ stays in the denominator, so $x = -2$ is the vertical asymptote. The values $-5$ and $5$ come from the numerator's other factor, where the denominator is not zero at all.`,
      },
      {
        question: r`Which statement describes the graph of $g(x) = \frac{(x-3)(x+6)}{(x+6)(x-1)}$?`,
        options: [r`Hole at $x = -6$, vertical asymptote at $x = 1$`, r`Hole at $x = 1$, vertical asymptote at $x = -6$`, r`Hole at $x = 3$, vertical asymptote at $x = 1$`, r`Vertical asymptotes at $x = -6$ and at $x = 1$`],
        correctAnswer: 0,
        explanation: r`The factor $(x + 6)$ is on the top and the bottom, so it cancels and leaves a hole at $x = -6$. The factor $(x - 1)$ stays in the denominator, so $x = 1$ is a vertical asymptote. Swapping the two reverses the rule, $x = 3$ is an $x$-intercept, and calling both zeros asymptotes skips the canceling step.`,
      },
      {
        question: r`When $h(x) = \frac{x^{2}-4x}{x^{3}-16x}$ is factored completely, some factors of the denominator cancel and some stay. How many holes and how many vertical asymptotes does the curve have?`,
        options: [r`One hole and two vertical asymptotes`, r`No holes and three vertical asymptotes`, r`Two holes and one vertical asymptote`, r`Three holes and no vertical asymptotes`],
        correctAnswer: 2,
        explanation: r`Factor: $\frac{x(x-4)}{x(x-4)(x+4)}$. The factors $x$ and $(x - 4)$ cancel, giving holes at $x = 0$ and $x = 4$. Only $(x + 4)$ stays in the denominator, so there is one vertical asymptote, at $x = -4$. Counting three asymptotes skips the canceling, and three holes would need $(x + 4)$ in the numerator too.`,
      },
      {
        question: r`Which function has a graph with a hole at $x = -2$ and a vertical asymptote at $x = 3$?`,
        options: [r`$\frac{x-3}{(x+2)(x-3)}$`, r`$\frac{x-2}{(x-2)(x+3)}$`, r`$\frac{x+2}{(x+2)(x-3)}$`, r`$\frac{1}{(x+2)(x-3)}$`],
        correctAnswer: 2,
        explanation: r`A hole at $x = -2$ needs $(x + 2)$ to cancel, and an asymptote at $x = 3$ needs $(x - 3)$ to stay in the denominator: $\frac{x+2}{(x+2)(x-3)}$. Canceling $(x - 3)$ instead swaps the two features, the version with $(x - 2)$ and $(x + 3)$ has the signs reversed, and with numerator $1$ nothing cancels, so both zeros are asymptotes.`,
      },
      {
        question: r`The graph of $f(x) = \frac{x^{2}-25}{(x-5)(x+3)}$ gets closer and closer to a vertical line without ever touching it. What is the equation of that line?`,
        options: [r`$x = 5$`, r`$x = -3$`, r`$x = -5$`, r`$x = 3$`],
        correctAnswer: 1,
        explanation: r`The numerator is $(x - 5)(x + 5)$, so $(x - 5)$ cancels and $x = 5$ is only a hole. The factor $(x + 3)$ stays in the denominator, so the vertical asymptote is $x = -3$. The value $-5$ is a zero of the numerator (an $x$-intercept), and $x = 3$ has the wrong sign for the factor $(x + 3)$.`,
      },
      {
        question: r`A student says that the graph of $f(x) = \frac{2x-6}{x^{2}-9}$ has vertical asymptotes at both $x = 3$ and $x = -3$. Which correction is right?`,
        options: [r`Only $x = 3$ is one; $x = -3$ is a hole`, r`Neither is one; both of them are holes`, r`Neither is one; both are $x$-intercepts`, r`Only $x = -3$ is one; $x = 3$ is a hole`],
        correctAnswer: 3,
        explanation: r`Factor: $\frac{2(x-3)}{(x-3)(x+3)} = \frac{2}{x+3}$. The factor $(x - 3)$ cancels, so $x = 3$ is a hole, and $(x + 3)$ stays, so $x = -3$ is the only vertical asymptote. The reversed answer swaps the rule, and neither value can be an $x$-intercept because the function is undefined at both.`,
      },
    ],
  },
  [r`How do you find the coordinates of a hole?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The graph of $f(x) = \frac{x^{2}-x-6}{x^{2}-9}$ has one hole. What are the coordinates of the hole?`,
        options: [r`$\left(3, \frac{6}{5}\right)$`, r`$\left(-3, \frac{5}{6}\right)$`, r`$\left(3, \frac{5}{6}\right)$`, r`$\left(3, 0\right)$`],
        correctAnswer: 2,
        explanation: r`Factor: $\frac{(x-3)(x+2)}{(x-3)(x+3)}$ simplifies to $\frac{x+2}{x+3}$. The canceled factor is zero at $x = 3$, and the simplified form gives $\frac{5}{6}$ there. $\frac{6}{5}$ flips the fraction, $x = -3$ is the vertical asymptote, and a $y$-value of $0$ comes from the original numerator instead of the simplified form.`,
      },
      {
        question: r`The function $g(x) = \frac{x^{2}+2x-8}{x^{2}+x-6}$ has a hole in its graph. What is the $y$-coordinate of that hole?`,
        options: [r`$\frac{5}{6}$`, r`$\frac{4}{3}$`, r`$\frac{6}{5}$`, r`$\frac{7}{6}$`],
        correctAnswer: 2,
        explanation: r`Factor: $\frac{(x+4)(x-2)}{(x+3)(x-2)}$ simplifies to $\frac{x+4}{x+3}$, and the hole is at $x = 2$. Substituting $x = 2$ gives $\frac{6}{5}$. $\frac{5}{6}$ is the reciprocal, $\frac{4}{3}$ substitutes $x = 0$ (that is the $y$-intercept, not the hole), and $\frac{7}{6}$ substitutes $x = 3$, which is not the zero of the canceled factor.`,
      },
      {
        question: r`What are the coordinates of the hole in the graph of $h(x) = \frac{(x+1)(x-6)}{(x+1)(x+4)}$?`,
        options: [r`$\left(-1, -\frac{7}{3}\right)$`, r`$\left(-1, \frac{7}{3}\right)$`, r`$\left(1, -1\right)$`, r`$\left(-1, 0\right)$`],
        correctAnswer: 0,
        explanation: r`The factor $(x + 1)$ cancels, so the hole is at $x = -1$. The simplified form $\frac{x-6}{x+4}$ gives $\frac{-7}{3}$ there. $\frac{7}{3}$ drops the negative sign, $(1, -1)$ uses $x = 1$ instead of the zero of $(x + 1)$, and a $y$-value of $0$ comes from substituting into the original numerator.`,
      },
      {
        question: r`The graph of $f(x) = \frac{3x-12}{x^{2}-16}$ has a hole at the point $(4, k)$. What is the value of $k$?`,
        options: [r`$\frac{3}{8}$`, r`$\frac{8}{3}$`, r`$\frac{3}{4}$`, r`$\frac{1}{8}$`],
        correctAnswer: 0,
        explanation: r`Factor: $\frac{3(x-4)}{(x-4)(x+4)}$ simplifies to $\frac{3}{x+4}$. At $x = 4$ this is $\frac{3}{8}$. $\frac{8}{3}$ is the reciprocal, $\frac{3}{4}$ uses $x$ instead of $x + 4$ in the denominator, and $\frac{1}{8}$ loses the factor $3$ that was taken out of the numerator.`,
      },
      {
        question: r`After the common factor $(x + 2)$ is canceled, a rational function $f$ simplifies to $\frac{x-5}{x-1}$. Where is the hole in the graph of $f$?`,
        options: [r`$\left(-2, -\frac{7}{3}\right)$`, r`$\left(-2, \frac{7}{3}\right)$`, r`$\left(2, -3\right)$`, r`$\left(-2, 0\right)$`],
        correctAnswer: 1,
        explanation: r`The canceled factor $(x + 2)$ is zero at $x = -2$. The simplified form gives $\frac{-2-5}{-2-1} = \frac{-7}{-3} = \frac{7}{3}$. $-\frac{7}{3}$ misses that the two negatives cancel, $(2, -3)$ uses $x = 2$ instead of $x = -2$, and a $y$-value of $0$ assumes a hole always sits on the $x$-axis.`,
      },
      {
        question: r`The function $f(x) = \frac{x^{2}-5x}{x^{2}-25}$ is undefined at $x = 5$, where its graph has a hole. What single value would $f(5)$ need to be assigned to fill that hole?`,
        options: [r`$0.5$`, r`$0$`, r`$1$`, r`$2$`],
        correctAnswer: 0,
        explanation: r`Factor: $\frac{x(x-5)}{(x-5)(x+5)}$ simplifies to $\frac{x}{x+5}$, which equals $\frac{5}{10} = 0.5$ at $x = 5$. That is the hole's $y$-coordinate. The values $0$ and $1$ come from treating $\frac{0}{0}$ as $0$ or as $1$, and $2$ is the reciprocal $\frac{10}{5}$.`,
      },
    ],
  },
  [r`A rational function simplifies to a line, such as $\frac{2x^{2} + 3x - 2}{x + 2} = 2x - 1$. What does its graph look like?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Which statement describes the graph of $f(x) = \frac{x^{2}-36}{x+6}$?`,
        options: [r`The line $y = x + 6$ without the point $(-6, 0)$`, r`The line $y = x - 6$ without the point $(-6, -12)$`, r`The line $y = x - 6$ without the point $(6, 0)$`, r`The line $y = x - 6$ with an asymptote at $x = -6$`],
        correctAnswer: 1,
        explanation: r`Since $x^{2} - 36 = (x - 6)(x + 6)$, the function simplifies to $x - 6$ for $x \neq -6$. The removed point is at $x = -6$, where the line has $y = -12$. Keeping $x + 6$ cancels the wrong factor, $(6, 0)$ is an ordinary $x$-intercept that stays on the graph, and a canceled factor makes a hole, not an asymptote.`,
      },
      {
        question: r`For $x \neq \frac{1}{2}$, the points on the graph of $g(x) = \frac{6x^{2}+x-2}{2x-1}$ all lie on one line. What is the slope of that line?`,
        options: [r`$6$`, r`$2$`, r`$3$`, r`$1$`],
        correctAnswer: 2,
        explanation: r`The numerator factors as $(2x - 1)(3x + 2)$, so $g(x) = 3x + 2$ wherever it is defined, and the slope is $3$. The value $6$ is the leading coefficient before simplifying, $2$ is the line's $y$-intercept, and $1$ is the coefficient of $x$ in the original numerator.`,
      },
      {
        question: r`Where does the graph of $h(x) = \frac{x^{2}+x-20}{x+5}$ cross the $x$-axis?`,
        options: [r`Only at $x = -5$`, r`Only at $x = 4$`, r`At $x = 4$ and $x = -5$`, r`Only at $x = -4$`],
        correctAnswer: 1,
        explanation: r`The numerator is $(x + 5)(x - 4)$, so the graph is the line $y = x - 4$ with the point at $x = -5$ removed. The line crosses the $x$-axis at $x = 4$. At $x = -5$ the function is undefined (and the missing point is $(-5, -9)$, not on the axis), and $x = -4$ has the wrong sign.`,
      },
      {
        question: r`The graph of $f(x) = \frac{2x^{2}+9x+4}{x+4}$ is a line with one open circle on it. What is the $y$-coordinate of the open circle?`,
        options: [r`$0$`, r`$9$`, r`$1$`, r`$-7$`],
        correctAnswer: 3,
        explanation: r`The numerator factors as $(2x + 1)(x + 4)$, so the graph is $y = 2x + 1$ with the point at $x = -4$ removed. There, $y = 2(-4) + 1 = -7$. A value of $0$ comes from the unsimplified numerator, $9$ uses $x = 4$ instead of $x = -4$, and $1$ is the line's $y$-intercept.`,
      },
      {
        question: r`Which function has a graph that is the line $y = x + 3$ with the point $(2, 5)$ removed?`,
        options: [r`$\frac{x^{2}+5x+6}{x+2}$`, r`$\frac{x^{2}-x-6}{x-3}$`, r`$\frac{x^{2}-5x+6}{x-2}$`, r`$\frac{x^{2}+x-6}{x-2}$`],
        correctAnswer: 3,
        explanation: r`The missing point at $x = 2$ means the canceled factor is $(x - 2)$, and the line $x + 3$ is what is left: $\frac{(x+3)(x-2)}{x-2} = \frac{x^{2}+x-6}{x-2}$. The version over $x + 2$ gives the right line but removes the point at $x = -2$, the one over $x - 3$ simplifies to $x + 2$, and $\frac{x^{2}-5x+6}{x-2}$ simplifies to $x - 3$.`,
      },
      {
        question: r`For $x \neq 3$, the function $f$ is defined by $f(x) = \frac{5x^{2}-15x}{x-3}$. Which of these numbers is NOT a possible output of $f$?`,
        options: [r`$3$`, r`$15$`, r`$0$`, r`$5$`],
        correctAnswer: 1,
        explanation: r`The numerator is $5x(x - 3)$, so $f(x) = 5x$ for every $x$ except $3$. The graph is the line $y = 5x$ without the point $(3, 15)$, so $15$ is never an output. The outputs $3$, $0$ and $5$ occur at $x = \frac{3}{5}$, $x = 0$ and $x = 1$, where $f$ is defined.`,
      },
    ],
  },
  [r`How do you find the horizontal asymptote of a rational function?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The numerator and the denominator of $f(x) = \frac{8x^{3}-x}{2x^{3}+5}$ are both cubic. Which line does the curve level off toward at the far left and far right?`,
        options: [r`$y = 0$`, r`$y = 0.25$`, r`$y = 4$`, r`$y = 6$`],
        correctAnswer: 2,
        explanation: r`The numerator and denominator both have degree $3$, so the asymptote is the ratio of the leading coefficients: $\frac{8}{2} = 4$. $y = 0$ is the rule for a lower-degree numerator, $0.25$ inverts the ratio, and $6$ subtracts the leading coefficients instead of dividing them.`,
      },
      {
        question: r`As $x$ becomes very large, the values of $g(x) = \frac{5x+7}{x^{2}-9}$ get closer and closer to what number?`,
        options: [r`$0$`, r`$5$`, r`$3$`, r`$-3$`],
        correctAnswer: 0,
        explanation: r`The numerator has degree $1$ and the denominator has degree $2$, so the top is of lower degree and the horizontal asymptote is $y = 0$. The value $5$ divides the leading coefficients as if the degrees were equal, and $3$ and $-3$ are the zeros of the denominator, which give vertical asymptotes.`,
      },
      {
        question: r`Exactly one of these rational functions has a graph with no horizontal asymptote. Which one?`,
        options: [r`$\frac{x^{2}+2}{4x^{2}-1}$`, r`$\frac{x+2}{4x^{2}-1}$`, r`$\frac{2}{4x^{2}-1}$`, r`$\frac{x^{3}+2}{4x^{2}-1}$`],
        correctAnswer: 3,
        explanation: r`There is no horizontal asymptote when the numerator's degree is higher than the denominator's, which happens only for $\frac{x^{3}+2}{4x^{2}-1}$ (degree $3$ over degree $2$). With equal degrees the asymptote is $y = \frac{1}{4}$, and the two functions with a lower-degree numerator both have $y = 0$.`,
      },
      {
        question: r`The terms of $h(x) = \frac{3-10x^{2}}{5x^{2}+2x}$ are not written in descending order. Which line do the outputs of $h$ approach as $x$ grows without bound?`,
        options: [r`$y = 2$`, r`$y = -2$`, r`$y = 0.6$`, r`$y = -5$`],
        correctAnswer: 1,
        explanation: r`Both parts have degree $2$. The leading term of the numerator is $-10x^{2}$, even though it is written last, so the asymptote is $\frac{-10}{5} = -2$. $y = 2$ drops the sign, $0.6$ uses the first-written terms $\frac{3}{5}$, and $-5$ divides $-10$ by the coefficient $2$ of the lower-degree term.`,
      },
      {
        question: r`The graph of $f(x) = \frac{kx^{2}+3}{2x^{2}-7}$, where $k$ is a constant, has the horizontal asymptote $y = 6$. What is the value of $k$?`,
        options: [r`$12$`, r`$3$`, r`$6$`, r`$8$`],
        correctAnswer: 0,
        explanation: r`The degrees are equal, so the asymptote is $\frac{k}{2}$. Setting $\frac{k}{2} = 6$ gives $k = 12$. The value $3$ divides $6$ by $2$ instead of multiplying, $6$ ignores the denominator's leading coefficient, and $8$ adds $2$ to $6$ instead of multiplying.`,
      },
      {
        question: r`The function $f(x) = \frac{(2x-1)(3x+4)}{(x+5)(x-2)}$ is given in factored form. Which line does its curve flatten out toward as $x$ increases without bound?`,
        options: [r`$y = 6$`, r`$y = 5$`, r`$y = 0.4$`, r`$y = 0$`],
        correctAnswer: 0,
        explanation: r`Multiplied out, the numerator starts with $6x^{2}$ and the denominator with $x^{2}$, so the degrees are equal and the asymptote is $\frac{6}{1} = 6$. $y = 5$ adds $2$ and $3$ instead of multiplying, $0.4$ is $f(0)$ (the $y$-intercept), and $y = 0$ would need a numerator of lower degree.`,
      },
    ],
  },
  [r`What does a horizontal asymptote tell you about a function?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A shop's average cost per mug, in dollars, when it makes $x$ mugs is $A(x) = \frac{1800 + 9x}{x}$. The graph of $A$ has the horizontal asymptote $y = 9$. What does that asymptote mean here?`,
        options: [r`The average cost is never more than 9 dollars`, r`The fixed cost drops to 9 dollars as output grows`, r`The average cost nears 9 dollars as output grows`, r`The average cost is 9 dollars for 1800 mugs`],
        correctAnswer: 2,
        explanation: r`A horizontal asymptote is the value the function approaches as $x$ becomes very large, so the average cost gets closer and closer to 9 dollars per mug. The average cost is always above 9 dollars, not below it. The fixed cost stays at 1800 dollars, and at 1800 mugs the average is $\frac{1800 + 16200}{1800} = 10$ dollars.`,
      },
      {
        question: r`The graph of a rational function $f$ has the horizontal asymptote $y = 3$. Which statement about $f$ must be true?`,
        options: [r`$f(x)$ is undefined when the input is $x = 3$`, r`$f(x)$ is equal to $0$ when the input is $x = 3$`, r`$f(x)$ is equal to $3$ when the input is $x = 0$`, r`$f(x)$ gets close to $3$ when $x$ is very large`],
        correctAnswer: 3,
        explanation: r`A horizontal asymptote describes the output for very large inputs: $f(x)$ approaches $3$. It says nothing about the input $x = 3$; being undefined there would be a vertical asymptote or a hole, and an output of $0$ there would be an $x$-intercept. The output at $x = 0$ is the $y$-intercept, which the asymptote does not fix.`,
      },
    ],
  },
  [r`How do you find the $x$-intercept and the $y$-intercept of $f(x) = \frac{x - 4}{x + 6}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the $y$-intercept of the graph of $f(x) = \frac{3x+12}{x-2}$?`,
        options: [r`$-6$`, r`$-4$`, r`$6$`, r`$2$`],
        correctAnswer: 0,
        explanation: r`Substitute $x = 0$: $f(0) = \frac{12}{-2} = -6$. The value $-4$ is the $x$-intercept, found by setting the numerator to zero. $6$ drops the negative sign of the denominator, and $2$ is the zero of the denominator, which is the vertical asymptote.`,
      },
      {
        question: r`At what value of $x$ does the graph of $g(x) = \frac{x-9}{2x+3}$ cross the $x$-axis?`,
        options: [r`$-9$`, r`$9$`, r`$-3$`, r`$-1.5$`],
        correctAnswer: 1,
        explanation: r`Set the numerator to zero: $x - 9 = 0$, so $x = 9$, and the denominator is $21$ there, not zero. $-9$ has the wrong sign, $-3$ is the $y$-intercept $g(0) = \frac{-9}{3}$, and $-1.5$ is the zero of the denominator, where the graph has a vertical asymptote.`,
      },
      {
        question: r`What are the $x$-intercepts of the graph of $f(x) = \frac{x^{2}-16}{x+1}$?`,
        options: [r`$x = 1$ and $x = -1$`, r`$x = 4$ and $x = -4$`, r`$x = 16$ and $x = -1$`, r`$x = 4$ and $x = -1$`],
        correctAnswer: 1,
        explanation: r`Set the numerator to zero: $x^{2} - 16 = (x - 4)(x + 4) = 0$, so $x = 4$ and $x = -4$, and the denominator is not zero at either. The value $x = -1$ is the zero of the denominator, which is a vertical asymptote and never an intercept, and $16$ skips the square root.`,
      },
      {
        question: r`Which of these points lies on the graph of $h(x) = \frac{x+7}{x-5}$?`,
        options: [r`$(-7, 0)$`, r`$(5, 0)$`, r`$(7, 0)$`, r`$(0, -7)$`],
        correctAnswer: 0,
        explanation: r`The numerator is zero at $x = -7$, where the denominator is $-12$, so $(-7, 0)$ is the $x$-intercept. At $x = 5$ the function is undefined (vertical asymptote), at $x = 7$ the value is $\frac{14}{2} = 7$, and the $y$-intercept is $h(0) = -\frac{7}{5}$, not $-7$.`,
      },
      {
        question: r`Where does the graph of $f(x) = \frac{x^{2}-4}{x^{2}-5x+6}$ have an $x$-intercept?`,
        options: [r`Only at $x = -2$`, r`Only at $x = 2$`, r`At $x = 2$ and $x = -2$`, r`At $x = 2$ and $x = 3$`],
        correctAnswer: 0,
        explanation: r`The numerator $(x - 2)(x + 2)$ is zero at $2$ and $-2$, but the denominator $(x - 2)(x - 3)$ is also zero at $x = 2$, so the function is undefined there (a hole). The only $x$-intercept is $x = -2$. The values $2$ and $3$ are the zeros of the denominator, which are never intercepts.`,
      },
      {
        question: r`For a constant $k$, the graph of $f(x) = \frac{x-k}{x+3}$ has a $y$-intercept of $5$. What is the $x$-intercept of the graph?`,
        options: [r`$15$`, r`$-3$`, r`$-15$`, r`$5$`],
        correctAnswer: 2,
        explanation: r`The $y$-intercept is $f(0) = \frac{-k}{3} = 5$, so $k = -15$. The $x$-intercept is where the numerator $x - k$ is zero, which is $x = k = -15$ (the denominator is $-12$ there). $15$ loses the negative sign, $-3$ is the vertical asymptote, and $5$ is the $y$-intercept itself.`,
      },
    ],
  },
  [r`How do you multiply rational expressions?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Wherever both expressions are defined, what is the product $\frac{x^{2}-9}{x+4} \cdot \frac{x+4}{x+3}$?`,
        options: [r`$x + 3$`, r`$x - 9$`, r`$x + 4$`, r`$x - 3$`],
        correctAnswer: 3,
        explanation: r`Factor $x^{2} - 9$ as $(x - 3)(x + 3)$. The factors $(x + 4)$ and $(x + 3)$ each cancel with a matching factor, leaving $x - 3$. $x + 3$ keeps the factor that cancels, $x - 9$ cancels terms instead of factors, and $x + 4$ is a factor that has already canceled.`,
      },
      {
        question: r`Wherever both expressions are defined, what is the product $\frac{x^{2}+5x+6}{x^{2}-4} \cdot \frac{x-2}{x+1}$?`,
        options: [r`$\frac{x+3}{x+1}$`, r`$\frac{x+2}{x+1}$`, r`$\frac{x+3}{x-2}$`, r`$\frac{x-3}{x+1}$`],
        correctAnswer: 0,
        explanation: r`Factor: $\frac{(x+2)(x+3)}{(x-2)(x+2)} \cdot \frac{x-2}{x+1}$. The factors $(x + 2)$ and $(x - 2)$ cancel, leaving $\frac{x+3}{x+1}$. Keeping $x + 2$ on top cancels the wrong factor, a denominator of $x - 2$ misses the second cancellation, and $x - 3$ comes from a sign error in factoring.`,
      },
      {
        question: r`For nonzero $x$ and $y$, what is the product $\frac{6x^{2}}{5y} \cdot \frac{10y^{2}}{9x}$ in simplest form?`,
        options: [r`$\frac{4x}{3y}$`, r`$\frac{4xy}{3}$`, r`$\frac{3xy}{4}$`, r`$\frac{4x^{3}y^{3}}{3}$`],
        correctAnswer: 1,
        explanation: r`Cancel before multiplying: $6$ and $9$ share $3$, $10$ and $5$ share $5$, $x^{2}$ over $x$ leaves $x$, and $y^{2}$ over $y$ leaves $y$, giving $\frac{2x \cdot 2y}{3} = \frac{4xy}{3}$. $\frac{4x}{3y}$ leaves $y$ on the bottom, $\frac{3xy}{4}$ inverts the numbers, and the cubes come from adding exponents instead of canceling.`,
      },
      {
        question: r`Wherever both expressions are defined, what is the product $\frac{3x-6}{x+5} \cdot \frac{x^{2}-25}{x-2}$?`,
        options: [r`$3x + 15$`, r`$x - 5$`, r`$3x - 5$`, r`$3x - 15$`],
        correctAnswer: 3,
        explanation: r`Factor: $\frac{3(x-2)}{x+5} \cdot \frac{(x-5)(x+5)}{x-2}$. The factors $(x - 2)$ and $(x + 5)$ cancel, leaving $3(x - 5) = 3x - 15$. $3x + 15$ keeps the wrong factor of $x^{2} - 25$, $x - 5$ loses the $3$, and $3x - 5$ does not distribute the $3$ to both terms.`,
      },
      {
        question: r`A rectangle has length $\frac{2x^{2}+8x}{x-1}$ and width $\frac{x-1}{x+4}$, where $x > 1$. Which expression gives the area of the rectangle?`,
        options: [r`$2x + 8$`, r`$2x^{2}$`, r`$x + 4$`, r`$2x$`],
        correctAnswer: 3,
        explanation: r`Area is length times width. Factor the length as $\frac{2x(x+4)}{x-1}$; then $(x + 4)$ and $(x - 1)$ both cancel, leaving $2x$. $2x + 8$ divides the numerator by $x$ instead of by $(x + 4)$, $2x^{2}$ drops the $8x$ term instead of factoring, and $x + 4$ is a factor that has already canceled.`,
      },
      {
        question: r`Wherever both expressions are defined, what is the product $\frac{x^{2}-x-12}{x^{2}-16} \cdot \frac{x+4}{x+3}$?`,
        options: [r`$1$`, r`$0$`, r`$x$`, r`$-1$`],
        correctAnswer: 0,
        explanation: r`Factor: $\frac{(x-4)(x+3)}{(x-4)(x+4)} \cdot \frac{x+4}{x+3}$. Every factor on a top cancels with the same factor on a bottom, and a fully canceled product is $1$, not $0$, because each canceled pair is a factor of $1$. No factor of $x$ or of $-1$ is left over.`,
      },
    ],
  },
  [r`How do you add or subtract rational expressions that already have the same denominator?`]: {
    kind: 'calc',
    more: [
      {
        question: r`For $x \neq -4$, what is $\frac{7}{x+4} + \frac{5}{x+4}$?`,
        options: [r`$\frac{12}{2x+8}$`, r`$\frac{35}{x+4}$`, r`$\frac{12}{x+4}$`, r`$\frac{12}{(x+4)^{2}}$`],
        correctAnswer: 2,
        explanation: r`The denominators match, so add the numerators and keep the denominator: $\frac{7 + 5}{x + 4} = \frac{12}{x+4}$. $\frac{12}{2x+8}$ adds the denominators too, $\frac{35}{x+4}$ multiplies the numerators, and $(x + 4)^{2}$ multiplies the denominators as if the fractions were being multiplied.`,
      },
      {
        question: r`For $x \neq 3$, what is $\frac{6x}{x-3} - \frac{2x-5}{x-3}$ as a single fraction?`,
        options: [r`$\frac{4x-5}{x-3}$`, r`$\frac{8x-5}{x-3}$`, r`$\frac{4x+5}{2x-6}$`, r`$\frac{4x+5}{x-3}$`],
        correctAnswer: 3,
        explanation: r`Subtract the whole second numerator: $6x - (2x - 5) = 6x - 2x + 5 = 4x + 5$, over the same denominator $x - 3$. $4x - 5$ does not distribute the minus to the $-5$, $8x - 5$ adds the numerators, and $2x - 6$ wrongly adds the two denominators.`,
      },
      {
        question: r`For $x \neq 5$, what is $\frac{x^{2}}{x-5} - \frac{25}{x-5}$ in simplest form?`,
        options: [r`$x - 5$`, r`$x + 5$`, r`$x^{2} - 25$`, r`$x + 25$`],
        correctAnswer: 1,
        explanation: r`Keep the denominator and subtract the numerators: $\frac{x^{2} - 25}{x - 5} = \frac{(x-5)(x+5)}{x-5} = x + 5$. $x - 5$ keeps the factor that cancels, $x^{2} - 25$ drops the denominator without dividing, and $x + 25$ cancels $x$ and $5$ term by term instead of factoring.`,
      },
      {
        question: r`For $x \neq 0$, what is $\frac{3x+2}{2x} + \frac{x-6}{2x}$ in simplest form?`,
        options: [r`$\frac{4x-4}{4x}$`, r`$\frac{4x+8}{2x}$`, r`$\frac{2x-4}{x}$`, r`$\frac{2x-2}{x}$`],
        correctAnswer: 3,
        explanation: r`Add the numerators over $2x$: $\frac{(3x + 2) + (x - 6)}{2x} = \frac{4x - 4}{2x}$, and dividing top and bottom by $2$ gives $\frac{2x-2}{x}$. A denominator of $4x$ adds the denominators, $4x + 8$ subtracts the $-6$ instead of adding it, and $2x - 4$ halves only the first term of the numerator.`,
      },
      {
        question: r`For $x \neq -2$, $\frac{5x-1}{x+2} - \frac{2x+7}{x+2} = \frac{N}{x+2}$. Which expression is $N$?`,
        options: [r`$3x + 6$`, r`$7x + 6$`, r`$3x - 6$`, r`$3x - 8$`],
        correctAnswer: 3,
        explanation: r`The minus applies to both terms of the second numerator: $5x - 1 - 2x - 7 = 3x - 8$. $3x + 6$ subtracts $2x$ but adds the $7$, $7x + 6$ adds the two numerators, and $3x - 6$ comes from an arithmetic slip on $-1 - 7$.`,
      },
      {
        question: r`For $x \neq 0$, what is $\frac{9}{x} - \frac{4}{x} + \frac{1}{x}$?`,
        options: [r`$\frac{6}{3x}$`, r`$\frac{6}{x}$`, r`$\frac{4}{x}$`, r`$\frac{6}{x^{3}}$`],
        correctAnswer: 1,
        explanation: r`All three fractions have the denominator $x$, so combine the numerators: $9 - 4 + 1 = 6$, giving $\frac{6}{x}$. $\frac{6}{3x}$ adds the three denominators, $\frac{4}{x}$ subtracts the last $1$ instead of adding it, and $x^{3}$ multiplies the denominators.`,
      },
    ],
  },
  [r`How do you find the LCD of two rational expressions?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two fractions have denominators $6x$ and $9x^{2}$. What is their least common denominator?`,
        options: [r`$54x^{3}$`, r`$18x^{2}$`, r`$3x$`, r`$18x$`],
        correctAnswer: 1,
        explanation: r`Factor: $6x = 2 \cdot 3 \cdot x$ and $9x^{2} = 3^{2} \cdot x^{2}$. Take each factor to its highest power: $2 \cdot 3^{2} \cdot x^{2} = 18x^{2}$. $54x^{3}$ is the plain product (common, but not least), $3x$ is the greatest common factor, and $18x$ misses the higher power of $x$.`,
      },
      {
        question: r`Two rational expressions have denominators $x + 5$ and $x - 2$. Which expression is their least common denominator?`,
        options: [r`$x^{2}+3x-10$`, r`$x^{2}-10$`, r`$2x+3$`, r`$x^{2}-3x-10$`],
        correctAnswer: 0,
        explanation: r`The denominators share no factor, so the LCD is their product: $(x + 5)(x - 2) = x^{2} + 3x - 10$. $x^{2} - 10$ multiplies only the first and last terms, $2x + 3$ adds the denominators, and $x^{2} - 3x - 10$ is $(x - 5)(x + 2)$, with the signs reversed.`,
      },
      {
        question: r`One rational expression has denominator $x^{2} - 25$ and another has denominator $x + 5$. What is the least common denominator?`,
        options: [r`$(x+5)^{2}(x-5)$`, r`$x+5$`, r`$x-5$`, r`$x^{2}-25$`],
        correctAnswer: 3,
        explanation: r`Since $x^{2} - 25 = (x + 5)(x - 5)$ already contains the factor $(x + 5)$, the LCD is just $x^{2} - 25$. $(x + 5)^{2}(x - 5)$ counts the shared factor twice, $x + 5$ is not a multiple of $x^{2} - 25$, and $x - 5$ is only the factor the second denominator is missing.`,
      },
      {
        question: r`Two rational expressions have denominators $x^{2}+6x+9$ and $x^{2}-9$. What is their least common denominator?`,
        options: [r`$(x+3)(x-3)$`, r`$(x+3)^{3}(x-3)$`, r`$(x+3)^{2}(x-3)^{2}$`, r`$(x+3)^{2}(x-3)$`],
        correctAnswer: 3,
        explanation: r`Factor: $x^{2} + 6x + 9 = (x + 3)^{2}$ and $x^{2} - 9 = (x + 3)(x - 3)$. Take each different factor to its highest power: $(x + 3)^{2}(x - 3)$. $(x + 3)(x - 3)$ misses the squared factor, the cube is the plain product of the two denominators, and $(x - 3)$ appears only to the first power.`,
      },
      {
        question: r`To add $\frac{1}{2x}$ and $\frac{3}{x+1}$, what is the least common denominator?`,
        options: [r`$2x(x+1)$`, r`$x(x+1)$`, r`$3x+1$`, r`$2x^{2}(x+1)$`],
        correctAnswer: 0,
        explanation: r`The factors are $2$, $x$ and $(x + 1)$, and none is shared, so the LCD is $2x(x + 1)$. $x(x + 1)$ leaves out the $2$, $3x + 1$ adds the denominators instead of multiplying, and $2x^{2}(x + 1)$ counts the factor $x$ twice, as if $x$ and $x + 1$ shared it.`,
      },
      {
        question: r`Three rational expressions have denominators $x$, $x - 1$ and $x^{2} - x$. What is their least common denominator?`,
        options: [r`$x^{2}(x-1)^{2}$`, r`$x^{2}(x-1)$`, r`$x(x-1)$`, r`$x(x-1)^{2}$`],
        correctAnswer: 2,
        explanation: r`Factor the third: $x^{2} - x = x(x - 1)$, which already contains the other two denominators. Each different factor appears at most once, so the LCD is $x(x - 1)$. The other choices repeat $x$, $(x - 1)$ or both, which gives a common denominator that is not the least one.`,
      },
    ],
  },
  [r`When you combine $\frac{4}{x + 3} + \frac{1}{x - 3}$ over one denominator, what does each numerator get multiplied by?`]: {
    kind: 'calc',
    more: [
      {
        question: r`When $\frac{5}{x+2} + \frac{3}{x-4}$ is written as one fraction with denominator $(x+2)(x-4)$, what is the numerator?`,
        options: [r`$8x - 2$`, r`$8x + 26$`, r`$8x - 14$`, r`$2x - 26$`],
        correctAnswer: 2,
        explanation: r`Each numerator is multiplied by the factor its denominator is missing: $5(x - 4) + 3(x + 2) = 5x - 20 + 3x + 6 = 8x - 14$. $8x - 2$ multiplies each numerator by its own denominator, $8x + 26$ uses $x + 4$ in place of $x - 4$, and $2x - 26$ subtracts the fractions instead of adding.`,
      },
      {
        question: r`For $x \neq 1$ and $x \neq -3$, $\frac{2}{x-1} - \frac{5}{x+3} = \frac{N}{(x-1)(x+3)}$. Which expression is $N$?`,
        options: [r`$-3x + 1$`, r`$-3x + 11$`, r`$-3x - 17$`, r`$7x + 1$`],
        correctAnswer: 1,
        explanation: r`$N = 2(x + 3) - 5(x - 1) = 2x + 6 - 5x + 5 = -3x + 11$. $-3x + 1$ does not distribute the minus to the $-5$, $-3x - 17$ multiplies each numerator by its own denominator, and $7x + 1$ adds the fractions instead of subtracting.`,
      },
      {
        question: r`When $\frac{x}{x+2} + \frac{3}{x-2}$ is written as one fraction with denominator $x^{2} - 4$, what is the numerator?`,
        options: [r`$x^{2} + x + 6$`, r`$x^{2} + 5x - 6$`, r`$x^{2} + x - 6$`, r`$x + 3$`],
        correctAnswer: 0,
        explanation: r`Multiply each numerator by the missing factor: $x(x - 2) + 3(x + 2) = x^{2} - 2x + 3x + 6 = x^{2} + x + 6$. $x^{2} + 5x - 6$ multiplies each numerator by its own denominator, $x^{2} + x - 6$ has a sign slip on $3 \cdot 2$, and $x + 3$ just adds the numerators.`,
      },
      {
        question: r`When $\frac{3}{x^{2}-16} + \frac{2}{x-4}$ is written as one fraction with denominator $x^{2} - 16$, what is the numerator?`,
        options: [r`$2x - 5$`, r`$2x + 7$`, r`$5$`, r`$2x + 11$`],
        correctAnswer: 3,
        explanation: r`The first fraction already has the LCD, and the second is missing $(x + 4)$: $3 + 2(x + 4) = 3 + 2x + 8 = 2x + 11$. $2x - 5$ multiplies by $(x - 4)$, the factor the second fraction already has, $2x + 7$ does not distribute the $2$ to the $4$, and $5$ just adds the numerators.`,
      },
      {
        question: r`A student combines $\frac{7}{x-6} - \frac{2}{x+1}$ over the denominator $(x-6)(x+1)$. Which numerator is set up correctly?`,
        options: [r`$7(x-6) - 2(x+1)$`, r`$7(x+1) + 2(x-6)$`, r`$7(x+1) - 2(x-6)$`, r`$7(x-1) - 2(x+6)$`],
        correctAnswer: 2,
        explanation: r`Each numerator is multiplied by the factor its own denominator is missing: $7$ by $(x + 1)$ and $2$ by $(x - 6)$, with the subtraction kept. $7(x - 6) - 2(x + 1)$ uses each fraction's own denominator, the version with a plus changes the operation, and $7(x-1) - 2(x+6)$ reverses the signs inside both factors.`,
      },
      {
        question: r`For $x \neq 3$ and $x \neq -3$, what is $\frac{1}{x-3} + \frac{1}{x+3}$ as a single fraction?`,
        options: [r`$\frac{2}{x^{2}-9}$`, r`$\frac{2x}{x^{2}-9}$`, r`$\frac{6}{x^{2}-9}$`, r`$\frac{2}{2x}$`],
        correctAnswer: 1,
        explanation: r`Over the LCD $(x - 3)(x + 3) = x^{2} - 9$, the numerator is $(x + 3) + (x - 3) = 2x$. A numerator of $2$ adds the tops without multiplying by the missing factors, $6$ is the result of subtracting the fractions, and $\frac{2}{2x}$ adds the tops and adds the bottoms.`,
      },
    ],
  },
  [r`What is a complex fraction, and what is the fastest way to simplify one?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The complex fraction $\frac{1 + \frac{3}{x}}{1 - \frac{3}{x}}$ is simplified by clearing its small fractions. For $x \neq 0$ and $x \neq 3$, which result is correct?`,
        options: [r`$\frac{x-3}{x+3}$`, r`$\frac{3x+1}{3x-1}$`, r`$\frac{x+3}{x-3}$`, r`$\frac{3+x}{3-x}$`],
        correctAnswer: 2,
        explanation: r`Multiply the top and the bottom by the LCD, $x$: the top becomes $x + 3$ and the bottom $x - 3$. $\frac{x-3}{x+3}$ is upside down, $\frac{3x+1}{3x-1}$ multiplies the wrong terms by $x$, and $\frac{3+x}{3-x}$ reverses the subtraction in the bottom, which changes the sign.`,
      },
      {
        question: r`For $x \neq 0$, which single fraction equals the complex fraction $\frac{\frac{1}{4} + \frac{1}{x}}{\frac{1}{x}}$?`,
        options: [r`$\frac{4}{x+4}$`, r`$\frac{x+4}{4x}$`, r`$\frac{x+4}{4x^{2}}$`, r`$\frac{x+4}{4}$`],
        correctAnswer: 3,
        explanation: r`Multiply the top and the bottom by the LCD, $4x$: the top becomes $x + 4$ and the bottom becomes $4$. $\frac{4}{x+4}$ is the reciprocal, $\frac{x+4}{4x}$ is only the combined top without the division, and $\frac{x+4}{4x^{2}}$ multiplies by $\frac{1}{x}$ instead of dividing by it.`,
      },
      {
        question: r`To clear every small fraction from $\frac{\frac{2}{3} - \frac{1}{x}}{\frac{5}{6} + \frac{1}{x^{2}}}$ in one step, the top and the bottom should both be multiplied by which expression?`,
        options: [r`$18x^{3}$`, r`$6x$`, r`$6x^{2}$`, r`$3x^{2}$`],
        correctAnswer: 2,
        explanation: r`Use the LCD of all four small denominators $3$, $x$, $6$ and $x^{2}$, which is $6x^{2}$. $18x^{3}$ is their plain product, which works but is not the least and is not needed. $6x$ leaves $\frac{6}{x}$ in the bottom, and $3x^{2}$ leaves $\frac{5x^{2}}{2}$ in the bottom.`,
      },
      {
        question: r`What is the value of $\frac{\frac{1}{2} + \frac{1}{3}}{\frac{1}{4} - \frac{1}{6}}$?`,
        options: [r`$5$`, r`$20$`, r`$0.1$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`Multiply the top and the bottom by $12$, the LCD of $2$, $3$, $4$ and $6$: $\frac{6 + 4}{3 - 2} = 10$. Multiplying the top by $6$ and the bottom by $12$ gives $5$, multiplying the top by $12$ and the bottom by $6$ gives $20$, and $0.1$ is the fraction turned upside down. The top and the bottom must be multiplied by the same number.`,
      },
      {
        question: r`For $x \neq 0$ and $x \neq -1$, the complex fraction $\frac{x - \frac{1}{x}}{1 + \frac{1}{x}}$ simplifies to a polynomial. Which polynomial?`,
        options: [r`$x + 1$`, r`$x^{2} - 1$`, r`$x - 1$`, r`$x$`],
        correctAnswer: 2,
        explanation: r`Multiply the top and the bottom by $x$: $\frac{x^{2} - 1}{x + 1} = \frac{(x-1)(x+1)}{x+1} = x - 1$. $x + 1$ keeps the factor that cancels, $x^{2} - 1$ is only the new top, and $x$ comes from crossing out the two $\frac{1}{x}$ terms, which are not factors.`,
      },
      {
        question: r`A complex fraction has $\frac{3}{x}$ on top and a sum underneath: $\frac{\frac{3}{x}}{\frac{1}{x} + \frac{1}{2}}$. For $x \neq 0$ and $x \neq -2$, which simplified form is right?`,
        options: [r`$\frac{x+2}{6}$`, r`$\frac{6}{x+2}$`, r`$\frac{3}{x+2}$`, r`$\frac{3x+6}{x}$`],
        correctAnswer: 1,
        explanation: r`Multiply the top and the bottom by the LCD, $2x$: the top becomes $6$ and the bottom becomes $2 + x$. $\frac{x+2}{6}$ is the reciprocal, $\frac{3}{x+2}$ multiplies the top by only $x$, and $\frac{3x+6}{x}$ divides $\frac{3}{x}$ by each bottom term separately, which is not a valid step.`,
      },
    ],
  },
}
