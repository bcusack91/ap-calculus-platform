import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-command-evidence-core-skills`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What does it mean for evidence to be "relevant"?`]: {
    question: r`An office building put in a new elevator last month. The manager claims that the new elevator is faster than the old one.

Which fact is relevant to the manager's claim?`,
    options: [
      r`The new one has bright lights and tall mirrors.`,
      r`The new one gets to floor ten in half the time.`,
      r`The old one was put in more than 40 years ago.`,
      r`The old one was painted gray on the inside.`,
    ],
    correctAnswer: 1,
    explanation: r`The claim is about speed, so relevant evidence must be about speed. Reaching floor ten in half the time is. The lights, the paint and the age of the old elevator may all be true, but none of them tells you which elevator is faster.`,
  },
  [r`What is the first step when you see "Which choice best supports the claim?"`]: {
    question: r`Kim's school started a homework club in October. The club meets in the gym. Kim says the club helps students turn in their work on time.

A question asks, "Which choice best supports Kim's claim?" What should a student underline first?`,
    options: [
      r`The club meets in the gym at Kim's school.`,
      r`The club started at the school in October.`,
      r`The club helps students turn in work on time.`,
      r`The club is for homework, and Kim goes to it.`,
    ],
    correctAnswer: 2,
    explanation: r`The first step is to find the claim. Kim's claim is the thing she says is true and needs to back up: the club helps students turn in work on time. Where the club meets and when it started are background facts, and the passage never says Kim goes to the club.`,
  },
  [r`What kinds of evidence are considered strong?`]: {
    question: r`A company claims that its new shoes help people run faster.

Which piece of evidence is the strongest?`,
    options: [
      r`In a timed test, 45 of 50 runners ran faster in them.`,
      r`One runner said the shoes made her feel much faster.`,
      r`The company is very proud of how fast the shoes look.`,
      r`Everyone knows that good shoes are important to have.`,
    ],
    correctAnswer: 0,
    explanation: r`Strong evidence is something another person could check, and a timed test of 50 runners gives real results. One runner's feeling, the company's pride and "everyone knows" cannot be checked. None of them measures how fast anyone ran.`,
  },
  [r`What kinds of evidence are considered weak?`]: {
    question: r`A city claims that its new bus line saves riders time.

Which piece of evidence is the weakest?`,
    options: [
      r`Timed trips on the line fell from 40 to 28 minutes.`,
      r`Of 500 riders asked, 410 now get to work sooner.`,
      r`Records show buses now arrive nine minutes sooner.`,
      r`Riding the bus just feels like a better way to go.`,
    ],
    correctAnswer: 3,
    explanation: r`"Just feels like" is a general feeling, and there is nothing in it to check. The timed trips, the count of 500 riders and the arrival records can all be checked. They are also about time, just like the claim.`,
  },
  [r`What should you read first when a question includes a graph or table?`]: {
    question: r`A bar graph is titled "Water Used in May." The axis on the side is labeled "Hundreds of gallons." The bar for the Diaz family goes up to 4.

How much water did the Diaz family use in May?`,
    options: [
      r`4 gallons`,
      r`400 gallons`,
      r`40 gallons`,
      r`4,000 gallons`,
    ],
    correctAnswer: 1,
    explanation: r`The label says the numbers are in hundreds of gallons, so 4 means 4 hundreds, or 400 gallons. Reading "4 gallons" skips the label. "40 gallons" and "4,000 gallons" would be right for tens or thousands, which is not what the label says.`,
  },
  [r`What is a counterexample?`]: {
    question: r`Someone claims, "Every student who eats at school buys a hot lunch."

Which fact is a counterexample to this claim?`,
    options: [
      r`Maya eats at school and buys a hot lunch.`,
      r`The school serves hot lunch in the gym.`,
      r`Sam eats at school but brings a sandwich.`,
      r`The school sells about 200 hot lunches.`,
    ],
    correctAnswer: 2,
    explanation: r`A counterexample works against the claim. Sam eats at school and does not buy a hot lunch, so "every student" cannot be true. Maya fits the claim. Where hot lunch is served and how many are sold do not show a student who breaks the rule.`,
  },
  [r`What are the three common wrong-answer shapes on evidence questions?`]: {
    question: r`Claim: A daily walk helps older adults sleep better.

A student is checking this choice as support: "Older adults who walked every day slept worse than before." What is wrong with it?`,
    options: [
      r`It is backwards: it argues against the claim.`,
      r`It is off topic: it is not about sleep at all.`,
      r`It is too vague: it does not say what changed.`,
      r`Nothing is wrong: it gives support to the claim.`,
    ],
    correctAnswer: 0,
    explanation: r`The claim says walking helps sleep, and the choice says people who walked slept worse. That works against the claim, so it is backwards. It is about walking and sleep, so it is on topic, and "slept worse" says clearly what changed.`,
  },
  [r`What is a claim, and what is evidence?`]: {
    question: r`The town pool should stay open in September. Last September, 22 days were warmer than 80 degrees. On those days, the beach was full of swimmers.

Which choice is the claim in this passage?`,
    options: [
      r`The beach was full of swimmers last year.`,
      r`Last September had many very warm days.`,
      r`The pool was closed for part of last year.`,
      r`The pool should stay open in September.`,
    ],
    correctAnswer: 3,
    explanation: r`The claim is what the writer wants you to accept: the pool should stay open. The warm days and the full beach are facts that back it up, so they are evidence. The passage does not say when the pool was closed last year.`,
  },
}
