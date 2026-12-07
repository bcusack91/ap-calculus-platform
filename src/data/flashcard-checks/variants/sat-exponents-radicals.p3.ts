import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-exponents-radicals`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A quantity doubles every $k$ hours, or has a half-life of $k$ years. How do you find the amount after time $t$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A population of $120$ rabbits doubles every $5$ years. If the pattern continues, how many rabbits are there after $15$ years?`,
        options: [r`$960$`, r`$360$`, r`$720$`, r`$480$`],
        correctAnswer: 0,
        explanation: r`Count the periods: $15 \div 5 = 3$ doublings, so the population is $120 \cdot 2^{3} = 120 \cdot 8 = 960$. $360$ multiplies by $3$ instead of doubling three times, $720$ multiplies by $2 \cdot 3$, and $480$ uses only two doublings.`,
      },
      {
        question: r`A radioactive sample has a half-life of $8$ days. A lab starts with $640$ grams. How many grams remain after $32$ days?`,
        options: [r`$160$`, r`$80$`, r`$40$`, r`$20$`],
        correctAnswer: 2,
        explanation: r`There are $32 \div 8 = 4$ half-lives, so $640\left(\frac{1}{2}\right)^{4} = 640 \div 16 = 40$ grams remain. $160$ divides by $4$ instead of halving four times, $80$ uses three half-lives, and $20$ uses five.`,
      },
      {
        question: r`A culture of $300$ yeast cells doubles every $20$ minutes. After how many minutes does the culture first contain $9{,}600$ cells?`,
        options: [r`$100$`, r`$640$`, r`$80$`, r`$120$`],
        correctAnswer: 0,
        explanation: r`The culture must grow by a factor of $9{,}600 \div 300 = 32 = 2^{5}$, which takes $5$ doublings, or $5 \cdot 20 = 100$ minutes. $640$ treats $32$ as the number of doublings, $80$ uses $4$ doublings and $120$ uses $6$.`,
      },
      {
        question: r`A medicine has a half-life of $5$ hours in the body. Fifteen hours after a dose, $25$ milligrams remain. How many milligrams were in the dose?`,
        options: [r`$75$`, r`$200$`, r`$150$`, r`$100$`],
        correctAnswer: 1,
        explanation: r`Fifteen hours is $15 \div 5 = 3$ half-lives, so the dose was halved three times: $A_0 \div 8 = 25$ gives $A_0 = 200$. $75$ multiplies by $3$, $150$ multiplies by $2 \cdot 3$, and $100$ undoes only two half-lives.`,
      },
      {
        question: r`A substance has a half-life of $4$ years. What fraction of an original sample of the substance remains after $20$ years?`,
        options: [r`$\frac{1}{5}$`, r`$\frac{1}{10}$`, r`$\frac{1}{16}$`, r`$\frac{1}{32}$`],
        correctAnswer: 3,
        explanation: r`There are $20 \div 4 = 5$ half-lives, so the fraction left is $\left(\frac{1}{2}\right)^{5} = \frac{1}{32}$. $\frac{1}{5}$ divides by the number of periods, $\frac{1}{10}$ divides by $2 \cdot 5$, and $\frac{1}{16}$ counts only four half-lives.`,
      },
      {
        question: r`The number of users of an app doubles every $k$ months. It grows from $2{,}000$ users to $16{,}000$ users in $27$ months. What is the value of $k$?`,
        options: [r`$3$`, r`$9$`, r`$8$`, r`$81$`],
        correctAnswer: 1,
        explanation: r`The growth factor is $16{,}000 \div 2{,}000 = 8 = 2^{3}$, so $27$ months holds $3$ doubling periods and $k = 27 \div 3 = 9$. $3$ is the number of doublings, $8$ is the growth factor, and $81$ multiplies $27$ by $3$ instead of dividing.`,
      },
    ],
  },
  [r`What are the four steps for solving a radical equation such as $\sqrt{x + 3} = x - 3$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Which of the following gives every solution of $\sqrt{x + 2} = x$?`,
        options: [r`$-1$ only`, r`$-1$ and $2$`, r`$2$ only`, r`$-2$ and $1$`],
        correctAnswer: 2,
        explanation: r`Squaring gives $x + 2 = x^{2}$, so $x^{2} - x - 2 = 0$ and $x = 2$ or $x = -1$. Checking: $x = 2$ gives $\sqrt{4} = 2$, which works, but $x = -1$ gives $\sqrt{1} = 1$, not $-1$. Keeping both skips the check, and $-2$ and $1$ come from a sign slip in factoring.`,
      },
      {
        question: r`What is the solution set of the equation $\sqrt{3x + 4} = x - 2$?`,
        options: [r`$0$ only`, r`$0$ and $7$`, r`$7$ only`, r`$-7$ and $0$`],
        correctAnswer: 2,
        explanation: r`Squaring gives $3x + 4 = x^{2} - 4x + 4$, so $x^{2} - 7x = 0$ and $x = 0$ or $x = 7$. At $x = 7$ both sides equal $5$. At $x = 0$ the left side is $2$ and the right side is $-2$, so $0$ is extraneous; answers that keep $0$ skip the check.`,
      },
      {
        question: r`If $x$ satisfies $\sqrt{x - 1} + 3 = x$, what is the value of $x - 1$?`,
        options: [r`$1$`, r`$4$`, r`$5$`, r`$2$`],
        correctAnswer: 1,
        explanation: r`Isolate the radical: $\sqrt{x - 1} = x - 3$. Squaring gives $x - 1 = x^{2} - 6x + 9$, so $x^{2} - 7x + 10 = 0$ and $x = 2$ or $x = 5$. Only $x = 5$ checks ($2 + 3 = 5$), so $x - 1 = 4$. $1$ comes from the extraneous $x = 2$, $5$ is $x$ itself, and $2$ is $\sqrt{x - 1}$.`,
      },
      {
        question: r`How many real numbers $x$ make the equation $2\sqrt{x} = x - 3$ true?`,
        options: [r`Exactly zero`, r`Exactly one`, r`Exactly two`, r`Exactly four`],
        correctAnswer: 1,
        explanation: r`Squaring gives $4x = x^{2} - 6x + 9$, so $x^{2} - 10x + 9 = 0$ and $x = 1$ or $x = 9$. At $x = 9$ both sides equal $6$, but at $x = 1$ the left side is $2$ and the right side is $-2$. Only one candidate survives the check, so counting two skips step 4.`,
      },
      {
        question: r`Which of the following gives every solution of $\sqrt{4x + 1} = x + 1$?`,
        options: [r`$0$ only`, r`$2$ only`, r`$-2$ and $0$`, r`$0$ and $2$`],
        correctAnswer: 3,
        explanation: r`Squaring gives $4x + 1 = x^{2} + 2x + 1$, so $x^{2} - 2x = 0$ and $x = 0$ or $x = 2$. Checking: $x = 0$ gives $1 = 1$ and $x = 2$ gives $\sqrt{9} = 3$, so both work. The check does not always remove a candidate, and $-2$ comes from a sign slip.`,
      },
      {
        question: r`What value of $x$ satisfies the equation $\sqrt{x + 11} - x = -1$?`,
        options: [r`$-2$`, r`$5$`, r`$2$`, r`$-5$`],
        correctAnswer: 1,
        explanation: r`Isolate the radical: $\sqrt{x + 11} = x - 1$. Squaring gives $x + 11 = x^{2} - 2x + 1$, so $x^{2} - 3x - 10 = 0$ and $x = 5$ or $x = -2$. At $x = 5$ both sides of the isolated equation are $4$; at $x = -2$ they are $3$ and $-3$, so $-2$ is extraneous. $2$ and $-5$ come from sign slips in factoring.`,
      },
    ],
  },
  [r`Why can squaring both sides of an equation create an extraneous solution?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Squaring both sides of $\sqrt{x} = x - 6$ leads to the candidates $x = 4$ and $x = 9$. Why does $x = 4$ fail the original equation?`,
        options: [r`It makes the radicand negative, so $\sqrt{x}$ is undefined.`, r`It makes both sides negative, which squaring hides.`, r`It fails the squared equation $x = (x - 6)^{2}$ too.`, r`It makes the two sides opposites, $2$ and $-2$.`],
        correctAnswer: 3,
        explanation: r`At $x = 4$ the left side is $\sqrt{4} = 2$ and the right side is $4 - 6 = -2$. Squaring erases the sign, so $4 = 4$ passes the squared equation even though $2 \neq -2$. The radicand $4$ is not negative, the left side is positive, and $x = 4$ does satisfy the squared equation.`,
      },
      {
        question: r`Squaring both sides of which equation produces a candidate that must be extraneous?`,
        options: [r`$\sqrt{x + 5} = -3$`, r`$\sqrt{x + 5} = 3$`, r`$\sqrt{x - 5} = 3$`, r`$\sqrt{5 - x} = 3$`],
        correctAnswer: 0,
        explanation: r`A square root is never negative, so $\sqrt{x + 5} = -3$ has no solution; squaring gives $x + 5 = 9$ and the false candidate $x = 4$, where the sides are $3$ and $-3$. In the other three equations the right side is positive, and their candidates ($4$, $14$ and $-4$) all check.`,
      },
    ],
  },
  [r`How do you solve an equation with two square roots, such as $\sqrt{x + 7} - \sqrt{x} = 1$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What value of $x$ satisfies $\sqrt{x + 9} - \sqrt{x} = 1$?`,
        options: [r`$16$`, r`$4$`, r`$64$`, r`$25$`],
        correctAnswer: 0,
        explanation: r`Write $\sqrt{x + 9} = 1 + \sqrt{x}$ and square: $x + 9 = 1 + 2\sqrt{x} + x$, so $\sqrt{x} = 4$ and $x = 16$ (check: $5 - 4 = 1$). $4$ is $\sqrt{x}$, $64$ comes from writing the middle term as $\sqrt{x}$ instead of $2\sqrt{x}$, and $25$ is $x + 9$.`,
      },
      {
        question: r`What value of $x$ satisfies $\sqrt{x + 24} - \sqrt{x} = 2$?`,
        options: [r`$5$`, r`$49$`, r`$100$`, r`$25$`],
        correctAnswer: 3,
        explanation: r`Write $\sqrt{x + 24} = 2 + \sqrt{x}$ and square: $x + 24 = 4 + 4\sqrt{x} + x$, so $\sqrt{x} = 5$ and $x = 25$ (check: $7 - 5 = 2$). $5$ is $\sqrt{x}$, $49$ is $x + 24$, and $100$ comes from a middle term of $2\sqrt{x}$ instead of $4\sqrt{x}$.`,
      },
      {
        question: r`What value of $x$ satisfies $\sqrt{x + 5} + \sqrt{x} = 5$?`,
        options: [r`$10$`, r`$4$`, r`$16$`, r`$9$`],
        correctAnswer: 1,
        explanation: r`Write $\sqrt{x + 5} = 5 - \sqrt{x}$ and square: $x + 5 = 25 - 10\sqrt{x} + x$, so $\sqrt{x} = 2$ and $x = 4$ (check: $3 + 2 = 5$). $10$ comes from squaring each term alone ($2x + 5 = 25$), $16$ from a middle term of $5\sqrt{x}$, and $9$ is $x + 5$.`,
      },
      {
        question: r`What value of $x$ satisfies $\sqrt{x + 45} - \sqrt{x} = 3$?`,
        options: [r`$6$`, r`$81$`, r`$144$`, r`$36$`],
        correctAnswer: 3,
        explanation: r`Write $\sqrt{x + 45} = 3 + \sqrt{x}$ and square: $x + 45 = 9 + 6\sqrt{x} + x$, so $\sqrt{x} = 6$ and $x = 36$ (check: $9 - 6 = 3$). $6$ is $\sqrt{x}$, $81$ is $x + 45$, and $144$ comes from a middle term of $3\sqrt{x}$ instead of $6\sqrt{x}$.`,
      },
      {
        question: r`If $\sqrt{x + 15} - \sqrt{x} = 1$, what is the value of $\sqrt{x + 15} + \sqrt{x}$?`,
        options: [r`$7$`, r`$8$`, r`$15$`, r`$49$`],
        correctAnswer: 2,
        explanation: r`Write $\sqrt{x + 15} = 1 + \sqrt{x}$ and square: $x + 15 = 1 + 2\sqrt{x} + x$, so $\sqrt{x} = 7$ and $x = 49$. Then $\sqrt{x + 15} = \sqrt{64} = 8$, and the sum is $8 + 7 = 15$. $7$ and $8$ are the two separate square roots, and $49$ is $x$.`,
      },
      {
        question: r`To solve $\sqrt{x + 20} - \sqrt{x} = 2$, a student rewrites it as $\sqrt{x + 20} = 2 + \sqrt{x}$ and squares both sides. Which equation is the correct result?`,
        options: [r`$x + 20 = 4 + 2\sqrt{x} + x$`, r`$x + 20 = 4 - 4\sqrt{x} + x$`, r`$x + 20 = 4 + 4\sqrt{x} + x$`, r`$x + 20 = 4 + x$`],
        correctAnswer: 2,
        explanation: r`$(2 + \sqrt{x})^{2} = 2^{2} + 2(2)(\sqrt{x}) + (\sqrt{x})^{2} = 4 + 4\sqrt{x} + x$. The version with $2\sqrt{x}$ forgets to multiply by the $2$ being squared, the version with a minus sign has the wrong sign, and $4 + x$ squares each term alone and drops the middle term.`,
      },
    ],
  },
  [r`Do you need to check for extraneous solutions after cubing both sides of a cube-root equation?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What value of $x$ satisfies $\sqrt[3]{3x + 1} = 4$?`,
        options: [r`$5$`, r`$21$`, r`$63$`, r`$1$`],
        correctAnswer: 1,
        explanation: r`Cube both sides: $3x + 1 = 4^{3} = 64$, so $3x = 63$ and $x = 21$. No check is needed after cubing. $5$ squares instead of cubing ($3x + 1 = 16$), $63$ stops before dividing by $3$, and $1$ never removes the root ($3x + 1 = 4$).`,
      },
      {
        question: r`Which of the following describes the solutions of $\sqrt[3]{x + 10} = -3$?`,
        options: [r`$x = 17$ only`, r`$x = -37$ only`, r`$x = -19$ only`, r`No real solution`],
        correctAnswer: 1,
        explanation: r`A cube root can be negative, and cubing keeps the sign: $x + 10 = (-3)^{3} = -27$, so $x = -37$. $17$ uses $+27$, $-19$ uses $-9$ (multiplying by $3$ instead of cubing), and the answer of no real solution applies the square-root rule to a cube root.`,
      },
      {
        question: r`Which of the following gives every solution of $\sqrt[3]{x^{2} - 1} = 2$?`,
        options: [r`$3$ only`, r`$-3$ only`, r`No real solution`, r`$-3$ and $3$`],
        correctAnswer: 3,
        explanation: r`Cube both sides: $x^{2} - 1 = 8$, so $x^{2} = 9$ and $x = 3$ or $x = -3$. Cubing cannot create a false solution, so both stand: each gives $\sqrt[3]{8} = 2$. Keeping only one of them throws away a valid solution for no reason.`,
      },
      {
        question: r`Which one of these four equations has no real number $x$ that makes it true?`,
        options: [r`$\sqrt[3]{x - 4} = -2$`, r`$\sqrt{x - 4} = -2$`, r`$\sqrt[3]{x + 4} = -2$`, r`$\sqrt{x - 4} = 2$`],
        correctAnswer: 1,
        explanation: r`A square root is never negative, so $\sqrt{x - 4} = -2$ has no solution; squaring would give the false candidate $x = 8$. Cube roots can be negative: the two cube-root equations give $x = -4$ and $x = -12$, and $\sqrt{x - 4} = 2$ gives $x = 8$, which checks.`,
      },
      {
        question: r`A student cubes both sides of $\sqrt[3]{7x + 6} = x$, factors, and finds the candidates $x = -2$, $x = -1$ and $x = 3$. How many of these candidates satisfy the original equation?`,
        options: [r`Exactly three`, r`Exactly zero`, r`Exactly one`, r`Exactly two`],
        correctAnswer: 0,
        explanation: r`Cubing keeps the sign, so it cannot create a false solution, and all three work: $\sqrt[3]{-8} = -2$, $\sqrt[3]{-1} = -1$ and $\sqrt[3]{27} = 3$. Throwing out the negative candidates applies the square-root rule to a cube root.`,
      },
      {
        question: r`The radius $r$, in centimeters, of a droplet is modeled by $r = \sqrt[3]{m - 9}$, where $m$ is its mass in milligrams. What is the mass, in milligrams, of a droplet with a radius of $4$ centimeters?`,
        options: [r`$25$`, r`$73$`, r`$21$`, r`$55$`],
        correctAnswer: 1,
        explanation: r`Set $\sqrt[3]{m - 9} = 4$ and cube: $m - 9 = 64$, so $m = 73$. $25$ squares instead of cubing ($16 + 9$), $21$ multiplies by $3$ ($12 + 9$), and $55$ subtracts $9$ from $64$ instead of adding it.`,
      },
    ],
  },
  [r`In a square-root model such as $t = \frac{1}{4}\sqrt{d}$, what happens to $d$ when $t$ is doubled?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The time $t$, in seconds, for an object to fall $d$ meters is modeled by $t = 0.45\sqrt{d}$. If the fall time is tripled, the distance fallen is multiplied by what number?`,
        options: [r`$3$`, r`$9$`, r`$6$`, r`$\sqrt{3}$`],
        correctAnswer: 1,
        explanation: r`Solving for $d$ gives $d = \left(\frac{t}{0.45}\right)^{2}$, so $d$ grows with the square of $t$: tripling $t$ multiplies $d$ by $3^{2} = 9$. $3$ treats the model as linear, $6$ doubles the $3$ instead of squaring it, and $\sqrt{3}$ applies the root in the wrong direction.`,
      },
      {
        question: r`The period $T$, in seconds, of a pendulum of length $L$ meters is modeled by $T = 2\sqrt{L}$. One pendulum has a period of $4$ seconds and another has a period of $6$ seconds. How many meters longer is the second pendulum?`,
        options: [r`$9$`, r`$2$`, r`$1$`, r`$5$`],
        correctAnswer: 3,
        explanation: r`Solve for $L$: $L = \frac{T^{2}}{4}$. The lengths are $\frac{16}{4} = 4$ and $\frac{36}{4} = 9$ meters, a difference of $5$. $9$ is the second length itself, $2$ is the difference of the periods, and $1$ uses $\frac{T}{2}$ without squaring ($3 - 2$).`,
      },
      {
        question: r`The speed $s$ of a wave on a string under tension $F$ is modeled by $s = 6\sqrt{F}$. If the speed is cut in half, the tension is multiplied by what number?`,
        options: [r`$\frac{1}{2}$`, r`$2$`, r`$\frac{1}{4}$`, r`$4$`],
        correctAnswer: 2,
        explanation: r`Solving for $F$ gives $F = \frac{s^{2}}{36}$, so $F$ changes with the square of $s$: halving $s$ multiplies $F$ by $\left(\frac{1}{2}\right)^{2} = \frac{1}{4}$. $\frac{1}{2}$ treats the model as linear, and $2$ and $4$ make the tension grow when it must shrink.`,
      },
      {
        question: r`A model gives $v = 3\sqrt{d}$, where $v$ is a speed and $d$ is a depth in meters. At one location $v = 15$. At a second location $v$ is twice as great. What is the depth, in meters, at the second location?`,
        options: [r`$50$`, r`$100$`, r`$75$`, r`$900$`],
        correctAnswer: 1,
        explanation: r`At the first location $\sqrt{d} = 5$, so $d = 25$. Doubling $v$ gives $3\sqrt{d} = 30$, so $\sqrt{d} = 10$ and $d = 100$. $50$ doubles the depth instead of multiplying it by $4$, $75$ is how much deeper the second location is, and $900$ squares $30$ without dividing by $3$ first.`,
      },
      {
        question: r`In the model $t = \frac{1}{3}\sqrt{d}$, which equation gives $d$ in terms of $t$?`,
        options: [r`$d = 9t^{2}$`, r`$d = 3t^{2}$`, r`$d = \frac{t^{2}}{9}$`, r`$d = 9t$`],
        correctAnswer: 0,
        explanation: r`Multiply by $3$ to get $\sqrt{d} = 3t$, then square both sides: $d = (3t)^{2} = 9t^{2}$. $3t^{2}$ squares $t$ but not the $3$, $\frac{t^{2}}{9}$ divides by $3$ instead of multiplying, and $9t$ leaves out the square on $t$.`,
      },
      {
        question: r`A sensor's reading $r$ is related to the power $P$ of a signal by $r = 5\sqrt{P}$. The reading for signal A is $4$ times the reading for signal B. The power of signal A is how many times the power of signal B?`,
        options: [r`$4$`, r`$16$`, r`$8$`, r`$2$`],
        correctAnswer: 1,
        explanation: r`Solving for $P$ gives $P = \frac{r^{2}}{25}$, so $P$ grows with the square of $r$: a reading $4$ times as large means a power $4^{2} = 16$ times as large. $4$ treats the model as linear, $8$ doubles the $4$ instead of squaring it, and $2$ takes a square root instead.`,
      },
    ],
  },
  [r`Can you add $\sqrt{2} + \sqrt{8}$ by adding under one radical?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Which of the following is equal to $\sqrt{20} + \sqrt{45}$?`,
        options: [r`$5\sqrt{5}$`, r`$\sqrt{65}$`, r`$13\sqrt{5}$`, r`$5\sqrt{10}$`],
        correctAnswer: 0,
        explanation: r`Simplify each radical first: $\sqrt{20} = 2\sqrt{5}$ and $\sqrt{45} = 3\sqrt{5}$, so the sum is $5\sqrt{5}$. $\sqrt{65}$ adds under one radical, $13\sqrt{5}$ adds the perfect squares $4 + 9$ without taking their roots, and $5\sqrt{10}$ also adds the radicands.`,
      },
      {
        question: r`Which of the following is equal to $\sqrt{75} - \sqrt{48}$?`,
        options: [r`$\sqrt{27}$`, r`$9\sqrt{3}$`, r`$\sqrt{3}$`, r`$3$`],
        correctAnswer: 2,
        explanation: r`$\sqrt{75} = 5\sqrt{3}$ and $\sqrt{48} = 4\sqrt{3}$, so the difference is $5\sqrt{3} - 4\sqrt{3} = \sqrt{3}$. $\sqrt{27}$ subtracts under one radical, $9\sqrt{3}$ subtracts the perfect squares $25 - 16$ without taking their roots, and $3$ drops the radical.`,
      },
      {
        question: r`A board is cut into two pieces with lengths of $\sqrt{50}$ feet and $\sqrt{18}$ feet. What was the length of the board, in feet?`,
        options: [r`$\sqrt{68}$`, r`$34\sqrt{2}$`, r`$8\sqrt{2}$`, r`$8$`],
        correctAnswer: 2,
        explanation: r`$\sqrt{50} = 5\sqrt{2}$ and $\sqrt{18} = 3\sqrt{2}$, so the total is $8\sqrt{2}$ feet. $\sqrt{68}$ adds under one radical, $34\sqrt{2}$ adds the perfect squares $25 + 9$ without taking their roots, and $8$ drops the $\sqrt{2}$.`,
      },
      {
        question: r`Which of the following is equal to $\sqrt{8} + \sqrt{32} - \sqrt{2}$?`,
        options: [r`$\sqrt{38}$`, r`$5\sqrt{2}$`, r`$7\sqrt{2}$`, r`$6\sqrt{2}$`],
        correctAnswer: 1,
        explanation: r`$\sqrt{8} = 2\sqrt{2}$ and $\sqrt{32} = 4\sqrt{2}$, so the expression is $2\sqrt{2} + 4\sqrt{2} - \sqrt{2} = 5\sqrt{2}$. $\sqrt{38}$ combines the radicands under one radical, $7\sqrt{2}$ adds the last term instead of subtracting it, and $6\sqrt{2}$ leaves the last term out.`,
      },
      {
        question: r`A rectangle has a length of $\sqrt{63}$ meters and a width of $\sqrt{28}$ meters. What is its perimeter, in meters?`,
        options: [r`$2\sqrt{91}$`, r`$5\sqrt{7}$`, r`$26\sqrt{7}$`, r`$10\sqrt{7}$`],
        correctAnswer: 3,
        explanation: r`$\sqrt{63} = 3\sqrt{7}$ and $\sqrt{28} = 2\sqrt{7}$, so length plus width is $5\sqrt{7}$ and the perimeter is $2 \cdot 5\sqrt{7} = 10\sqrt{7}$. $2\sqrt{91}$ adds under one radical, $5\sqrt{7}$ is only half the perimeter, and $26\sqrt{7}$ uses $9 + 4$ without taking roots.`,
      },
      {
        question: r`If $\sqrt{3} + \sqrt{48} = \sqrt{k}$, what is the value of $k$?`,
        options: [r`$51$`, r`$15$`, r`$25$`, r`$75$`],
        correctAnswer: 3,
        explanation: r`$\sqrt{48} = 4\sqrt{3}$, so the sum is $5\sqrt{3} = \sqrt{25 \cdot 3} = \sqrt{75}$ and $k = 75$. $51$ adds under one radical ($3 + 48$), $15$ multiplies $5$ by $3$ without squaring the $5$, and $25$ squares the $5$ but drops the $3$.`,
      },
    ],
  },
  [r`What happens when you multiply conjugates, such as $(3 + \sqrt{5})(3 - \sqrt{5})$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the value of $(7 + \sqrt{13})(7 - \sqrt{13})$?`,
        options: [r`$62$`, r`$14$`, r`$36$`, r`$49$`],
        correctAnswer: 2,
        explanation: r`Conjugates multiply to $a^{2} - b$: $7^{2} - 13 = 49 - 13 = 36$. $62$ adds $13$ instead of subtracting, $14$ adds the two factors instead of multiplying them, and $49$ forgets to subtract the $13$.`,
      },
      {
        question: r`What is the value of $(\sqrt{10} + 3)(\sqrt{10} - 3)$?`,
        options: [r`$19$`, r`$7$`, r`$1$`, r`$91$`],
        correctAnswer: 2,
        explanation: r`This is a difference of squares: $(\sqrt{10})^{2} - 3^{2} = 10 - 9 = 1$. $19$ adds the squares, $7$ subtracts $3$ without squaring it, and $91$ squares $10$ again ($100 - 9$) instead of squaring $\sqrt{10}$.`,
      },
      {
        question: r`What is the value of $(2\sqrt{3} + 5)(2\sqrt{3} - 5)$?`,
        options: [r`$13$`, r`$-19$`, r`$37$`, r`$-13$`],
        correctAnswer: 3,
        explanation: r`The product is $(2\sqrt{3})^{2} - 5^{2} = 12 - 25 = -13$. $13$ subtracts in the wrong order, $-19$ squares $2\sqrt{3}$ as $6$ (not squaring the $2$), and $37$ adds the squares instead of subtracting.`,
      },
      {
        question: r`The product $(8 + \sqrt{b})(8 - \sqrt{b})$ equals $50$. Which number is $b$?`,
        options: [r`$14$`, r`$114$`, r`$7$`, r`$196$`],
        correctAnswer: 0,
        explanation: r`The product is $8^{2} - b = 64 - b$. Setting $64 - b = 50$ gives $b = 14$. $114$ adds $64$ and $50$ instead of subtracting, $7$ comes from subtracting $2b$, and $196$ squares $14$ as though the product were $64 - \sqrt{b}$.`,
      },
      {
        question: r`What is the value of $(\sqrt{11} + \sqrt{6})(\sqrt{11} - \sqrt{6})$?`,
        options: [r`$5$`, r`$17$`, r`$\sqrt{5}$`, r`$85$`],
        correctAnswer: 0,
        explanation: r`The middle terms cancel, leaving $(\sqrt{11})^{2} - (\sqrt{6})^{2} = 11 - 6 = 5$. $17$ adds instead of subtracting, $\sqrt{5}$ keeps a radical that the squaring has already removed, and $85$ squares $11$ and $6$ themselves ($121 - 36$).`,
      },
      {
        question: r`Which of the following is equal to $\frac{2}{\sqrt{6} - 2}$?`,
        options: [r`$\sqrt{6} - 2$`, r`$2\sqrt{6} + 4$`, r`$\frac{\sqrt{6} + 2}{5}$`, r`$\sqrt{6} + 2$`],
        correctAnswer: 3,
        explanation: r`Multiply top and bottom by the conjugate $\sqrt{6} + 2$: the denominator becomes $6 - 4 = 2$, so the fraction is $\frac{2(\sqrt{6} + 2)}{2} = \sqrt{6} + 2$. $2\sqrt{6} + 4$ is only the new numerator, $\frac{\sqrt{6} + 2}{5}$ uses a denominator of $6 + 4$, and $\sqrt{6} - 2$ is the original denominator.`,
      },
    ],
  },
  [r`How do you square a binomial that contains a radical, such as $(2\sqrt{3} + 1)^{2}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The expression $(\sqrt{5} + 2)^{2}$ can be written as $a + b\sqrt{5}$, where $a$ and $b$ are integers. What is the value of $a + b$?`,
        options: [r`$9$`, r`$11$`, r`$13$`, r`$7$`],
        correctAnswer: 2,
        explanation: r`$(\sqrt{5} + 2)^{2} = 5 + 2(\sqrt{5})(2) + 4 = 9 + 4\sqrt{5}$, so $a + b = 9 + 4 = 13$. $9$ squares each term alone and drops the middle term, $11$ uses a middle term of $2\sqrt{5}$, and $7$ is $5 + 2$ with nothing squared.`,
      },
      {
        question: r`Which of the following is equal to $(3\sqrt{2} + 2)^{2}$?`,
        options: [r`$22 + 6\sqrt{2}$`, r`$10 + 12\sqrt{2}$`, r`$40 + 12\sqrt{2}$`, r`$22 + 12\sqrt{2}$`],
        correctAnswer: 3,
        explanation: r`$(3\sqrt{2})^{2} + 2(3\sqrt{2})(2) + 2^{2} = 18 + 12\sqrt{2} + 4 = 22 + 12\sqrt{2}$. $22 + 6\sqrt{2}$ forgets to double the middle term, $10 + 12\sqrt{2}$ squares $3\sqrt{2}$ as $6$, and $40 + 12\sqrt{2}$ squares it as $36$.`,
      },
      {
        question: r`A square has a side length of $\sqrt{7} - 1$ meters. What is the area of the square, in square meters?`,
        options: [r`$8 - \sqrt{7}$`, r`$6 - 2\sqrt{7}$`, r`$8 - 2\sqrt{7}$`, r`$8 + 2\sqrt{7}$`],
        correctAnswer: 2,
        explanation: r`$(\sqrt{7} - 1)^{2} = 7 - 2(\sqrt{7})(1) + 1 = 8 - 2\sqrt{7}$. $8 - \sqrt{7}$ forgets to double the middle term, $6 - 2\sqrt{7}$ subtracts the final $1$ instead of adding it, and $8 + 2\sqrt{7}$ has the wrong sign on the middle term.`,
      },
      {
        question: r`Which of the following is equal to $(\sqrt{6} + \sqrt{2})^{2}$?`,
        options: [r`$8 + 2\sqrt{3}$`, r`$8 + 4\sqrt{3}$`, r`$8 + 2\sqrt{6}$`, r`$8 + 4\sqrt{6}$`],
        correctAnswer: 1,
        explanation: r`$6 + 2\sqrt{6}\sqrt{2} + 2 = 8 + 2\sqrt{12} = 8 + 4\sqrt{3}$, because $\sqrt{12} = 2\sqrt{3}$. $8 + 2\sqrt{3}$ forgets to double the middle term, and the choices with $\sqrt{6}$ do not multiply $\sqrt{6}$ by $\sqrt{2}$ correctly.`,
      },
      {
        question: r`The expression $(2\sqrt{5} - 3)^{2}$ can be written as $a + b\sqrt{5}$, where $a$ and $b$ are integers. What is the value of $a$?`,
        options: [r`$29$`, r`$19$`, r`$11$`, r`$109$`],
        correctAnswer: 0,
        explanation: r`$(2\sqrt{5})^{2} - 2(2\sqrt{5})(3) + 3^{2} = 20 - 12\sqrt{5} + 9$, so $a = 20 + 9 = 29$. $19$ squares $2\sqrt{5}$ as $10$, $11$ subtracts the $9$ instead of adding it, and $109$ squares $2\sqrt{5}$ as $100$.`,
      },
      {
        question: r`For a positive integer $k$, $(\sqrt{3} + k)^{2} = 19 + 8\sqrt{3}$. What is the value of $k$?`,
        options: [r`$8$`, r`$16$`, r`$2$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`$(\sqrt{3} + k)^{2} = 3 + 2k\sqrt{3} + k^{2}$. Matching the radical terms gives $2k = 8$, so $k = 4$, and $3 + 16 = 19$ confirms it. $8$ forgets the $2$ in the middle term, $16$ is $k^{2}$, and $2$ halves twice.`,
      },
    ],
  },
  [r`A quantity follows a power model $E = ks^{3/2}$. You know one pair of values. How do you find $E$ for a new $s$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The power $P$, in watts, of a turbine in wind of speed $v$ is modeled by $P = kv^{3/2}$, where $k$ is a constant. The power is $192$ watts when $v = 16$. What is the power, in watts, when $v = 4$?`,
        options: [r`$3$`, r`$48$`, r`$24$`, r`$12$`],
        correctAnswer: 2,
        explanation: r`Find $k$ first: $16^{3/2} = 64$, so $64k = 192$ and $k = 3$. At $v = 4$, $4^{3/2} = 8$, so $P = 3 \cdot 8 = 24$. $3$ is the constant $k$, $48$ comes from simple proportion (one fourth of $192$), and $12$ is $k \cdot v$ without the exponent.`,
      },
      {
        question: r`The length $L$ of a crack after $t$ days is modeled by $L = kt^{3/2}$, where $k$ is a constant. If $L = 135$ when $t = 9$, what is the value of $k$?`,
        options: [r`$15$`, r`$10$`, r`$5$`, r`$45$`],
        correctAnswer: 2,
        explanation: r`$9^{3/2} = (\sqrt{9})^{3} = 27$, so $27k = 135$ and $k = 5$. $15$ divides by $9$ and ignores the exponent, $10$ multiplies $9$ by $\frac{3}{2}$ instead of raising it to that power, and $45$ divides by $\sqrt{9} = 3$ only.`,
      },
      {
        question: r`A quantity follows the model $E = ks^{3/2}$, where $k$ is a constant and $s$ is positive. When $s = 4$, $E = 16$. For what value of $s$ is $E = 54$?`,
        options: [r`$13.5$`, r`$27$`, r`$3$`, r`$9$`],
        correctAnswer: 3,
        explanation: r`$4^{3/2} = 8$, so $8k = 16$ and $k = 2$. Then $2s^{3/2} = 54$ gives $s^{3/2} = 27$, so $\sqrt{s} = 3$ and $s = 9$. $13.5$ comes from simple proportion, $27$ is $s^{3/2}$, and $3$ is $\sqrt{s}$.`,
      },
      {
        question: r`The metabolic rate $R$ of an animal of mass $m$ kilograms is modeled by $R = km^{2/3}$, where $k$ is a constant. An animal with a mass of $8$ kilograms has $R = 20$. What is $R$ for an animal with a mass of $27$ kilograms?`,
        options: [r`$5$`, r`$45$`, r`$67.5$`, r`$90$`],
        correctAnswer: 1,
        explanation: r`$8^{2/3} = 4$, so $4k = 20$ and $k = 5$. For $m = 27$, $27^{2/3} = 9$, so $R = 5 \cdot 9 = 45$. $5$ is the constant $k$, $67.5$ comes from simple proportion ($20 \cdot \frac{27}{8}$), and $90$ uses $27 \cdot \frac{2}{3}$ in place of $27^{2/3}$.`,
      },
      {
        question: r`The cost $C$ of a job with $n$ parts is modeled by $C = kn^{3/2}$, where $k$ is a constant. A job with $25$ parts has a cost of $250$. What is the cost of a job with $100$ parts?`,
        options: [r`$1{,}000$`, r`$2$`, r`$2{,}000$`, r`$300$`],
        correctAnswer: 2,
        explanation: r`$25^{3/2} = 125$, so $125k = 250$ and $k = 2$. For $n = 100$, $100^{3/2} = 1{,}000$, so $C = 2{,}000$. $1{,}000$ comes from simple proportion ($4$ times $250$), $2$ is the constant $k$, and $300$ uses $100 \cdot \frac{3}{2}$ in place of $100^{3/2}$.`,
      },
      {
        question: r`The weight $W$ of a beam of height $h$ is modeled by $W = kh^{3/2}$, where $k$ is a constant. When $h = 9$, $W = 9$. What is $W$ when $h = 36$?`,
        options: [r`$72$`, r`$36$`, r`$\frac{1}{3}$`, r`$216$`],
        correctAnswer: 0,
        explanation: r`$9^{3/2} = 27$, so $27k = 9$ and $k = \frac{1}{3}$. For $h = 36$, $36^{3/2} = 6^{3} = 216$, so $W = \frac{216}{3} = 72$. $36$ comes from simple proportion, $\frac{1}{3}$ is the constant $k$, and $216$ forgets to multiply by $k$.`,
      },
    ],
  },
  [r`$A$ is proportional to $m^{2/3}$. If $m$ is multiplied by $8$, what happens to $A$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The surface area $A$ of a cell is proportional to $m^{2/3}$, where $m$ is its mass. If the mass is multiplied by $27$, the surface area is multiplied by what number?`,
        options: [r`$9$`, r`$18$`, r`$27^{3/2}$`, r`$3$`],
        correctAnswer: 0,
        explanation: r`The exponent goes on the factor: $27^{2/3} = (\sqrt[3]{27})^{2} = 3^{2} = 9$. $18$ multiplies $27$ by $\frac{2}{3}$, $27^{3/2}$ inverts the exponent, and $3$ takes the cube root but forgets to square.`,
      },
      {
        question: r`A quantity $y$ is proportional to $x^{3/2}$ for positive $x$. If $x$ is multiplied by $9$, then $y$ is multiplied by what number?`,
        options: [r`$13.5$`, r`$27$`, r`$9^{2/3}$`, r`$3$`],
        correctAnswer: 1,
        explanation: r`The exponent goes on the factor: $9^{3/2} = (\sqrt{9})^{3} = 27$. $13.5$ multiplies $9$ by $\frac{3}{2}$, $9^{2/3}$ inverts the exponent, and $3$ takes the square root but forgets to cube.`,
      },
      {
        question: r`The pressure $P$ in a model is proportional to $d^{3/2}$, where $d$ is a positive depth. If $d$ is multiplied by $7$, then $P$ is multiplied by what number?`,
        options: [r`$7^{3/2}$`, r`$7^{2/3}$`, r`$\frac{21}{2}$`, r`$7$`],
        correctAnswer: 0,
        explanation: r`Replacing $d$ with $7d$ gives $(7d)^{3/2} = 7^{3/2} \cdot d^{3/2}$, so $P$ is multiplied by $7^{3/2}$. $7^{2/3}$ inverts the exponent, $\frac{21}{2}$ multiplies $7$ by $\frac{3}{2}$, and $7$ treats the relationship as simple proportion.`,
      },
      {
        question: r`A quantity $Q$ is proportional to $w^{2/3}$ for positive $w$. If $Q$ is multiplied by $16$, then $w$ has been multiplied by what number?`,
        options: [r`$24$`, r`$64$`, r`$4$`, r`$16^{2/3}$`],
        correctAnswer: 1,
        explanation: r`If $w$ is multiplied by $f$, then $Q$ is multiplied by $f^{2/3}$. Setting $f^{2/3} = 16$ gives $f = 16^{3/2} = 4^{3} = 64$ (check: $64^{2/3} = 16$). $24$ multiplies $16$ by $\frac{3}{2}$, $4$ takes only a square root, and $16^{2/3}$ applies the exponent in the wrong direction.`,
      },
      {
        question: r`An animal's metabolic rate $B$ is proportional to $M^{3/4}$, where $M$ is its mass. One animal has $\frac{1}{16}$ the mass of another. Its metabolic rate is what fraction of the other's?`,
        options: [r`$\frac{3}{64}$`, r`$\frac{1}{16}$`, r`$\frac{1}{2}$`, r`$\frac{1}{8}$`],
        correctAnswer: 3,
        explanation: r`The exponent goes on the factor: $\left(\frac{1}{16}\right)^{3/4} = \left(\frac{1}{2}\right)^{3} = \frac{1}{8}$. $\frac{3}{64}$ multiplies $\frac{1}{16}$ by $\frac{3}{4}$, $\frac{1}{16}$ treats the relationship as simple proportion, and $\frac{1}{2}$ takes the fourth root but forgets to cube.`,
      },
      {
        question: r`The force $F$ on a sail is proportional to $v^{5/2}$, where $v$ is the wind speed. If the wind speed is multiplied by $4$, the force is multiplied by what number?`,
        options: [r`$10$`, r`$4^{2/5}$`, r`$32$`, r`$16$`],
        correctAnswer: 2,
        explanation: r`The exponent goes on the factor: $4^{5/2} = (\sqrt{4})^{5} = 2^{5} = 32$. $10$ multiplies $4$ by $\frac{5}{2}$, $4^{2/5}$ inverts the exponent, and $16$ uses an exponent of $2$ instead of $\frac{5}{2}$.`,
      },
    ],
  },
  [r`What is the length of the diagonal of a square with side $s$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A square floor tile has sides $9$ inches long. A straight line is scored from one corner to the opposite corner. How long is the line, in inches?`,
        options: [r`$9\sqrt{2}$`, r`$18$`, r`$9\sqrt{3}$`, r`$\frac{9\sqrt{2}}{2}$`],
        correctAnswer: 0,
        explanation: r`The diagonal of a square with side $s$ is $s\sqrt{2}$, so the line is $9\sqrt{2}$ inches ($9^{2} + 9^{2} = 162 = 81 \cdot 2$). $18$ adds the two sides, $9\sqrt{3}$ uses the wrong radical, and $\frac{9\sqrt{2}}{2}$ divides by $\sqrt{2}$ instead of multiplying.`,
      },
      {
        question: r`The diagonal of a square is $8$ centimeters long. What is the side length of the square, in centimeters?`,
        options: [r`$4\sqrt{2}$`, r`$8\sqrt{2}$`, r`$4$`, r`$2\sqrt{2}$`],
        correctAnswer: 0,
        explanation: r`The diagonal is $s\sqrt{2} = 8$, so $s = \frac{8}{\sqrt{2}} = 4\sqrt{2}$ (check: $4\sqrt{2} \cdot \sqrt{2} = 8$). $8\sqrt{2}$ multiplies by $\sqrt{2}$ instead of dividing, $4$ divides by $2$, and $2\sqrt{2}$ divides by $2$ and by $\sqrt{2}$.`,
      },
      {
        question: r`The diagonal of a square is $5\sqrt{2}$ meters long. What is the area of the square, in square meters?`,
        options: [r`$50$`, r`$20$`, r`$25$`, r`$100$`],
        correctAnswer: 2,
        explanation: r`A diagonal of $s\sqrt{2} = 5\sqrt{2}$ means a side of $5$, so the area is $5^{2} = 25$. $50$ squares the diagonal instead of the side, $20$ is the perimeter, and $100$ doubles the squared diagonal instead of halving it.`,
      },
      {
        question: r`A square has an area of $32$ square feet. What is the length of its diagonal, in feet?`,
        options: [r`$8$`, r`$4\sqrt{2}$`, r`$16$`, r`$8\sqrt{2}$`],
        correctAnswer: 0,
        explanation: r`The side is $\sqrt{32} = 4\sqrt{2}$, so the diagonal is $4\sqrt{2} \cdot \sqrt{2} = 8$. (Also, the diagonal squared is $2s^{2} = 64$.) $4\sqrt{2}$ is the side, $16$ is half the area, and $8\sqrt{2}$ multiplies by $\sqrt{2}$ one time too many.`,
      },
      {
        question: r`A square has a perimeter of $20$ inches. What is the length of its diagonal, in inches?`,
        options: [r`$20\sqrt{2}$`, r`$10$`, r`$5\sqrt{2}$`, r`$5$`],
        correctAnswer: 2,
        explanation: r`The side is $20 \div 4 = 5$, so the diagonal is $5\sqrt{2}$. $20\sqrt{2}$ uses the perimeter in place of the side, $10$ adds two sides, and $5$ is the side itself.`,
      },
      {
        question: r`A square garden has a straight path $14$ meters long joining two opposite corners. How many meters of fencing are needed to enclose the garden?`,
        options: [r`$56$`, r`$28\sqrt{2}$`, r`$28$`, r`$14\sqrt{2}$`],
        correctAnswer: 1,
        explanation: r`The side is $\frac{14}{\sqrt{2}} = 7\sqrt{2}$, so the perimeter is $4 \cdot 7\sqrt{2} = 28\sqrt{2}$. $56$ uses the diagonal as the side, $28$ uses a side of $7$ (dividing by $2$ instead of $\sqrt{2}$), and $14\sqrt{2}$ is only two sides.`,
      },
    ],
  },
  [r`What is $\sqrt{x^{2}}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The equation $\sqrt{(x + 4)^{2}} = 9$ is true for which values of $x$?`,
        options: [r`$5$ only`, r`$-5$ and $13$`, r`$5$ and $13$`, r`$-13$ and $5$`],
        correctAnswer: 3,
        explanation: r`$\sqrt{(x + 4)^{2}} = |x + 4|$, so $x + 4 = 9$ or $x + 4 = -9$, giving $x = 5$ or $x = -13$. The answer of $5$ only treats the root as $x + 4$ and loses a solution, and the choices with $13$ subtract $4$ with the wrong sign.`,
      },
      {
        question: r`What is the sum of the solutions of the equation $\sqrt{(x - 6)^{2}} = 10$?`,
        options: [r`$12$`, r`$16$`, r`$20$`, r`$-4$`],
        correctAnswer: 0,
        explanation: r`$|x - 6| = 10$ gives $x = 16$ or $x = -4$, and $16 + (-4) = 12$. $16$ and $-4$ are each only one of the two solutions, and $20$ adds $16$ and $4$, losing the negative sign.`,
      },
      {
        question: r`If $x = -7$, what is the value of $\sqrt{x^{2}} + x$?`,
        options: [r`$-14$`, r`$14$`, r`$-7$`, r`$0$`],
        correctAnswer: 3,
        explanation: r`$\sqrt{x^{2}} = |x| = 7$, so the value is $7 + (-7) = 0$. $-14$ treats $\sqrt{x^{2}}$ as $x$ (giving $-7 - 7$), $14$ makes both terms positive, and $-7$ drops the radical term.`,
      },
      {
        question: r`Suppose $x$ is negative. Which expression always has the same value as $\sqrt{25x^{2}}$?`,
        options: [r`$5x$`, r`$-25x$`, r`$5x^{2}$`, r`$-5x$`],
        correctAnswer: 3,
        explanation: r`$\sqrt{25x^{2}} = 5|x|$, and for negative $x$, $|x| = -x$, so the expression is $-5x$, which is positive. $5x$ would be negative, and a square root is never negative. $-25x$ does not take the root of $25$, and $5x^{2}$ does not take the root of $x^{2}$.`,
      },
      {
        question: r`When $x > 3$, the expression $\sqrt{(3 - x)^{2}}$ simplifies to which of these?`,
        options: [r`$x - 3$`, r`$3 - x$`, r`$x + 3$`, r`$-x - 3$`],
        correctAnswer: 0,
        explanation: r`$\sqrt{(3 - x)^{2}} = |3 - x|$. For $x > 3$, $3 - x$ is negative, so its absolute value is $-(3 - x) = x - 3$. $3 - x$ would be negative, which a square root cannot be, and the other two change the $3$ into the wrong sign.`,
      },
      {
        question: r`What is the least value of $x$ that satisfies $\sqrt{(2x - 1)^{2}} = 7$?`,
        options: [r`$-4$`, r`$3$`, r`$-3$`, r`$4$`],
        correctAnswer: 2,
        explanation: r`$|2x - 1| = 7$ gives $2x - 1 = 7$, so $x = 4$, or $2x - 1 = -7$, so $x = -3$. The least is $-3$. $4$ is the only solution found when the root is treated as $2x - 1$, and $-4$ and $3$ come from adding $1$ with the wrong sign.`,
      },
    ],
  },
  [r`Several different bases appear in one expression, such as $\frac{9^{n+1}}{3^{2n-1}}$. What is the first move?`]: {
    kind: 'calc',
    more: [
      {
        question: r`For every integer $n$, the expression $\frac{25^{n+1}}{5^{2n}}$ has the same value. What is that value?`,
        options: [r`$25$`, r`$5$`, r`$125$`, r`$625$`],
        correctAnswer: 0,
        explanation: r`Rewrite $25$ as $5^{2}$: the top is $5^{2n+2}$, so the expression is $5^{(2n+2)-2n} = 5^{2} = 25$. $5$ comes from writing the top as $5^{2n+1}$ (not distributing the $2$), and $125$ and $625$ come from miscounting the leftover exponent.`,
      },
      {
        question: r`If $8^{x} = 16^{3}$, what is the value of $x$?`,
        options: [r`$6$`, r`$4$`, r`$12$`, r`$2$`],
        correctAnswer: 1,
        explanation: r`Write both sides as powers of $2$: $2^{3x} = (2^{4})^{3} = 2^{12}$, so $3x = 12$ and $x = 4$. $6$ uses $16 \cdot 3 \div 8$ on the bases, $12$ stops before dividing by $3$, and $2$ treats $16$ as $8 \cdot 2$ and ignores the powers.`,
      },
      {
        question: r`If $27^{2} \cdot 9^{3} = 3^{k}$, what is the value of $k$?`,
        options: [r`$5$`, r`$36$`, r`$10$`, r`$12$`],
        correctAnswer: 3,
        explanation: r`$27^{2} = (3^{3})^{2} = 3^{6}$ and $9^{3} = (3^{2})^{3} = 3^{6}$, so the product is $3^{6+6} = 3^{12}$. $5$ adds the original exponents without changing the bases, $36$ multiplies the exponents $6 \cdot 6$ instead of adding, and $10$ adds $3 + 2$ and $2 + 3$ instead of multiplying.`,
      },
      {
        question: r`For every integer $n$, the expression $\frac{4^{n+2} \cdot 2^{n}}{8^{n}}$ has the same value. What is that value?`,
        options: [r`$4$`, r`$8$`, r`$64$`, r`$16$`],
        correctAnswer: 3,
        explanation: r`In base $2$: $4^{n+2} = 2^{2n+4}$ and $8^{n} = 2^{3n}$, so the expression is $2^{(2n+4)+n-3n} = 2^{4} = 16$. $4$ comes from writing $4^{n+2}$ as $2^{2n+2}$ (not distributing the $2$), and $8$ and $64$ come from miscounting the leftover exponent.`,
      },
      {
        question: r`The expression $16^{x} \cdot 32$ can be rewritten as a single power of $2$. Which power is it?`,
        options: [r`$2^{20x}$`, r`$2^{9x}$`, r`$2^{4x+5}$`, r`$2^{4x+32}$`],
        correctAnswer: 2,
        explanation: r`$16^{x} = (2^{4})^{x} = 2^{4x}$ and $32 = 2^{5}$, so the product is $2^{4x+5}$. $2^{20x}$ multiplies the exponents, $2^{9x}$ adds $4$ and $5$ before attaching the $x$, and $2^{4x+32}$ uses $32$ itself as an exponent.`,
      },
      {
        question: r`For every integer $n$, the expression $\left(\frac{1}{9}\right)^{n} \cdot 3^{2n+1}$ has the same value. What is that value?`,
        options: [r`$3$`, r`$9$`, r`$27$`, r`$\frac{1}{3}$`],
        correctAnswer: 0,
        explanation: r`Rewrite $\frac{1}{9}$ as $3^{-2}$: $\left(3^{-2}\right)^{n} = 3^{-2n}$, so the expression is $3^{-2n+2n+1} = 3^{1} = 3$. $9$ and $27$ come from miscounting the leftover exponent, and $\frac{1}{3}$ comes from a sign slip that leaves $3^{-1}$.`,
      },
    ],
  },
}
