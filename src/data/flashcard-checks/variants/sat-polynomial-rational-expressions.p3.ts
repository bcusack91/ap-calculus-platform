import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-polynomial-rational-expressions`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`How do you simplify $\frac{1}{2 + \frac{1}{x}}$ or $\frac{\frac{1}{x}}{x + 3}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Assume $x \neq 0$ and $x \neq \frac{2}{3}$. Which single fraction is equivalent to $\frac{5}{3 - \frac{2}{x}}$?`,
        options: [r`$\frac{5x}{3x-2}$`, r`$\frac{5}{3x-2}$`, r`$\frac{15x-10}{x}$`, r`$\frac{5x}{3-2x}$`],
        correctAnswer: 0,
        explanation: r`The bottom is $3 - \frac{2}{x} = \frac{3x-2}{x}$, and dividing $5$ by it means multiplying by $\frac{x}{3x-2}$, which gives $\frac{5x}{3x-2}$. $\frac{5}{3x-2}$ drops the $x$ that flips to the top, $\frac{15x-10}{x}$ multiplies by the bottom instead of its reciprocal, and $\frac{5x}{3-2x}$ multiplies the wrong term by $x$.`,
      },
      {
        question: r`The numerator of $\frac{\frac{2}{x}}{x - 4}$ is itself a fraction. Assuming $x \neq 0$ and $x \neq 4$, which ordinary fraction has the same value?`,
        options: [r`$\frac{2x-8}{x}$`, r`$\frac{2x}{x-4}$`, r`$\frac{2}{x^{2}-4x}$`, r`$\frac{2}{x^{2}-4}$`],
        correctAnswer: 2,
        explanation: r`Dividing by $x - 4$ is multiplying by $\frac{1}{x-4}$: $\frac{2}{x} \cdot \frac{1}{x-4} = \frac{2}{x(x-4)} = \frac{2}{x^{2}-4x}$. $\frac{2x-8}{x}$ multiplies by $x - 4$ instead of dividing, $\frac{2x}{x-4}$ moves the $x$ to the top, and $\frac{2}{x^{2}-4}$ distributes $x$ over only one term.`,
      },
      {
        question: r`A formula contains the expression $\frac{x}{1 - \frac{1}{x}}$, where $x \neq 0$ and $x \neq 1$. Which expression is equivalent to it?`,
        options: [r`$\frac{x}{x-1}$`, r`$\frac{x^{2}}{x-1}$`, r`$\frac{x-1}{x^{2}}$`, r`$\frac{x^{2}-1}{x}$`],
        correctAnswer: 1,
        explanation: r`The bottom is $1 - \frac{1}{x} = \frac{x-1}{x}$, so the expression is $x \cdot \frac{x}{x-1} = \frac{x^{2}}{x-1}$. $\frac{x}{x-1}$ loses one factor of $x$, $\frac{x-1}{x^{2}}$ is the reciprocal of the right answer, and $\frac{x^{2}-1}{x}$ comes from combining the bottom incorrectly and not flipping it.`,
      },
      {
        question: r`A physics formula for comparing two readings contains $\frac{1 + \frac{1}{x}}{1 - \frac{1}{x}}$, where $x \neq 0$ and $x \neq 1$. Written as one ordinary fraction with no fractions inside it, what does it become?`,
        options: [r`$\frac{x-1}{x+1}$`, r`$\frac{x^{2}-1}{x^{2}}$`, r`$\frac{x+1}{x^{2}-x}$`, r`$\frac{x+1}{x-1}$`],
        correctAnswer: 3,
        explanation: r`The top is $\frac{x+1}{x}$ and the bottom is $\frac{x-1}{x}$. Multiplying the top by the reciprocal of the bottom gives $\frac{x+1}{x} \cdot \frac{x}{x-1} = \frac{x+1}{x-1}$. $\frac{x-1}{x+1}$ is upside down, $\frac{x^{2}-1}{x^{2}}$ multiplies the two levels instead of dividing, and $\frac{x+1}{x^{2}-x}$ fails to cancel the $x$ from the top level.`,
      },
      {
        question: r`For what value of $x$ is $\frac{12}{1 + \frac{2}{x}} = 8$?`,
        options: [r`$x = 1$`, r`$x = 2$`, r`$x = 4$`, r`$x = 6$`],
        correctAnswer: 2,
        explanation: r`The bottom is $\frac{x+2}{x}$, so the left side is $\frac{12x}{x+2}$. Then $12x = 8(x+2)$, so $4x = 16$ and $x = 4$; check: $\frac{12}{1.5} = 8$. The values $1$, $2$ and $6$ give $4$, $6$ and $9$ on the left side, so each comes from a slip in combining or flipping the bottom.`,
      },
      {
        question: r`The combined strength of two parts in a design is $\frac{4}{\frac{1}{x} + \frac{1}{2}}$, with $x > 0$. Which of these, with no smaller fractions inside it, is the same quantity?`,
        options: [r`$\frac{8x}{x+2}$`, r`$4x + 8$`, r`$\frac{2x+4}{x}$`, r`$\frac{8}{x+2}$`],
        correctAnswer: 0,
        explanation: r`The bottom is $\frac{1}{x} + \frac{1}{2} = \frac{x+2}{2x}$, so the expression is $4 \cdot \frac{2x}{x+2} = \frac{8x}{x+2}$. $4x + 8$ treats the bottom as $\frac{1}{x+2}$, $\frac{2x+4}{x}$ multiplies by the bottom instead of its reciprocal, and $\frac{8}{x+2}$ drops the $x$ that moves to the top.`,
      },
    ],
  },
  [r`How do you rewrite $x^{-1} + y^{-1}$ as a single fraction?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the value of $4^{-1} + 6^{-1}$?`,
        options: [r`$\frac{1}{10}$`, r`$\frac{12}{5}$`, r`$\frac{1}{24}$`, r`$\frac{5}{12}$`],
        correctAnswer: 3,
        explanation: r`Each negative exponent is a reciprocal: $\frac{1}{4} + \frac{1}{6} = \frac{3}{12} + \frac{2}{12} = \frac{5}{12}$. $\frac{1}{10}$ adds the bases first and then takes one reciprocal, $\frac{12}{5}$ is the result turned upside down, and $\frac{1}{24}$ multiplies the two reciprocals instead of adding them.`,
      },
      {
        question: r`For nonzero numbers $x$ and $y$, which single fraction is equal to $x^{-1} - y^{-1}$?`,
        options: [r`$\frac{x-y}{xy}$`, r`$\frac{y-x}{xy}$`, r`$\frac{1}{x-y}$`, r`$\frac{xy}{y-x}$`],
        correctAnswer: 1,
        explanation: r`Write $\frac{1}{x} - \frac{1}{y}$ over the common denominator $xy$: $\frac{y}{xy} - \frac{x}{xy} = \frac{y-x}{xy}$. $\frac{x-y}{xy}$ has the top in the wrong order (the opposite sign), $\frac{1}{x-y}$ subtracts the bases before taking a reciprocal, and $\frac{xy}{y-x}$ is the reciprocal of the right answer.`,
      },
      {
        question: r`For nonzero numbers $a$ and $b$, which single fraction is equal to $a^{-2} + b^{-2}$?`,
        options: [r`$\frac{a^{2}+b^{2}}{a^{2}b^{2}}$`, r`$\frac{1}{a^{2}+b^{2}}$`, r`$\frac{a^{2}+b^{2}}{ab}$`, r`$\frac{a^{2}b^{2}}{a^{2}+b^{2}}$`],
        correctAnswer: 0,
        explanation: r`$a^{-2} + b^{-2} = \frac{1}{a^{2}} + \frac{1}{b^{2}}$, and over the common denominator $a^{2}b^{2}$ this is $\frac{b^{2}+a^{2}}{a^{2}b^{2}}$. $\frac{1}{a^{2}+b^{2}}$ adds before taking the reciprocal, $\frac{a^{2}+b^{2}}{ab}$ uses the wrong common denominator, and $\frac{a^{2}b^{2}}{a^{2}+b^{2}}$ is upside down.`,
      },
      {
        question: r`For nonzero numbers $x$ and $y$, which single fraction is equal to $2x^{-1} + y^{-1}$?`,
        options: [r`$\frac{2x+y}{2xy}$`, r`$\frac{3}{x+y}$`, r`$\frac{x+2y}{xy}$`, r`$\frac{2x+y}{xy}$`],
        correctAnswer: 2,
        explanation: r`The exponent applies only to $x$, so $2x^{-1} = \frac{2}{x}$, and $\frac{2}{x} + \frac{1}{y} = \frac{2y}{xy} + \frac{x}{xy} = \frac{x+2y}{xy}$. $\frac{2x+y}{2xy}$ reads $2x^{-1}$ as $\frac{1}{2x}$, $\frac{3}{x+y}$ adds tops and bottoms separately, and $\frac{2x+y}{xy}$ multiplies each top by its own denominator instead of the other one.`,
      },
      {
        question: r`What value of $x$ satisfies $x^{-1} + 12^{-1} = 3^{-1}$?`,
        options: [r`$x = -9$`, r`$x = 4$`, r`$x = 9$`, r`$x = 15$`],
        correctAnswer: 1,
        explanation: r`Rewrite as $\frac{1}{x} + \frac{1}{12} = \frac{1}{3}$, so $\frac{1}{x} = \frac{4}{12} - \frac{1}{12} = \frac{1}{4}$ and $x = 4$. $x = -9$ comes from treating the equation as $x + 12 = 3$, $x = 9$ subtracts the bases $12 - 3$, and $x = 15$ adds them. None of these works with reciprocals.`,
      },
      {
        question: r`Positive numbers $x$ and $y$ satisfy $x + y = 10$ and $xy = 4$. What is the value of $x^{-1} + y^{-1}$?`,
        options: [r`$\frac{2}{5}$`, r`$\frac{1}{10}$`, r`$\frac{1}{40}$`, r`$\frac{5}{2}$`],
        correctAnswer: 3,
        explanation: r`$x^{-1} + y^{-1} = \frac{1}{x} + \frac{1}{y} = \frac{x+y}{xy} = \frac{10}{4} = \frac{5}{2}$. $\frac{2}{5}$ is $\frac{xy}{x+y}$, the fraction upside down, $\frac{1}{10}$ is $\frac{1}{x+y}$, which is the classic wrong rewrite, and $\frac{1}{40}$ multiplies the sum and product in the denominator.`,
      },
    ],
  },
  [r`After clearing denominators, your only answer is an excluded value. What is the solution of the equation?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the solution of $\frac{x^{2}}{x-3} = \frac{9}{x-3}$?`,
        options: [r`$x = 3$ only`, r`$x = -3$ only`, r`$x = 3$ and $x = -3$`, r`No solution`],
        correctAnswer: 1,
        explanation: r`Multiplying both sides by $x - 3$ gives $x^{2} = 9$, so $x = 3$ or $x = -3$. $x = 3$ makes the denominators zero, so it is discarded, while $x = -3$ is allowed and checks: both sides equal $-\frac{3}{2}$. Keeping $3$ ignores the excluded value, and answering no solution throws away an allowed answer.`,
      },
      {
        question: r`What is the solution of $\frac{x^{2}}{x+2} = \frac{-2x}{x+2}$?`,
        options: [r`$x = -2$ only`, r`$x = 0$ and $x = -2$`, r`No solution`, r`$x = 0$ only`],
        correctAnswer: 3,
        explanation: r`Clearing the denominator gives $x^{2} = -2x$, so $x(x+2) = 0$ and $x = 0$ or $x = -2$. $x = -2$ makes the denominators zero, so it is discarded. $x = 0$ is allowed because no denominator is zero there, and both sides equal $0$. Rejecting $0$ as well, or keeping $-2$, misreads which value is excluded.`,
      },
      {
        question: r`How many real solutions does the equation $\frac{5x}{x-1} = 2 + \frac{5}{x-1}$ have?`,
        options: [r`It has one real solution`, r`It has two real solutions`, r`It has no real solutions`, r`It has three real solutions`],
        correctAnswer: 2,
        explanation: r`Multiplying by $x - 1$ gives $5x = 2(x-1) + 5 = 2x + 3$, so $x = 1$. But $x = 1$ makes both denominators zero, so the only candidate is an excluded value and the equation has no real solutions. Counting one solution keeps the excluded value, and the larger counts do not match a linear equation.`,
      },
      {
        question: r`What is the solution of $\frac{x+3}{x} = \frac{3}{x} + x$?`,
        options: [r`$x = 1$ only`, r`$x = 0$ only`, r`$x = 0$ and $x = 1$`, r`No solution`],
        correctAnswer: 0,
        explanation: r`Multiplying by $x$ gives $x + 3 = 3 + x^{2}$, so $x^{2} - x = 0$ and $x = 0$ or $x = 1$. Here a bare $x$ is in a denominator, so $x = 0$ is excluded, and $x = 1$ checks: $4 = 3 + 1$. Keeping $0$ ignores the excluded value, and no solution discards the allowed answer too.`,
      },
      {
        question: r`What is the sum of all solutions of $\frac{x^{2}-5x}{x-6} = \frac{6}{x-6}$?`,
        options: [r`$5$`, r`$6$`, r`$-5$`, r`$-1$`],
        correctAnswer: 3,
        explanation: r`Clearing the denominator gives $x^{2} - 5x - 6 = 0$, so $(x-6)(x+1) = 0$ and $x = 6$ or $x = -1$. $x = 6$ makes the denominators zero and is discarded, so the only solution is $-1$ and the sum is $-1$. $5$ adds both candidates, $6$ keeps the excluded value, and $-5$ is a sign slip on the sum of both.`,
      },
      {
        question: r`For which value of the constant $c$ does the equation $\frac{x}{x-4} = \frac{c}{x-4}$ have no solution?`,
        options: [r`$c = 0$`, r`$c = 4$`, r`$c = -4$`, r`$c = 1$`],
        correctAnswer: 1,
        explanation: r`Multiplying by $x - 4$ gives $x = c$, which is a solution unless it is the excluded value $x = 4$. So only $c = 4$ leaves no solution. With $c = 0$ the solution $x = 0$ is allowed, since $0$ does not make $x - 4$ zero, and $c = -4$ and $c = 1$ give the allowed solutions $-4$ and $1$.`,
      },
    ],
  },
  [r`$\frac{x^{2} + kx - 10}{x - 2}$ simplifies to a polynomial with no remainder. How do you find $k$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Dividing $x^{2} + kx + 12$ by $x - 3$ leaves nothing over, because $x - 3$ is one of its factors. What number is $k$?`,
        options: [r`$k = 7$`, r`$k = -4$`, r`$k = -7$`, r`$k = 4$`],
        correctAnswer: 2,
        explanation: r`No remainder means the top is $0$ at $x = 3$: $9 + 3k + 12 = 0$, so $k = -7$, and $x^{2} - 7x + 12 = (x-3)(x-4)$. $k = 7$ substitutes $x = -3$, and $k = -4$ or $k = 4$ confuses $k$ with the constant in the other factor.`,
      },
      {
        question: r`The trinomial $2x^{2} + kx - 6$ has $x + 2$ as one of its two factors. What number must $k$ be?`,
        options: [r`$k = 1$`, r`$k = -1$`, r`$k = -5$`, r`$k = -3$`],
        correctAnswer: 0,
        explanation: r`$x + 2$ is a factor, so the polynomial is $0$ at $x = -2$: $8 - 2k - 6 = 0$, so $k = 1$, and $2x^{2} + x - 6 = (x+2)(2x-3)$. $k = -1$ substitutes $x = 2$, $k = -5$ forgets to square the $-2$, and $k = -3$ is the constant of the other factor.`,
      },
      {
        question: r`The numerator of $\frac{x^{2}+kx-21}{x-7}$ has $x - 7$ as a factor, so for $x \neq 7$ the fraction reduces to a binomial of the form $x + c$. Which binomial is it?`,
        options: [r`$x - 3$`, r`$x - 4$`, r`$x + 4$`, r`$x + 3$`],
        correctAnswer: 3,
        explanation: r`The top must be $0$ at $x = 7$: $49 + 7k - 21 = 0$, so $k = -4$. Then $x^{2} - 4x - 21 = (x-7)(x+3)$, and the fraction simplifies to $x + 3$. $x - 3$ has the wrong sign, since $(-7)(-3)$ is $+21$, and $x - 4$ or $x + 4$ mistakes the value of $k$ for the constant of the quotient.`,
      },
      {
        question: r`When $x^{2} + 5x + k$ is divided by $x + 3$, there is no remainder. What is the value of the constant $k$?`,
        options: [r`$k = -24$`, r`$k = 6$`, r`$k = -6$`, r`$k = 2$`],
        correctAnswer: 1,
        explanation: r`The polynomial must equal $0$ at $x = -3$: $9 - 15 + k = 0$, so $k = 6$, and $x^{2} + 5x + 6 = (x+3)(x+2)$. $k = -24$ substitutes $x = 3$, $k = -6$ is a sign slip, and $k = 2$ is the constant in the quotient $x + 2$ and not the constant of the polynomial.`,
      },
      {
        question: r`The remainder when $x^{2} + kx + 5$ is divided by $x - 1$ is $0$. What is the value of the constant $k$?`,
        options: [r`$k = -6$`, r`$k = 6$`, r`$k = -5$`, r`$k = -4$`],
        correctAnswer: 0,
        explanation: r`A remainder of $0$ means the polynomial is $0$ at $x = 1$: $1 + k + 5 = 0$, so $k = -6$, and $x^{2} - 6x + 5 = (x-1)(x-5)$. $k = 6$ substitutes $x = -1$, $k = -5$ is the constant in the quotient $x - 5$, and $k = -4$ comes from an arithmetic slip in $1 + k + 5 = 0$.`,
      },
      {
        question: r`The area of a rectangle is $x^{2} - kx + 18$ and its width is $x - 6$, where $x > 6$. The length is a polynomial in $x$ with no remainder. What is the value of the constant $k$?`,
        options: [r`$k = -9$`, r`$k = 3$`, r`$k = 9$`, r`$k = -3$`],
        correctAnswer: 2,
        explanation: r`$x - 6$ must be a factor of the area, so the area expression is $0$ at $x = 6$: $36 - 6k + 18 = 0$, so $k = 9$, and $x^{2} - 9x + 18 = (x-6)(x-3)$. $k = -9$ misses the minus sign already in front of $k$, and $k = 3$ or $k = -3$ comes from the length $x - 3$.`,
      },
    ],
  },
  [r`How do you write the time for a trip, and the rate at which a job gets done, as rational expressions?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Working alone, a painter finishes a room in $t$ hours and an assistant finishes the same room in $t + 2$ hours, where $t > 0$. Which expression gives the fraction of the room they paint together in one hour?`,
        options: [r`$\frac{1}{t} + \frac{1}{t+2}$`, r`$\frac{1}{t} \cdot \frac{1}{t+2}$`, r`$\frac{1}{t + (t+2)}$`, r`$\frac{t + (t+2)}{2}$`],
        correctAnswer: 0,
        explanation: r`A job that takes $t$ hours is done at $\frac{1}{t}$ of the job per hour, so the two rates are $\frac{1}{t}$ and $\frac{1}{t+2}$ and they add. Multiplying the rates has no meaning here, $\frac{1}{t + (t+2)}$ adds the times before taking a reciprocal, and $\frac{t + (t+2)}{2}$ averages the times.`,
      },
      {
        question: r`A train covers $180$ miles at $x$ miles per hour, and a bus covers the same $180$ miles at $x - 15$ miles per hour, where $x > 15$. Which expression gives how many hours longer the bus takes?`,
        options: [r`$\frac{180}{x} - \frac{180}{x-15}$`, r`$\frac{180}{x - (x-15)}$`, r`$\frac{180}{x-15} - \frac{180}{x}$`, r`$180x - 180(x - 15)$`],
        correctAnswer: 2,
        explanation: r`Time is distance divided by rate, so the bus takes $\frac{180}{x-15}$ hours and the train $\frac{180}{x}$ hours; the slower bus has the larger time, so subtract the train's time from it. The reversed difference is negative, $\frac{180}{x - (x-15)}$ divides by the difference in speeds, and $180x - 180(x-15)$ multiplies distance by rate.`,
      },
      {
        question: r`A machine completes an order in $8$ hours working at a steady rate. What fraction of the order has it completed after $3$ hours?`,
        options: [r`$\frac{8}{3}$`, r`$\frac{3}{8}$`, r`$\frac{1}{24}$`, r`$\frac{5}{8}$`],
        correctAnswer: 1,
        explanation: r`The machine works at $\frac{1}{8}$ of the order per hour, so in $3$ hours it completes $3 \cdot \frac{1}{8} = \frac{3}{8}$. $\frac{8}{3}$ inverts the ratio and is more than a whole order, $\frac{1}{24}$ divides the rate by $3$ instead of multiplying, and $\frac{5}{8}$ is the fraction still left to do.`,
      },
      {
        question: r`A cyclist rides $45$ miles at a steady $30$ miles per hour. How many minutes does the ride take?`,
        options: [r`$40$ minutes`, r`$150$ minutes`, r`$75$ minutes`, r`$90$ minutes`],
        correctAnswer: 3,
        explanation: r`Time is distance divided by rate: $\frac{45}{30} = 1.5$ hours, which is $90$ minutes. $40$ minutes comes from the inverted ratio $\frac{30}{45}$ of an hour, $150$ minutes reads $1.5$ hours as $1$ hour $50$ minutes, and $75$ minutes just adds $45$ and $30$.`,
      },
      {
        question: r`A driver covers $120$ miles at a constant $x$ miles per hour, and the trip takes $2.5$ hours. What is the value of $x$?`,
        options: [r`$x = 300$`, r`$x = 60$`, r`$x = 48$`, r`$x = 40$`],
        correctAnswer: 2,
        explanation: r`The time is $\frac{120}{x} = 2.5$, so $x = \frac{120}{2.5} = 48$. $x = 300$ multiplies the distance by the time instead of dividing, $x = 60$ rounds the time down to $2$ hours, and $x = 40$ rounds it up to $3$ hours. Check: $48 \times 2.5 = 120$.`,
      },
      {
        question: r`A copier takes $t$ minutes to finish a print job at a steady rate, where $t > 20$. Which expression gives the fraction of the job finished after $20$ minutes?`,
        options: [r`$\frac{20}{t}$`, r`$\frac{t}{20}$`, r`$\frac{1}{20t}$`, r`$t - 20$`],
        correctAnswer: 0,
        explanation: r`The copier's rate is $\frac{1}{t}$ of the job per minute, so after $20$ minutes it has finished $20 \cdot \frac{1}{t} = \frac{20}{t}$ of the job. $\frac{t}{20}$ is inverted and is greater than $1$, $\frac{1}{20t}$ divides the rate by $20$, and $t - 20$ is the number of minutes left, not a fraction of the job.`,
      },
    ],
  },
  [r`Two workers (or pipes) do a job together. What equation gives the time together?`]: {
    kind: 'calc',
    more: [
      {
        question: r`One hose fills a tank in $6$ hours alone and a second hose fills it in $3$ hours alone. How long do they take to fill the tank when both run together?`,
        options: [r`$9$ hours`, r`$4.5$ hours`, r`$3$ hours`, r`$2$ hours`],
        correctAnswer: 3,
        explanation: r`Rates add: $\frac{1}{6} + \frac{1}{3} = \frac{1}{6} + \frac{2}{6} = \frac{1}{2}$ of the tank per hour, so the time together is $2$ hours. $9$ hours adds the times, $4.5$ hours averages them, and $3$ hours subtracts them. Together must be faster than the faster hose alone.`,
      },
      {
        question: r`Working together, two cleaners finish an office in $4$ hours. One of them takes $6$ hours working alone. How long does the other take working alone?`,
        options: [r`$2$ hours`, r`$12$ hours`, r`$10$ hours`, r`$2.4$ hours`],
        correctAnswer: 1,
        explanation: r`$\frac{1}{6} + \frac{1}{b} = \frac{1}{4}$, so $\frac{1}{b} = \frac{3}{12} - \frac{2}{12} = \frac{1}{12}$ and $b = 12$ hours. $2$ hours subtracts the times, $10$ hours adds them, and $2.4$ hours adds the rates $\frac{1}{4}$ and $\frac{1}{6}$ as if $4$ and $6$ were both times alone.`,
      },
      {
        question: r`One pump drains a pool in $20$ minutes alone and another drains it in $30$ minutes alone. How long do they take to drain the pool working together?`,
        options: [r`$12$ minutes`, r`$50$ minutes`, r`$25$ minutes`, r`$10$ minutes`],
        correctAnswer: 0,
        explanation: r`Rates add: $\frac{1}{20} + \frac{1}{30} = \frac{3}{60} + \frac{2}{60} = \frac{1}{12}$ of the pool per minute, so together they take $12$ minutes. $50$ minutes adds the times, $25$ minutes averages them, and $10$ minutes subtracts them.`,
      },
      {
        question: r`Alone, one baker fills an order in $12$ hours and another fills it in $24$ hours. Working together at those rates, what fraction of the order do they finish in the first $2$ hours?`,
        options: [r`$\frac{1}{18}$`, r`$\frac{1}{9}$`, r`$\frac{1}{4}$`, r`$\frac{1}{8}$`],
        correctAnswer: 2,
        explanation: r`Rates add: $\frac{1}{12} + \frac{1}{24} = \frac{3}{24} = \frac{1}{8}$ of the order per hour, so in $2$ hours they finish $\frac{2}{8} = \frac{1}{4}$. $\frac{1}{18}$ uses the sum of the times, $2$ out of $36$, $\frac{1}{9}$ uses the average time, $2$ out of $18$, and $\frac{1}{8}$ is the amount done in only one hour.`,
      },
      {
        question: r`Two identical machines running together finish a job in $5$ hours. How long would one of the machines take to finish the job alone?`,
        options: [r`$2.5$ hours`, r`$10$ hours`, r`$5$ hours`, r`$25$ hours`],
        correctAnswer: 1,
        explanation: r`If each machine takes $a$ hours alone, then $\frac{1}{a} + \frac{1}{a} = \frac{1}{5}$, so $\frac{2}{a} = \frac{1}{5}$ and $a = 10$ hours. $2.5$ hours halves the time when one machine alone must be slower, $5$ hours ignores the second machine, and $25$ hours squares the time.`,
      },
      {
        question: r`One worker can stock a shelf section in $4$ hours alone and another in $6$ hours alone. How many minutes do they take working together?`,
        options: [r`$160$ minutes`, r`$300$ minutes`, r`$600$ minutes`, r`$144$ minutes`],
        correctAnswer: 3,
        explanation: r`Rates add: $\frac{1}{4} + \frac{1}{6} = \frac{5}{12}$ of the job per hour, so the time is $\frac{12}{5} = 2.4$ hours, which is $2.4 \times 60 = 144$ minutes. $160$ minutes reads $2.4$ hours as $2$ hours $40$ minutes, $300$ minutes averages the times to $5$ hours, and $600$ minutes adds them to $10$ hours.`,
      },
    ],
  },
  [r`You travel the same distance at two different speeds. How do you find the average speed for the whole trip?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A van drives $120$ miles to a warehouse at $40$ miles per hour and returns along the same $120$ miles at $60$ miles per hour. What is its average speed for the whole round trip?`,
        options: [r`$50$ miles per hour`, r`$48$ miles per hour`, r`$100$ miles per hour`, r`$24$ miles per hour`],
        correctAnswer: 1,
        explanation: r`The times are $\frac{120}{40} = 3$ hours and $\frac{120}{60} = 2$ hours, so the average speed is $\frac{240}{5} = 48$ miles per hour. $50$ averages the two speeds, $100$ adds them, and $24$ divides only one leg's $120$ miles by the total time of $5$ hours.`,
      },
      {
        question: r`A train travels $90$ kilometers at $30$ kilometers per hour and then another $90$ kilometers at $90$ kilometers per hour. What is its average speed for the whole trip?`,
        options: [r`$60$ kilometers per hour`, r`$120$ kilometers per hour`, r`$30$ kilometers per hour`, r`$45$ kilometers per hour`],
        correctAnswer: 3,
        explanation: r`The times are $\frac{90}{30} = 3$ hours and $\frac{90}{90} = 1$ hour, so the average speed is $\frac{180}{4} = 45$ kilometers per hour. $60$ averages the two speeds, $120$ adds them, and $30$ is just the slower speed. More time is spent at the slower speed, so the average sits below $60$.`,
      },
      {
        question: r`A hiker climbs a $6$ mile trail at $3$ miles per hour and walks back down the same trail at $6$ miles per hour. What is the hiker's average speed for the whole hike?`,
        options: [r`$4.5$ miles per hour`, r`$9$ miles per hour`, r`$4$ miles per hour`, r`$2$ miles per hour`],
        correctAnswer: 2,
        explanation: r`Going up takes $\frac{6}{3} = 2$ hours and coming down takes $\frac{6}{6} = 1$ hour, so the average speed is $\frac{12}{3} = 4$ miles per hour. $4.5$ averages the two speeds, $9$ adds them, and $2$ divides only one way's $6$ miles by the total time of $3$ hours.`,
      },
      {
        question: r`A driver goes $120$ miles to a city at $60$ miles per hour and returns along the same $120$ miles at a constant speed. The average speed for the whole round trip is $40$ miles per hour. What was the speed on the return?`,
        options: [r`$30$ miles per hour`, r`$20$ miles per hour`, r`$50$ miles per hour`, r`$48$ miles per hour`],
        correctAnswer: 0,
        explanation: r`The whole trip takes $\frac{240}{40} = 6$ hours and the way out takes $\frac{120}{60} = 2$ hours, so the return takes $4$ hours at $\frac{120}{4} = 30$ miles per hour. $20$ comes from setting the average of the two speeds equal to $40$, $50$ averages $60$ and $40$, and $48$ treats $60$ and $40$ as the two legs' speeds.`,
      },
      {
        question: r`A swimmer covers $600$ meters at $2$ meters per second and then another $600$ meters at $3$ meters per second. What is the swimmer's average speed over the full $1200$ meters?`,
        options: [r`$2.5$ meters per second`, r`$5$ meters per second`, r`$1.2$ meters per second`, r`$2.4$ meters per second`],
        correctAnswer: 3,
        explanation: r`The times are $\frac{600}{2} = 300$ seconds and $\frac{600}{3} = 200$ seconds, so the average speed is $\frac{1200}{500} = 2.4$ meters per second. $2.5$ averages the two speeds, $5$ adds them, and $1.2$ divides only $600$ meters by the total time of $500$ seconds.`,
      },
      {
        question: r`A drone flies $d$ miles to a marker at $20$ miles per hour and returns the same $d$ miles at $80$ miles per hour, where $d > 0$. What is its average speed for the whole flight?`,
        options: [r`$50$ miles per hour`, r`$32$ miles per hour`, r`$40$ miles per hour`, r`$16$ miles per hour`],
        correctAnswer: 1,
        explanation: r`The total time is $\frac{d}{20} + \frac{d}{80} = \frac{5d}{80} = \frac{d}{16}$ hours, and the total distance is $2d$, so the average speed is $2d \div \frac{d}{16} = 32$ miles per hour for any $d$. $50$ averages the speeds, $40$ multiplies them and takes a square root, and $16$ uses $d$ instead of $2d$ for the distance.`,
      },
    ],
  },
  [r`Average cost is $A(x) = \frac{F + vx}{x}$. How do you find the number of units for a target average cost?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A print shop pays $1800$ dollars to set up a job plus $6$ dollars per poster, so the average cost per poster for $x$ posters is $\frac{1800 + 6x}{x}$ dollars. How many posters make the average cost exactly $18$ dollars?`,
        options: [r`$100$ posters`, r`$300$ posters`, r`$150$ posters`, r`$75$ posters`],
        correctAnswer: 2,
        explanation: r`Set $\frac{1800 + 6x}{x} = 18$ and multiply by $x$: $1800 + 6x = 18x$, so $1800 = 12x$ and $x = 150$. $100$ posters divides $1800$ by $18$ and ignores the per-poster cost, $300$ posters divides $1800$ by $6$, and $75$ posters adds $6x$ to the other side to get $1800 = 24x$.`,
      },
      {
        question: r`A company's average cost per unit is $A(x) = \frac{F + 3x}{x}$ dollars, where $F$ is the fixed cost in dollars and $x$ is the number of units. The average cost is $11$ dollars when $x = 250$. What is the fixed cost $F$?`,
        options: [r`$2000$ dollars`, r`$2750$ dollars`, r`$3500$ dollars`, r`$750$ dollars`],
        correctAnswer: 0,
        explanation: r`Multiply $\frac{F + 750}{250} = 11$ by $250$: $F + 750 = 2750$, so $F = 2000$ dollars. $2750$ dollars is the total cost with the variable part not subtracted, $3500$ dollars adds the $750$ instead of subtracting, and $750$ dollars is only the variable cost of the $250$ units.`,
      },
      {
        question: r`A bakery has a fixed cost of $1500$ dollars and a cost of $v$ dollars per cake, so its average cost per cake for $x$ cakes is $\frac{1500 + vx}{x}$ dollars. For $300$ cakes the average cost is $12$ dollars. What is $v$?`,
        options: [r`$5$ dollars`, r`$12$ dollars`, r`$17$ dollars`, r`$7$ dollars`],
        correctAnswer: 3,
        explanation: r`Multiply $\frac{1500 + 300v}{300} = 12$ by $300$: $1500 + 300v = 3600$, so $300v = 2100$ and $v = 7$ dollars. $5$ dollars is the fixed cost per cake, $\frac{1500}{300}$, $12$ dollars is the whole average cost, and $17$ dollars adds the fixed share to the average instead of subtracting it.`,
      },
      {
        question: r`A band pays $800$ dollars to record an album plus $2$ dollars for each disc, so the average cost per disc for $x$ discs is $\frac{800 + 2x}{x}$ dollars. It has made $200$ discs. How many ADDITIONAL discs bring the average cost down to $3$ dollars?`,
        options: [r`$800$ discs`, r`$600$ discs`, r`$200$ discs`, r`$1000$ discs`],
        correctAnswer: 1,
        explanation: r`Set $\frac{800 + 2x}{x} = 3$ and multiply by $x$: $800 + 2x = 3x$, so $x = 800$ discs in all. The band already has $200$, so it needs $800 - 200 = 600$ more. $800$ discs is the total and not the additional amount, $200$ discs is the current level, and $1000$ discs adds the two instead of subtracting.`,
      },
      {
        question: r`A taxi charges a flat $42$ dollars for an airport pickup plus $2$ dollars per mile, so the average cost per mile for a trip of $m$ miles is $\frac{42 + 2m}{m}$ dollars. For what trip length is the average cost exactly $5$ dollars per mile?`,
        options: [r`$14$ miles`, r`$21$ miles`, r`$6$ miles`, r`$8.4$ miles`],
        correctAnswer: 0,
        explanation: r`Set $\frac{42 + 2m}{m} = 5$ and multiply by $m$: $42 + 2m = 5m$, so $42 = 3m$ and $m = 14$. $21$ miles divides $42$ by the per-mile charge, $6$ miles adds $2m$ to the other side to get $42 = 7m$, and $8.4$ miles divides $42$ by $5$ and ignores the per-mile charge.`,
      },
      {
        question: r`The average cost per unit at a plant is $\frac{5000 + 20x}{x}$ dollars for $x$ units. To find the number of units that makes the average cost $45$ dollars, both sides of the equation are multiplied by $x$. Which equation results?`,
        options: [r`$5000 + 20x = 45$`, r`$5000 + 20 = 45x$`, r`$5000 + 20x = 45x$`, r`$5000x + 20x = 45$`],
        correctAnswer: 2,
        explanation: r`Start with $\frac{5000 + 20x}{x} = 45$. Multiplying the left side by $x$ leaves its numerator $5000 + 20x$, and multiplying the right side by $x$ gives $45x$, a linear equation with $x = 200$. $5000 + 20x = 45$ never multiplies the right side, $5000 + 20 = 45x$ cancels an $x$ out of only one term, and $5000x + 20x = 45$ multiplies the wrong side.`,
      },
    ],
  },
  [r`Pure acid is added to a solution. How do you write the new concentration?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A vat holds $40$ liters of a solution that is $10$ percent acid by volume. How many liters of pure acid must be added to make the solution $20$ percent acid?`,
        options: [r`$5$ liters`, r`$4$ liters`, r`$8$ liters`, r`$45$ liters`],
        correctAnswer: 0,
        explanation: r`The vat starts with $4$ liters of acid, so $\frac{4 + x}{40 + x} = \frac{1}{5}$ gives $20 + 5x = 40 + x$ and $x = 5$; check: $\frac{9}{45} = 20$ percent. $4$ liters adds $x$ only to the top, $8$ liters is $20$ percent of the starting $40$ liters, and $45$ liters is the new total volume.`,
      },
      {
        question: r`A drum holds $60$ liters of a solution that is $15$ percent acid by volume. If $x$ liters of pure acid are added, which expression gives the fraction of the new solution that is acid?`,
        options: [r`$\frac{9 + x}{60}$`, r`$\frac{15 + x}{60 + x}$`, r`$\frac{9 + x}{60 + x}$`, r`$\frac{9}{60 + x}$`],
        correctAnswer: 2,
        explanation: r`The drum starts with $0.15 \times 60 = 9$ liters of acid. The added acid raises both the amount of acid and the total volume, giving $\frac{9 + x}{60 + x}$. $\frac{9 + x}{60}$ leaves the volume unchanged, $\frac{15 + x}{60 + x}$ uses the percent as if it were liters of acid, and $\frac{9}{60 + x}$ would describe adding water.`,
      },
      {
        question: r`A pitcher holds $16$ cups of punch that is $25$ percent juice by volume. Pure juice is added until the punch is $50$ percent juice. How many cups of punch are in the pitcher then?`,
        options: [r`$8$ cups`, r`$24$ cups`, r`$20$ cups`, r`$32$ cups`],
        correctAnswer: 1,
        explanation: r`The punch starts with $4$ cups of juice, so $\frac{4 + x}{16 + x} = \frac{1}{2}$ gives $8 + 2x = 16 + x$ and $x = 8$. The question asks for the new total, $16 + 8 = 24$ cups. $8$ cups is the amount added, $20$ cups adds $x$ only to the top to get $x = 4$, and $32$ cups doubles the starting volume.`,
      },
      {
        question: r`A flask holds $20$ liters of a solution that is $10$ percent acid by volume. After $5$ liters of pure acid are added, what percent of the solution is acid?`,
        options: [r`$35$ percent`, r`$8$ percent`, r`$15$ percent`, r`$28$ percent`],
        correctAnswer: 3,
        explanation: r`The flask starts with $2$ liters of acid. Adding $5$ liters of pure acid gives $\frac{2 + 5}{20 + 5} = \frac{7}{25} = 28$ percent. $35$ percent is $\frac{7}{20}$, which leaves the volume unchanged, $8$ percent is $\frac{2}{25}$, which leaves the acid unchanged, and $15$ percent just adds $5$ to the $10$ percent.`,
      },
      {
        question: r`A tank holds $45$ liters of an acid solution. After $15$ liters of pure acid are added, the solution is $40$ percent acid by volume. What percent acid was the solution at the start?`,
        options: [r`$30$ percent`, r`$25$ percent`, r`$20$ percent`, r`$15$ percent`],
        correctAnswer: 2,
        explanation: r`If the tank starts with $a$ liters of acid, then $\frac{a + 15}{45 + 15} = 0.4$, so $a + 15 = 24$ and $a = 9$ liters, which is $\frac{9}{45} = 20$ percent. $30$ percent scales the $40$ percent by $\frac{45}{60}$ as if no acid had been added, $25$ percent subtracts $15$ from $40$, and $15$ percent divides the $9$ liters by the new volume of $60$.`,
      },
      {
        question: r`A radiator holds $8$ liters of a mixture that is $50$ percent antifreeze by volume. How many liters of pure antifreeze must be added to make the mixture $75$ percent antifreeze?`,
        options: [r`$8$ liters`, r`$2$ liters`, r`$4$ liters`, r`$16$ liters`],
        correctAnswer: 0,
        explanation: r`The radiator starts with $4$ liters of antifreeze, so $\frac{4 + x}{8 + x} = \frac{3}{4}$ gives $16 + 4x = 24 + 3x$ and $x = 8$; check: $\frac{12}{16} = 75$ percent. $2$ liters adds $x$ only to the top, $4$ liters is the antifreeze already there, and $16$ liters is the new total volume.`,
      },
    ],
  },
  [r`A fixed cost is shared equally. If more people join, each pays less. What equation do you write?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A team splits a $180$ dollar gift equally. If $3$ more people chip in, each person pays $5$ dollars less. How many people are on the ORIGINAL team?`,
        options: [r`$12$ people`, r`$6$ people`, r`$36$ people`, r`$9$ people`],
        correctAnswer: 3,
        explanation: r`$\frac{180}{n} - \frac{180}{n+3} = 5$ gives $540 = 5n(n+3)$, so $n^{2} + 3n - 108 = 0$, $(n+12)(n-9) = 0$ and $n = 9$; check: $20 - 15 = 5$. $12$ people is the size of the larger group, $6$ people subtracts the $3$ instead of solving, and $36$ people just divides $180$ by $5$.`,
      },
      {
        question: r`A club splits a $420$ dollar fee equally among $n$ members. If $2$ more members join, each pays $7$ dollars less. Which equation can be solved for $n$?`,
        options: [r`$\frac{420}{n+2} - \frac{420}{n} = 7$`, r`$\frac{420}{n} - \frac{420}{n+2} = 7$`, r`$\frac{420}{n} - \frac{420}{2} = 7$`, r`$\frac{420 - 7}{n+2} = \frac{420}{n}$`],
        correctAnswer: 1,
        explanation: r`Each share is the cost divided by the number of people, and the old share $\frac{420}{n}$ is $7$ dollars more than the new share $\frac{420}{n+2}$; this gives $n = 10$. The reversed difference is negative, $\frac{420}{2}$ divides by only the extra members, and subtracting $7$ from the total fee takes $7$ dollars off the whole bill, not off each share.`,
      },
      {
        question: r`A $300$ dollar boat rental is split equally among a group. If $5$ more people had come, each person would have paid $5$ dollars less. How much does each person in the actual group pay?`,
        options: [r`$20$ dollars`, r`$15$ dollars`, r`$25$ dollars`, r`$10$ dollars`],
        correctAnswer: 0,
        explanation: r`$\frac{300}{n} - \frac{300}{n+5} = 5$ gives $1500 = 5n(n+5)$, so $n(n+5) = 300$ and $n = 15$. Each of the $15$ people pays $\frac{300}{15} = 20$ dollars. $15$ dollars is the share in the larger group of $20$, $25$ dollars adds the drop instead of using the equation, and $10$ dollars subtracts the drop twice.`,
      },
      {
        question: r`The members of a band split a $720$ dollar studio fee equally. If $2$ members drop out, each remaining member pays $30$ dollars more. How many members are in the band before anyone drops out?`,
        options: [r`$6$ members`, r`$10$ members`, r`$8$ members`, r`$24$ members`],
        correctAnswer: 2,
        explanation: r`With fewer people the share rises: $\frac{720}{n-2} - \frac{720}{n} = 30$ gives $1440 = 30n(n-2)$, so $n(n-2) = 48$ and $n = 8$; check: $120 - 90 = 30$. $6$ members is the group after the two leave, $10$ members uses $n + 2$ as if people had joined, and $24$ members just divides $720$ by $30$.`,
      },
      {
        question: r`Twelve roommates split a $480$ dollar bill equally. If $4$ more people join and the bill is split equally again, by how much does each person's share drop?`,
        options: [r`$30$ dollars`, r`$10$ dollars`, r`$120$ dollars`, r`$40$ dollars`],
        correctAnswer: 1,
        explanation: r`The drop is $\frac{480}{12} - \frac{480}{16} = 40 - 30 = 10$ dollars. $30$ dollars is the new share and $40$ dollars is the old share, not the difference between them, and $120$ dollars divides the bill by only the $4$ extra people.`,
      },
      {
        question: r`Ten friends split a $600$ dollar rental equally. After some more friends join, the cost is split equally again and each person pays $20$ dollars less. How many friends joined?`,
        options: [r`$15$ friends`, r`$30$ friends`, r`$10$ friends`, r`$5$ friends`],
        correctAnswer: 3,
        explanation: r`The old share is $\frac{600}{10} = 60$ dollars, so the new share is $40$ dollars and the new group has $\frac{600}{40} = 15$ people, which means $5$ joined. $15$ friends is the whole new group, $30$ friends divides $600$ by the $20$ dollar drop, and $10$ friends is the original group.`,
      },
    ],
  },
  [r`The top of a ratio rises by one percent and the bottom by another. How does the ratio change?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A player's scoring average is total points divided by games played. Compared with last season, the player's total points rose by $32$ percent and games played rose by $10$ percent. How did the scoring average change?`,
        options: [r`It increased by $22$ percent`, r`It increased by $20$ percent`, r`It increased by $42$ percent`, r`It increased by $12$ percent`],
        correctAnswer: 1,
        explanation: r`Divide the growth factors: $\frac{1.32}{1.10} = 1.2$, so the average rose by $20$ percent. An increase of $22$ percent subtracts the percents, $42$ percent adds them, and $12$ percent does not come from dividing the factors at all.`,
      },
      {
        question: r`A farm's yield is the weight of its harvest divided by the area planted. This year the harvest weight rose by $5$ percent and the area planted rose by $25$ percent. How did the yield change?`,
        options: [r`It decreased by $20$ percent`, r`It increased by $19$ percent`, r`It decreased by $30$ percent`, r`It decreased by $16$ percent`],
        correctAnswer: 3,
        explanation: r`Divide the growth factors: $\frac{1.05}{1.25} = 0.84$, so the yield fell by $16$ percent. A decrease of $20$ percent subtracts the percents, an increase of about $19$ percent divides the factors upside down, and a decrease of $30$ percent adds the percents.`,
      },
      {
        question: r`A clinic's average wait is total waiting time divided by the number of patients. This month total waiting time fell by $20$ percent and the number of patients fell by $50$ percent. How did the average wait change?`,
        options: [r`It increased by $30$ percent`, r`It decreased by $30$ percent`, r`It increased by $60$ percent`, r`It decreased by $70$ percent`],
        correctAnswer: 2,
        explanation: r`A drop of $20$ percent is a factor of $0.8$ and a drop of $50$ percent is a factor of $0.5$, so the ratio is multiplied by $\frac{0.8}{0.5} = 1.6$, a $60$ percent increase. The answers with $30$ percent subtract the percents, in either order, and a decrease of $70$ percent adds the two drops.`,
      },
      {
        question: r`A city's population density is its population divided by its land area. Over several decades the population rose by $100$ percent and the land area rose by $60$ percent. By what number was the population density multiplied?`,
        options: [r`$1.25$`, r`$1.4$`, r`$0.8$`, r`$3.2$`],
        correctAnswer: 0,
        explanation: r`A $100$ percent rise is a factor of $2$ and a $60$ percent rise is a factor of $1.6$, so the density is multiplied by $\frac{2}{1.6} = 1.25$. $1.4$ comes from subtracting the percents to get $40$ percent, $0.8$ divides the factors upside down, and $3.2$ multiplies them.`,
      },
      {
        question: r`Fuel economy is distance divided by fuel used. On a second trip a truck's fuel economy was $10$ percent higher than on the first, and it used $20$ percent more fuel. By what percent was the distance greater on the second trip?`,
        options: [r`$30$ percent`, r`$10$ percent`, r`$9$ percent`, r`$32$ percent`],
        correctAnswer: 3,
        explanation: r`The ratio's factor is the top's factor divided by the bottom's, so $1.10 = \frac{\text{distance factor}}{1.20}$ and the distance factor is $1.10 \times 1.20 = 1.32$, a $32$ percent increase. $30$ percent adds the percents, $10$ percent subtracts them, and $9$ percent divides $1.20$ by $1.10$.`,
      },
      {
        question: r`The cost per item on an order is the total bill divided by the number of items. On a second order the total bill is the same, but the number of items is $25$ percent greater. How does the cost per item change?`,
        options: [r`It decreased by $25$ percent`, r`It decreased by $20$ percent`, r`It increased by $25$ percent`, r`It increased by $20$ percent`],
        correctAnswer: 1,
        explanation: r`The top's factor is $1$ and the bottom's factor is $1.25$, so the ratio is multiplied by $\frac{1}{1.25} = 0.8$, a $20$ percent decrease. A decrease of $25$ percent subtracts the percents, and both increases have the direction wrong, since a larger bottom makes the ratio smaller.`,
      },
    ],
  },
}
