import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-effective-language-use-core-skills`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What does a rhetorical synthesis question give you?`]: {
    question: r`A question gives you a student's notes about a skate park. Then it says, "The student wants to tell readers how much the park cost." What is your job?`,
    options: [r`Pick the sentence that fixes the grammar of the notes`, r`Pick the sentence that uses every one of the notes`, r`Pick the sentence that uses the notes to give the cost`, r`Pick the sentence that tells why skating is popular`],
    correctAnswer: 2,
    explanation: r`This kind of question gives notes plus a goal, and here the goal is to tell readers the cost. You are not asked to fix the notes or to use all of them. Why skating is popular is a different topic from the cost.`,
  },
  [r`How do you answer a rhetorical synthesis question?`]: {
    question: r`Notes: "Max weighs 70 pounds. Bella weighs 12 pounds. Both dogs are five years old." Goal: compare the dogs' weights. Which true choice should you cross out because it misses the goal?`,
    options: [r`Max weighs 58 pounds more than Bella.`, r`Max and Bella are both five years old.`, r`Bella weighs much less than Max does.`, r`At 70 pounds, Max is heavier than Bella.`],
    correctAnswer: 1,
    explanation: r`The goal is to compare weights, and the sentence about age never mentions weight. It is true, but it still misses the goal. The other three sentences all compare how much the dogs weigh, and they match the notes.`,
  },
  [r`How do you choose the most precise word for a blank?`]: {
    question: r`Read this sentence: "The puppy was so ______ after the long hike that it fell asleep in its food bowl." Which word fits best?`,
    options: [r`curious`, r`playful`, r`frightened`, r`exhausted`],
    correctAnswer: 3,
    explanation: r`The long hike and falling asleep are clues that the puppy was very tired, and "exhausted" means very tired. A curious or playful puppy would be awake and busy. Nothing in the sentence is scary, so "frightened" has no clue to support it.`,
  },
  [r`How do you shorten "due to the fact that"?`]: {
    question: r`Read this sentence: "The picnic was moved inside due to the fact that it rained." Which version is shorter and keeps the same meaning?`,
    options: [r`The picnic was moved inside because it rained.`, r`The picnic was moved inside before it rained.`, r`The picnic was moved inside, but it rained.`, r`The picnic was moved inside until it rained.`],
    correctAnswer: 0,
    explanation: r`"Due to the fact that" gives a reason, and "because" does the same job in one word. "Before" and "until" tell about time instead of a reason. "But" signals a contrast, so it changes the meaning.`,
  },
  [r`What does "most logical and precise word" mean in a words-in-context question?`]: {
    question: r`Read this: "Ice had started to form on top of the lake. The water was ______." Which word is the most precise match for the first sentence?`,
    options: [r`chilly`, r`freezing`, r`cool`, r`unpleasant`],
    correctAnswer: 1,
    explanation: r`Ice forms only when water is as cold as it can get before turning solid, and "freezing" says exactly that. "Chilly" and "cool" share the general idea of cold but are too weak for water with ice on it. "Unpleasant" does not say anything about temperature.`,
  },
  [r`How do you shorten "made a decision" or "did a review of"?`]: {
    question: r`Read this sentence: "The coach gave an explanation of the new rule." Which version keeps the same meaning and uses the fewest words?`,
    options: [r`The coach questioned the new rule.`, r`The coach did some explaining of the new rule.`, r`The coach explained the new rule.`, r`The coach made the new rule.`],
    correctAnswer: 2,
    explanation: r`"Gave an explanation of" hides the verb "explained," and using that one verb says the same thing in fewer words. "Questioned" and "made" change what the coach did. "Did some explaining of" is still a long phrase built around a hidden verb.`,
  },
  [r`On a notes question, what decides the right answer?`]: {
    question: r`Notes: "Lena Ortiz painted the mural. It is on the post office wall. She finished it in 2019." Goal: tell readers who painted the mural and where it is. Which sentence should you pick?`,
    options: [r`Lena Ortiz finished painting the mural in 2019.`, r`The mural on the post office wall was done in 2019.`, r`The post office has a wall with a mural painted on it.`, r`Lena Ortiz painted the mural on the post office wall.`],
    correctAnswer: 3,
    explanation: r`The goal has two parts, who and where, and the right sentence gives both: Lena Ortiz and the post office wall. The sentence about Ortiz finishing in 2019 leaves out where. The other two give the place but never name the painter.`,
  },
  [r`What are the three steps for a notes question?`]: {
    question: r`Read this goal: "The student wants to compare the prices of two phones and say which battery lasts longer." Which list shows the parts you need to look for?`,
    options: [r`A price comparison, and the longer-lasting battery`, r`A price comparison, and the better-looking phone`, r`The price of one phone, and how its battery works`, r`The longer-lasting battery, and where to buy it`],
    correctAnswer: 0,
    explanation: r`Noting each part of the goal gives two things to look for: a comparison of the prices and the battery that lasts longer. The goal never mentions looks, how a battery works or where to buy a phone. The price of one phone alone is not a comparison.`,
  },
}
