import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-exponentials-logarithms-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`In $y = a \cdot b^t$, what is the factor $b$ for a 6% increase and for a 6% decrease each period? What does $y = 800(0.9)^t$ say about the change each period?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A stock's price falls 2.5% each trading day. In a model $y = a \cdot b^t$ with $t$ in trading days, what is the value of $b$?`,
        options: [r`$0.975$`, r`$0.75$`, r`$1.025$`, r`$0.025$`],
        correctAnswer: 0,
        explanation: r`A decrease uses $b = 1 - r$ with the rate as a decimal: $1 - 0.025 = 0.975$. $0.75$ writes 2.5% as 0.25, a 25% loss. $1.025$ is the factor for a 2.5% increase, and $0.025$ uses the rate itself, which would keep only 2.5% of the price each day.`,
      },
      {
        question: r`An online savings account grows 0.8% each month. Which growth factor belongs in its monthly model $y = a \cdot b^t$?`,
        options: [r`$1.08$`, r`$1.008$`, r`$0.008$`, r`$1.8$`],
        correctAnswer: 1,
        explanation: r`As a decimal, 0.8% is 0.008, and growth uses $1 + r$, so the factor is $1.008$. $1.08$ treats 0.8% as 8%, and $1.8$ treats it as 80%. $0.008$ is the rate alone, which would shrink the balance to almost nothing each month.`,
      },
      {
        question: r`Two models start from the same amount: $A = 500(1.07)^t$ and $B = 500(0.93)^t$. Which statement about them is true?`,
        options: [
          r`A grows 107% and B shrinks 93% each period.`,
          r`A grows 7% and B shrinks 93% each period.`,
          r`A grows 7% and B shrinks 7% each period.`,
          r`A grows 0.07% and B shrinks 0.07% each period.`,
        ],
        correctAnswer: 2,
        explanation: r`A factor of $1.07 = 1 + 0.07$ is 7% growth, and $0.93 = 1 - 0.07$ is a 7% decrease, since 93% is what is kept. Reading 0.93 as the loss gives the 93% shrink, and 107% reads the whole factor as the rate. 0.07% forgets that 0.07 is already a decimal for 7%.`,
      },
      {
        question: r`A quantity modeled by $y = a \cdot b^t$ equals 200 at $t = 0$ and 230 at $t = 1$. What are $b$ and the percent change each period?`,
        options: [r`$b = 0.15$, a 15% increase`, r`$b = 1.30$, a 30% increase`, r`$b = 115$, a 15% increase`, r`$b = 1.15$, a 15% increase`],
        correctAnswer: 3,
        explanation: r`The factor is the ratio of consecutive values: $b = \frac{230}{200} = 1.15$, which is $1 + 0.15$, a 15% increase. $b = 0.15$ uses the rate as the factor, and $b = 115$ forgets to write 115% as a decimal. $b = 1.30$ comes from the difference 30 instead of the ratio.`,
      },
      {
        question: r`The number of trees in a forest is multiplied by 1.4 every decade. By what percent does the number of trees grow each decade?`,
        options: [r`40%`, r`1.4%`, r`140%`, r`14%`],
        correctAnswer: 0,
        explanation: r`A factor of $1.4 = 1 + 0.40$ means growth of 40% each decade. 140% reads the whole factor as the increase, when it is the new total as a percent of the old. 1.4% and 14% misplace the decimal in the 0.4.`,
      },
      {
        question: r`A town's population is modeled by $P = a(1.04)^t$, with $t$ in years. If the population after 1 year is 5,200, what is $a$?`,
        options: [r`5,408`, r`4,992`, r`5,000`, r`5,200`],
        correctAnswer: 2,
        explanation: r`$a$ is the value at $t = 0$, and one year of growth multiplies it by 1.04, so $a = \frac{5{,}200}{1.04} = 5{,}000$. 5,408 multiplies by 1.04 instead of dividing, and 4,992 subtracts 4% of 5,200. 5,200 is the value after 1 year, not the starting value.`,
      },
    ],
  },
  [r`A car bought for 20,000 dollars loses 15% of its value each year. How do you find its value after 3 years, and what is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A tablet loses 25% of its value each year. After 2 years, what percent of its original value is left?`,
        options: [r`50%`, r`56.25%`, r`6.25%`, r`43.75%`],
        correctAnswer: 1,
        explanation: r`Each year keeps 75% of the value, so after 2 years $0.75^2 = 0.5625$, or 56.25%, is left. 50% takes $2 \times 25\%$ off the original, ignoring that the second loss comes from a smaller value. 6.25% squares the rate, $0.25^2$, and 43.75% is the percent lost, not the percent left.`,
      },
      {
        question: r`An account grows 10% each year with no deposits or withdrawals. By what total percent has it grown after 3 years?`,
        options: [r`30%`, r`21%`, r`33.1%`, r`133.1%`],
        correctAnswer: 2,
        explanation: r`Three years of growth multiply the balance by $1.1^3 = 1.331$, which is 33.1% more than the start. 30% adds $3 \times 10\%$, ignoring the interest on earlier interest. 21% is the growth after only 2 years, and 133.1% is the new balance as a percent of the start, not the growth.`,
      },
      {
        question: r`After 2 years of 20% yearly growth, a coin collection is worth 7,200 dollars. What was it worth at the start?`,
        options: [r`4,320 dollars`, r`4,608 dollars`, r`5,143 dollars`, r`5,000 dollars`],
        correctAnswer: 3,
        explanation: r`The value was multiplied by $1.2^2 = 1.44$, so the start was $\frac{7{,}200}{1.44} = 5{,}000$ dollars. 5,143 dollars divides by 1.4, treating the growth as $2 \times 20\% = 40\%$. 4,320 dollars subtracts 40%, and 4,608 dollars applies a 20% decrease twice, which does not undo 20% growth.`,
      },
      {
        question: r`A truck worth 40,000 dollars loses 10% of its value each year. How many dollars of value does it lose during the second year?`,
        options: [r`3,600`, r`4,000`, r`7,600`, r`32,400`],
        correctAnswer: 0,
        explanation: r`After the first year the truck is worth $40{,}000(0.9) = 36{,}000$ dollars, and the second year's 10% is taken from that: $3{,}600$ dollars. 4,000 takes 10% of the original price again. 7,600 is the total lost over both years, and 32,400 is the value left after 2 years.`,
      },
      {
        question: r`A herd of 1,000 animals grows 50% each year. After 2 years, how many more animals is that than adding 50% of the original herd each year?`,
        options: [r`0`, r`250`, r`2,250`, r`1,250`],
        correctAnswer: 1,
        explanation: r`Exponential growth gives $1{,}000(1.5)^2 = 2{,}250$ animals, while adding 500 each year gives 2,000, a difference of 250. 0 assumes the two methods agree, which is true only for the first year. 2,250 is the exponential herd itself, and 1,250 is its growth from the start.`,
      },
      {
        question: r`A stock rises 20% in one year and then falls 20% the next year. What is its overall change over the two years?`,
        options: [r`no change`, r`a 4% gain`, r`a 96% loss`, r`a 4% loss`],
        correctAnswer: 3,
        explanation: r`Multiply the factors: $1.2 \times 0.8 = 0.96$, so the stock keeps 96% of its value, a 4% loss. "No change" adds the percents, $+20\% - 20\%$, but the 20% loss is taken from a larger value. A 96% loss reads the factor 0.96 as the loss, and a 4% gain has the sign wrong.`,
      },
    ],
  },
  [r`In $A = P\left(1 + \frac{r}{n}\right)^{nt}$, what are the factor and the exponent for 6% annual interest compounded monthly for 2 years?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Ana deposits 800 dollars at 6% annual interest compounded monthly. What is her balance after 1 year, to the nearest cent?`,
        options: [r`848.00 dollars`, r`804.00 dollars`, r`849.34 dollars`, r`1,609.76 dollars`],
        correctAnswer: 2,
        explanation: r`Monthly means the factor $1 + \frac{0.06}{12} = 1.005$ applied $12 \cdot 1 = 12$ times: $800(1.005)^{12} \approx 849.34$ dollars. 848.00 dollars compounds once a year. 804.00 dollars splits the rate but applies it only once, and 1,609.76 dollars uses $1.06$ twelve times without splitting the rate.`,
      },
      {
        question: r`A credit card charges 18% annual interest compounded monthly. What percent interest is added to the balance each month?`,
        options: [r`18%`, r`0.15%`, r`1.8%`, r`1.5%`],
        correctAnswer: 3,
        explanation: r`The monthly rate is $\frac{r}{n} = \frac{18\%}{12} = 1.5\%$. 18% does not split the annual rate at all. 1.8% divides by 10 instead of by 12, and 0.15% misplaces the decimal point in $18 \div 12$.`,
      },
      {
        question: r`A balance is given by $A = 3{,}000(1.0075)^{12t}$, where $t$ is in years. What annual rate and compounding schedule does it describe?`,
        options: [r`9%, compounded monthly`, r`0.75%, compounded monthly`, r`7.5%, compounded monthly`, r`0.75%, compounded yearly`],
        correctAnswer: 0,
        explanation: r`The exponent $12t$ means $n = 12$, so interest is compounded monthly, and the monthly rate is $0.0075$. The annual rate is $12 \times 0.0075 = 0.09$, or 9%. 0.75% is the monthly rate, not the annual rate, and 7.5% misreads 0.0075; "compounded yearly" ignores the 12 in the exponent.`,
      },
      {
        question: r`Interest at 8% a year is compounded quarterly. How many compounding periods are in 5 years and 6 months?`,
        options: [r`$20$`, r`$22$`, r`$26$`, r`$5.5$`],
        correctAnswer: 1,
        explanation: r`The exponent is $nt$ with $n = 4$ and $t = 5.5$ years, so $4 \times 5.5 = 22$ periods. $20$ drops the half year, and $26$ adds the 6 months as 6 more periods instead of 2 quarters. $5.5$ is the time in years, not the number of periods.`,
      },
      {
        question: r`On 10,000 dollars for 1 year, how does 12% compounded monthly compare with 12% compounded annually?`,
        options: [
          r`Annually earns about 68 dollars more.`,
          r`Both earn exactly 1,200 dollars.`,
          r`Monthly earns about 68 dollars more.`,
          r`Monthly earns about 1,268 dollars more.`,
        ],
        correctAnswer: 2,
        explanation: r`Monthly gives $10{,}000(1.01)^{12} \approx 11{,}268.25$ dollars and annually gives $10{,}000(1.12) = 11{,}200$, so monthly earns about 68 dollars more. Interest added more often earns interest on itself sooner, so annual cannot win and the two are not equal. 1,268 dollars is the monthly plan's total interest, not the difference.`,
      },
      {
        question: r`With 4% annual interest compounded semiannually, by what factor does a balance grow over one full year?`,
        options: [r`$1.0404$`, r`$1.04$`, r`$1.0816$`, r`$1.02$`],
        correctAnswer: 0,
        explanation: r`Semiannually means $n = 2$, so each half year multiplies by $1 + \frac{0.04}{2} = 1.02$, and a full year is $1.02^2 = 1.0404$. $1.04$ is annual compounding. $1.02$ is only one half year, and $1.0816 = 1.04^2$ uses the full rate twice without splitting it.`,
      },
    ],
  },
  [r`A colony of 300 bacteria doubles every 4 hours. How many bacteria are there after 12 hours, and what is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`An isotope has a half-life of 6 months. Starting from 3,200 grams, how many grams are left after 3 years?`,
        options: [r`$400$`, r`$100$`, r`$25$`, r`$50$`],
        correctAnswer: 3,
        explanation: r`Three years is 36 months, which is $36 \div 6 = 6$ half-lives: $3{,}200 \cdot \left(\frac{1}{2}\right)^6 = \frac{3{,}200}{64} = 50$ grams. $400$ counts 3 half-lives, one per year, without converting to months. $100$ counts 5 half-lives and $25$ counts 7.`,
      },
      {
        question: r`An investment triples in value every 8 years. If it is worth 1,500 dollars now, what will it be worth in 24 years?`,
        options: [r`40,500 dollars`, r`13,500 dollars`, r`12,000 dollars`, r`121,500 dollars`],
        correctAnswer: 0,
        explanation: r`In 24 years there are $24 \div 8 = 3$ triplings, so the value is $1{,}500 \cdot 3^3 = 1{,}500 \cdot 27 = 40{,}500$ dollars. 13,500 dollars multiplies by $3 \cdot 3 = 9$ instead of $3^3$. 12,000 dollars doubles instead of tripling, and 121,500 dollars counts 4 triplings.`,
      },
      {
        question: r`A culture of 400 cells doubles every 6 hours. To the nearest whole cell, how many cells are there after 3 hours?`,
        options: [r`$600$`, r`$566$`, r`$800$`, r`$1{,}600$`],
        correctAnswer: 1,
        explanation: r`Three hours is $\frac{3}{6} = \frac{1}{2}$ of a doubling period, so the count is $400 \cdot 2^{1/2} \approx 400(1.414) \approx 566$. $600$ adds half of the doubling's increase, as if growth were linear. $800$ is a full doubling, and $1{,}600$ flips the fraction to $\frac{6}{3} = 2$ doublings.`,
      },
      {
        question: r`Colony A starts with 100 cells and doubles every 2 hours. Colony B starts with 800 cells and doubles every 4 hours. After 16 hours, which colony is larger, and by how much?`,
        options: [r`B, by 12,800 cells`, r`A, by 6,400 cells`, r`A, by 12,800 cells`, r`They are equal.`],
        correctAnswer: 2,
        explanation: r`A doubles $16 \div 2 = 8$ times, reaching $100 \cdot 2^8 = 25{,}600$, while B doubles $16 \div 4 = 4$ times, reaching $800 \cdot 2^4 = 12{,}800$, so A leads by 12,800. The colonies are equal, at 6,400 each, only at 12 hours. Picking B trusts its larger start, but A doubles twice as often.`,
      },
      {
        question: r`A drug has a half-life of 3 hours. What fraction of a dose is still in the body after 15 hours?`,
        options: [r`$\frac{1}{5}$`, r`$\frac{1}{16}$`, r`$\frac{1}{10}$`, r`$\frac{1}{32}$`],
        correctAnswer: 3,
        explanation: r`Fifteen hours is $15 \div 3 = 5$ half-lives, so the fraction left is $\left(\frac{1}{2}\right)^5 = \frac{1}{32}$. $\frac{1}{5}$ divides by the number of half-lives instead of halving that many times. $\frac{1}{10}$ multiplies $2 \cdot 5$, and $\frac{1}{16}$ counts only 4 halvings.`,
      },
      {
        question: r`A video's view count doubles every 3 days. It has 2,000 views today. How many views will it have 3 weeks from today?`,
        options: [r`28,000`, r`256,000`, r`16,000`, r`128,000`],
        correctAnswer: 1,
        explanation: r`Three weeks is 21 days, which is $21 \div 3 = 7$ doublings: $2{,}000 \cdot 2^7 = 2{,}000 \cdot 128 = 256{,}000$. 28,000 multiplies $2{,}000 \cdot 2 \cdot 7$ instead of using $2^7$. 16,000 counts one doubling per week, and 128,000 counts only 6 doublings.`,
      },
    ],
  },
  [r`An 80-milligram dose falls to 10 milligrams in 18 hours. How do you find the half-life?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A fossil holds one sixteenth of the carbon tracer it held when alive. If this took 22,920 years, what is the tracer's half-life?`,
        options: [r`5,730 years`, r`1,432.5 years`, r`7,640 years`, r`11,460 years`],
        correctAnswer: 0,
        explanation: r`One sixteenth is $\left(\frac{1}{2}\right)^4$, so 4 half-lives passed and one half-life is $22{,}920 \div 4 = 5{,}730$ years. 1,432.5 years divides by 16, the ratio, instead of by the number of halvings. 7,640 years counts 3 halvings and 11,460 years counts 2.`,
      },
      {
        question: r`A culture grows from 250 cells to 8,000 cells in 15 hours, doubling at a steady rate. What is the doubling time?`,
        options: [r`5 hours`, r`3 hours`, r`3.75 hours`, r`0.47 hours`],
        correctAnswer: 1,
        explanation: r`Divide final by start: $\frac{8{,}000}{250} = 32 = 2^5$, so there were 5 doublings in 15 hours, one every $15 \div 5 = 3$ hours. 5 hours is the number of doublings, not the time for one. 3.75 hours counts 4 doublings, and 0.47 hours divides 15 by the ratio 32.`,
      },
      {
        question: r`Prices in a country double every 12 years. How many years will it take an item that costs 5 dollars now to cost 80 dollars?`,
        options: [r`$192$`, r`$36$`, r`$48$`, r`$60$`],
        correctAnswer: 2,
        explanation: r`The price must grow by a factor of $\frac{80}{5} = 16 = 2^4$, which is 4 doublings, or $4 \times 12 = 48$ years. $192$ multiplies the ratio 16 by 12 instead of first writing it as a power of 2. $36$ counts 3 doublings and $60$ counts 5.`,
      },
      {
        question: r`A deer population triples every 5 years. How many years will it take to grow from 40 deer to 1,080 deer?`,
        options: [r`$135$`, r`$45$`, r`$10$`, r`$15$`],
        correctAnswer: 3,
        explanation: r`The ratio is $\frac{1{,}080}{40} = 27 = 3^3$, so 3 triplings occur, taking $3 \times 5 = 15$ years. $135$ multiplies the ratio 27 by 5. $45$ divides 27 by 3 to get 9 periods, and $10$ counts only 2 triplings.`,
      },
      {
        question: r`In a pond study, a pesticide breaks down with a half-life of 9 hours. How long until just one eighth of the sprayed amount is left?`,
        options: [r`$27$`, r`$72$`, r`$36$`, r`$18$`],
        correctAnswer: 0,
        explanation: r`One eighth is $\left(\frac{1}{2}\right)^3$, so 3 half-lives must pass: $3 \times 9 = 27$ hours. $72$ multiplies 8 by 9, treating the denominator as the number of half-lives. $36$ counts 4 halvings and $18$ counts 2.`,
      },
      {
        question: r`After 12 hours of doubling every 4 hours, a culture contains 2,000 cells. How many cells were there at the start?`,
        options: [r`$333$`, r`$500$`, r`$250$`, r`$125$`],
        correctAnswer: 2,
        explanation: r`Twelve hours is $12 \div 4 = 3$ doublings, a factor of $2^3 = 8$, so the start was $2{,}000 \div 8 = 250$ cells. $333$ divides by $2 \cdot 3 = 6$ instead of by $2^3$. $500$ undoes only 2 doublings, and $125$ undoes 4.`,
      },
    ],
  },
  [r`A table has $f(1) = 12$, $f(2) = 36$, $f(3) = 108$. Is $f$ linear or exponential, and how do you write its equation?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Each list gives the values of $y$ for $x = 0, 1, 2, 3$. Which list fits an exponential function?`,
        options: [r`2, 6, 10, 14`, r`2, 6, 18, 54`, r`2, 4, 8, 14`, r`2, 6, 12, 20`],
        correctAnswer: 1,
        explanation: r`An exponential function has a constant ratio, and 2, 6, 18, 54 multiplies by 3 each step. 2, 6, 10, 14 adds 4 each step, which is linear. 2, 4, 8, 14 doubles twice and then breaks the pattern, and 2, 6, 12, 20 has neither a constant difference nor a constant ratio.`,
      },
      {
        question: r`Readings of a growing quantity are 18 at hour 1, 27 at hour 2, and 40.5 at hour 3. If the growth is exponential, what formula gives the reading at hour $x$?`,
        options: [r`$y = 18(1.5)^x$`, r`$y = 1.5(12)^x$`, r`$y = 12(1.5)^x$`, r`$y = 9 + 9x$`],
        correctAnswer: 2,
        explanation: r`The ratio is $\frac{27}{18} = 1.5$, and the number in front is the value at hour 0, so step back once: $18 \div 1.5 = 12$, giving $y = 12(1.5)^x$. $y = 18(1.5)^x$ treats the hour-1 reading as the start and gives 27 at hour 1. $y = 1.5(12)^x$ switches the factor and the start, and $y = 9 + 9x$ fits only the first two readings.`,
      },
      {
        question: r`A table shows $f(0) = 7$, $f(1) = 11$, $f(2) = 15$, and $f(3) = 19$. Which equation fits the table?`,
        options: [r`$f(x) = 7(4)^x$`, r`$f(x) = 4 + 7x$`, r`$f(x) = 7(1.5)^x$`, r`$f(x) = 7 + 4x$`],
        correctAnswer: 3,
        explanation: r`The values go up by 4 each step, a constant difference, so $f$ is linear with start 7 and slope 4: $f(x) = 7 + 4x$. $7(4)^x$ treats the difference as a ratio, and $7(1.5)^x$ uses the first ratio $\frac{11}{7}$ rounded, which does not stay constant. $4 + 7x$ switches the start and the slope.`,
      },
      {
        question: r`An exponential pattern gives $y = 81$ at $x = 0$, $y = 54$ at $x = 1$, and $y = 36$ at $x = 2$. What is $y$ at $x = 4$?`,
        options: [r`$16$`, r`$24$`, r`$0$`, r`$18$`],
        correctAnswer: 0,
        explanation: r`The ratio is $\frac{54}{81} = \frac{2}{3}$, so $y = 36 \cdot \frac{2}{3} = 24$ at $x = 3$ and $24 \cdot \frac{2}{3} = 16$ at $x = 4$. $24$ stops one step early. $18$ and $0$ subtract 18 each step, treating the pattern as linear.`,
      },
      {
        question: r`An exponential function has $f(0) = 5$ and $f(2) = 45$. What is $f(3)$?`,
        options: [r`$65$`, r`$135$`, r`$405$`, r`$90$`],
        correctAnswer: 1,
        explanation: r`Two steps multiply by $\frac{45}{5} = 9$, so each step multiplies by 3 and $f(3) = 45 \cdot 3 = 135$. $405$ uses 9 as the ratio for a single step. $65$ adds 20 per step as if the function were linear, and $90$ doubles 45.`,
      },
      {
        question: r`Option P pays 50 dollars on day 1, 100 on day 2, 150 on day 3, and so on. Option Q pays 1 dollar on day 1 and doubles its payment each day. On which day does Q's payment first exceed P's?`,
        options: [r`day 8`, r`day 9`, r`day 11`, r`day 10`],
        correctAnswer: 3,
        explanation: r`P pays $50d$ and Q pays $2^{d - 1}$ on day $d$. On day 9, P pays 450 and Q pays 256; on day 10, P pays 500 and Q pays 512, so day 10 is first. On day 8 Q pays only 128 against 400, and day 11 is one day past the first win.`,
      },
    ],
  },
  [r`Solve $4^{x + 1} = 8^{x - 1}$. What are the steps, and where is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Rewriting both sides of $8^{2x - 1} = 16^{x}$ as powers of 2 and matching exponents gives which linear equation?`,
        options: [r`$6x - 1 = 4x$`, r`$2x + 2 = x + 4$`, r`$6x - 3 = 4x$`, r`$16x - 8 = 16x$`],
        correctAnswer: 2,
        explanation: r`With base 2, $8^{2x - 1} = 2^{3(2x - 1)} = 2^{6x - 3}$ and $16^x = 2^{4x}$, so $6x - 3 = 4x$. $6x - 1 = 4x$ multiplies only the $2x$ by 3. $2x + 2 = x + 4$ adds the new exponents instead of multiplying, and $16x - 8 = 16x$ treats the bases as multipliers.`,
      },
      {
        question: r`What value of $x$ makes $3^{4x} = 9^{x + 6}$ true?`,
        options: [r`$3$`, r`$18$`, r`$-6$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`Write $9 = 3^2$: $3^{4x} = 3^{2(x + 6)} = 3^{2x + 12}$, so $4x = 2x + 12$ and $x = 6$. $3$ comes from $4x = 2x + 6$, where the 2 was not multiplied by the 6. $18$ treats the bases as multipliers, $12x = 9x + 54$, and $-6$ is a sign slip.`,
      },
      {
        question: r`A student must solve $\frac{27^{x}}{3} = 9^{x + 1}$. What solution should the student get?`,
        options: [r`$3$`, r`$2$`, r`$5$`, r`$-3$`],
        correctAnswer: 0,
        explanation: r`With base 3 the left side is $\frac{3^{3x}}{3^1} = 3^{3x - 1}$ and the right side is $3^{2x + 2}$, so $3x - 1 = 2x + 2$ and $x = 3$. $2$ comes from $2x + 1$, with the 2 not multiplied by the 1. $5$ subtracts 3 from the exponent instead of 1, and $-3$ is a sign slip.`,
      },
      {
        question: r`If $3^{a} = 9^{b}$ and $a + b = 15$, what is the value of $a$?`,
        options: [r`$5$`, r`$10$`, r`$7.5$`, r`$11.25$`],
        correctAnswer: 1,
        explanation: r`$9^b = 3^{2b}$, so matching exponents gives $a = 2b$. Then $2b + b = 15$, so $b = 5$ and $a = 10$. $5$ is the value of $b$, $7.5$ assumes $a = b$, and $11.25$ uses $a = 3b$, reading 9 as $3 \cdot 3$ instead of $3^2$.`,
      },
      {
        question: r`Backsolving among the choices, which number works in the equation $8^{x + 1} = 4^{2x - 1}$?`,
        options: [r`$2$`, r`$-5$`, r`$5$`, r`$3$`],
        correctAnswer: 2,
        explanation: r`With base 2: $2^{3(x + 1)} = 2^{2(2x - 1)}$, so $3x + 3 = 4x - 2$ and $x = 5$. $2$ comes from $3x + 1 = 4x - 1$, multiplying only the $x$ terms. $3$ adds the new exponents instead of multiplying ($x + 4 = 2x + 1$), and $-5$ is a sign slip.`,
      },
      {
        question: r`Two quantities grow as $9^{t + 1}$ and $27^{t}$. For what value of $t$ are they equal?`,
        options: [r`$2$`, r`$1$`, r`$0.5$`, r`$-2$`],
        correctAnswer: 0,
        explanation: r`With base 3: $3^{2(t + 1)} = 3^{3t}$, so $2t + 2 = 3t$ and $t = 2$. $1$ comes from $2t + 1 = 3t$, where the 2 was not multiplied by the 1. $0.5$ treats the bases as multipliers, $9(t + 1) = 27t$, and $-2$ is a sign slip.`,
      },
    ],
  },
  [r`Solve $2^x = \frac{1}{32}$ and $25^x = 125$. What do fractions and mismatched powers do to the exponent?`]: {
    kind: 'calc',
    more: [
      {
        question: r`For what value of $x$ does $27^x$ equal 9?`,
        options: [r`$\frac{1}{3}$`, r`$\frac{3}{2}$`, r`$3$`, r`$\frac{2}{3}$`],
        correctAnswer: 3,
        explanation: r`With base 3: $3^{3x} = 3^2$, so $3x = 2$ and $x = \frac{2}{3}$. $\frac{3}{2}$ divides the exponents the wrong way. $\frac{1}{3}$ treats the base as a multiplier, $27x = 9$, and $3$ divides 27 by 9.`,
      },
      {
        question: r`Solve $\left(\frac{1}{5}\right)^{x} = 125$ for $x$.`,
        options: [r`$-3$`, r`$3$`, r`$-\frac{1}{3}$`, r`$25$`],
        correctAnswer: 0,
        explanation: r`A fraction is a negative power: $\frac{1}{5} = 5^{-1}$, so $5^{-x} = 5^3$, $-x = 3$, and $x = -3$. $3$ ignores the negative exponent hidden in $\frac{1}{5}$. $-\frac{1}{3}$ inverts the exponent, and $25$ divides 125 by 5.`,
      },
      {
        question: r`If $2^x \cdot 16 = 2^{11}$, what is $x$?`,
        options: [r`$-5$`, r`$7$`, r`$15$`, r`$\frac{11}{4}$`],
        correctAnswer: 1,
        explanation: r`Combine the product first: $16 = 2^4$, so $2^x \cdot 2^4 = 2^{x + 4} = 2^{11}$ and $x = 7$. $15$ adds 4 to 11 instead of subtracting. $-5$ subtracts 16 itself from 11, and $\frac{11}{4}$ divides by the 4 instead of subtracting it.`,
      },
      {
        question: r`What value of $x$ makes $4^x = \sqrt{2}$ true?`,
        options: [r`$\frac{1}{2}$`, r`$-\frac{1}{4}$`, r`$\frac{1}{4}$`, r`$\frac{\sqrt{2}}{4}$`],
        correctAnswer: 2,
        explanation: r`Write both sides with base 2: $4^x = 2^{2x}$ and $\sqrt{2} = 2^{1/2}$, so $2x = \frac{1}{2}$ and $x = \frac{1}{4}$. $\frac{1}{2}$ uses the exponent of $\sqrt{2}$ without matching the base 4. $-\frac{1}{4}$ treats a root as a negative power, and $\frac{\sqrt{2}}{4}$ treats the base as a multiplier.`,
      },
      {
        question: r`If $16^{x} = \frac{1}{8}$, what is $x$?`,
        options: [r`$\frac{3}{4}$`, r`$-\frac{4}{3}$`, r`$-2$`, r`$-\frac{3}{4}$`],
        correctAnswer: 3,
        explanation: r`With base 2: $16^x = 2^{4x}$ and $\frac{1}{8} = 2^{-3}$, so $4x = -3$ and $x = -\frac{3}{4}$. $\frac{3}{4}$ drops the sign that a fraction below 1 needs. $-\frac{4}{3}$ divides the wrong way, and $-2$ comes from $16 \div 8$.`,
      },
      {
        question: r`The product $3^{x} \cdot 9^{x}$ equals 81. Find the exponent $x$.`,
        options: [r`$1$`, r`$\frac{4}{3}$`, r`$\frac{2}{3}$`, r`$3$`],
        correctAnswer: 1,
        explanation: r`With base 3: $3^x \cdot 3^{2x} = 3^{3x}$ and $81 = 3^4$, so $3x = 4$ and $x = \frac{4}{3}$. $1$ writes $9^x$ as $3^{x + 2}$, adding instead of multiplying. $\frac{2}{3}$ multiplies the bases into $27^{2x}$, and $3$ treats the bases as multipliers, $27x = 81$.`,
      },
    ],
  },
  [r`What does $\log_b a = c$ mean? Evaluate $\log_2 8$, $\log 1{,}000$ and $\log_2 \frac{1}{8}$.`]: {
    kind: 'calc',
    more: [
      {
        question: r`If $c = \log_4 x$, which exponential equation must also be true?`,
        options: [r`$4^c = x$`, r`$x^c = 4$`, r`$c^4 = x$`, r`$4^x = c$`],
        correctAnswer: 0,
        explanation: r`$\log_b a = c$ means $b^c = a$: the base stays the base and the log is the exponent, so $4^c = x$. $x^c = 4$ swaps the base and the number inside. $c^4 = x$ makes the log the base, and $4^x = c$ puts the number inside the log in the exponent.`,
      },
      {
        question: r`Adding two basic log facts, what is the value of $\log_{11} 1 + \log_{11} 11$?`,
        options: [r`$0$`, r`$1$`, r`$2$`, r`$12$`],
        correctAnswer: 1,
        explanation: r`$11^0 = 1$, so $\log_{11} 1 = 0$, and $11^1 = 11$, so $\log_{11} 11 = 1$; the sum is 1. $2$ takes both logs to be 1, and $0$ takes both to be 0. $12$ adds the numbers inside instead of finding exponents.`,
      },
      {
        question: r`Which of the following logarithms has no real-number value?`,
        options: [r`$\log_2 0.5$`, r`$\log_3 1$`, r`$\log_5(-25)$`, r`$\log 0.01$`],
        correctAnswer: 2,
        explanation: r`A positive base raised to any power is positive, so no exponent gives $-25$ and $\log_5(-25)$ is undefined. $\log_2 0.5 = -1$ and $\log 0.01 = -2$: a number between 0 and 1 gives a negative log, which is allowed. $\log_3 1 = 0$, since $3^0 = 1$.`,
      },
      {
        question: r`On a scale defined by $R = \log \frac{A}{A_0}$, with base 10, one reading has $A$ equal to 1,000 times $A_0$. What is $R$ for that reading?`,
        options: [r`$-3$`, r`$30$`, r`$1{,}000$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`Here $\frac{A}{A_0} = 1{,}000 = 10^3$, so $R = \log 1{,}000 = 3$. $1{,}000$ stops at the ratio and never takes the log. $30$ multiplies the base 10 by the exponent 3, and $-3$ is the log of $\frac{1}{1{,}000}$, with the ratio flipped.`,
      },
      {
        question: r`Find the value of the base-2 logarithm of the decimal 0.25, written $\log_2 0.25$.`,
        options: [r`$-2$`, r`$2$`, r`$-\frac{1}{2}$`, r`$-4$`],
        correctAnswer: 0,
        explanation: r`$0.25 = \frac{1}{4} = 2^{-2}$, so $\log_2 0.25 = -2$. $2$ drops the sign that a number between 0 and 1 requires. $-\frac{1}{2}$ takes the reciprocal of the exponent, and $-4$ uses the 4 in $\frac{1}{4}$ as the exponent.`,
      },
      {
        question: r`Suppose $10^{k} = 0.1$ and $\log_2 m = 0$. Find the sum $k + m$.`,
        options: [r`$-1$`, r`$2$`, r`$0$`, r`$1$`],
        correctAnswer: 2,
        explanation: r`$0.1 = 10^{-1}$, so $k = -1$, and $\log_2 m = 0$ means $m = 2^0 = 1$; the sum is $0$. $-1$ takes $m = 0$, forgetting that a log of 0 means the number inside is 1. $2$ drops the sign of $k$, and $1$ makes both mistakes.`,
      },
    ],
  },
  [r`What is $\log_8 4$, and between which two consecutive integers is $\log_2 20$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Writing both numbers as powers of 2, find the exact value of $\log_{32} 8$.`,
        options: [r`$\frac{5}{3}$`, r`$\frac{3}{5}$`, r`$4$`, r`$\frac{1}{4}$`],
        correctAnswer: 1,
        explanation: r`Let $32^c = 8$. Then $2^{5c} = 2^3$, so $5c = 3$ and $c = \frac{3}{5}$. $\frac{5}{3}$ is $\log_8 32$, with the base and the number switched. $4$ divides 32 by 8 and $\frac{1}{4}$ divides 8 by 32, but a log is an exponent, not a quotient.`,
      },
      {
        question: r`Find the exact value of $\log_4 32$, a log that is not a whole number.`,
        options: [r`$\frac{2}{5}$`, r`$8$`, r`$\frac{5}{2}$`, r`$3$`],
        correctAnswer: 2,
        explanation: r`Let $4^c = 32$. With base 2, $2^{2c} = 2^5$, so $c = \frac{5}{2}$; check: $4^{2.5} = 2^5 = 32$. $\frac{2}{5}$ divides the exponents the wrong way. $8$ divides 32 by 4, and $3$ rounds up to the next whole power, $4^3 = 64$.`,
      },
      {
        question: r`Without a calculator, which pair of whole numbers brackets $\log 45{,}000$, where the base is 10?`,
        options: [r`5 and 6`, r`3 and 4`, r`45 and 46`, r`4 and 5`],
        correctAnswer: 3,
        explanation: r`Bracket with powers of 10: $10^4 = 10{,}000$ and $10^5 = 100{,}000$, so the log is between 4 and 5. "5 and 6" counts the 5 digits of 45,000 as the exponent, and "3 and 4" stops at $10^3 = 1{,}000$. "45 and 46" divides 45,000 by 1,000.`,
      },
      {
        question: r`If $3^x = 50$, the solution $x$ lies between which pair of whole numbers?`,
        options: [r`3 and 4`, r`16 and 17`, r`2 and 3`, r`7 and 8`],
        correctAnswer: 0,
        explanation: r`$x = \log_3 50$, and $3^3 = 27 < 50 < 81 = 3^4$, so $x$ is between 3 and 4. "16 and 17" divides 50 by 3. "2 and 3" stops at $3^2 = 9$, and "7 and 8" brackets $\sqrt{50}$, which is a square root, not a log.`,
      },
      {
        question: r`Bracketing with powers of 2, what is $\log_2 60$ rounded to the nearest integer?`,
        options: [r`$5$`, r`$6$`, r`$30$`, r`$7$`],
        correctAnswer: 1,
        explanation: r`$2^5 = 32$ and $2^6 = 64$, and 60 is much closer to 64, so $\log_2 60 \approx 5.9$, which rounds to 6. $5$ takes the lower end of the bracket without checking which power is closer. $30$ divides 60 by 2, and $7$ is past $2^6 = 64$.`,
      },
      {
        question: r`Which list puts $\log_2 9$, $\log_3 9$, and $\log_9 3$ in order from least to greatest?`,
        options: [
          r`$\log_2 9$, $\log_3 9$, $\log_9 3$`,
          r`$\log_3 9$, $\log_9 3$, $\log_2 9$`,
          r`$\log_9 3$, $\log_2 9$, $\log_3 9$`,
          r`$\log_9 3$, $\log_3 9$, $\log_2 9$`,
        ],
        correctAnswer: 3,
        explanation: r`$\log_9 3 = \frac{1}{2}$ because $9^{1/2} = 3$, and $\log_3 9 = 2$. Since $8 < 9 < 16$, $\log_2 9$ is between 3 and 4, so the order is $\log_9 3$, $\log_3 9$, $\log_2 9$. The other lists either reverse the order or rank $\log_3 9$ above $\log_2 9$, but a smaller base needs a larger exponent to reach 9.`,
      },
    ],
  },
  [r`If $\log_5 x = 3$, what is $x$? If $\log_x 49 = 2$, what is $x$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Change $\log_2 x = -3$ into exponential form and solve. What is $x$?`,
        options: [r`$-8$`, r`$-6$`, r`$\frac{1}{8}$`, r`$\frac{1}{9}$`],
        correctAnswer: 2,
        explanation: r`In exponential form, $x = 2^{-3} = \frac{1}{8}$. $-8$ treats the negative exponent as making the number negative, and $-6$ multiplies the base by the exponent. $\frac{1}{9}$ is $3^{-2}$, with the base and the exponent switched.`,
      },
      {
        question: r`For a positive base $x$, $\log_x \frac{1}{16} = -2$. What is the base $x$?`,
        options: [r`$-4$`, r`$8$`, r`$\frac{1}{4}$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`In exponential form, $x^{-2} = \frac{1}{16}$, so $x^2 = 16$ and, since a base is positive, $x = 4$. $-4$ also squares to 16 but cannot be a base. $8$ divides 16 by 2, and $\frac{1}{4}$ solves $x^2 = \frac{1}{16}$, ignoring the negative exponent.`,
      },
      {
        question: r`What number $x$ has a base-9 logarithm equal to $\frac{1}{2}$?`,
        options: [r`$3$`, r`$4.5$`, r`$81$`, r`$\frac{1}{512}$`],
        correctAnswer: 0,
        explanation: r`$\log_9 x = \frac{1}{2}$ means $x = 9^{1/2} = \sqrt{9} = 3$. $4.5$ multiplies 9 by $\frac{1}{2}$, and $81$ squares 9 instead of taking its square root. $\frac{1}{512}$ is $\left(\frac{1}{2}\right)^9$, with the base and the exponent switched.`,
      },
      {
        question: r`Sound level in decibels is $L = 10\log \frac{I}{I_0}$, with base 10. A sound has $L = 50$. How many times $I_0$ is its intensity $I$?`,
        options: [r`$5$`, r`$100{,}000$`, r`$500$`, r`$10^{50}$`],
        correctAnswer: 1,
        explanation: r`Divide first: $\log \frac{I}{I_0} = 5$. In exponential form, $\frac{I}{I_0} = 10^5 = 100{,}000$. $5$ stops at the value of the log, $500$ multiplies instead of raising 10 to a power, and $10^{50}$ skips dividing by the 10 in front.`,
      },
      {
        question: r`Suppose $\log_x 1{,}000 = 3$ and $\log_5 y = 2$. Find the product $xy$.`,
        options: [r`$100$`, r`$320$`, r`$250$`, r`$35$`],
        correctAnswer: 2,
        explanation: r`$x^3 = 1{,}000$ gives $x = 10$, and $y = 5^2 = 25$, so $xy = 250$. $100$ multiplies $5 \cdot 2 = 10$ for $y$ instead of $5^2$. $320$ uses $2^5 = 32$, switching base and exponent, and $35$ adds $x$ and $y$ instead of multiplying.`,
      },
      {
        question: r`Some base $b$ has $\log_b 81 = 4$. Using the same base, if $\log_b y = 3$, what is $y$?`,
        options: [r`$27$`, r`$64$`, r`$9$`, r`$60.75$`],
        correctAnswer: 0,
        explanation: r`$b^4 = 81$ gives $b = 3$, and then $y = 3^3 = 27$. $64$ is $4^3$, using the exponent 4 as the base. $9$ multiplies $3 \cdot 3$ instead of cubing, and $60.75$ scales 81 by $\frac{3}{4}$ as if logs were proportional.`,
      },
    ],
  },
  [r`State the product, quotient and power rules for logs. Find $\log_2 48 - \log_2 3$ and write $2\log a + \log b - \log c$ as one log.`]: {
    kind: 'calc',
    more: [
      {
        question: r`Combine into one log and evaluate: $\log_3 6 + \log_3 18 - \log_3 4$.`,
        options: [r`$27$`, r`$\log_3 20$`, r`$\log_3 432$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`Adding multiplies and subtracting divides: $\log_3 \frac{6 \cdot 18}{4} = \log_3 27 = 3$. $27$ stops at the number inside the log. $\log_3 20$ adds and subtracts inside the log, and $\log_3 432$ multiplies all three numbers, ignoring the minus sign.`,
      },
      {
        question: r`Use the power rule first, then combine: what does $2\log_6 3 + \log_6 4$ equal?`,
        options: [r`$2$`, r`$\log_6 10$`, r`$\log_6 24$`, r`$36$`],
        correctAnswer: 0,
        explanation: r`The coefficient goes up as a power, $2\log_6 3 = \log_6 9$, and adding multiplies: $\log_6 36 = 2$. $\log_6 24$ multiplies $2 \cdot 3 \cdot 4$, treating the coefficient as a factor inside. $\log_6 10$ makes that error and then adds, and $36$ never takes the log.`,
      },
      {
        question: r`Expanding $\log_2 \frac{8x}{y^3}$ for positive $x$ and $y$ gives which expression?`,
        options: [r`$3\log_2 x - 3\log_2 y$`, r`$3 + \log_2 x - 3\log_2 y$`, r`$8 + \log_2 x - 3\log_2 y$`, r`$3 + \log_2 x + 3\log_2 y$`],
        correctAnswer: 1,
        explanation: r`The quotient rule gives $\log_2 8x - \log_2 y^3$; then the product rule splits $\log_2 8 + \log_2 x$, with $\log_2 8 = 3$, and the power rule gives $3\log_2 y$: $3 + \log_2 x - 3\log_2 y$. $3\log_2 x - 3\log_2 y$ multiplies the 3 into the log instead of adding it. $8 + \log_2 x - 3\log_2 y$ forgets to take the log of 8, and the plus sign treats the division as a product.`,
      },
      {
        question: r`As a single number, what does $\log 4 + 2\log 5 - \log 10$ equal, with base 10?`,
        options: [r`$10$`, r`$\log 4$`, r`$1$`, r`$\log 19$`],
        correctAnswer: 2,
        explanation: r`$2\log 5 = \log 25$, so the expression is $\log \frac{4 \cdot 25}{10} = \log 10 = 1$. $10$ stops at the number inside. $\log 4$ reads $2\log 5$ as $\log 10$, multiplying instead of raising to a power, and $\log 19$ adds and subtracts inside the log.`,
      },
      {
        question: r`Find the number $x$ for which $\log_2 x = 2\log_2 3 + \log_2 5$.`,
        options: [r`$30$`, r`$14$`, r`$225$`, r`$45$`],
        correctAnswer: 3,
        explanation: r`The power rule gives $2\log_2 3 = \log_2 9$, and the product rule gives $\log_2 9 + \log_2 5 = \log_2 45$, so $x = 45$. $30$ treats the 2 as a factor, $2 \cdot 3 \cdot 5$. $14$ adds 9 and 5, and $225$ squares the whole product $3 \cdot 5$.`,
      },
      {
        question: r`Simplify $\frac{1}{2}\log 49 - \log 7$ to a single number.`,
        options: [r`$1$`, r`$0$`, r`$\log 3.5$`, r`$\log 42$`],
        correctAnswer: 1,
        explanation: r`The power rule gives $\frac{1}{2}\log 49 = \log 49^{1/2} = \log 7$, and $\log 7 - \log 7 = 0$. $1$ divides the logs, but a quotient of logs is not a log rule. $\log 3.5$ halves 49 instead of taking its square root, and $\log 42$ subtracts inside the log.`,
      },
    ],
  },
  [r`If $\log_b 2 = p$ and $\log_b 5 = q$, how do you write $\log_b 50$ in terms of $p$ and $q$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Let $p = \log_b 2$ and $q = \log_b 3$. Rewrite $\log_b 72$ using only $p$ and $q$.`,
        options: [r`$3p + 2q$`, r`$2p + 3q$`, r`$p^3q^2$`, r`$6pq$`],
        correctAnswer: 0,
        explanation: r`Factor 72 with only 2 and 3: $72 = 2^3 \cdot 3^2$. The product rule adds and the power rule brings each exponent down: $3p + 2q$. $2p + 3q$ swaps the exponents, $p^3q^2$ copies the factored form without applying the rules, and $6pq$ multiplies everything.`,
      },
      {
        question: r`With $p = \log_b 2$ and $q = \log_b 5$, the value $\log_b 0.4$ equals which of these?`,
        options: [r`$q - p$`, r`$p - q$`, r`$\frac{p}{q}$`, r`$pq$`],
        correctAnswer: 1,
        explanation: r`$0.4 = \frac{2}{5}$, and the quotient rule subtracts: $\log_b 2 - \log_b 5 = p - q$. $q - p$ is $\log_b \frac{5}{2}$, the fraction upside down. $\frac{p}{q}$ divides the logs, and $pq$ multiplies them; neither is a log rule.`,
      },
      {
        question: r`Suppose $\log_b 3 = m$. Express $\log_b \frac{1}{9}$ in terms of $m$.`,
        options: [r`$\frac{1}{2m}$`, r`$m^{-2}$`, r`$-2m$`, r`$-m^2$`],
        correctAnswer: 2,
        explanation: r`$\frac{1}{9} = 3^{-2}$, and the power rule brings the exponent down: $\log_b 3^{-2} = -2\log_b 3 = -2m$. $\frac{1}{2m}$ takes a reciprocal of the log, and $m^{-2}$ puts the exponent on the log instead of in front. $-m^2$ squares the log.`,
      },
      {
        question: r`Knowing only that $\log_b 2 = p$, rewrite $\log_b(2b)$ in terms of $p$.`,
        options: [r`$2p$`, r`$p + b$`, r`$pb$`, r`$p + 1$`],
        correctAnswer: 3,
        explanation: r`The product rule gives $\log_b 2 + \log_b b$, and $\log_b b = 1$, so the value is $p + 1$. $p + b$ uses $b$ itself in place of $\log_b b$. $2p$ is $\log_b 4$, and $pb$ multiplies by $b$ instead of adding its log.`,
      },
      {
        question: r`Use $\log 2 \approx 0.301$ and $\log 3 \approx 0.477$ to estimate $\log 18$.`,
        options: [r`$1.255$`, r`$0.778$`, r`$1.079$`, r`$0.954$`],
        correctAnswer: 0,
        explanation: r`$18 = 2 \cdot 3^2$, so $\log 18 = 0.301 + 2(0.477) = 1.255$. $0.778$ adds $\log 2 + \log 3$, which is $\log 6$. $1.079$ is $2\log 2 + \log 3 = \log 12$, with the exponent on the wrong factor, and $0.954$ leaves out $\log 2$.`,
      },
      {
        question: r`Given $\log_a x = 5$ and $\log_a y = 2$, evaluate $\log_a \frac{x^2}{y^3}$.`,
        options: [r`$16$`, r`$3.125$`, r`$4$`, r`$\frac{5}{3}$`],
        correctAnswer: 2,
        explanation: r`The rules give $2\log_a x - 3\log_a y = 2(5) - 3(2) = 4$. $16$ adds the two terms instead of subtracting. $3.125 = \frac{25}{8}$ squares and cubes the log values instead of multiplying them, and $\frac{5}{3} = \frac{10}{6}$ divides instead of subtracting.`,
      },
    ],
  },
  [r`Which of these are log rules: $\log(M + N) = \log M + \log N$, $(\log M)(\log N) = \log(MN)$, $\frac{\log M}{\log N} = \log \frac{M}{N}$?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student writes $\log_3(9 + 18) = \log_3 9 + \log_3 18$. What is the true value of $\log_3(9 + 18)$, and why?`,
        options: [
          r`about 4.63, because a sum inside one log splits apart`,
          r`27, because the log of a sum is the sum itself`,
          r`2, because only the first term inside the log counts`,
          r`3, because a sum inside one log does not split apart`,
        ],
        correctAnswer: 3,
        explanation: r`Add first: $9 + 18 = 27 = 3^3$, so the value is 3. The student's right side is $2 + \log_3 18 \approx 4.63$, which shows that a sum inside a log does not split; only a product does. 27 forgets to take the log, and 2 is $\log_3 9$ alone.`,
      },
      {
        question: r`For positive $x$ and $y$, which expression can NOT be rewritten using the product, quotient, or power rule?`,
        options: [r`$\log x - \log y$`, r`$\log(x + y)$`, r`$2\log x + \log y$`, r`$3 + \log_2 x$`],
        correctAnswer: 1,
        explanation: r`The rules act only on a product, quotient, or power inside one log, so $\log(x + y)$ stays as it is. $\log x - \log y = \log \frac{x}{y}$ and $2\log x + \log y = \log(x^2y)$. $3 + \log_2 x$ is not $3\log_2 x$, but writing $3 = \log_2 8$ turns it into $\log_2 8x$.`,
      },
    ],
  },
  [r`Solve $\log_6 x + \log_6(x - 5) = 2$. What are the four steps, and which root do you reject?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Solving $\log_2(x + 3) + \log_2(x - 3) = 4$ leads to $x^2 = 25$. Which value or values of $x$ solve the original equation?`,
        options: [r`$-5$ only`, r`$5$ only`, r`both $5$ and $-5$`, r`neither value`],
        correctAnswer: 1,
        explanation: r`Combining gives $(x + 3)(x - 3) = 2^4 = 16$, so $x^2 = 25$ and $x = \pm 5$. At $x = 5$ both insides, 8 and 2, are positive, but $x = -5$ puts $-2$ and $-8$ inside the logs, so reject it. "Both" skips the check, "neither" rejects a valid root, and "$-5$ only" keeps the wrong one.`,
      },
      {
        question: r`Find every solution of the equation $\log_7(x^2 + 3) = \log_7(4x)$.`,
        options: [r`$3$ only`, r`$1$ only`, r`both $1$ and $3$`, r`both $-1$ and $-3$`],
        correctAnswer: 2,
        explanation: r`Equal logs with the same base have equal insides: $x^2 + 3 = 4x$, so $(x - 1)(x - 3) = 0$. At $x = 1$ both insides are 4, and at $x = 3$ both are 12, all positive, so both solutions stand. Keeping only one rejects a valid root, and $-1$ and $-3$ come from a sign slip in factoring.`,
      },
      {
        question: r`Which real numbers solve $2\log_3 x = \log_3(2x + 3)$?`,
        options: [r`$x = -1$ only`, r`both $x = -1$ and $x = 3$`, r`no real solution`, r`$x = 3$ only`],
        correctAnswer: 3,
        explanation: r`The power rule gives $\log_3 x^2 = \log_3(2x + 3)$, so $x^2 - 2x - 3 = 0$ and $x = 3$ or $x = -1$. The original has $\log_3 x$, and $x = -1$ puts a negative number inside it, so only 3 works (check: $\log_3 9 = 2 = 2\log_3 3$). Keeping $-1$ skips the check, and "no real solution" rejects both.`,
      },
      {
        question: r`A model says $\log_2(t + 2) + \log_2 t = 3$, where $t$ is a time in hours. What is $t$?`,
        options: [r`$2$`, r`$3$`, r`$-4$`, r`$\sqrt{7} - 1$`],
        correctAnswer: 0,
        explanation: r`Combine: $t(t + 2) = 2^3 = 8$, so $t^2 + 2t - 8 = 0$ and $(t + 4)(t - 2) = 0$. Reject $t = -4$, which puts negatives inside the logs, leaving $t = 2$. $3$ adds inside the log, $2t + 2 = 8$, and $\sqrt{7} - 1$ uses $2 \cdot 3 = 6$ in place of $2^3$.`,
      },
      {
        question: r`Find $x$ if three times $\log_2 x$ equals 12.`,
        options: [r`$4$`, r`$16$`, r`$4{,}096$`, r`$8$`],
        correctAnswer: 1,
        explanation: r`Divide first: $\log_2 x = 4$, then $x = 2^4 = 16$. $4$ stops at the value of the log. $4{,}096 = 2^{12}$ skips dividing by 3, and $8$ multiplies $2 \cdot 4$ instead of raising 2 to the 4th power.`,
      },
      {
        question: r`Move the logs to one side and solve $\log_2 x = 3 - \log_2(x - 2)$ for $x$.`,
        options: [r`$-2$`, r`$5$`, r`$1 + \sqrt{7}$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`$\log_2 x + \log_2(x - 2) = 3$, so $x(x - 2) = 8$ and $(x - 4)(x + 2) = 0$. Reject $x = -2$, which puts negatives inside both logs, leaving $x = 4$. $5$ adds inside the log, $2x - 2 = 8$, and $1 + \sqrt{7}$ uses $2 \cdot 3 = 6$ in place of $2^3$.`,
      },
    ],
  },
  [r`An investment is worth $1{,}000(1.05)^t$ dollars after $t$ years. Which expression gives the time when it is worth 2,000 dollars?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Using the change of base rule, which expression is equal to $\log_3 20$?`,
        options: [r`$\frac{\log 3}{\log 20}$`, r`$\log \frac{20}{3}$`, r`$\frac{\log 20}{\log 3}$`, r`$\log 20 - 3$`],
        correctAnswer: 2,
        explanation: r`Change of base puts the number inside on top and the base on the bottom: $\log_3 20 = \frac{\log 20}{\log 3}$. $\frac{\log 3}{\log 20}$ flips the fraction. $\log \frac{20}{3}$ divides inside one log, which equals $\log 20 - \log 3$, a different number, and $\log 20 - 3$ subtracts the base itself.`,
      },
      {
        question: r`A deposit grows as $500(1.08)^t$ dollars after $t$ years. According to the model, about how many years, to the nearest whole year, until it reaches 1,500 dollars?`,
        options: [r`$25$`, r`$95$`, r`$38$`, r`$14$`],
        correctAnswer: 3,
        explanation: r`Divide first: $1.08^t = 3$, so $t = \frac{\log 3}{\log 1.08} \approx 14.3$, about 14 years. $95$ skips dividing by 500 and computes $\frac{\log 1{,}500}{\log 1.08}$. $25$ adds 40 dollars a year as if growth were linear, and $38$ divides 3 by 0.08 without logs.`,
      },
      {
        question: r`A dose decays as $D = 200(0.8)^h$ milligrams after $h$ hours. To the nearest hundredth of an hour, when does $D$ reach 50 milligrams?`,
        options: [r`$6.21$`, r`$0.16$`, r`$3.75$`, r`$2.00$`],
        correctAnswer: 0,
        explanation: r`Divide first: $0.8^h = 0.25$, so $h = \frac{\log 0.25}{\log 0.8} \approx 6.21$ hours. $0.16$ flips the change-of-base fraction. $3.75$ subtracts 40 milligrams an hour as if the decay were linear, and $2.00$ counts two halvings, but the factor is 0.8, not $\frac{1}{2}$.`,
      },
      {
        question: r`With the LOG key, find the solution of $2^x = 12$ to the nearest hundredth.`,
        options: [r`$6.00$`, r`$3.58$`, r`$0.28$`, r`$1.08$`],
        correctAnswer: 1,
        explanation: r`$x = \log_2 12 = \frac{\log 12}{\log 2} \approx \frac{1.079}{0.301} \approx 3.58$, which sits between 3 and 4 as $8 < 12 < 16$ predicts. $6.00$ divides 12 by 2. $0.28$ flips the fraction, and $1.08$ is $\log 12$ alone, never divided by $\log 2$.`,
      },
      {
        question: r`To the nearest tenth, what is $\log_6 100$ on a calculator with only a base-10 LOG key?`,
        options: [r`$0.4$`, r`$16.7$`, r`$2.6$`, r`$1.2$`],
        correctAnswer: 2,
        explanation: r`$\log_6 100 = \frac{\log 100}{\log 6} = \frac{2}{0.778} \approx 2.6$, which fits $36 < 100 < 216$. $0.4$ flips the fraction, putting the base on top. $16.7$ divides 100 by 6, and $1.2$ is $\log \frac{100}{6}$, a log of a quotient rather than a quotient of logs.`,
      },
      {
        question: r`A signal follows $y = 4 \cdot 10^{0.5t}$. For what value of $t$ does the signal reach $y = 400$?`,
        options: [r`$4$`, r`$2$`, r`$1$`, r`$200$`],
        correctAnswer: 0,
        explanation: r`Divide first: $10^{0.5t} = 100$, so $0.5t = \log 100 = 2$ and $t = 4$. $2$ stops at the value of $0.5t$, and $1$ multiplies by 0.5 instead of dividing. $200$ divides 100 by 0.5 without taking the log.`,
      },
    ],
  },
}
