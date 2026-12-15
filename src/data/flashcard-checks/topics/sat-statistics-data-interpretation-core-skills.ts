import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-statistics-data-interpretation-core-skills`: one per card,
 * keyed by the card's exact front text. Each asks the student to use the card's
 * idea in a new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`How do you find the mean of a list of numbers?`]: {
    question: r`Rita's three quiz scores are 5, 9, and 10. What is the mean of her scores?`,
    options: [r`24`, r`9`, r`5`, r`8`],
    correctAnswer: 3,
    explanation: r`Add the scores: $5 + 9 + 10 = 24$. Then divide by 3 scores: $24 \div 3 = 8$. Answering 24 stops at the total. Answering 9 picks the middle score, and 5 is the biggest score minus the smallest.`,
  },
  [r`What is another everyday word for the mean?`]: {
    question: r`A coach says, "We average 62 points a game." Which measure is the coach talking about?`,
    options: [r`The mean`, r`The mode`, r`The range`, r`The median`],
    correctAnswer: 0,
    explanation: r`Average is the everyday word for the mean: add up all the points and divide by the number of games. The median is the middle score in order. The range is the highest minus the lowest, and the mode is the score that comes up most often.`,
  },
  [r`What is the median of a data set?`]: {
    question: r`Five cousins are 3, 5, 9, 12, and 14 years old. What is the median age?`,
    options: [r`12`, r`9`, r`5`, r`11`],
    correctAnswer: 1,
    explanation: r`The ages are already in order, and the middle one of the five is 9, with two ages on each side. Answering 5 or 12 picks a number next to the middle. Answering 11 is the oldest age minus the youngest.`,
  },
  [r`What is the very first step before you can find a median?`]: {
    question: r`Tom looks at the list 9, 2, 7, 4, 5 and says the median is 7 because it is in the middle. What did he forget to do?`,
    options: [r`Add the numbers together`, r`Subtract the 2 from the 9`, r`Put the numbers in order`, r`Divide the total by five`],
    correctAnswer: 2,
    explanation: r`You must sort the list before you look for the middle. In order it is 2, 4, 5, 7, 9, so the median is 5, not 7. Adding and dividing would give the mean. Subtracting the smallest from the biggest would give the range.`,
  },
  [r`How do you find the median when the list has an even number of values?`]: {
    question: r`Four dogs weigh 2, 5, 9, and 11 pounds. What is the median weight, in pounds?`,
    options: [r`7`, r`5`, r`9`, r`14`],
    correctAnswer: 0,
    explanation: r`The list is in order and the two middle numbers are 5 and 9. Their average is $(5 + 9) \div 2 = 7$. Answering 5 or 9 uses only one of the middle numbers. Answering 14 adds them but forgets to divide by 2.`,
  },
  [r`How do you find the range of a data set?`]: {
    question: r`The high temperatures on four days were 71, 64, 80, and 68 degrees. What is the range?`,
    options: [r`3 degrees`, r`9 degrees`, r`16 degrees`, r`80 degrees`],
    correctAnswer: 2,
    explanation: r`The biggest number is 80 and the smallest is 64, and $80 - 64 = 16$. Answering 3 subtracts the last number in the list from the first. Answering 9 subtracts 71 from 80, and 80 forgets to subtract at all.`,
  },
  [r`What does the range tell you about a data set?`]: {
    question: r`Wait times at Store A have a range of 2 minutes. Wait times at Store B have a range of 15 minutes. What do you know for sure?`,
    options: [r`Store A's wait times are always longer`, r`Store B's wait times are always longer`, r`Store A's wait times are more spread out`, r`Store B's wait times are more spread out`],
    correctAnswer: 3,
    explanation: r`The range tells how spread out the numbers are, and 15 is a bigger range than 2, so Store B's times are more spread out. The range does not tell you which store is slower. Store A could have waits of 30 to 32 minutes, or of 1 to 3 minutes.`,
  },
  [r`Which of mean, median, and range describe the center, and which describes the spread?`]: {
    question: r`Jay wants one number that shows how far apart his bowling scores are. Which measure should he use?`,
    options: [r`Mean`, r`Range`, r`Median`, r`Average`],
    correctAnswer: 1,
    explanation: r`The range measures spread, which is how far apart the numbers are. The mean and the median each describe the center, or a typical score. Average is just another word for the mean.`,
  },
}
