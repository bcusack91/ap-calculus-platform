import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-scatterplots-line-fit-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A model uses $t$, the number of years since a starting year. The prediction for one year is how many times the prediction for another?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A library's line of best fit for the number of e-books $y$ it lends in a month is $y = 40t + 200$, where $t$ is the number of years since $2000$. According to the model, the number lent per month in $2015$ is how many times the number in $2005$?`,
        options: [r`$3$`, r`$4$`, r`$2$`, r`$400$`],
        correctAnswer: 2,
        explanation: r`$2015$ is $t = 15$, giving $40(15) + 200 = 800$, and $2005$ is $t = 5$, giving $40(5) + 200 = 400$, so the ratio is $800 \div 400 = 2$. $3$ is the ratio of the $t$-values, $4$ compares $2015$ with the starting year $2000$, and $400$ is the difference of the predictions.`,
      },
      {
        question: r`A town's line of best fit for the number of solar panels $y$ installed on homes is $y = 25t + 100$, where $t$ is the number of years since $2006$. According to the model, the number in $2020$ is how many times the number in $2010$?`,
        options: [r`$2.25$`, r`$3.5$`, r`$4.5$`, r`$250$`],
        correctAnswer: 0,
        explanation: r`$2020$ is $t = 14$, giving $25(14) + 100 = 450$, and $2010$ is $t = 4$, giving $25(4) + 100 = 200$. The ratio is $450 \div 200 = 2.25$. $3.5$ is $14 \div 4$, which ignores the intercept, $4.5$ divides by the $2006$ value of $100$, and $250$ is the difference.`,
      },
      {
        question: r`The number of landline phones $V$, in hundreds, in a county is modeled by $V = 900 - 50t$, where $t$ is the number of years since $2010$. According to the model, the number in $2026$ is what fraction of the number in $2012$?`,
        options: [r`$8$`, r`$\frac{1}{9}$`, r`$\frac{7}{8}$`, r`$\frac{1}{8}$`],
        correctAnswer: 3,
        explanation: r`$2026$ is $t = 16$, giving $900 - 50(16) = 100$, and $2012$ is $t = 2$, giving $900 - 50(2) = 800$, so the fraction is $\frac{100}{800} = \frac{1}{8}$. $8$ divides the other way, $\frac{1}{9}$ compares with the $2010$ value of $900$, and $\frac{7}{8}$ is the drop of $700$ divided by the earlier value.`,
      },
      {
        question: r`A gym's line of best fit for its number of members $y$ is $y = 5t + 30$, where $t$ is the number of months since January $2020$. According to the model, the number of members in January $2022$ is how many times the number in January $2021$?`,
        options: [r`$2$`, r`$\frac{5}{3}$`, r`$5$`, r`$\frac{8}{7}$`],
        correctAnswer: 1,
        explanation: r`$t$ counts months, so January $2021$ is $t = 12$, giving $90$, and January $2022$ is $t = 24$, giving $150$. The ratio is $\frac{150}{90} = \frac{5}{3}$. $2$ is $24 \div 12$, which ignores the intercept, $5$ divides by the starting value of $30$, and $\frac{8}{7}$ uses $t = 1$ and $t = 2$ as if $t$ counted years.`,
      },
      {
        question: r`A honey farm models the number of beehives $H$ it keeps as $H = 120t + 450$, where $t$ is the number of years since $2000$. Rounded to the nearest tenth, the model's hive count for $2018$ is how many times its count for $2003$?`,
        options: [r`$6.0$`, r`$3.2$`, r`$5.8$`, r`$1{,}800$`],
        correctAnswer: 1,
        explanation: r`$2018$ is $t = 18$, giving $2{,}160 + 450 = 2{,}610$, and $2003$ is $t = 3$, giving $360 + 450 = 810$. The ratio is $2{,}610 \div 810 \approx 3.2$. $6.0$ is $18 \div 3$, $5.8$ divides by the $2000$ value of $450$, and $1{,}800$ is the difference of the predictions.`,
      },
      {
        question: r`A city's line of best fit for the number of electric buses $B$ in service is $B = 15t + 60$, where $t$ is the number of years since $2010$. By what percent does the model's prediction for $2024$ exceed its prediction for $2014$?`,
        options: [r`$225\%$`, r`$250\%$`, r`$150\%$`, r`$125\%$`],
        correctAnswer: 3,
        explanation: r`$2024$ is $t = 14$, giving $270$, and $2014$ is $t = 4$, giving $120$. The increase is $150$, and $150 \div 120 = 1.25$, so the prediction is $125\%$ greater. $225\%$ reads the ratio $2.25$ as the percent increase, $250\%$ comes from the $t$-values, $14 \div 4 = 3.5$, and $150\%$ treats the increase of $150$ buses as a percent.`,
      },
    ],
  },
  [r`A linear model "first exceeds" a target. How do you finish?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The water in a holding tank, in thousands of liters, $d$ whole days after filling begins is modeled by $W = 3.2d + 15$. According to the model, on what day will the water first exceed $50{,}000$ liters?`,
        options: [r`Day 11`, r`Day 10`, r`Day 16`, r`Day 15,621`],
        correctAnswer: 0,
        explanation: r`$50{,}000$ liters is $W = 50$, so $3.2d + 15 > 50$ gives $3.2d > 35$ and $d > 10.9$, and the next whole day is $11$. Day $10$ rounds down, which still leaves the water below the target. Day $16$ drops the $15$, and day $15{,}621$ uses $50{,}000$ without converting to thousands.`,
      },
      {
        question: r`A phone's battery charge, as a percent, after $h$ whole hours of use is modeled by $c = 100 - 6h$. According to the model, after how many whole hours does the charge first fall below $20$ percent?`,
        options: [r`$13$`, r`$17$`, r`$14$`, r`$4$`],
        correctAnswer: 2,
        explanation: r`$100 - 6h < 20$ gives $6h > 80$, so $h > 13.3$, and the first whole hour is $14$. $13$ rounds down and leaves the charge at $22$ percent. $17$ solves $6h > 100$ and loses the target, and $4$ solves $6h > 20$, treating $20$ as the amount used.`,
      },
      {
        question: r`A park's weekly visitors, in hundreds, in week $w$ of a season are modeled by $V = 1.5w + 6$, where $w$ is a whole number. According to the model, in what week will the number of visitors first exceed $1{,}800$?`,
        options: [r`Week 8`, r`Week 12`, r`Week 1,197`, r`Week 9`],
        correctAnswer: 3,
        explanation: r`$1{,}800$ visitors is $V = 18$, so $1.5w + 6 > 18$ gives $w > 8$. In week $8$ the model gives exactly $18$ hundred, which is equal and not greater, so the answer is week $9$. Week $12$ drops the $6$, and week $1{,}197$ uses $1{,}800$ without converting to hundreds.`,
      },
      {
        question: r`A podcast's yearly downloads, in millions, are modeled by $D = 0.8t + 5$, where $t$ is the number of whole years since $2012$. According to the model, in what year will the yearly downloads first exceed $15$ million?`,
        options: [r`$2024$`, r`$2031$`, r`$2025$`, r`$2020$`],
        correctAnswer: 2,
        explanation: r`$0.8t + 5 > 15$ gives $0.8t > 10$, so $t > 12.5$, and the first whole year is $t = 13$, which is $2012 + 13 = 2025$. $2024$ rounds down to $t = 12$, when the model gives only $14.6$ million. $2031$ drops the intercept ($t > 18.75$), and $2020$ multiplies $10$ by $0.8$ instead of dividing.`,
      },
      {
        question: r`The water in a tub, in liters, $m$ whole minutes after a tap opens is modeled by $V = 0.75m + 10$. One cubic meter is $1{,}000$ liters. According to the model, after how many minutes will the water first exceed $0.2$ cubic meter?`,
        options: [r`$253$`, r`$254$`, r`$267$`, r`$14$`],
        correctAnswer: 1,
        explanation: r`$0.2$ cubic meter is $200$ liters, so $0.75m + 10 > 200$ gives $m > 253.3$, and the first whole minute is $254$. $253$ rounds down and stays below the target. $267$ drops the $10$, and $14$ reads $0.2$ cubic meter as $20$ liters.`,
      },
      {
        question: r`A fundraiser's total, in dollars, $d$ whole days after March 1 is modeled by $T = 40d + 150$, so $d = 0$ is March 1. According to the model, on what date will the total first exceed $1{,}000$ dollars?`,
        options: [r`March 23`, r`March 22`, r`March 27`, r`March 26`],
        correctAnswer: 0,
        explanation: r`$40d + 150 > 1{,}000$ gives $d > 21.25$, so $d = 22$, which is $22$ days after March 1: March 23. March 22 rounds down to $d = 21$. March 27 drops the $150$ and solves $40d > 1{,}000$, and March 26 also drops it and stops at the equal value $d = 25$.`,
      },
    ],
  },
  [r`A model built from data over a stated range is used far outside that range.`]: {
    kind: 'concept',
    more: [
      {
        question: r`A line of best fit relating a cyclist's speed, in kilometers per hour, to heart rate was built from rides at speeds from $10$ to $40$ kilometers per hour. For which speed is the model's predicted heart rate most trustworthy?`,
        options: [r`A speed of $25$ kilometers per hour`, r`A speed of $0$ kilometers per hour`, r`A speed of $60$ kilometers per hour`, r`A speed of $90$ kilometers per hour`],
        correctAnswer: 0,
        explanation: r`$25$ lies inside the $10$-to-$40$ range the model was built from, so its prediction rests on data. A speed of $0$ is below the range and $60$ and $90$ are above it, so each of those predictions assumes the line continues where no data were collected.`,
      },
      {
        question: r`A line of best fit $I = 40 - 1.6d$ gives the thickness $I$, in centimeters, of the ice on a pond $d$ days into a thaw. It was built from days $1$ through $15$. Which statement describes the model's prediction for day $30$?`,
        options: [
          r`It gives $8$ centimeters, unreliable because day $30$ is past the data.`,
          r`It gives $-8$ centimeters, unreliable because day $30$ is past the data.`,
          r`It gives $-8$ centimeters, reliable because the fit was strong in the data.`,
          r`It gives $0$ centimeters, reliable because ice cannot be thinner than zero.`,
        ],
        correctAnswer: 1,
        explanation: r`The model gives $40 - 1.6(30) = 40 - 48 = -8$ centimeters, and day $30$ is twice the last day in the data, so the prediction is unreliable; the impossible negative thickness confirms it. $8$ drops the sign. A strong fit inside the data says nothing about day $30$, and replacing the output with $0$ is not what the model gives.`,
      },
    ],
  },
  [r`In an extrapolation item, what does the most tempting wrong option look like?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A line of best fit $h = 4a + 12$ gives a seedling's height $h$, in centimeters, from its age $a$, in days, and was built from seedlings $5$ to $25$ days old. A student writes: "The model gives $252$ centimeters at $60$ days, and this is reliable because the points lie very close to the line." Which part of the answer is wrong?`,
        options: [
          r`Only the number: the model gives a different height at $60$ days.`,
          r`Both parts: the height and the reason given are each incorrect.`,
          r`Only the reason: a close fit inside the data says nothing beyond it.`,
          r`Neither part: a close fit does make this prediction trustworthy.`,
        ],
        correctAnswer: 2,
        explanation: r`The number is right, $4(60) + 12 = 252$, so the error is the reason: $60$ days is far beyond the $25$-day maximum, and a close fit from $5$ to $25$ days is no evidence about day $60$. That makes "only the number" and "both parts" wrong, and a close fit never makes an extrapolation trustworthy.`,
      },
      {
        question: r`A store's line of best fit $y = 9x + 30$ relates weeks of advertising $x$ to monthly sales $y$, and was built from $x = 2$ to $x = 10$. A manager wants to know whether its prediction for $x = 50$ can be trusted. Which statement is true but does not bear on that question?`,
        options: [
          r`Fifty weeks is far beyond the ten-week maximum used for the model.`,
          r`The model gives 450 sales for fifty weeks of advertising in all.`,
          r`The fit from 2 to 10 weeks does not show that the trend continues.`,
          r`The slope is positive, so predicted sales rise with each added week.`,
        ],
        correctAnswer: 3,
        explanation: r`The positive slope is a true fact about the model, but it says nothing about whether the line still holds at $50$ weeks. The statements about fifty weeks lying beyond the data and the fit not showing the trend continues are true and address reliability directly. The model actually gives $9(50) + 30 = 480$, so the statement with $450$ is false.`,
      },
    ],
  },
  [r`Two linear models, $y = a_1 + b_1 t$ and $y = a_2 + b_2 t$. Where do they cross?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The water depth, in centimeters, in two tanks $t$ minutes after a pump starts is modeled by $y = 500 - 20t$ for Tank A, which is draining, and $y = 200 + 30t$ for Tank B, which is filling. After how many minutes are the predicted depths equal?`,
        options: [r`$30$`, r`$6$`, r`$15$`, r`$10$`],
        correctAnswer: 1,
        explanation: r`$500 - 20t = 200 + 30t$ gives $300 = 50t$, so $t = 6$. The slope gap is $30 - (-20) = 50$, so when one slope is negative the gap is the sum of the sizes. $30$ divides by $30 - 20$ and loses the sign, and $15$ and $10$ divide by one slope alone.`,
      },
      {
        question: r`The average height, in centimeters, of two varieties of grass $t$ days after mowing is modeled by $y = 18 + 0.6t$ and $y = 12 + 0.9t$. After how many days are the predicted heights equal?`,
        options: [r`$20$`, r`$4$`, r`$10$`, r`$60$`],
        correctAnswer: 0,
        explanation: r`$18 + 0.6t = 12 + 0.9t$ gives $6 = 0.3t$, so $t = 20$. $4$ divides $6$ by the sum of the slopes, $1.5$. $10$ divides by $0.6$ alone, and $60$ slips a decimal place and divides by $0.1$.`,
      },
      {
        question: r`The populations, in thousands, of two towns are modeled by $P = 30 + 2t$ and $Q = 6 + 6t$, where $t$ is the number of years since $2010$. According to the models, in what year are the two populations equal?`,
        options: [r`$2013$`, r`$2014$`, r`$2016$`, r`$2034$`],
        correctAnswer: 2,
        explanation: r`$30 + 2t = 6 + 6t$ gives $24 = 4t$, so $t = 6$, which is $2010 + 6 = 2016$. $2013$ divides $24$ by the sum of the slopes, $8$. $2014$ divides by Town Q's slope alone, and $2034$ uses the intercept gap of $24$ as the number of years.`,
      },
      {
        question: r`The memberships of two clubs $t$ months from now are modeled by $y = 50 + 5t$ for Club A and $y = 30 + 3t$ for Club B. According to the models, when will the two clubs have equal predicted memberships?`,
        options: [r`When $t = 10$ months`, r`When $t = 2.5$ months`, r`When $t = 20$ months`, r`For no value $t \ge 0$`],
        correctAnswer: 3,
        explanation: r`$50 + 5t = 30 + 3t$ gives $2t = -20$, so $t = -10$, a time in the past. Club A starts higher and also grows faster, so it stays ahead for every $t \ge 0$. $10$ drops the negative sign, $2.5$ divides $20$ by the sum of the slopes, and $20$ is the intercept gap alone.`,
      },
      {
        question: r`The water levels, in centimeters, in two tanks being filled are modeled by $y = 150 + 0.75m$ and $y = 60 + 1.5m$, where $m$ is the number of minutes since filling began. After how many hours are the predicted levels equal?`,
        options: [r`$120$`, r`$1$`, r`$90$`, r`$2$`],
        correctAnswer: 3,
        explanation: r`$150 + 0.75m = 60 + 1.5m$ gives $90 = 0.75m$, so $m = 120$ minutes, which is $2$ hours. $120$ is the answer in minutes. $1$ divides $90$ by $1.5$ alone, giving $60$ minutes, and $90$ is the intercept gap left undivided.`,
      },
      {
        question: r`The masses, in kilograms, of two growing pumpkins $t$ days after a contest begins are modeled by $y = 2.7 + 0.15t$ and $y = 1.8 + 0.25t$. After how many days are the predicted masses equal?`,
        options: [r`$2.25$`, r`$9$`, r`$6$`, r`$90$`],
        correctAnswer: 1,
        explanation: r`$2.7 + 0.15t = 1.8 + 0.25t$ gives $0.9 = 0.1t$, so $t = 9$. $2.25$ divides $0.9$ by the sum of the slopes, $0.4$. $6$ divides by $0.15$ alone, and $90$ divides by $0.01$ after a decimal slip.`,
      },
    ],
  },
  [r`You solved a two-model item and found the crossing time. What is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The subscribers, in hundreds, to two video channels $t$ weeks after launch are modeled by $y = 200 + 15t$ for Channel A and $y = 140 + 25t$ for Channel B. According to the models, how many hundred subscribers does each channel have at the moment the two predicted counts are equal?`,
        options: [r`$290$`, r`$6$`, r`$90$`, r`$60$`],
        correctAnswer: 0,
        explanation: r`$200 + 15t = 140 + 25t$ gives $t = 6$, and the question asks for the count: $200 + 15(6) = 290$ hundred, which Channel B confirms with $140 + 150 = 290$. $6$ is the time, $90$ is $15(6)$ without the starting $200$, and $60$ is the gap between the starting counts.`,
      },
      {
        question: r`The members, in hundreds, of two online groups $m$ months after launch are modeled by $y = 12 + 4m$ and $y = 30 + m$. According to the models, after how many months do the two groups have the same predicted number of members?`,
        options: [r`$36$`, r`$4.5$`, r`$6$`, r`$18$`],
        correctAnswer: 2,
        explanation: r`$12 + 4m = 30 + m$ gives $3m = 18$, so $m = 6$ months; this question asks for the time. $36$ is the predicted membership at that moment, the value and not the time. $4.5$ divides $18$ by $4$ alone, and $18$ is the gap between the starting memberships.`,
      },
      {
        question: r`The temperatures, in degrees Celsius, of two cups of tea $t$ minutes after pouring are modeled by $y = 90 - 3t$ and $y = 60 - t$. According to the models, what is the temperature of each cup at the moment the predicted temperatures are equal?`,
        options: [r`$15$`, r`$75$`, r`$45$`, r`$30$`],
        correctAnswer: 2,
        explanation: r`$90 - 3t = 60 - t$ gives $30 = 2t$, so $t = 15$, and the temperature then is $90 - 3(15) = 45$ degrees, matching $60 - 15 = 45$. $15$ is the time. $75$ is $90 - 15$, which drops the $3$, and $30$ is the gap between the starting temperatures.`,
      },
      {
        question: r`The populations, in thousands, of two suburbs are modeled by $P = 50 + 6t$ and $Q = 80 + 4t$, where $t$ is the number of years since $2000$. According to the models, what is the population of each suburb, in thousands, in the year the two populations are equal?`,
        options: [r`$140$`, r`$2015$`, r`$15$`, r`$90$`],
        correctAnswer: 0,
        explanation: r`$50 + 6t = 80 + 4t$ gives $t = 15$, and the population then is $50 + 6(15) = 140$ thousand, matching $80 + 60 = 140$. $2015$ is the year and $15$ is the value of $t$, both answers about time. $90$ is $6(15)$ without the starting $50$.`,
      },
      {
        question: r`The masses, in grams, of two kittens $w$ days after a vet visit are modeled by $y = 120 + 8w$ and $y = 60 + 12w$. According to the models, what is the mass of each kitten, in kilograms, at the moment their predicted masses are equal?`,
        options: [r`$240$`, r`$15$`, r`$0.12$`, r`$0.24$`],
        correctAnswer: 3,
        explanation: r`$120 + 8w = 60 + 12w$ gives $w = 15$, so each mass is $120 + 8(15) = 240$ grams, which is $0.24$ kilogram. $240$ is the mass in grams, not kilograms. $15$ is the number of days, and $0.12$ uses $8(15) = 120$ grams without the starting mass.`,
      },
      {
        question: r`Two print shops' charges, in dollars, for an order of $n$ posters are modeled by $y = 45 + 2.5n$ and $y = 15 + 4n$. According to the models, what is each shop's charge, in dollars, for the order size at which the two charges are equal?`,
        options: [r`$20$`, r`$95$`, r`$50$`, r`$30$`],
        correctAnswer: 1,
        explanation: r`$45 + 2.5n = 15 + 4n$ gives $1.5n = 30$, so $n = 20$, and the charge is $45 + 2.5(20) = 95$ dollars, matching $15 + 80 = 95$. $20$ is the number of posters. $50$ is $2.5(20)$ without the $45$, and $30$ is the gap between the fixed charges.`,
      },
    ],
  },
  [r`Two models, and the question asks: when Model 1 reaches a given value, what does Model 2 predict?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The lengths, in centimeters, of two bean plants $t$ days after sprouting are modeled by $y = 20 + 3t$ for Plant A and $y = 35 + 2t$ for Plant B. When Plant A's predicted length reaches $50$ centimeters, what is Plant B's predicted length, in centimeters?`,
        options: [r`$10$`, r`$55$`, r`$50$`, r`$45$`],
        correctAnswer: 1,
        explanation: r`Plant A reaches $50$ when $20 + 3t = 50$, so $t = 10$, and then Plant B is at $35 + 2(10) = 55$ centimeters. $10$ is the time, $50$ assumes the plants match at that moment, and $45$ multiplies $10$ by $1$ instead of by Plant B's slope of $2$.`,
      },
      {
        question: r`The fuel, in liters, in two cars after $h$ hours of driving is modeled by $y = 60 - 4h$ for Car X and $y = 55 - 2h$ for Car Y. When Car X's predicted fuel reaches $20$ liters, how many liters does the model predict for Car Y?`,
        options: [r`$10$`, r`$20$`, r`$15$`, r`$35$`],
        correctAnswer: 3,
        explanation: r`Car X reaches $20$ liters when $60 - 4h = 20$, so $h = 10$, and Car Y then has $55 - 2(10) = 35$ liters. $10$ is the time and $20$ is Car X's amount, not Car Y's. $15$ uses Car X's slope in Car Y's model: $55 - 4(10)$.`,
      },
      {
        question: r`The users, in millions, of two apps are modeled by $A = 4 + 0.5t$ and $B = 5 + 0.75t$, where $t$ is the number of years since $2010$. In the year that App A's predicted users reach $10$ million, how many million users does the model predict for App B?`,
        options: [r`$14$`, r`$2022$`, r`$12$`, r`$10$`],
        correctAnswer: 0,
        explanation: r`App A reaches $10$ million when $4 + 0.5t = 10$, so $t = 12$, the year $2022$. Then App B has $5 + 0.75(12) = 14$ million users. $2022$ and $12$ both give the time, and $10$ is App A's value, not App B's.`,
      },
      {
        question: r`The water, in liters, in two tanks $m$ minutes after filling starts is modeled by $V = 150 + 15m$ for Tank 1 and $V = 400 + 8m$ for Tank 2. One cubic meter is $1{,}000$ liters. When Tank 1's predicted volume reaches $600$ liters, what is Tank 2's predicted volume, in cubic meters?`,
        options: [r`$640$`, r`$30$`, r`$0.64$`, r`$0.6$`],
        correctAnswer: 2,
        explanation: r`Tank 1 reaches $600$ liters when $150 + 15m = 600$, so $m = 30$, and Tank 2 then holds $400 + 8(30) = 640$ liters, which is $0.64$ cubic meter. $640$ leaves the answer in liters, $30$ is the time, and $0.6$ converts Tank 1's volume instead of Tank 2's.`,
      },
      {
        question: r`The snow depth, in centimeters, at two ski areas $d$ hours into a storm is modeled by $y = 2.5 + 1.5d$ at the north area and $y = 4 + 1.2d$ at the south area. When the north area's predicted depth reaches $17.5$ centimeters, what is the south area's predicted depth, in centimeters?`,
        options: [r`$10$`, r`$17.5$`, r`$12$`, r`$16$`],
        correctAnswer: 3,
        explanation: r`The north area reaches $17.5$ when $2.5 + 1.5d = 17.5$, so $d = 10$, and the south area then has $4 + 1.2(10) = 16$ centimeters. $10$ is the number of hours, $17.5$ is the north area's depth, and $12$ is $1.2(10)$ without the starting $4$.`,
      },
      {
        question: r`The tickets sold by two classes for a school fair $t$ days after sales open are modeled by $y = 10 + 6t$ for Class A and $y = 40 + 4t$ for Class B. When Class B's predicted total reaches $80$ tickets, what is Class A's predicted total?`,
        options: [r`$10$`, r`$80$`, r`$70$`, r`$60$`],
        correctAnswer: 2,
        explanation: r`This time Class B sets the moment: $40 + 4t = 80$ gives $t = 10$, and Class A then has $10 + 6(10) = 70$ tickets. $10$ is the number of days, $80$ is Class B's total, and $60$ is $6(10)$ without Class A's starting $10$.`,
      },
    ],
  },
  [r`A new point is added far above the others, at an $x$-value near the mean of the existing $x$-values.`]: {
    kind: 'concept',
    more: [
      {
        question: r`A scatterplot shows a positive linear association. Point P would sit far above the others at an $x$-value near the mean of the $x$-values. Point Q would sit far above the others at the largest $x$-value. Which statement about adding one of them is correct?`,
        options: [
          r`Adding P mainly raises the slope; adding Q mainly raises the intercept.`,
          r`Adding P mainly raises the intercept; adding Q mainly raises the slope.`,
          r`Adding either point raises the slope by about the same amount as the other.`,
          r`Adding either point leaves the line of best fit almost exactly unchanged.`,
        ],
        correctAnswer: 1,
        explanation: r`A point near the middle of the $x$-values has little power to tilt the line, so P lifts the whole line and mainly raises the intercept. A point at an extreme $x$ pulls one end of the line, so Q mainly tilts it and raises the slope. Swapping the two effects, treating the points as equal, or ignoring them all miss where each point sits.`,
      },
      {
        question: r`After one point was added to a scatterplot, the new line of best fit had about the same slope as before but a greater $y$-intercept. Which point was most likely added?`,
        options: [
          r`One far above the others, near the middle of the $x$-values`,
          r`One far above the others, at the largest of the $x$-values`,
          r`One far below the others, near the middle of the $x$-values`,
          r`One far below the others, at the smallest of the $x$-values`,
        ],
        correctAnswer: 0,
        explanation: r`An unchanged slope means the point had little leverage, so it sat near the middle of the $x$-values, and a greater intercept means it pulled the line up, so it was far above. A point at the largest or smallest $x$ would tilt the line and change the slope, and a point far below near the middle would lower the intercept.`,
      },
    ],
  },
  [r`Positive association. A point is added at the far right, far below all the others. What happens to the slope and the $y$-intercept?`]: {
    kind: 'concept',
    more: [
      {
        question: r`For $25$ used cars, a scatterplot of age $x$ against price $y$ shows a negative linear association. One more car is added: the oldest car in the data, priced far above the trend. Compared with the original line of best fit, the new line will most likely have`,
        options: [
          r`a slope closer to zero and a smaller y-intercept.`,
          r`a slope closer to zero and a greater y-intercept.`,
          r`a steeper negative slope and a greater y-intercept.`,
          r`a steeper negative slope and a smaller y-intercept.`,
        ],
        correctAnswer: 0,
        explanation: r`The new point is at the far right and high, so it lifts the right end of the line, which makes the falling line flatter: a slope closer to zero. The line pivots near the center of the data, so the left end drops and the $y$-intercept gets smaller. A steeper slope would need the right end pulled down, and lifting only one end does not raise the intercept.`,
      },
      {
        question: r`A scatterplot shows a positive linear association, and one point is added at the largest $x$-value, far below all the others. A student says the new line has a smaller slope and a smaller $y$-intercept, "because the point is low." What is the error?`,
        options: [
          r`The point is far right, so it cannot change the slope of the line at all.`,
          r`Only the right end drops, so the left end rises and the intercept grows.`,
          r`A low point raises the slope, so both numbers should be greater instead.`,
          r`The intercept falls, but the slope grows because the point is far right.`,
        ],
        correctAnswer: 1,
        explanation: r`The low point pulls down only the right end, so the line flattens and pivots near the center of the data; the left end rises, so the $y$-intercept is greater. The student is right about the smaller slope. A point at an extreme $x$ has the most power over the slope, and a low point at the right end lowers the slope, it does not raise it.`,
      },
    ],
  },
  [r`An unusual point at an extreme $x$ is removed from a scatterplot. How do you find the effect on the line of best fit?`]: {
    kind: 'concept',
    more: [
      {
        question: r`For $18$ students, a scatterplot of weekly hours of television $x$ against test score $y$ shows a negative linear association. The student with the most hours scored far above the trend. If that point is removed, the new line of best fit will most likely have`,
        options: [
          r`a slope closer to zero and a smaller y-intercept.`,
          r`a steeper negative slope and a smaller y-intercept.`,
          r`a steeper negative slope and a greater y-intercept.`,
          r`a slope closer to zero and a greater y-intercept.`,
        ],
        correctAnswer: 2,
        explanation: r`A high point at the far right lifted the right end of the falling line, making it flatter and lowering its left end. Removing it reverses both: the right end drops, so the slope is steeper, and the left end rises, so the $y$-intercept is greater. "A slope closer to zero and a smaller y-intercept" is the effect of adding the point, not removing it.`,
      },
      {
        question: r`A scatterplot shows a positive linear association. After one point at an extreme $x$-value was removed, the new line of best fit had a greater slope and a smaller $y$-intercept. Which point was most likely removed?`,
        options: [
          r`A point at the largest $x$-value, far above the trend`,
          r`A point at the smallest $x$-value, far below the trend`,
          r`A point near the mean $x$-value, far below the trend`,
          r`A point at the largest $x$-value, far below the trend`,
        ],
        correctAnswer: 3,
        explanation: r`A far-right low point had pulled the right end down, flattening the line and raising its intercept; removing it reverses this, giving a greater slope and a smaller intercept. Removing a far-right high point would flatten the line instead, and removing a far-left low point would also flatten it. Removing a point near the mean would mostly shift the line and leave the slope about the same.`,
      },
    ],
  },
}
