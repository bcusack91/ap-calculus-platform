import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-vocabulary-context-core-skills`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Why should you cover the answer choices before reading the paragraph?`]: {
    question: r`Nico looks at the choices first and likes the word "heroic." He reads the paragraph hoping that "heroic" will fit, but the paragraph is about a man who keeps losing his keys.

What would have helped Nico most?`,
    options: [
      r`picking the longest word from the four choices`,
      r`reading the four choices again before he began`,
      r`covering the choices until he had his own word`,
      r`using the choices to guess what the topic was`,
    ],
    correctAnswer: 2,
    explanation: r`Nico got pulled off track because he saw a word he liked before he knew what the blank needed. If he covers the choices, reads, and thinks of his own word, "heroic" cannot mislead him. Spending more time with the choices first is the same mistake, and a word's length tells him nothing.`,
  },
  [r`What should you do if you do not know some of the words in the choices?`]: {
    question: r`The puppy was so ______ after its long walk that it fell asleep next to its food bowl.

The choices are "weary," "noisy," "playful" and "speedy." Ty does not know "weary," but he is sure the other three do not fit. What should he do?`,
    options: [
      r`Pick "weary," since the others do not fit.`,
      r`Skip it, since he cannot define "weary."`,
      r`Pick "speedy," since he knows that word.`,
      r`Pick "playful," since puppies like to play.`,
    ],
    correctAnswer: 0,
    explanation: r`If three choices are wrong, the one left must be right, even if you have never seen it. "Weary" means tired, which fits a puppy that falls asleep. "Speedy" and "playful" are words he knows, but they do not fit a sleepy puppy, and skipping gives up a point he can get.`,
  },
  [r`What is a "vocabulary in context" question asking you to do?`]: {
    question: r`The store was ______ on Saturday. Every aisle was packed with shoppers, and the line to pay went all the way to the door.

Which word belongs in the blank?`,
    options: [
      r`cheap`,
      r`quiet`,
      r`empty`,
      r`crowded`,
    ],
    correctAnswer: 3,
    explanation: r`The next sentence tells you what the blank means: packed aisles and a long line. That is "crowded." "Quiet" and "empty" do not fit a store full of shoppers, and the paragraph says nothing about prices, so "cheap" has no support.`,
  },
  [r`What are the three steps for a vocab-in-context question?`]: {
    question: r`The hikers were ______ by the end of the day. They could barely lift their feet, and two of them fell asleep at dinner.

Mei has found the clue: "They could barely lift their feet." What should she do next?`,
    options: [
      r`Pick the first choice that she knows.`,
      r`Think of her own word, such as "tired."`,
      r`Try every choice in the blank at once.`,
      r`Look for a new clue in the next passage.`,
    ],
    correctAnswer: 1,
    explanation: r`The steps are: find the clue, say the answer in your own words, then match a choice. Mei has the clue, so now she needs her own word, and "tired" fits it. Going to the choices now skips a step, and another passage cannot tell her about this blank.`,
  },
  [r`What is the "plus or minus" shortcut?`]: {
    question: r`The reviewer was ______ by the film. She called it dull, silly and far too long.

Before looking at the choices, what kind of word does the blank need?`,
    options: [
      r`a negative word, since she did not like the film`,
      r`a positive word, since she had fun at the film`,
      r`a positive word, since long films are popular`,
      r`a neutral word, since she gives no opinion of it`,
    ],
    correctAnswer: 0,
    explanation: r`"Dull, silly and far too long" are all complaints, so the blank needs a minus word such as "bored." She did not have fun, so a plus word cannot work. Whether long films are popular is not in the passage, and she does give an opinion.`,
  },
  [r`What do the words but, however, although, and yet tell you?`]: {
    question: r`The restaurant looks plain from the street, but inside it is ______.

Which word fits the turn in this sentence?`,
    options: [
      r`simple`,
      r`ordinary`,
      r`boring`,
      r`fancy`,
    ],
    correctAnswer: 3,
    explanation: r`"But" tells you the second half goes the opposite way from "plain." The opposite of plain is "fancy." "Simple," "ordinary" and "boring" all go in the same direction as "plain," so they ignore the turn.`,
  },
  [r`What do the words because, since, in fact, and for example tell you?`]: {
    question: r`Dee is a ______ driver. In fact, she has not had a single ticket or accident in thirty years.

Which word belongs in the blank?`,
    options: [
      r`reckless`,
      r`terrible`,
      r`careful`,
      r`distracted`,
    ],
    correctAnswer: 2,
    explanation: r`"In fact" tells you the second sentence goes the same way as the first and backs it up. Thirty years with no tickets or accidents backs up "careful." "Reckless," "terrible" and "distracted" would all need a turn word such as "but."`,
  },
  [r`What is the "clue" in a vocab-in-context question, and where is it usually found?`]: {
    question: r`The twins are complete ______: one loves crowds and loud music, while the other likes quiet rooms and books.

Where is the clue that explains the blank?`,
    options: [
      r`in the first two words`,
      r`in the part after the colon`,
      r`in the length of the blank`,
      r`in the word just before it`,
    ],
    correctAnswer: 1,
    explanation: r`A colon often means an explanation is coming. The part after it shows that the twins like very different things, so the blank means something like "opposites." "The twins" and "complete" do not tell you how the two compare, and the length of a blank never gives the meaning.`,
  },
}
