import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-exponentials-logarithms-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`In $y = a \cdot b^t$, what is the factor $b$ for a 6% increase and for a 6% decrease each period? What does $y = 800(0.9)^t$ say about the change each period?`]: {
    question: r`A city planner models the population of a suburb as $P = 45{,}000(1.012)^t$, where $t$ is the number of years from now. Which statement matches the model?`,
    options: [
      r`It starts at 45,000 and grows 1.2% each year.`,
      r`It starts at 45,000 and grows 12% each year.`,
      r`It starts at 45,000 and grows 101.2% each year.`,
      r`It starts at 45,540 and grows 1.2% each year.`,
    ],
    correctAnswer: 0,
    explanation: r`The number in front is the value at $t = 0$, so the start is 45,000, and the factor $1.012 = 1 + 0.012$ means growth of 1.2% per year. Reading 0.012 as 12% misplaces the decimal, and 101.2% reads the whole factor as the rate. A start of 45,540 is the value after one year, $45{,}000 \times 1.012$, not the value at $t = 0$.`,
  },
  [r`A car bought for 20,000 dollars loses 15% of its value each year. How do you find its value after 3 years, and what is the trap?`]: {
    question: r`A painting worth 10,000 dollars gains 20% in value every year. To the nearest dollar, what is the painting worth after 3 years?`,
    options: [r`16,000 dollars`, r`17,280 dollars`, r`14,400 dollars`, r`20,736 dollars`],
    correctAnswer: 1,
    explanation: r`The growth factor is $1 + 0.20 = 1.2$, so the value is $10{,}000(1.2)^3 = 10{,}000(1.728) = 17{,}280$ dollars. 16,000 dollars adds $3 \times 20\% = 60\%$ of the original, ignoring that each year's gain is taken on a larger value. 14,400 dollars stops after 2 years, and 20,736 dollars runs for 4 years.`,
  },
  [r`In $A = P\left(1 + \frac{r}{n}\right)^{nt}$, what are the factor and the exponent for 6% annual interest compounded monthly for 2 years?`]: {
    question: r`A savings account earns 4% annual interest compounded quarterly. Using $A = P\left(1 + \frac{r}{n}\right)^{nt}$, what factor multiplies the balance each quarter, and how many times is interest added in 3 years?`,
    options: [r`factor 1.04, added 12 times`, r`factor 1.01, added 3 times`, r`factor 1.01, added 12 times`, r`factor 1.10, added 12 times`],
    correctAnswer: 2,
    explanation: r`Quarterly means $n = 4$, so the factor is $1 + \frac{0.04}{4} = 1.01$ and the exponent is $nt = 4 \cdot 3 = 12$. "factor 1.04, added 12 times" multiplies the periods but does not split the rate. "factor 1.01, added 3 times" splits the rate but leaves the exponent in years, and 1.10 misplaces the decimal in $0.04 \div 4$.`,
  },
  [r`A colony of 300 bacteria doubles every 4 hours. How many bacteria are there after 12 hours, and what is the trap?`]: {
    question: r`At noon, 25 people have heard a rumor, and the number who have heard it doubles every 30 minutes. If the pattern holds, how many people have heard it at 3:00 p.m.?`,
    options: [r`$300$`, r`$200$`, r`$3{,}200$`, r`$1{,}600$`],
    correctAnswer: 3,
    explanation: r`Three hours is 180 minutes, which is $180 \div 30 = 6$ doublings, so the count is $25 \cdot 2^6 = 25 \cdot 64 = 1{,}600$. $300$ multiplies $25 \cdot 2 \cdot 6$ instead of using $2^6$, and $200$ counts one doubling per hour, $25 \cdot 2^3$. $3{,}200$ counts 7 doublings, one too many.`,
  },
  [r`An 80-milligram dose falls to 10 milligrams in 18 hours. How do you find the half-life?`]: {
    question: r`A tracer used in a scan has a half-life of 6 hours. How many hours does it take a 200-milligram dose of the tracer to fall to 12.5 milligrams?`,
    options: [r`18 hours`, r`24 hours`, r`30 hours`, r`96 hours`],
    correctAnswer: 1,
    explanation: r`Divide final by start: $\frac{12.5}{200} = \frac{1}{16} = \left(\frac{1}{2}\right)^4$, so 4 half-lives pass, and $4 \times 6 = 24$ hours. 96 hours multiplies the ratio 16 by 6 instead of first writing it as a power of $\frac{1}{2}$. 18 hours counts only 3 halvings, and 30 hours counts 5.`,
  },
  [r`A table has $f(1) = 12$, $f(2) = 36$, $f(3) = 108$. Is $f$ linear or exponential, and how do you write its equation?`]: {
    question: r`A lab measures 40 units of a compound on day 2, 20 units on day 3, and 10 units on day 4. If the amount follows an exponential model, which formula gives the amount on day $x$?`,
    options: [r`$A(x) = 160\left(\frac{1}{2}\right)^x$`, r`$A(x) = 40\left(\frac{1}{2}\right)^x$`, r`$A(x) = 80\left(\frac{1}{2}\right)^x$`, r`$A(x) = \frac{1}{2}(160)^x$`],
    correctAnswer: 0,
    explanation: r`Each value is half the one before, so the factor is $\frac{1}{2}$. The table starts at $x = 2$, so step back twice to reach $x = 0$: $40 \to 80 \to 160$, giving $A(x) = 160\left(\frac{1}{2}\right)^x$. Using 40 treats the day-2 amount as the starting value, 80 steps back only once, and $\frac{1}{2}(160)^x$ switches the factor and the starting value.`,
  },
  [r`Solve $4^{x + 1} = 8^{x - 1}$. What are the steps, and where is the trap?`]: {
    question: r`A student solves $16^{x - 2} = 8^{x}$ by writing $2^{4x - 2} = 2^{3x}$ and gets $x = 2$. What is the correct value of $x$?`,
    options: [r`$2$`, r`$-8$`, r`$4$`, r`$8$`],
    correctAnswer: 3,
    explanation: r`The 4 from $16 = 2^4$ multiplies every term of the exponent: $2^{4(x - 2)} = 2^{4x - 8}$, so $4x - 8 = 3x$ and $x = 8$. $2$ is the student's answer, which multiplied only the $x$. $-8$ is a sign slip in the last step, and $4$ treats the bases as multipliers, solving $16(x - 2) = 8x$.`,
  },
  [r`Solve $2^x = \frac{1}{32}$ and $25^x = 125$. What do fractions and mismatched powers do to the exponent?`]: {
    question: r`If $8^x = \frac{1}{4}$, what is the value of $x$?`,
    options: [r`$\frac{2}{3}$`, r`$-\frac{3}{2}$`, r`$-\frac{2}{3}$`, r`$\frac{1}{32}$`],
    correctAnswer: 2,
    explanation: r`Use base 2: $8^x = 2^{3x}$ and $\frac{1}{4} = 2^{-2}$, so $3x = -2$ and $x = -\frac{2}{3}$. $\frac{2}{3}$ drops the negative sign that a fraction less than 1 needs. $-\frac{3}{2}$ divides the wrong way, and $\frac{1}{32}$ treats the base as a multiplier, solving $8x = \frac{1}{4}$.`,
  },
  [r`What does $\log_b a = c$ mean? Evaluate $\log_2 8$, $\log 1{,}000$ and $\log_2 \frac{1}{8}$.`]: {
    question: r`What is the value of $\log 0.001$, where no base is written?`,
    options: [r`$3$`, r`$-2$`, r`$-3$`, r`$-1{,}000$`],
    correctAnswer: 2,
    explanation: r`No base written means base 10, and $0.001 = \frac{1}{1{,}000} = 10^{-3}$, so the log is $-3$. $3$ drops the sign that a number between 0 and 1 requires. $-2$ counts only the two zeros after the decimal point, and $-1{,}000$ uses the reciprocal instead of the exponent.`,
  },
  [r`What is $\log_8 4$, and between which two consecutive integers is $\log_2 20$?`]: {
    question: r`Which of the following has the greatest value: $\log_2 30$, $\log_3 80$, $\log_4 70$, or $\log_5 26$?`,
    options: [r`$\log_2 30$`, r`$\log_3 80$`, r`$\log_4 70$`, r`$\log_5 26$`],
    correctAnswer: 0,
    explanation: r`Bracket each with powers of its base: $16 < 30 < 32$ puts $\log_2 30$ between 4 and 5, while $27 < 80 < 81$ puts $\log_3 80$ between 3 and 4. $64 < 70 < 256$ puts $\log_4 70$ between 3 and 4, and $25 < 26 < 125$ puts $\log_5 26$ between 2 and 3. $\log_3 80$ has the largest number inside, but a log measures the exponent, not the size of the number.`,
  },
  [r`If $\log_5 x = 3$, what is $x$? If $\log_x 49 = 2$, what is $x$?`]: {
    question: r`If $\log_7 m = 2$ and $\log_k 16 = 4$, with $k > 0$, what is the value of $m + k$?`,
    options: [r`$18$`, r`$130$`, r`$53$`, r`$51$`],
    correctAnswer: 3,
    explanation: r`In exponential form, $m = 7^2 = 49$ and $k^4 = 16$, so $k = 2$; the sum is $51$. $18$ multiplies each base by its exponent ($14 + 4$). $130$ switches the base and exponent for $m$ ($2^7 = 128$), and $53$ solves $k^2 = 16$ instead of $k^4 = 16$.`,
  },
  [r`State the product, quotient and power rules for logs. Find $\log_2 48 - \log_2 3$ and write $2\log a + \log b - \log c$ as one log.`]: {
    question: r`For positive $x$, $y$, and $z$, which single logarithm is equal to $3\log x - \log y + \log z$?`,
    options: [r`$\log \frac{3xz}{y}$`, r`$\log \frac{x^3z}{y}$`, r`$\log \frac{x^3}{yz}$`, r`$\log(x^3 - y + z)$`],
    correctAnswer: 1,
    explanation: r`Move the coefficient up as a power first, $3\log x = \log x^3$; then a plus multiplies and a minus divides: $\log \frac{x^3z}{y}$. $\log \frac{3xz}{y}$ leaves the 3 as a factor instead of an exponent, and $\log \frac{x^3}{yz}$ divides by $z$ although it is added. $\log(x^3 - y + z)$ keeps the plus and minus inside the log, which no rule allows.`,
  },
  [r`If $\log_b 2 = p$ and $\log_b 5 = q$, how do you write $\log_b 50$ in terms of $p$ and $q$?`]: {
    question: r`Given that $\log_b 3 = m$ and $\log_b 5 = n$, the logarithm $\log_b \frac{9}{5}$ can be written how in terms of $m$ and $n$?`,
    options: [r`$\frac{2m}{n}$`, r`$m^2 - n$`, r`$2m + n$`, r`$2m - n$`],
    correctAnswer: 3,
    explanation: r`Write $\frac{9}{5}$ with 3 and 5 only: $\frac{3^2}{5}$. The quotient rule subtracts and the power rule brings down the 2, giving $2\log_b 3 - \log_b 5 = 2m - n$. $\frac{2m}{n}$ divides the logs instead of subtracting, $m^2 - n$ squares the log instead of doubling it, and $2m + n$ adds for a quotient.`,
  },
  [r`Which of these are log rules: $\log(M + N) = \log M + \log N$, $(\log M)(\log N) = \log(MN)$, $\frac{\log M}{\log N} = \log \frac{M}{N}$?`]: {
    question: r`Using $\log_2 4 = 2$, $\log_2 8 = 3$, $\log_2 16 = 4$, and $\log_2 64 = 6$ to check, which of the following equations is true?`,
    options: [
      r`$\log_2(8 + 8) = \log_2 8 + \log_2 8$`,
      r`$(\log_2 8)(\log_2 4) = \log_2 32$`,
      r`$\log_2(8 \cdot 8) = \log_2 8 + \log_2 8$`,
      r`$\frac{\log_2 64}{\log_2 4} = \log_2 16$`,
    ],
    correctAnswer: 2,
    explanation: r`The product rule splits a product inside one log: $\log_2 64 = 6$ and $3 + 3 = 6$. A sum inside a log does not split: $\log_2 16 = 4$, not 6. A product of two logs is not the log of a product ($3 \cdot 2 = 6$, but $\log_2 32 = 5$), and a quotient of two logs is not the log of a quotient ($6 \div 2 = 3$, but $\log_2 16 = 4$).`,
  },
  [r`Solve $\log_6 x + \log_6(x - 5) = 2$. What are the four steps, and which root do you reject?`]: {
    question: r`Find every real number that makes the equation $\log_3(x^2 - 8x) = 2$ true.`,
    options: [r`$\{-1, 9\}$`, r`$\{9\}$ only`, r`$\{-1\}$ only`, r`$\{-9, 1\}$`],
    correctAnswer: 0,
    explanation: r`In exponential form, $x^2 - 8x = 9$, so $(x - 9)(x + 1) = 0$ and $x = 9$ or $x = -1$. The check is on the number inside the log, not on $x$: at $x = -1$ it is $1 + 8 = 9$, which is positive, so both solutions stand. $\{9\}$ only rejects $-1$ just for being negative, $\{-1\}$ only drops the other root, and $\{-9, 1\}$ flips both signs when factoring.`,
  },
  [r`An investment is worth $1{,}000(1.05)^t$ dollars after $t$ years. Which expression gives the time when it is worth 2,000 dollars?`]: {
    question: r`To the nearest hundredth, what value of $x$ satisfies $3 \cdot 5^x = 120$?`,
    options: [r`$2.97$`, r`$2.29$`, r`$1.77$`, r`$0.44$`],
    correctAnswer: 1,
    explanation: r`Divide first: $5^x = 40$, so $x = \log_5 40 = \frac{\log 40}{\log 5} \approx \frac{1.602}{0.699} \approx 2.29$. $2.97$ skips the division and computes $\frac{\log 120}{\log 5}$. $1.77$ multiplies $3 \cdot 5$ into a base of 15, and $0.44$ flips the change-of-base fraction.`,
  },
}
