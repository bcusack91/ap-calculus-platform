import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-central-ideas-details-core-skills`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What does a central idea question ask for?`]: {
    question: r`The garden on Elm Street began as an empty lot full of trash. Neighbors spent one spring clearing it and planting beans, corn and flowers. Now families meet there every weekend to pick food and talk.

What is the main idea of this passage?`,
    options: [
      r`Neighbors planted beans, corn and flowers in the spring.`,
      r`Empty lots in big cities are often covered with trash.`,
      r`Neighbors turned a messy lot into a place families enjoy.`,
      r`Families meet at the garden on weekends to pick food.`,
    ],
    correctAnswer: 2,
    explanation: r`The right answer has to take in all three sentences: the messy lot, the work, and the families who use it now. The choices about planting and about weekend meetings each match only one sentence. The passage talks about one lot, so the choice about lots in big cities is not in the text.`,
  },
  [r`What does a detail question ask for?`]: {
    question: r`The Harbor Cafe opened in 2012 in a building that used to be a bank. The old vault is now a tiny reading room with six chairs. On Fridays, the cafe stays open until midnight for live music.

According to the passage, what is the old vault used for now?`,
    options: [
      r`It is used as a small reading room.`,
      r`It is used as a stage for live music.`,
      r`It is used as a safe to hold money.`,
      r`It is used as the cafe's main kitchen.`,
    ],
    correctAnswer: 0,
    explanation: r`This is a detail question, so find the line about the vault: it "is now a tiny reading room." The live music is in the next sentence and is not tied to the vault. Holding money is a guess from the word "bank," and the kitchen is never mentioned.`,
  },
  [r`How do you tell a central idea question from a detail question?`]: {
    question: r`A passage tells how a small town raised money and saved its old library. Which question about the passage asks for the big point, not one fact?`,
    options: [
      r`According to the text, when was the library built?`,
      r`According to the text, how much money was raised?`,
      r`According to the text, who painted the front door?`,
      r`Which choice best states the main point of the text?`,
    ],
    correctAnswer: 3,
    explanation: r`The words "main point" show that this question wants what the whole passage adds up to. The other three begin with "According to the text" and ask for a date, an amount, or a person. Each of those is one fact to find in one line.`,
  },
  [r`What is the "too small" wrong answer?`]: {
    question: r`The school play almost did not happen. The lead actor got sick, and the lights broke two days before opening night. But the students worked late, fixed everything, and played to a full house.

Which choice is true but too small to be the main idea?`,
    options: [
      r`The students saved the play after big problems.`,
      r`The lights broke two days before opening night.`,
      r`The play was called off after the lights broke.`,
      r`The play won first prize for its fine costumes.`,
    ],
    correctAnswer: 1,
    explanation: r`The broken lights are true, but they are one detail from one sentence. The choice about saving the play covers everything, so it is the main idea itself. The play was not called off, so that choice is backwards, and no prize is mentioned.`,
  },
  [r`What are the three common wrong-answer shapes on these questions?`]: {
    question: r`Gina practiced the piano every day for a year. At first her hands felt clumsy, and she made many mistakes. By spring, she could play three songs from memory.

One choice for the main idea says, "Gina's playing got worse over the year." What is wrong with it?`,
    options: [
      r`It is backwards: it flips what the passage says.`,
      r`It is too small: it covers one true detail only.`,
      r`It is not in the text: her playing never comes up.`,
      r`Nothing is wrong: it states the passage's point.`,
    ],
    correctAnswer: 0,
    explanation: r`The passage shows Gina getting better, from clumsy hands to three songs from memory. Saying she got worse flips that, so the choice is backwards. It is not a true detail, and her playing is the subject of the whole passage, so "too small" and "not in the text" do not fit.`,
  },
  [r`Where in a short passage is the main idea usually stated?`]: {
    question: r`Raccoons are very good at living in cities. They can open trash cans with their paws. They sleep in attics and under porches. They will eat almost anything, from fruit to pizza crusts.

Which sentence states the main idea of the passage?`,
    options: [
      r`They can open trash cans with their paws.`,
      r`They sleep in attics and under porches.`,
      r`They will eat almost anything they find.`,
      r`Raccoons are very good at living in cities.`,
    ],
    correctAnswer: 3,
    explanation: r`The first sentence gives the main idea, and the rest back it up. Opening trash cans, sleeping in attics and eating almost anything are three examples of how raccoons do well in cities. Each example covers only one sentence.`,
  },
  [r`What if the passage says something different from what you already know about the topic?`]: {
    question: r`A passage says, "The desert town of Ralk gets rain almost every afternoon in July." Omar knows that most deserts are dry.

A question asks, "According to the passage, what is July like in Ralk?" Which answer should Omar pick?`,
    options: [
      r`It is dry, as deserts get little rain.`,
      r`It is rainy on almost every afternoon.`,
      r`It is rainy, but only during the night.`,
      r`It is dry until the end of the month.`,
    ],
    correctAnswer: 1,
    explanation: r`The passage says Ralk gets rain almost every afternoon in July, and the passage is what counts. The answer that says deserts are dry comes from what Omar already knew. The passage says afternoon, not night, and it says nothing about a dry spell before the end of the month.`,
  },
  [r`What should you do before looking at the choices on a central idea question?`]: {
    question: r`The Reed family's old van broke down three times in May. Each repair cost more than the last one. In June they sold the van and bought bus passes, and now they save money every month.

Before looking at the choices, a student sums up the point in one sentence. Which sentence is best?`,
    options: [
      r`Their van broke down three times during May.`,
      r`Old vans always cost too much money to keep.`,
      r`Trading the van for bus passes saved them money.`,
      r`The Reeds hope to buy a much better van soon.`,
    ],
    correctAnswer: 2,
    explanation: r`A good sentence of your own covers the whole passage: the costly van, the switch to bus passes and the savings. The three breakdowns are only one detail. The passage is about one van, so "old vans always" says too much, and a plan to buy another van is never mentioned.`,
  },
}
