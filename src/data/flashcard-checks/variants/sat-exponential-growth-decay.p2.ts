import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-exponential-growth-decay`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Compound interest formula?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A deposit of 5,000 dollars earns 4 percent annual interest, compounded once a year. No money is added or taken out. What is the balance after 2 years?`,
        options: [r`5,400 dollars`, r`5,200 dollars`, r`5,408 dollars`, r`5,832 dollars`],
        correctAnswer: 2,
        explanation: r`With $n = 1$: $A = 5000(1.04)^{2} = 5000(1.0816) = 5408$ dollars. 5,400 dollars adds 4 percent of the original deposit twice, which ignores interest on interest. 5,200 dollars is the balance after one year, and 5,832 dollars uses 8 percent a year.`,
      },
      {
        question: r`A fund holds 8,000 dollars and pays 8 percent annual interest, compounded quarterly. No money is added or taken out. What is the balance after 6 months?`,
        options: [r`8,323.20 dollars`, r`8,320.00 dollars`, r`8,160.00 dollars`, r`9,331.20 dollars`],
        correctAnswer: 0,
        explanation: r`Each quarter pays $\frac{0.08}{4} = 0.02$, and 6 months is 2 quarters: $8000(1.02)^{2} = 8000(1.0404) = 8323.20$ dollars. 8,320 dollars adds 2 percent of the original twice, 8,160 dollars is the balance after one quarter, and 9,331.20 dollars applies the full 8 percent at each quarter.`,
      },
      {
        question: r`An account pays 20 percent annual interest, compounded twice a year. After exactly 1 year with no other deposits or withdrawals, the balance is 1,210 dollars. How much was deposited at the start?`,
        options: [r`1,008.33 dollars`, r`968.00 dollars`, r`1,100.00 dollars`, r`1,000.00 dollars`],
        correctAnswer: 3,
        explanation: r`Each half-year pays $\frac{0.20}{2} = 0.10$, so $P(1.1)^{2} = 1210$, and $P = \frac{1210}{1.21} = 1000$ dollars. 1,008.33 dollars divides by $1.20$ as if interest were paid once. 968 dollars takes 20 percent off the final balance, and 1,100 dollars undoes only one of the two periods.`,
      },
      {
        question: r`A deposit earns 6 percent annual interest, compounded monthly, for 4 years. How many times is interest added, and what rate is applied each time?`,
        options: [
          r`4 times, at 6 percent each time`,
          r`48 times, at 0.5 percent each time`,
          r`48 times, at 6 percent each time`,
          r`12 times, at 0.5 percent each time`,
        ],
        correctAnswer: 1,
        explanation: r`In $A = P\left(1 + \frac{r}{n}\right)^{nt}$ the exponent is $nt = 12 \times 4 = 48$ periods and the rate per period is $\frac{r}{n} = \frac{0.06}{12} = 0.005$, or 0.5 percent. "4 times at 6 percent" is yearly compounding, "48 times at 6 percent" forgets to divide the rate, and "12 times" forgets to multiply by the 4 years.`,
      },
      {
        question: r`An account pays 10 percent annual interest, compounded once a year, and no money is added or taken out. By what factor is the balance multiplied over 3 years?`,
        options: [r`$1.331$`, r`$1.300$`, r`$1.100$`, r`$3.300$`],
        correctAnswer: 0,
        explanation: r`The balance is multiplied by $1.1$ each year, so over 3 years the factor is $(1.1)^{3} = 1.21 \times 1.1 = 1.331$. $1.300$ adds 10 percent of the original three times, $1.100$ is the factor for one year, and $3.300$ multiplies $1.1$ by $3$ instead of raising it to the third power.`,
      },
      {
        question: r`A deposit of 2,000 dollars grows to 2,880 dollars in exactly 2 years, with interest compounded once a year and no other deposits or withdrawals. What is the annual interest rate?`,
        options: [r`$22\%$`, r`$44\%$`, r`$20\%$`, r`$14.4\%$`],
        correctAnswer: 2,
        explanation: r`$2000(1 + r)^{2} = 2880$, so $(1 + r)^{2} = 1.44$, $1 + r = 1.2$, and $r = 20\%$. $22\%$ splits the total gain of $44\%$ evenly over the two years, which ignores compounding. $44\%$ is the gain for both years together, and $14.4\%$ misreads the factor $1.44$.`,
      },
    ],
  },
  [r`Exponential growth/decay formula?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A painting is worth 4,000 dollars, and its value increases by 25 percent each decade. What is it worth after 2 decades?`,
        options: [r`6,000 dollars`, r`6,250 dollars`, r`5,000 dollars`, r`2,250 dollars`],
        correctAnswer: 1,
        explanation: r`Growth uses $1 + r = 1.25$: $4000(1.25)^{2} = 4000(1.5625) = 6250$ dollars. 6,000 dollars adds 25 percent of the original value twice, 5,000 dollars is the value after one decade, and 2,250 dollars uses the decay factor $0.75$.`,
      },
      {
        question: r`A warehouse holds $6{,}400$ unsold units of a product, and the number of unsold units falls by $25$ percent each year. How many unsold units are left after $3$ years?`,
        options: [r`$1{,}600$`, r`$100$`, r`$3{,}600$`, r`$2{,}700$`],
        correctAnswer: 3,
        explanation: r`Decay uses $1 - r = 0.75$: $6400(0.75)^{3} = 6400 \cdot \frac{27}{64} = 2700$. $1{,}600$ subtracts $25$ percent of the original three times, $100$ uses $0.25$ as the base (the part lost, not the part kept), and $3{,}600$ is the number after only two years.`,
      },
      {
        question: r`The value of a boat falls by 10 percent each year. Two years after it was bought, the boat is worth 4,050 dollars. What was it worth when it was bought?`,
        options: [r`5,000.00 dollars`, r`4,900.50 dollars`, r`4,860.00 dollars`, r`3,280.50 dollars`],
        correctAnswer: 0,
        explanation: r`$a(0.9)^{2} = 4050$, so $a = \frac{4050}{0.81} = 5000$ dollars. 4,900.50 dollars multiplies by $(1.1)^{2}$, but a 10 percent gain does not undo a 10 percent loss. 4,860 dollars adds back 20 percent of the final value, and 3,280.50 dollars applies two more years of decay.`,
      },
      {
        question: r`A quantity is modeled by $y = a(1.2)^{t}$, where $a$ is a positive constant. By what factor is $y$ multiplied as $t$ goes from $3$ to $5$?`,
        options: [r`$1.2$`, r`$2.4$`, r`$1.44$`, r`$1.4$`],
        correctAnswer: 2,
        explanation: r`The ratio is $\frac{a(1.2)^{5}}{a(1.2)^{3}} = (1.2)^{2} = 1.44$. $1.2$ is the factor for a single step, $2.4$ multiplies $1.2$ by $2$ instead of squaring it, and $1.4$ adds two increases of $20$ percent without compounding.`,
      },
      {
        question: r`A lake held $500$ trout one year ago and holds $400$ trout now. If the number keeps falling by the same percent each year, how many trout will the lake hold one year from now?`,
        options: [r`$300$`, r`$256$`, r`$360$`, r`$320$`],
        correctAnswer: 3,
        explanation: r`The decay factor is $\frac{400}{500} = 0.8$, so next year there are $400(0.8) = 320$ trout. $300$ subtracts another $100$, which is the same amount, not the same percent. $256$ goes two years ahead, and $360$ takes off only $10$ percent.`,
      },
      {
        question: r`A sample contains $3 \times 10^{6}$ bacteria. Each treatment kills $90$ percent of the bacteria present at that time. How many bacteria are left after $3$ treatments?`,
        options: [r`$2{,}187{,}000$`, r`$3{,}000$`, r`$300{,}000$`, r`$30{,}000$`],
        correctAnswer: 1,
        explanation: r`Each treatment leaves $1 - 0.90 = 0.1$ of the bacteria, so $3 \times 10^{6} \times (0.1)^{3} = 3 \times 10^{3} = 3{,}000$. $2{,}187{,}000$ uses $0.9$ as the base, which is the part killed, not the part kept. $300{,}000$ and $30{,}000$ are the counts after one and two treatments.`,
      },
    ],
  },
  [r`2,000 dollars is invested at 6% annual interest, compounded monthly. Which expression gives its value after 5 years?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A deposit of 1,500 dollars earns 9 percent annual interest, compounded monthly. Which expression gives the value of the deposit, in dollars, after 2 years?`,
        options: [r`$1500(1.0075)^{24}$`, r`$1500(1.09)^{2}$`, r`$1500(1.0075)^{2}$`, r`$1500(1.09)^{24}$`],
        correctAnswer: 0,
        explanation: r`The monthly rate is $\frac{0.09}{12} = 0.0075$ and there are $12 \times 2 = 24$ months, giving $1500(1.0075)^{24}$. $1500(1.09)^{2}$ is yearly compounding, $1500(1.0075)^{2}$ applies the monthly rate only twice, and $1500(1.09)^{24}$ applies the full yearly rate every month.`,
      },
      {
        question: r`The value of a deposit, in dollars, is given by $800\left(1 + \frac{0.05}{4}\right)^{4 \cdot 3}$. Which description of the deposit matches this expression?`,
        options: [
          r`5 percent a year, compounded 3 times a year, for 4 years`,
          r`5 percent a quarter, compounded 4 times a year, for 3 years`,
          r`5 percent a year, compounded 4 times a year, for 3 years`,
          r`20 percent a year, compounded 4 times a year, for 3 years`,
        ],
        correctAnswer: 2,
        explanation: r`In $P\left(1 + \frac{r}{n}\right)^{nt}$ the annual rate is $r = 0.05$, the number dividing it is $n = 4$ periods a year, and the other number in the exponent is $t = 3$ years. The $0.05$ is the yearly rate before it is divided, so it is neither a quarterly rate nor a rate of 20 percent, and the $4$ under the rate fixes $n = 4$, not $3$.`,
      },
      {
        question: r`A loan of 2,500 dollars is charged 7 percent annual interest, compounded twice a year, and no payments are made. Which expression gives the amount owed, in dollars, after 10 years?`,
        options: [r`$2500(1.035)^{10}$`, r`$2500(1.035)^{20}$`, r`$2500(1.07)^{20}$`, r`$2500(1.07)^{10}$`],
        correctAnswer: 1,
        explanation: r`Each half-year charges $\frac{0.07}{2} = 0.035$, and 10 years contain $2 \times 10 = 20$ half-years, giving $2500(1.035)^{20}$. An exponent of $10$ with $1.035$ forgets to multiply the years by the periods, $1.07$ with $20$ forgets to divide the rate, and $2500(1.07)^{10}$ is yearly compounding.`,
      },
      {
        question: r`A deposit of 3,000 dollars earns 6 percent annual interest, compounded monthly. Which expression gives the value of the deposit, in dollars, after $m$ months?`,
        options: [r`$3000(1.005)^{12m}$`, r`$3000(1.06)^{m}$`, r`$3000(1.005)^{m/12}$`, r`$3000(1.005)^{m}$`],
        correctAnswer: 3,
        explanation: r`The rate per month is $\frac{0.06}{12} = 0.005$, and it is applied once a month, so after $m$ months the value is $3000(1.005)^{m}$. An exponent of $12m$ would apply it $12$ times a month, $1.06$ applies the full yearly rate each month, and $m/12$ applies the monthly rate only once a year.`,
      },
      {
        question: r`The value of an account after $7$ years is $1200\left(1 + \frac{0.03}{n}\right)^{7n}$ dollars, where interest is compounded $n$ times a year. Interest is added once every $4$ months. What is the value of $n$?`,
        options: [r`$4$`, r`$12$`, r`$3$`, r`$7$`],
        correctAnswer: 2,
        explanation: r`$n$ is the number of compounding periods in a year, and a year holds $12 \div 4 = 3$ periods of $4$ months. $4$ is the length of a period in months, not the number of periods. $12$ would mean monthly compounding, and $7$ is the number of years.`,
      },
      {
        question: r`An account pays 4 percent annual interest, compounded quarterly. After 18 months, a deposit of 600 dollars is worth $600(1.01)^{k}$ dollars. What is the value of $k$?`,
        options: [r`$6$`, r`$18$`, r`$1.5$`, r`$72$`],
        correctAnswer: 0,
        explanation: r`The exponent counts compounding periods. The base $1.01$ is the quarterly factor $1 + \frac{0.04}{4}$, and 18 months is $18 \div 3 = 6$ quarters, so $k = 6$. $18$ counts months, $1.5$ counts years, and $72$ multiplies $4$ by $18$ without changing the months to years.`,
      },
    ],
  },
  [r`How do you write a model for a quantity that doubles every $k$ hours?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A video has $300$ views, and its number of views doubles every $5$ days. Which function gives the number of views $t$ days from now?`,
        options: [r`$V(t) = 300 \cdot 2^{5t}$`, r`$V(t) = 300 \cdot 2^{t}$`, r`$V(t) = 300 \cdot 5^{t/2}$`, r`$V(t) = 300 \cdot 2^{t/5}$`],
        correctAnswer: 3,
        explanation: r`The exponent must count doubling periods, and $t$ days contain $\frac{t}{5}$ periods of $5$ days, so $V(t) = 300 \cdot 2^{t/5}$. An exponent of $5t$ doubles five times a day, an exponent of $t$ doubles every day, and $5^{t/2}$ swaps the factor with the doubling time.`,
      },
      {
        question: r`The number of cells in a culture doubles every $15$ minutes. By what factor does the number of cells grow in $1$ hour?`,
        options: [r`$8$`, r`$16$`, r`$4$`, r`$30$`],
        correctAnswer: 1,
        explanation: r`One hour is $60 \div 15 = 4$ doubling periods, so the factor is $2^{4} = 16$. $8$ multiplies $2$ by the $4$ periods instead of raising $2$ to the fourth power, $4$ is the number of periods, and $30$ multiplies $2$ by the $15$ minutes.`,
      },
      {
        question: r`The area of a pond covered by algae is modeled by $P(t) = 40 \cdot 2^{t/3}$ square meters, where $t$ is the number of days since the first measurement. What area is covered when $t = 12$?`,
        options: [r`$320$`, r`$163{,}840$`, r`$640$`, r`$160$`],
        correctAnswer: 2,
        explanation: r`The exponent is $\frac{12}{3} = 4$ doubling periods, so $P = 40 \cdot 2^{4} = 40 \cdot 16 = 640$. $320$ multiplies $40$ by $2 \times 4$, $163{,}840$ doubles once per day ($40 \cdot 2^{12}$), and $160$ multiplies $40$ by the $4$ periods.`,
      },
      {
        question: r`The number of members of a website is modeled by $N(t) = 500 \cdot 2^{t/8}$, where $t$ is the number of months since it opened. After how many months does the model give $4{,}000$ members?`,
        options: [r`$24$`, r`$3$`, r`$64$`, r`$8$`],
        correctAnswer: 0,
        explanation: r`$500 \cdot 2^{t/8} = 4000$ gives $2^{t/8} = 8 = 2^{3}$, so $\frac{t}{8} = 3$ and $t = 24$. $3$ is the number of doublings, not the number of months. $64$ multiplies the factor $8$ by the doubling time $8$, and $8$ months gives only one doubling.`,
      },
      {
        question: r`The mass of a decaying substance is modeled by $A(t) = 96\left(\frac{1}{2}\right)^{t/5}$ grams, where $t$ is in hours. What is the mass when $t = 20$?`,
        options: [r`$24$`, r`$6$`, r`$12$`, r`$4.8$`],
        correctAnswer: 1,
        explanation: r`The exponent is $\frac{20}{5} = 4$ half-lives, so $A = 96 \cdot \frac{1}{16} = 6$ grams. $24$ divides $96$ by the $4$ periods instead of halving four times, $12$ halves only three times, and $4.8$ divides $96$ by the $20$ hours.`,
      },
      {
        question: r`A culture starts with $50$ bacteria, and the count doubles every $30$ minutes. Which function gives the count after $t$ HOURS?`,
        options: [r`$P(t) = 50 \cdot 2^{t/30}$`, r`$P(t) = 50 \cdot 2^{t/2}$`, r`$P(t) = 50 \cdot 2^{30t}$`, r`$P(t) = 50 \cdot 2^{2t}$`],
        correctAnswer: 3,
        explanation: r`The doubling time is $30$ minutes, which is $\frac{1}{2}$ hour, so $t$ hours contain $t \div \frac{1}{2} = 2t$ doubling periods: $P(t) = 50 \cdot 2^{2t}$. $2^{t/30}$ would be right only with $t$ in minutes, $2^{t/2}$ doubles every $2$ hours, and $2^{30t}$ doubles $30$ times an hour.`,
      },
    ],
  },
  [r`In $V(t) = 30000(0.82)^{t}$, where $t$ is in years, by what percent does the value decrease each year?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The value of a van is modeled by $V(t) = 12000(0.875)^{t}$ dollars, where $t$ is the number of years since it was bought. By what percent does the value decrease each year?`,
        options: [r`$87.5\%$`, r`$1.25\%$`, r`$12.5\%$`, r`$0.125\%$`],
        correctAnswer: 2,
        explanation: r`The percent lost is $1 - b = 1 - 0.875 = 0.125$, which is $12.5\%$. $87.5\%$ is the percent kept each year, not the percent lost. $1.25\%$ misplaces the decimal point, and $0.125\%$ forgets to turn the decimal into a percent.`,
      },
      {
        question: r`The amount of a medicine in the body is modeled by $A(t) = 640(0.7)^{t}$ milligrams, where $t$ is the number of hours after a dose. How many milligrams leave the body during the first hour?`,
        options: [r`$192$`, r`$448$`, r`$70$`, r`$30$`],
        correctAnswer: 0,
        explanation: r`A factor of $0.7$ means $1 - 0.7 = 0.3$, or $30$ percent, is lost each hour: $0.3 \times 640 = 192$ milligrams. $448$ is the amount that remains after the hour ($70$ percent of $640$). $70$ and $30$ are the percents kept and lost, not amounts in milligrams.`,
      },
      {
        question: r`The number of bees in a hive is modeled by $N(t) = 200\left(\frac{3}{4}\right)^{t}$, where $t$ is the number of weeks since the first count. By what percent does the number of bees decrease each week?`,
        options: [r`$75\%$`, r`$0.75\%$`, r`$0.25\%$`, r`$25\%$`],
        correctAnswer: 3,
        explanation: r`The factor is $\frac{3}{4} = 0.75$, so the percent lost is $1 - 0.75 = 0.25$, which is $25\%$. $75\%$ is the percent kept each week. $0.75\%$ and $0.25\%$ forget to turn the decimals into percents.`,
      },
      {
        question: r`Model A is $y = 5000(0.9)^{t}$ and Model B is $y = 300(0.85)^{t}$, with $t$ in years. Which model loses the larger percent of its value each year?`,
        options: [
          r`Model A: it loses 90 percent a year and B loses 85 percent`,
          r`Model B: it loses 15 percent a year and A loses 10 percent`,
          r`Model A: it loses 10 percent a year and B loses 8.5 percent`,
          r`Model B: it loses 85 percent a year and A loses 9 percent`,
        ],
        correctAnswer: 1,
        explanation: r`The percent lost is $1 - b$: Model A loses $1 - 0.9 = 0.10$, or 10 percent, and Model B loses $1 - 0.85 = 0.15$, or 15 percent, so B loses the larger percent. Reading $0.9$ and $0.85$ as the losses gives the percents KEPT. The starting values $5000$ and $300$ do not affect the percent.`,
      },
      {
        question: r`The air pressure in a slowly leaking tire is modeled by $W(t) = 80(0.995)^{t}$, where $t$ is the number of days since it was filled. By what percent does the pressure decrease each day?`,
        options: [r`$0.5\%$`, r`$99.5\%$`, r`$5\%$`, r`$0.005\%$`],
        correctAnswer: 0,
        explanation: r`The percent lost is $1 - 0.995 = 0.005$, and $0.005$ as a percent is $0.5\%$. $99.5\%$ is the percent kept each day. $5\%$ misplaces the decimal point, and $0.005\%$ forgets to turn the decimal into a percent.`,
      },
      {
        question: r`A quantity is modeled by $y = a(0.8)^{t}$, where $a$ is a positive constant and $t$ is in years. By what percent does the quantity decrease over any period of $2$ years?`,
        options: [r`$40\%$`, r`$64\%$`, r`$36\%$`, r`$20\%$`],
        correctAnswer: 2,
        explanation: r`Over two years the quantity is multiplied by $(0.8)^{2} = 0.64$, so the percent lost is $1 - 0.64 = 0.36$, which is $36\%$. $40\%$ doubles the yearly loss of $20\%$, which ignores that the second loss is taken from a smaller amount. $64\%$ is the percent kept, and $20\%$ is the loss for one year.`,
      },
    ],
  },
  [r`How do you turn 'increases by 7% each month' into a growth factor, and what are the planted wrong bases?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The number of visitors to a museum increases by $9\%$ each month. In a model $f(x) = a \cdot b^{x}$, with $x$ in months, what is the value of $b$?`,
        options: [r`$1.9$`, r`$1.09$`, r`$9$`, r`$0.09$`],
        correctAnswer: 1,
        explanation: r`Add the rate to $1$: $b = 1 + 0.09 = 1.09$. $1.9$ is an increase of $90\%$, $9$ uses the percent as a whole number and would multiply the visitors by $9$ every month, and $0.09$ would shrink the number of visitors to $9\%$ of its size each month.`,
      },
      {
        question: r`The mass of a crystal increases by $0.5\%$ each day. By what number is the mass multiplied each day?`,
        options: [r`$1.5$`, r`$1.05$`, r`$0.005$`, r`$1.005$`],
        correctAnswer: 3,
        explanation: r`$0.5\%$ as a decimal is $0.005$, so the growth factor is $1 + 0.005 = 1.005$. $1.5$ is an increase of $50\%$ and $1.05$ is an increase of $5\%$: both misplace the decimal point. $0.005$ leaves off the $1$ and would shrink the crystal.`,
      },
      {
        question: r`The number of users of an app increases by $150\%$ each year. By what number is the number of users multiplied each year?`,
        options: [r`$2.5$`, r`$1.5$`, r`$150$`, r`$1.15$`],
        correctAnswer: 0,
        explanation: r`$150\%$ as a decimal is $1.5$, so the growth factor is $1 + 1.5 = 2.5$. $1.5$ leaves off the $1$ and is only a $50\%$ increase. $150$ uses the percent as a whole number, and $1.15$ is an increase of $15\%$.`,
      },
      {
        question: r`The number of bacteria in a dish after $x$ hours is modeled by $f(x) = 40(1.7)^{x}$. By what percent does the number of bacteria increase each hour?`,
        options: [r`$7\%$`, r`$170\%$`, r`$70\%$`, r`$1.7\%$`],
        correctAnswer: 2,
        explanation: r`The factor is $1 + r = 1.7$, so $r = 0.7$, which is $70\%$. $7\%$ would give a factor of $1.07$, $170\%$ reads the whole factor as the increase (that would be a factor of $2.7$), and $1.7\%$ just puts a percent sign on the factor.`,
      },
      {
        question: r`A plant is $200$ millimeters tall, and its height increases by $5\%$ each month. What is its height, in millimeters, after $2$ months?`,
        options: [r`$220$`, r`$5{,}000$`, r`$0.5$`, r`$220.5$`],
        correctAnswer: 3,
        explanation: r`The growth factor is $1.05$: $200(1.05)^{2} = 200(1.1025) = 220.5$. $220$ adds $5\%$ of the original height twice, $5{,}000$ uses the base $5$ (the percent as a whole number), and $0.5$ uses the base $0.05$, which would shrink the plant.`,
      },
      {
        question: r`A puddle covers $60$ square centimeters, and its area increases by $30\%$ each minute. Which function gives its area, in square centimeters, after $x$ minutes?`,
        options: [r`$A(x) = 60(1.03)^{x}$`, r`$A(x) = 60(1.3)^{x}$`, r`$A(x) = 60(0.3)^{x}$`, r`$A(x) = 60(30)^{x}$`],
        correctAnswer: 1,
        explanation: r`Add the rate to $1$: $1 + 0.30 = 1.3$, so $A(x) = 60(1.3)^{x}$. A base of $1.03$ is an increase of only $3\%$, a base of $0.3$ would shrink the puddle to $30\%$ of its area each minute, and a base of $30$ uses the percent as a whole number.`,
      },
    ],
  },
  [r`A substance has a half-life of $10$ years. How do you find how much of $400$ grams remains after $30$ years?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The isotope inside a smoke detector loses half of its mass every $25$ years. A new detector holds $160$ micrograms of the isotope. What mass, in micrograms, is left when the detector is $75$ years old?`,
        options: [r`$20$`, r`$40$`, r`$10$`, r`$80$`],
        correctAnswer: 0,
        explanation: r`$75 \div 25 = 3$ half-lives, so halve three times: $160 \to 80 \to 40 \to 20$ micrograms. $40$ halves only twice, $10$ halves four times, and $80$ halves once, as if $75$ years were a single half-life.`,
      },
      {
        question: r`A medicine has a half-life of $6$ days. A container holds $480$ milligrams of it. After how many days do $60$ milligrams remain?`,
        options: [r`$3$`, r`$48$`, r`$18$`, r`$24$`],
        correctAnswer: 2,
        explanation: r`$480 \to 240 \to 120 \to 60$ takes $3$ halvings, and each takes $6$ days, so $3 \times 6 = 18$ days. $3$ is the number of half-lives, not the number of days. $48$ multiplies $6$ by the ratio $480 \div 60 = 8$, and $24$ days would be four half-lives, leaving $30$ milligrams.`,
      },
      {
        question: r`A sample of $1{,}000$ grams of an isotope decays to $125$ grams in $45$ minutes. What is the half-life of the isotope, in minutes?`,
        options: [r`$22.5$`, r`$15$`, r`$135$`, r`$5.625$`],
        correctAnswer: 1,
        explanation: r`$1000 \to 500 \to 250 \to 125$ is $3$ half-lives, so each one lasts $45 \div 3 = 15$ minutes. $22.5$ assumes only two half-lives, $135$ multiplies by $3$ instead of dividing, and $5.625$ divides $45$ by the ratio $1000 \div 125 = 8$ instead of by the number of halvings.`,
      },
      {
        question: r`A drug has a half-life of $8$ hours. A patient has $320$ milligrams of it in the body. How many milligrams remain after $2$ days if no more is taken?`,
        options: [r`$80$`, r`$40$`, r`$10$`, r`$5$`],
        correctAnswer: 3,
        explanation: r`Two days is $48$ hours, and $48 \div 8 = 6$ half-lives: $320 \cdot \left(\frac{1}{2}\right)^{6} = \frac{320}{64} = 5$ milligrams. $80$ halves only twice, using the $2$ days as the count of half-lives. $40$ divides $320$ by the $8$ hours, and $10$ halves five times.`,
      },
      {
        question: r`A substance has a half-life of $7$ days. A sample starts with $240$ grams of it. How many grams of the substance have DECAYED after $14$ days?`,
        options: [r`$60$`, r`$120$`, r`$180$`, r`$30$`],
        correctAnswer: 2,
        explanation: r`$14 \div 7 = 2$ half-lives, so $240 \to 120 \to 60$ grams remain, and $240 - 60 = 180$ grams have decayed. $60$ is the amount remaining, not the amount decayed. $120$ counts only one half-life, and $30$ is what would remain after three.`,
      },
      {
        question: r`A dye spilled into a lake breaks down so that half of whatever is present is gone every $5$ years. The spill put $64$ kilograms of dye into the lake. How many kilograms of dye are still in the lake $10$ years later?`,
        options: [r`$16$`, r`$32$`, r`$6.4$`, r`$0.0625$`],
        correctAnswer: 0,
        explanation: r`$10 \div 5 = 2$ half-lives, so $64 \to 32 \to 16$ kilograms. $32$ halves only once. $6.4$ divides $64$ by the $10$ years, and $0.0625$ halves once per YEAR ($64 \div 2^{10}$) instead of once per half-life.`,
      },
    ],
  },
  [r`A model is $V = 500(1.12)^{t}$ with $t$ in years. How do you write it with $m$ in months?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The value of a stamp is modeled by $V = 900(1.2)^{t}$ dollars, where $t$ is in years. Which equation gives the same model in terms of $m$, the number of months?`,
        options: [
          r`$V = 900(1.2)^{12m}$`,
          r`$V = 900(1.0167)^{m}$`,
          r`$V = 900(1.2)^{m}$`,
          r`$V = 900(1.2)^{m/12}$`,
        ],
        correctAnswer: 3,
        explanation: r`Since $t = \frac{m}{12}$, replace $t$ to get $V = 900(1.2)^{m/12}$. An exponent of $12m$ converts in the wrong direction, and an exponent of $m$ would apply the yearly factor every month. A base of $1.0167$ divides the yearly $20$ percent by $12$, which does not give the monthly factor $1.2^{1/12}$ (about $1.0153$).`,
      },
      {
        question: r`The number of fruit flies in a jar is modeled by $N = 60(3)^{w}$, where $w$ is in weeks. Which equation gives the same model in terms of $d$, the number of days?`,
        options: [r`$N = 60(3)^{7d}$`, r`$N = 60(3)^{d/7}$`, r`$N = 60(3)^{d}$`, r`$N = 60(21)^{d}$`],
        correctAnswer: 1,
        explanation: r`Since $w = \frac{d}{7}$, replace $w$ to get $N = 60(3)^{d/7}$: the count still triples every $7$ days. An exponent of $7d$ would triple it seven times a day, and an exponent of $d$ would triple it every day. A base of $21$ multiplies the factor by $7$, but the daily factor is $3^{1/7}$, which is less than $3$.`,
      },
      {
        question: r`A town's population is modeled by $P = 400(1.02)^{m}$, where $m$ is in months. Which equation gives the same model in terms of $t$, the number of years?`,
        options: [r`$P = 400(1.02)^{t/12}$`, r`$P = 400(1.24)^{t}$`, r`$P = 400(1.02)^{12t}$`, r`$P = 400(12.24)^{t}$`],
        correctAnswer: 2,
        explanation: r`Since $m = 12t$, replace $m$ to get $P = 400(1.02)^{12t}$: the factor $1.02$ is applied $12$ times each year. An exponent of $t/12$ converts in the wrong direction. $1.24$ multiplies the monthly $2$ percent by $12$, which ignores compounding, and $12.24$ multiplies the whole factor by $12$.`,
      },
      {
        question: r`The value of a coin is modeled by $V = 500(1.44)^{t}$ dollars, where $t$ is in years. By what number is the value multiplied every half-year?`,
        options: [r`$1.2$`, r`$0.72$`, r`$1.22$`, r`$2.0736$`],
        correctAnswer: 0,
        explanation: r`A half-year is $t = \frac{1}{2}$, so the factor is $1.44^{1/2} = \sqrt{1.44} = 1.2$. $0.72$ halves the factor, $1.22$ halves the yearly $44$ percent instead of taking a square root, and $2.0736$ squares $1.44$, which is the factor for two years.`,
      },
      {
        question: r`The number of yeast cells in a vat is modeled by $P = 80(4)^{t}$ thousand, where $t$ is in hours. According to the model, how many thousand cells are in the vat after $30$ minutes?`,
        options: [r`$200$`, r`$160$`, r`$320$`, r`$40$`],
        correctAnswer: 1,
        explanation: r`$30$ minutes is $t = \frac{1}{2}$ hour, so $P = 80 \cdot 4^{1/2} = 80 \cdot 2 = 160$ thousand. $200$ is halfway between $80$ and the one-hour value $320$, which treats the growth as linear. $320$ is the value after a full hour, and $40$ halves the starting amount.`,
      },
      {
        question: r`The number of followers of an account is modeled by $Q = 200(1.1)^{q}$, where $q$ is the number of quarters (periods of $3$ months). By what number is $Q$ multiplied over one full year?`,
        options: [r`$1.4$`, r`$1.025$`, r`$4.4$`, r`$1.4641$`],
        correctAnswer: 3,
        explanation: r`One year is $4$ quarters, so the yearly factor is $(1.1)^{4} = (1.21)^{2} = 1.4641$. $1.4$ multiplies the quarterly $10$ percent by $4$, which ignores compounding. $1.025$ divides the $10$ percent by $4$, and $4.4$ multiplies the whole factor by $4$.`,
      },
    ],
  },
  [r`What is the difference between simple interest and compound interest?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A deposit of 2,000 dollars earns 4 percent SIMPLE interest per year. No money is added or taken out. What is the balance after 5 years?`,
        options: [r`2,433 dollars`, r`2,080 dollars`, r`2,400 dollars`, r`2,040 dollars`],
        correctAnswer: 2,
        explanation: r`Simple interest adds the same amount each year: $A = P(1 + rt) = 2000(1 + 0.04 \cdot 5) = 2000(1.2) = 2400$ dollars. About 2,433 dollars is the compound result $2000(1.04)^{5}$. 2,080 dollars is the balance after one year, and 2,040 dollars uses a rate of $0.04 \cdot 0.5$.`,
      },
      {
        question: r`Two accounts each start with 3,000 dollars and pay 10 percent interest per year. One pays simple interest; the other compounds once a year. After 2 years, how much more is in the compound account?`,
        options: [r`30 dollars`, r`0 dollars`, r`300 dollars`, r`630 dollars`],
        correctAnswer: 0,
        explanation: r`Simple: $3000(1 + 0.10 \cdot 2) = 3600$ dollars. Compound: $3000(1.1)^{2} = 3000(1.21) = 3630$ dollars. The difference is 30 dollars, the interest earned on the first year's interest. 300 dollars is one year of interest, and 630 dollars is all the interest in the compound account.`,
      },
      {
        question: r`A deposit of 600 dollars earns interest equal to 3 percent of the ORIGINAL deposit each year. Which function gives the balance, in dollars, after $t$ years?`,
        options: [r`$A = 600(1.03)^{t}$`, r`$A = 600 + 0.03t$`, r`$A = 600(0.03)^{t}$`, r`$A = 600(1 + 0.03t)$`],
        correctAnswer: 3,
        explanation: r`Interest on the original deposit only is simple interest: the same 18 dollars is added each year, so $A = 600 + 18t = 600(1 + 0.03t)$, a linear function. $600(1.03)^{t}$ is compound interest, where interest is paid on the current balance. $600 + 0.03t$ adds only 3 cents a year, and $600(0.03)^{t}$ shrinks the balance.`,
      },
      {
        question: r`With no deposits or withdrawals, an account's balance at the end of four years in a row is 1,080, then 1,160, then 1,240, then 1,320 dollars. It started with 1,000 dollars. Which kind of interest does it earn?`,
        options: [
          r`Compound interest at 8 percent: 80 dollars is added each year`,
          r`Simple interest at 8 percent: 80 dollars is added each year`,
          r`Compound interest at 8 percent: it is multiplied by 1.08 each year`,
          r`Simple interest at 80 percent: 80 dollars is added each year`,
        ],
        correctAnswer: 1,
        explanation: r`The balance rises by the same 80 dollars every year, and 80 is 8 percent of the original 1,000, so this is simple interest at 8 percent. Adding a constant amount is the mark of simple interest, not compound. Multiplying by $1.08$ each year would give 1,166.40 dollars in year two, not 1,160.`,
      },
      {
        question: r`A deposit of 1,000 dollars earns 10 percent interest per year, compounded once a year. No money is added or taken out. How much interest is earned during the THIRD year alone?`,
        options: [r`121 dollars`, r`100 dollars`, r`331 dollars`, r`110 dollars`],
        correctAnswer: 0,
        explanation: r`After two years the balance is $1000(1.1)^{2} = 1210$ dollars, and the third year pays 10 percent of that: 121 dollars. 100 dollars is what simple interest pays every year. 331 dollars is the interest for all three years together, and 110 dollars is the interest for the second year.`,
      },
      {
        question: r`A deposit of 400 dollars earns 5 percent SIMPLE interest per year, with no other deposits or withdrawals. After how many years is the balance 500 dollars?`,
        options: [r`$4$`, r`$25$`, r`$5$`, r`$20$`],
        correctAnswer: 2,
        explanation: r`Simple interest adds $0.05 \times 400 = 20$ dollars each year, and the balance must rise by $100$ dollars, so it takes $100 \div 20 = 5$ years. $20$ is the number of dollars added per year, not the number of years. $25$ divides $100$ by $4$, and after $4$ years the balance is only 480 dollars.`,
      },
    ],
  },
}
