import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-exponential-functions-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Model gives a rate per k time-units, question asks the rate per 1 unit`]: {
    kind: 'calc',
    more: [
      {
        question: r`The resale value of a game console, in dollars, is modeled by $V(t) = 320(0.64)^{t/2}$, where $t$ is the number of months after release. By what percent does the value decrease each month?`,
        options: [r`$18\%$`, r`$36\%$`, r`$80\%$`, r`$20\%$`],
        correctAnswer: 3,
        explanation: r`The monthly factor is $(0.64)^{1/2} = 0.8$, so the value falls $20\%$ each month. $36\%$ is the decrease over two months, and $18\%$ is half of that, a linear split. $80\%$ is the share that remains each month.`,
      },
      {
        question: r`A population of insects is modeled by $P(t) = 300(1.728)^{t/3}$, where $t$ is the number of days after a count. The model is rewritten as $P(t) = 300 \cdot b^{t}$. What is the value of $b$?`,
        options: [r`$1.243$`, r`$5.16$`, r`$0.576$`, r`$1.2$`],
        correctAnswer: 3,
        explanation: r`The daily factor is the cube root of the three-day factor, and $1.2^{3} = 1.728$, so $b = 1.2$. $5.16$ is about $(1.728)^{3}$, a power where a root was needed. $1.243$ splits the $72.8\%$ growth into three equal parts, and $0.576$ divides the factor itself by $3$.`,
      },
      {
        question: r`The amount of a medicine in the body, in milligrams, is modeled by $A(t) = 80(0.125)^{t/3}$, where $t$ is the number of hours after a dose. By what percent does the amount decrease each hour?`,
        options: [r`$29.2\%$`, r`$50\%$`, r`$12.5\%$`, r`$87.5\%$`],
        correctAnswer: 1,
        explanation: r`The hourly factor is $(0.125)^{1/3} = 0.5$, a $50\%$ decrease each hour. $87.5\%$ is the decrease over three hours, and $29.2\%$ divides that by $3$. $12.5\%$ is the share remaining after three hours, not a decrease at all.`,
      },
      {
        question: r`The number of cells in a colony is modeled by $C(t) = 50(16)^{t/4}$, where $t$ is the number of hours after the colony is started. By what percent does the number of cells increase each hour?`,
        options: [r`$100\%$`, r`$200\%$`, r`$375\%$`, r`$1{,}500\%$`],
        correctAnswer: 0,
        explanation: r`The hourly factor is $16^{1/4} = 2$, and multiplying by $2$ is a $100\%$ increase. $200\%$ misreads the factor $2$ as the percent increase. $1{,}500\%$ is the increase over four hours, and $375\%$ is that figure divided by $4$.`,
      },
      {
        question: r`The number of users of an app is modeled by $U(t) = 4{,}000(1.69)^{t/2}$, where $t$ is the number of years after the app is released. By what percent does the number of users grow each year?`,
        options: [r`$34.5\%$`, r`$69\%$`, r`$185.61\%$`, r`$30\%$`],
        correctAnswer: 3,
        explanation: r`Since $1.3^{2} = 1.69$, the yearly factor is $1.3$ and the growth is $30\%$ a year. $69\%$ is the growth over two years, and $34.5\%$ halves it. $185.61\%$ comes from squaring $1.69$ where a square root was needed.`,
      },
      {
        question: r`The brightness of a glow stick, in lumens, is modeled by $B(t) = 25(0.36)^{t/2}$, where $t$ is the number of hours after it is activated. By what percent does the brightness decrease each hour?`,
        options: [r`$64\%$`, r`$60\%$`, r`$32\%$`, r`$40\%$`],
        correctAnswer: 3,
        explanation: r`The hourly factor is $\sqrt{0.36} = 0.6$, so the brightness falls $40\%$ each hour. $64\%$ is the decrease over two hours, and $32\%$ is half of that. $60\%$ is the share that remains each hour.`,
      },
    ],
  },
  [r`Decay question answered with the percent remaining (e.g. 64% instead of 36%)`]: {
    kind: 'calc',
    more: [
      {
        question: r`The value of a printer falls $20\%$ each year. By what percent has its value fallen after $3$ years?`,
        options: [r`$51.2\%$`, r`$48.8\%$`, r`$72.8\%$`, r`$60\%$`],
        correctAnswer: 1,
        explanation: r`The share remaining is $(0.8)^{3} = 0.512$, so the value has fallen $1 - 0.512 = 0.488$, or $48.8\%$. $51.2\%$ is the share that remains. $60\%$ is $3 \times 20$, the linear figure, and $72.8\%$ comes from $(1.2)^{3} - 1$, a growth factor.`,
      },
      {
        question: r`A fabric dye loses $30\%$ of its intensity with each wash. After $2$ washes, what percent of the original intensity remains?`,
        options: [r`$40\%$`, r`$51\%$`, r`$49\%$`, r`$9\%$`],
        correctAnswer: 2,
        explanation: r`Each wash keeps $70\%$, so $(0.7)^{2} = 0.49$, or $49\%$, remains. Here the question asks for what remains, so $51\%$, the decrease, is the complement trap. $40\%$ subtracts the linear $60\%$, and $9\%$ uses $0.3$, the share removed, as the factor.`,
      },
      {
        question: r`The number of active listings on a site halves every day. By what percent has the number of listings decreased after $3$ days?`,
        options: [r`$12.5\%$`, r`$87.5\%$`, r`$150\%$`, r`$50\%$`],
        correctAnswer: 1,
        explanation: r`The share remaining is $(0.5)^{3} = 0.125$, so the decrease is $87.5\%$. $12.5\%$ is the share that remains. $150\%$ is $3 \times 50$, which is impossible for a decrease, and $50\%$ is the change in one day only.`,
      },
      {
        question: r`The mass of a melting block of ice, in grams, is modeled by $M(t) = 200(0.6)^{t}$, where $t$ is in hours. By what percent does the mass decrease from $t = 0$ to $t = 2$?`,
        options: [r`$64\%$`, r`$80\%$`, r`$16\%$`, r`$36\%$`],
        correctAnswer: 0,
        explanation: r`The share remaining at $t = 2$ is $(0.6)^{2} = 0.36$, so the decrease is $64\%$. $36\%$ is the share that remains. $80\%$ is $2 \times 40$, the linear figure, and $16\%$ is $(0.4)^{2}$, which uses the share removed as the factor.`,
      },
      {
        question: r`After $2$ years a machine retains $64\%$ of its original value. Its value fell by the same percent each year. By what percent did the value fall each year?`,
        options: [r`$80\%$`, r`$36\%$`, r`$18\%$`, r`$20\%$`],
        correctAnswer: 3,
        explanation: r`The yearly factor is $\sqrt{0.64} = 0.8$, and a factor of $0.8$ is a $20\%$ fall each year. $80\%$ is the share kept each year. $36\%$ is the fall over both years, and $18\%$ is half of that.`,
      },
      {
        question: r`A balloon loses $5\%$ of its helium each hour. By what percent has the amount of helium decreased after $2$ hours?`,
        options: [r`$10.25\%$`, r`$90.25\%$`, r`$9.75\%$`, r`$10\%$`],
        correctAnswer: 2,
        explanation: r`The share remaining is $(0.95)^{2} = 0.9025$, so the decrease is $1 - 0.9025 = 0.0975$, or $9.75\%$. $90.25\%$ is the share that remains. $10\%$ is $2 \times 5$, slightly too large, and $10.25\%$ comes from the growth factor $(1.05)^{2}$.`,
      },
    ],
  },
  [r`Monthly percent change stacked linearly to get an annual percent`]: {
    kind: 'calc',
    more: [
      {
        question: r`The price of a raw material rises $10\%$ each quarter. By what percent does the price rise over $3$ quarters?`,
        options: [r`$30\%$`, r`$33.1\%$`, r`$133.1\%$`, r`$10\%$`],
        correctAnswer: 1,
        explanation: r`$(1.1)^{3} = 1.331$, so the price rises $33.1\%$. $30\%$ is $3 \times 10$, the linear figure, which is too small for compound growth. $10\%$ is one quarter's rise, and $133.1\%$ reads the factor as the percent change.`,
      },
      {
        question: r`The ice cover on a lake shrinks $1\%$ each day. Given that $(0.99)^{30} \approx 0.74$, by about what percent does the ice cover shrink over $30$ days?`,
        options: [r`$74\%$`, r`$30\%$`, r`$34.8\%$`, r`$26\%$`],
        correctAnswer: 3,
        explanation: r`The share remaining is about $0.74$, so the decrease is about $26\%$. $30\%$ is $30 \times 1$, the linear figure, and a compound loss must be smaller than it. $74\%$ is the share that remains, and $34.8\%$ comes from the growth factor $(1.01)^{30}$.`,
      },
      {
        question: r`A warehouse's stock of a part shrinks $4\%$ each month. Which of the following is the percent decrease in the stock over $12$ months, to the nearest tenth of a percent?`,
        options: [r`$48.0\%$`, r`$60.1\%$`, r`$61.3\%$`, r`$38.7\%$`],
        correctAnswer: 3,
        explanation: r`The linear figure is $12 \times 4 = 48\%$, and a compound loss is less than that because each loss comes off a smaller amount, so only $38.7\%$ can be right: $(0.96)^{12} \approx 0.613$. $61.3\%$ is the share that remains, and $60.1\%$ comes from the growth factor $(1.04)^{12}$.`,
      },
      {
        question: r`The number of visitors to a website grows $20\%$ each year. By what percent does the number of visitors grow over $2$ years?`,
        options: [r`$20\%$`, r`$40\%$`, r`$144\%$`, r`$44\%$`],
        correctAnswer: 3,
        explanation: r`$(1.2)^{2} = 1.44$, so the growth over two years is $44\%$. $40\%$ is $2 \times 20$, the linear figure, which misses the growth on the first year's gain. $20\%$ is one year's growth, and $144\%$ reads the factor as the percent change.`,
      },
      {
        question: r`The charge left in a stored battery falls $10\%$ each month. By what percent does the charge fall over $3$ months?`,
        options: [r`$72.9\%$`, r`$30\%$`, r`$33.1\%$`, r`$27.1\%$`],
        correctAnswer: 3,
        explanation: r`$(0.9)^{3} = 0.729$ is the share remaining, so the charge falls $27.1\%$. $30\%$ is the linear figure, which overstates a compound loss. $72.9\%$ is the share that remains, and $33.1\%$ comes from the growth factor $(1.1)^{3}$.`,
      },
      {
        question: r`The area of a city grows $50\%$ each decade. By what percent does the area grow over $3$ decades?`,
        options: [r`$50\%$`, r`$150\%$`, r`$237.5\%$`, r`$337.5\%$`],
        correctAnswer: 2,
        explanation: r`$(1.5)^{3} = 3.375$, and a factor of $3.375$ is growth of $237.5\%$. $150\%$ is $3 \times 50$, the linear figure. $337.5\%$ reads the factor as the percent growth without subtracting the original $100\%$, and $50\%$ is one decade's growth.`,
      },
    ],
  },
  [r`Nominal annual rate compounded monthly or quarterly`]: {
    kind: 'calc',
    more: [
      {
        question: r`A credit union pays interest four times a year: at the end of every $3$ months it multiplies each balance by $1.01$, which it advertises as a nominal annual rate of $4$ percent. A member deposits $10{,}000$ dollars. What is the member's balance, in dollars, after $6$ months?`,
        options: [r`$10{,}400$`, r`$10{,}201$`, r`$10{,}404$`, r`$10{,}200$`],
        correctAnswer: 1,
        explanation: r`Six months is two quarters, so the balance is $10{,}000(1.01)^{2} = 10{,}201$ dollars. $10{,}200$ adds two $1\%$ steps without compounding. $10{,}400$ applies the full yearly rate, and $10{,}404$ multiplies by $1.02$ twice, which uses the wrong rate per period.`,
      },
      {
        question: r`A store card charges a nominal annual rate of $36$ percent, applied monthly: each month the amount owed is multiplied by $1.03$. With no payments, which expression gives the amount owed, in dollars, $2$ years after a purchase of $P$ dollars?`,
        options: [r`$P(1.36)^{24}$`, r`$P(1.03)^{24}$`, r`$P(1.03)^{2}$`, r`$P(1.36)^{2}$`],
        correctAnswer: 1,
        explanation: r`The exponent counts compounding periods, and two years hold $24$ months, each multiplying by $1.03$: $P(1.03)^{24}$. $P(1.36)^{2}$ compounds the nominal rate once a year. $P(1.03)^{2}$ counts years where months are needed, and $P(1.36)^{24}$ applies the yearly rate every month.`,
      },
      {
        question: r`A loan charges a nominal annual rate of $40$ percent, compounded twice a year, so the amount owed is multiplied by $1.2$ every six months. With no payments, by what percent does the amount owed grow in one year?`,
        options: [r`$44\%$`, r`$20\%$`, r`$72.8\%$`, r`$40\%$`],
        correctAnswer: 0,
        explanation: r`Two periods give $(1.2)^{2} = 1.44$, so the amount owed grows $44\%$ in a year. $40\%$ is the nominal rate, which is always below the effective rate. $20\%$ is one period's growth, and $72.8\%$ compounds three periods.`,
      },
      {
        question: r`A loan's nominal annual rate of $12$ percent is applied in four equal steps a year, so the amount owed is multiplied by $1.03$ every $3$ months. With no payments, the amount owed after $18$ months is $P(1.03)^{n}$, where $P$ is the amount borrowed. What is the value of $n$?`,
        options: [r`$6$`, r`$1.5$`, r`$4.5$`, r`$18$`],
        correctAnswer: 0,
        explanation: r`The exponent counts quarters, and $18$ months is $18 \div 3 = 6$ quarters. $18$ counts months, but the amount owed is multiplied once per quarter. $1.5$ counts years, and $4.5$ divides $18$ by $4$ where the length of a quarter, $3$ months, was needed.`,
      },
      {
        question: r`A deposit of $2{,}000$ dollars earns a nominal annual rate of $20$ percent, compounded twice a year, so the balance is multiplied by $1.1$ every six months. How many dollars of interest does the deposit earn in one year?`,
        options: [r`$200$`, r`$420$`, r`$400$`, r`$2{,}420$`],
        correctAnswer: 1,
        explanation: r`The balance after two periods is $2{,}000(1.1)^{2} = 2{,}420$ dollars, so the interest is $2{,}420 - 2{,}000 = 420$ dollars. $400$ uses the nominal $20\%$ with no compounding. $2{,}420$ is the ending balance, not the interest, and $200$ is one period's interest.`,
      },
      {
        question: r`An account is compounded twice a year, and its balance grows by exactly $10.25$ percent over each full year. What is the account's nominal annual interest rate?`,
        options: [r`$10\%$`, r`$5.125\%$`, r`$5\%$`, r`$10.25\%$`],
        correctAnswer: 0,
        explanation: r`The yearly factor is $1.1025 = (1.05)^{2}$, so each half-year pays $5\%$, and the nominal rate is $2 \times 5 = 10\%$. $5\%$ is the rate per period, not the annual rate. $10.25\%$ is the effective rate, and $5.125\%$ halves it as if growth were linear.`,
      },
    ],
  },
  [r`Doubling problem: 'when was the dish a quarter (or half) full?'`]: {
    kind: 'calc',
    more: [
      {
        question: r`The data stored on a server doubles every $3$ hours, and the disk is full at hour $24$. At which hour was the disk half full?`,
        options: [r`$23$`, r`$21$`, r`$18$`, r`$12$`],
        correctAnswer: 1,
        explanation: r`Half full is one doubling before full, and one doubling takes $3$ hours, so the answer is hour $24 - 3 = 21$. $12$ is half the time. $23$ steps back one hour instead of one period, and $18$ steps back two periods, which is when the disk was a quarter full.`,
      },
      {
        question: r`The volume of foam in a tank doubles every $4$ minutes, and the tank is full at minute $40$. At which minute was the tank one-eighth full?`,
        options: [r`$28$`, r`$32$`, r`$5$`, r`$37$`],
        correctAnswer: 0,
        explanation: r`One-eighth is $2^{3}$ smaller, so it came $3$ doublings, or $12$ minutes, before full: minute $28$. $5$ is one-eighth of the time. $37$ steps back $3$ minutes instead of $3$ periods, and $32$ steps back only two periods, to one-quarter full.`,
      },
      {
        question: r`Duckweed on a pond doubles in area every $2$ days. On day $14$ it covers one-quarter of the pond. On which day does it cover the whole pond?`,
        options: [r`$28$`, r`$16$`, r`$18$`, r`$56$`],
        correctAnswer: 2,
        explanation: r`Going from one-quarter to the whole takes two doublings, which is $4$ days, so the pond is covered on day $18$. $16$ allows only one doubling, which reaches half. $56$ multiplies the time by $4$ and $28$ multiplies it by $2$, as if area were proportional to time.`,
      },
      {
        question: r`A stain triples in area every $5$ hours and covers a whole tile at hour $30$. At which hour did the stain cover one-ninth of the tile?`,
        options: [r`$20$`, r`$10$`, r`$25$`, r`$\frac{10}{3}$`],
        correctAnswer: 0,
        explanation: r`One-ninth is $3^{2}$ smaller, so it came two triplings, or $10$ hours, before hour $30$: hour $20$. $25$ steps back one tripling, to one-third. $\frac{10}{3}$ is one-ninth of the time, and $10$ is the length of the step back, not the hour itself.`,
      },
      {
        question: r`A vine's leaf area doubles every week. In week $9$ the leaf area is $800$ square meters. What was the leaf area, in square meters, in week $6$?`,
        options: [r`$100$`, r`$400$`, r`$533$`, r`$200$`],
        correctAnswer: 0,
        explanation: r`Week $6$ is three doublings before week $9$, so the area was $800 \div 2^{3} = 100$ square meters. $400$ steps back one doubling and $200$ steps back two. $533$ is $800 \times \frac{6}{9}$, which treats the area as proportional to time.`,
      },
      {
        question: r`The amount of water in a basin doubles every $6$ hours, and the basin is full at hour $48$. What fraction of the basin was filled at hour $36$?`,
        options: [r`$\frac{1}{2}$`, r`$\frac{1}{4}$`, r`$\frac{3}{4}$`, r`$\frac{1}{12}$`],
        correctAnswer: 1,
        explanation: r`Hour $36$ is $12$ hours, or two doublings, before full, so the basin held $\frac{1}{2^{2}} = \frac{1}{4}$ of its capacity. $\frac{3}{4}$ is $\frac{36}{48}$, the fraction of the time. $\frac{1}{2}$ counts one doubling, and $\frac{1}{12}$ divides by the $12$-hour gap.`,
      },
    ],
  },
  [r`Half-life back-solving: amount known at a late time, asked about an earlier time`]: {
    kind: 'calc',
    more: [
      {
        question: r`The amount of a medication in the bloodstream halves every $4$ hours. At hour $20$ the amount is $10$ milligrams. What was the amount, in milligrams, at hour $8$?`,
        options: [r`$320$`, r`$30$`, r`$40$`, r`$80$`],
        correctAnswer: 3,
        explanation: r`Hour $8$ is $12$ hours, or $3$ halvings, before hour $20$, so the amount was $10 \times 2^{3} = 80$ milligrams. $40$ uses the $2$ halvings that fit in the first $8$ hours. $320$ is the amount at hour $0$, and $30$ multiplies by the number of halvings instead of doubling three times.`,
      },
      {
        question: r`An isotope has a half-life of $3$ years. A sample contains $7$ grams of the isotope $15$ years after it was sealed. How many grams did it contain $9$ years after it was sealed?`,
        options: [r`$14$`, r`$56$`, r`$28$`, r`$224$`],
        correctAnswer: 2,
        explanation: r`Year $9$ is $6$ years, or $2$ half-lives, before year $15$, so the sample held $7 \times 2^{2} = 28$ grams. $56$ uses the $3$ half-lives that fit in the first $9$ years. $224$ is the amount when the sample was sealed, and $14$ steps back one half-life only.`,
      },
      {
        question: r`The concentration of a gas in a sealed room halves every $10$ minutes. At minute $60$ the concentration is $4$ units. At which minute was the concentration $32$ units?`,
        options: [r`$40$`, r`$90$`, r`$3$`, r`$30$`],
        correctAnswer: 3,
        explanation: r`$32 \div 4 = 8 = 2^{3}$, so the reading of $32$ came $3$ halvings, or $30$ minutes, before minute $60$: minute $30$. $3$ is the number of halvings, not a time. $90$ steps forward, where the concentration is lower, and $40$ steps back only two halvings.`,
      },
      {
        question: r`A substance has a half-life of $2$ hours. At $4$ p.m. a sample contains $2.5$ grams of the substance. How many grams did the sample contain at $10$ a.m. the same day?`,
        options: [r`$10$`, r`$15$`, r`$20$`, r`$7.5$`],
        correctAnswer: 2,
        explanation: r`From $10$ a.m. to $4$ p.m. is $6$ hours, or $3$ half-lives, so the sample held $2.5 \times 2^{3} = 20$ grams. $7.5$ multiplies by $3$ instead of doubling three times. $10$ steps back two half-lives, and $15$ multiplies by the $6$ hours.`,
      },
      {
        question: r`A technician records $48$ grams of an isotope on day $10$ of an experiment and $6$ grams of it on day $40$. What is the isotope's half-life, in days?`,
        options: [r`$5$`, r`$3$`, r`$10$`, r`$3.75$`],
        correctAnswer: 2,
        explanation: r`$48 \div 6 = 8 = 2^{3}$, so $3$ half-lives fit in the $30$-day gap, and one half-life is $10$ days. $3$ is the number of half-lives. $3.75$ divides the $30$ days by the ratio $8$, and $5$ divides day $40$ by $8$.`,
      },
      {
        question: r`An isotope has a half-life of $8$ years. A rock contains $11$ micrograms of the isotope $40$ years after it formed. How many micrograms did it contain $16$ years after it formed?`,
        options: [r`$44$`, r`$352$`, r`$88$`, r`$33$`],
        correctAnswer: 2,
        explanation: r`Year $16$ is $24$ years, or $3$ half-lives, before year $40$, so the rock held $11 \times 2^{3} = 88$ micrograms. $44$ uses the $2$ half-lives that fit in the first $16$ years. $352$ is the amount when the rock formed, and $33$ multiplies by $3$ instead of doubling three times.`,
      },
    ],
  },
  [r`Solving $2^{k} = N$ for a big $N$ such as 1024, 2048, or 4096`]: {
    kind: 'calc',
    more: [
      {
        question: r`In the equation $5 \cdot 2^{k} = 1{,}280$, what is the value of $k$?`,
        options: [r`$7$`, r`$9$`, r`$256$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`Dividing by $5$ gives $2^{k} = 256$, and $256 = 2^{8}$, so $k = 8$. $256$ is the value of $2^{k}$, not of $k$. $7$ and $9$ belong to $2^{7} = 128$ and $2^{9} = 512$, the neighboring powers.`,
      },
      {
        question: r`A lab culture starts with $2$ cells, and the number of cells triples every $2$ days. After how many days does the culture contain $1{,}458$ cells?`,
        options: [r`$12$`, r`$10$`, r`$729$`, r`$6$`],
        correctAnswer: 0,
        explanation: r`$1{,}458 \div 2 = 729 = 3^{6}$, so it takes $6$ triplings, and each takes $2$ days: $12$ days. $6$ is the number of triplings, not the number of days. $729$ is the ratio, and $10$ comes from reading $729$ as $3^{5}$.`,
      },
      {
        question: r`In the equation $7 \cdot 2^{k} = 14{,}336$, what is the value of $k$?`,
        options: [r`$12$`, r`$11$`, r`$10$`, r`$2{,}048$`],
        correctAnswer: 1,
        explanation: r`Dividing by $7$ gives $2^{k} = 2{,}048$, and $2{,}048 = 2^{11}$, so $k = 11$. $10$ belongs to $1{,}024$ and $12$ belongs to $4{,}096$, the neighboring powers. $2{,}048$ is the value of $2^{k}$ itself.`,
      },
      {
        question: r`A sample of $25$ cells doubles every $3$ hours. After how many hours does the sample contain $6{,}400$ cells?`,
        options: [r`$8$`, r`$21$`, r`$24$`, r`$256$`],
        correctAnswer: 2,
        explanation: r`$6{,}400 \div 25 = 256 = 2^{8}$, so the sample needs $8$ doublings, and $8 \times 3 = 24$ hours. $8$ is the number of doublings, not yet multiplied by the $3$-hour period. $256$ is the ratio, and $21$ comes from reading $256$ as $2^{7}$.`,
      },
      {
        question: r`A tournament begins with $2{,}048$ players, and half of the remaining players are eliminated in each round. After how many rounds do exactly $4$ players remain?`,
        options: [r`$9$`, r`$10$`, r`$512$`, r`$11$`],
        correctAnswer: 0,
        explanation: r`$2{,}048 \div 4 = 512 = 2^{9}$, so $9$ halvings are needed. $11$ is the number of rounds to get from $2{,}048$ down to $1$ player, since $2{,}048 = 2^{11}$. $10$ leaves $2$ players, and $512$ is the ratio, not the number of rounds.`,
      },
      {
        question: r`A savings challenge starts with $6$ coins in a jar, and the number of coins doubles each week. How many coins are in the jar after $7$ weeks?`,
        options: [r`$1{,}536$`, r`$384$`, r`$768$`, r`$84$`],
        correctAnswer: 2,
        explanation: r`Seven doublings multiply by $2^{7} = 128$, and $6 \times 128 = 768$. $84$ is $6 \times 2 \times 7$, which multiplies by $2$ and by $7$ instead of raising $2$ to the $7$th power. $384$ uses $2^{6} = 64$ and $1{,}536$ uses $2^{8} = 256$.`,
      },
    ],
  },
  [r`'After how many years does it FIRST exceed / drop below...' threshold questions`]: {
    kind: 'calc',
    more: [
      {
        question: r`A tank holds $500$ liters of water and loses $20\%$ of its water each month. After how many months does the tank first hold less than $300$ liters?`,
        options: [r`$2$`, r`$3$`, r`$4$`, r`$5$`],
        correctAnswer: 1,
        explanation: r`Multiply by $0.8$ each month: $400$, $320$, $256$. The amount is first below $300$ after $3$ months. $2$ is the last month still above, and it is also the linear estimate, $200 \div 100$. $4$ is one month past the crossing, and $5$ comes from stepping down by $10\%$ a month instead of $20\%$.`,
      },
      {
        question: r`A sample contains $80$ bacteria, and the number triples every $5$ hours. After how many hours does the sample first contain more than $2{,}000$ bacteria?`,
        options: [r`$10$`, r`$15$`, r`$3$`, r`$20$`],
        correctAnswer: 1,
        explanation: r`Step by $3$: $240$, $720$, $2{,}160$. That is $3$ periods, and $3 \times 5 = 15$ hours. $3$ is the number of periods, not the number of hours. $10$ hours gives only $720$, the last check below, and $20$ hours is one period past the first crossing.`,
      },
      {
        question: r`A region has $600$ thousand residents and grows $4\%$ each year. Given that $(1.04)^{10} \approx 1.48$ and $(1.04)^{11} \approx 1.54$, after how many years does the region first have more than $900$ thousand residents?`,
        options: [r`$12$`, r`$13$`, r`$11$`, r`$10$`],
        correctAnswer: 2,
        explanation: r`The target ratio is $\frac{900}{600} = 1.5$. After $10$ years the factor is about $1.48$, still short, and after $11$ it is about $1.54$, so the answer is $11$. $10$ is the last year below. $13$ is the linear estimate $0.5 \div 0.04 = 12.5$ rounded up, and $12$ is that estimate rounded down.`,
      },
      {
        question: r`A patient receives $960$ milligrams of a drug, and the amount in the body halves every $6$ hours. After how many hours is the amount first below $100$ milligrams?`,
        options: [r`$24$`, r`$18$`, r`$4$`, r`$30$`],
        correctAnswer: 0,
        explanation: r`Halve repeatedly: $480$, $240$, $120$, $60$. That takes $4$ periods, or $24$ hours. At $18$ hours the amount is $120$, still above $100$. $4$ is the number of periods, and $30$ hours is one period too many.`,
      },
      {
        question: r`A forest contains $1{,}000$ trees, and the number of trees grows $10\%$ each year. After how many years does the forest first contain more than $1{,}600$ trees?`,
        options: [r`$7$`, r`$6$`, r`$5$`, r`$4$`],
        correctAnswer: 2,
        explanation: r`Step by $1.1$: $1{,}100$, $1{,}210$, $1{,}331$, $1{,}464.1$, $1{,}610.51$. The count first passes $1{,}600$ after $5$ years. $4$ is the last year below. $6$ is the linear estimate, $600 \div 100$, and $7$ is one more than that.`,
      },
      {
        question: r`A video is shared with $15$ people, and the number of people who have seen it doubles every $20$ minutes. After how many minutes have more than $1{,}000$ people first seen it?`,
        options: [r`$120$`, r`$160$`, r`$7$`, r`$140$`],
        correctAnswer: 3,
        explanation: r`Doubling from $15$ gives $30$, $60$, $120$, $240$, $480$, $960$, $1{,}920$. The count passes $1{,}000$ at the $7$th doubling, which is $140$ minutes. $120$ minutes gives $960$, just short. $7$ is the number of periods, and $160$ is one period too many.`,
      },
    ],
  },
  [r`Comparing a fixed-dollar plan against a fixed-percent plan over n years`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two vans are bought for $30{,}000$ dollars each. Van A loses a fixed $4{,}500$ dollars of value each year. Van B loses $20\%$ of its current value each year. After $3$ years, how many dollars greater is Van A's value than Van B's?`,
        options: [r`$16{,}500$`, r`$15{,}360$`, r`$1{,}140$`, r`$4{,}500$`],
        correctAnswer: 2,
        explanation: r`A: $30{,}000 - 3(4{,}500) = 16{,}500$. B: $30{,}000(0.8)^{3} = 30{,}000(0.512) = 15{,}360$. The difference is $1{,}140$ dollars. $16{,}500$ and $15{,}360$ are the two values. $4{,}500$ uses a simple $60\%$ loss for B, which gives $12{,}000$.`,
      },
      {
        question: r`A drum kit is bought for $5{,}000$ dollars. Under a flat plan it loses $800$ dollars of value each year. Under a percent plan it loses $20\%$ of its current value each year. After $2$ years, how many more dollars of value has it lost under the percent plan than under the flat plan?`,
        options: [r`$200$`, r`$3{,}200$`, r`$1{,}800$`, r`$400$`],
        correctAnswer: 0,
        explanation: r`Percent plan: $5{,}000(0.8)^{2} = 3{,}200$, a loss of $1{,}800$. Flat plan: a loss of $2(800) = 1{,}600$. The percent plan loses $200$ dollars more. $1{,}800$ is one plan's loss and $3{,}200$ is one plan's value. $400$ uses a simple $40\%$ loss of $2{,}000$.`,
      },
      {
        question: r`A gym's yearly fee is $400$ dollars. Under plan P the fee rises $5\%$ each year, and under plan F it rises by a fixed $20$ dollars each year. What is the fee, in dollars, under plan P after $2$ years?`,
        options: [r`$440$`, r`$1$`, r`$420$`, r`$441$`],
        correctAnswer: 3,
        explanation: r`Plan P: $400(1.05)^{2} = 400(1.1025) = 441$ dollars. $440$ is plan F's fee, $400 + 2(20)$, which is also what simple growth would give. $1$ is the difference between the plans, and $420$ is the fee after one year only.`,
      },
      {
        question: r`Two cultures each have a mass of $200$ grams. Culture X gains a fixed $50$ grams each day. Culture Y gains $20\%$ of its mass each day. After $3$ days, how many grams greater is the mass of Culture X than the mass of Culture Y?`,
        options: [r`$345.6$`, r`$350$`, r`$4.4$`, r`$30$`],
        correctAnswer: 2,
        explanation: r`X: $200 + 3(50) = 350$. Y: $200(1.2)^{3} = 200(1.728) = 345.6$. X is ahead by $4.4$ grams, so the percent model is not always the larger one. $350$ and $345.6$ are the two masses. $30$ uses simple growth for Y, $200(1.6) = 320$.`,
      },
      {
        question: r`Two accounts each start with $1{,}000$ dollars. Account S adds a fixed $250$ dollars each year. Account T grows $30\%$ each year. After $2$ years, how many dollars greater is the balance of Account T than the balance of Account S?`,
        options: [r`$1{,}500$`, r`$190$`, r`$1{,}690$`, r`$100$`],
        correctAnswer: 1,
        explanation: r`S: $1{,}000 + 2(250) = 1{,}500$. T: $1{,}000(1.3)^{2} = 1{,}690$. The difference is $190$ dollars. $1{,}690$ and $1{,}500$ are the two balances. $100$ uses simple growth for T, $1{,}000(1.6) = 1{,}600$.`,
      },
      {
        question: r`A car is bought for $8{,}000$ dollars. A flat plan values it at $1{,}000$ dollars less each year, and a percent plan values it at $25\%$ less than its current value each year. Under the percent plan, how many dollars of value has the car lost after $2$ years?`,
        options: [r`$3{,}500$`, r`$2{,}000$`, r`$4{,}000$`, r`$4{,}500$`],
        correctAnswer: 0,
        explanation: r`Under the percent plan the value is $8{,}000(0.75)^{2} = 8{,}000(0.5625) = 4{,}500$ dollars, so the loss is $8{,}000 - 4{,}500 = 3{,}500$ dollars. $4{,}500$ is the value, not the loss. $4{,}000$ is a simple $50\%$ loss, and $2{,}000$ is the flat plan's loss.`,
      },
    ],
  },
  [r`Desmos shortcut for exponential threshold problems`]: {
    kind: 'concept',
    more: [
      {
        question: r`A sample of $900$ grams loses $15\%$ of its mass each hour. A student graphs $y = 900(0.85)^{x}$ and $y = 230$ and sees that the graphs cross at about $x = 8.4$. After how many whole hours is the mass first below $230$ grams?`,
        options: [r`$9$`, r`$8.4$`, r`$10$`, r`$8$`],
        correctAnswer: 0,
        explanation: r`At hour $8$ the curve has not yet reached the line, so the mass is still above $230$; hour $9$ is the first whole hour past the crossing. Rounding down to $8$ because the quantity is decreasing is the trap: the crossing is rounded up for decay as well. $8.4$ is not a whole hour, and $10$ is one hour late.`,
      },
      {
        question: r`An account of $2{,}000$ dollars grows $5\%$ every $3$ months. A student graphs $y = 2{,}000(1.05)^{x}$ and $y = 2{,}470$ and sees that the graphs cross at about $x = 4.3$. Interest is added only at the end of each $3$-month period. After how many months is the balance first above $2{,}470$ dollars?`,
        options: [r`$13$`, r`$15$`, r`$12$`, r`$5$`],
        correctAnswer: 1,
        explanation: r`Here $x$ counts $3$-month periods, so round $4.3$ up to $5$ periods and then convert: $5 \times 3 = 15$ months. $12$ months is $4$ periods, when the balance is still short. $13$ multiplies $4.3$ by $3$ before rounding, and $5$ is the number of periods, not the number of months.`,
      },
    ],
  },
}
