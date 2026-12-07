import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-quadratic-equations-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Asked for $\frac{1}{r} + \frac{1}{s}$ where $r$ and $s$ are roots of a quadratic`]: {
    kind: 'calc',
    more: [
      {
        question: r`The quadratic $x^{2} - 7x + 4 = 0$ has two positive roots, $r$ and $s$. Which number equals the sum of the reciprocals of the roots, $\frac{1}{r} + \frac{1}{s}$?`,
        options: [r`$-\frac{7}{4}$`, r`$\frac{4}{7}$`, r`$\frac{7}{4}$`, r`$-\frac{4}{7}$`],
        correctAnswer: 2,
        explanation: r`$\frac{1}{r} + \frac{1}{s} = \frac{r + s}{rs}$. The sum is $7$ and the product is $4$, so the value is $\frac{7}{4}$. The negative choices drop the sign in the sum $-\frac{b}{a}$, and $\frac{4}{7}$ is product over sum, the fraction upside down.`,
      },
      {
        question: r`In the $xy$-plane, the graph of $y = 3x^{2} + 10x - 4$ crosses the $x$-axis at $x = r$ and at $x = s$. Which number equals $\frac{1}{r} + \frac{1}{s}$?`,
        options: [r`$\frac{5}{2}$`, r`$-\frac{5}{2}$`, r`$\frac{2}{5}$`, r`$-\frac{2}{5}$`],
        correctAnswer: 0,
        explanation: r`The sum of the zeros is $-\frac{10}{3}$ and the product is $-\frac{4}{3}$, so $\frac{r + s}{rs} = \frac{-10/3}{-4/3} = \frac{10}{4} = \frac{5}{2}$. Both are negative, so the result is positive: $-\frac{5}{2}$ loses one of the two signs. The choices built on $\frac{2}{5}$ divide the product by the sum.`,
      },
      {
        question: r`The numbers $r$ and $s$ are the two roots of $2x^{2} - 5x = -1$. Which number equals the sum of their reciprocals, $\frac{1}{r} + \frac{1}{s}$?`,
        options: [r`$-5$`, r`$0.2$`, r`$2.5$`, r`$5$`],
        correctAnswer: 3,
        explanation: r`First write $2x^{2} - 5x + 1 = 0$. The sum is $\frac{5}{2}$ and the product is $\frac{1}{2}$, so $\frac{r + s}{rs} = 5$. Reading $c$ as $-1$ without moving it across gives $-5$; $2.5$ is only the sum of the solutions; $0.2$ is the fraction inverted.`,
      },
      {
        question: r`A ball's height, in meters, $t$ seconds after it is thrown is $-5t^{2} + 30t + 2$. The ball is $22$ meters high at two times, $r$ seconds and $s$ seconds. What is the value of $\frac{1}{r} + \frac{1}{s}$?`,
        options: [r`$4$`, r`$1.5$`, r`$6$`, r`$15$`],
        correctAnswer: 1,
        explanation: r`Setting the height equal to $22$ gives $-5t^{2} + 30t - 20 = 0$, or $t^{2} - 6t + 4 = 0$. The sum is $6$ and the product is $4$, so the value is $\frac{6}{4} = 1.5$. The sum alone is $6$, the product alone is $4$, and $15$ uses the constant $2$ without first subtracting the $22$.`,
      },
      {
        question: r`The quadratic $4x^{2} + kx + 6 = 0$ has two real roots, $r$ and $s$, and the reciprocals of the roots add up to $2$: $\frac{1}{r} + \frac{1}{s} = 2$. Which number must the coefficient $k$ be?`,
        options: [r`$-12$`, r`$-8$`, r`$-3$`, r`$12$`],
        correctAnswer: 0,
        explanation: r`$\frac{1}{r} + \frac{1}{s} = \frac{r + s}{rs} = \frac{-k/4}{6/4} = -\frac{k}{6}$. Setting $-\frac{k}{6} = 2$ gives $k = -12$. Dropping the negative sign gives $12$, setting only the sum $-\frac{k}{4}$ equal to $2$ gives $-8$, and inverting the fraction gives $-3$.`,
      },
      {
        question: r`The function $f(x) = x^{2} + 9x - 3$ has two zeros, $r$ and $s$. What is the value of $\frac{2}{r} + \frac{2}{s}$?`,
        options: [r`$-18$`, r`$-6$`, r`$3$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`$\frac{2}{r} + \frac{2}{s} = \frac{2(r + s)}{rs}$. The sum is $-9$ and the product is $-3$, so the value is $\frac{2(-9)}{-3} = 6$. Stopping at $\frac{r + s}{rs}$ gives $3$, losing one negative sign gives $-6$, and $-18$ is just twice the sum.`,
      },
    ],
  },
  [r`You need the sum of the SQUARES of a quadratic's two solutions, or the square of their difference, without ever finding them.`]: {
    kind: 'calc',
    more: [
      {
        question: r`A student needs $r^{2} + s^{2}$, where $r$ and $s$ are the roots of $x^{2} - 5x + 3 = 0$, and does not want to compute the roots themselves. Which number is $r^{2} + s^{2}$?`,
        options: [r`$13$`, r`$19$`, r`$25$`, r`$31$`],
        correctAnswer: 1,
        explanation: r`$r^{2} + s^{2} = (r + s)^{2} - 2rs = 5^{2} - 2(3) = 19$. Stopping at $(r + s)^{2}$ gives $25$, adding $2rs$ instead of subtracting gives $31$, and subtracting $4rs$ gives $13$, which is $(r - s)^{2}$.`,
      },
      {
        question: r`The function $f(x) = x^{2} + 6x + 2$ has two zeros, $r$ and $s$. What is the value of $(r - s)^{2}$?`,
        options: [r`$32$`, r`$36$`, r`$44$`, r`$28$`],
        correctAnswer: 3,
        explanation: r`$(r - s)^{2} = (r + s)^{2} - 4rs = (-6)^{2} - 4(2) = 28$. Subtracting only $2rs$ gives $32$, which is $r^{2} + s^{2}$. Leaving the product out gives $36$, and adding $4rs$ gives $44$.`,
      },
      {
        question: r`The equation $2x^{2} + 6x - 3 = 0$ has solutions $r$ and $s$. What is the sum of the squares of the two solutions?`,
        options: [r`$12$`, r`$6$`, r`$9$`, r`$15$`],
        correctAnswer: 0,
        explanation: r`The sum is $-3$ and the product is $-\frac{3}{2}$, so $r^{2} + s^{2} = (-3)^{2} - 2\left(-\frac{3}{2}\right) = 9 + 3 = 12$. Treating the product as positive gives $6$, dropping the $-2rs$ term gives $9$, and using $-4rs$ gives $15$.`,
      },
      {
        question: r`An artist cuts two square tiles. Their side lengths, in centimeters, are the two solutions of $x^{2} - 9x + 16 = 0$. What is the combined area, in square centimeters, of the two tiles?`,
        options: [r`$17$`, r`$81$`, r`$49$`, r`$113$`],
        correctAnswer: 2,
        explanation: r`The combined area is $r^{2} + s^{2} = (r + s)^{2} - 2rs = 81 - 32 = 49$. Stopping at the square of the sum gives $81$, adding $32$ instead of subtracting gives $113$, and $81 - 64 = 17$ is the square of the difference of the sides.`,
      },
      {
        question: r`In the $xy$-plane, the parabola $y = 2x^{2} - 6x + 1$ has $x$-intercepts at $x = r$ and $x = s$. What is the value of $(r - s)^{2}$?`,
        options: [r`$8$`, r`$9$`, r`$7$`, r`$11$`],
        correctAnswer: 2,
        explanation: r`The sum is $3$ and the product is $\frac{1}{2}$, so $(r - s)^{2} = 3^{2} - 4\left(\frac{1}{2}\right) = 7$. Subtracting $2rs$ gives $8$, which is $r^{2} + s^{2}$. Leaving out the product gives $9$, and adding $4rs$ gives $11$.`,
      },
      {
        question: r`The squares of the two roots of $x^{2} - 6x + c = 0$ add up to $30$. Which number is the constant term $c$?`,
        options: [r`$-3$`, r`$3$`, r`$1.5$`, r`$6$`],
        correctAnswer: 1,
        explanation: r`$r^{2} + s^{2} = (r + s)^{2} - 2rs = 36 - 2c$. Setting $36 - 2c = 30$ gives $c = 3$. Using $36 - c$ gives $6$, using $36 - 4c$ (the difference identity) gives $1.5$, and a flipped sign on the product term gives $-3$.`,
      },
    ],
  },
  [r`Asked for the DIFFERENCE of a quadratic's two solutions, $p - q$`]: {
    kind: 'calc',
    more: [
      {
        question: r`The quadratic $2x^{2} - 7x + 3 = 0$ has a larger root $p$ and a smaller root $q$. How far apart are the roots on the number line; that is, which number is $p - q$?`,
        options: [r`$2.5$`, r`$1.25$`, r`$3.5$`, r`$5$`],
        correctAnswer: 0,
        explanation: r`$b^{2} - 4ac = 49 - 24 = 25$, so $p - q = \frac{\sqrt{25}}{2} = 2.5$. The sum of the solutions is $3.5$. Dividing by $2a = 4$ gives $1.25$, only half the gap, and $5$ forgets to divide by $a$ at all.`,
      },
      {
        question: r`The function $g(x) = 4x^{2} - 8x - 5$ has two zeros. What is the larger zero minus the smaller zero?`,
        options: [r`$1.5$`, r`$2$`, r`$3$`, r`$12$`],
        correctAnswer: 2,
        explanation: r`$b^{2} - 4ac = 64 + 80 = 144$, so the gap is $\frac{\sqrt{144}}{4} = 3$. The value $2$ is the sum of the zeros, $1.5$ is the distance from one zero to the axis of symmetry, and $12$ is the square root before dividing by $a$.`,
      },
      {
        question: r`A flare's height, in meters, $t$ seconds after it is fired is $-5t^{2} + 30t + 1$. The flare passes a height of $41$ meters once on the way up and once on the way down. How many seconds pass between those two moments?`,
        options: [r`$1$`, r`$2$`, r`$3$`, r`$6$`],
        correctAnswer: 1,
        explanation: r`Setting the height equal to $41$ gives $5t^{2} - 30t + 40 = 0$, so $b^{2} - 4ac = 900 - 800 = 100$ and the gap is $\frac{10}{5} = 2$ seconds. The sum of the two times is $6$, the peak time is $3$, and $1$ is half the gap (dividing by $2a$).`,
      },
      {
        question: r`The two roots of $x^{2} - 10x + c = 0$ lie $4$ units apart on the number line. Which number is the constant term $c$?`,
        options: [r`$9$`, r`$42$`, r`$84$`, r`$21$`],
        correctAnswer: 3,
        explanation: r`The difference is $\sqrt{b^{2} - 4ac} = \sqrt{100 - 4c}$, so $100 - 4c = 16$ and $c = 21$ (the solutions are $3$ and $7$). Stopping at $4c = 84$ gives $84$, using $2c$ gives $42$, and treating $4$ as half the gap, $\frac{\sqrt{100 - 4c}}{2}$, gives $9$.`,
      },
      {
        question: r`In the $xy$-plane, the parabola $y = 3x^{2} - 10x + 3$ has two $x$-intercepts. What is the distance between them?`,
        options: [r`$\frac{4}{3}$`, r`$\frac{8}{3}$`, r`$\frac{10}{3}$`, r`$\frac{64}{9}$`],
        correctAnswer: 1,
        explanation: r`$b^{2} - 4ac = 100 - 36 = 64$, so the distance is $\frac{\sqrt{64}}{3} = \frac{8}{3}$. The sum of the intercepts is $\frac{10}{3}$, dividing by $2a$ gives the half gap $\frac{4}{3}$, and $\frac{64}{9}$ is the square of the distance.`,
      },
      {
        question: r`In the $xy$-plane, the line $y = 2x + 4$ meets the parabola $y = x^{2} - 3x - 2$ at two points. By how much do the $x$-coordinates of those two points differ?`,
        options: [r`$7$`, r`$3.5$`, r`$5$`, r`$49$`],
        correctAnswer: 0,
        explanation: r`Setting the two equal gives $x^{2} - 5x - 6 = 0$, with $b^{2} - 4ac = 25 + 24 = 49$, so the difference is $\frac{\sqrt{49}}{1} = 7$. The sum of the $x$-coordinates is $5$, $3.5$ is half the gap, and $49$ skips the square root.`,
      },
    ],
  },
  [r`A projectile is at the same height at two different times; the question asks for the SUM of those times`]: {
    kind: 'calc',
    more: [
      {
        question: r`A football's height above the field, in feet, $t$ seconds after a punt is $-16t^{2} + 56t + 6$. The football is $30$ feet above the field at two moments. Adding those two values of $t$ gives what number?`,
        options: [r`$1.5$`, r`$1.75$`, r`$7$`, r`$3.5$`],
        correctAnswer: 3,
        explanation: r`$-16t^{2} + 56t - 24 = 0$ has a sum of solutions of $-\frac{56}{-16} = 3.5$. The peak time is half of that, $1.75$. The product of the two times is $\frac{-24}{-16} = 1.5$, and $7$ doubles the sum.`,
      },
      {
        question: r`A fountain shoots a droplet upward from ground level, and the droplet's height, in meters, after $t$ seconds is $-5t^{2} + 30t$. The droplet is $25$ meters high once while rising and once while falling. What do those two times, in seconds, add up to?`,
        options: [r`$3$`, r`$6$`, r`$5$`, r`$12$`],
        correctAnswer: 1,
        explanation: r`$-5t^{2} + 30t - 25 = 0$ has a sum of solutions of $-\frac{30}{-5} = 6$ (the times are $1$ and $5$). The peak time, the average of the two, is $3$. The product $\frac{-25}{-5}$ is $5$, and $12$ doubles the sum.`,
      },
      {
        question: r`On a small moon, a probe hops upward and its height above the surface, in meters, $t$ seconds after the hop is $-0.8t^{2} + 16t + 2$. The probe is $50$ meters above the surface at two times. What is the total of those two times, in seconds?`,
        options: [r`$10$`, r`$40$`, r`$20$`, r`$60$`],
        correctAnswer: 2,
        explanation: r`$-0.8t^{2} + 16t - 48 = 0$ has a sum of solutions of $-\frac{16}{-0.8} = 20$. The peak time is $10$, half the sum. The product of the times is $\frac{-48}{-0.8} = 60$, and $40$ doubles the sum instead of leaving it alone.`,
      },
      {
        question: r`A drone's height, in meters, $t$ seconds into a test is modeled by $-5t^{2} + 35t + 10$. The drone is $60$ meters high at $t = 2$ and at one later time. What is that later time, in seconds?`,
        options: [r`$5$`, r`$3.5$`, r`$7$`, r`$9$`],
        correctAnswer: 0,
        explanation: r`The two times at any one height add up to $-\frac{b}{a} = -\frac{35}{-5} = 7$, so the later time is $7 - 2 = 5$. The sum itself is $7$, the peak time is $3.5$, and $9$ adds the $2$ to the sum instead of subtracting it.`,
      },
      {
        question: r`A ball is thrown upward with an initial speed of $v$ meters per second, and its height, in meters, after $t$ seconds is $-5t^{2} + vt + 3$. The ball passes a certain height at two times whose sum is $9$ seconds. What is the value of $v$?`,
        options: [r`$1.8$`, r`$22.5$`, r`$45$`, r`$90$`],
        correctAnswer: 2,
        explanation: r`For any height the two times add up to $-\frac{b}{a} = \frac{v}{5}$, so $\frac{v}{5} = 9$ and $v = 45$. Treating $9$ as the peak time $\frac{v}{10}$ gives $90$, halving the sum first gives $22.5$, and $1.8$ divides $9$ by $5$ instead of multiplying.`,
      },
      {
        question: r`A firework shell's height, in meters, $t$ seconds after launch is $-5(t - 4.5)^{2} + 110$. The shell is $65$ meters high at two different times. What is the sum of the two times, in seconds?`,
        options: [r`$3$`, r`$4.5$`, r`$6$`, r`$9$`],
        correctAnswer: 3,
        explanation: r`The peak time is $4.5$ seconds and the two times are symmetric about it, so their sum is $2(4.5) = 9$ (they are $1.5$ and $7.5$). The peak time itself is $4.5$, the distance from the peak to each time is $3$, and the gap between the times is $6$.`,
      },
    ],
  },
  [r`Two positive integer roots with a given product and difference`]: {
    kind: 'calc',
    more: [
      {
        question: r`Both roots of $x^{2} - kx + 60 = 0$ are positive integers, and one root is $7$ more than the other. Which number is the coefficient $k$?`,
        options: [r`$16$`, r`$17$`, r`$19$`, r`$23$`],
        correctAnswer: 1,
        explanation: r`Among the factor pairs of $60$, only $5$ and $12$ differ by $7$, so $k = 5 + 12 = 17$. The other choices are sums of wrong pairs: $6 + 10 = 16$, $4 + 15 = 19$ and $3 + 20 = 23$.`,
      },
      {
        question: r`The function $f(x) = x^{2} - kx + 72$, where $k$ is a constant, has two zeros. Both are positive integers, and one is $6$ more than the other. What is the value of $k$?`,
        options: [r`$18$`, r`$17$`, r`$22$`, r`$27$`],
        correctAnswer: 0,
        explanation: r`The factor pair of $72$ with a difference of $6$ is $6$ and $12$, so $k = 18$. The pair $8$ and $9$ gives $17$, the pair $4$ and $18$ gives $22$, and the pair $3$ and $24$ gives $27$; none of those pairs differs by $6$.`,
      },
      {
        question: r`The equation $x^{2} - kx + 90 = 0$, where $k$ is a constant, has two positive integer solutions, and the larger is $9$ more than the smaller. What is the LARGER solution?`,
        options: [r`$6$`, r`$10$`, r`$21$`, r`$15$`],
        correctAnswer: 3,
        explanation: r`The factor pair of $90$ that differs by $9$ is $6$ and $15$, so the larger solution is $15$. The smaller solution is $6$, the value of $k$ is their sum $21$, and $10$ comes from the pair $9$ and $10$, which differs by only $1$.`,
      },
      {
        question: r`In the $xy$-plane, the parabola $y = x^{2} - kx + 36$, where $k$ is a constant, crosses the $x$-axis at two positive integers that are $5$ units apart. What is the value of $k$?`,
        options: [r`$12$`, r`$15$`, r`$13$`, r`$20$`],
        correctAnswer: 2,
        explanation: r`The product of the intercepts is $36$, and the factor pair $4$ and $9$ is the one that is $5$ apart, so $k = 13$. The pair $6$ and $6$ gives $12$, the pair $3$ and $12$ gives $15$, and the pair $2$ and $18$ gives $20$.`,
      },
      {
        question: r`Both roots of $2x^{2} - kx + 80 = 0$ are positive integers, and the roots lie $3$ units apart on the number line. Which number is the coefficient $k$?`,
        options: [r`$26$`, r`$13$`, r`$14$`, r`$28$`],
        correctAnswer: 0,
        explanation: r`The product of the solutions is $\frac{80}{2} = 40$, and the pair $5$ and $8$ differs by $3$, so the sum is $13$. The sum equals $\frac{k}{2}$, so $k = 26$. Stopping at the sum gives $13$; the pair $4$ and $10$ gives a sum of $14$ and $k = 28$, but it differs by $6$.`,
      },
      {
        question: r`The graph of $y = x^{2} - kx + 120$, where $k$ is a constant, has two positive integer $x$-intercepts that differ by $2$. What is the $x$-coordinate of the vertex of the graph?`,
        options: [r`$22$`, r`$11$`, r`$11.5$`, r`$13$`],
        correctAnswer: 1,
        explanation: r`The factor pair of $120$ that differs by $2$ is $10$ and $12$. The vertex lies halfway between the intercepts, at $x = 11$. The value $22$ is $k$, the sum of the intercepts. The pairs $8$ and $15$, and $6$ and $20$, would give $11.5$ and $13$.`,
      },
    ],
  },
  [r`The two solutions of a quadratic are the legs of a right triangle; find the hypotenuse`]: {
    kind: 'calc',
    more: [
      {
        question: r`A surveyor marks out a right-angled triangular lot. The two sides that form the right angle, measured in meters, are the roots of $x^{2} - 23x + 120 = 0$. How long, in meters, is the lot's longest boundary?`,
        options: [r`$7$`, r`$23$`, r`$17$`, r`$289$`],
        correctAnswer: 2,
        explanation: r`The hypotenuse squared is $(r + s)^{2} - 2rs = 529 - 240 = 289$, so the hypotenuse is $17$. Stopping before the square root gives $289$, the sum of the legs is $23$, and $7$ is the difference of the legs ($15 - 8$).`,
      },
      {
        question: r`A sail maker cuts a right-angled triangular patch whose two shorter edges, in inches, are the roots of $x^{2} - 8x + 14 = 0$. How long, in inches, is the patch's longest edge?`,
        options: [r`$8$`, r`$36$`, r`$64$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`The hypotenuse squared is $(r + s)^{2} - 2rs = 64 - 28 = 36$, so the hypotenuse is $6$. The value $36$ is the answer before the square root, $64$ drops the $-2rs$ term, and $8$ is the sum of the legs.`,
      },
      {
        question: r`A triangular garden bed has a right angle between its two shorter sides. The lengths of those two sides, in feet, are the two solutions of $2x^{2} - 20x + 36 = 0$. How long, in feet, is the third side?`,
        options: [r`$10$`, r`$8$`, r`$20$`, r`$64$`],
        correctAnswer: 1,
        explanation: r`The sum of the solutions is $\frac{20}{2} = 10$ and the product is $\frac{36}{2} = 18$. The third side squared is $10^{2} - 2(18) = 64$, so it is $8$ feet long. The sum of the legs is $10$, $20$ forgets to divide $b$ by $a$, and $64$ skips the square root.`,
      },
      {
        question: r`A square is drawn on the hypotenuse of a right triangle whose two legs, in centimeters, are the roots of $x^{2} - 9x + 11 = 0$. What is the area, in square centimeters, of that square?`,
        options: [r`$59$`, r`$37$`, r`$81$`, r`$103$`],
        correctAnswer: 0,
        explanation: r`The square on the hypotenuse has area $r^{2} + s^{2} = (r + s)^{2} - 2rs = 81 - 22 = 59$. Leaving out $2rs$ gives $81$, adding it gives $103$, and subtracting $4rs$ gives $37$, the square of the difference of the legs.`,
      },
      {
        question: r`The two solutions of $x^{2} - 14x + c = 0$, where $c$ is a constant, are the leg lengths of a right triangle whose hypotenuse is $10$. What is the value of $c$?`,
        options: [r`$24$`, r`$93$`, r`$96$`, r`$48$`],
        correctAnswer: 3,
        explanation: r`$(r + s)^{2} - 2rs = 10^{2}$ gives $196 - 2c = 100$, so $c = 48$ (legs $6$ and $8$). Subtracting $c$ instead of $2c$ gives $96$, subtracting $4c$ gives $24$, and setting $196 - 2c$ equal to $10$ without squaring the hypotenuse gives $93$.`,
      },
      {
        question: r`A rectangular gate has side lengths, in decimeters, equal to the two solutions of $x^{2} - 31x + 168 = 0$. A brace runs along the gate's diagonal. How long, in decimeters, is the brace?`,
        options: [r`$17$`, r`$31$`, r`$25$`, r`$625$`],
        correctAnswer: 2,
        explanation: r`The diagonal is the hypotenuse of a right triangle whose legs are the sides: its square is $31^{2} - 2(168) = 961 - 336 = 625$, so the brace is $25$. The value $625$ skips the square root, $31$ is the sum of the sides, and $17$ is their difference ($24 - 7$).`,
      },
    ],
  },
  [r`Fence on three sides, a wall on the fourth, and the area is given`]: {
    kind: 'calc',
    more: [
      {
        question: r`A rectangular vegetable plot is built against a garage wall, using $40$ feet of fencing for the other three sides. The plot's area is $150$ square feet, and two different plots meet these conditions. In the plot whose side along the wall is LONGER, how long, in feet, is the side along the wall?`,
        options: [r`$30$`, r`$5$`, r`$10$`, r`$15$`],
        correctAnswer: 0,
        explanation: r`With $w$ for each side meeting the wall, $w(40 - 2w) = 150$ gives $w^{2} - 20w + 75 = 0$, so $w = 5$ or $w = 15$. The wall sides are $40 - 2w = 30$ or $10$; the longer is $30$. The value $5$ is that plot's other side, and $15$ and $10$ belong to the other plot.`,
      },
      {
        question: r`A rancher uses $36$ meters of fencing to make a rectangular corral against a straight cliff, fencing only the other three sides. The corral's area is $160$ square meters. Of the two corrals that fit, one has shorter sides meeting the cliff. How long, in meters, is that corral's side along the cliff?`,
        options: [r`$8$`, r`$16$`, r`$10$`, r`$20$`],
        correctAnswer: 3,
        explanation: r`$w(36 - 2w) = 160$ gives $w^{2} - 18w + 80 = 0$, so $w = 8$ or $w = 10$. The corral with the shorter sides meeting the cliff has $w = 8$, and its side along the cliff is $36 - 16 = 20$. The value $8$ is $w$ itself; $10$ and $16$ are the dimensions of the other corral.`,
      },
      {
        question: r`A rectangular chicken run uses a shed wall as one side and $28$ feet of fencing for the other three sides. Its area is $96$ square feet, and two different runs are possible. How much longer, in feet, is the side along the shed wall in one run than in the other?`,
        options: [r`$2$`, r`$12$`, r`$4$`, r`$16$`],
        correctAnswer: 2,
        explanation: r`$w(28 - 2w) = 96$ gives $w^{2} - 14w + 48 = 0$, so $w = 6$ or $w = 8$. The sides along the wall are $28 - 2w = 16$ or $12$, which differ by $4$. The value $2$ is the difference between the two values of $w$, and $12$ and $16$ are the wall sides themselves.`,
      },
      {
        question: r`A rectangular storage yard is fenced on three sides with $44$ meters of fencing; a warehouse wall forms the fourth side. The yard's area is $240$ square meters. Two yards fit these conditions. In the yard whose side along the wall is LONGER, what is the length, in meters, of each side that meets the wall?`,
        options: [r`$12$`, r`$20$`, r`$24$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`$w(44 - 2w) = 240$ gives $w^{2} - 22w + 120 = 0$, so $w = 10$ or $w = 12$. The wall sides are $24$ and $20$; the longer one, $24$, goes with $w = 10$. The value $24$ is the wall side, not the side asked for, and $12$ and $20$ describe the other yard.`,
      },
      {
        question: r`A rectangular paddock is fenced on three sides with $56$ meters of fencing, and a straight stone wall forms the fourth side. The paddock's area is $360$ square meters, and the stone wall is only $30$ meters long. What is the length, in meters, of each fenced side that meets the wall?`,
        options: [r`$10$`, r`$18$`, r`$20$`, r`$36$`],
        correctAnswer: 1,
        explanation: r`$w(56 - 2w) = 360$ gives $w^{2} - 28w + 180 = 0$, so $w = 10$ or $w = 18$. With $w = 10$ the side along the wall would be $36$ meters, longer than the wall, so $w = 18$ and the wall side is $20$. The value $20$ is the wall side, and $10$ and $36$ describe the paddock that does not fit.`,
      },
      {
        question: r`A rectangular kennel is built against a house wall, with fencing on the other three sides. Each side that meets the wall is $9$ feet long, and the kennel's area is $216$ square feet. How many feet of fencing does the kennel use?`,
        options: [r`$42$`, r`$24$`, r`$33$`, r`$66$`],
        correctAnswer: 0,
        explanation: r`The side along the wall is $\frac{216}{9} = 24$ feet, and the fencing covers two sides of $9$ and one of $24$: $F = 2(9) + 24 = 42$. The value $24$ is only the wall side, $33$ counts just one $9$-foot side, and $66$ is the full perimeter, which wrongly fences the wall side too.`,
      },
    ],
  },
  [r`A frame, deck or path of uniform width $x$ surrounds a rectangle, and the total area is given`]: {
    kind: 'calc',
    more: [
      {
        question: r`A rectangular painting measures $5$ feet by $9$ feet. A wooden frame of uniform width surrounds it on all four sides, and the painting and frame together cover $96$ square feet of wall. What is the width, in feet, of the frame?`,
        options: [r`$3$`, r`$8$`, r`$12$`, r`$1.5$`],
        correctAnswer: 3,
        explanation: r`$(5 + 2x)(9 + 2x) = 96$ gives $4x^{2} + 28x - 51 = 0$, or $(2x - 3)(2x + 17) = 0$, so $x = 1.5$. Adding the width at only one end, $(5 + x)(9 + x) = 96$, gives $3$. The values $8$ and $12$ are the outer dimensions, not the width.`,
      },
      {
        question: r`A rectangular garden measures $10$ meters by $16$ meters. A gravel path of uniform width runs around the outside of the garden, and the garden and path together cover $280$ square meters. What is the perimeter, in meters, of the outer edge of the path?`,
        options: [r`$52$`, r`$60$`, r`$68$`, r`$2$`],
        correctAnswer: 2,
        explanation: r`$(10 + 2x)(16 + 2x) = 280$ gives $x^{2} + 13x - 30 = 0$, so $x = 2$. The outer edge is $14$ by $20$, with perimeter $68$. The value $2$ is only the path width, $52$ is the garden's own perimeter, and $60$ adds the width at one end of each side instead of both.`,
      },
      {
        question: r`A rectangular poster measures $20$ centimeters by $30$ centimeters. A border of uniform width is added on all four sides, and the poster with its border has a total area of $1{,}200$ square centimeters. What is the length, in centimeters, of the SHORTER side of the bordered poster?`,
        options: [r`$30$`, r`$5$`, r`$25$`, r`$40$`],
        correctAnswer: 0,
        explanation: r`$(20 + 2x)(30 + 2x) = 1{,}200$ gives $x^{2} + 25x - 150 = 0$, so $x = 5$. The bordered poster is $30$ by $40$, and the shorter side is $30$. The value $5$ is the border width, $25$ adds the width only once, and $40$ is the longer side.`,
      },
      {
        question: r`A rectangular lawn measures $9$ meters by $12$ meters. A walkway of uniform width surrounds the lawn, and the walkway ALONE has an area of $72$ square meters. What is the length, in meters, of the longer side of the walkway's outer edge?`,
        options: [r`$12$`, r`$15$`, r`$1.5$`, r`$13.5$`],
        correctAnswer: 1,
        explanation: r`The total area is $108 + 72 = 180$, so $(9 + 2x)(12 + 2x) = 180$, which gives $2x^{2} + 21x - 36 = 0$ and $x = 1.5$. The longer outer side is $12 + 2(1.5) = 15$. The value $1.5$ is the width, $13.5$ adds it at only one end, and $12$ is the lawn's own side.`,
      },
      {
        question: r`A rectangular mirror is $4$ inches longer than it is wide. A frame that is $2$ inches wide surrounds the mirror on all four sides, and the mirror and frame together have an area of $192$ square inches. What is the width, in inches, of the mirror itself?`,
        options: [r`$10$`, r`$12$`, r`$16$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`With mirror width $w$, the outer dimensions are $(w + 4)$ by $(w + 8)$, so $(w + 4)(w + 8) = 192$ and $w = 8$. Adding the frame at only one end, $(w + 2)(w + 6) = 192$, gives $10$. The values $12$ and $16$ are the outer dimensions (and $12$ is also the mirror's length).`,
      },
      {
        question: r`A square photograph has sides of $12$ centimeters. A mat of uniform width surrounds the photograph, and the photograph and mat together form a square with an area of $324$ square centimeters. What is the width, in centimeters, of the mat?`,
        options: [r`$1.5$`, r`$6$`, r`$3$`, r`$18$`],
        correctAnswer: 2,
        explanation: r`$(12 + 2x)^{2} = 324$ gives $12 + 2x = 18$, so $x = 3$. Writing the outer side as $12 + x$ gives $6$, the outer side itself is $18$, and $1.5$ halves the width a second time.`,
      },
    ],
  },
  [r`A rectangle's perimeter AND area are both given`]: {
    kind: 'calc',
    more: [
      {
        question: r`A rectangular tabletop has a perimeter of $34$ inches and an area of $60$ square inches. What is the length, in inches, of the tabletop's LONGER side?`,
        options: [r`$5$`, r`$12$`, r`$7$`, r`$17$`],
        correctAnswer: 1,
        explanation: r`The sides add up to $17$ and multiply to $60$, so they solve $x^{2} - 17x + 60 = 0$: $5$ and $12$. The longer side is $12$. The shorter side is $5$, the half-perimeter is $17$, and $7$ is the square-root term, the difference of the sides.`,
      },
      {
        question: r`A rectangular parking lot has a perimeter of $50$ meters and an area of $144$ square meters. What is the length, in meters, of the lot's SHORTER side?`,
        options: [r`$9$`, r`$7$`, r`$16$`, r`$25$`],
        correctAnswer: 0,
        explanation: r`The sides add up to $25$ and multiply to $144$, so $x^{2} - 25x + 144 = 0$ and the sides are $9$ and $16$. The shorter is $9$. The longer side is $16$, the half-perimeter is $25$, and $7$ is $\sqrt{625 - 576}$, the difference of the sides.`,
      },
      {
        question: r`A rectangular banner has a perimeter of $42$ feet and an area of $104$ square feet. How much longer, in feet, is the banner's long side than its short side?`,
        options: [r`$8$`, r`$13$`, r`$5$`, r`$21$`],
        correctAnswer: 2,
        explanation: r`The sides add up to $21$ and multiply to $104$, so $x^{2} - 21x + 104 = 0$ and the sides are $8$ and $13$, which differ by $5$. The same value comes from $\sqrt{21^{2} - 4(104)} = \sqrt{25}$. The choices $8$ and $13$ are the sides themselves, and $21$ is the half-perimeter.`,
      },
      {
        question: r`A rectangular tile has a perimeter of $21$ centimeters and an area of $27$ square centimeters. What is the length, in centimeters, of the tile's SHORTER side?`,
        options: [r`$1.5$`, r`$6$`, r`$10.5$`, r`$4.5$`],
        correctAnswer: 3,
        explanation: r`The sides add up to $10.5$ and multiply to $27$: $x^{2} - 10.5x + 27 = 0$, or $2x^{2} - 21x + 54 = (2x - 9)(x - 6) = 0$. The sides are $4.5$ and $6$, so the shorter is $4.5$. The longer is $6$, the half-perimeter is $10.5$, and $1.5$ is the difference of the sides.`,
      },
      {
        question: r`A picture window is a rectangle whose perimeter is $44$ feet and whose area is $112$ square feet. What is the length, in feet, of the window's LONGER side?`,
        options: [r`$14$`, r`$6$`, r`$8$`, r`$22$`],
        correctAnswer: 0,
        explanation: r`The sides add up to $22$ and multiply to $112$, so $x = \frac{22 \pm \sqrt{484 - 448}}{2} = \frac{22 \pm 6}{2}$, giving $14$ and $8$. The longer side is $14$. The shorter side is $8$, the half-perimeter is $22$, and $6$ is the square-root term.`,
      },
      {
        question: r`The length and the width of a rectangular card, in centimeters, are the two solutions of $x^{2} - 13x + 36 = 0$. What is the perimeter, in centimeters, of the card?`,
        options: [r`$13$`, r`$26$`, r`$18$`, r`$36$`],
        correctAnswer: 1,
        explanation: r`The coefficient $13$ is the sum of the sides, which is HALF the perimeter, so the perimeter is $26$ (the sides are $4$ and $9$). The value $13$ stops at the half-perimeter, $36$ is the area, and $18$ doubles only the longer side.`,
      },
    ],
  },
  [r`Right triangle: the hypotenuse is a fixed amount longer than one leg, and the other leg is known`]: {
    kind: 'calc',
    more: [
      {
        question: r`A triangular flag has one right angle. Its longest side is $1$ inch longer than one of the two sides that form the right angle, and the other of those two sides is $9$ inches. What is the distance, in inches, around the flag?`,
        options: [r`$40$`, r`$41$`, r`$90$`, r`$180$`],
        correctAnswer: 2,
        explanation: r`$a^{2} + 81 = (a + 1)^{2} = a^{2} + 2a + 1$ gives $2a = 80$, so $a = 40$ and the hypotenuse is $41$. The perimeter is $9 + 40 + 41 = 90$. The leg alone is $40$, the hypotenuse alone is $41$, and $180$ is the area, $\frac{1}{2}(9)(40)$.`,
      },
      {
        question: r`A ladder leans against a vertical wall with its base $10$ feet from the wall on level ground. The ladder is $2$ feet longer than the height at which its top touches the wall. How long, in feet, is the ladder?`,
        options: [r`$24$`, r`$27$`, r`$60$`, r`$26$`],
        correctAnswer: 3,
        explanation: r`$a^{2} + 100 = (a + 2)^{2} = a^{2} + 4a + 4$ gives $4a = 96$, so the height is $a = 24$ and the ladder is $26$. The height alone is $24$. Dropping the $+4$ gives $a = 25$ and a ladder of $27$, and $60$ is the perimeter of the triangle.`,
      },
      {
        question: r`A support wire, a vertical pole and the level ground form a right triangle. The wire is $8$ meters longer than the pole is tall, and the wire is anchored to the ground $12$ meters from the base of the pole. How tall, in meters, is the pole?`,
        options: [r`$9$`, r`$5$`, r`$13$`, r`$30$`],
        correctAnswer: 1,
        explanation: r`$a^{2} + 144 = (a + 8)^{2} = a^{2} + 16a + 64$ gives $16a = 80$, so the pole is $5$ meters tall. The wire is $13$. Leaving out the $64$ gives $16a = 144$ and $a = 9$, and $30$ is the perimeter (and the area) of the triangle.`,
      },
      {
        question: r`A metal plate is a right triangle. Its hypotenuse is $3$ centimeters longer than one leg, and the other leg is $9$ centimeters long. What is the area, in square centimeters, of the plate?`,
        options: [r`$54$`, r`$15$`, r`$36$`, r`$108$`],
        correctAnswer: 0,
        explanation: r`$a^{2} + 81 = (a + 3)^{2} = a^{2} + 6a + 9$ gives $6a = 72$, so $a = 12$ and the hypotenuse is $15$. The area is $\frac{1}{2}(9)(12) = 54$. Forgetting the $\frac{1}{2}$ gives $108$, the perimeter is $36$, and $15$ is the hypotenuse.`,
      },
      {
        question: r`A ramp, the level ground beneath it and a vertical support form a right triangle. The ramp's sloped surface is $9$ feet longer than the support is tall, and the base along the ground is $15$ feet. What is the perimeter, in feet, of the triangle?`,
        options: [r`$8$`, r`$17$`, r`$40$`, r`$60$`],
        correctAnswer: 2,
        explanation: r`$a^{2} + 225 = (a + 9)^{2} = a^{2} + 18a + 81$ gives $18a = 144$, so the support is $8$ and the sloped surface is $17$. The perimeter is $8 + 15 + 17 = 40$. The values $8$ and $17$ are single sides, and $60$ is the area, $\frac{1}{2}(8)(15)$.`,
      },
      {
        question: r`A triangular shelf bracket has one right angle. Its longest edge is $1$ centimeter longer than one of the two edges that meet at the right angle, and the other of those edges is $4$ centimeters. How long, in centimeters, is the longest edge?`,
        options: [r`$7.5$`, r`$9$`, r`$20$`, r`$8.5$`],
        correctAnswer: 3,
        explanation: r`$a^{2} + 16 = (a + 1)^{2} = a^{2} + 2a + 1$ gives $2a = 15$, so $a = 7.5$ and the hypotenuse is $8.5$. The leg alone is $7.5$. Dropping the $+1$ gives $a = 8$ and a hypotenuse of $9$, and $20$ is the perimeter.`,
      },
    ],
  },
  [r`For how many whole numbers is a quadratic model above (or below) a threshold?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A toy rocket's height, in meters, $t$ seconds after launch is $h(t) = -5t^{2} + 40t$. At how many whole-number values of $t$ is the rocket MORE than $60$ meters high?`,
        options: [r`$3$`, r`$2$`, r`$4$`, r`$5$`],
        correctAnswer: 0,
        explanation: r`$-5t^{2} + 40t > 60$ becomes $t^{2} - 8t + 12 < 0$, so $2 < t < 6$. The inequality is strict, so the zeros are left out: $t = 3, 4, 5$, which is $3$ values. Including both zeros gives $5$, and $6 - 2 = 4$ is the width of the interval, not the count.`,
      },
      {
        question: r`The cost per unit, in dollars, when a workshop makes $n$ units in a day is modeled by $C(n) = n^{2} - 16n + 70$. For how many whole-number values of $n$ is the cost per unit at most $22$ dollars?`,
        options: [r`$7$`, r`$8$`, r`$9$`, r`$10$`],
        correctAnswer: 2,
        explanation: r`$n^{2} - 16n + 70 \le 22$ becomes $n^{2} - 16n + 48 \le 0$, so $4 \le n \le 12$. "At most" includes the whole zeros, so the count is $12 - 4 + 1 = 9$. Leaving both zeros out gives $7$, and $12 - 4 = 8$ forgets the $+1$.`,
      },
      {
        question: r`A bakery's daily profit, in dollars, when it bakes $x$ trays of bread is modeled by $P(x) = -2x^{2} + 19x - 30$. For how many whole-number values of $x$ is the daily profit at least $5$ dollars?`,
        options: [r`$4$`, r`$6$`, r`$7$`, r`$5$`],
        correctAnswer: 3,
        explanation: r`$-2x^{2} + 19x - 30 \ge 5$ becomes $2x^{2} - 19x + 35 \le 0$, or $(2x - 5)(x - 7) \le 0$, so $2.5 \le x \le 7$. Rounding $2.5$ inward gives $x = 3$ through $7$: $5$ values. Rounding outward to $2$ gives $6$, and leaving out the whole zero $7$ gives $4$.`,
      },
      {
        question: r`The temperature of a greenhouse, in degrees Celsius, $h$ hours after midnight is modeled by $T(h) = h^{2} - 12h + 40$ for $0 \le h \le 12$. For how many whole-number values of $h$ from $0$ through $12$ is the temperature ABOVE $20$ degrees?`,
        options: [r`$6$`, r`$4$`, r`$7$`, r`$9$`],
        correctAnswer: 1,
        explanation: r`$h^{2} - 12h + 20 > 0$ factors as $(h - 2)(h - 10) > 0$. The parabola opens upward, so the model is above the threshold OUTSIDE the zeros: $h = 0, 1, 11, 12$, which is $4$ values. Counting between the zeros gives $7$ or $9$, and including $2$ and $10$ gives $6$.`,
      },
      {
        question: r`A craft stall's weekly profit, in dollars, when it sells $n$ kinds of items is modeled by $P(n) = -3n^{2} + 40n - 48$. For how many whole-number values of $n$ does the stall make a profit, that is, $P(n) > 0$?`,
        options: [r`$9$`, r`$10$`, r`$11$`, r`$12$`],
        correctAnswer: 1,
        explanation: r`$-3n^{2} + 40n - 48 > 0$ becomes $(3n - 4)(n - 12) < 0$, so $\frac{4}{3} < n < 12$. The whole numbers are $2$ through $11$: $11 - 2 + 1 = 10$. Including the zero $12$ gives $11$, also rounding $\frac{4}{3}$ outward to $1$ gives $12$, and $11 - 2 = 9$ forgets the $+1$.`,
      },
      {
        question: r`The depth of water in a tidal pool, in decimeters, $t$ hours after sunrise is modeled by $d(t) = -t^{2} + 9t$. For how many whole-number values of $t$ is the depth at least $12$ decimeters?`,
        options: [r`$6$`, r`$5$`, r`$7$`, r`$8$`],
        correctAnswer: 0,
        explanation: r`$-t^{2} + 9t \ge 12$ becomes $t^{2} - 9t + 12 \le 0$, with zeros $\frac{9 \pm \sqrt{33}}{2}$, about $1.6$ and $7.4$. Rounding inward gives $t = 2$ through $7$: $6$ values (check: $d(2) = d(7) = 14$, but $d(1) = d(8) = 8$). Rounding outward gives $8$, and $7 - 2 = 5$ forgets the $+1$.`,
      },
    ],
  },
}
