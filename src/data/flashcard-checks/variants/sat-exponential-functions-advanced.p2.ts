import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-exponential-functions-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Rebasing to a LONGER unit: the factor is $1.02$ per month. What is the factor per year?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The amount of a pesticide left on a leaf is multiplied by $0.9$ each day. By what percent does the amount decrease over each two-day period?`,
        options: [r`$5.1\%$`, r`$19\%$`, r`$81\%$`, r`$20\%$`],
        correctAnswer: 1,
        explanation: r`The two-day factor is $(0.9)^{2} = 0.81$, a decrease of $19\%$. $20\%$ adds two $10\%$ losses, which overstates a compound loss. $5.1\%$ comes from the square root of $0.9$, the conversion run backward, and $81\%$ is the share that remains.`,
      },
      {
        question: r`The number of downloads of a song doubles every day. The number is rewritten as $D = D_{0} \cdot b^{q}$, where $D_{0}$ is the starting number and $q$ counts three-day periods. What is the value of $b$?`,
        options: [r`$4$`, r`$6$`, r`$8$`, r`$1.26$`],
        correctAnswer: 2,
        explanation: r`One period holds three daily doublings, so $b = 2^{3} = 8$. $6$ is $2 \times 3$, which multiplies where a power is needed. $1.26$ is the cube root of $2$, the conversion for a shorter unit, and $4$ uses only two days.`,
      },
      {
        question: r`A company's revenue is multiplied by $1.2$ each year. By what percent does the revenue grow over each two-year period?`,
        options: [r`$144\%$`, r`$40\%$`, r`$44\%$`, r`$9.5\%$`],
        correctAnswer: 2,
        explanation: r`The two-year factor is $(1.2)^{2} = 1.44$, growth of $44\%$. $40\%$ adds two $20\%$ steps, the linear figure. $9.5\%$ comes from the square root of $1.2$, a root where a power was needed, and $144\%$ reads the factor as the percent growth.`,
      },
      {
        question: r`The number of visitors to a park is modeled by $N(d) = 70(1.03)^{d}$, where $d$ is the number of days after opening. Which expression gives the number of visitors $w$ weeks after opening?`,
        options: [r`$70\left[(1.03)^{7}\right]^{w}$`, r`$70\left[1 + 7(0.03)\right]^{w}$`, r`$70\left[(1.03)^{1/7}\right]^{w}$`, r`$70\left[7(1.03)\right]^{w}$`],
        correctAnswer: 0,
        explanation: r`One week is $7$ days, so $d = 7w$ and the weekly factor is $(1.03)^{7}$. The expression with $(1.03)^{1/7}$ takes a root, which is the conversion to a shorter unit. The base $1 + 7(0.03)$ adds seven $3\%$ steps without compounding, and $7(1.03)$ multiplies the factor by $7$.`,
      },
      {
        question: r`The strength of a radio signal is multiplied by $0.5$ each hour. The strength is rewritten as $S = S_{0} \cdot b^{k}$, where $k$ is the number of three-hour blocks. What is the value of $b$?`,
        options: [r`$0.167$`, r`$1.5$`, r`$0.794$`, r`$0.125$`],
        correctAnswer: 3,
        explanation: r`A block holds three hourly halvings, so $b = (0.5)^{3} = 0.125$. $1.5$ multiplies $0.5$ by $3$, which would make the signal grow. $0.794$ is the cube root of $0.5$, the conversion run backward, and $0.167$ divides $0.5$ by $3$.`,
      },
      {
        question: r`The number of members of a forum is multiplied by $1.5$ each year. The number is rewritten as $M = M_{0} \cdot b^{n}$, where $n$ is the number of two-year periods. What is the value of $b$?`,
        options: [r`$2.0$`, r`$3.0$`, r`$2.25$`, r`$1.225$`],
        correctAnswer: 2,
        explanation: r`Two yearly steps give $b = (1.5)^{2} = 2.25$. $2.0$ adds two $50\%$ steps to $1$, the linear figure. $1.225$ is the square root of $1.5$, a root where a power was needed, and $3.0$ doubles the factor.`,
      },
    ],
  },
  [r`Write the exponent: a quantity rises $6\%$ every $5$ years. What is the exponent after $t$ years?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A monthly fee is $40$ dollars and rises $2\%$ every month. Which expression gives the fee, in dollars, after $t$ years?`,
        options: [r`$40(1.02)^{t}$`, r`$40(1.24)^{t}$`, r`$40(1.02)^{12t}$`, r`$40(1.02)^{t/12}$`],
        correctAnswer: 2,
        explanation: r`The exponent counts months, and $t$ years hold $12t$ months; $t = 1$ must give twelve factors of $1.02$. The exponent $\frac{t}{12}$ inverts the conversion. $40(1.24)^{t}$ adds twelve $2\%$ steps without compounding, and $40(1.02)^{t}$ treats $2\%$ as a yearly rate.`,
      },
      {
        question: r`The number of trees in an orchard is modeled by $P(t) = 150(1.07)^{t/4}$, where $t$ is in months. Which statement describes the model?`,
        options: [r`The number grows by $7\%$ every month.`, r`The number grows by $28\%$ every month.`, r`The number grows by $7\%$ four times a month.`, r`The number grows by $7\%$ every $4$ months.`],
        correctAnswer: 3,
        explanation: r`The exponent $\frac{t}{4}$ reaches $1$ when $t = 4$, so one factor of $1.07$ is applied every $4$ months. Growth of $7\%$ every month would need the exponent $t$. $28\%$ multiplies the rate by $4$, and four times a month would need the exponent $4t$.`,
      },
    ],
  },
  [r`Exponential data in a table with entries every $2$ weeks: how do you find the percent change per WEEK?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The pressure in a leaking cylinder is $250$ kPa at hour $0$, $160$ kPa at hour $2$ and $102.4$ kPa at hour $4$. The decay is exponential. By what percent does the pressure decrease each hour?`,
        options: [r`$18\%$`, r`$36\%$`, r`$20\%$`, r`$80\%$`],
        correctAnswer: 2,
        explanation: r`The two-hour factor is $\frac{160}{250} = 0.64$, and the hourly factor is $\sqrt{0.64} = 0.8$, a $20\%$ decrease. $36\%$ is the decrease over two hours. $18\%$ is half of that, and $80\%$ is the share that remains each hour.`,
      },
      {
        question: r`A startup has $5$ employees in year $0$, $40$ in year $3$ and $320$ in year $6$, and the number grows exponentially. By what percent does the number of employees increase each year?`,
        options: [r`$700\%$`, r`$200\%$`, r`$100\%$`, r`$233\%$`],
        correctAnswer: 2,
        explanation: r`The three-year factor is $\frac{40}{5} = 8$, and its cube root is $2$, so the number doubles each year: a $100\%$ increase. $700\%$ is the increase over three years, and $233\%$ is a third of that. $200\%$ misreads the factor $2$ as the percent increase.`,
      },
      {
        question: r`The mass of a block of dry ice is $640$ grams on day $0$, $80$ grams on day $3$ and $10$ grams on day $6$. The decay is exponential. By what percent does the mass decrease each day?`,
        options: [r`$87.5\%$`, r`$50\%$`, r`$12.5\%$`, r`$29.2\%$`],
        correctAnswer: 1,
        explanation: r`The three-day factor is $\frac{80}{640} = \frac{1}{8}$, and its cube root is $\frac{1}{2}$, a $50\%$ decrease each day. $87.5\%$ is the decrease over three days, and $29.2\%$ is a third of that. $12.5\%$ is the share that remains after three days.`,
      },
      {
        question: r`A fan page has $200$ followers at month $0$, $450$ at month $2$ and about $1{,}013$ at month $4$, and it grows exponentially. The number of followers is modeled by $F = 200 \cdot b^{m}$, where $m$ is the number of months. What is the value of $b$?`,
        options: [r`$2.25$`, r`$1.625$`, r`$1.5$`, r`$1.125$`],
        correctAnswer: 2,
        explanation: r`The two-month factor is $\frac{450}{200} = 2.25$, and the monthly factor is $\sqrt{2.25} = 1.5$. $2.25$ is the factor for the table's two-month step. $1.125$ halves $2.25$, and $1.625$ halves the $125\%$ increase, a linear split.`,
      },
      {
        question: r`A quantity grows exponentially. It is $300$ at week $0$ and $363$ at week $2$. What is the quantity at week $1$?`,
        options: [r`$330$`, r`$399.3$`, r`$331.5$`, r`$363$`],
        correctAnswer: 0,
        explanation: r`The two-week factor is $\frac{363}{300} = 1.21$, so the weekly factor is $1.1$ and the week $1$ value is $300(1.1) = 330$. $331.5$ is the average of $300$ and $363$, which fits a line and not an exponential. $363$ is the week $2$ value, and $399.3$ is the week $3$ value.`,
      },
      {
        question: r`A car part is worth $500$ dollars in year $0$, $180$ dollars in year $2$ and $64.80$ dollars in year $4$. The decay is exponential. By what percent does the value decrease each year?`,
        options: [r`$60\%$`, r`$64\%$`, r`$32\%$`, r`$40\%$`],
        correctAnswer: 3,
        explanation: r`The two-year factor is $\frac{180}{500} = 0.36$, and the yearly factor is $\sqrt{0.36} = 0.6$, a $40\%$ decrease. $64\%$ is the decrease over two years, and $32\%$ is half of that. $60\%$ is the share that remains each year.`,
      },
    ],
  },
  [r`The time asked is not a whole number of periods (for example $21$ minutes when the rate is per $14$ minutes)`]: {
    kind: 'calc',
    more: [
      {
        question: r`A signal loses $36\%$ of its strength for every $8$ kilometers of cable. By what percent does the strength decrease over $12$ kilometers of cable?`,
        options: [r`$54\%$`, r`$36\%$`, r`$48.8\%$`, r`$51.2\%$`],
        correctAnswer: 2,
        explanation: r`Twelve kilometers is $1.5$ periods, and $(0.64)^{1.5} = 0.64 \times 0.8 = 0.512$, so the decrease is $48.8\%$. $54\%$ is $1.5 \times 36$, the linear figure. $36\%$ drops the extra $4$ kilometers, and $51.2\%$ is the share that remains.`,
      },
      {
        question: r`An online community has $80$ members, and the number of members is multiplied by $9$ every $4$ years. How many members does it have after $6$ years?`,
        options: [r`$3{,}600$`, r`$1{,}080$`, r`$720$`, r`$2{,}160$`],
        correctAnswer: 3,
        explanation: r`Six years is $1.5$ periods, and $9^{1.5} = 9 \times 3 = 27$, so the count is $80 \times 27 = 2{,}160$. $720$ stops after one period. $1{,}080$ multiplies $9$ by $1.5$, and $3{,}600$ is halfway between the values at $4$ and $8$ years ($720$ and $6{,}480$).`,
      },
      {
        question: r`A city's water use quadruples every $30$ years. By what percent does the water use grow in $15$ years?`,
        options: [r`$200\%$`, r`$100\%$`, r`$150\%$`, r`$50\%$`],
        correctAnswer: 1,
        explanation: r`Fifteen years is half a period, and $4^{0.5} = 2$, so the use doubles: growth of $100\%$. $150\%$ is half of the $300\%$ growth in a full period, a linear split. $200\%$ reads the factor $2$ as the percent growth, and $50\%$ is the share of the period that has passed, not a growth figure.`,
      },
      {
        question: r`A sample of $3$ cells quadruples every $2$ hours. How many cells does the sample contain after $5$ hours?`,
        options: [r`$120$`, r`$30$`, r`$48$`, r`$96$`],
        correctAnswer: 3,
        explanation: r`Five hours is $2.5$ periods, and $4^{2.5} = 2^{5} = 32$, so the count is $3 \times 32 = 96$. $48$ stops after two full periods. $30$ multiplies $4$ by $2.5$, and $120$ is halfway between the values at $4$ and $6$ hours ($48$ and $192$).`,
      },
      {
        question: r`The mass of a sample falls to one-quarter of its value every $6$ days. The sample has a mass of $640$ grams. What is its mass, in grams, after $9$ days?`,
        options: [r`$40$`, r`$80$`, r`$100$`, r`$160$`],
        correctAnswer: 1,
        explanation: r`Nine days is $1.5$ periods, and $\left(\frac{1}{4}\right)^{1.5} = \frac{1}{8}$, so the mass is $640 \div 8 = 80$ grams. $160$ stops after one period, and $40$ rounds up to two periods. $100$ is halfway between those two values, which exponential decay does not follow.`,
      },
      {
        question: r`The number of transistors that fit on a chip is multiplied by $16$ every $12$ years. By what factor is the number multiplied over $30$ years?`,
        options: [r`$4{,}096$`, r`$40$`, r`$256$`, r`$1{,}024$`],
        correctAnswer: 3,
        explanation: r`Thirty years is $2.5$ periods, and $16^{2.5} = 16^{2} \times \sqrt{16} = 256 \times 4 = 1{,}024$. $256$ uses only two full periods, and $4{,}096$ rounds up to three. $40$ is $16 \times 2.5$, which multiplies where a power is needed.`,
      },
    ],
  },
  [r`'The value in one year is how many times the value in an earlier year?' for $N(t) = a \cdot b^{t}$`]: {
    kind: 'calc',
    more: [
      {
        question: r`A bacterial count is modeled by $A(t) = 450(2)^{t}$, where $t$ is in hours. The count at $t = 9$ is how many times the count at $t = 5$?`,
        options: [r`$16$`, r`$4$`, r`$7{,}200$`, r`$8$`],
        correctAnswer: 0,
        explanation: r`The ratio is $2^{9 - 5} = 2^{4} = 16$, and the starting value $450$ cancels. $8$ miscounts the gap as $3$ hours. $4$ is the gap itself, not the factor, and $7{,}200$ is $450 \times 16$, which brings back a starting value that should have canceled.`,
      },
      {
        question: r`The mass of a sample, in grams, is modeled by $M(t) = 96(0.5)^{t}$, where $t$ is in days. The mass at $t = 7$ is what fraction of the mass at $t = 4$?`,
        options: [r`$\frac{1}{8}$`, r`$\frac{1}{4}$`, r`$\frac{4}{7}$`, r`$\frac{1}{16}$`],
        correctAnswer: 0,
        explanation: r`The ratio is $(0.5)^{7 - 4} = (0.5)^{3} = \frac{1}{8}$. $\frac{1}{4}$ and $\frac{1}{16}$ miscount the gap as $2$ or $4$ days. $\frac{4}{7}$ is the ratio of the two times, which treats the model as proportional to time.`,
      },
      {
        question: r`The value of a collection, in dollars, is modeled by $V(t) = 12{,}500(1.2)^{t}$, with $t$ counted in years from $2015$. The value in $2031$ is how many times the value in $2029$?`,
        options: [r`$1.728$`, r`$1.44$`, r`$1.40$`, r`$1.2$`],
        correctAnswer: 1,
        explanation: r`Only the gap of $2$ years matters: $(1.2)^{2} = 1.44$. $1.40$ is the linear figure $1 + 2(0.2)$. $1.728$ counts $3$ years, as if both end years were included, and $1.2$ is the factor for a single year.`,
      },
      {
        question: r`The area covered by a city, in square kilometers, is modeled by $P(t) = 640(1.5)^{t}$, where $t$ is in decades. By what percent is $P(6)$ greater than $P(4)$?`,
        options: [r`$100\%$`, r`$125\%$`, r`$225\%$`, r`$50\%$`],
        correctAnswer: 1,
        explanation: r`The ratio is $(1.5)^{2} = 2.25$, so $P(6)$ is $125\%$ greater than $P(4)$. $100\%$ adds two $50\%$ steps, the linear figure. $225\%$ reads the factor as the percent increase, and $50\%$ is the increase over one decade.`,
      },
      {
        question: r`A quantity is modeled by $N(t) = 85(3)^{t}$, where $t$ is in weeks. At a time $T$, the quantity is $81$ times its value at $t = 2$. What is the value of $T$?`,
        options: [r`$8$`, r`$4$`, r`$6$`, r`$27$`],
        correctAnswer: 2,
        explanation: r`The ratio is $3^{T - 2} = 81 = 3^{4}$, so the gap is $4$ weeks and $T = 2 + 4 = 6$. $4$ is the gap, not the time. $27$ is $81 \div 3$, which divides where an exponent is needed, and $8$ is $2 \times 4$, which multiplies the starting time by the gap.`,
      },
      {
        question: r`The number of fish in a lake is modeled by $R(t) = 1{,}900(0.9)^{t}$, where $t$ is the number of years after $2000$. The number in $2012$ is what percent of the number in $2010$?`,
        options: [r`$80\%$`, r`$81\%$`, r`$19\%$`, r`$90\%$`],
        correctAnswer: 1,
        explanation: r`The ratio is $(0.9)^{2} = 0.81$, so the $2012$ number is $81\%$ of the $2010$ number. $80\%$ subtracts two $10\%$ losses, the linear figure. $19\%$ is the decrease, not the share that the question asks for, and $90\%$ is the factor for one year.`,
      },
    ],
  },
  [r`A quantity is $4$ times its starting value after $10$ years. How do you find when it is $64$ times its starting value?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The number of spores in a sample is growing exponentially. Twenty minutes into an experiment there are $16$ times as many spores as at the beginning. How many minutes into the experiment are there $128$ times as many as at the beginning?`,
        options: [r`$35$`, r`$15$`, r`$160$`, r`$5$`],
        correctAnswer: 0,
        explanation: r`$16 = 2^{4}$, so one doubling takes $5$ minutes, and $128 = 2^{7}$ needs $7$ doublings: $35$ minutes. $160$ is $20 \times 8$, time taken as proportional to the multiple. $5$ is the doubling time, and $15$ is the extra time after the first $20$ minutes.`,
      },
      {
        question: r`The charge stored in a device falls exponentially once it is unplugged, and $12$ days later it is at $\frac{1}{8}$ of its full level. How many days after the device is unplugged will the charge be at $\frac{1}{32}$ of its full level?`,
        options: [r`$4$`, r`$8$`, r`$20$`, r`$48$`],
        correctAnswer: 2,
        explanation: r`$8 = 2^{3}$, so one halving takes $4$ days, and $32 = 2^{5}$ needs $5$ halvings: $20$ days. $48$ is $12 \times 4$, time taken as proportional to the ratio. $8$ is the extra time after day $12$, and $4$ is the length of one halving.`,
      },
      {
        question: r`An investment that grows exponentially reaches $4$ times the original deposit in $6$ years. At the same rate, how many years from the date of the deposit will it take to reach $32$ times the original deposit?`,
        options: [r`$48$`, r`$15$`, r`$3$`, r`$9$`],
        correctAnswer: 1,
        explanation: r`$4 = 2^{2}$, so one doubling takes $3$ years, and $32 = 2^{5}$ needs $5$ doublings: $15$ years. $48$ is $6 \times 8$, time taken as proportional to the multiple. $3$ is the doubling time, and $9$ is the extra time after the first $6$ years.`,
      },
      {
        question: r`A colony of ants has grown exponentially to $16$ times its original size in $12$ weeks. If the pattern continues, the colony will be how many times its original size $21$ weeks after it began?`,
        options: [r`$28$`, r`$64$`, r`$128$`, r`$112$`],
        correctAnswer: 2,
        explanation: r`$16 = 2^{4}$, so one doubling takes $3$ weeks, and $21$ weeks hold $7$ doublings: $2^{7} = 128$. $28$ is $16 \times \frac{21}{12}$, the multiple taken as proportional to time. $64$ counts only $6$ doublings, and $112$ is $16 \times 7$, which multiplies by the number of doublings.`,
      },
      {
        question: r`The audience of a podcast has grown exponentially to $25$ times its launch-day size in $6$ months. If the pattern continues, how many months after launch will the audience be $125$ times its launch-day size?`,
        options: [r`$30$`, r`$15$`, r`$9$`, r`$3$`],
        correctAnswer: 2,
        explanation: r`$25 = 5^{2}$, so each multiplication by $5$ takes $3$ months, and $125 = 5^{3}$ needs three of them: $9$ months. $30$ is $6 \times 5$, time taken as proportional to the multiple. $3$ is the length of one step, and $15$ is $3 \times 5$, which uses the base where the exponent is needed.`,
      },
      {
        question: r`The concentration of a pollutant in a stream falls exponentially after a spill is contained, and $8$ hours later it is at $\frac{1}{100}$ of its peak level. How many hours after containment will it be at $\frac{1}{1{,}000{,}000}$ of its peak level?`,
        options: [r`$24$`, r`$80{,}000$`, r`$16$`, r`$4$`],
        correctAnswer: 0,
        explanation: r`$100 = 10^{2}$, so each cut to a tenth takes $4$ hours, and $1{,}000{,}000 = 10^{6}$ needs $6$ cuts: $24$ hours. $80{,}000$ is $8 \times 10{,}000$, time taken as proportional to the ratio. $4$ is the length of one step, and $16$ is the extra time after hour $8$.`,
      },
    ],
  },
  [r`Threshold problem where a GAP shrinks by a percent (a temperature difference, or the distance to full charge)`]: {
    kind: 'calc',
    more: [
      {
        question: r`Soup at $90$ degrees Celsius is left in a room kept at $20$ degrees Celsius. The difference between the soup's temperature and the room's temperature halves every $4$ minutes. After how many minutes is the soup first cooler than $30$ degrees Celsius?`,
        options: [r`$8$`, r`$3$`, r`$12$`, r`$16$`],
        correctAnswer: 2,
        explanation: r`The difference starts at $70$ degrees and must fall below $30 - 20 = 10$ degrees. Halving gives $35$, $17.5$, $8.75$: $3$ periods, or $12$ minutes. $8$ comes from halving the soup's own temperature ($90$, $45$, $22.5$), a different model. $3$ is the number of periods, and $16$ is one period too many.`,
      },
      {
        question: r`A tank with a capacity of $100$ liters holds $20$ liters of water. Each minute, the empty space in the tank shrinks by $50\%$. How many liters of water does the tank hold after $3$ minutes?`,
        options: [r`$67.5$`, r`$10$`, r`$160$`, r`$90$`],
        correctAnswer: 3,
        explanation: r`The empty space is what decays: $80$, then $40$, $20$, $10$ liters. With $10$ liters empty, the tank holds $90$ liters. $10$ is the empty space, not the water. $160$ doubles the water each minute and $67.5$ grows it by $50\%$ each minute, and both apply the change to the wrong quantity.`,
      },
      {
        question: r`A frozen pie at $0$ degrees Celsius is placed in an oven kept at $200$ degrees Celsius. The difference between the oven's temperature and the pie's temperature decreases by $10\%$ each minute. What is the pie's temperature, in degrees Celsius, after $2$ minutes?`,
        options: [r`$40$`, r`$38$`, r`$162$`, r`$20$`],
        correctAnswer: 1,
        explanation: r`The difference starts at $200$ degrees and becomes $200(0.9)^{2} = 162$ degrees, so the pie is at $200 - 162 = 38$ degrees. $162$ is the difference, not the temperature. $40$ subtracts two $10\%$ steps without compounding, and $20$ is the temperature after one minute.`,
      },
      {
        question: r`A reservoir is $36\%$ full. Each week, the unfilled share of the reservoir shrinks by $50\%$. What percent of the reservoir is full after $2$ weeks?`,
        options: [r`$84\%$`, r`$68\%$`, r`$81\%$`, r`$16\%$`],
        correctAnswer: 0,
        explanation: r`The unfilled share is what decays: $64$ points, then $32$, then $16$. With $16$ points unfilled, the reservoir is $84\%$ full. $16\%$ is the unfilled share. $81\%$ grows the filled share by $50\%$ twice, the wrong quantity, and $68\%$ is the level after one week.`,
      },
      {
        question: r`A student sets out to learn $400$ vocabulary words and knows none of them. Each week, the number of words not yet learned falls by $50\%$. After how many weeks has the student first learned more than $340$ words?`,
        options: [r`$1$`, r`$2$`, r`$4$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`The number not yet learned starts at $400$ and must fall below $400 - 340 = 60$. Halving gives $200$, $100$, $50$, so it takes $3$ weeks. After $2$ weeks, $100$ words are left and only $300$ are learned. $4$ is one week too many, and after $1$ week only half of the words are learned.`,
      },
      {
        question: r`A robot starts $81$ centimeters from a wall and moves toward it. Each second, its distance from the wall shrinks by one-third. How many centimeters has the robot traveled after $2$ seconds?`,
        options: [r`$36$`, r`$54$`, r`$27$`, r`$45$`],
        correctAnswer: 3,
        explanation: r`The distance to the wall is multiplied by $\frac{2}{3}$ each second: $81$, $54$, $36$. With $36$ centimeters left, the robot has traveled $81 - 36 = 45$ centimeters. $36$ is the distance that remains. $54$ takes one-third off the original twice without compounding, and $27$ is the distance traveled after one second.`,
      },
    ],
  },
  [r`Fixed-amount model against percent model: 'in which year does one FIRST exceed the other?'`]: {
    kind: 'calc',
    more: [
      {
        question: r`Plan A has $500$ subscribers and adds $200$ each year. Plan B has $200$ subscribers and grows $50\%$ each year. Counting now as year $0$, in which year does Plan B first have more subscribers than Plan A?`,
        options: [r`$3$`, r`$5$`, r`$6$`, r`$4$`],
        correctAnswer: 1,
        explanation: r`In year $4$, A has $1{,}300$ and B has $200(1.5)^{4} = 1{,}012.5$. In year $5$, A has $1{,}500$ and B has $1{,}518.75$, so year $5$ is the first. $4$ is one year short. $6$ starts the count at year $1$, and $3$ is the year in which B's yearly gain first passes $200$.`,
      },
      {
        question: r`Farm A has $300$ hens and adds $40$ each year. Farm B has $10$ hens, and its flock doubles each year. Counting now as year $0$, in which year does Farm B first have more hens than Farm A?`,
        options: [r`$4$`, r`$5$`, r`$7$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`In year $5$, A has $500$ and B has $320$. In year $6$, A has $540$ and B has $640$, so year $6$ is the first. $5$ is one year short. $7$ starts the count at year $1$, and $4$ is the year B's yearly gain first passes $40$.`,
      },
      {
        question: r`Tank A holds $800$ liters and drains at a constant $100$ liters per hour. Tank B holds $1{,}600$ liters and loses half of its water each hour. After how many hours does Tank B first hold less water than Tank A?`,
        options: [r`$2$`, r`$3$`, r`$4$`, r`$1$`],
        correctAnswer: 0,
        explanation: r`After $1$ hour, A holds $700$ and B holds $800$, so B still holds more. After $2$ hours, A holds $600$ and B holds $400$, so the answer is $2$. $1$ is the near miss. $3$ starts the count one hour late, and $4$ is far past the crossing: by then Tank B holds only $100$ liters.`,
      },
      {
        question: r`Team A has $50$ points and gains $10$ points each round. Team B has $1$ point, and its score triples each round. In the first round after which Team B's score exceeds Team A's, by how many points does Team B lead?`,
        options: [r`$5$`, r`$153$`, r`$9$`, r`$143$`],
        correctAnswer: 3,
        explanation: r`After round $4$, A has $90$ and B has $81$, still $9$ behind. After round $5$, A has $100$ and B has $243$, a lead of $143$. $9$ is the size of the near miss, with B behind. $153$ subtracts A's round $4$ score from B's round $5$ score, and $5$ is the round number, not the lead.`,
      },
      {
        question: r`In $2020$, Town A has $1{,}000$ residents and gains $200$ each year. In $2020$, Town B has $500$ residents and grows $50\%$ each year. In which year does Town B first have more residents than Town A?`,
        options: [r`$2023$`, r`$2022$`, r`$2021$`, r`$2024$`],
        correctAnswer: 0,
        explanation: r`In $2022$, A has $1{,}400$ and B has $500(1.5)^{2} = 1{,}125$. In $2023$, A has $1{,}600$ and B has $1{,}687.5$, so $2023$ is the first. $2022$ is one year short. $2024$ counts $2020$ as year $1$, and $2021$ is the first year in which B gains more residents than A does.`,
      },
      {
        question: r`Account A has $100$ dollars and adds $60$ dollars each year. Account B has $200$ dollars and grows $10\%$ each year. After how many years does Account A's balance first exceed Account B's?`,
        options: [r`$2$`, r`$1$`, r`$3$`, r`$4$`],
        correctAnswer: 2,
        explanation: r`After $2$ years, A has $220$ and B has $242$, so A is still behind. After $3$ years, A has $280$ and B has $266.20$, so the answer is $3$. $2$ is the near miss, where A matches B's year $1$ balance but not its year $2$ balance. $4$ is one year late, and $1$ compares the yearly gains.`,
      },
    ],
  },
  [r`A model gives the value $V(t)$. How much does the value change during the FOURTH year?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A laptop is bought for $5{,}000$ dollars and loses $10\%$ of its value each year. How many dollars of value does the laptop lose during the third year?`,
        options: [r`$3{,}645$`, r`$405$`, r`$500$`, r`$1{,}355$`],
        correctAnswer: 1,
        explanation: r`At the start of the third year the value is $5{,}000(0.9)^{2} = 4{,}050$ dollars, and the loss that year is $10\%$ of it, $405$ dollars. $500$ is the first year's loss. $3{,}645$ is the value at $t = 3$, and $1{,}355$ is the total loss over three years.`,
      },
      {
        question: r`The number of bacteria in a dish, in thousands, is modeled by $N(t) = 30(2)^{t}$, where $t$ is in hours. By how many thousand does the number increase during the fifth hour?`,
        options: [r`$480$`, r`$30$`, r`$960$`, r`$930$`],
        correctAnswer: 0,
        explanation: r`The fifth hour runs from $t = 4$ to $t = 5$: $N(4) = 480$ and $N(5) = 960$, an increase of $480$ thousand. $30$ is the increase during the first hour. $960$ is the value at $t = 5$, and $930$ is the total increase over all five hours.`,
      },
      {
        question: r`The value of an antique, in dollars, is modeled by $V(t) = 800(1.5)^{t}$, where $t$ is the number of years after it is appraised. During which year does the value increase by exactly $900$ dollars?`,
        options: [r`The third year`, r`The second year`, r`The first year`, r`The fourth year`],
        correctAnswer: 0,
        explanation: r`Each year's gain is $50\%$ of the value at the start of that year. The values are $800$, $1{,}200$, $1{,}800$ and $2{,}700$, so the gains are $400$, $600$ and $900$: the third year, from $t = 2$ to $t = 3$. The second year gains $600$ and the fourth gains $1{,}350$. The first year gains only $400$.`,
      },
      {
        question: r`A fund of $2{,}000$ dollars grows $10\%$ each year. How many dollars does the fund gain during the second year?`,
        options: [r`$2{,}420$`, r`$200$`, r`$420$`, r`$220$`],
        correctAnswer: 3,
        explanation: r`The second year starts with $2{,}200$ dollars, and $10\%$ of that is $220$ dollars. $200$ is the first year's gain, taken from the original amount. $420$ is the total gain over both years, and $2{,}420$ is the value at the end of the second year.`,
      },
      {
        question: r`A puddle holds $640$ milliliters of water, and the amount halves each day. By how many milliliters does the amount decrease during the fourth day?`,
        options: [r`$320$`, r`$40$`, r`$80$`, r`$600$`],
        correctAnswer: 1,
        explanation: r`The fourth day runs from $t = 3$ to $t = 4$: the amount goes from $80$ to $40$, a decrease of $40$ milliliters. $320$ is the first day's decrease. $600$ is the total decrease over four days, and $80$ is the amount at the start of the fourth day, not the change.`,
      },
      {
        question: r`The value of a painting grows $20\%$ each year. The gain in value during the third year is how many times the gain in value during the first year?`,
        options: [r`$1.728$`, r`$1.44$`, r`$1.2$`, r`$1.4$`],
        correctAnswer: 1,
        explanation: r`Each year's gain is $20\%$ of the value at the start of that year, and the value at the start of the third year is $(1.2)^{2} = 1.44$ times the starting value, so the gain is $1.44$ times as large. $1.2$ compares the second year with the first. $1.4$ is the linear figure, and $1.728$ uses the value at the end of the third year.`,
      },
    ],
  },
  [r`Total over the first several periods when each period is a fixed percent more or less than the one before`]: {
    kind: 'calc',
    more: [
      {
        question: r`A club gets $200$ sign-ups in its first month. In each month after that, it gets $10\%$ more sign-ups than in the month before. How many sign-ups does it get in total over the first three months?`,
        options: [r`$420$`, r`$728.2$`, r`$600$`, r`$662$`],
        correctAnswer: 3,
        explanation: r`The monthly sign-ups are $200$, $220$ and $242$, which total $662$. $420$ stops after two months. $728.2$ is $220 + 242 + 266.2$, which shifts every term by one month, and $600$ ignores the growth.`,
      },
      {
        question: r`A player scores $5$ points in the first round of a game and, in each later round, twice as many points as in the round before. How many points does the player score in total over the first five rounds?`,
        options: [r`$155$`, r`$75$`, r`$310$`, r`$80$`],
        correctAnswer: 0,
        explanation: r`The scores are $5$, $10$, $20$, $40$ and $80$, which total $155$. $80$ is the fifth round alone, and $75$ stops after four rounds. $310$ is $10 + 20 + 40 + 80 + 160$, which doubles the first round too and shifts every term by one.`,
      },
      {
        question: r`A dropped ball rises $160$ centimeters on its first bounce, and each bounce after that is half as high as the one before. What is the total of the heights, in centimeters, of the first four bounces?`,
        options: [r`$300$`, r`$20$`, r`$150$`, r`$280$`],
        correctAnswer: 0,
        explanation: r`The heights are $160$, $80$, $40$ and $20$, which total $300$ centimeters. $20$ is the fourth bounce alone, and $280$ stops after three bounces. $150$ is $80 + 40 + 20 + 10$, which halves the first bounce as well.`,
      },
      {
        question: r`A server earns $100$ dollars in tips on the first day of a festival. On each day after that, the server earns $50\%$ more in tips than on the day before. How many dollars in tips does the server earn in total over the first three days?`,
        options: [r`$250$`, r`$475$`, r`$225$`, r`$712.50$`],
        correctAnswer: 1,
        explanation: r`The daily tips are $100$, $150$ and $225$ dollars, which total $475$. $225$ is the third day alone, and $250$ stops after two days. $712.50$ is $150 + 225 + 337.50$, which applies the increase to the first day as well.`,
      },
      {
        question: r`A band sells some tickets in the first week of sales and, in each week after that, $20\%$ more tickets than in the week before. It sells $1{,}820$ tickets in total over the first three weeks. How many tickets does it sell in the first week?`,
        options: [r`$607$`, r`$720$`, r`$600$`, r`$500$`],
        correctAnswer: 3,
        explanation: r`If the first week is $a$, the three weeks are $a$, $1.2a$ and $1.44a$, a total of $3.64a = 1{,}820$, so $a = 500$. $607$ divides the total by $3$, as if the weeks were equal. $720$ is the third week's sales, and $600$ is the second week's.`,
      },
      {
        question: r`A message is forwarded $2$ times in its first hour, and in each hour after that it is forwarded three times as often as in the hour before. How many times is it forwarded in total over the first four hours?`,
        options: [r`$80$`, r`$54$`, r`$240$`, r`$26$`],
        correctAnswer: 0,
        explanation: r`The hourly counts are $2$, $6$, $18$ and $54$, which total $80$. $54$ is the fourth hour alone, and $26$ stops after three hours. $240$ is $6 + 18 + 54 + 162$, which triples the first hour as well and shifts every term by one.`,
      },
    ],
  },
}
