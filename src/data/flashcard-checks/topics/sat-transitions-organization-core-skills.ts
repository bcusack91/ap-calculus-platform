import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-transitions-organization-core-skills`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What is the first step on a transition question?`]: {
    question: r`Read these sentences: "Owen studied all week. ______, he did poorly on the quiz." Before looking at the choices, which note best sums up how the two sentences connect?`,
    options: [r`The second is a surprise after the first.`, r`The second is an example of the first.`, r`The second is a result of the first.`, r`The second is a summary of the first.`],
    correctAnswer: 0,
    explanation: r`Studying all week should lead to a good score, so a poor score is a surprise, which is a contrast. Doing poorly is not a kind of studying, and studying did not cause it. The second sentence also adds new information, so it is not a summary.`,
  },
  [r`Name three contrast transitions.`]: {
    question: r`Read these sentences: "This jacket looks thin. ______, it keeps me very warm." Which transition fits the blank?`,
    options: [r`Therefore`, r`For example`, r`However`, r`In short`],
    correctAnswer: 2,
    explanation: r`A thin jacket should not keep you very warm, so the second sentence turns in the opposite direction, and "however" signals that. "Therefore" would mean that looking thin makes the jacket warm. The second sentence is not an example or a summary of the first.`,
  },
  [r`Name three cause-and-effect transitions.`]: {
    question: r`Read these sentences: "A flood covered the main road. ______, the school closed for the day." Which transition fits the blank?`,
    options: [r`For instance`, r`Even so`, r`By contrast`, r`As a result`],
    correctAnswer: 3,
    explanation: r`The flood caused the school to close, so a cause-and-effect transition fits. Closing the school is not an example of a flood, so "for instance" fails. "Even so" and "by contrast" signal opposite ideas, but the closing is just what you would expect.`,
  },
  [r`Name three addition transitions.`]: {
    question: r`Read these sentences: "The new library has more computers than the old one. ______, it stays open later." Which transition fits the blank?`,
    options: [r`However`, r`In addition`, r`As a result`, r`For instance`],
    correctAnswer: 1,
    explanation: r`More computers and later hours are two good points about the library, so the second sentence adds more of the same. There is no turn for "however" to signal. Having computers does not cause later hours, and later hours are not an example of computers.`,
  },
  [r`Which transitions introduce a specific case of a general idea?`]: {
    question: r`Read these sentences: "Our town has many places to eat. ______, Main Street alone has six diners." Which transition fits the blank?`,
    options: [r`However`, r`Therefore`, r`For example`, r`By contrast`],
    correctAnswer: 2,
    explanation: r`Six diners on one street is a specific case of the general idea that the town has many places to eat. The two sentences agree, so "however" and "by contrast" are wrong. Having many places to eat in town does not cause Main Street to have six diners, so "therefore" is wrong.`,
  },
  [r`What do conclusion transitions do, and what are three of them?`]: {
    question: r`Read this: "The room was clean. The staff was kind. The food was great. ______, it was a good hotel." Which transition fits the blank?`,
    options: [r`In short`, r`However`, r`For example`, r`Even so`],
    correctAnswer: 0,
    explanation: r`The last sentence sums up the three details before it, so a conclusion transition fits. "However" and "even so" signal a turn, but the details all agree that the hotel was good. "For example" would introduce a detail, not a summary.`,
  },
  [r`What does a transition word do?`]: {
    question: r`Read this: "First, rinse the rice. Next, add two cups of water." What does the word "next" tell the reader?`,
    options: [r`The second step is caused by the first`, r`The second step is the opposite of the first`, r`The second step is an example of the first`, r`The second step follows the first in time`],
    correctAnswer: 3,
    explanation: r`"Next" is a sequence transition, so it gives the order of the steps. A cause would use a phrase like "as a result," and an opposite would use a word like "however." Adding water is a new step, not an example of rinsing.`,
  },
  [r`What clue tells you where a sentence belongs in a paragraph?`]: {
    question: r`You want to add this sentence to a paragraph: "They sold out in an hour." Which sentence should come right before it?`,
    options: [r`The club is planning a bake sale for Friday.`, r`The club baked fifty cupcakes for the sale.`, r`The weather was sunny on the day of the sale.`, r`The club leader opened the sale at noon.`],
    correctAnswer: 1,
    explanation: r`"They" must point back to something that can sell out, and "fifty cupcakes" is the only match. The other sentences name one club, one sale, the weather or one leader. None of them names a group of things for "they" to stand for.`,
  },
}
