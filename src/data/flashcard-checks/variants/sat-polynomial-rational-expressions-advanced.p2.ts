import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-polynomial-rational-expressions-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A rational model falls over time; asked how long AFTER it reaches one level it reaches another`]: {
    kind: 'calc',
    more: [
      {
        question: r`The pressure in a leaking tank, in kilopascals, $t$ minutes after a valve fails is $P(t) = \frac{120 + 10t}{t + 1}$. The pressure falls the whole time. How many minutes after the pressure reaches 32 kilopascals does it reach 20 kilopascals?`,
        options: [r`$4$`, r`$10$`, r`$14$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`Setting $\frac{120 + 10t}{t + 1} = 32$ gives $120 + 10t = 32t + 32$, so $t = 4$. Setting it equal to $20$ gives $120 + 10t = 20t + 20$, so $t = 10$. The gap is $10 - 4 = 6$ minutes. The values $4$ and $10$ are the two separate times (and $10$ is also the level the model approaches), and $14$ adds the times instead of subtracting.`,
      },
      {
        question: r`A phone's battery level, in percent, $t$ hours after it is unplugged is $B(t) = \frac{150 + 5t}{t + 3}$. The level falls the whole time. How many hours after the level reaches 20 percent does it reach 10 percent?`,
        options: [r`$6$`, r`$24$`, r`$18$`, r`$5$`],
        correctAnswer: 2,
        explanation: r`At 20 percent: $150 + 5t = 20t + 60$, so $t = 6$. At 10 percent: $150 + 5t = 10t + 30$, so $t = 24$. The wait between them is $24 - 6 = 18$ hours. The values $6$ and $24$ are each time on its own, and $5$ is the level the model approaches, not a time.`,
      },
      {
        question: r`The temperature of a cup of tea, in degrees Celsius, $m$ minutes after it is poured is $T(m) = \frac{240 + 15m}{m + 1}$. The temperature falls the whole time. How many minutes does the tea take to cool from 60 degrees to 30 degrees?`,
        options: [r`$4$`, r`$14$`, r`$10$`, r`$15$`],
        correctAnswer: 2,
        explanation: r`At 60 degrees: $240 + 15m = 60m + 60$, so $m = 4$. At 30 degrees: $240 + 15m = 30m + 30$, so $m = 14$. Cooling from one to the other takes $14 - 4 = 10$ minutes. The values $4$ and $14$ are the two separate times, and $15$ is the temperature the model levels off toward.`,
      },
      {
        question: r`The speed of a coasting cart, in centimeters per second, $h$ hours after its motor is cut is $V(h) = \frac{90 + 12h}{h + 1}$. The speed falls the whole time. How many MINUTES after the speed reaches 64 does it reach 38?`,
        options: [r`$30$`, r`$90$`, r`$120$`, r`$150$`],
        correctAnswer: 1,
        explanation: r`At 64: $90 + 12h = 64h + 64$, so $h = 0.5$. At 38: $90 + 12h = 38h + 38$, so $h = 2$. The gap is $1.5$ hours, which is $90$ minutes. The values $30$ and $120$ are the two separate times in minutes, and $150$ adds them instead of subtracting.`,
      },
      {
        question: r`The concentration of a dye in a tank, in milligrams per liter, $m$ minutes after flushing begins is $C(m) = \frac{60 + 6m}{m + 1}$. The concentration falls the whole time. What is the concentration, in milligrams per liter, 6 minutes after it reaches 24?`,
        options: [r`$2$`, r`$8$`, r`$6$`, r`$12$`],
        correctAnswer: 3,
        explanation: r`Setting $\frac{60 + 6m}{m + 1} = 24$ gives $60 + 6m = 24m + 24$, so $m = 2$. Six minutes later $m = 8$, and $C(8) = \frac{108}{9} = 12$. The values $2$ and $8$ are the two times rather than a concentration, and $6$ is the level the model approaches.`,
      },
      {
        question: r`The number of error reports a help desk receives per day, $x$ weeks after a software fix, is $D(x) = 4 + \frac{72}{x + 2}$. The number falls the whole time. How many weeks after it reaches 13 reports per day does it reach 7 reports per day?`,
        options: [r`$16$`, r`$6$`, r`$22$`, r`$4$`],
        correctAnswer: 0,
        explanation: r`At 13: $\frac{72}{x + 2} = 9$, so $x + 2 = 8$ and $x = 6$. At 7: $\frac{72}{x + 2} = 3$, so $x + 2 = 24$ and $x = 22$. The gap is $22 - 6 = 16$ weeks. The values $6$ and $22$ are each time alone, and $4$ is the level the model approaches, not a time.`,
      },
    ],
  },
  [r`Two pumps/crews: one takes $x$ hours, the other $x + 4$, together they take $T$ hours`]: {
    kind: 'calc',
    more: [
      {
        question: r`One hose fills a pool in $x$ hours and a second hose needs $x + 8$ hours. Running together at those constant rates, they fill the pool in $3$ hours. How many hours does the SLOWER hose need on its own?`,
        options: [r`$12$`, r`$4$`, r`$3$`, r`$6$`],
        correctAnswer: 0,
        explanation: r`Rates add: $\frac{1}{x} + \frac{1}{x + 8} = \frac{1}{3}$ gives $3(2x + 8) = x^{2} + 8x$, so $x^{2} + 2x - 24 = 0$ and $x = 4$ (rejecting $-6$). The slower hose needs $x + 8 = 12$ hours. The value $4$ is the faster hose, $3$ is the given combined time, and $6$ comes from the rejected root.`,
      },
      {
        question: r`A new printer finishes a large job in $x$ minutes and an older printer needs $x + 7$ minutes. Running together at those constant rates, they finish the job in $12$ minutes. How many minutes does the FASTER printer need on its own?`,
        options: [r`$28$`, r`$12$`, r`$4$`, r`$21$`],
        correctAnswer: 3,
        explanation: r`$\frac{1}{x} + \frac{1}{x + 7} = \frac{1}{12}$ gives $12(2x + 7) = x^{2} + 7x$, so $x^{2} - 17x - 84 = 0$, which factors as $(x - 21)(x + 4) = 0$. The faster printer needs $x = 21$ minutes. The value $28$ is the slower printer, $12$ is the given combined time, and $4$ comes from the rejected root $-4$.`,
      },
      {
        question: r`One harvester clears a field in $x$ hours and a second needs $x + 6$ hours. Working together at those constant rates, they clear it in $4$ hours. What is the SUM of the two harvesters' individual times, in hours?`,
        options: [r`$12$`, r`$18$`, r`$6$`, r`$10$`],
        correctAnswer: 1,
        explanation: r`$\frac{1}{x} + \frac{1}{x + 6} = \frac{1}{4}$ gives $4(2x + 6) = x^{2} + 6x$, so $x^{2} - 2x - 24 = 0$ and $x = 6$ (rejecting $-4$). The times are $6$ and $12$ hours, which sum to $18$. The values $6$ and $12$ are the individual times, and $10$ adds the combined time $4$ to the first time.`,
      },
      {
        question: r`One copier finishes a print run in $x$ minutes and a second copier needs $x + 10$ minutes. Running together at those constant rates, they finish the run in $12$ minutes. What fraction of the run does the SLOWER copier complete during those $12$ minutes?`,
        options: [r`$\frac{2}{5}$`, r`$\frac{3}{5}$`, r`$\frac{1}{2}$`, r`$\frac{2}{3}$`],
        correctAnswer: 0,
        explanation: r`$\frac{1}{x} + \frac{1}{x + 10} = \frac{1}{12}$ gives $x^{2} - 14x - 120 = 0$, so $x = 20$ (rejecting $-6$) and the slower copier needs $30$ minutes. In $12$ minutes it does $\frac{12}{30} = \frac{2}{5}$ of the run. The fraction $\frac{3}{5}$ is the faster copier's share, $\frac{1}{2}$ assumes equal rates, and $\frac{2}{3}$ is just the ratio of the two times.`,
      },
      {
        question: r`One pump drains a flooded basement in $x$ hours and a smaller pump needs $x + 15$ hours. Running together at those constant rates, they drain it in $4$ hours. How many hours does the FASTER pump need on its own?`,
        options: [r`$20$`, r`$4$`, r`$5$`, r`$12$`],
        correctAnswer: 2,
        explanation: r`$\frac{1}{x} + \frac{1}{x + 15} = \frac{1}{4}$ gives $4(2x + 15) = x^{2} + 15x$, so $x^{2} + 7x - 60 = 0$, which factors as $(x - 5)(x + 12) = 0$. The faster pump needs $x = 5$ hours. The value $20$ is the slower pump, $4$ is the given combined time, and $12$ comes from the rejected root $-12$.`,
      },
      {
        question: r`One baker frosts an order of cakes in $x$ minutes and a trainee needs $x + 12$ minutes. Working together at those constant rates, they frost the order in $8$ minutes. How many minutes does the TRAINEE need working alone?`,
        options: [r`$12$`, r`$8$`, r`$36$`, r`$24$`],
        correctAnswer: 3,
        explanation: r`$\frac{1}{x} + \frac{1}{x + 12} = \frac{1}{8}$ gives $8(2x + 12) = x^{2} + 12x$, so $x^{2} - 4x - 96 = 0$ and $x = 12$ (rejecting $-8$). The trainee needs $x + 12 = 24$ minutes. The value $12$ is the baker's time, $8$ is the given combined time, and $36$ adds the two individual times.`,
      },
    ],
  },
  [r`Equal distances traveled at two different speeds; asked for average speed`]: {
    kind: 'calc',
    more: [
      {
        question: r`A truck drives from a quarry to a plant at a constant 40 kilometers per hour and returns along the same road at a constant 60 kilometers per hour. What is its average speed, in kilometers per hour, for the whole round trip?`,
        options: [r`$50$`, r`$24$`, r`$48$`, r`$52$`],
        correctAnswer: 2,
        explanation: r`Take the one-way distance as 120 kilometers: the trip takes $3 + 2 = 5$ hours for 240 kilometers, so the average speed is $48$. The value $50$ is the mean of the two speeds, which ignores the extra time spent at the slower speed. The value $24$ divides only the one-way distance by the total time, and $52$ leans toward the faster speed.`,
      },
      {
        question: r`A hiker climbs a trail at a constant 4 kilometers per hour and comes back down the same trail at a constant 12 kilometers per hour by bike. The whole outing takes 4 hours of travel. How many kilometers long is the trail one way?`,
        options: [r`$16$`, r`$24$`, r`$32$`, r`$12$`],
        correctAnswer: 3,
        explanation: r`With one-way distance $d$: $\frac{d}{4} + \frac{d}{12} = 4$, so $\frac{d}{3} = 4$ and $d = 12$. Equivalently the average speed is $6$, giving 24 kilometers in total and 12 each way. The value $16$ uses the mean speed of 8 for the round trip, $24$ is the total distance, and $32$ is the total distance at the mean speed.`,
      },
      {
        question: r`A cyclist covers the first half of a route's distance at a constant 40 kilometers per hour. At what constant speed, in kilometers per hour, must she cover the second half so that her average speed for the whole route is 60 kilometers per hour?`,
        options: [r`$120$`, r`$80$`, r`$100$`, r`$90$`],
        correctAnswer: 0,
        explanation: r`Let each half be 120 kilometers. The whole 240 kilometers at an average of 60 must take 4 hours; the first half takes 3 hours, leaving 1 hour for 120 kilometers, so the speed is $120$. The value $80$ makes the mean of the two speeds equal 60, which is not how average speed works, and $100$ and $90$ are still too slow.`,
      },
      {
        question: r`A train travels 180 kilometers from one city to another at a constant 90 kilometers per hour and returns over the same track at a constant 45 kilometers per hour. What is its average speed, in kilometers per hour, for the round trip?`,
        options: [r`$67.5$`, r`$30$`, r`$65$`, r`$60$`],
        correctAnswer: 3,
        explanation: r`The trip out takes $2$ hours and the return takes $4$ hours, so 360 kilometers take 6 hours and the average speed is $60$. The value $67.5$ is the mean of the two speeds, the planted trap. The value $30$ divides the one-way distance by the total time, and $65$ still sits too close to the mean.`,
      },
      {
        question: r`A bus covers the first half of a 240-mile route at a constant 24 miles per hour through towns and the second half at a constant 40 miles per hour on a highway. What is its average speed, in miles per hour, for the whole route?`,
        options: [r`$32$`, r`$30$`, r`$15$`, r`$34$`],
        correctAnswer: 1,
        explanation: r`Each half is 120 miles: the first takes $5$ hours and the second $3$ hours, so the average speed is $\frac{240}{8} = 30$. The value $32$ is the mean of the two speeds, which ignores the longer time spent at 24. The value $15$ divides only one half's distance by the total time, and $34$ leans toward the faster speed.`,
      },
      {
        question: r`A ferry crosses a bay at a constant 30 kilometers per hour and returns along the same path at a different constant speed. Its average speed for the round trip is 36 kilometers per hour. What is its speed, in kilometers per hour, on the return?`,
        options: [r`$42$`, r`$33$`, r`$45$`, r`$39$`],
        correctAnswer: 2,
        explanation: r`Let the bay be 90 kilometers across. The 180-kilometer round trip at an average of 36 takes 5 hours; the crossing takes 3 hours, leaving 2 hours for 90 kilometers, so the return speed is $45$. The value $42$ makes the mean of the two speeds equal 36, $33$ averages 30 with 36, and $39$ is another mean-style guess.`,
      },
    ],
  },
  [r`A fixed fee is split evenly; when more people join, the cost per person drops by a given amount`]: {
    kind: 'calc',
    more: [
      {
        question: r`A team rents a practice field for a flat 360 dollars, split evenly. When 3 more players join, the cost per player drops by 6 dollars. What is the cost per player, in dollars, AFTER the 3 join?`,
        options: [r`$30$`, r`$12$`, r`$24$`, r`$15$`],
        correctAnswer: 2,
        explanation: r`$\frac{360}{n} - \frac{360}{n + 3} = 6$ gives $1080 = 6n(n + 3)$, so $n(n + 3) = 180$ and $n = 12$ (rejecting $-15$). After the 3 join there are 15 players paying $\frac{360}{15} = 24$ dollars each. The value $30$ is the original cost per player, and $12$ and $15$ are the two headcounts.`,
      },
      {
        question: r`Some friends hire a boat for a flat 240 dollars, split evenly. When 2 more friends join, the cost per person drops by 4 dollars. How many friends were in the ORIGINAL group?`,
        options: [r`$10$`, r`$12$`, r`$20$`, r`$24$`],
        correctAnswer: 0,
        explanation: r`$\frac{240}{n} - \frac{240}{n + 2} = 4$ gives $480 = 4n(n + 2)$, so $n(n + 2) = 120$ and $n = 10$ (rejecting $-12$). The value $12$ is the headcount after the 2 join. The values $24$ and $20$ are the costs per person before and after, not numbers of people.`,
      },
      {
        question: r`A club books a hall for a flat 720 dollars, split evenly among the members attending. When 6 more members sign up, the cost per member drops by 20 dollars. What was the cost per member, in dollars, BEFORE the 6 signed up?`,
        options: [r`$40$`, r`$12$`, r`$18$`, r`$60$`],
        correctAnswer: 3,
        explanation: r`$\frac{720}{n} - \frac{720}{n + 6} = 20$ gives $4320 = 20n(n + 6)$, so $n(n + 6) = 216$ and $n = 12$ (rejecting $-18$). Before the change each member paid $\frac{720}{12} = 60$ dollars. The value $40$ is the cost after the 6 sign up, and $12$ and $18$ are the two headcounts.`,
      },
      {
        question: r`A group reserves a campsite for a flat 420 dollars, split evenly. When 2 people drop out, the cost for each remaining person rises by 5 dollars. How many people end up sharing the cost?`,
        options: [r`$12$`, r`$14$`, r`$30$`, r`$35$`],
        correctAnswer: 0,
        explanation: r`With $n$ people at first: $\frac{420}{n - 2} - \frac{420}{n} = 5$ gives $840 = 5n(n - 2)$, so $n(n - 2) = 168$ and $n = 14$ (rejecting $-12$). After 2 drop out, $12$ people share the cost. The value $14$ is the original headcount, and $30$ and $35$ are the costs per person before and after.`,
      },
      {
        question: r`Coworkers split a flat 300-dollar catering bill evenly. When 5 more coworkers join the lunch, the cost per person drops by 10 dollars. How many people share the bill AFTER the 5 join?`,
        options: [r`$10$`, r`$30$`, r`$20$`, r`$15$`],
        correctAnswer: 3,
        explanation: r`$\frac{300}{n} - \frac{300}{n + 5} = 10$ gives $1500 = 10n(n + 5)$, so $n(n + 5) = 150$ and $n = 10$ (rejecting $-15$). After the 5 join, $15$ people share the bill. The value $10$ is the original headcount, and $30$ and $20$ are the costs per person before and after.`,
      },
      {
        question: r`Neighbors share a flat 200-dollar fee for a tool rental, split evenly. When 2 more neighbors join in, the cost per household drops by 5 dollars. What does each household pay, in dollars, once the 2 have joined?`,
        options: [r`$25$`, r`$8$`, r`$20$`, r`$10$`],
        correctAnswer: 2,
        explanation: r`$\frac{200}{n} - \frac{200}{n + 2} = 5$ gives $400 = 5n(n + 2)$, so $n(n + 2) = 80$ and $n = 8$ (rejecting $-10$). With 10 households each pays $\frac{200}{10} = 20$ dollars. The value $25$ is the original cost per household, and $8$ and $10$ are the two headcounts.`,
      },
    ],
  },
  [r`Pure substance is added to a mixture: $C(x) = \frac{a + x}{b + x}$ set equal to a target concentration`]: {
    kind: 'calc',
    more: [
      {
        question: r`A 20-liter batch of paint contains 4 liters of pure pigment. When $x$ liters of pure pigment are added, the fraction of the batch that is pigment is $C(x) = \frac{4 + x}{20 + x}$. How many liters of pigment must be ADDED to make the batch exactly one-third pigment?`,
        options: [r`$8$`, r`$24$`, r`$4$`, r`$20$`],
        correctAnswer: 2,
        explanation: r`Setting $\frac{4 + x}{20 + x} = \frac{1}{3}$ and cross-multiplying gives $12 + 3x = 20 + x$, so $x = 4$. The value $8$ is the final amount of pigment, $4 + x$. The value $24$ is the final total volume, and $20$ is the original volume.`,
      },
      {
        question: r`A 40-gram sample of an alloy contains 10 grams of pure silver. When $x$ grams of pure silver are melted in, the fraction of the alloy that is silver is $C(x) = \frac{10 + x}{40 + x}$. Silver is added until the alloy is 40 percent silver. What is the TOTAL mass of the alloy, in grams, at that point?`,
        options: [r`$50$`, r`$10$`, r`$20$`, r`$40$`],
        correctAnswer: 0,
        explanation: r`Setting $\frac{10 + x}{40 + x} = \frac{2}{5}$ gives $50 + 5x = 80 + 2x$, so $x = 10$ and the total mass is $40 + 10 = 50$ grams. The value $10$ is the amount added, $20$ is the final mass of silver, and $40$ is the original mass.`,
      },
      {
        question: r`A 15-kilogram bag of trail mix contains 3 kilograms of nuts. When $x$ kilograms of nuts are stirred in, the fraction of the mix that is nuts is $C(x) = \frac{3 + x}{15 + x}$. Nuts are added until the mix is exactly half nuts. How many kilograms of nuts are in the mix at that point?`,
        options: [r`$12$`, r`$9$`, r`$24$`, r`$15$`],
        correctAnswer: 0,
        explanation: r`Setting $\frac{3 + x}{15 + x} = \frac{1}{2}$ gives $6 + 2x = 15 + x$, so $x = 9$ and the mix holds $3 + 9 = 12$ kilograms of nuts. The value $9$ is only the amount added. The value $24$ is the final total mass, and $15$ is the original mass.`,
      },
      {
        question: r`A 25-liter drum of cleaner contains 5 liters of pure concentrate. When $x$ liters of pure concentrate are added, the fraction that is concentrate is $C(x) = \frac{5 + x}{25 + x}$. How many liters of concentrate must be ADDED to bring the fraction to $\frac{3}{4}$?`,
        options: [r`$60$`, r`$80$`, r`$25$`, r`$55$`],
        correctAnswer: 3,
        explanation: r`Setting $\frac{5 + x}{25 + x} = \frac{3}{4}$ gives $20 + 4x = 75 + 3x$, so $x = 55$. The value $60$ is the final amount of concentrate, $5 + x$. The value $80$ is the final total volume, and $25$ is the original volume.`,
      },
      {
        question: r`A 60-milliliter flask of solution contains 12 milliliters of pure alcohol. When $x$ milliliters of pure alcohol are added, the fraction that is alcohol is $C(x) = \frac{12 + x}{60 + x}$. Alcohol is added until the solution is 25 percent alcohol. What is the TOTAL volume, in milliliters, at that point?`,
        options: [r`$4$`, r`$64$`, r`$16$`, r`$60$`],
        correctAnswer: 1,
        explanation: r`Setting $\frac{12 + x}{60 + x} = \frac{1}{4}$ gives $48 + 4x = 60 + x$, so $x = 4$ and the total volume is $60 + 4 = 64$ milliliters. The value $4$ is the amount added, $16$ is the final volume of alcohol, and $60$ is the original volume.`,
      },
      {
        question: r`A 44-kilogram batch of fertilizer contains 14 kilograms of pure nitrate. When $x$ kilograms of pure nitrate are mixed in, the fraction of the batch that is nitrate is $C(x) = \frac{14 + x}{44 + x}$. Nitrate is added until the fraction is exactly one-half. How many kilograms of nitrate does the batch then contain?`,
        options: [r`$30$`, r`$16$`, r`$60$`, r`$44$`],
        correctAnswer: 0,
        explanation: r`Setting $\frac{14 + x}{44 + x} = \frac{1}{2}$ gives $28 + 2x = 44 + x$, so $x = 16$ and the batch then contains $14 + 16 = 30$ kilograms of nitrate. The value $16$ is only the amount added. The value $60$ is the final total mass, and $44$ is the original mass.`,
      },
    ],
  },
  [r`A rational model rises to a single maximum then falls, and the max value is requested`]: {
    kind: 'calc',
    more: [
      {
        question: r`The height of a wave of water in a channel, in centimeters, $t$ seconds after a gate opens is $H(t) = \frac{90t}{t^{2} + 9}$ for $t \ge 0$. The height rises to a single maximum and then falls. What is the maximum height, in centimeters?`,
        options: [r`$3$`, r`$10$`, r`$30$`, r`$15$`],
        correctAnswer: 3,
        explanation: r`Set $\frac{90t}{t^{2} + 9} = k$ to get $kt^{2} - 90t + 9k = 0$. A real $t$ needs $90^{2} - 36k^{2} \ge 0$, so $k \le 15$ and the maximum is $15$. The value $3$ is the time at which the maximum occurs, $10$ comes from dropping the $t^{2}$ term, and $30$ divides $90$ by $3$ without the factor of 2.`,
      },
      {
        question: r`The number of visitors per minute on a website, $t$ minutes after a sale is announced, is $N(t) = \frac{144t}{t^{2} + 36}$ for $t \ge 0$. The number rises to a single maximum and then falls. What is the maximum number of visitors per minute?`,
        options: [r`$6$`, r`$12$`, r`$4$`, r`$24$`],
        correctAnswer: 1,
        explanation: r`Set $\frac{144t}{t^{2} + 36} = k$ to get $kt^{2} - 144t + 36k = 0$. The discriminant $144^{2} - 144k^{2}$ must be nonnegative, so $k \le 12$ and the maximum is $12$. The value $6$ is the time of the maximum, $4$ comes from dropping the $t^{2}$ term, and $24$ forgets the factor of 4 in the discriminant.`,
      },
      {
        question: r`The brightness of a flare, in units, $t$ seconds after ignition is $B(t) = \frac{100t}{t^{2} + 25}$ for $t \ge 0$. The brightness rises to a single maximum and then falls. What is the maximum brightness, in units?`,
        options: [r`$5$`, r`$4$`, r`$20$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`Set $\frac{100t}{t^{2} + 25} = k$ to get $kt^{2} - 100t + 25k = 0$. The discriminant $100^{2} - 100k^{2}$ must be nonnegative, so $k \le 10$ and the maximum is $10$. The value $5$ is the time of the maximum, $4$ comes from dropping the $t^{2}$ term, and $20$ forgets the factor of 4 in the discriminant.`,
      },
      {
        question: r`For $t \ge 0$, a response is modeled by $R(t) = \frac{14t}{t^{2} + 1}$, which rises to a single maximum and then falls. What is the largest value of $k$ for which the equation $\frac{14t}{t^{2} + 1} = k$ has a real solution $t$?`,
        options: [r`$1$`, r`$7$`, r`$14$`, r`$28$`],
        correctAnswer: 1,
        explanation: r`Clearing the denominator gives $kt^{2} - 14t + k = 0$, which has a real solution when $196 - 4k^{2} \ge 0$, so $k \le 7$. The largest such $k$, the maximum of the model, is $7$. The value $1$ is the time at which it occurs, $14$ comes from dropping the $t^{2}$ term, and $28$ doubles instead of halving.`,
      },
      {
        question: r`The power output of a small turbine, in watts, $t$ seconds after a gust arrives is $P(t) = \frac{80t}{t^{2} + 64}$ for $t \ge 0$. The output rises to a single maximum and then falls. At what time $t$, in seconds, does the maximum occur?`,
        options: [r`$5$`, r`$10$`, r`$8$`, r`$64$`],
        correctAnswer: 2,
        explanation: r`Set $\frac{80t}{t^{2} + 64} = k$ to get $kt^{2} - 80t + 64k = 0$. The discriminant $6400 - 256k^{2}$ is zero at the maximum $k = 5$, where the double root is $t = \frac{80}{2 \cdot 5} = 8$. The value $5$ is the maximum output, not the time. The value $10$ is the maximum found when the factor of 4 in the discriminant is forgotten, and $64$ is just the constant in the denominator.`,
      },
      {
        question: r`The concentration of a tracer in a stream, in parts per million, $t$ hours after release is $C(t) = \frac{54t}{t^{2} + 81}$ for $t \ge 0$. The concentration rises to a single maximum and then falls. What is the maximum concentration, in parts per million?`,
        options: [r`$9$`, r`$3$`, r`$6$`, r`$27$`],
        correctAnswer: 1,
        explanation: r`Set $\frac{54t}{t^{2} + 81} = k$ to get $kt^{2} - 54t + 81k = 0$. The discriminant $54^{2} - 324k^{2}$ must be nonnegative, so $k \le \frac{54}{18} = 3$. The value $9$ is the time of the maximum, $6$ forgets the factor of 4 in the discriminant, and $27$ just halves the coefficient $54$.`,
      },
    ],
  },
  [r`The top of a ratio grows by one percent and the bottom by a larger percent; how does the ratio change?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A store's revenue per customer is its revenue divided by its number of customers. Next month revenue will grow by 5 percent and the number of customers will grow by 25 percent. How will revenue per customer change?`,
        options: [r`It will decrease by 16 percent`, r`It will decrease by 20 percent`, r`It will increase by 16 percent`, r`It will increase by 20 percent`],
        correctAnswer: 0,
        explanation: r`The ratio scales by $\frac{1.05}{1.25} = 0.84$, a 16 percent decrease. Subtracting the percents gives the 20 percent decrease, which is not how ratios behave. Both increases point the wrong way, since the bottom grows faster than the top.`,
      },
      {
        question: r`A city's population density is its population divided by its land area. After an annexation, the population is 26 percent larger and the land area is 40 percent larger. How does the population density change?`,
        options: [r`It will decrease by 14 percent`, r`It will increase by 10 percent`, r`It will increase by 14 percent`, r`It will decrease by 10 percent`],
        correctAnswer: 3,
        explanation: r`The ratio scales by $\frac{1.26}{1.40} = 0.90$, a 10 percent decrease. Subtracting the percents gives the 14 percent decrease, which is not how ratios behave. Both increases point the wrong way, since the area grew faster than the population.`,
      },
      {
        question: r`A machine's efficiency is its useful output divided by its energy input. After a change in settings, the output is 2 percent larger and the input is 20 percent larger. By what factor is the efficiency multiplied?`,
        options: [r`$0.82$`, r`$0.85$`, r`$1.18$`, r`$1.15$`],
        correctAnswer: 1,
        explanation: r`A ratio scales by the ratio of the scale factors: $\frac{1.02}{1.20} = 0.85$. The factor $0.82$ subtracts the percents to get an 18 percent drop. The factors $1.18$ and $1.15$ point the wrong way, since the input grew faster than the output.`,
      },
      {
        question: r`A clinic's wait-time index is the number of patients divided by the number of staff hours. Next year the number of patients will grow by 40 percent and staff hours will grow by 60 percent. How will the index change?`,
        options: [r`It will decrease by 20 percent`, r`It will increase by 12.5 percent`, r`It will increase by 20 percent`, r`It will decrease by 12.5 percent`],
        correctAnswer: 3,
        explanation: r`The ratio scales by $\frac{1.40}{1.60} = 0.875$, a 12.5 percent decrease. Subtracting the percents gives the 20 percent decrease, which is not how ratios behave. Both increases point the wrong way, since the bottom grows faster than the top.`,
      },
      {
        question: r`A farm's yield is its harvest divided by its planted area, and this year the yield is 50 bushels per acre. Next year the harvest will be 8 percent larger and the planted area 20 percent larger. What will the yield be, in bushels per acre?`,
        options: [r`$44$`, r`$56$`, r`$40$`, r`$45$`],
        correctAnswer: 3,
        explanation: r`The ratio scales by $\frac{1.08}{1.20} = 0.90$, so the yield becomes $50 \times 0.90 = 45$. The value $44$ subtracts the percents for a 12 percent drop, and $56$ applies that 12 percent as an increase. The value $40$ uses only the 20 percent growth in area.`,
      },
      {
        question: r`A lab reports signal-to-noise as signal strength divided by noise level. With a new sensor, the signal is 12 percent stronger and the noise is 60 percent higher. How does the signal-to-noise value change?`,
        options: [r`It will decrease by 30 percent`, r`It will decrease by 48 percent`, r`It will increase by 30 percent`, r`It will increase by 48 percent`],
        correctAnswer: 0,
        explanation: r`The ratio scales by $\frac{1.12}{1.60} = 0.70$, a 30 percent decrease. Subtracting the percents gives the 48 percent decrease, which is not how ratios behave. Both increases point the wrong way, since the noise grew faster than the signal.`,
      },
    ],
  },
  [r`A complex fraction with $(a - x)$ on top and $(x - a)$ on the bottom`]: {
    kind: 'calc',
    more: [
      {
        question: r`For $x$ not equal to $0$ or $5$, which single fraction is equivalent to the complex fraction $\dfrac{\frac{1}{x} - \frac{1}{5}}{x - 5}$?`,
        options: [r`$\frac{1}{5x}$`, r`$-\frac{1}{5x}$`, r`$-\frac{1}{5x^{2}}$`, r`$-\frac{5}{x}$`],
        correctAnswer: 1,
        explanation: r`The top combines to $\frac{5 - x}{5x}$, and $5 - x = -(x - 5)$, so dividing by $x - 5$ leaves $-\frac{1}{5x}$. The positive version cancels $5 - x$ with $x - 5$ as if they were equal. The version with $x^{2}$ over-cancels, and $-\frac{5}{x}$ inverts the constant.`,
      },
      {
        question: r`For $x$ not equal to $0$ or $12$, the complex fraction $\dfrac{\frac{3}{x} - \frac{1}{4}}{x - 12}$ reduces to one simple fraction. Which one?`,
        options: [r`$-\frac{1}{4x}$`, r`$\frac{1}{4x}$`, r`$-\frac{1}{4x^{2}}$`, r`$-\frac{4}{x}$`],
        correctAnswer: 0,
        explanation: r`The top combines to $\frac{12 - x}{4x}$, and $12 - x = -(x - 12)$, so dividing by $x - 12$ leaves $-\frac{1}{4x}$. The positive version drops the sign from that rewrite. The version with $x^{2}$ over-cancels, and $-\frac{4}{x}$ inverts the constant.`,
      },
      {
        question: r`While checking a classmate's homework, Dana simplifies the complex fraction $\dfrac{\frac{4}{x} - 1}{x - 4}$, where $x$ is neither $0$ nor $4$. Which result should she get?`,
        options: [r`$\frac{1}{x}$`, r`$-\frac{1}{x^{2}}$`, r`$-\frac{4}{x}$`, r`$-\frac{1}{x}$`],
        correctAnswer: 3,
        explanation: r`The top is $\frac{4 - x}{x}$, and $4 - x = -(x - 4)$, so dividing by $x - 4$ leaves $-\frac{1}{x}$. The positive version treats $4 - x$ and $x - 4$ as equal. The version with $x^{2}$ over-cancels, and $-\frac{4}{x}$ keeps a 4 that has already cancelled.`,
      },
      {
        question: r`A worksheet asks for one simple fraction equal to $\dfrac{\frac{1}{x^{2}} - \frac{1}{9}}{x - 3}$, given that $x$ is neither $0$ nor $3$. Which answer earns full credit?`,
        options: [r`$-\frac{x + 3}{9x^{2}}$`, r`$\frac{x + 3}{9x^{2}}$`, r`$-\frac{x - 3}{9x^{2}}$`, r`$-\frac{x + 9}{9x^{2}}$`],
        correctAnswer: 0,
        explanation: r`The top combines to $\frac{9 - x^{2}}{9x^{2}} = \frac{(3 - x)(3 + x)}{9x^{2}}$, and $3 - x = -(x - 3)$, so the result is $-\frac{x + 3}{9x^{2}}$. The positive version drops that sign. The version with $x - 3$ cancels the wrong factor, and the one with $x + 9$ mis-factors $9 - x^{2}$.`,
      },
      {
        question: r`For $x$ not equal to $0$ or $2$, the complex fraction $\dfrac{\frac{1}{2} - \frac{1}{x}}{2 - x}$ reduces to one simple fraction. What is its value at $x = 5$?`,
        options: [r`$\frac{1}{10}$`, r`$-\frac{1}{10}$`, r`$-\frac{1}{50}$`, r`$-\frac{2}{5}$`],
        correctAnswer: 1,
        explanation: r`The top combines to $\frac{x - 2}{2x}$, and $x - 2 = -(2 - x)$, so the fraction reduces to $-\frac{1}{2x}$, which is $-\frac{1}{10}$ at $x = 5$. The positive value drops the sign. The value $-\frac{1}{50}$ over-cancels to $-\frac{1}{2x^{2}}$, and $-\frac{2}{5}$ inverts the constant to get $-\frac{2}{x}$.`,
      },
      {
        question: r`An engineer's formula contains the complex fraction $\dfrac{\frac{x}{3} - \frac{3}{x}}{3 - x}$, valid when $x$ is neither $0$ nor $3$. Which simpler form can replace it?`,
        options: [r`$-\frac{x + 3}{3x}$`, r`$\frac{x + 3}{3x}$`, r`$-\frac{x - 3}{3x}$`, r`$-\frac{x + 3}{3x^{2}}$`],
        correctAnswer: 0,
        explanation: r`The top combines to $\frac{x^{2} - 9}{3x} = \frac{(x - 3)(x + 3)}{3x}$, and $x - 3 = -(3 - x)$, so the result is $-\frac{x + 3}{3x}$. The positive version drops that sign. The version with $x - 3$ cancels the wrong factor, and the one with $x^{2}$ adds an extra factor of $x$ below.`,
      },
    ],
  },
  [r`Combining $\frac{a}{x + 1} + \frac{b}{x - 1}$ into a single fraction over $x^{2} - 1$, then asked for a sum of constants`]: {
    kind: 'calc',
    more: [
      {
        question: r`For $x$ not equal to $1$ or $-1$, the expression $\frac{4}{x + 1} - \frac{3}{x - 1}$ is rewritten as $\frac{px + q}{x^{2} - 1}$, where $p$ and $q$ are constants. What is the value of $p + q$?`,
        options: [r`$0$`, r`$-6$`, r`$8$`, r`$1$`],
        correctAnswer: 1,
        explanation: r`The numerator is $4(x - 1) - 3(x + 1) = 4x - 4 - 3x - 3 = x - 7$, so $p + q = 1 - 7 = -6$. Failing to distribute the minus sign gives $x - 1$ and a sum of $0$. Pairing each numerator with its own factor gives $x + 7$ and a sum of $8$, and $1$ is only $p$.`,
      },
      {
        question: r`For $x$ not equal to $1$ or $-1$, the expression $\frac{7}{x + 1} + \frac{2}{x - 1}$ is rewritten as $\frac{px + q}{x^{2} - 1}$, where $p$ and $q$ are constants. What is the value of $p - q$?`,
        options: [r`$4$`, r`$9$`, r`$14$`, r`$5$`],
        correctAnswer: 2,
        explanation: r`The numerator is $7(x - 1) + 2(x + 1) = 9x - 5$, so $p - q = 9 - (-5) = 14$. Pairing each numerator with its own factor gives $9x + 5$ and a difference of $4$, which is also what adding $p$ and $q$ gives. The value $9$ is only $p$, and $5$ is $q$ with its sign dropped.`,
      },
      {
        question: r`For $x$ not equal to $1$ or $-1$, the expression $\frac{3}{x - 1} - \frac{6}{x + 1}$ is rewritten as $\frac{px + q}{x^{2} - 1}$, where $p$ and $q$ are constants. What is the value of $p + q$?`,
        options: [r`$-6$`, r`$-12$`, r`$-3$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`The numerator is $3(x + 1) - 6(x - 1) = 3x + 3 - 6x + 6 = -3x + 9$, so $p + q = 6$. Failing to distribute the minus sign gives $-3x - 3$ and a sum of $-6$. Pairing each numerator with its own factor gives $-3x - 9$ and a sum of $-12$, and $-3$ is only $p$.`,
      },
      {
        question: r`For $x$ not equal to $1$ or $-1$, the expression $\frac{2}{x + 1} - \frac{5}{x - 1}$ is rewritten as $\frac{px + q}{x^{2} - 1}$, where $p$ and $q$ are constants. What is the value of the product $pq$?`,
        options: [r`$21$`, r`$-21$`, r`$-9$`, r`$-10$`],
        correctAnswer: 0,
        explanation: r`The numerator is $2(x - 1) - 5(x + 1) = 2x - 2 - 5x - 5 = -3x - 7$, so $pq = (-3)(-7) = 21$. Pairing each numerator with its own factor gives $-3x + 7$ and a product of $-21$. Failing to distribute the minus sign gives $-3x + 3$ and $-9$, and $-10$ just multiplies $2$ by $-5$.`,
      },
      {
        question: r`For $x$ not equal to $2$ or $-2$, the expression $\frac{3}{x + 2} + \frac{4}{x - 2}$ is rewritten as $\frac{px + q}{x^{2} - 4}$, where $p$ and $q$ are constants. What is the value of $p + q$?`,
        options: [r`$5$`, r`$7$`, r`$9$`, r`$2$`],
        correctAnswer: 2,
        explanation: r`The numerator is $3(x - 2) + 4(x + 2) = 3x - 6 + 4x + 8 = 7x + 2$, so $p + q = 9$. Pairing each numerator with its own factor gives $7x - 2$ and a sum of $5$. The value $7$ is only $p$, and $2$ is only $q$.`,
      },
      {
        question: r`For $x$ not equal to $1$ or $-1$, the expression $\frac{9}{x - 1} - \frac{4}{x + 1}$ is rewritten as $\frac{px + q}{x^{2} - 1}$, where $p$ and $q$ are constants. What is the value of $p + q$?`,
        options: [r`$10$`, r`$18$`, r`$-8$`, r`$5$`],
        correctAnswer: 1,
        explanation: r`The numerator is $9(x + 1) - 4(x - 1) = 9x + 9 - 4x + 4 = 5x + 13$, so $p + q = 18$. Failing to distribute the minus sign gives $5x + 5$ and a sum of $10$. Pairing each numerator with its own factor gives $5x - 13$ and a sum of $-8$, and $5$ is only $p$.`,
      },
    ],
  },
  [r`An expression full of negative exponents must be simplified or evaluated`]: {
    kind: 'calc',
    more: [
      {
        question: r`For $x$ not equal to $0$ or $2$, which expression is equivalent to $\frac{1 - 4x^{-2}}{1 - 2x^{-1}}$ written without negative exponents and fully reduced?`,
        options: [r`$\frac{x + 2}{x}$`, r`$\frac{x - 2}{x}$`, r`$\frac{x}{x + 2}$`, r`$\frac{x + 2}{x^{2}}$`],
        correctAnswer: 0,
        explanation: r`The top is $\frac{x^{2} - 4}{x^{2}}$ and the bottom is $\frac{x - 2}{x}$. Multiplying by the reciprocal gives $\frac{(x - 2)(x + 2)}{x^{2}} \cdot \frac{x}{x - 2} = \frac{x + 2}{x}$. The version with $x - 2$ cancels the wrong factor, $\frac{x}{x + 2}$ inverts the result, and the one over $x^{2}$ forgets to cancel an $x$.`,
      },
      {
        question: r`A formula for a pair of lenses contains $\frac{x^{-1} - y^{-1}}{x^{-2} - y^{-2}}$, where $x$ and $y$ are positive and different. After every negative exponent is rewritten as a fraction and the result is reduced, what does the formula give when $x = 3$ and $y = 6$?`,
        options: [r`$9$`, r`$2$`, r`$6$`, r`$-6$`],
        correctAnswer: 1,
        explanation: r`The top is $\frac{y - x}{xy}$ and the bottom is $\frac{(y - x)(y + x)}{x^{2}y^{2}}$, so the quotient is $\frac{xy}{x + y} = \frac{18}{9} = 2$. The value $9$ is only $x + y$, losing the $xy$ on top. The values $6$ and $-6$ come from factoring the difference of squares with $y - x$ left over instead of $y + x$.`,
      },
      {
        question: r`A calculator program must reduce $\frac{x^{-1} + 2}{x^{-2} - 4}$ to one fraction with no negative exponents, assuming $x$ is not $0$, $\frac{1}{2}$, or $-\frac{1}{2}$. Which output is correct?`,
        options: [r`$\frac{x}{1 + 2x}$`, r`$\frac{x}{1 - 2x}$`, r`$\frac{1 - 2x}{x}$`, r`$\frac{x}{2x - 1}$`],
        correctAnswer: 1,
        explanation: r`The top is $\frac{1 + 2x}{x}$ and the bottom is $\frac{1 - 4x^{2}}{x^{2}} = \frac{(1 - 2x)(1 + 2x)}{x^{2}}$. Multiplying by the reciprocal leaves $\frac{x}{1 - 2x}$. The version with $1 + 2x$ cancels the wrong factor, $\frac{1 - 2x}{x}$ inverts the wrong fraction, and $\frac{x}{2x - 1}$ has a sign error in the difference of squares.`,
      },
      {
        question: r`A student evaluates $\left(2^{-1} + 3^{-1}\right)^{-1}$ by first rewriting each negative exponent as a fraction. What is the value of the expression?`,
        options: [r`$\frac{6}{5}$`, r`$\frac{5}{6}$`, r`$5$`, r`$\frac{1}{5}$`],
        correctAnswer: 0,
        explanation: r`Inside the parentheses, $\frac{1}{2} + \frac{1}{3} = \frac{5}{6}$, and the outer exponent takes the reciprocal, giving $\frac{6}{5}$. The value $\frac{5}{6}$ forgets the outer reciprocal. The value $5$ treats the exponents as cancelling to give $2 + 3$, and $\frac{1}{5}$ adds the bases before taking a reciprocal.`,
      },
      {
        question: r`A chemistry student meets the expression $\frac{a^{-1} + b^{-1}}{(ab)^{-2}}$ for nonzero $a$ and $b$ and rewrites every negative exponent as a fraction before dividing. Which result is correct?`,
        options: [r`$\frac{a + b}{ab}$`, r`$a^{2}b + ab^{2}$`, r`$\frac{ab}{a + b}$`, r`$\frac{a + b}{a^{3}b^{3}}$`],
        correctAnswer: 1,
        explanation: r`The top is $\frac{1}{a} + \frac{1}{b} = \frac{a + b}{ab}$ and the bottom is $\frac{1}{a^{2}b^{2}}$. Dividing means multiplying by $a^{2}b^{2}$, which leaves $ab(a + b) = a^{2}b + ab^{2}$. The expression $\frac{a + b}{ab}$ is only the top, $\frac{ab}{a + b}$ inverts the wrong fraction, and $\frac{a + b}{a^{3}b^{3}}$ multiplies by $\frac{1}{a^{2}b^{2}}$ instead of dividing.`,
      },
      {
        question: r`A spreadsheet cell computes $\frac{x^{-2} - y^{-2}}{x^{-1} + y^{-1}}$ for positive numbers $x$ and $y$. Once the negative exponents are rewritten as fractions and the result is reduced, what does the cell show when $x = 2$ and $y = 6$?`,
        options: [r`$-\frac{1}{3}$`, r`$3$`, r`$\frac{1}{3}$`, r`$\frac{2}{3}$`],
        correctAnswer: 2,
        explanation: r`The top is $\frac{(y - x)(y + x)}{x^{2}y^{2}}$ and the bottom is $\frac{y + x}{xy}$, so the quotient is $\frac{y - x}{xy} = \frac{4}{12} = \frac{1}{3}$. The value $-\frac{1}{3}$ reverses the order in the difference of squares. The value $3$ inverts the wrong fraction, and $\frac{2}{3}$ cancels $y - x$ and keeps $y + x$.`,
      },
    ],
  },
  [r`A rational expression "has no remainder," with an unknown constant in the numerator`]: {
    kind: 'calc',
    more: [
      {
        question: r`For a constant $k$, dividing $x^{2} + kx - 10$ by $x - 2$ leaves no remainder, and the quotient is the polynomial $Q(x)$. What is the value of $Q(4)$?`,
        options: [r`$3$`, r`$9$`, r`$-1$`, r`$2$`],
        correctAnswer: 1,
        explanation: r`The numerator must be zero at $x = 2$: $4 + 2k - 10 = 0$, so $k = 3$. Then $x^{2} + 3x - 10 = (x - 2)(x + 5)$, so $Q(x) = x + 5$ and $Q(4) = 9$. The value $3$ is the constant $k$, $-1$ uses $x - 5$ as the quotient, and $2$ evaluates the cancelled factor $x - 2$.`,
      },
      {
        question: r`For a constant $k$, dividing $3x^{2} + kx + 8$ by $x + 2$ leaves no remainder, and the quotient is the polynomial $Q(x)$. What is the value of $Q(-1)$?`,
        options: [r`$10$`, r`$-7$`, r`$1$`, r`$7$`],
        correctAnswer: 2,
        explanation: r`The numerator must be zero at $x = -2$: $12 - 2k + 8 = 0$, so $k = 10$. Then $3x^{2} + 10x + 8 = (x + 2)(3x + 4)$, so $Q(-1) = 1$. The value $10$ is the constant $k$. The value $-7$ substitutes $x = 2$ instead of $-2$, giving $k = -10$ and the quotient $3x - 4$, and $7$ evaluates $3x + 4$ at $1$.`,
      },
      {
        question: r`For a constant $c$, dividing $x^{2} - 7x + c$ by $x - 4$ leaves no remainder, and the quotient is the polynomial $Q(x)$. For what value of $x$ is $Q(x) = 0$?`,
        options: [r`$12$`, r`$3$`, r`$-3$`, r`$4$`],
        correctAnswer: 1,
        explanation: r`The numerator must be zero at $x = 4$: $16 - 28 + c = 0$, so $c = 12$. Then $x^{2} - 7x + 12 = (x - 4)(x - 3)$, so $Q(x) = x - 3$, which is zero at $x = 3$. The value $12$ is the constant $c$, $-3$ has the sign of the root reversed, and $4$ is the zero of the divisor.`,
      },
      {
        question: r`A teacher builds a division problem so that, for a constant $k$, dividing $2x^{2} + kx - 15$ by $x - 3$ leaves no remainder and gives the quotient $Q(x)$. What is the constant term of $Q(x)$?`,
        options: [r`$-1$`, r`$-5$`, r`$5$`, r`$2$`],
        correctAnswer: 2,
        explanation: r`The numerator must be zero at $x = 3$: $18 + 3k - 15 = 0$, so $k = -1$. Then $2x^{2} - x - 15 = (x - 3)(2x + 5)$, so $Q(x) = 2x + 5$ with constant term $5$. The value $-1$ is the constant $k$, $-5$ has the sign reversed, and $2$ is the coefficient of $x$ in the quotient.`,
      },
      {
        question: r`For a constant $k$, dividing $x^{2} + kx + 18$ by $x + 6$ leaves no remainder, and the quotient is the polynomial $Q(x)$. What is the value of $Q(7)$?`,
        options: [r`$9$`, r`$13$`, r`$10$`, r`$4$`],
        correctAnswer: 2,
        explanation: r`The numerator must be zero at $x = -6$: $36 - 6k + 18 = 0$, so $k = 9$. Then $x^{2} + 9x + 18 = (x + 6)(x + 3)$, so $Q(x) = x + 3$ and $Q(7) = 10$. The value $9$ is the constant $k$, $13$ evaluates the cancelled factor $x + 6$, and $4$ uses $x - 3$ as the quotient.`,
      },
      {
        question: r`A puzzle states that $4x^{2} + kx - 6$ is a multiple of $x - 2$ for some constant $k$, so dividing the first by the second leaves no remainder. If $Q(x)$ is the quotient, what is the value of $Q(2)$?`,
        options: [r`$-5$`, r`$5$`, r`$0$`, r`$11$`],
        correctAnswer: 3,
        explanation: r`The numerator must be zero at $x = 2$: $16 + 2k - 6 = 0$, so $k = -5$. Then $4x^{2} - 5x - 6 = (x - 2)(4x + 3)$, so $Q(2) = 11$. The value $-5$ is the constant $k$. The value $5$ substitutes $x = -2$, giving $k = 5$ and the quotient $4x - 3$, and $0$ is the numerator's value at $2$, not the quotient's.`,
      },
    ],
  },
  [r`Counting integer inputs that satisfy a condition on a rational expression that simplifies`]: {
    kind: 'calc',
    more: [
      {
        question: r`Let $h(x) = \frac{x^{2} - 9}{x - 3}$. For how many integers $x$ is $h(x)$ defined with $5 \le h(x) \le 15$?`,
        options: [r`$11$`, r`$9$`, r`$12$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`Where it is defined, $h(x) = x + 3$, so $5 \le x + 3 \le 15$ gives $2 \le x \le 12$, which is $12 - 2 + 1 = 11$ integers. The excluded value $x = 3$ lies inside the range, leaving $10$. The count $11$ forgets to remove it, $9$ also drops the $+1$, and $12$ just reads off the upper end.`,
      },
      {
        question: r`Let $f(x) = \frac{x^{2} - 16}{x + 4}$. For how many integers $x$ is $f(x)$ defined with $-10 \le f(x) \le 3$?`,
        options: [r`$14$`, r`$12$`, r`$13$`, r`$15$`],
        correctAnswer: 2,
        explanation: r`Where it is defined, $f(x) = x - 4$, so $-10 \le x - 4 \le 3$ gives $-6 \le x \le 7$, which is $7 - (-6) + 1 = 14$ integers. The excluded value $x = -4$ lies inside the range, leaving $13$. The count $14$ forgets to remove it, $12$ also drops the $+1$, and $15$ adds an extra endpoint.`,
      },
      {
        question: r`Let $f(x) = \frac{x^{2} - 36}{x - 6}$. For how many integers $x$ is $f(x)$ defined with $14 \le f(x) \le 40$?`,
        options: [r`$26$`, r`$25$`, r`$27$`, r`$28$`],
        correctAnswer: 2,
        explanation: r`Where it is defined, $f(x) = x + 6$, so $14 \le x + 6 \le 40$ gives $8 \le x \le 34$, which is $34 - 8 + 1 = 27$ integers. The excluded value $x = 6$ lies outside that range, so nothing is removed. The count $26$ drops the $+1$ or removes $6$ anyway, $25$ does both, and $28$ adds an extra endpoint.`,
      },
      {
        question: r`Let $g(x) = \frac{x^{2} - 4}{x - 2}$. For how many integers $x$ is $g(x)$ defined with $1 < g(x) < 20$?`,
        options: [r`$18$`, r`$17$`, r`$19$`, r`$16$`],
        correctAnswer: 1,
        explanation: r`Where it is defined, $g(x) = x + 2$, so $1 < x + 2 < 20$ gives $-1 < x < 18$, the integers $0$ through $17$, which is $18$ values. The excluded value $x = 2$ is among them, leaving $17$. The count $18$ forgets to remove it, $19$ includes an endpoint of the strict inequality, and $16$ removes one value too many.`,
      },
      {
        question: r`Let $p(x) = \frac{2x^{2} - 18}{x - 3}$. For how many integers $x$ is $p(x)$ defined with $10 \le p(x) \le 40$?`,
        options: [r`$16$`, r`$14$`, r`$15$`, r`$31$`],
        correctAnswer: 2,
        explanation: r`Where it is defined, $p(x) = 2(x + 3)$, so $5 \le x + 3 \le 20$ gives $2 \le x \le 17$, which is $17 - 2 + 1 = 16$ integers. The excluded value $x = 3$ lies inside the range, leaving $15$. The count $16$ forgets to remove it, $14$ also drops the $+1$, and $31$ ignores the factor of 2.`,
      },
      {
        question: r`A game awards $r(x) = \frac{x^{2} - x - 6}{x - 3}$ bonus points on level $x$, where the levels are numbered $1, 2, 3, \dots$ and no bonus exists on a level where the formula is undefined. On how many levels is the bonus defined and at most $12$ points?`,
        options: [r`$9$`, r`$10$`, r`$8$`, r`$12$`],
        correctAnswer: 0,
        explanation: r`Since $x^{2} - x - 6 = (x - 3)(x + 2)$, $r(x) = x + 2$ where it is defined, so $x + 2 \le 12$ gives $x \le 10$: levels $1$ through $10$. The excluded value $x = 3$ is among them, leaving $9$. The count $10$ forgets to remove it, $8$ removes one value too many, and $12$ just reads off the bound.`,
      },
    ],
  },
}
