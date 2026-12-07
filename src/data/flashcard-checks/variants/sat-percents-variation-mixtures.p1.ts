import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-percents-variation-mixtures`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Percent change formula?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A seedling was $50$ millimeters tall on Monday and $80$ millimeters tall on Friday. By what percent did its height increase from Monday to Friday?`,
        options: [r`$60\%$`, r`$37.5\%$`, r`$30\%$`, r`$160\%$`],
        correctAnswer: 0,
        explanation: r`The change is $80 - 50 = 30$ and the original is $50$, so the percent change is $\frac{30}{50} = 60\%$. $37.5\%$ divides by the new height, $80$. $30\%$ is just the change in millimeters, and $160\%$ is the new height as a percent of the old one.`,
      },
      {
        question: r`A reservoir held $80$ million liters of water in spring and $50$ million liters in autumn. What is the percent change in the amount of water from spring to autumn?`,
        options: [r`A decrease of $60\%$`, r`A decrease of $30\%$`, r`A decrease of $62.5\%$`, r`A decrease of $37.5\%$`],
        correctAnswer: 3,
        explanation: r`The change is $50 - 80 = -30$ and the original is $80$, so the percent change is $\frac{-30}{80} = -37.5\%$. A decrease of $60\%$ divides by the new amount, $50$. A decrease of $30\%$ is only the raw change, and $62.5\%$ is the share that remains, not the share lost.`,
      },
      {
        question: r`A town recorded $60$ centimeters of rain in 2021. The percent change in its rainfall from 2021 to 2022 was $-15\%$. How many centimeters of rain did the town record in 2022?`,
        options: [r`$45$`, r`$69$`, r`$51$`, r`$9$`],
        correctAnswer: 2,
        explanation: r`A percent change of $-15\%$ means the change is $-0.15 \times 60 = -9$, so the new amount is $60 - 9 = 51$. $45$ subtracts $15$ centimeters instead of $15\%$. $69$ treats the change as an increase, and $9$ is the size of the change, not the new amount.`,
      },
      {
        question: r`A bakery's weekly bread sales rose by $45$ loaves, which was a $15\%$ increase over the week before. How many loaves did the bakery sell the week before?`,
        options: [r`$345$`, r`$300$`, r`$30$`, r`$675$`],
        correctAnswer: 1,
        explanation: r`Percent change is change divided by original, so $0.15 = \frac{45}{\text{original}}$ and the original is $45 \div 0.15 = 300$. $345$ is the new week's sales, $300 + 45$. $30$ divides by $1.5$ instead of $0.15$, and $675$ multiplies $45$ by $15$.`,
      },
      {
        question: r`A video channel had $400$ subscribers in January and $1{,}000$ subscribers in June. What was the percent increase in subscribers from January to June?`,
        options: [r`$150\%$`, r`$250\%$`, r`$60\%$`, r`$600\%$`],
        correctAnswer: 0,
        explanation: r`The change is $1{,}000 - 400 = 600$ and the original is $400$, so the increase is $\frac{600}{400} = 150\%$. $250\%$ is the new count as a percent of the old count, without subtracting. $60\%$ divides by the new count, and $600\%$ just reads the change of $600$ as a percent.`,
      },
      {
        question: r`A runner's time for a race was $25$ minutes last season and $22$ minutes this season. What is the percent change in her time from last season to this season, where a negative value means a decrease?`,
        options: [r`$12\%$`, r`$-3\%$`, r`$-88\%$`, r`$-12\%$`],
        correctAnswer: 3,
        explanation: r`The change is $22 - 25 = -3$ and the original is $25$, so the percent change is $\frac{-3}{25} = -12\%$. $12\%$ subtracts in the wrong order and loses the sign. $-3\%$ is only the change in minutes, and $-88\%$ uses $\frac{22}{25}$, the new time as a share of the old.`,
      },
    ],
  },
  [r`What is the difference between 'A is 20% of B' and 'A is 20% more than B'?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Town B has $4{,}000$ residents. The number of residents in Town A is $30\%$ more than the number in Town B. How many residents does Town A have?`,
        options: [r`$1{,}200$`, r`$4{,}030$`, r`$2{,}800$`, r`$5{,}200$`],
        correctAnswer: 3,
        explanation: r`"$30\%$ more than" means multiply by $1.30$: $1.30 \times 4{,}000 = 5{,}200$. $1{,}200$ is $30\%$ OF Town B, which uses $0.30$ alone. $4{,}030$ adds $30$ people instead of $30\%$, and $2{,}800$ is $30\%$ less.`,
      },
      {
        question: r`A tablet has a mass of $450$ grams. The mass of a phone is $40\%$ of the mass of the tablet. What is the mass of the phone, in grams?`,
        options: [r`$630$`, r`$180$`, r`$270$`, r`$1{,}125$`],
        correctAnswer: 1,
        explanation: r`"$40\%$ of" means multiply by $0.40$: $0.40 \times 450 = 180$. $630$ uses $1.40$, which is "$40\%$ more than" the tablet. $270$ is the other $60\%$, and $1{,}125$ divides $450$ by $0.40$ instead of multiplying.`,
      },
      {
        question: r`Maya has saved 720 dollars, which is $20\%$ more than the amount Leo has saved. How much has Leo saved?`,
        options: [r`576 dollars`, r`864 dollars`, r`600 dollars`, r`3,600 dollars`],
        correctAnswer: 2,
        explanation: r`"$20\%$ more than Leo's amount" gives $720 = 1.20L$, so $L = 720 \div 1.20 = 600$. 3,600 dollars uses $720 = 0.20L$, which reads the sentence as "$20\%$ of." 576 dollars takes $20\%$ off Maya's amount, and 864 dollars multiplies by $1.20$ instead of dividing.`,
      },
      {
        question: r`The number $p$ is $150\%$ more than the number $q$. Which equation shows this relationship?`,
        options: [r`$p = 2.5q$`, r`$p = 1.5q$`, r`$q = 2.5p$`, r`$p = q + 1.5$`],
        correctAnswer: 0,
        explanation: r`"$150\%$ more than $q$" is $q$ plus $1.5q$, so $p = 2.5q$. $p = 1.5q$ says $p$ is $150\%$ OF $q$, which is only $50\%$ more. $q = 2.5p$ swaps the two numbers, and $p = q + 1.5$ adds the number $1.5$ rather than a percent of $q$.`,
      },
      {
        question: r`Shop X sold $200$ cups of coffee on Monday. Shop Y sold $35\%$ of the number Shop X sold, and Shop Z sold $35\%$ more than the number Shop X sold. How many more cups did Shop Z sell than Shop Y?`,
        options: [r`$200$`, r`$70$`, r`$270$`, r`$340$`],
        correctAnswer: 0,
        explanation: r`Shop Y sold $0.35 \times 200 = 70$ cups and Shop Z sold $1.35 \times 200 = 270$ cups, so the difference is $270 - 70 = 200$. $70$ and $270$ are the two shops' own sales. $340$ adds the two amounts instead of subtracting.`,
      },
      {
        question: r`Ana ran $m$ miles and Ben ran $n$ miles last week, where $m = 0.6n$. Which statement is true?`,
        options: [r`Ana ran $60\%$ more than the number of miles Ben ran`, r`Ben ran $60\%$ of the number of miles Ana ran`, r`Ana ran $40\%$ more than the number of miles Ben ran`, r`Ana ran $60\%$ of the number of miles Ben ran`],
        correctAnswer: 3,
        explanation: r`A multiplier of $0.6$ with nothing added means "$60\%$ of," so Ana ran $60\%$ of Ben's miles. "$60\%$ more than" would be $m = 1.6n$, and "$40\%$ more than" would be $m = 1.4n$. Saying Ben ran $60\%$ of Ana's miles would be $n = 0.6m$, with the two people swapped.`,
      },
    ],
  },
  [r`After a 15% discount, a laptop costs 680 dollars. What was the original price?`]: {
    kind: 'calc',
    more: [
      {
        question: r`After a $20\%$ discount, a pair of headphones costs 140 dollars. What was the price of the headphones before the discount?`,
        options: [r`175 dollars`, r`168 dollars`, r`160 dollars`, r`700 dollars`],
        correctAnswer: 0,
        explanation: r`The sale price is $80\%$ of the original, so the original is $140 \div 0.80 = 175$ dollars. 168 dollars adds $20\%$ of the sale price, $140 \times 1.20$, but the discount was taken from the original. 160 dollars adds 20 dollars, and 700 dollars divides by $0.20$ instead of $0.80$.`,
      },
      {
        question: r`A bookstore takes $25\%$ off the price of an atlas, and the atlas then sells for 96 dollars. What was its price before the discount?`,
        options: [r`120 dollars`, r`121 dollars`, r`128 dollars`, r`384 dollars`],
        correctAnswer: 2,
        explanation: r`The reduced price is $75\%$ of the original, so the original is $96 \div 0.75 = 128$ dollars. 120 dollars is $96 \times 1.25$, which adds $25\%$ of the reduced price rather than of the original. 121 dollars adds 25 dollars, and 384 dollars divides by $0.25$.`,
      },
      {
        question: r`A kayak is on sale for 210 dollars, which is $40\%$ less than its regular price. What is the regular price of the kayak?`,
        options: [r`294 dollars`, r`525 dollars`, r`250 dollars`, r`350 dollars`],
        correctAnswer: 3,
        explanation: r`The sale price is $60\%$ of the regular price, so the regular price is $210 \div 0.60 = 350$ dollars. 294 dollars is $210 \times 1.40$, which takes the $40\%$ from the sale price. 525 dollars divides by $0.40$, and 250 dollars simply adds 40 dollars.`,
      },
      {
        question: r`After a $35\%$ discount, a suitcase costs 130 dollars. How many dollars did the discount take off the original price?`,
        options: [r`45.50 dollars`, r`70.00 dollars`, r`200.00 dollars`, r`175.50 dollars`],
        correctAnswer: 1,
        explanation: r`The sale price is $65\%$ of the original, so the original is $130 \div 0.65 = 200$ dollars and the discount is $200 - 130 = 70$ dollars. 45.50 dollars is $35\%$ of the sale price, not of the original. 200.00 dollars is the original price itself, and 175.50 dollars is $130 \times 1.35$.`,
      },
      {
        question: r`A batch of clay loses $12\%$ of its mass as it dries. After drying, the batch has a mass of $44$ kilograms. What was its mass before drying?`,
        options: [r`49.28 kg`, r`56.00 kg`, r`38.72 kg`, r`50.00 kg`],
        correctAnswer: 3,
        explanation: r`The dried mass is $88\%$ of the starting mass, so the starting mass is $44 \div 0.88 = 50$ kilograms. 49.28 kg is $44 \times 1.12$, which takes the $12\%$ from the dried mass instead of the starting mass. 56.00 kg adds $12$ kilograms, and 38.72 kg takes a further $12\%$ off.`,
      },
      {
        question: r`After a $45\%$ discount, the price of a jacket is $s$ dollars. Which expression gives the price of the jacket, in dollars, before the discount?`,
        options: [r`$s \times 1.45$`, r`$s \div 0.55$`, r`$s \div 0.45$`, r`$s \times 0.55$`],
        correctAnswer: 1,
        explanation: r`The discounted price is $55\%$ of the original, so original $\times\ 0.55 = s$ and the original is $s \div 0.55$. $s \times 1.45$ adds $45\%$ of the discounted price, but the discount was taken from the original. $s \div 0.45$ uses the percent removed instead of the percent kept, and $s \times 0.55$ applies the discount a second time.`,
      },
    ],
  },
  [r`A price rises from 80 dollars to 100 dollars. Why is that a 25% increase, when falling from 100 dollars back to 80 dollars is only a 20% decrease?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A gym's membership rises from $200$ to $500$, an increase of $150\%$. What percent decrease would bring the membership from $500$ back to $200$?`,
        options: [r`$150\%$`, r`$60\%$`, r`$40\%$`, r`$250\%$`],
        correctAnswer: 1,
        explanation: r`Coming down, the starting value is $500$, so the decrease is $\frac{300}{500} = 60\%$. $150\%$ divides the change by $200$, which was the start only on the way up. $40\%$ is $\frac{200}{500}$, the share that remains, and $250\%$ is $\frac{500}{200}$.`,
      },
      {
        question: r`A battery's charge drops from $90$ units to $45$ units, a $50\%$ decrease. What percent increase would bring the charge from $45$ units back to $90$ units?`,
        options: [r`$50\%$`, r`$200\%$`, r`$100\%$`, r`$45\%$`],
        correctAnswer: 2,
        explanation: r`Going back up, the starting value is $45$, so the increase is $\frac{45}{45} = 100\%$. $50\%$ divides the change by $90$, the value the charge is returning to. $200\%$ is $\frac{90}{45}$ without subtracting, and $45\%$ reads the change in units as a percent.`,
      },
      {
        question: r`A store's weekly sales go from $400$ units to $300$ units. What is the percent decrease, and why?`,
        options: [r`$25\%$, since the change of $100$ is divided by the starting value, $400$`, r`$33\frac{1}{3}\%$, since the change of $100$ is divided by the ending value, $300$`, r`$75\%$, since the ending value of $300$ is divided by the starting value, $400$`, r`$133\frac{1}{3}\%$, since the starting value of $400$ is divided by the ending value, $300$`],
        correctAnswer: 0,
        explanation: r`Percent change divides the change by the starting value: $\frac{100}{400} = 25\%$. Dividing by the ending value, $300$, gives $33\frac{1}{3}\%$, the classic slip. $\frac{300}{400}$ and $\frac{400}{300}$ compare the two values without using the change at all.`,
      },
      {
        question: r`Jar A holds $30$ marbles and jar B holds $120$ marbles. Jar B holds what percent more marbles than jar A, and jar A holds what percent fewer marbles than jar B?`,
        options: [r`$400\%$ more; $25\%$ fewer`, r`$300\%$ more; $75\%$ fewer`, r`$300\%$ more; $300\%$ fewer`, r`$75\%$ more; $75\%$ fewer`],
        correctAnswer: 1,
        explanation: r`The difference is $90$ both ways, but the base changes. "More than jar A" divides by $30$: $\frac{90}{30} = 300\%$. "Fewer than jar B" divides by $120$: $\frac{90}{120} = 75\%$. $400\%$ and $25\%$ are the ratios $\frac{120}{30}$ and $\frac{30}{120}$, and the options with matching percents use one base for both comparisons.`,
      },
      {
        question: r`A ticket price goes from 40 dollars to 60 dollars. Ana says the new price is $50\%$ more than the old price. Ben says the old price is $50\%$ less than the new price. Who is correct?`,
        options: [r`Only Ana, because the old price is $33\frac{1}{3}\%$ less than the new price`, r`Only Ben, because the new price is $33\frac{1}{3}\%$ more than the old price`, r`Both, because the change of 20 dollars is the same size in each direction`, r`Neither, because each change should be divided by the average, 50 dollars`],
        correctAnswer: 0,
        explanation: r`Going up, the base is 40 dollars: $\frac{20}{40} = 50\%$, so Ana is right. Coming down, the base is 60 dollars: $\frac{20}{60} = 33\frac{1}{3}\%$, so Ben is wrong. The dollar change is the same in each direction, but the percent is not, and the average is never the base.`,
      },
      {
        question: r`City A runs $200$ buses and City B runs $1{,}000$ buses. The number of buses in City A is what percent less than the number in City B?`,
        options: [r`$400\%$`, r`$20\%$`, r`$500\%$`, r`$80\%$`],
        correctAnswer: 3,
        explanation: r`"Less than City B" makes City B the base: $\frac{1{,}000 - 200}{1{,}000} = \frac{800}{1{,}000} = 80\%$. $400\%$ divides the difference by City A's $200$, which answers how much MORE City B has. $20\%$ is $\frac{200}{1{,}000}$ and $500\%$ is $\frac{1{,}000}{200}$, neither of which uses the difference.`,
      },
    ],
  },
  [r`An investment of 1,000 dollars rises 10% one year and falls 10% the next. What is it worth, and why isn't it back to 1,000 dollars?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A collectible card worth 500 dollars rises in value by $20\%$ one year and falls in value by $20\%$ the next year. What is the card worth after the two years?`,
        options: [r`480 dollars`, r`500 dollars`, r`520 dollars`, r`400 dollars`],
        correctAnswer: 0,
        explanation: r`Multiply the factors: $500(1.20)(0.80) = 600(0.80) = 480$ dollars. 500 dollars assumes the two percents cancel, but the $20\%$ loss is taken from 600 dollars. 520 dollars adds the 20-dollar gap instead of subtracting it, and 400 dollars applies only the fall.`,
      },
      {
        question: r`The number of visitors to a park rises by $30\%$ from May to June and then falls by $30\%$ from June to July. What is the net percent change in visitors from May to July?`,
        options: [r`A net decrease of $9\%$`, r`A net increase of $9\%$`, r`A net change of $0\%$`, r`A net decrease of $3\%$`],
        correctAnswer: 0,
        explanation: r`The combined factor is $1.30 \times 0.70 = 0.91$, which is a $9\%$ decrease. A change of $0\%$ comes from cancelling the two percents, which fails because the $30\%$ fall is taken from the larger June number. An increase of $9\%$ has the direction backward, and $3\%$ miscounts $0.3 \times 0.3 = 0.09$.`,
      },
      {
        question: r`A lake holds $2{,}000$ fish. The number of fish falls by $40\%$ during a drought and then rises by $40\%$ the next year. How many fish are in the lake after the rise?`,
        options: [r`$2{,}000$`, r`$1{,}200$`, r`$1{,}680$`, r`$2{,}800$`],
        correctAnswer: 2,
        explanation: r`Multiply the factors: $2{,}000(0.60)(1.40) = 1{,}200(1.40) = 1{,}680$. $2{,}000$ assumes the percents cancel, but the $40\%$ rise is taken from only $1{,}200$ fish. $1{,}200$ stops after the fall, and $2{,}800$ applies only the rise.`,
      },
      {
        question: r`An account holding 6,000 dollars gains $5\%$ in one year and loses $5\%$ in the next year. By how many dollars is the final balance below 6,000 dollars?`,
        options: [r`0 dollars`, r`300 dollars`, r`30 dollars`, r`15 dollars`],
        correctAnswer: 3,
        explanation: r`The balance becomes $6{,}000(1.05) = 6{,}300$ and then $6{,}300(0.95) = 5{,}985$, which is 15 dollars below the start. 0 dollars assumes the gain and loss cancel. 300 dollars is the first year's gain alone, and 30 dollars doubles the true gap.`,
      },
      {
        question: r`A share of stock worth 200 dollars rises by $50\%$ and then falls by $50\%$. Which statement gives its final value and the correct reason?`,
        options: [r`200 dollars, because a $50\%$ gain and a $50\%$ loss cancel each other exactly`, r`100 dollars, because the gain cancels and then half of 200 dollars is lost`, r`250 dollars, because the $50\%$ gain is larger than the $50\%$ loss after it`, r`150 dollars, because the $50\%$ loss is taken from 300 dollars, not 200 dollars`],
        correctAnswer: 3,
        explanation: r`The share rises to $200(1.50) = 300$ dollars and then loses half of that, ending at 150 dollars. The loss is taken from the larger amount, so it removes 150 dollars while the gain added only 100 dollars. The percents never cancel, and the result cannot end above the start.`,
      },
      {
        question: r`A town has $4{,}000$ residents. Its population falls by $15\%$ over one decade and rises by $15\%$ over the next decade. What is the population after the two decades?`,
        options: [r`$4{,}000$`, r`$3{,}400$`, r`$3{,}910$`, r`$4{,}090$`],
        correctAnswer: 2,
        explanation: r`Multiply the factors: $4{,}000(0.85) = 3{,}400$, then $3{,}400(1.15) = 3{,}910$. $4{,}000$ assumes the two percents cancel, but the $15\%$ rise is taken from the smaller number. $3{,}400$ stops after the fall, and $4{,}090$ puts the $90$-person gap above the start instead of below it.`,
      },
    ],
  },
  [r`A 45-dollar shirt is 20% off, and 8% sales tax is applied after the discount. What single expression gives the total cost?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A pair of boots priced at 70 dollars is $30\%$ off, and a $5\%$ sales tax is applied after the discount. What is the total cost?`,
        options: [r`52.50 dollars`, r`46.55 dollars`, r`49.00 dollars`, r`51.45 dollars`],
        correctAnswer: 3,
        explanation: r`Each change is one multiplier: $70(0.70)(1.05) = 49(1.05) = 51.45$ dollars. 52.50 dollars is $70(0.75)$, which nets the two percents into a single $25\%$ discount. 46.55 dollars multiplies by $0.95$ as if the tax were another discount, and 49.00 dollars leaves the tax out.`,
      },
      {
        question: r`A bicycle has a list price of $p$ dollars. It is sold at $15\%$ off, and a $6\%$ sales tax is applied to the discounted price. Which expression gives the total cost, in dollars?`,
        options: [r`$p(0.85)(1.06)$`, r`$p(0.85 + 0.06)$`, r`$p(0.15)(1.06)$`, r`$p(0.85)(0.06)$`],
        correctAnswer: 0,
        explanation: r`A $15\%$ discount keeps $0.85$ of the price and a $6\%$ tax multiplies by $1.06$, so the total is $p(0.85)(1.06)$. $p(0.85 + 0.06)$ nets the two percents instead of multiplying. $p(0.15)(1.06)$ uses the part taken off rather than the part kept, and $p(0.85)(0.06)$ gives only the tax.`,
      },
      {
        question: r`A hotel room costs 200 dollars a night. A member receives $25\%$ off, and a $10\%$ tax is then charged on the discounted rate. What does the member pay for one night?`,
        options: [r`170 dollars`, r`135 dollars`, r`150 dollars`, r`165 dollars`],
        correctAnswer: 3,
        explanation: r`Multiply the two factors: $200(0.75)(1.10) = 150(1.10) = 165$ dollars. 170 dollars is $200(0.85)$, which nets the percents into one $15\%$ discount. 135 dollars treats the tax as a second discount, and 150 dollars leaves the tax out.`,
      },
      {
        question: r`A sofa is sold at $40\%$ off its list price, and a $5\%$ sales tax is applied to the discounted price. The total paid is what percent of the list price?`,
        options: [r`$63\%$`, r`$65\%$`, r`$57\%$`, r`$3\%$`],
        correctAnswer: 0,
        explanation: r`The combined multiplier is $0.60 \times 1.05 = 0.63$, so the total is $63\%$ of the list price. $65\%$ nets the percents, $100 - 40 + 5$, which taxes the full list price instead of the discounted one. $57\%$ uses $0.60 \times 0.95$, and $3\%$ is only the tax, $0.60 \times 0.05$.`,
      },
      {
        question: r`A video game priced at 50 dollars is $20\%$ off, and a $10\%$ sales tax is applied after the discount. Dev finds the total by computing $50(0.90)$. How does Dev's result compare with the correct total?`,
        options: [r`It is 1 dollar too low`, r`It is exactly correct`, r`It is 1 dollar too high`, r`It is 5 dollars too low`],
        correctAnswer: 2,
        explanation: r`The correct total is $50(0.80)(1.10) = 44$ dollars, and Dev's $50(0.90)$ is 45 dollars, which is 1 dollar too high. Netting the percents charges the $10\%$ tax on the full 50 dollars instead of on the discounted 40 dollars. The tax on 40 dollars is 4 dollars, not 5 dollars.`,
      },
      {
        question: r`A jacket priced at 80 dollars is $25\%$ off, and a $5\%$ sales tax is charged on the discounted price. How many dollars of sales tax are charged?`,
        options: [r`4.00 dollars`, r`63.00 dollars`, r`3.00 dollars`, r`1.00 dollar`],
        correctAnswer: 2,
        explanation: r`The discounted price is $80(0.75) = 60$ dollars, and the tax is $60(0.05) = 3$ dollars. 4.00 dollars taxes the full 80 dollars, before the discount. 63.00 dollars is the total paid, and 1.00 dollar is $80(0.25)(0.05)$, the tax on the amount taken off.`,
      },
    ],
  },
  [r`How do you find a percent OF a number, and how do you find what percent one number is of another?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A farm has $260$ hens, and $35\%$ of them are brown. How many of the hens are brown?`,
        options: [r`$9.1$`, r`$169$`, r`$295$`, r`$91$`],
        correctAnswer: 3,
        explanation: r`Percent of means multiply: $0.35 \times 260 = 91$. $9.1$ uses $0.035$, a misplaced decimal point. $169$ is the other $65\%$ of the hens, and $295$ adds $35$ to $260$.`,
      },
      {
        question: r`A basketball player made $27$ of the $60$ free throws she attempted. What percent of her free throws did she make?`,
        options: [r`$27\%$`, r`$33\%$`, r`$222\%$`, r`$45\%$`],
        correctAnswer: 3,
        explanation: r`What percent means part divided by whole: $\frac{27}{60} = 0.45 = 45\%$. $27\%$ reads the count as a percent. $33\%$ is the count of misses, $60 - 27$, read as a percent, and $222\%$ divides the whole by the part.`,
      },
      {
        question: r`A sales tax of $8\%$ on a purchase came to 42 dollars. What was the amount of the purchase before tax?`,
        options: [r`3.36 dollars`, r`336 dollars`, r`525 dollars`, r`50 dollars`],
        correctAnswer: 2,
        explanation: r`Here 42 is $8\%$ of the purchase, so the purchase is $42 \div 0.08 = 525$ dollars. 3.36 dollars multiplies $42$ by $0.08$ instead of dividing. 336 dollars multiplies $42$ by $8$, and 50 dollars adds $8$ to $42$.`,
      },
      {
        question: r`A factory makes $8{,}000$ bolts in a day, and $0.5\%$ of them are defective. How many of the bolts are defective?`,
        options: [r`$4{,}000$`, r`$40$`, r`$400$`, r`$4$`],
        correctAnswer: 1,
        explanation: r`$0.5\%$ as a decimal is $0.005$, so the count is $0.005 \times 8{,}000 = 40$. $4{,}000$ uses $0.5$, which is $50\%$. $400$ uses $0.05$, which is $5\%$, and $4$ moves the decimal point one place too far.`,
      },
      {
        question: r`A charity set a goal of raising 72 dollars per volunteer and actually raised 90 dollars per volunteer. The amount raised is what percent of the goal?`,
        options: [r`$80\%$`, r`$18\%$`, r`$125\%$`, r`$25\%$`],
        correctAnswer: 2,
        explanation: r`Divide the part being described by the whole it is compared with: $\frac{90}{72} = 1.25 = 125\%$. $80\%$ is $\frac{72}{90}$, the goal as a percent of the amount raised. $18\%$ reads the 18-dollar difference as a percent, and $25\%$ is how far the amount is above the goal, not the amount as a percent of the goal.`,
      },
      {
        question: r`A theater has $120$ seats, and $45$ of them are empty. What percent of the seats are filled?`,
        options: [r`$37.5\%$`, r`$62.5\%$`, r`$45\%$`, r`$75\%$`],
        correctAnswer: 1,
        explanation: r`The filled seats number $120 - 45 = 75$, and $\frac{75}{120} = 0.625 = 62.5\%$. $37.5\%$ is the percent that are empty, $\frac{45}{120}$. $45\%$ and $75\%$ read the counts of empty and filled seats as percents without dividing by $120$.`,
      },
    ],
  },
  [r`What single multiplier gives a $15\%$ increase? A $15\%$ decrease?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A monthly rent of $r$ dollars is raised by $4.5\%$. Which expression gives the new monthly rent, in dollars?`,
        options: [r`$1.45r$`, r`$0.045r$`, r`$1.045r$`, r`$4.5r$`],
        correctAnswer: 2,
        explanation: r`$4.5\%$ as a decimal is $0.045$, so the multiplier for the increase is $1 + 0.045 = 1.045$. $1.45r$ is a $45\%$ increase, a misplaced decimal point. $0.045r$ is only the amount of the raise, and $4.5r$ uses the percent as if it were the multiplier.`,
      },
      {
        question: r`The price of a concert ticket goes up by $50\%$ and then the new price goes down by $20\%$. What is the net percent change in the price?`,
        options: [r`A $20\%$ increase`, r`A $30\%$ increase`, r`A $10\%$ increase`, r`A $70\%$ increase`],
        correctAnswer: 0,
        explanation: r`Multiply the multipliers: $1.50 \times 0.80 = 1.20$, a $20\%$ increase. A $30\%$ increase comes from $50 - 20$, but percents in a row are never added or subtracted. A $70\%$ increase adds them, and a $10\%$ increase comes from $0.50 \times 0.20$.`,
      },
      {
        question: r`The mass $y$ of a sample after an experiment is related to its mass $x$ before the experiment by $y = 0.72x$. By what percent did the mass change?`,
        options: [r`A $72\%$ decrease`, r`A $28\%$ decrease`, r`A $72\%$ increase`, r`A $28\%$ increase`],
        correctAnswer: 1,
        explanation: r`A multiplier of $0.72$ is $1 - 0.28$, so the mass fell by $28\%$. A $72\%$ decrease would leave a multiplier of $0.28$; $0.72$ is the share that remains, not the share lost. Any increase would need a multiplier greater than $1$.`,
      },
      {
        question: r`A warehouse holds $240$ crates. After a shipment leaves, the number of crates is $35\%$ lower. How many crates remain in the warehouse?`,
        options: [r`$84$`, r`$156$`, r`$324$`, r`$205$`],
        correctAnswer: 1,
        explanation: r`A $35\%$ decrease uses the multiplier $0.65$: $240 \times 0.65 = 156$. $84$ is $240 \times 0.35$, the number that left. $324$ uses $1.35$, an increase, and $205$ subtracts $35$ crates instead of $35\%$.`,
      },
      {
        question: r`Over ten years, the number of electric cars registered in a county increased by $120\%$. The number at the end of the ten years is the starting number multiplied by what value?`,
        options: [r`$2.20$`, r`$1.20$`, r`$0.20$`, r`$1.12$`],
        correctAnswer: 0,
        explanation: r`An increase of $120\%$ adds $1.20$ times the start to the start, so the multiplier is $1 + 1.20 = 2.20$. $1.20$ is the multiplier for a $20\%$ increase. $0.20$ drops the original amount altogether, and $1.12$ is a $12\%$ increase.`,
      },
      {
        question: r`A plant's height increases by $10\%$ in one month and by $30\%$ of the new height in the next month. The final height is the starting height multiplied by what value?`,
        options: [r`$1.40$`, r`$1.03$`, r`$1.43$`, r`$2.40$`],
        correctAnswer: 2,
        explanation: r`Multiply the multipliers: $1.10 \times 1.30 = 1.43$. $1.40$ adds the two percents, which misses that the $30\%$ is taken from the larger height. $1.03$ uses $0.10 \times 0.30$ as the growth, and $2.40$ adds the two multipliers.`,
      },
    ],
  },
  [r`Two discounts were applied one after the other and you know the FINAL price. How do you find the original?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A lamp is marked $25\%$ off, and then a further $20\%$ is taken off the reduced price. The final price is 72 dollars. What was the original price of the lamp?`,
        options: [r`160.00 dollars`, r`117.00 dollars`, r`43.20 dollars`, r`120.00 dollars`],
        correctAnswer: 3,
        explanation: r`The combined multiplier is $0.75 \times 0.80 = 0.60$, so the original is $72 \div 0.60 = 120$ dollars. 160.00 dollars adds the discounts to $45\%$ and then divides by $0.45$. 117.00 dollars adds 45 dollars to the final price, and 43.20 dollars multiplies by $0.60$ instead of dividing.`,
      },
      {
        question: r`A camera's price is cut by $30\%$ in a sale, and a coupon then takes $10\%$ off the sale price. A shopper pays 126 dollars. What was the price of the camera before the sale?`,
        options: [r`210.00 dollars`, r`176.40 dollars`, r`200.00 dollars`, r`79.38 dollars`],
        correctAnswer: 2,
        explanation: r`The combined multiplier is $0.70 \times 0.90 = 0.63$, so the original is $126 \div 0.63 = 200$ dollars. 210.00 dollars adds the discounts to $40\%$ and divides by $0.60$. 176.40 dollars is $126 \times 1.40$, and 79.38 dollars multiplies by $0.63$ instead of dividing.`,
      },
      {
        question: r`A rug is reduced by $40\%$, and the reduced price is later cut by a further $25\%$. The rug now costs 81 dollars. What did it cost before either reduction?`,
        options: [r`133.65 dollars`, r`180.00 dollars`, r`36.45 dollars`, r`146.00 dollars`],
        correctAnswer: 1,
        explanation: r`The combined multiplier is $0.60 \times 0.75 = 0.45$, so the original is $81 \div 0.45 = 180$ dollars. 133.65 dollars is $81 \times 1.65$, which adds the two percents back onto the final price. 36.45 dollars multiplies by $0.45$ instead of dividing, and 146.00 dollars adds 65 dollars.`,
      },
      {
        question: r`A concert ticket is discounted by $20\%$ for students, and a further $5\%$ is taken off the student price for buying early. The early student price is 190 dollars. What is the full price of the ticket?`,
        options: [r`237.50 dollars`, r`250.00 dollars`, r`144.40 dollars`, r`215.00 dollars`],
        correctAnswer: 1,
        explanation: r`The combined multiplier is $0.80 \times 0.95 = 0.76$, so the full price is $190 \div 0.76 = 250$ dollars. 237.50 dollars is $190 \times 1.25$, which adds the two percents back onto the final price. 144.40 dollars multiplies by $0.76$ instead of dividing, and 215.00 dollars adds 25 dollars.`,
      },
      {
        question: r`A coat is marked $50\%$ off, and then a further $30\%$ is taken off the reduced price. The final price is 70 dollars. How many dollars below the original price is the final price?`,
        options: [r`130 dollars`, r`280 dollars`, r`200 dollars`, r`56 dollars`],
        correctAnswer: 0,
        explanation: r`The combined multiplier is $0.50 \times 0.70 = 0.35$, so the original is $70 \div 0.35 = 200$ dollars and the saving is $200 - 70 = 130$ dollars. 280 dollars adds the discounts to $80\%$, giving an original of 350 dollars. 200 dollars is the original price itself, and 56 dollars is $80\%$ of the final price.`,
      },
      {
        question: r`A printer is marked $15\%$ off, and then a further $20\%$ is taken off the reduced price. The final price is $f$ dollars. Which expression gives the original price, in dollars?`,
        options: [r`$f \div 0.65$`, r`$f \times 1.35$`, r`$f \times 0.68$`, r`$f \div 0.68$`],
        correctAnswer: 3,
        explanation: r`The combined multiplier is $0.85 \times 0.80 = 0.68$, so original $\times\ 0.68 = f$ and the original is $f \div 0.68$. $f \div 0.65$ adds the discounts to $35\%$ instead of multiplying the multipliers. $f \times 1.35$ adds the percents back onto the final price, and $f \times 0.68$ applies the discounts again.`,
      },
    ],
  },
  [r`What do direct variation and inverse variation look like as equations?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The cost of rice at a market varies directly with its mass. A bag of $6$ kilograms costs 21 dollars. What does a bag of $10$ kilograms cost?`,
        options: [r`12.60 dollars`, r`25.00 dollars`, r`3.50 dollars`, r`35.00 dollars`],
        correctAnswer: 3,
        explanation: r`Direct variation keeps $\frac{y}{x}$ constant: $\frac{21}{6} = 3.5$ dollars per kilogram, so $10$ kilograms cost $3.5 \times 10 = 35$ dollars. 12.60 dollars keeps the product constant, $126 \div 10$, which is inverse variation. 25.00 dollars adds 4 dollars for the 4 extra kilograms, and 3.50 dollars is only the constant $k$.`,
      },
      {
        question: r`The time needed to empty a tank varies inversely with the number of identical pumps used. With $6$ pumps the tank empties in $20$ hours. How long does it take with $15$ pumps?`,
        options: [r`$50$ hours`, r`$11$ hours`, r`$29$ hours`, r`$8$ hours`],
        correctAnswer: 3,
        explanation: r`Inverse variation keeps the product constant: $6 \times 20 = 120$ pump-hours, so $15$ pumps take $120 \div 15 = 8$ hours. $50$ hours scales the time up by $\frac{15}{6}$, which is direct variation. $11$ hours and $29$ hours subtract or add the $9$ extra pumps.`,
      },
      {
        question: r`The quantity $y$ varies inversely with $x$, and $y = 4$ when $x = 15$. Which equation relates $y$ and $x$?`,
        options: [r`$y = \frac{4}{15}x$`, r`$y = 60x$`, r`$y = \frac{60}{x}$`, r`$y = \frac{15}{4x}$`],
        correctAnswer: 2,
        explanation: r`Inverse variation is $y = \frac{k}{x}$ with $k = xy = 15 \times 4 = 60$, so $y = \frac{60}{x}$. $y = \frac{4}{15}x$ is the direct-variation equation through the same point. $y = 60x$ finds the right constant but puts $x$ in the wrong place, and $y = \frac{15}{4x}$ uses $\frac{x}{y}$ as the constant.`,
      },
      {
        question: r`Which set of three $(x, y)$ pairs shows $y$ varying inversely with $x$?`,
        options: [r`$(2, 30)$, $(4, 60)$, $(6, 90)$`, r`$(2, 30)$, $(5, 27)$, $(6, 26)$`, r`$(2, 30)$, $(5, 12)$, $(6, 10)$`, r`$(2, 30)$, $(4, 15)$, $(6, 0)$`],
        correctAnswer: 2,
        explanation: r`Inverse variation means $xy$ is constant, and $2 \times 30 = 5 \times 12 = 6 \times 10 = 60$. The set ending in $(6, 90)$ keeps $\frac{y}{x} = 15$, which is direct variation. The set ending in $(6, 26)$ keeps the sum constant and the set ending in $(6, 0)$ falls by a constant amount; in both, $y$ decreases but $xy$ is not constant.`,
      },
      {
        question: r`On a map, the distance between two points varies directly with the actual distance between the places. A length of $3$ centimeters on the map represents $45$ kilometers. What map length represents $120$ kilometers?`,
        options: [r`$1{,}800$ cm`, r`$8$ cm`, r`$78$ cm`, r`$360$ cm`],
        correctAnswer: 1,
        explanation: r`Direct variation keeps the ratio constant: $\frac{45}{3} = 15$ kilometers per centimeter, so $120$ kilometers is $120 \div 15 = 8$ centimeters. $1{,}800$ multiplies $120$ by $15$ instead of dividing. $78$ adds the $75$ extra kilometers to $3$, and $360$ multiplies $3$ by $120$.`,
      },
      {
        question: r`A crew of $12$ workers can finish a job in $15$ days. All workers work at the same rate. How many workers are needed to finish the same job in $10$ days?`,
        options: [r`$8$`, r`$18$`, r`$17$`, r`$180$`],
        correctAnswer: 1,
        explanation: r`Workers and time for a fixed job vary inversely: $12 \times 15 = 180$ worker-days, so $10$ days needs $180 \div 10 = 18$ workers. $8$ scales the crew down by $\frac{10}{15}$, which is direct variation and would make the job slower. $17$ adds $5$ workers for the $5$ fewer days, and $180$ is the constant, not the crew size.`,
      },
    ],
  },
  [r`Two solutions of different strengths are mixed to make a target strength. What equation do you write?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A chemist mixes $x$ liters of a $20\%$ acid solution with enough $60\%$ acid solution to make $50$ liters of a $36\%$ acid solution. What is the value of $x$?`,
        options: [r`$30$`, r`$20$`, r`$25$`, r`$18$`],
        correctAnswer: 0,
        explanation: r`Acid in equals acid out: $0.20x + 0.60(50 - x) = 0.36 \times 50 = 18$, so $30 - 0.40x = 18$ and $x = 30$. $20$ is the amount of the $60\%$ solution, the other part. $25$ assumes equal amounts, which would give $40\%$, and $18$ is the liters of pure acid in the mixture.`,
      },
      {
        question: r`A lab technician mixes $30$ milliliters of a $10\%$ salt solution with $20$ milliliters of a $60\%$ salt solution. What is the strength of the mixture?`,
        options: [r`$35\%$`, r`$70\%$`, r`$15\%$`, r`$30\%$`],
        correctAnswer: 3,
        explanation: r`The salt is $0.10(30) + 0.60(20) = 3 + 12 = 15$ milliliters in a total of $50$ milliliters, and $\frac{15}{50} = 30\%$. $35\%$ averages the two strengths, which works only for equal amounts. $70\%$ adds the strengths, which is outside the range from $10\%$ to $60\%$, and $15\%$ reads the amount of salt as a percent.`,
      },
      {
        question: r`A jeweler melts $x$ grams of an alloy that is $25\%$ silver together with $40$ grams of an alloy that is $70\%$ silver. The result is an alloy that is $40\%$ silver. Which equation can be solved for $x$?`,
        options: [r`$0.25x + 0.70(40) = 0.40(x - 40)$`, r`$0.25x + 0.70(40) = 0.40(x + 40)$`, r`$0.25x + 0.70(40) = 0.40(40)$`, r`$25x + 70(40) = 0.40(x + 40)$`],
        correctAnswer: 1,
        explanation: r`Silver in equals silver out: $0.25x$ grams plus $0.70(40)$ grams must equal $40\%$ of the total mass, $x + 40$ grams. Using $x - 40$ or just $40$ gets the total mass wrong, since both alloys go into the mixture. Writing $25x + 70(40)$ mixes whole-number percents on one side with a decimal on the other.`,
      },
      {
        question: r`A painter makes $90$ milliliters of a $20\%$ pigment mixture by combining a $12\%$ pigment mixture with a $30\%$ pigment mixture. How many milliliters of the $30\%$ mixture are used?`,
        options: [r`$50$`, r`$40$`, r`$45$`, r`$18$`],
        correctAnswer: 1,
        explanation: r`Let $y$ be the milliliters of the $30\%$ mixture: $0.12(90 - y) + 0.30y = 0.20 \times 90 = 18$, so $10.8 + 0.18y = 18$ and $y = 40$. $50$ is the amount of the $12\%$ mixture. $45$ assumes equal amounts, which would give $21\%$, and $18$ is the milliliters of pure pigment.`,
      },
      {
        question: r`Some of a $5\%$ sugar solution is mixed with some of a $35\%$ sugar solution, and neither amount is zero. Which of the following could be the strength of the mixture?`,
        options: [r`$40\%$`, r`$4\%$`, r`$18\%$`, r`$36\%$`],
        correctAnswer: 2,
        explanation: r`The strength of a mixture is always between the two strengths, so it must be more than $5\%$ and less than $35\%$; only $18\%$ fits. $40\%$ adds the two strengths. $4\%$ is weaker than the weaker solution and $36\%$ is stronger than the stronger one, which mixing can never produce.`,
      },
      {
        question: r`A cook stirs together $250$ grams of a brine that is $12\%$ salt and $150$ grams of a brine that is $20\%$ salt. How many grams of salt are in the mixture?`,
        options: [r`$60$ grams`, r`$64$ grams`, r`$128$ grams`, r`$32$ grams`],
        correctAnswer: 0,
        explanation: r`Add the salt from each part: $0.12(250) + 0.20(150) = 30 + 30 = 60$ grams. $64$ grams applies the plain average, $16\%$, to all $400$ grams, which ignores the unequal amounts. $128$ grams applies $32\%$, the sum of the strengths, and $32$ grams just adds the two percents.`,
      },
    ],
  },
  [r`A store marks an item up from its cost, then discounts the marked price. How do you find the profit as a percent of cost?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A store buys a desk for 200 dollars, marks the price up by $50\%$, and then sells the desk at $10\%$ off the marked price. The store's profit is what percent of its cost?`,
        options: [r`$40\%$`, r`$35\%$`, r`$135\%$`, r`$70\%$`],
        correctAnswer: 1,
        explanation: r`Follow the price: $200 \times 1.5 \times 0.9 = 270$ dollars, so the profit is 70 dollars, and $\frac{70}{200} = 35\%$. $40\%$ subtracts the percents, $50 - 10$, but the discount is taken from the marked price. $135\%$ is the selling price as a percent of cost, and $70\%$ reads the dollar profit as a percent.`,
      },
      {
        question: r`A store buys a vase for 60 dollars, marks the price up by $25\%$, and then sells the vase at $30\%$ off the marked price. What is the result as a percent of the store's cost?`,
        options: [r`A loss of $5\%$`, r`A loss of $7.5\%$`, r`A loss of $12.5\%$`, r`A profit of $12.5\%$`],
        correctAnswer: 2,
        explanation: r`Follow the price: $60 \times 1.25 \times 0.70 = 52.50$ dollars, which is 7.50 dollars below cost, and $\frac{7.5}{60} = 12.5\%$, a loss. A loss of $5\%$ subtracts the percents, $25 - 30$. A loss of $7.5\%$ reads the dollar loss as a percent, and a profit is impossible because the selling price is below cost.`,
      },
      {
        question: r`A store buys a drill for 120 dollars, marks the price up by $40\%$, and then sells the drill at $15\%$ off the marked price. What is the store's profit on the drill?`,
        options: [r`22.80 dollars`, r`30.00 dollars`, r`48.00 dollars`, r`142.80 dollars`],
        correctAnswer: 0,
        explanation: r`Follow the price: $120 \times 1.40 = 168$ dollars, then $168 \times 0.85 = 142.80$ dollars, so the profit is $142.80 - 120 = 22.80$ dollars. 30.00 dollars is $25\%$ of cost, from subtracting the percents. 48.00 dollars is the markup before the discount, and 142.80 dollars is the selling price, not the profit.`,
      },
      {
        question: r`A store buys a chair for 160 dollars and marks the price up by $25\%$. What percent discount on the marked price would leave the store with a profit of exactly zero?`,
        options: [r`$25\%$`, r`$80\%$`, r`$20\%$`, r`$12.5\%$`],
        correctAnswer: 2,
        explanation: r`The marked price is $160 \times 1.25 = 200$ dollars, and selling at cost means taking off 40 dollars, which is $\frac{40}{200} = 20\%$ of the marked price. $25\%$ assumes the same percent undoes the markup, but the discount is taken from the larger marked price. $80\%$ is the multiplier kept, not the discount, and $12.5\%$ halves the markup.`,
      },
      {
        question: r`A store buys an item for $c$ dollars, where $c > 0$, marks the price up by $80\%$, and then sells the item at $40\%$ off the marked price. The store's profit is what percent of its cost?`,
        options: [r`$8\%$`, r`$40\%$`, r`$108\%$`, r`$48\%$`],
        correctAnswer: 0,
        explanation: r`The selling price is $c \times 1.8 \times 0.6 = 1.08c$, so the profit is $0.08c$, which is $8\%$ of cost. $40\%$ subtracts the percents, $80 - 40$, but the discount is taken from the marked price. $108\%$ is the selling price as a percent of cost, and $48\%$ is $0.8 \times 0.6$.`,
      },
      {
        question: r`A store buys a watch for 90 dollars, doubles the price (a $100\%$ markup), and then sells the watch at $35\%$ off the marked price. The store's profit is what percent of its cost?`,
        options: [r`$65\%$`, r`$30\%$`, r`$130\%$`, r`$27\%$`],
        correctAnswer: 1,
        explanation: r`Follow the price: $90 \times 2 \times 0.65 = 117$ dollars, so the profit is 27 dollars, and $\frac{27}{90} = 30\%$. $65\%$ subtracts the percents, $100 - 35$, but the discount is taken from the marked price. $130\%$ is the selling price as a percent of cost, and $27\%$ reads the dollar profit as a percent.`,
      },
    ],
  },
}
