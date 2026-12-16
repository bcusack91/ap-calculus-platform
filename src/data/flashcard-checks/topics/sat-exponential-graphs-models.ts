import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-exponential-graphs-models`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`How can you tell from a table whether a relationship is linear or exponential?`]: {
    question: r`A table lists $x = 0, 1, 2, 3$ with the outputs $y = 40, 60, 90, 135$ in that order. Which statement correctly describes the relationship?`,
    options: [
      r`Linear, because $y$ goes up by $20$ at each step`,
      r`Linear, because $y$ goes up by $1.5$ at each step`,
      r`Exponential, because $y$ is multiplied by $1.5$ at each step`,
      r`Exponential, because $y$ is multiplied by $20$ at each step`,
    ],
    correctAnswer: 2,
    explanation: r`The ratios are $\frac{60}{40} = \frac{90}{60} = \frac{135}{90} = 1.5$, a constant ratio, so the relationship is exponential. The differences are $20$, $30$, $45$, which are not constant, so it is not linear; "up by $20$" checks only the first step. The choices that say "up by $1.5$" or "multiplied by $20$" mix up the difference and the ratio.`,
  },
  [r`As $t \to \infty$ in exponential decay $y = a(b)^t$ where $0 < b < 1$, what happens?`]: {
    question: r`The amount of a chemical left in a tank is modeled by $y = 80(0.5)^{t}$ grams, where $t$ is the number of hours since noon. According to the model, which statement is true as the hours go on?`,
    options: [
      r`The amount gets closer and closer to $0$ grams but never equals $0$`,
      r`The amount reaches exactly $0$ grams once $160$ hours have passed`,
      r`The amount gets closer and closer to $0.5$ grams and stays above it`,
      r`The amount drops below $0$ grams and keeps on getting more negative`,
    ],
    correctAnswer: 0,
    explanation: r`Each hour the amount is halved, and half of a positive number is still positive, so the amount shrinks toward $0$ without ever equaling it or going negative. Reaching $0$ after $160$ hours treats the decay as a straight line, and $0.5$ is the decay factor, not a level the amount settles at.`,
  },
  [r`What is the $y$-intercept of $y = a \cdot b^{x}$?`]: {
    question: r`The graph of $y = a \cdot 5^{x}$ crosses the $y$-axis at the point $(0, 8)$. What is the value of $y$ when $x = 2$?`,
    options: [r`$80$`, r`$40$`, r`$1{,}600$`, r`$200$`],
    correctAnswer: 3,
    explanation: r`The $y$-intercept of $y = a \cdot 5^{x}$ is $a$, so $a = 8$ and $y = 8 \cdot 5^{2} = 8 \cdot 25 = 200$. The value $40$ is the output at $x = 1$, $80$ multiplies $8 \cdot 5 \cdot 2$ instead of squaring the $5$, and $1{,}600$ squares the whole product $8 \cdot 5$.`,
  },
  [r`For $y = a \cdot b^{x}$ with $a > 0$, how does the base tell you whether the graph rises or falls?`]: {
    question: r`The graph of the exponential function $y = 5 \cdot b^{x}$ passes through $(0, 5)$ and falls toward the $x$-axis as $x$ increases. Which of these could be the value of $b$?`,
    options: [r`$\frac{4}{3}$`, r`$\frac{3}{4}$`, r`$-\frac{3}{4}$`, r`$1$`],
    correctAnswer: 1,
    explanation: r`A graph that falls and levels off toward $0$ is decay, which needs a base between $0$ and $1$, so $b = \frac{3}{4}$. A base of $\frac{4}{3}$ is greater than $1$ and gives a rising graph, a base of $1$ gives the flat line $y = 5$, and an exponential function cannot have a negative base.`,
  },
  [r`What are the horizontal asymptote and the $y$-intercept of $y = a \cdot b^{x} + k$?`]: {
    question: r`For the graph of $y = 2 \cdot 3^{x} - 5$, what are the horizontal asymptote and the $y$-intercept?`,
    options: [
      r`Asymptote $y = -5$; $y$-intercept $-3$`,
      r`Asymptote $y = -5$; $y$-intercept $2$`,
      r`Asymptote $y = 0$; $y$-intercept $-3$`,
      r`Asymptote $y = 2$; $y$-intercept $-5$`,
    ],
    correctAnswer: 0,
    explanation: r`The added constant shifts the graph down $5$, so the asymptote is $y = -5$, and at $x = 0$ the output is $2 \cdot 1 - 5 = -3$. A $y$-intercept of $2$ forgets to add the $-5$, an asymptote of $y = 0$ ignores the shift, and an asymptote of $y = 2$ with a $y$-intercept of $-5$ swaps the roles of $2$ and $-5$.`,
  },
  [r`How do you find $y = a \cdot b^{x}$ from the points $(0, 3)$ and $(2, 12)$?`]: {
    question: r`The graph of $y = a \cdot b^{x}$, with $b > 0$, passes through the points $(0, 7)$ and $(2, 175)$. Which equation matches the graph?`,
    options: [
      r`$y = 7 \cdot 25^{x}$`,
      r`$y = 7 \cdot 12.5^{x}$`,
      r`$y = 7 \cdot 5^{x}$`,
      r`$y = 5 \cdot 7^{x}$`,
    ],
    correctAnswer: 2,
    explanation: r`The point $(0, 7)$ gives $a = 7$. Then $7b^{2} = 175$, so $b^{2} = 25$ and $b = 5$. A base of $25$ forgets to take the square root, $12.5$ divides $25$ by $2$ instead of taking the root, and $y = 5 \cdot 7^{x}$ swaps the starting value and the base.`,
  },
  [r`How do you find the base $b$ of $y = a \cdot b^{x}$ when neither point is at $x = 0$, such as $(1, 6)$ and $(3, 54)$?`]: {
    question: r`The graph of $y = a \cdot b^{x}$, with $b > 0$, passes through the points $(2, 12)$ and $(5, 96)$. What is the value of $a$?`,
    options: [r`$6$`, r`$3$`, r`$12$`, r`$1.5$`],
    correctAnswer: 1,
    explanation: r`Dividing the outputs gives $\frac{96}{12} = b^{5 - 2}$, so $b^{3} = 8$ and $b = 2$. Then $a \cdot 2^{2} = 12$, so $a = 3$. The value $6$ uses $a \cdot 2 = 12$ and forgets the exponent, $1.5$ uses the ratio $8$ as the base in $a \cdot 8 = 12$, and $12$ is the output at $x = 2$, not at $x = 0$.`,
  },
  [r`In the model $P(t) = 500(1.04)^{t}$, what do $500$ and $1.04$ mean?`]: {
    question: r`The value of a coin collection is modeled by $V(t) = 800(1.06)^{t}$ dollars, where $t$ is the number of years after it was appraised. Which interpretation of the model is correct?`,
    options: [
      r`It starts at 800 dollars and gains 6 percent of 800 dollars each year`,
      r`It starts at 848 dollars and gains 6 percent of its current value each year`,
      r`It starts at 800 dollars and gains 106 percent of its current value each year`,
      r`It starts at 800 dollars and gains 6 percent of its current value each year`,
    ],
    correctAnswer: 3,
    explanation: r`At $t = 0$ the value is $800$ dollars, and multiplying by $1.06$ each year adds $1.06 - 1 = 6$ percent of the current value. Gaining 6 percent of 800 dollars every year would be a fixed 48 dollars, which is linear. The factor $1.06$ is not a 106 percent gain, and 848 dollars is the value after one year, not at the start.`,
  },
  [r`Which wording signals a linear model and which signals an exponential model?`]: {
    question: r`Each sentence describes how a quantity changes over time. Which one should be modeled with an exponential function instead of a linear function?`,
    options: [
      r`A tank drains 12 liters of water each minute`,
      r`A ticket price drops by 8 percent each week`,
      r`A candle burns down 3 centimeters each hour`,
      r`A worker earns 15 dollars more for each hour`,
    ],
    correctAnswer: 1,
    explanation: r`A drop of 8 percent each week is a change by the same percent, so the price is multiplied by $0.92$ every week, which is exponential. The tank, the candle and the worker each change by the same amount per period (12 liters, 3 centimeters, 15 dollars), which is linear.`,
  },
  [r`A quantity grows linearly and another grows exponentially. Which is larger in the long run?`]: {
    question: r`Fund A starts with 1,000 dollars and gains 500 dollars every year. Fund B starts with 10 dollars and doubles every year. No money is taken out of either fund. Which statement about the two balances is true?`,
    options: [
      r`Fund B is behind at first, then passes Fund A and stays ahead`,
      r`Fund A stays ahead forever because it starts so much higher`,
      r`Fund B is ahead of Fund A from the end of the first year on`,
      r`Fund A stays ahead forever because 500 is larger than 2`,
    ],
    correctAnswer: 0,
    explanation: r`Fund A is linear and Fund B is exponential, so Fund B must eventually pass it: after 9 years the balances are 5,500 and 5,120 dollars, and after 10 years they are 6,000 and 10,240 dollars. Fund A does not stay ahead forever, since repeated doubling beats any fixed yearly gain, and Fund B is not ahead early: after 1 year it has only 20 dollars against 1,500.`,
  },
}
