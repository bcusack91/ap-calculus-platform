import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-exponential-functions-advanced`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Model gives a rate per k time-units, question asks the rate per 1 unit`]: {
    question: r`The number of subscribers to a newsletter is modeled by $S(t) = 500(1.21)^{t/2}$, where $t$ is the number of years after launch. According to the model, by what percent does the number of subscribers grow each year?`,
    options: [r`$21\%$`, r`$10\%$`, r`$10.5\%$`, r`$46.41\%$`],
    correctAnswer: 1,
    explanation: r`Rewrite the model as $500\left[(1.21)^{1/2}\right]^{t}$. Since $\sqrt{1.21} = 1.1$, the yearly growth is $10\%$. $21\%$ is the growth over two years, $10.5\%$ halves it as if growth were linear, and $46.41\%$ comes from squaring $1.21$, the conversion run backward.`,
  },
  [r`Decay question answered with the percent remaining (e.g. 64% instead of 36%)`]: {
    question: r`A bicycle tire loses $10\%$ of its air pressure each week. By what percent has the pressure decreased after $2$ weeks?`,
    options: [r`$19\%$`, r`$21\%$`, r`$20\%$`, r`$81\%$`],
    correctAnswer: 0,
    explanation: r`The share remaining is $(0.9)^{2} = 0.81$, so the decrease is $1 - 0.81 = 0.19$, or $19\%$. $81\%$ is the share that remains. $20\%$ is the linear figure $2 \times 10$, and $21\%$ comes from the growth factor $(1.1)^{2}$.`,
  },
  [r`Monthly percent change stacked linearly to get an annual percent`]: {
    question: r`A club's membership grows $2\%$ each month. Given that $(1.02)^{12} \approx 1.268$, by about what percent does the membership grow in one year?`,
    options: [r`$24\%$`, r`$2\%$`, r`$126.8\%$`, r`$26.8\%$`],
    correctAnswer: 3,
    explanation: r`Twelve monthly factors multiply to $(1.02)^{12} \approx 1.268$, which is growth of $26.8\%$. $24\%$ is $12 \times 2$, the linear figure, and compound growth must beat it. $2\%$ is the monthly rate, and $126.8\%$ reads the factor itself as the percent growth.`,
  },
  [r`Nominal annual rate compounded monthly or quarterly`]: {
    question: r`An account pays a nominal annual interest rate of $20$ percent, compounded twice a year, so the balance is multiplied by $1.10$ every six months. By what percent does the balance grow in one year?`,
    options: [r`$21\%$`, r`$33.1\%$`, r`$20\%$`, r`$10\%$`],
    correctAnswer: 0,
    explanation: r`One year holds two compounding periods, so the factor is $(1.10)^{2} = 1.21$, growth of $21\%$. $20\%$ is the nominal rate, which ignores the interest earned on interest. $10\%$ is one period's growth, and $33.1\%$ compounds three periods instead of two.`,
  },
  [r`Doubling problem: 'when was the dish a quarter (or half) full?'`]: {
    question: r`A patch of mold on a wall doubles in area every day and covers the whole wall on day $12$. On which day did the mold cover one-quarter of the wall?`,
    options: [r`$6$`, r`$10$`, r`$11$`, r`$3$`],
    correctAnswer: 1,
    explanation: r`One-quarter is two doublings short of the whole, so it happened $2$ days earlier, on day $10$. $3$ is a quarter of the time, and $6$ is half of it, but a fraction of the time is not that fraction of the area. $11$ is the day the wall was half covered.`,
  },
  [r`Half-life back-solving: amount known at a late time, asked about an earlier time`]: {
    question: r`A radioactive tracer has a half-life of $5$ days. On day $30$ of a study, $3$ milligrams of the tracer remain. How many milligrams remained on day $20$?`,
    options: [r`$12$`, r`$192$`, r`$48$`, r`$6$`],
    correctAnswer: 0,
    explanation: r`Day $20$ is $10$ days, or $2$ half-lives, before the measurement, so the amount was $3 \times 2^{2} = 12$ milligrams. $48$ uses the $4$ half-lives that fit in the first $20$ days instead of the gap. $192$ is the amount on day $0$, and $6$ steps back only one half-life.`,
  },
  [r`Solving $2^{k} = N$ for a big $N$ such as 1024, 2048, or 4096`]: {
    question: r`A rumor is known by $3$ people, and the number of people who know it doubles every hour. After how many hours do $3{,}072$ people know the rumor?`,
    options: [r`$11$`, r`$9$`, r`$10$`, r`$1{,}024$`],
    correctAnswer: 2,
    explanation: r`Divide first: $3{,}072 \div 3 = 1{,}024 = 2^{10}$, so it takes $10$ doublings, which is $10$ hours. $1{,}024$ is the ratio, not the exponent. $9$ and $11$ come from misreading $1{,}024$ as $2^{9}$ or $2^{11}$.`,
  },
  [r`'After how many years does it FIRST exceed / drop below...' threshold questions`]: {
    question: r`A rare coin is worth $100$ dollars, and its value grows $50\%$ each year. After how many years is the coin first worth more than $400$ dollars?`,
    options: [r`$3$`, r`$5$`, r`$6$`, r`$4$`],
    correctAnswer: 3,
    explanation: r`Step by $1.5$: $150$, $225$, $337.5$, $506.25$. The value first passes $400$ after $4$ years. $3$ is the last year still below, at $337.5$. $6$ is the linear estimate, a gain of $300$ at $50$ a year, and $5$ is one year past the crossing.`,
  },
  [r`Comparing a fixed-dollar plan against a fixed-percent plan over n years`]: {
    question: r`Two apartments each rent for $1{,}000$ dollars a month. Apartment A's rent rises by a fixed $120$ dollars each year. Apartment B's rent rises by $10\%$ each year. After $2$ years, how many dollars greater is Apartment A's monthly rent than Apartment B's?`,
    options: [r`$1{,}210$`, r`$1{,}240$`, r`$30$`, r`$40$`],
    correctAnswer: 2,
    explanation: r`A: $1{,}000 + 2(120) = 1{,}240$. B: $1{,}000(1.1)^{2} = 1{,}210$. The difference is $30$ dollars. $1{,}240$ and $1{,}210$ are the two rents, the values found on the way. $40$ uses simple growth for B, $1{,}200$, in place of compounding.`,
  },
  [r`Desmos shortcut for exponential threshold problems`]: {
    question: r`A fund of $250$ dollars grows $8\%$ each year. A student graphs $y = 250(1.08)^{x}$ and $y = 400$ in a graphing calculator and sees that the graphs cross at about $x = 6.1$. After how many whole years is the fund first worth more than $400$ dollars?`,
    options: [r`$6$`, r`$6.1$`, r`$8$`, r`$7$`],
    correctAnswer: 3,
    explanation: r`The crossing at $x \approx 6.1$ means the fund is still below $400$ at year $6$ and above it at year $7$, so the first whole year is $7$. $6$ rounds the crossing down to a year that is still short. $6.1$ is not a whole number of years, and $8$ is one year past the first crossing.`,
  },
  [r`Rebasing to a LONGER unit: the factor is $1.02$ per month. What is the factor per year?`]: {
    question: r`The length of a vine is multiplied by $1.1$ each week. The length is rewritten as $L = L_{0} \cdot b^{p}$, where $L_{0}$ is the starting length and $p$ is the number of three-week periods. What is the value of $b$?`,
    options: [r`$1.032$`, r`$1.3$`, r`$3.3$`, r`$1.331$`],
    correctAnswer: 3,
    explanation: r`One period holds three weekly steps, so $b = (1.1)^{3} = 1.331$. $1.3$ adds three $10\%$ steps without compounding. $1.032$ is the cube root of $1.1$, a root where a power was needed, and $3.3$ multiplies the factor by $3$.`,
  },
  [r`Write the exponent: a quantity rises $6\%$ every $5$ years. What is the exponent after $t$ years?`]: {
    question: r`The coral cover on a reef is $300$ square meters and falls $12\%$ every $3$ years. Which expression gives the coral cover, in square meters, after $t$ years?`,
    options: [r`$300(0.88)^{3t}$`, r`$300(0.88)^{t/3}$`, r`$300(0.12)^{t/3}$`, r`$300(0.96)^{t}$`],
    correctAnswer: 1,
    explanation: r`The exponent counts three-year periods, and $t$ years hold $\frac{t}{3}$ of them; $t = 3$ gives exactly one factor of $0.88$. The exponent $3t$ inverts the conversion. $300(0.96)^{t}$ divides the percent by $3$, a different model, and $0.12$ is the share lost, not the factor.`,
  },
  [r`Exponential data in a table with entries every $2$ weeks: how do you find the percent change per WEEK?`]: {
    question: r`The number of lily pads on a pond is $100$ on day $0$, $169$ on day $2$ and about $286$ on day $4$, and the number grows exponentially. By what percent does the number of lily pads increase each day?`,
    options: [r`$34.5\%$`, r`$30\%$`, r`$69\%$`, r`$185.6\%$`],
    correctAnswer: 1,
    explanation: r`The two-day factor is $\frac{169}{100} = 1.69$, and the daily factor is $\sqrt{1.69} = 1.3$, an increase of $30\%$ a day. $69\%$ is the two-day increase read off the table. $34.5\%$ halves it, and $185.6\%$ is the increase over four days.`,
  },
  [r`The time asked is not a whole number of periods (for example $21$ minutes when the rate is per $14$ minutes)`]: {
    question: r`A culture of $30$ cells quadruples every $10$ days. How many cells does the culture contain after $15$ days?`,
    options: [r`$240$`, r`$180$`, r`$120$`, r`$300$`],
    correctAnswer: 0,
    explanation: r`Fifteen days is $1.5$ periods, and $4^{1.5} = 4\sqrt{4} = 8$, so the count is $30 \times 8 = 240$. $120$ stops after one full period. $300$ is halfway between the values at $10$ and $20$ days ($120$ and $480$), and $180$ multiplies $4$ by $1.5$.`,
  },
  [r`'The value in one year is how many times the value in an earlier year?' for $N(t) = a \cdot b^{t}$`]: {
    question: r`A library's collection is modeled by $N(t) = 7{,}300(1.1)^{t}$ books, $t$ years after the library opened. What is the value of $\frac{N(14)}{N(11)}$?`,
    options: [r`$1.331$`, r`$1.3$`, r`$3.8$`, r`$1.21$`],
    correctAnswer: 0,
    explanation: r`The ratio is $(1.1)^{14} \div (1.1)^{11} = (1.1)^{3} = 1.331$; the $7{,}300$ cancels and only the gap matters. $1.3$ is the linear figure $1 + 3(0.1)$. $1.21$ miscounts the gap as $2$ years, and $3.8$ is about $(1.1)^{14}$, the ratio to the opening value.`,
  },
  [r`A quantity is $4$ times its starting value after $10$ years. How do you find when it is $64$ times its starting value?`]: {
    question: r`The number of views of a video grows exponentially. Six hours after posting, the video has $27$ times as many views as it had when posted. How many hours after posting will it have $729$ times as many?`,
    options: [r`$162$`, r`$6$`, r`$12$`, r`$2$`],
    correctAnswer: 2,
    explanation: r`$27 = 3^{3}$, so one tripling takes $2$ hours, and $729 = 3^{6}$ needs $6$ triplings: $12$ hours. $162$ is $6 \times \frac{729}{27}$, which treats time as proportional to the multiple. $2$ is the tripling time, and $6$ is only the extra time after the first $6$ hours.`,
  },
  [r`Threshold problem where a GAP shrinks by a percent (a temperature difference, or the distance to full charge)`]: {
    question: r`A download is $20\%$ complete. The portion that remains to be downloaded shrinks by half every $5$ minutes. After how many minutes is the download first more than $85\%$ complete?`,
    options: [r`$20$`, r`$15$`, r`$3$`, r`$10$`],
    correctAnswer: 1,
    explanation: r`The remaining portion is the exponential quantity: it starts at $80$ points and must fall below $15$. Halving gives $40$, $20$, $10$, which takes $3$ periods, or $15$ minutes. $10$ minutes leaves $20$ points, not yet enough. $3$ is the number of periods, and $20$ comes from growing the completed share itself by $50\%$ each period.`,
  },
  [r`Fixed-amount model against percent model: 'in which year does one FIRST exceed the other?'`]: {
    question: r`Shop A sells $100$ items this year and sells $30$ more each year than the year before. Shop B sells $20$ items this year, and its sales double each year. Counting this year as year $0$, in which year do Shop B's sales first exceed Shop A's?`,
    options: [r`$2$`, r`$3$`, r`$4$`, r`$5$`],
    correctAnswer: 2,
    explanation: r`In year $3$, A sells $190$ and B sells $160$, still behind. In year $4$, A sells $220$ and B sells $320$, so year $4$ is the first. $3$ is the near miss. $5$ starts the count at year $1$, and $2$ is the year B's yearly increase first passes $30$, which compares growth and not totals.`,
  },
  [r`A model gives the value $V(t)$. How much does the value change during the FOURTH year?`]: {
    question: r`A stamp collection is valued at $1{,}000$ dollars, and its value grows $20\%$ each year. How many dollars does the collection gain in value during the third year?`,
    options: [r`$728$`, r`$1{,}728$`, r`$288$`, r`$200$`],
    correctAnswer: 2,
    explanation: r`The third year runs from $t = 2$ to $t = 3$: the value goes from $1{,}440$ to $1{,}728$, a gain of $288$ dollars, which is $20\%$ of $1{,}440$. $200$ is the first year's gain. $1{,}728$ is the value at $t = 3$, and $728$ is the total gain over all three years.`,
  },
  [r`Total over the first several periods when each period is a fixed percent more or less than the one before`]: {
    question: r`A bakery sells $1{,}000$ loaves in the first week of a promotion. In each week after that, it sells $30\%$ fewer loaves than in the week before. How many loaves does it sell in total over the first three weeks?`,
    options: [r`$1{,}700$`, r`$490$`, r`$1{,}533$`, r`$2{,}190$`],
    correctAnswer: 3,
    explanation: r`The weekly sales are $1{,}000$, $700$ and $490$, which total $2{,}190$. $490$ is the third week alone, and $1{,}700$ stops after two weeks. $1{,}533$ is $700 + 490 + 343$, which applies the decrease to the first week as well and so shifts every term by one.`,
  },
}
