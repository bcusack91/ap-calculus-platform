import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-statistics-data-interpretation-core-skills`, keyed by the
 * card's exact front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`How do you find the mean of a list of numbers?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Four friends have 3, 7, 2, and 8 pets. What is the mean number of pets?`,
        options: [r`10`, r`6`, r`20`, r`5`],
        correctAnswer: 3,
        explanation: r`The total is $3 + 7 + 2 + 8 = 20$, and there are 4 friends, so the mean is $20 \div 4 = 5$. Answering 20 forgets to divide, and 10 divides by 2 instead of 4. Answering 6 is the biggest number minus the smallest.`,
      },
      {
        question: r`A soccer team scored 6, 0, 1, 0, and 8 goals in five games. What is the mean number of goals per game?`,
        options: [r`5`, r`15`, r`3`, r`1`],
        correctAnswer: 2,
        explanation: r`The total is 15 goals in 5 games, and $15 \div 5 = 3$. Games with 0 goals still count as games. Answering 5 divides by 3 because it skips the zeros. Answering 15 is the total, and 1 is the middle number in order.`,
      },
      {
        question: r`The mean of 4 numbers is 6. What do the 4 numbers add up to?`,
        options: [r`24`, r`10`, r`2`, r`6`],
        correctAnswer: 0,
        explanation: r`The mean is the total divided by how many numbers there are. Work backward by multiplying: $6 \times 4 = 24$. Answering 10 adds 6 and 4, 2 subtracts them, and 6 gives the mean instead of the total.`,
      },
      {
        question: r`Three kids read a mean of 7 books. The first read 5 books and the second read 6 books. How many books did the third kid read?`,
        options: [r`7`, r`11`, r`10`, r`21`],
        correctAnswer: 2,
        explanation: r`A mean of 7 for 3 kids means a total of $7 \times 3 = 21$ books. The first two read $5 + 6 = 11$, so the third read $21 - 11 = 10$. Answering 21 gives the total, 11 is what the first two read, and 7 is the mean.`,
      },
      {
        question: r`A list of numbers adds up to 54, and its mean is 9. How many numbers are in the list?`,
        options: [r`6`, r`9`, r`63`, r`45`],
        correctAnswer: 0,
        explanation: r`The total divided by the count gives the mean, so the count is $54 \div 9 = 6$. Check: $54 \div 6 = 9$. Answering 45 subtracts 9 from 54, and 63 adds them. Answering 9 repeats the mean.`,
      },
      {
        question: r`Which line of work finds the mean of 12, 15, and 18?`,
        options: [r`$12 + 15 + (18 \div 3)$`, r`$(12 + 15 + 18) \div 3$`, r`$(12 + 15 + 18) \div 2$`, r`$(12 + 18) \div 3 + 15$`],
        correctAnswer: 1,
        explanation: r`Add all three numbers, then divide the whole total by 3, because there are 3 numbers. That gives $45 \div 3 = 15$. Dividing by 2 uses the wrong count. The other two wrong lines divide only part of the total.`,
      },
    ],
  },
  [r`What is another everyday word for the mean?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A group of friends read an average of 4 books each. How was the number 4 found?`,
        options: [r`Add up all the books, then divide by the number of friends`, r`Take the most books read, then subtract the fewest books`, r`List the books in order, then pick the number in the middle`, r`Look at all the counts, then pick the one seen most often`],
        correctAnswer: 0,
        explanation: r`The average is the mean, so you add everything up and divide by how many friends there are. Picking the middle number gives the median. Subtracting the fewest from the most gives the range. Picking the most common number gives the mode.`,
      },
      {
        question: r`A worksheet says, "Find the mean of the temperatures." Which question asks for the same thing?`,
        options: [r`What is the most common temperature?`, r`What is the highest temperature?`, r`What is the average temperature?`, r`What is the middle temperature?`],
        correctAnswer: 2,
        explanation: r`Mean and average are two words for the same number. The middle temperature in order is the median. The highest temperature is the maximum, and the most common one is the mode.`,
      },
    ],
  },
  [r`What is the median of a data set?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A store sold 8, 1, 6, 3, and 4 hats on five days. What is the median number of hats sold?`,
        options: [r`3`, r`6`, r`7`, r`4`],
        correctAnswer: 3,
        explanation: r`Put the numbers in order: 1, 3, 4, 6, 8. The middle one is 4. Answering 6 picks the middle of the list before it was sorted. Answering 3 is one place too low, and 7 is the biggest number minus the smallest.`,
      },
      {
        question: r`Nine runners line up from shortest to tallest. Which runner has the median height?`,
        options: [r`The 5th runner`, r`The 4th runner`, r`The 9th runner`, r`The 6th runner`],
        correctAnswer: 0,
        explanation: r`The median is the one in the middle. The 5th runner has 4 runners on one side and 4 on the other. The 4th runner has only 3 people before and 5 after. The 6th has 5 before and 3 after, and the 9th is the tallest.`,
      },
      {
        question: r`Three bus rides took 15, 40, and 20 minutes. What was the median time?`,
        options: [r`40 minutes`, r`20 minutes`, r`15 minutes`, r`25 minutes`],
        correctAnswer: 1,
        explanation: r`In order the times are 15, 20, 40, so the middle one is 20 minutes. Answering 40 picks the middle of the list before it was sorted. Answering 25 is the mean, since $75 \div 3 = 25$, and 15 is the shortest time.`,
      },
      {
        question: r`A sorted list is 2, 6, 7, 10, 15. The 15 was a typing mistake and is changed to 50. What is the median of the corrected list?`,
        options: [r`10`, r`15`, r`7`, r`50`],
        correctAnswer: 2,
        explanation: r`The new list is 2, 6, 7, 10, 50. It is still in order, and the middle number is still 7. Making the biggest number bigger does not move the middle. Answering 15 finds the mean of the new list, and 10 and 50 are above the middle.`,
      },
      {
        question: r`Seven students have 5, 5, 8, 11, 11, 11, and 12 stickers. What is the median number of stickers?`,
        options: [r`11`, r`9`, r`7`, r`8`],
        correctAnswer: 0,
        explanation: r`The list is in order, and the middle of seven numbers is the 4th one, which is 11. Count every number, even the repeats. Answering 8 stops one place too early. Answering 7 is $12 - 5$, and 9 is the mean, $63 \div 7$.`,
      },
      {
        question: r`The list 1, 4, $n$, 9, 10 is in order from smallest to largest. Its median is 8. What is $n$?`,
        options: [r`6`, r`9`, r`4`, r`8`],
        correctAnswer: 3,
        explanation: r`There are five numbers in order, so the median is the third one, which is $n$. That means $n = 8$. Answering 4 or 9 picks a number next to the middle. Answering 6 is the mean of the other four numbers, $24 \div 4$.`,
      },
    ],
  },
  [r`What is the very first step before you can find a median?`]: {
    kind: 'concept',
    more: [
      {
        question: r`You want to find a median. For which list can you point to the middle number right away, with no other work?`,
        options: [r`10, 12, 5, 3, 8`, r`5, 8, 3, 12, 10`, r`3, 5, 8, 10, 12`, r`12, 3, 10, 5, 8`],
        correctAnswer: 2,
        explanation: r`You can point to the middle only when the numbers are in order, and 3, 5, 8, 10, 12 goes from smallest to largest. The other lists have the same numbers out of order. You would have to sort them before trusting the middle one.`,
      },
      {
        question: r`Five plants are 60, 52, 58, 55, and 61 inches tall. You need the median height. What should you write down first?`,
        options: [r`$61, 60, 58, 52, 55$`, r`$52, 55, 58, 60, 61$`, r`$60 + 52 + 58 + 55 + 61$`, r`$52, 58, 55, 60, 61$`],
        correctAnswer: 1,
        explanation: r`Start by writing the heights from smallest to largest: 52, 55, 58, 60, 61. Two of the wrong lists are only partly sorted: one switches 52 and 55, and the other switches 55 and 58. Adding the heights is the first step for the mean, not the median.`,
      },
    ],
  },
  [r`How do you find the median when the list has an even number of values?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Four movie tickets cost 10, 12, 18, and 30 dollars. What is the median price?`,
        options: [r`12 dollars`, r`30 dollars`, r`18 dollars`, r`15 dollars`],
        correctAnswer: 3,
        explanation: r`The two middle prices are 12 and 18, and $(12 + 18) \div 2 = 15$. Answering 12 or 18 uses only one of them. Answering 30 adds 12 and 18 without dividing by 2.`,
      },
      {
        question: r`A student writes down 9, 1, 3, 7. What is the median of these four numbers?`,
        options: [r`2`, r`5`, r`7`, r`3`],
        correctAnswer: 1,
        explanation: r`Sort first: 1, 3, 7, 9. The two middle numbers are 3 and 7, and $(3 + 7) \div 2 = 5$. Answering 2 averages 1 and 3, the middle of the list before it was sorted. Answering 3 or 7 uses only one of the middle numbers.`,
      },
      {
        question: r`Six classes have 4, 6, 10, 12, 15, and 20 new students. What is the median?`,
        options: [r`11`, r`12`, r`10`, r`22`],
        correctAnswer: 0,
        explanation: r`With six numbers in order, the 3rd and 4th are in the middle: 10 and 12. Their average is $22 \div 2 = 11$. Answering 22 forgets to divide by 2, and 10 and 12 each use only one of the two middle numbers.`,
      },
      {
        question: r`Four pencils are 3, 4, 5, and 8 inches long. What is the median length?`,
        options: [r`5 inches`, r`4.5 inches`, r`4 inches`, r`9 inches`],
        correctAnswer: 1,
        explanation: r`The two middle lengths are 4 and 5, and $(4 + 5) \div 2 = 4.5$. It is fine for a median to be a number that is not in the list. Answering 4 or 5 uses only one middle number, and 9 forgets to divide by 2.`,
      },
      {
        question: r`The list 2, 6, $n$, 13 is in order from smallest to largest. Its median is 8. What is $n$?`,
        options: [r`8`, r`7`, r`12`, r`10`],
        correctAnswer: 3,
        explanation: r`The median is the average of the two middle numbers, 6 and $n$. If $(6 + n) \div 2 = 8$, then $6 + n = 16$ and $n = 10$. Answering 8 copies the median. Answering 7 averages 6 and 8, and 12 would give a median of 9.`,
      },
      {
        question: r`Four friends have 5, 8, 8, and 14 dollars. What is the median amount?`,
        options: [r`4 dollars`, r`16 dollars`, r`8 dollars`, r`9 dollars`],
        correctAnswer: 2,
        explanation: r`The two middle numbers are 8 and 8, and $(8 + 8) \div 2 = 8$. Answering 16 adds them but does not divide by 2. Answering 4 divides a single 8 by 2. Answering 9 is the range, $14 - 5$.`,
      },
    ],
  },
  [r`How do you find the range of a data set?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Five children are holding 5, 12, 3, 9, and 7 balloons. What is the range?`,
        options: [r`2`, r`9`, r`12`, r`15`],
        correctAnswer: 1,
        explanation: r`The most is 12 and the fewest is 3, so the range is $12 - 3 = 9$. Answering 2 compares the first and last numbers, 5 and 7. Answering 15 adds 12 and 3, and 12 is only the biggest number.`,
      },
      {
        question: r`The smallest number in a list is 8, and the range is 14. What is the biggest number?`,
        options: [r`11`, r`6`, r`14`, r`22`],
        correctAnswer: 3,
        explanation: r`The range is biggest minus smallest, so the biggest is the smallest plus the range: $8 + 14 = 22$. Check: $22 - 8 = 14$. Answering 6 subtracts instead of adding, 14 copies the range, and 11 averages 8 and 14.`,
      },
      {
        question: r`The oldest person at a party is 50, and the range of the ages is 20 years. How old is the youngest person?`,
        options: [r`70`, r`20`, r`30`, r`25`],
        correctAnswer: 2,
        explanation: r`Biggest minus smallest is 20, so the smallest is $50 - 20 = 30$. Check: $50 - 30 = 20$. Answering 70 adds the range, which would be older than the oldest person. Answering 20 copies the range, and 25 is half of 50.`,
      },
      {
        question: r`On four winter days the temperature was $-4$, 3, 6, and 1 degrees. What is the range?`,
        options: [r`2 degrees`, r`5 degrees`, r`6 degrees`, r`10 degrees`],
        correctAnswer: 3,
        explanation: r`The highest is 6 and the lowest is $-4$, so the range is $6 - (-4) = 6 + 4 = 10$. Answering 2 does $6 - 4$ and loses the minus sign. Answering 5 skips the $-4$ and uses 1 as the lowest, and 6 is only the highest.`,
      },
      {
        question: r`Four boxes each weigh exactly 7 pounds. What is the range of the weights?`,
        options: [r`28 pounds`, r`0 pounds`, r`1 pound`, r`7 pounds`],
        correctAnswer: 1,
        explanation: r`The biggest weight and the smallest weight are both 7, so the range is $7 - 7 = 0$. Answering 7 gives the weight of one box, which is the mean. Answering 28 adds all four weights, and 1 divides 7 by 7 instead of subtracting.`,
      },
      {
        question: r`A list has the numbers 4, 10, and 15. The number 19 is added to the list. What is the new range?`,
        options: [r`15`, r`19`, r`4`, r`11`],
        correctAnswer: 0,
        explanation: r`Now the biggest number is 19 and the smallest is 4, so the range is $19 - 4 = 15$. Answering 11 is the old range, $15 - 4$. Answering 4 subtracts 15 from 19, and 19 is only the biggest number.`,
      },
    ],
  },
  [r`What does the range tell you about a data set?`]: {
    kind: 'concept',
    more: [
      {
        question: r`You want the list whose numbers are packed the closest together. Which list is it?`,
        options: [r`5, 10, 15, 20`, r`20, 21, 22, 23`, r`1, 2, 3, 30`, r`10, 14, 18, 40`],
        correctAnswer: 1,
        explanation: r`A small range means the numbers are close together. The list 20, 21, 22, 23 has a range of only 3. The others have ranges of 15, 29, and 30. The list 1, 2, 3, 30 starts with close numbers, but the 30 spreads it out.`,
      },
      {
        question: r`The range of a swimmer's race times was 12 seconds last month and 3 seconds this month. What must be true this month?`,
        options: [r`Her times were closer together`, r`Her times were farther apart`, r`Her average time was lower`, r`Her times were all faster`],
        correctAnswer: 0,
        explanation: r`A smaller range means the times were closer together. A bigger range would mean farther apart. The range says nothing about whether she got faster or slower, because it only compares her fastest and slowest times with each other.`,
      },
    ],
  },
  [r`Which of mean, median, and range describe the center, and which describes the spread?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Nia wants two different measures that each describe the center of her test scores. Which pair should she pick?`,
        options: [r`Median and range`, r`Range and highest`, r`Mean and median`, r`Mean and range`],
        correctAnswer: 2,
        explanation: r`The mean and the median both describe the center of the data. Any pair that includes the range has a measure of spread in it, not center. The highest score is only one end of the data.`,
      },
      {
        question: r`A report says the median rent in a town is 900 dollars and the range is 400 dollars. Which statement about these numbers is correct?`,
        options: [r`900 and 400 are both measures of center`, r`900 and 400 are both measures of spread`, r`400 is the center and 900 is the spread`, r`900 is the center and 400 is the spread`],
        correctAnswer: 3,
        explanation: r`A median describes the center, so a typical rent is about 900 dollars. A range describes the spread, so the highest and lowest rents are 400 dollars apart. The wrong answers swap the two ideas or treat both numbers as the same kind of measure.`,
      },
    ],
  },
}
