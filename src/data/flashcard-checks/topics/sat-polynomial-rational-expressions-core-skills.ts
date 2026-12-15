import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-polynomial-rational-expressions-core-skills`: one per card,
 * keyed by the card's exact front text. Each asks the student to use the card's
 * idea in a new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What is a rational expression?`]: {
    question: r`A 20 dollar pizza is split equally by $x$ friends. Which rational expression shows how many dollars each friend pays?`,
    options: [r`$\frac{20}{x}$`, r`$\frac{20}{x + 20}$`, r`$\frac{x + 20}{x}$`, r`$\frac{x}{20}$`],
    correctAnswer: 0,
    explanation: r`Splitting equally means dividing, so the cost goes on top and the number of friends goes on the bottom: $\frac{20}{x}$. Writing $\frac{x}{20}$ flips the fraction. The other two wrong answers add 20 and $x$, but nothing in the story is being added.`,
  },
  [r`Why can the bottom of a fraction never be zero?`]: {
    question: r`You share 12 cookies equally among $x$ friends, so each friend gets $\frac{12}{x}$ cookies. Why can $x$ not be 0?`,
    options: [r`Dividing 12 by 0 gives 12 cookies`, r`Dividing 12 by 0 gives 1 cookie`, r`Dividing 12 by 0 gives 0 cookies`, r`Dividing 12 by 0 has no answer`],
    correctAnswer: 3,
    explanation: r`No number times 0 makes 12, so $12 \div 0$ has no answer and $x = 0$ is not allowed. It is a common mistake to think that dividing by 0 gives 0, gives 1, or leaves the 12 alone. None of those is true.`,
  },
  [r`How do you find where $\frac{x + 1}{x - 8}$ is undefined?`]: {
    question: r`For which value of $n$ does the fraction $\frac{n + 7}{n - 3}$ have no value?`,
    options: [r`$n = 7$`, r`$n = -7$`, r`$n = 3$`, r`$n = -3$`],
    correctAnswer: 2,
    explanation: r`A fraction has no value when its bottom is zero. Set $n - 3 = 0$ to get $n = 3$. Answering $-3$ copies the sign from the fraction instead of solving. Answering $-7$ uses the top, which makes the fraction 0, and 7 uses the top with the wrong sign.`,
  },
  [r`What is the difference between a factor and a term?`]: {
    question: r`In which expression is the number 5 a factor of the whole expression?`,
    options: [r`$2x - 5$`, r`$5(x + 2)$`, r`$5 + 2x$`, r`$(x + 5)$`],
    correctAnswer: 1,
    explanation: r`A factor is something that multiplies. In $5(x + 2)$ the 5 multiplies everything else, so it is a factor. In the other three expressions the 5 is added or subtracted, which makes it a term.`,
  },
  [r`Can $\frac{x + 4}{x + 6}$ be simplified?`]: {
    question: r`Sam crosses out both $x$'s in $\frac{x + 2}{x + 5}$ and writes $\frac{2}{5}$. Is his work correct?`,
    options: [r`No, because he must also cross out the 2 and 5`, r`Yes, because the $x$'s are on the top and bottom`, r`Yes, because the two $x$'s are exactly the same`, r`No, because the $x$'s are added, not multiplied`],
    correctAnswer: 3,
    explanation: r`You can cancel only things that multiply the whole top and the whole bottom. Here each $x$ is added to a number, so it must stay. Seeing the same letter on the top and bottom is not enough. The 2 and 5 cannot be crossed out either.`,
  },
  [r`Simplify $\frac{3}{x} + \frac{4}{x}$.`]: {
    question: r`Dana walks $\frac{5}{t}$ miles before lunch and $\frac{4}{t}$ miles after lunch. How many miles does she walk in all?`,
    options: [r`$\frac{9}{t}$`, r`$\frac{9}{t^2}$`, r`$\frac{9}{2t}$`, r`$\frac{20}{t}$`],
    correctAnswer: 0,
    explanation: r`The bottoms match, so keep $t$ and add the tops: $5 + 4 = 9$, which gives $\frac{9}{t}$. Writing $2t$ adds the bottoms, and $t^2$ multiplies them. Writing 20 multiplies the tops instead of adding them.`,
  },
  [r`What is a vertical asymptote?`]: {
    question: r`The graph of $y = \frac{1}{x - 2}$ gets closer and closer to an up-and-down line but never touches it. Which line is it?`,
    options: [r`$y = 2$`, r`$x = -2$`, r`$x = 2$`, r`$y = -2$`],
    correctAnswer: 2,
    explanation: r`The bottom $x - 2$ is zero at $x = 2$, so the graph can never reach that line. The line $x = -2$ has the wrong sign. The lines $y = 2$ and $y = -2$ go side to side, not up and down.`,
  },
  [r`How do you divide by a rational expression?`]: {
    question: r`Work out $\frac{2}{x} \div \frac{3}{7}$.`,
    options: [r`$\frac{3x}{14}$`, r`$\frac{14}{3x}$`, r`$\frac{6}{7x}$`, r`$\frac{21}{2x}$`],
    correctAnswer: 1,
    explanation: r`Flip the second fraction and multiply: $\frac{2}{x} \times \frac{7}{3} = \frac{14}{3x}$. Getting $\frac{6}{7x}$ multiplies without flipping. Getting $\frac{3x}{14}$ flips the wrong fraction. Getting $\frac{21}{2x}$ puts the 3 on top and the 2 on the bottom.`,
  },
}
