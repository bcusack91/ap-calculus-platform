import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-exponential-growth-decay`: one per card, keyed by the
 * card's exact front text. Moved here with the cards when the topic was cut
 * (scripts/flashcard-checks/move-checks.ts).
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Compound interest formula?`]: {
    question: r`An account opens with 900 dollars and pays 4 percent annual interest, compounded twice a year. No other deposits or withdrawals are made. What is the balance after 1 year?`,
    options: [r`936.00 dollars`, r`936.36 dollars`, r`973.44 dollars`, r`918.00 dollars`],
    correctAnswer: 1,
    explanation: r`With $n = 2$, each half-year uses the rate $\frac{0.04}{2} = 0.02$, and there are $2$ periods: $900(1.02)^{2} = 900(1.0404) = 936.36$ dollars. The value 936.00 applies 4 percent once, 973.44 applies the full 4 percent twice, and 918.00 applies the 2 percent only once.`,
  },
  [r`Exponential growth/decay formula?`]: {
    question: r`A town has $5{,}000$ residents, and its population falls by $4$ percent each year. Which function gives the population $t$ years from now?`,
    options: [
      r`$P(t) = 5000(0.96)^{t}$`,
      r`$P(t) = 5000(0.04)^{t}$`,
      r`$P(t) = 5000(1.04)^{t}$`,
      r`$P(t) = 5000(0.60)^{t}$`,
    ],
    correctAnswer: 0,
    explanation: r`Decay uses the base $1 - r$ with the rate as a decimal: $1 - 0.04 = 0.96$, and the starting amount $5000$ goes in front. A base of $0.04$ keeps only 4 percent each year, $1.04$ is growth of 4 percent, and $0.60$ comes from writing 4 percent as $0.4$.`,
  },
  [r`2,000 dollars is invested at 6% annual interest, compounded monthly. Which expression gives its value after 5 years?`]: {
    question: r`A deposit of 4,000 dollars earns 3 percent annual interest, compounded quarterly (4 times a year). Which expression gives the value of the deposit, in dollars, after 6 years?`,
    options: [
      r`$4000\left(1 + \frac{0.03}{4}\right)^{6}$`,
      r`$4000\left(1 + 0.03\right)^{4 \cdot 6}$`,
      r`$4000\left(1 + \frac{0.03}{4}\right)^{4 \cdot 6}$`,
      r`$4000\left(1 + \frac{0.03}{6}\right)^{4 \cdot 6}$`,
    ],
    correctAnswer: 2,
    explanation: r`Divide the annual rate by the 4 periods per year and multiply the 6 years by 4: the quarterly rate $\frac{0.03}{4}$ is applied $24$ times. An exponent of $6$ applies the quarterly rate only 6 times, the base $1 + 0.03$ applies the full annual rate every quarter, and $\frac{0.03}{6}$ divides the rate by the years instead of the periods per year.`,
  },
  [r`How do you write a model for a quantity that doubles every $k$ hours?`]: {
    question: r`The number of cells in a dish is modeled by $P(t) = 150 \cdot 2^{t/6}$, where $t$ is the number of hours since the dish was prepared. Which statement about the model is true?`,
    options: [
      r`The count doubles every $6$ hours and is $1{,}200$ after $18$ hours`,
      r`The count doubles every $6$ hours and is $900$ after $18$ hours`,
      r`The count doubles every hour and is $1{,}200$ after $3$ hours`,
      r`The count doubles $6$ times an hour and is $1{,}200$ after $3$ hours`,
    ],
    correctAnswer: 0,
    explanation: r`The exponent $\frac{t}{6}$ counts doubling periods, so one doubling takes $6$ hours, and $18$ hours is $3$ doublings: $150 \cdot 2^{3} = 1{,}200$. The value $900$ multiplies $150 \cdot 2 \cdot 3$ instead of doubling three times. Doubling every hour, or $6$ times an hour, would need the exponent $t$ or $6t$, not $\frac{t}{6}$.`,
  },
  [r`In $V(t) = 30000(0.82)^{t}$, where $t$ is in years, by what percent does the value decrease each year?`]: {
    question: r`The mass of a compound in a sample is modeled by $M(t) = 450(0.94)^{t}$ milligrams, where $t$ is the number of days since the sample was made. By what percent does the mass decrease each day?`,
    options: [r`$94\%$`, r`$0.06\%$`, r`$0.94\%$`, r`$6\%$`],
    correctAnswer: 3,
    explanation: r`The factor $0.94$ is the part kept each day, so the part lost is $1 - 0.94 = 0.06$, which is $6\%$. The value $94\%$ is the percent kept, $0.06\%$ forgets to convert the decimal $0.06$ to a percent, and $0.94\%$ reads the factor itself as a percent.`,
  },
  [r`How do you turn 'increases by 7% each month' into a growth factor, and what are the planted wrong bases?`]: {
    question: r`A seedling is $20$ centimeters tall, and its height increases by $3\%$ each week. Which function gives its height, in centimeters, after $x$ weeks?`,
    options: [
      r`$h(x) = 20(3)^{x}$`,
      r`$h(x) = 20(1.03)^{x}$`,
      r`$h(x) = 20(1.3)^{x}$`,
      r`$h(x) = 20(0.03)^{x}$`,
    ],
    correctAnswer: 1,
    explanation: r`Write the rate as a decimal and add it to $1$: $1 + 0.03 = 1.03$. A base of $3$ uses the percent as a whole number and triples the height each week, $1.3$ is a $30\%$ increase, and $0.03$ would shrink the height to $3\%$ of itself each week.`,
  },
  ["What are the growth factor and the decay factor for a percent change each period?"]: {
    question: "A club has $400$ members, and the membership falls by $25\\%$ each year. How many members does the club have after $2$ years?",
    options: ["$200$", "$25$", "$225$", "$625$"],
    correctAnswer: 2,
    explanation: "A $25\\%$ loss is a factor of $0.75$ each year, so $400(0.75)^{2} = 400 \\cdot \\frac{9}{16} = 225$. The value $200$ subtracts $100$ members twice as if the loss were linear, $25$ uses $0.25$ as the factor, and $625$ uses the growth factor $1.25$.",
  },
  ["A quantity doubles every $k$ hours, or has a half-life of $k$ years. How do you find the amount after time $t$?"]: {
    question: "A medicine has a half-life of $6$ hours in the body. If $240$ milligrams are present now, how many milligrams remain after $18$ hours?",
    options: ["$80$", "$40$", "$120$", "$30$"],
    correctAnswer: 3,
    explanation: "There are $18 \\div 6 = 3$ half-lives, so the amount is $240\\left(\\frac{1}{2}\\right)^{3} = 30$. The value $80$ divides by the number of half-lives, $40$ divides by the half-life of $6$, and $120$ halves the amount only once.",
  },
  [r`A substance has a half-life of $10$ years. How do you find how much of $400$ grams remains after $30$ years?`]: {
    question: r`An isotope has a half-life of $4$ years. A sample of it has decayed for $12$ years, and $25$ grams of the isotope remain. How many grams of the isotope were in the sample at the start?`,
    options: [r`$200$`, r`$75$`, r`$100$`, r`$150$`],
    correctAnswer: 0,
    explanation: r`There are $12 \div 4 = 3$ half-lives, so the starting amount was halved three times: $25 \cdot 2^{3} = 200$ grams ($200 \to 100 \to 50 \to 25$). The value $75$ multiplies by the $3$ half-lives, $100$ multiplies by the half-life of $4$, and $150$ multiplies $25 \cdot 2 \cdot 3$ instead of doubling three times.`,
  },
  [r`A model is $V = 500(1.12)^{t}$ with $t$ in years. How do you write it with $m$ in months?`]: {
    question: r`A city's population is modeled by $P = 2000(1.3)^{d}$, where $d$ is the number of decades since 1950. Which equation gives the same model with $y$, the number of years since 1950?`,
    options: [
      r`$P = 2000(1.3)^{10y}$`,
      r`$P = 2000(1.03)^{y}$`,
      r`$P = 2000(1.3)^{y/10}$`,
      r`$P = 2000(0.13)^{y}$`,
    ],
    correctAnswer: 2,
    explanation: r`A decade is $10$ years, so $d = \frac{y}{10}$ and the model becomes $2000(1.3)^{y/10}$. The exponent $10y$ converts the wrong way and grows far too fast. The base $1.03$ divides the $30\%$ by $10$, but $1.03^{10}$ is about $1.34$, not $1.3$; and $0.13$ divides the factor itself by $10$, which would be decay.`,
  },
  [r`What is the difference between simple interest and compound interest?`]: {
    question: r`Account X and Account Y each start with 800 dollars and earn 10 percent interest per year. Account X earns simple interest, and Account Y earns interest compounded once a year. What are the balances after 2 years?`,
    options: [
      r`X: 968 dollars; Y: 960 dollars`,
      r`X: 960 dollars; Y: 968 dollars`,
      r`X: 960 dollars; Y: 960 dollars`,
      r`X: 880 dollars; Y: 968 dollars`,
    ],
    correctAnswer: 1,
    explanation: r`Simple interest adds the same 80 dollars each year: $800 + 2(80) = 960$. Compound interest multiplies by $1.10$ each year: $800(1.10)^{2} = 968$. Swapping the two balances mixes up the two kinds of interest, 960 for both ignores the interest earned on the first year's interest, and 880 for X counts only one year of simple interest.`,
  },
}
