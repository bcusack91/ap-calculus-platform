import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-statistics-data-interpretation-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A hard item mentions a mean. What is the first thing you write down?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Six values have a mean of $14$. Five of the values are $9$, $11$, $13$, $16$ and $20$. What is the sixth value?`,
        options: [r`$13.8$`, r`$14$`, r`$14.2$`, r`$15$`],
        correctAnswer: 3,
        explanation: r`Six values with a mean of $14$ total $84$, and the five known values total $69$, so the sixth is $84 - 69 = 15$. The value $14$ is the mean itself and $13.8$ is the mean of the five known values. The value $14.2$ treats those five as a single value of $13.8$ that averages with the sixth to give $14$.`,
      },
      {
        question: r`Set A has $6$ values with a mean of $9$. Set B has $4$ values with a mean of $11$. By how much does the sum of the values in set A exceed the sum of the values in set B?`,
        options: [r`$2$`, r`$10$`, r`$20$`, r`$98$`],
        correctAnswer: 1,
        explanation: r`Turn each mean into a total: set A sums to $6(9) = 54$ and set B sums to $4(11) = 44$, so A's sum is greater by $10$. The value $2$ compares the means, which point the other way. The value $98$ adds the two sums, and $20$ multiplies the difference in the counts by $10$.`,
      },
      {
        question: r`The mean of four numbers is $9.5$. When a fifth number is included, the mean of the five numbers is $11$. What is the fifth number?`,
        options: [r`$17$`, r`$12.5$`, r`$7.5$`, r`$1.5$`],
        correctAnswer: 0,
        explanation: r`The four numbers total $4(9.5) = 38$ and the five total $5(11) = 55$, so the fifth is $55 - 38 = 17$. The value $12.5$ treats the four numbers as one value, $2(11) - 9.5$. The value $1.5$ is only the change in the mean, and $7.5$ multiplies that change by $5$ without adding it to anything.`,
      },
      {
        question: r`A runner's mean time over $12$ laps was $1.5$ minutes per lap. The first $11$ laps took a total of $1{,}010$ seconds. How many seconds did the twelfth lap take?`,
        options: [r`$110$`, r`$90$`, r`$70$`, r`$20$`],
        correctAnswer: 2,
        explanation: r`Twelve laps at $1.5$ minutes each total $18$ minutes, which is $1{,}080$ seconds, so the last lap took $1{,}080 - 1{,}010 = 70$ seconds. The value $90$ is the mean lap time in seconds. The value $20$ is how far the last lap falls below that mean, and $110$ puts the $20$ on the wrong side of it.`,
      },
      {
        question: r`The mean high temperature for seven days was $21$ degrees. The mean for the first six of those days was $20$ degrees. By how many degrees did the seventh day's high exceed the mean of the first six days?`,
        options: [r`$1$`, r`$7$`, r`$6$`, r`$27$`],
        correctAnswer: 1,
        explanation: r`Seven days total $7(21) = 147$ and the first six total $6(20) = 120$, so the seventh high was $27$, which is $7$ above $20$. The value $27$ is the seventh day's high, not the amount asked for. The value $1$ is the change in the mean, and $6$ compares the seventh day with the seven-day mean of $21$.`,
      },
      {
        question: r`The mean of six numbers is $20$. Four of the numbers are $12$, $18$, $22$ and $32$, and the other two numbers are equal to each other. What is the value of each of the two equal numbers?`,
        options: [r`$36$`, r`$20$`, r`$21$`, r`$18$`],
        correctAnswer: 3,
        explanation: r`The six numbers total $6(20) = 120$ and the four known numbers total $84$, which leaves $36$ for the two equal numbers, so each is $18$. The value $36$ is their sum, not each one. The value $20$ is the overall mean, and $21$ is the mean of the four known numbers.`,
      },
    ],
  },
  [r`Twelve boards have a mean length of $5.5$ meters. A board measuring $7.7$ meters is removed. What is the new mean?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Six crates have a mean mass of $35$ kilograms. A $60$-kilogram crate is removed. What is the mean mass, in kilograms, of the crates that remain?`,
        options: [r`$25$`, r`$30$`, r`$40$`, r`$47.5$`],
        correctAnswer: 1,
        explanation: r`The total is $6(35) = 210$ kilograms. Removing $60$ leaves $150$ kilograms for $5$ crates, a mean of $30$. The value $25$ divides the $150$ by $6$, the old count. The value $40$ moves the mean up although a heavier-than-average crate left, and $47.5$ averages $35$ with $60$.`,
      },
      {
        question: r`Seven values have a mean of $12$. The values $18$ and $24$ are then added to the set. What is the mean of the nine values?`,
        options: [r`$16.5$`, r`$18$`, r`$21$`, r`$14$`],
        correctAnswer: 3,
        explanation: r`The total grows from $7(12) = 84$ to $84 + 42 = 126$, and the count grows to $9$, so the mean is $126/9 = 14$. The value $18$ divides the new total by the old count of $7$. The value $21$ is the mean of the two new values, and $16.5$ averages that $21$ with the old mean as if seven values weighed the same as two.`,
      },
      {
        question: r`The $11$ fish in a tank have a mean length of $20$ centimeters. A $30$-centimeter fish is moved to another tank. By how many centimeters does the mean length of the fish in the first tank decrease?`,
        options: [r`$1$`, r`$19$`, r`$10$`, r`$3$`],
        correctAnswer: 0,
        explanation: r`The total length is $11(20) = 220$. Without the $30$-centimeter fish it is $190$ for $10$ fish, a mean of $19$, so the mean decreases by $1$. The value $19$ is the new mean, not the decrease. The value $10$ is the gap between the removed fish and the old mean, and $3$ divides the removed length by the new count.`,
      },
      {
        question: r`Eight boxes have a mean mass of $15$ kilograms. After one box is removed, the mean mass of the seven remaining boxes is $14$ kilograms. What is the mass, in kilograms, of the box that was removed?`,
        options: [r`$16$`, r`$8$`, r`$22$`, r`$23$`],
        correctAnswer: 2,
        explanation: r`The eight boxes total $8(15) = 120$ kilograms and the seven that remain total $7(14) = 98$, so the removed box has a mass of $120 - 98 = 22$. The value $16$ treats the seven boxes as a single value, $2(15) - 14$. The value $8$ is the $1$-kilogram drop times the old count, and $23$ adds that $8$ to the old mean.`,
      },
      {
        question: r`Four friends have a mean age of $30$ years. A fifth friend joins them, and the mean age of the five is $32$ years. What is the age, in years, of the fifth friend?`,
        options: [r`$34$`, r`$38$`, r`$32$`, r`$40$`],
        correctAnswer: 3,
        explanation: r`The four ages total $4(30) = 120$ and the five ages total $5(32) = 160$, so the fifth friend is $40$. The value $34$ weighs the four friends as one person, $2(32) - 30$. The value $32$ is the new mean, and $38$ makes up the $2$-year rise for the four original friends but not for the newcomer.`,
      },
      {
        question: r`A manager recorded ten weekly sales figures with a mean of $4.5$ thousand dollars. The two lowest figures, $2.1$ thousand and $2.9$ thousand dollars, are dropped. What is the mean, in thousands of dollars, of the remaining figures?`,
        options: [r`$5$`, r`$4$`, r`$2.5$`, r`$7$`],
        correctAnswer: 0,
        explanation: r`The ten figures total $45$ thousand dollars. Dropping $2.1 + 2.9 = 5$ leaves $40$ for $8$ figures, a mean of $5$. The value $4$ divides the $40$ by $10$, the old count. The value $2.5$ is the mean of the two dropped figures, and $7$ adds that $2.5$ to the old mean.`,
      },
    ],
  },
  [r`Thirty scores have a recorded mean of $71.5$, but a score of $64$ was entered as $46$. How do you correct the mean?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Fifty readings have a recorded mean of $12.0$. One reading of $37$ was entered as $17$. What is the correct mean of the fifty readings?`,
        options: [r`$11.6$`, r`$12.4$`, r`$12.74$`, r`$32.0$`],
        correctAnswer: 1,
        explanation: r`The entry was $20$ too low, so the mean was $20/50 = 0.4$ too low, and the correct mean is $12.4$. The value $11.6$ moves the mean the wrong way, and $32.0$ adds the full $20$ to the mean. The value $12.74$ adds $37/50$, putting the correct reading in without taking the wrong one out.`,
      },
      {
        question: r`One entry in a data set was recorded as $24$ more than its true value. Correcting it lowered the mean of the data set by $1.5$. How many values are in the data set?`,
        options: [r`$36$`, r`$24$`, r`$16$`, r`$15$`],
        correctAnswer: 2,
        explanation: r`A change of $d$ in one value moves the mean by $d/n$, so $24/n = 1.5$ and $n = 16$. The value $36$ multiplies $24$ by $1.5$ instead of dividing. The value $24$ would make the mean move by exactly $1$, and $15$ drops the corrected entry from the count, which a correction never does.`,
      },
      {
        question: r`Twelve lap times have a recorded mean of $50.0$ seconds. After a single mistyped time is fixed, the mean is $50.5$ seconds. The mistyped time had been recorded as $43$ seconds. What is its true value, in seconds?`,
        options: [r`$49$`, r`$37$`, r`$43.5$`, r`$55$`],
        correctAnswer: 0,
        explanation: r`The mean rose by $0.5$ across $12$ times, so the total rose by $12(0.5) = 6$, and the true time is $43 + 6 = 49$. The value $43.5$ adds the change in the mean to the one entry. The value $37$ moves the entry the wrong way, and $55$ adds the count, $12$, instead of the change in the total.`,
      },
      {
        question: r`Forty measurements have a recorded mean of $30.0$. A measurement of $75$ was entered with its digits reversed, as $57$. What is the correct mean of the forty measurements?`,
        options: [r`$48$`, r`$29.55$`, r`$31.875$`, r`$30.45$`],
        correctAnswer: 3,
        explanation: r`The entry was $18$ too low, so the mean was $18/40 = 0.45$ too low, and the correct mean is $30.45$. The value $29.55$ moves the mean the wrong way, and $48$ adds the whole $18$ to the mean. The value $31.875$ adds $75/40$ without removing the wrong entry.`,
      },
      {
        question: r`Ten scores have a recorded mean of $64$. Two entries were wrong: a score of $70$ was entered as $60$, and a score of $58$ was entered as $68$. What is the correct mean of the ten scores?`,
        options: [r`$63$`, r`$64$`, r`$65$`, r`$66$`],
        correctAnswer: 1,
        explanation: r`The first error made the total $10$ too low and the second made it $10$ too high, so the total, and the mean of $64$, were right all along. The value $65$ fixes only the first error and $63$ fixes only the second. The value $66$ counts both errors as $10$ too low.`,
      },
      {
        question: r`Eight daily counts have a recorded mean of $41.5$. One count of $55$ was entered as $35$. What is the correct mean of the eight counts?`,
        options: [r`$39$`, r`$21.5$`, r`$44$`, r`$61.5$`],
        correctAnswer: 2,
        explanation: r`The entry was $20$ too low, and a $20$-point error shared by $8$ counts moves the mean by $20/8 = 2.5$, so the correct mean is $41.5 + 2.5 = 44$. The value $39$ moves the mean the wrong way. The values $61.5$ and $21.5$ add or subtract the full $20$, as if every count had been wrong.`,
      },
    ],
  },
  [r`$24$ students average $70$ and $16$ students average $80$. What is the combined mean?`]: {
    kind: 'calc',
    more: [
      {
        question: r`At a factory, $20$ trainees earn a mean of $15$ dollars per hour and $30$ experienced workers earn a mean of $20$ dollars per hour. What is the mean hourly pay, in dollars, of all $50$ workers?`,
        options: [r`$17$`, r`$17.5$`, r`$18$`, r`$35$`],
        correctAnswer: 2,
        explanation: r`Total hourly pay is $20(15) + 30(20) = 300 + 600 = 900$ dollars for $50$ workers, a mean of $18$. The value $17.5$ averages the two means, which ignores that the experienced group is larger. The value $17$ swaps the group sizes, and $35$ adds the two means.`,
      },
      {
        question: r`A courier company has $10$ vans that make a mean of $14$ deliveries per day, $20$ trucks that make a mean of $6$, and $10$ bikes that make a mean of $4$. What is the mean number of deliveries per day for all $40$ vehicles?`,
        options: [r`$7.5$`, r`$8$`, r`$6$`, r`$24$`],
        correctAnswer: 0,
        explanation: r`Total deliveries are $10(14) + 20(6) + 10(4) = 140 + 120 + 40 = 300$ for $40$ vehicles, a mean of $7.5$. The value $8$ is the plain average of the three means, which gives the $20$ trucks no extra weight. The value $6$ is the largest group's mean alone, and $24$ adds the three means.`,
      },
      {
        question: r`In a survey, $45$ adults slept a mean of $8$ hours and $15$ teens slept a mean of $4$ hours on a given night. A report gives the average of these two means as the mean for everyone. By how many hours does the report differ from the actual mean for all $60$ people?`,
        options: [r`$6$`, r`$7$`, r`$2$`, r`$1$`],
        correctAnswer: 3,
        explanation: r`The actual mean is $\frac{45(8) + 15(4)}{60} = \frac{420}{60} = 7$ hours, and the report says $\frac{8 + 4}{2} = 6$, so they differ by $1$ hour. The values $7$ and $6$ are the actual and reported means, not the difference between them. The value $2$ is half the gap between the two group means.`,
      },
      {
        question: r`A playlist has $12$ songs with a mean length of $3$ minutes and $8$ songs with a mean length of $4$ minutes $30$ seconds. What is the mean length, in minutes, of all $20$ songs?`,
        options: [r`$3.52$`, r`$3.6$`, r`$3.75$`, r`$3.9$`],
        correctAnswer: 1,
        explanation: r`Write $4$ minutes $30$ seconds as $4.5$ minutes. The total is $12(3) + 8(4.5) = 36 + 36 = 72$ minutes for $20$ songs, a mean of $3.6$. The value $3.75$ is the plain average of $3$ and $4.5$, and $3.9$ swaps the group sizes. The value $3.52$ uses $4.3$ for $4$ minutes $30$ seconds.`,
      },
      {
        question: r`A shipment has $36$ small boxes with a mean mass of $5$ kilograms and $4$ large boxes with a mean mass of $25$ kilograms. What is the mean mass, in kilograms, of all $40$ boxes?`,
        options: [r`$7$`, r`$15$`, r`$23$`, r`$30$`],
        correctAnswer: 0,
        explanation: r`The total mass is $36(5) + 4(25) = 180 + 100 = 280$ kilograms for $40$ boxes, a mean of $7$. With nine times as many small boxes, the mean sits close to $5$. The value $15$ is the midpoint of the two means, $23$ swaps the group sizes, and $30$ adds the two means.`,
      },
      {
        question: r`A club has three times as many junior members as senior members. The junior members have a mean score of $60$ and the senior members have a mean score of $80$. What is the mean score of all the members?`,
        options: [r`$70$`, r`$75$`, r`$20$`, r`$65$`],
        correctAnswer: 3,
        explanation: r`For every senior there are $3$ juniors, so the mean is $\frac{3(60) + 1(80)}{4} = \frac{260}{4} = 65$. The value $70$ is the midpoint, right only for equal groups. The value $75$ gives the triple weight to the seniors, and $20$ is the gap between the two means.`,
      },
    ],
  },
  [r`You know both group averages and the blended average, but not how many people are in each group. How do you recover the size ratio?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Boxes of brand A cereal have a mean mass of $20$ ounces and boxes of brand B have a mean mass of $44$ ounces. The mean mass of all the boxes on a shelf is $38$ ounces. What is the ratio of the number of brand A boxes to the number of brand B boxes?`,
        options: [r`1 to 3`, r`3 to 1`, r`5 to 11`, r`1 to 4`],
        correctAnswer: 0,
        explanation: r`The combined mean is $18$ from brand A and $6$ from brand B, and sizes go with the opposite distances, so A to B is $6 : 18$, or 1 to 3. The ratio 3 to 1 keeps each brand with its own distance. The ratio 5 to 11 is the ratio of the two means, and 1 to 4 compares brand A with all the boxes.`,
      },
      {
        question: r`Class X has $18$ students with a mean score of $70$. Class Y has a mean score of $85$. The mean score for the two classes together is $75$. How many students are in class Y?`,
        options: [r`$36$`, r`$9$`, r`$27$`, r`$18$`],
        correctAnswer: 1,
        explanation: r`The combined mean is $5$ from class X and $10$ from class Y, so X to Y is $10 : 5 = 2 : 1$ and class Y has $9$ students. Check: $\frac{18(70) + 9(85)}{27} = \frac{2025}{27} = 75$. The value $36$ reverses the lever, $27$ is the combined count, and $18$ assumes equal classes.`,
      },
      {
        question: r`Group P has $10$ people with a mean score of $50$, and group Q has $30$ people. The mean score of all $40$ people is $59$. What is the mean score of group Q?`,
        options: [r`$68$`, r`$86$`, r`$62$`, r`$56$`],
        correctAnswer: 2,
        explanation: r`Group P sits $9$ below the combined mean, a shortfall of $10(9) = 90$, so the $30$ people in Q must each sit $90/30 = 3$ above it, at $62$. The value $68$ assumes equal groups, $2(59) - 50$. The value $86$ multiplies the $9$ by $3$ instead of dividing, and $56$ puts Q below the combined mean.`,
      },
      {
        question: r`At a company, employees in the first office have a mean length of service of $64$ months and employees in the second office have a mean of $84$ months. The mean for all employees is $79$ months. What percent of the employees are in the first office?`,
        options: [r`$5$`, r`$15$`, r`$75$`, r`$25$`],
        correctAnswer: 3,
        explanation: r`The combined mean is $15$ from the first office and $5$ from the second, so first to second is $5 : 15 = 1 : 3$, and the first office holds $1$ of every $4$ employees, or $25$ percent. The value $75$ reverses the lever. The values $15$ and $5$ are the two distances, not shares.`,
      },
      {
        question: r`In a study group of $45$ students, the juniors studied a mean of $6$ hours and the seniors studied a mean of $11$ hours. The mean for all $45$ students was $8$ hours. How many seniors are in the group?`,
        options: [r`$27$`, r`$18$`, r`$30$`, r`$15$`],
        correctAnswer: 1,
        explanation: r`The combined mean is $2$ from the junior mean and $3$ from the senior mean, so juniors to seniors is $3 : 2$, and seniors are $\frac{2}{5}$ of $45$, which is $18$. The value $27$ is the number of juniors, the reversed answer. The values $30$ and $15$ read the ratio as two-thirds or one-third of the group.`,
      },
      {
        question: r`A shop blends peanuts that cost $8$ dollars per pound with cashews that cost $14$ dollars per pound. The blend costs $10$ dollars per pound. What is the ratio of the weight of peanuts to the weight of cashews in the blend?`,
        options: [r`1 to 2`, r`4 to 7`, r`2 to 1`, r`2 to 3`],
        correctAnswer: 2,
        explanation: r`The blend's price is $2$ from the peanut price and $4$ from the cashew price, and amounts go with the opposite distances, so peanuts to cashews is $4 : 2$, or 2 to 1. The ratio 1 to 2 reverses the lever, which would put the price nearer $14$. The ratio 4 to 7 is the ratio of the prices, and 2 to 3 compares peanuts with the whole blend.`,
      },
    ],
  },
  [r`A question asks how many values must be ADDED to raise a set's mean to a target.`]: {
    kind: 'calc',
    more: [
      {
        question: r`A lab has $20$ samples with a mean mass of $30$ grams. How many samples of $50$ grams each must be added for the mean mass of all the samples to be $34$ grams?`,
        options: [r`$4$`, r`$25$`, r`$5$`, r`$1.6$`],
        correctAnswer: 2,
        explanation: r`Measured from the target of $34$, the $20$ samples are short by $20(4) = 80$ grams, and each new sample is $50 - 34 = 16$ over, so $16t = 80$ and $t = 5$. Check: $\frac{600 + 250}{25} = 34$. The value $4$ measures the new samples from the old mean, $80/20$, and $25$ is the new number of samples. The value $1.6$ keeps the count at $20$, solving $50t = 80$.`,
      },
      {
        question: r`Fifteen plants have a mean height of $40$ centimeters. Five new plants, all the same height, are added, and the mean height of all $20$ plants is $43$ centimeters. What is the height, in centimeters, of each new plant?`,
        options: [r`$52$`, r`$49$`, r`$46$`, r`$43$`],
        correctAnswer: 0,
        explanation: r`Measured from the target of $43$, the $15$ plants are short by $15(3) = 45$ centimeters, which the $5$ new plants make up at $9$ each, so each is $43 + 9 = 52$. Check: $\frac{600 + 260}{20} = 43$. The value $49$ adds the $9$ to the old mean instead of the target. The value $46$ treats the two groups as equal in size, $2(43) - 40$, and $43$ is the new mean.`,
      },
      {
        question: r`A club's $8$ runners have a mean $5$-kilometer time of $26$ minutes. New runners who each finish in $1{,}080$ seconds join the club. How many must join for the mean time of all the runners to be $22$ minutes?`,
        options: [r`$4$`, r`$16$`, r`$32$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`First, $1{,}080$ seconds is $18$ minutes. Measured from the target of $22$, the $8$ runners are over by $8(4) = 32$ minutes and each new runner is $4$ under, so $t = 8$. Check: $\frac{208 + 144}{16} = 22$. The value $4$ measures the new runners from the old mean, $32/8$, $16$ is the new size of the club, and $32$ is the total surplus, not a count.`,
      },
      {
        question: r`A group of students has a mean score of $70$. When $6$ more students, each scoring $94$, join the group, the mean becomes $76$. How many students were in the group before the $6$ joined?`,
        options: [r`$24$`, r`$18$`, r`$6$`, r`$108$`],
        correctAnswer: 1,
        explanation: r`Measured from the target of $76$, the $6$ newcomers are over by $6(18) = 108$ points, so the original students, each $6$ under, number $108/6 = 18$. Check: $\frac{1{,}260 + 564}{24} = 76$. The value $24$ is the size of the group after the $6$ join, which is also what measuring the newcomers from the old mean gives. The value $108$ is the total surplus, and $6$ is the number who joined.`,
      },
      {
        question: r`Thirty seedlings have a mean height of $6$ centimeters. How many seedlings that are each $10$ centimeters tall must be added for the mean height of all the seedlings to be $7$ centimeters?`,
        options: [r`$3$`, r`$7.5$`, r`$10$`, r`$40$`],
        correctAnswer: 2,
        explanation: r`Measured from the target of $7$, the $30$ seedlings are short by $30(1) = 30$ centimeters, and each new seedling is $3$ over, so $3t = 30$ and $t = 10$. Check: $\frac{180 + 100}{40} = 7$. The value $7.5$ measures the new seedlings from the old mean, $30/4$, and $40$ is the new total count. The value $3$ keeps the count at $30$, solving $10t = 30$.`,
      },
      {
        question: r`A shipment of $24$ parcels has a mean mass of $5$ kilograms. How many parcels of $2$ kilograms each must be added for the mean mass of the shipment to fall to $4$ kilograms?`,
        options: [r`$12$`, r`$8$`, r`$36$`, r`$6$`],
        correctAnswer: 0,
        explanation: r`Measured from the target of $4$, the $24$ parcels are over by $24(1) = 24$ kilograms and each new parcel is $2$ under, so $2t = 24$ and $t = 12$. Check: $\frac{120 + 24}{36} = 4$. The value $8$ measures the new parcels from the old mean, $24/3$, and $36$ is the new size of the shipment. The value $6$ divides the $24$ by the target of $4$.`,
      },
    ],
  },
  [r`A data set is edited (a value added, removed, or corrected). What must you never do?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The seven values $2$, $6$, $7$, $9$, $11$, $13$ and $22$ lose the value $13$. Which statement correctly describes the effect on the mean and the median?`,
        options: [
          r`The mean falls by $0.5$ and the median is unchanged.`,
          r`The mean falls by $0.5$ and the median falls by $1$.`,
          r`The mean falls by $0.5$ and the median falls by $2$.`,
          r`The mean falls by $3$ and the median falls by $1$.`,
        ],
        correctAnswer: 1,
        explanation: r`Before, the sum is $70$, the mean is $10$ and the median is $9$. After, the sum is $57$ over $6$ values, a mean of $9.5$, and the median is $(7 + 9)/2 = 8$. An unchanged median ignores that the count changed, and a fall of $2$ takes $7$ alone as the new median. A fall of $3$ in the mean is the gap between $13$ and the old mean, not that gap shared among the values.`,
      },
      {
        question: r`The values $1$, $3$, $4$, $6$ and $6$ are joined by a sixth value, $28$. By how much does the mean of the six values exceed their median?`,
        options: [r`$4$`, r`$0$`, r`$8$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`After the edit the sum is $48$, so the mean is $48/6 = 8$, and the median is $(4 + 6)/2 = 5$, a gap of $3$. The value $4$ pairs the new mean with the old median of $4$. The value $0$ is the gap before the edit, when the mean and median were both $4$, and $8$ is the new mean alone.`,
      },
      {
        question: r`The six values $4$, $8$, $10$, $14$, $16$ and $20$ contain an error: the $20$ should have been recorded as $2$. After the correction, which statement describes the change in the mean and the median?`,
        options: [
          r`The mean falls by $3$ and the median falls by $3$.`,
          r`The mean falls by $3$ and the median is unchanged.`,
          r`The mean falls by $18$ and the median falls by $3$.`,
          r`The mean falls by $3$ and the median falls by $4$.`,
        ],
        correctAnswer: 0,
        explanation: r`Before, the sum is $72$, the mean is $12$ and the median is $(10 + 14)/2 = 12$. After, the list is $2, 4, 8, 10, 14, 16$ with sum $54$, so the mean is $9$ and the median is $(8 + 10)/2 = 9$: both fall by $3$. An unchanged median assumes the corrected value stayed at the top, but $2$ moved below the middle. A fall of $18$ is the change in the one value, not $18/6$, and a fall of $4$ takes $8$ alone as the new median.`,
      },
      {
        question: r`The eight values $3$, $5$, $6$, $8$, $10$, $12$, $15$ and $21$ lose their least value, $3$. Which statement correctly describes the effect on the mean and the median?`,
        options: [
          r`The mean rises by $1$ and the median is unchanged.`,
          r`The mean rises by $7$ and the median rises by $1$.`,
          r`The mean rises by $1$ and the median rises by $1$.`,
          r`The mean rises by $1$ and the median rises by $2$.`,
        ],
        correctAnswer: 2,
        explanation: r`Before, the sum is $80$, the mean is $10$ and the median is $(8 + 10)/2 = 9$. After, $77$ over $7$ values gives a mean of $11$, and the median is the fourth value, $10$, so both rise by $1$. An unchanged median ignores the change in count. A rise of $7$ is the gap between $3$ and the old mean, and a rise of $2$ still averages two middle values, $10$ and $12$, although the count is now odd.`,
      },
      {
        question: r`The values $7$, $12$, $13$, $18$ and $25$ are joined by a sixth value, $3$. What are the mean and the median of the six values?`,
        options: [
          r`Mean $13$, median $13$`,
          r`Mean $15$, median $12.5$`,
          r`Mean $13$, median $12$`,
          r`Mean $13$, median $12.5$`,
        ],
        correctAnswer: 3,
        explanation: r`The sum rises from $75$ to $78$ and the count to $6$, so the mean is $13$. The six ordered values $3, 7, 12, 13, 18, 25$ have middle values $12$ and $13$, so the median is $12.5$. A median of $13$ is the old median, never rechecked, and $12$ takes one middle value alone. A mean of $15$ is the old mean, which ignores the new value below it.`,
      },
      {
        question: r`In the list $6$, $9$, $14$, $17$, $24$, the value $17$ is changed to $12$ and nothing else changes. Which statement describes the effect on the mean and the median?`,
        options: [
          r`The mean falls by $1$ and the median is unchanged.`,
          r`The mean falls by $1$ and the median falls by $2$.`,
          r`The mean falls by $5$ and the median falls by $2$.`,
          r`The mean falls by $1$ and the median falls by $5$.`,
        ],
        correctAnswer: 1,
        explanation: r`The total falls by $5$, so the mean falls by $5/5 = 1$, from $14$ to $13$. Re-sorted, the list is $6, 9, 12, 14, 24$, so the median falls from $14$ to $12$. An unchanged median misses that $12$ crossed below the old middle value. A fall of $5$ in the mean is the change in the one value, and a fall of $5$ in the median treats the changed value as the median.`,
      },
    ],
  },
  [r`Every value in a data set becomes $ax + b$. What happens to mean, median, and standard deviation?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A week of noon temperatures has a mean of $10$ degrees Celsius and a standard deviation of $5$ degrees Celsius. Each temperature is converted to Fahrenheit with $F = 1.8C + 32$. What are the mean and the standard deviation of the converted temperatures, in degrees Fahrenheit?`,
        options: [
          r`Mean $50$, standard deviation $9$`,
          r`Mean $50$, standard deviation $41$`,
          r`Mean $75.6$, standard deviation $9$`,
          r`Mean $50$, standard deviation $5$`,
        ],
        correctAnswer: 0,
        explanation: r`The mean follows the rule: $1.8(10) + 32 = 50$. The standard deviation is multiplied by $1.8$ only, because adding $32$ shifts every value together: $1.8(5) = 9$. A standard deviation of $41$ lets the $32$ change the spread, and $5$ forgets the multiplication. A mean of $75.6$ adds $32$ before multiplying, $1.8(10 + 32)$.`,
      },
      {
        question: r`A data set has a median of $12$ and a range of $10$. Each value is increased by $5$, and each result is then doubled. What are the new median and range?`,
        options: [
          r`Median $29$, range $20$`,
          r`Median $34$, range $30$`,
          r`Median $34$, range $20$`,
          r`Median $34$, range $10$`,
        ],
        correctAnswer: 2,
        explanation: r`Each value $x$ becomes $2(x + 5)$, so the median becomes $2(12 + 5) = 34$. The range is changed only by the doubling, so it becomes $20$. A median of $29$ doubles before adding, $2(12) + 5$. A range of $30$ lets the added $5$ change the spread, and $10$ ignores the doubling.`,
      },
      {
        question: r`Every value in a data set is doubled, and then $6$ is subtracted from each result. The mean of the new data set is $30$. What was the mean of the original data set?`,
        options: [r`$12$`, r`$18$`, r`$21$`, r`$54$`],
        correctAnswer: 1,
        explanation: r`Undo the steps in reverse order: add the $6$ back to get $36$, then halve to get $18$. Check: $2(18) - 6 = 30$. The value $12$ subtracts the $6$ again instead of adding it back, $(30 - 6)/2$, and $21$ halves first and then adds $6$. The value $54$ applies the steps again instead of undoing them, $2(30) - 6$.`,
      },
      {
        question: r`Every value in a data set is multiplied by $-2$, and then $10$ is added to each result. The new data set has a standard deviation of $6$. What was the standard deviation of the original data set?`,
        options: [r`$-3$`, r`$8$`, r`$12$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`Standard deviation is multiplied by $|-2| = 2$ and is not affected by adding $10$, so the original was $6/2 = 3$. A standard deviation is never negative, so $-3$ is impossible: the sign of the multiplier drops out. The value $8$ treats the $10$ as if it changed the spread, $(6 + 10)/2$, and $12$ multiplies by $2$ instead of dividing.`,
      },
      {
        question: r`Test scores have a mean of $70$ and a standard deviation of $15$. Each score $x$ is rescaled to $\frac{x - 50}{5}$. What are the mean and the standard deviation of the rescaled scores?`,
        options: [
          r`Mean $4$, standard deviation $3$`,
          r`Mean $60$, standard deviation $3$`,
          r`Mean $4$, standard deviation $15$`,
          r`Mean $4$, standard deviation $7$`,
        ],
        correctAnswer: 0,
        explanation: r`The mean follows the rule: $\frac{70 - 50}{5} = 4$. Subtracting $50$ leaves the spread alone and dividing by $5$ divides it by $5$, so the standard deviation is $3$. A mean of $60$ divides only the $50$, computing $70 - 50/5$. A standard deviation of $15$ ignores the division, and $7$ runs the $15$ through the whole rule, $\frac{15 - 50}{5}$, and drops the sign.`,
      },
      {
        question: r`A data set has a mean of $20$ and a median of $16$. Every value is multiplied by $4$, and then $7$ is added to each result. By how much does the new mean exceed the new median?`,
        options: [r`$4$`, r`$23$`, r`$16$`, r`$11$`],
        correctAnswer: 2,
        explanation: r`The new mean is $4(20) + 7 = 87$ and the new median is $4(16) + 7 = 71$, so the gap is $16$, four times the old gap of $4$; the added $7$ cancels. The value $4$ is the old gap, as if multiplying did not change it. The value $23$ adds the $7$ to the gap, $4(4) + 7$, and $11$ adds $7$ to the old gap without multiplying.`,
      },
    ],
  },
  [r`You need the median of a frequency table with $N$ entries.`]: {
    kind: 'calc',
    more: [
      {
        question: r`Twenty-five students reported their hours of sleep: $5$ hours, $7$ students; $6$ hours, $6$ students; $7$ hours, $3$ students; $8$ hours, $4$ students; $9$ hours, $5$ students. What is the median number of hours?`,
        options: [r`$7$`, r`$5$`, r`$13$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`With $25$ students the median is the $13$th value. The cumulative counts run $7$, $13$, so the $8$th through $13$th values are $6$ and the median is $6$. The value $7$ is the middle row of the table, and $5$ is the median of the counts $3, 4, 5, 6, 7$. The value $13$ is the position of the median, not its value.`,
      },
      {
        question: r`A team's goals in $20$ games: $0$ goals in $5$ games, $1$ goal in $5$ games, $2$ goals in $4$ games, and $3$ goals in $6$ games. What is the median number of goals per game?`,
        options: [r`$1$`, r`$1.5$`, r`$2$`, r`$5$`],
        correctAnswer: 1,
        explanation: r`With $20$ games the median averages the $10$th and $11$th values. The cumulative counts run $5$, $10$, $14$, so the $10$th value is $1$ and the $11$th is $2$, and the median is $1.5$. The values $1$ and $2$ each use only one of the two middle values. The value $5$ is the median of the counts column.`,
      },
      {
        question: r`Twenty commuters reported their travel times: $10$ minutes, $6$ commuters; $20$ minutes, $8$; $30$ minutes, $3$; $40$ minutes, $2$; $50$ minutes, $1$. What is the median travel time, in minutes?`,
        options: [r`$30$`, r`$25$`, r`$20$`, r`$3$`],
        correctAnswer: 2,
        explanation: r`The median averages the $10$th and $11$th values. The cumulative counts run $6$, $14$, so both are $20$ and the median is $20$ minutes. The value $30$ is the middle row of the table, and $3$ is the median of the counts. The value $25$ averages two rows, but both middle values fall in the row for $20$.`,
      },
      {
        question: r`A table lists $17$ product ratings from highest to lowest: $5$ stars, $1$ rating; $4$ stars, $2$ ratings; $3$ stars, $4$ ratings; $2$ stars, $6$ ratings; $1$ star, $4$ ratings. What is the median rating, in stars?`,
        options: [r`$2$`, r`$3$`, r`$4$`, r`$2.5$`],
        correctAnswer: 0,
        explanation: r`With $17$ ratings the median is the $9$th value from either end. Counting from the top, the cumulative counts run $1$, $3$, $7$, $13$, so the $8$th through $13$th values are $2$ stars and the median is $2$. The value $3$ is the middle row, and $4$ is the median of the counts. The value $2.5$ averages two rows, which only an even count can call for.`,
      },
      {
        question: r`Forty households reported how many people live in them: $1$ person, $12$ households; $2$ people, $8$; $3$ people, $15$; $4$ people, $5$. What is the median household size?`,
        options: [r`$2$`, r`$10$`, r`$2.5$`, r`$3$`],
        correctAnswer: 2,
        explanation: r`With $40$ households the median averages the $20$th and $21$st values. The cumulative counts run $12$, $20$, $35$, so the $20$th value is $2$ and the $21$st is $3$, giving $2.5$. The values $2$ and $3$ each use only one middle value, and $10$ is the median of the counts $5, 8, 12, 15$.`,
      },
      {
        question: r`A library recorded how many times each of $33$ members visited last month: $0$ visits, $2$ members; $1$ visit, $3$; $2$ visits, $5$; $3$ visits, $6$; $4$ visits, $17$. What is the median number of visits?`,
        options: [r`$2$`, r`$4$`, r`$17$`, r`$5$`],
        correctAnswer: 1,
        explanation: r`With $33$ members the median is the $17$th value. The cumulative counts run $2$, $5$, $10$, $16$, so the $17$th value is the first in the row for $4$ visits and the median is $4$. The value $2$ is the middle row of the table, $5$ is the median of the counts, and $17$ is the position, not the value.`,
      },
    ],
  },
  [r`You have correctly computed the new mean. What is the last check before you choose an answer?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Fifteen packages have a mean mass of $4$ kilograms. Some packages of $10$ kilograms each are added, and the mean mass becomes $5$ kilograms. How many packages are in the shipment now?`,
        options: [r`$18$`, r`$3$`, r`$5$`, r`$20$`],
        correctAnswer: 0,
        explanation: r`Measured from the target of $5$, the $15$ packages are short by $15$ kilograms and each new package is $5$ over, so $3$ are added and the shipment now has $18$. The value $3$ is the number added, a correct step that answers a different question. The value $5$ is the new mean, and $20$ adds that mean to the old count.`,
      },
      {
        question: r`Fifty runners form two groups. Group A has a mean time of $20$ minutes, group B has a mean time of $30$ minutes, and all $50$ together have a mean of $24$ minutes. How many more runners are in group A than in group B?`,
        options: [r`$30$`, r`$20$`, r`$6$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`The combined mean is $4$ from group A and $6$ from group B, so A to B is $6 : 4 = 3 : 2$, which makes the groups $30$ and $20$. The question asks how many more are in group A, so the answer is $10$. The values $30$ and $20$ are the group sizes, correct steps that stop short, and $6$ is a distance on the lever, not a count.`,
      },
    ],
  },
}
