import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-reading-comprehension-core-skills`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What three question types cover most SAT reading passages?`]: {
    question: r`A student reads a short passage about a lost dog. The question under it asks, "Which choice best describes how the text is organized?"

What type of question is this?`,
    options: [
      r`A main idea question`,
      r`A support question`,
      r`A word meaning question`,
      r`A structure question`,
    ],
    correctAnswer: 3,
    explanation: r`"How the text is organized" asks about the order and shape of the parts, so this is a structure question. A main idea question would ask for the point of the whole passage. A support question would ask which fact backs up a claim, and no word is being defined here.`,
  },
  [r`What makes an answer choice correct on a main idea question?`]: {
    question: r`Sunny Side School put a bowl of free fruit by the front door. In the first week, students took 90 pieces. By the end of the year, they were taking 300 pieces a week, and the school had added a second bowl.

Which choice states the main idea?`,
    options: [
      r`The free fruit became more and more popular.`,
      r`Students took 90 pieces during the first week.`,
      r`Students grew tired of the fruit over the year.`,
      r`The free fruit helped students get better grades.`,
    ],
    correctAnswer: 0,
    explanation: r`The jump from 90 pieces to 300 and the second bowl all show the fruit getting more popular, so that choice covers every sentence. The 90 pieces are one detail. Students took more fruit, not less, so "grew tired" is backwards, and grades are never mentioned.`,
  },
  [r`What does a structure question ask about?`]: {
    question: r`The only road into Glen Falls kept flooding. Drivers had to take a long way around, and some were late for work. Last year, crews raised the road by six feet, and it has stayed dry ever since.

Which choice best describes the structure of the passage?`,
    options: [
      r`It states a belief and then shows it is false.`,
      r`It compares two roads and then picks the best.`,
      r`It shows a problem and then how it was fixed.`,
      r`It gives a rule and then lists a few examples.`,
    ],
    correctAnswer: 2,
    explanation: r`The first part describes a problem, the flooded road, and the last sentence gives the fix. No one's belief is shown to be false. Only one road is discussed, so nothing is compared, and there is no rule with examples.`,
  },
  [r`How do you spot the structure of a short passage quickly?`]: {
    question: r`Most people think a bigger backpack is better for a hike. But a large pack tempts hikers to carry too much, and they get tired quickly.

Which word tells you the passage is about to go against what most people think?`,
    options: [
      r`Most`,
      r`But`,
      r`better`,
      r`quickly`,
    ],
    correctAnswer: 1,
    explanation: r`"But" is the turn word. It comes right after the common belief and warns you that the next part will go against it. "Most" and "better" are part of the belief itself, and "quickly" only tells how fast hikers get tired.`,
  },
  [r`What is the first step on a support question?`]: {
    question: r`Coach Reyes claims that stretching before practice helps her players avoid getting hurt. She has coached soccer for nine years.

Which finding best supports her claim?`,
    options: [
      r`Players who stretched enjoyed practice more.`,
      r`Stretching has been popular for many years.`,
      r`Players who ran a lot were often very tired.`,
      r`Players who stretched were hurt half as often.`,
    ],
    correctAnswer: 3,
    explanation: r`The claim is about stretching and getting hurt, so the support must be about both. Only the finding that stretching players were hurt half as often does that. Enjoying practice, how popular stretching is, and being tired are about other things.`,
  },
  [r`What is a "too big" wrong answer?`]: {
    question: r`In a survey at Lakeview High, 60 of 100 students said they like to study in the library, and 40 said they do not. Some of the 60 said they like how quiet it is.

Which choice is wrong because it goes further than the passage does?`,
    options: [
      r`Some students like a quiet study place.`,
      r`Over half of those asked like to study there.`,
      r`All students study best in a library.`,
      r`Not all of those asked like to study there.`,
    ],
    correctAnswer: 2,
    explanation: r`The survey asked 100 students at one school, and 60 of them like to study in the library. "All students" goes far past that, and liking a place is not the same as studying best there. The other three match the numbers and the comments in the passage.`,
  },
  [r`What do therefore, so, and as a result signal in a passage?`]: {
    question: r`A warm wind had blown over the lake for three days. By Friday, the ice was thin and full of cracks. Therefore, ______.

Which ending fits best after "Therefore"?`,
    options: [
      r`the town called off its skating party`,
      r`the lake is one mile from the school`,
      r`the skating party is held every year`,
      r`the wind made a loud noise at night`,
    ],
    correctAnswer: 0,
    explanation: r`"Therefore" means a conclusion is coming from what was just said. Thin, cracked ice is a good reason to call off a skating party. Where the lake is, how often the party is held and how the wind sounded do not follow from the thin ice.`,
  },
  [r`How many times should you read a short SAT passage?`]: {
    question: r`Owen has one short passage with one question under it. He wants to use his time well.

Which plan is best?`,
    options: [
      r`Read the passage three times, then the question.`,
      r`Read the question, then the whole passage once.`,
      r`Read the choices, then hunt for matching words.`,
      r`Read the first line only, then pick an answer.`,
    ],
    correctAnswer: 1,
    explanation: r`Reading the question first tells Owen what to look for, and one full read at a normal pace is enough for a short passage. Three reads use up time. Hunting for matching words or stopping after one line means he never sees what the whole passage says.`,
  },
}
