import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-exponential-functions-core-skills`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What is the general form of an exponential function?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The number of cells in a dish after $x$ hours is $y = 80 \cdot 2^{x}$. Which sentence describes the cells?`,
        options: [r`There are 2 at the start, and the number grows 80 times each hour`, r`There are 160 at the start, and the number doubles each hour`, r`There are 80 at the start, and 2 more cells are added each hour`, r`There are 80 at the start, and the number doubles each hour`],
        correctAnswer: 3,
        explanation: r`The number in front, 80, is the start, and the base, 2, is the multiplier each hour. Starting with 2 swaps them. Adding 2 each hour would be $80 + 2x$, and 160 is the number after one hour, not at the start.`,
      },
      {
        question: r`A function $y = a \cdot b^{x}$ gives 6 when $x = 0$, 12 when $x = 1$, and 24 when $x = 2$. What are $a$ and $b$?`,
        options: [r`$a = 2$ and $b = 6$`, r`$a = 12$ and $b = 2$`, r`$a = 6$ and $b = 2$`, r`$a = 6$ and $b = 6$`],
        correctAnswer: 2,
        explanation: r`The start, when $x = 0$, is 6, so $a = 6$. Each step multiplies by 2, so $b = 2$. The answer with $a = 2$ swaps them, $a = 12$ uses the value after one step, and $b = 6$ uses the amount added in the first step instead of the multiplier.`,
      },
    ],
  },
  [r`What does the base $b$ tell you in $y = a \cdot b^{x}$?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The price of a stamp is $y = 0.8 \cdot 1.3^{x}$ dollars after $x$ years. What happens to the price over time?`,
        options: [r`It goes up, because 1.3 is greater than 1`, r`It goes down, because 0.8 is less than 1`, r`It stays the same, because 0.8 is fixed`, r`It goes down, because 1.3 is close to 1`],
        correctAnswer: 0,
        explanation: r`The base decides growth or decay. The base here is 1.3, which is greater than 1, so the price grows. The 0.8 is only the starting price. Being close to 1 does not matter, only whether the base is above or below 1.`,
      },
      {
        question: r`A phone loses value every year. Its value is $y = 600 \cdot b^{x}$ dollars after $x$ years. Which number could be $b$?`,
        options: [r`1.25`, r`0.75`, r`1.00`, r`2.50`],
        correctAnswer: 1,
        explanation: r`The value goes down, so the base must be between 0 and 1, and 0.75 is the only number that fits. A base of 1.00 keeps the value the same every year. The bases 1.25 and 2.50 are greater than 1, so they would make the value grow.`,
      },
    ],
  },
  [r`A quantity grows 6 percent each year. What is the growth factor?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The rent for a small shop goes up 20 percent each year. What is the growth factor?`,
        options: [r`1.02`, r`0.2`, r`0.8`, r`1.2`],
        correctAnswer: 3,
        explanation: r`Keep the whole 1 and add 0.2 for the 20 percent, which gives 1.2. Using 0.2 forgets the rent you already had. The number 1.02 means 2 percent growth, and 0.8 means a 20 percent drop.`,
      },
      {
        question: r`The number of users of an app is multiplied by 1.35 each year. By what percent does it grow each year?`,
        options: [r`65 percent`, r`35 percent`, r`3.5 percent`, r`135 percent`],
        correctAnswer: 1,
        explanation: r`Take away the whole 1 that was already there: $1.35 - 1 = 0.35$, which is 35 percent. Saying 135 percent forgets to take away the 1. Saying 3.5 percent puts the decimal in the wrong place, and 65 percent comes from $100 - 35$.`,
      },
      {
        question: r`A bank account grows 2.5 percent each year. What is the growth factor?`,
        options: [r`1.25`, r`0.975`, r`1.025`, r`0.025`],
        correctAnswer: 2,
        explanation: r`As a decimal, 2.5 percent is 0.025, so the factor is $1 + 0.025 = 1.025$. The number 1.25 means 25 percent growth. Using 0.025 leaves out the whole 1, and 0.975 means losing 2.5 percent.`,
      },
      {
        question: r`The number of people who have heard a joke grows 100 percent each day. What do you multiply by each day?`,
        options: [r`2`, r`1`, r`1.01`, r`100`],
        correctAnswer: 0,
        explanation: r`As a decimal, 100 percent is 1, so the factor is $1 + 1 = 2$. The number doubles. Multiplying by 1 would change nothing. The number 1.01 means only 1 percent growth, and 100 uses the percent itself as the multiplier.`,
      },
      {
        question: r`A lake has 100 fish, and the number grows 8 percent each year. The number after $x$ years is $y = 100 \cdot b^{x}$. What is $b$?`,
        options: [r`0.08`, r`1.08`, r`1.8`, r`108`],
        correctAnswer: 1,
        explanation: r`The base is the growth factor: $1 + 0.08 = 1.08$. Using 0.08 leaves out the fish already there. The number 1.8 means 80 percent growth, and 108 is the number of fish after one year, not the multiplier.`,
      },
      {
        question: r`A club goes from 50 members to 55 members in one year. What is the growth factor for that year?`,
        options: [r`1.05`, r`0.1`, r`1.1`, r`5`],
        correctAnswer: 2,
        explanation: r`The club gained 5 out of 50, which is 10 percent, so the factor is 1.1. Check: $50 \times 1.1 = 55$. The 5 is the number of new members. The 0.1 leaves out the whole 1, and 1.05 treats 5 members as if they were 5 percent.`,
      },
    ],
  },
  [r`A quantity loses 15 percent of its value each year. What is the decay factor?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A bike tire loses 5 percent of its air each week. What is the decay factor?`,
        options: [r`0.95`, r`1.05`, r`0.5`, r`0.05`],
        correctAnswer: 0,
        explanation: r`Losing 5 percent means keeping 95 percent, so the factor is 0.95. The number 0.05 is the part that leaks out. The number 0.5 means losing half the air, and 1.05 means the air grows by 5 percent.`,
      },
      {
        question: r`The amount of water in a pond is multiplied by 0.88 each month. What percent of the water is lost each month?`,
        options: [r`88 percent`, r`1.2 percent`, r`22 percent`, r`12 percent`],
        correctAnswer: 3,
        explanation: r`Multiplying by 0.88 means 88 percent is kept, so $100 - 88 = 12$ percent is lost. Saying 88 percent names the part that stays. Saying 22 percent is a subtraction slip, and 1.2 percent puts the decimal in the wrong place.`,
      },
      {
        question: r`A song gets 200 plays a day, and that number drops 40 percent each week. The plays after $x$ weeks are $y = 200 \cdot b^{x}$. What is $b$?`,
        options: [r`1.4`, r`0.6`, r`0.4`, r`0.96`],
        correctAnswer: 1,
        explanation: r`Dropping 40 percent means keeping 60 percent, so $b = 0.6$. The number 0.4 is the part that is lost. The number 1.4 would be 40 percent growth, and 0.96 means losing only 4 percent.`,
      },
      {
        question: r`A store cuts the price of a coat by 25 percent every week until it sells. What is the price multiplied by each week?`,
        options: [r`0.975`, r`1.25`, r`0.25`, r`0.75`],
        correctAnswer: 3,
        explanation: r`Cutting 25 percent means 75 percent of the price is left, so multiply by 0.75. The number 0.25 is the part taken off. The number 1.25 raises the price by 25 percent, and 0.975 takes off only 2.5 percent.`,
      },
      {
        question: r`A wall clock loses 1 percent of its battery power each day. What is the decay factor?`,
        options: [r`1.01`, r`0.9`, r`0.99`, r`0.01`],
        correctAnswer: 2,
        explanation: r`Losing 1 percent means keeping 99 percent, so the factor is 0.99. The number 0.9 means losing 10 percent. The number 0.01 is the part that is lost, and 1.01 means growing by 1 percent.`,
      },
      {
        question: r`A block of ice weighs 80 grams. One hour later, 64 grams are left. What is the decay factor for that hour?`,
        options: [r`0.8`, r`0.64`, r`0.2`, r`1.25`],
        correctAnswer: 0,
        explanation: r`Divide what is left by what you started with: $64 \div 80 = 0.8$. Check: $80 \times 0.8 = 64$. The number 0.2 is the part that melted. The number 0.64 turns 64 grams into a percent without using the 80, and 1.25 divides the wrong way around.`,
      },
    ],
  },
  [r`What is the difference between linear growth and exponential growth?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A pattern begins 3, 6, and its growth is exponential. What is the next number?`,
        options: [r`36`, r`18`, r`9`, r`12`],
        correctAnswer: 3,
        explanation: r`Exponential growth multiplies by the same number each step. From 3 to 6 is times 2, so the next number is $6 \times 2 = 12$. Getting 9 adds 3 again, which is linear growth. Getting 18 multiplies 3 by 6, and 36 squares the 6.`,
      },
      {
        question: r`Which list of numbers shows linear growth?`,
        options: [r`1, 10, 100, 1000`, r`5, 10, 20, 40`, r`10, 20, 30, 40`, r`10, 20, 40, 80`],
        correctAnswer: 2,
        explanation: r`Linear growth adds the same amount each step, and 10, 20, 30, 40 adds 10 each time. The lists 10, 20, 40, 80 and 5, 10, 20, 40 multiply by 2 each time, and 1, 10, 100, 1000 multiplies by 10, so those three are exponential.`,
      },
    ],
  },
  [r`What is any number raised to the power $0$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the value of $8^{0} + 3$?`,
        options: [r`11`, r`4`, r`0`, r`3`],
        correctAnswer: 1,
        explanation: r`$8^{0} = 1$, so the total is $1 + 3 = 4$. Getting 3 treats $8^{0}$ as 0. Getting 11 treats $8^{0}$ as 8, and 0 comes from thinking that a zero exponent makes everything zero.`,
      },
      {
        question: r`A team's score after $x$ rounds is $y = 25 \cdot 2^{x}$ points. How many points does the team have at the start, when $x = 0$?`,
        options: [r`25`, r`1`, r`50`, r`0`],
        correctAnswer: 0,
        explanation: r`$2^{0} = 1$, so the score is $25 \times 1 = 25$ points. Getting 50 is the score after one round. Getting 1 is just the value of $2^{0}$, and getting 0 treats $2^{0}$ as 0.`,
      },
      {
        question: r`For what value of $x$ is the equation $7^{x} = 1$ true?`,
        options: [r`7`, r`$\frac{1}{7}$`, r`1`, r`0`],
        correctAnswer: 3,
        explanation: r`A nonzero number to the power 0 is 1, so $7^{0} = 1$ and $x = 0$. If $x = 1$, you get 7, not 1. If $x = 7$, you get a very large number. The value $\frac{1}{7}$ is what you multiply 7 by to get 1, but $x$ is an exponent, not a multiplier.`,
      },
      {
        question: r`What is the value of $5^{0} + 6^{0}$?`,
        options: [r`0`, r`2`, r`1`, r`11`],
        correctAnswer: 1,
        explanation: r`Each power is 1, so the sum is $1 + 1 = 2$. Getting 0 treats each power as 0. Getting 1 adds the bases first and finds $11^{0}$, and 11 just adds the bases $5 + 6$.`,
      },
      {
        question: r`What is the value of $12 \cdot 5^{0} - 4$?`,
        options: [r`$-3$`, r`$56$`, r`$8$`, r`$-4$`],
        correctAnswer: 2,
        explanation: r`$5^{0} = 1$, so the value is $12 \times 1 - 4 = 8$. Getting $-4$ treats $5^{0}$ as 0. Getting 56 treats $5^{0}$ as 5, and $-3$ comes from thinking that all of $12 \cdot 5^{0}$ equals 1.`,
      },
      {
        question: r`The graph of $y = a \cdot 6^{x}$ crosses the y-axis at 15. What is the value of $a$?`,
        options: [r`15`, r`90`, r`1`, r`2.5`],
        correctAnswer: 0,
        explanation: r`The graph crosses the y-axis where $x = 0$. There $6^{0} = 1$, so $y = a$ and $a = 15$. Getting 90 multiplies 15 by 6, and 2.5 divides 15 by 6, but $6^{0}$ is 1, not 6. Getting 1 gives the value of $6^{0}$ instead of $a$.`,
      },
    ],
  },
  [r`A town of 400 people grows 25 percent in one year. What is the new population?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A shirt costs 40 dollars. The price goes up 50 percent. What is the new price in dollars?`,
        options: [r`60`, r`80`, r`90`, r`20`],
        correctAnswer: 0,
        explanation: r`Half of 40 is 20, so the new price is $40 \times 1.5 = 60$ dollars. Getting 90 adds 50 dollars instead of 50 percent. The 20 is only the increase, and 80 doubles the price, which is a 100 percent increase.`,
      },
      {
        question: r`A puppy weighs 8 pounds. In one month its weight grows 25 percent. What does it weigh now, in pounds?`,
        options: [r`2`, r`33`, r`8.25`, r`10`],
        correctAnswer: 3,
        explanation: r`A quarter of 8 is 2, so the new weight is $8 \times 1.25 = 10$ pounds. The 2 is only the weight gained. Getting 33 adds 25 pounds, and 8.25 adds 0.25 instead of multiplying by 1.25.`,
      },
      {
        question: r`A village grew 20 percent last year and now has 120 people. How many people did it have before?`,
        options: [r`144`, r`96`, r`100`, r`140`],
        correctAnswer: 2,
        explanation: r`The old number times 1.2 is 120, and $100 \times 1.2 = 120$, so it had 100 people. Getting 96 takes 20 percent off the new number, but the growth was 20 percent of the old number. Getting 140 adds 20, and 144 grows 120 by another 20 percent.`,
      },
      {
        question: r`A garden goes from 50 plants to 65 plants in one year. By what percent did it grow?`,
        options: [r`15 percent`, r`30 percent`, r`130 percent`, r`65 percent`],
        correctAnswer: 1,
        explanation: r`It gained 15 plants, and $15 \div 50 = 0.30$, which is 30 percent. Check: $50 \times 1.30 = 65$. The 15 is the number of new plants, 65 is the new total, and 130 percent compares the new total with the old one without taking away the first 100 percent.`,
      },
      {
        question: r`A page has 100 followers and grows 10 percent every month. How many followers does it have after 2 months?`,
        options: [r`120`, r`200`, r`110`, r`121`],
        correctAnswer: 3,
        explanation: r`After one month there are $100 \times 1.1 = 110$ followers, and after two there are $110 \times 1.1 = 121$. Getting 120 adds 10 both times, but the second 10 percent is of 110. The 110 is after only one month, and 200 would mean the number doubled.`,
      },
      {
        question: r`A library has 600 books and adds 5 percent more this year. How many books does it have now?`,
        options: [r`630`, r`605`, r`900`, r`30`],
        correctAnswer: 0,
        explanation: r`Ten percent of 600 is 60, so 5 percent is 30, and $600 \times 1.05 = 630$. Getting 605 adds 5 books instead of 5 percent. Getting 900 uses 1.5 as the factor, which is 50 percent growth, and 30 is only the number of new books.`,
      },
    ],
  },
  [r`What does the exponent mean in $2^{5}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A square tile is 6 inches on each side, so its area is $6^{2}$ square inches. What is the area in square inches?`,
        options: [r`8`, r`64`, r`36`, r`12`],
        correctAnswer: 2,
        explanation: r`$6^{2} = 6 \times 6 = 36$. Getting 12 multiplies 6 by 2. Getting 8 adds 6 and 2, and 64 swaps the numbers and finds $2^{6}$.`,
      },
      {
        question: r`A box holds $10^{3}$ paper clips. How many paper clips is that?`,
        options: [r`30`, r`1,000`, r`10,000`, r`100`],
        correctAnswer: 1,
        explanation: r`$10^{3} = 10 \times 10 \times 10 = 1{,}000$. Getting 30 multiplies 10 by 3. Getting 100 uses only two 10s, and 10,000 uses four.`,
      },
      {
        question: r`The product $2 \times 2 \times 2 \times 2 \times 2 \times 2$ can be written as $2^{n}$. What is $n$?`,
        options: [r`64`, r`5`, r`12`, r`6`],
        correctAnswer: 3,
        explanation: r`The exponent counts how many times the base appears, and there are six 2s, so $n = 6$. Getting 12 adds the 2s together. Getting 64 works out the product instead of the exponent, and 5 counts the multiplication signs.`,
      },
      {
        question: r`A cube-shaped box has a volume of $b^{3} = 125$ cubic inches. What is $b$?`,
        options: [r`5`, r`3`, r`25`, r`375`],
        correctAnswer: 0,
        explanation: r`You need a number with $b \times b \times b = 125$, and $5 \times 5 \times 5 = 125$, so $b = 5$. The 25 is only $5 \times 5$. The 3 is the exponent, not the base, and 375 multiplies 125 by 3.`,
      },
      {
        question: r`You have 2 parents, 4 grandparents, and $2^{3}$ great-grandparents. How many great-grandparents is that?`,
        options: [r`9`, r`6`, r`8`, r`5`],
        correctAnswer: 2,
        explanation: r`$2^{3} = 2 \times 2 \times 2 = 8$. Getting 6 multiplies the base by the exponent. Getting 9 swaps the numbers and finds $3^{2}$, and 5 adds 2 and 3.`,
      },
      {
        question: r`The number $4^{3}$ is how many times as big as $4^{2}$?`,
        options: [r`1`, r`4`, r`48`, r`16`],
        correctAnswer: 1,
        explanation: r`$4^{2} = 16$ and $4^{3} = 64$, and $64 \div 16 = 4$. One more in the exponent means one more multiplication by 4. The 1 is the difference between the exponents, 16 is $4^{2}$ itself, and 48 subtracts 16 from 64 instead of dividing.`,
      },
    ],
  },
}
