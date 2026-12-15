import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-polynomial-rational-expressions-core-skills`, keyed by the
 * card's exact front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What is a rational expression?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Ivan sorts four cards into a pile for rational expressions. Which card does NOT belong in that pile?`,
        options: [r`$\frac{x}{x + 3}$`, r`$\sqrt{x + 3}$`, r`$\frac{x - 2}{5x}$`, r`$\frac{7}{x + 3}$`],
        correctAnswer: 1,
        explanation: r`A rational expression is a fraction with letters in it. $\sqrt{x + 3}$ is a square root, not a fraction, so it does not fit. The other three each have a top and a bottom made of numbers and $x$'s, so they are rational expressions.`,
      },
      {
        question: r`Eva makes a rational expression by dividing $x + 6$ by $x - 2$. What should she write?`,
        options: [r`$\frac{x + 6}{x - 2}$`, r`$(x + 6)(x - 2)$`, r`$\frac{x - 2}{x + 6}$`, r`$(x + 6) - (x - 2)$`],
        correctAnswer: 0,
        explanation: r`The amount being divided goes on top and the amount you divide by goes on the bottom, so it is $\frac{x + 6}{x - 2}$. Putting $x - 2$ on top flips the fraction. The other two wrong answers multiply or subtract instead of dividing.`,
      },
    ],
  },
  [r`Why can the bottom of a fraction never be zero?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Ben puts $x = 4$ into each of these fractions. Which fraction has no value when $x = 4$?`,
        options: [r`$\frac{x + 4}{x}$`, r`$\frac{x}{x + 4}$`, r`$\frac{x - 4}{x}$`, r`$\frac{x}{x - 4}$`],
        correctAnswer: 3,
        explanation: r`In $\frac{x}{x - 4}$ the bottom becomes $4 - 4 = 0$, and you cannot divide by zero. In $\frac{x - 4}{x}$ the zero is on top, which is fine: $0 \div 4 = 0$. The two fractions with $x + 4$ become $\frac{4}{8}$ and $\frac{8}{4}$, which are ordinary numbers.`,
      },
      {
        question: r`A calculator gives an error for $8 \div (6 - 6)$ but gives an answer for $(6 - 6) \div 8$. What is the reason?`,
        options: [r`The first equals 0, and the second is less than 0`, r`The first divides 0 by 8, and the second divides by 0`, r`The first divides by 0, and the second divides 0 by 8`, r`The first equals 8, and the second is more than 8`],
        correctAnswer: 2,
        explanation: r`Since $6 - 6 = 0$, the first problem is $8 \div 0$, which is not allowed. The second is $0 \div 8$, which is just 0. Only a zero on the bottom, the number you divide by, causes trouble. Saying it the other way around mixes up the top and the bottom.`,
      },
    ],
  },
  [r`How do you find where $\frac{x + 1}{x - 8}$ is undefined?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What value of $x$ must be left out of $\frac{x - 9}{x + 2}$?`,
        options: [r`$x = 2$`, r`$x = 9$`, r`$x = -9$`, r`$x = -2$`],
        correctAnswer: 3,
        explanation: r`Set the bottom to zero: $x + 2 = 0$, so $x = -2$. Answering 2 forgets to change the sign when solving. Answering 9 sets the top to zero, and $-9$ copies a number from the top.`,
      },
      {
        question: r`Which value of $x$ makes the bottom of $\frac{5}{2x - 12}$ equal to zero?`,
        options: [r`$x = 6$`, r`$x = 10$`, r`$x = 12$`, r`$x = -6$`],
        correctAnswer: 0,
        explanation: r`Solve $2x - 12 = 0$. Add 12 to get $2x = 12$, then divide by 2 to get $x = 6$. Answering 12 forgets to divide by 2, $-6$ has the wrong sign, and 10 subtracts 2 instead of dividing by 2.`,
      },
      {
        question: r`A club splits a 60 dollar cost among everyone except 10 guests. With $p$ people there, each member pays $\frac{60}{p - 10}$ dollars. Which value of $p$ makes this fraction undefined?`,
        options: [r`$p = 6$`, r`$p = 70$`, r`$p = 60$`, r`$p = 10$`],
        correctAnswer: 3,
        explanation: r`The fraction is undefined when the bottom is zero: $p - 10 = 0$, so $p = 10$. That makes sense, because then nobody is left to pay. Answering 60 uses the top number. The answers 6 and 70 come from dividing or adding 60 and 10.`,
      },
      {
        question: r`Zoe types $\frac{x - 4}{x}$ into a graphing tool. At which $x$-value is there no answer?`,
        options: [r`$x = 1$`, r`$x = 4$`, r`$x = 0$`, r`$x = -4$`],
        correctAnswer: 2,
        explanation: r`The bottom is just $x$, so the fraction is undefined when $x = 0$. At $x = 4$ the top is zero, and $\frac{0}{4} = 0$ is a fine answer. At $-4$ the fraction is $\frac{-8}{-4} = 2$, and at 1 it is $-3$.`,
      },
      {
        question: r`Which fraction is undefined when $x = 7$?`,
        options: [r`$\frac{x + 7}{x + 1}$`, r`$\frac{x + 1}{x - 7}$`, r`$\frac{x - 7}{x + 1}$`, r`$\frac{x + 1}{x + 7}$`],
        correctAnswer: 1,
        explanation: r`Put 7 into each bottom. For $\frac{x + 1}{x - 7}$ the bottom is $7 - 7 = 0$, so it is undefined. A bottom of $x + 7$ becomes 14. A bottom of $x + 1$ becomes 8, so a zero on top does no harm there.`,
      },
      {
        question: r`The fraction $\frac{x + 6}{x - k}$ is undefined only at $x = 11$. What number is $k$?`,
        options: [r`$-6$`, r`$6$`, r`$11$`, r`$-11$`],
        correctAnswer: 2,
        explanation: r`The bottom must be zero when $x = 11$, so $11 - k = 0$ and $k = 11$. Answering $-11$ would make the bottom $x + 11$, which is 22 at $x = 11$. The answers 6 and $-6$ come from the top, which does not decide where a fraction is undefined.`,
      },
    ],
  },
  [r`What is the difference between a factor and a term?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Look at the expression $3x + 8$. Which statement about it is true?`,
        options: [r`8 is a term, because it is added`, r`8 is a term, because it multiplies $x$`, r`8 is a factor, because it is added`, r`8 is a factor, because it multiplies $x$`],
        correctAnswer: 0,
        explanation: r`The plus sign in front of the 8 makes it a term. Calling it a factor because it is added mixes up the two words, since factors are multiplied. The 8 does not multiply $x$ at all. The 3 is the number that does that.`,
      },
      {
        question: r`You may cancel $x + 3$ only when it is a factor of both the top and the bottom. In which fraction can you cancel it?`,
        options: [r`$\frac{5(x + 3)}{2 + (x + 3)}$`, r`$\frac{5 + (x + 3)}{2 + (x + 3)}$`, r`$\frac{5(x + 3)}{2(x + 3)}$`, r`$\frac{5 + (x + 3)}{2(x + 3)}$`],
        correctAnswer: 2,
        explanation: r`In $\frac{5(x + 3)}{2(x + 3)}$ the $x + 3$ is multiplied on the top and on the bottom, so it cancels and leaves $\frac{5}{2}$. In each of the other fractions, $x + 3$ is added to a number on at least one level. There it is a term, so it cannot be canceled.`,
      },
    ],
  },
  [r`Can $\frac{x + 4}{x + 6}$ be simplified?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Three of these fractions can be made simpler. Which one is already as simple as it can be?`,
        options: [r`$\frac{4x}{8}$`, r`$\frac{x + 3}{x + 8}$`, r`$\frac{3(x + 8)}{x + 8}$`, r`$\frac{3x}{8x}$`],
        correctAnswer: 1,
        explanation: r`In $\frac{x + 3}{x + 8}$ the $x$'s are being added, so nothing cancels. In $\frac{3x}{8x}$ the $x$ is multiplied, so it cancels to $\frac{3}{8}$. The fraction $\frac{4x}{8}$ becomes $\frac{x}{2}$, and $\frac{3(x + 8)}{x + 8}$ becomes 3.`,
      },
      {
        question: r`At $x = 2$, the fraction $\frac{x + 1}{x + 4}$ equals $\frac{3}{6}$, or $\frac{1}{2}$. Crossing out the $x$'s would give $\frac{1}{4}$. What does this test show?`,
        options: [r`Crossing out the $x$'s changed the value`, r`The fraction has no value at $x = 2$`, r`Crossing out the $x$'s kept the same value`, r`The fraction is $\frac{1}{4}$ for every $x$`],
        correctAnswer: 0,
        explanation: r`A correct simplification always keeps the value the same. Here the real value is $\frac{1}{2}$, but crossing out gave $\frac{1}{4}$, so crossing out was a mistake. The $x$'s are added, so they cannot cancel. The fraction does have a value at $x = 2$, because the bottom is 6 and not 0.`,
      },
    ],
  },
  [r`Simplify $\frac{3}{x} + \frac{4}{x}$.`]: {
    kind: 'calc',
    more: [
      {
        question: r`Add these two fractions: $\frac{x}{7} + \frac{3}{7}$.`,
        options: [r`$\frac{3x}{7}$`, r`$\frac{x + 3}{7}$`, r`$\frac{3x}{49}$`, r`$\frac{x + 3}{14}$`],
        correctAnswer: 1,
        explanation: r`Both bottoms are 7, so keep the 7 and add the tops to get $x + 3$. The $x$ and the 3 are not like terms, so they do not join into $3x$. Writing 14 adds the bottoms, and 49 multiplies them.`,
      },
      {
        question: r`A tank holds $\frac{10}{y}$ gallons, and $\frac{4}{y}$ gallons leak out. How many gallons are left?`,
        options: [r`$\frac{14}{y}$`, r`$\frac{6}{2y}$`, r`$\frac{6}{y^2}$`, r`$\frac{6}{y}$`],
        correctAnswer: 3,
        explanation: r`The bottoms match, so subtract the tops: $10 - 4 = 6$, which leaves $\frac{6}{y}$. Getting 14 on top adds instead of subtracting. The bottom stays $y$. It does not turn into $2y$ or $y^2$.`,
      },
      {
        question: r`What number goes on top of the second fraction to make $\frac{3}{n} + \frac{?}{n} = \frac{11}{n}$ true?`,
        options: [r`$14$`, r`$33$`, r`$8$`, r`$11$`],
        correctAnswer: 2,
        explanation: r`With matching bottoms, the tops simply add. So 3 plus the missing number is 11, and $11 - 3 = 8$. Answering 14 adds 3 and 11, 33 multiplies them, and 11 forgets that the 3 is already there.`,
      },
      {
        question: r`Which single fraction equals $\frac{1}{x + 2} + \frac{4}{x + 2}$?`,
        options: [r`$\frac{4}{x + 2}$`, r`$\frac{5}{2x + 4}$`, r`$\frac{5}{x + 4}$`, r`$\frac{5}{x + 2}$`],
        correctAnswer: 3,
        explanation: r`Both bottoms are $x + 2$, so keep that and add the tops: $1 + 4 = 5$. Writing $2x + 4$ adds the bottoms together, and $x + 4$ adds only part of them. A top of 4 multiplies 1 and 4 instead of adding.`,
      },
      {
        question: r`Three friends paint $\frac{2}{a}$, $\frac{3}{a}$, and $\frac{5}{a}$ of a fence. How much of the fence do they paint together?`,
        options: [r`$\frac{10}{a}$`, r`$\frac{10}{a^3}$`, r`$\frac{10}{3a}$`, r`$\frac{30}{a}$`],
        correctAnswer: 0,
        explanation: r`All three bottoms are $a$, so add the tops: $2 + 3 + 5 = 10$, which gives $\frac{10}{a}$. Writing $3a$ adds the three bottoms, and $a^3$ multiplies them. Writing 30 multiplies the tops.`,
      },
      {
        question: r`What is the value of $\frac{5}{x} + \frac{7}{x}$ when $x = 4$?`,
        options: [r`$16$`, r`$3$`, r`$12$`, r`$48$`],
        correctAnswer: 1,
        explanation: r`Add the tops first: $\frac{5}{x} + \frac{7}{x} = \frac{12}{x}$. With $x = 4$ this is $12 \div 4 = 3$. Answering 12 forgets to divide by 4, and 48 multiplies by 4. Answering 16 adds 12 and 4 instead of dividing.`,
      },
    ],
  },
  [r`What is a vertical asymptote?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The graph of a rational expression has a vertical asymptote at $x = 3$. Which statement must be true?`,
        options: [r`The graph passes through the point $(3, 0)$`, r`The graph crosses the line $x = 3$ once`, r`The graph never touches the line $y = 3$`, r`The graph never touches the line $x = 3$`],
        correctAnswer: 3,
        explanation: r`A vertical asymptote is an up-and-down line that the graph gets close to but never touches, so the graph never touches $x = 3$. It cannot cross that line or pass through $(3, 0)$, which is a point on the line. The line $y = 3$ goes side to side, and the graph may touch it.`,
      },
      {
        question: r`The fraction $\frac{5(x - 1)}{(x - 1)(x - 6)}$ simplifies to $\frac{5}{x - 6}$. Where does its graph have a vertical asymptote?`,
        options: [r`At $x = 6$`, r`At $x = 5$`, r`At $x = 1$`, r`At $x = -6$`],
        correctAnswer: 0,
        explanation: r`Look at the bottom after canceling. It is $x - 6$, which is zero at $x = 6$. The $x - 1$ canceled, so $x = 1$ gives a hole, not an asymptote. The 5 is only the top number, and $-6$ has the wrong sign.`,
      },
    ],
  },
  [r`How do you divide by a rational expression?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is $\frac{x}{4} \div \frac{x}{12}$ when $x$ is not zero?`,
        options: [r`$48$`, r`$16$`, r`$3$`, r`$8$`],
        correctAnswer: 2,
        explanation: r`Flip and multiply: $\frac{x}{4} \times \frac{12}{x}$. The $x$'s cancel and leave $12 \div 4 = 3$. Answering 48 multiplies 4 and 12, 8 subtracts them, and 16 adds them.`,
      },
      {
        question: r`Which multiplication has the same value as $\frac{n + 1}{5} \div \frac{n}{8}$?`,
        options: [r`$\frac{5}{n + 1} \times \frac{n}{8}$`, r`$\frac{5}{n + 1} \times \frac{8}{n}$`, r`$\frac{n + 1}{5} \times \frac{n}{8}$`, r`$\frac{n + 1}{5} \times \frac{8}{n}$`],
        correctAnswer: 3,
        explanation: r`Keep the first fraction, flip the second, and multiply: $\frac{n + 1}{5} \times \frac{8}{n}$. One wrong answer flips the first fraction, one flips neither, and one flips both. Only the fraction you divide by gets flipped.`,
      },
      {
        question: r`How many times does $\frac{2}{x}$ go into $\frac{10}{x}$? Assume $x$ is not zero.`,
        options: [r`$8$`, r`$5$`, r`$12$`, r`$20$`],
        correctAnswer: 1,
        explanation: r`This is $\frac{10}{x} \div \frac{2}{x}$. Flip and multiply: $\frac{10}{x} \times \frac{x}{2} = \frac{10}{2} = 5$. Answering 20 multiplies 10 and 2, 8 subtracts them, and 12 adds them.`,
      },
      {
        question: r`A ribbon is $\frac{x}{2}$ feet long. It is cut into pieces that are each $\frac{1}{6}$ foot long. How many pieces are there?`,
        options: [r`$3x$`, r`$8x$`, r`$12x$`, r`$6x$`],
        correctAnswer: 0,
        explanation: r`Divide the length by the size of one piece: $\frac{x}{2} \div \frac{1}{6} = \frac{x}{2} \times 6 = 3x$. Answering $12x$ multiplies by the 2 instead of dividing by it. Answering $6x$ forgets the 2, and $8x$ adds 2 and 6.`,
      },
      {
        question: r`Half of $\frac{x}{5}$ is the same as $\frac{x}{5} \div 2$. Which fraction is that?`,
        options: [r`$\frac{x}{7}$`, r`$\frac{2x}{5}$`, r`$\frac{x}{10}$`, r`$\frac{5x}{2}$`],
        correctAnswer: 2,
        explanation: r`Dividing by 2 means multiplying by $\frac{1}{2}$: $\frac{x}{5} \times \frac{1}{2} = \frac{x}{10}$. Getting $\frac{2x}{5}$ multiplies by 2 without flipping. Getting $\frac{5x}{2}$ puts the 5 on top, and $\frac{x}{7}$ adds 5 and 2 instead of multiplying.`,
      },
      {
        question: r`As long as $x + 3$ is not zero, $\frac{x + 3}{4} \div \frac{x + 3}{8}$ always equals the same number. What number is it?`,
        options: [r`$4$`, r`$2$`, r`$12$`, r`$32$`],
        correctAnswer: 1,
        explanation: r`Flip the second fraction and multiply: $\frac{x + 3}{4} \times \frac{8}{x + 3}$. The $x + 3$ is a factor on the top and bottom, so it cancels and leaves $8 \div 4 = 2$. Answering 32 multiplies 4 and 8, 12 adds them, and 4 subtracts them.`,
      },
    ],
  },
}
