// PENDING (Dec 2026 overhaul, W8b): written, validated and blind-solved, but NOT registered. This AP topic has no
// other card checks, so registering it would make the daily card check required for just these few cards. To go live:
// move this file to src/data/flashcard-checks/variants/ and run scripts/flashcard-checks/register.ts.
import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `limits-continuity-calcab`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`"Limit equals $+\infty$": does the limit exist?`]: {
    kind: 'concept',
    more: [
      {
        question: r`On the AP exam, which one of these four limits exists?`,
        options: [
          r`$\lim_{x \to 0} \dfrac{1}{x^2}$`,
          r`$\lim_{x \to 3} \dfrac{-2}{(x-3)^2}$`,
          r`$\lim_{x \to 0} \dfrac{x^2 + x}{x}$`,
          r`$\lim_{x \to \infty} (x^3 - x)$`,
        ],
        correctAnswer: 2,
        explanation: r`For $x \ne 0$, $\frac{x^2 + x}{x} = x + 1$, which approaches the real number 1, so that limit exists. The other three grow without bound: $\frac{1}{x^2} \to +\infty$, $\frac{-2}{(x-3)^2} \to -\infty$ and $x^3 - x \to +\infty$. An infinite limit describes the behavior but does not exist, whichever sign it has.`,
      },
      {
        question: r`A function $g$ satisfies $\lim_{x \to 4^-} g(x) = +\infty$ and $\lim_{x \to 4^+} g(x) = +\infty$. Which conclusion should an FRQ answer state?`,
        options: [
          r`$g$ is continuous at $x = 4$ since the two sides agree`,
          r`The limit exists, and $g$ has a removable discontinuity`,
          r`$y = 4$ is a horizontal asymptote, and the limit is $+\infty$`,
          r`$x = 4$ is a vertical asymptote, and the limit does not exist`,
        ],
        correctAnswer: 3,
        explanation: r`Unbounded growth on both sides of $x = 4$ means the line $x = 4$ is a vertical asymptote, and since no real number is approached, $\lim_{x \to 4} g(x)$ does not exist. Agreeing sides make a limit exist only when they approach the same real number, so the continuity and removable-discontinuity claims fail. A horizontal asymptote describes $x \to \pm\infty$, not $x \to 4$.`,
      },
    ],
  },
  [r`Rational function as $x \to \infty$: degree(num) = degree(den)`]: {
    kind: 'calc',
    more: [
      {
        question: r`Far to the right, the graph of $y = \dfrac{4x^3 + 1}{8x^3 - 5x}$ levels off. Which line does it approach as $x$ grows large?`,
        options: [r`$y = 0.5$`, r`$y = 2$`, r`$y = 0$`, r`$y = -0.2$`],
        correctAnswer: 0,
        explanation: r`The degrees are both 3, so the horizontal asymptote is the ratio of leading coefficients, $y = \frac{4}{8} = 0.5$. "y = 2" inverts the ratio, "y = 0" applies the rule for a larger denominator degree, and "y = −0.2" divides the constant 1 by the coefficient $-5$.`,
      },
      {
        question: r`What is $\lim_{x \to -\infty} \dfrac{9x^4 - 2x}{3x^4 + x^3}$?`,
        options: [r`$-3$`, r`$3$`, r`$0$`, r`$\infty$`],
        correctAnswer: 1,
        explanation: r`Both degrees are 4, so for $x \to -\infty$ as well the limit is $\frac{9}{3} = 3$; the leading terms $9x^4$ and $3x^4$ have the same sign for large negative $x$. "−3" wrongly flips the sign for $x \to -\infty$, "0" is the rule for a larger denominator degree, and "∞" is the rule for a larger numerator degree.`,
      },
      {
        question: r`As $x$ grows large, the graph of $f(x) = \dfrac{kx^2 + 3}{4x^2 - x}$ flattens out toward the line $y = 5$. What is the constant $k$?`,
        options: [r`$k = \frac{5}{4}$`, r`$k = \frac{4}{5}$`, r`$k = 20$`, r`$k = 9$`],
        correctAnswer: 2,
        explanation: r`The degrees are equal, so the asymptote is $y = \frac{k}{4}$. Setting $\frac{k}{4} = 5$ gives $k = 20$. "k = 5/4" divides 5 by 4 instead of multiplying, "k = 4/5" inverts the ratio, and "k = 9" adds 4 and 5.`,
      },
      {
        question: r`A pond's fish population, in fish, is modeled by $P(t) = \dfrac{800t + 200}{t + 4}$ for $t$ years. What value does the population approach in the long run?`,
        options: [r`$50$ fish`, r`$1000$ fish`, r`$200$ fish`, r`$800$ fish`],
        correctAnswer: 3,
        explanation: r`As $t \to \infty$, numerator and denominator both have degree 1, so $P(t)$ approaches the ratio of leading coefficients, $\frac{800}{1} = 800$ fish. "50 fish" divides the constant terms (200 by 4), which gives the starting value $P(0)$, "200 fish" reads off the numerator's constant term, and "1000 fish" adds 800 and 200.`,
      },
      {
        question: r`For nonzero constants $a$ and $b$, let $f(x) = \dfrac{ax^3 + 7x}{bx^3 - 1}$. If $a$ is doubled and $b$ is tripled, what happens to $\lim_{x \to \infty} f(x)$?`,
        options: [
          r`It becomes $\frac{2}{3}$ of the old limit`,
          r`It becomes $\frac{3}{2}$ of the old limit`,
          r`It becomes $6$ times the old limit`,
          r`It stays the same as the old limit`,
        ],
        correctAnswer: 0,
        explanation: r`The degrees are equal, so the limit is $\frac{a}{b}$, and the new limit is $\frac{2a}{3b} = \frac{2}{3} \cdot \frac{a}{b}$. "3/2 of the old limit" inverts the effect of the change, "6 times" multiplies both changes together, and "stays the same" forgets that the leading coefficients set the limit.`,
      },
      {
        question: r`What is $\lim_{x \to \infty} \dfrac{(2x + 1)(3x - 4)}{x^2 + 5}$?`,
        options: [r`$5$`, r`$6$`, r`$\infty$`, r`$-0.8$`],
        correctAnswer: 1,
        explanation: r`Expanding, the numerator is $6x^2 - 5x - 4$, of degree 2 like the denominator, so the limit is $\frac{6}{1} = 6$. "5" adds the leading coefficients 2 and 3 instead of multiplying them, "∞" misses that the numerator is only degree 2, and "−0.8" divides the constant terms, $\frac{-4}{5}$.`,
      },
    ],
  },
}
