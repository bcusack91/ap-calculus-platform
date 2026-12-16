import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for `sat-effective-language-use-core-skills`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What does a rhetorical synthesis question give you?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A question shows a student's notes and the student's goal. Which of these lines is the goal?`,
        options: [r`The student wants to explain why the bridge closed.`, r`The old bridge was closed for repairs in the spring.`, r`The old bridge was built across the river in 1962.`, r`The old bridge carries about 900 cars on most days.`],
        correctAnswer: 0,
        explanation: r`The goal says what the student wants the sentence to do, so it is the line about explaining why the bridge closed. The other three lines are facts about the bridge. Facts like these are the notes that you choose from.`,
      },
      {
        question: r`Notes: "Rita's Bakery opened in 1998. Its best seller is banana bread." Goal: tell readers what the bakery sells the most of. Which sentence should you pick?`,
        options: [r`Rita's Bakery first opened its doors in 1998.`, r`Banana bread is the best seller at Rita's Bakery.`, r`Banana bread was first sold by Rita in 1998.`, r`Rita's Bakery has sold bread for many years.`],
        correctAnswer: 1,
        explanation: r`The goal asks for the item that sells the most, and the notes say that is banana bread. The opening year is true but misses the goal. The notes never say when banana bread was first sold, and "sold bread for many years" does not name the top item.`,
      },
    ],
  },
  [r`How do you answer a rhetorical synthesis question?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Notes: "The Blue Trail is 3 miles long. The Red Trail is 5 miles long. Both trails pass a waterfall." Goal: tell readers one way the trails are alike. Which sentence should you pick?`,
        options: [r`The Red Trail is 2 miles longer than the Blue Trail.`, r`Both the Blue Trail and the Red Trail are 5 miles long.`, r`The Blue Trail is 3 miles long and passes a waterfall.`, r`Both the Blue Trail and the Red Trail pass a waterfall.`],
        correctAnswer: 3,
        explanation: r`The goal asks for something the trails share, and the notes say both pass a waterfall. The sentence about 2 extra miles gives a difference. "Both are 5 miles long" gets a fact wrong, and "3 miles long and passes a waterfall" talks about only one trail.`,
      },
      {
        question: r`Two choices are left, and both meet the goal. One of them says that a museum has 200 paintings, but the notes say 120. What should you do?`,
        options: [r`Pick this one, because it still meets the stated goal`, r`Pick this one, because a bigger number sounds better`, r`Pick the other one, because this one gets a fact wrong`, r`Pick a crossed-out one, because both of these are wrong`],
        correctAnswer: 2,
        explanation: r`The right answer must meet the goal and also use the notes accurately, so the choice with the wrong number is out. Meeting the goal is not enough if a fact is wrong. The crossed-out choices already missed the goal, and the other remaining choice has no problem.`,
      },
    ],
  },
  [r`How do you choose the most precise word for a blank?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Ava reads, "The old bridge looked ______, so nobody wanted to walk on it." She predicts the words "not safe." Which choice is closest to her prediction?`,
        options: [r`unstable`, r`ancient`, r`crowded`, r`familiar`],
        correctAnswer: 0,
        explanation: r`"Unstable" means likely to fall or move, which matches "not safe." "Ancient" only repeats that the bridge is old. "Crowded" means full of people, and "familiar" means well known, so neither one matches the prediction.`,
      },
      {
        question: r`Marcus predicts the word "quiet" for a blank and picks "silent" from the choices. What should he do last?`,
        options: [r`Check if "silent" is the longest of the choices`, r`Reread the sentence with "silent" in the blank`, r`Change "silent" to the hardest word in the list`, r`Count how many times "silent" is in the passage`],
        correctAnswer: 1,
        explanation: r`The last step is to reread the sentence with the chosen word to make sure it makes sense. The length of a word and how hard it is do not show whether it fits. Counting how often the word appears does not help either.`,
      },
    ],
  },
  [r`How do you shorten "due to the fact that"?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Read this sentence: "Due to the fact that the elevator was broken, we took the stairs." Which one word can replace the first five words and keep the same meaning?`,
        options: [r`Although`, r`Unless`, r`Because`, r`Until`],
        correctAnswer: 2,
        explanation: r`The broken elevator is the reason for taking the stairs, and "because" gives a reason in one word. "Although" signals a contrast. "Unless" sets a condition, and "until" tells how long something lasts.`,
      },
      {
        question: r`Which of these sentences uses more words than it needs?`,
        options: [r`It was late, so we left the party early.`, r`We left the party because it was so late.`, r`Since it was so late, we left the party.`, r`We left due to the fact that it was late.`],
        correctAnswer: 3,
        explanation: r`"Due to the fact that" takes five words to do the job of "because," so that sentence can be trimmed to "We left because it was late." The others already give the reason with one short word: "so," "because" or "since."`,
      },
    ],
  },
  [r`What does "most logical and precise word" mean in a words-in-context question?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text says that Ana read each page twice and checked every fact. One student calls her reading "good." Why is "careful" a more precise word?`,
        options: [r`It says exactly how Ana read the pages`, r`It has more letters than the word "good"`, r`It says how much Ana liked the pages`, r`It can be used to praise more people`],
        correctAnswer: 0,
        explanation: r`Reading twice and checking facts shows care, so "careful" matches the exact meaning of the text. "Good" gives only a general idea. Having more letters does not make a word precise, and the text never says whether Ana liked the pages.`,
      },
      {
        question: r`Read this: "Tickets to the show cost only two dollars, so every family could pay for them. The tickets were ______." Which word is the most precise match?`,
        options: [r`popular`, r`pleasant`, r`expensive`, r`affordable`],
        correctAnswer: 3,
        explanation: r`"Affordable" means low enough in price to pay for, which is exactly what the first sentence describes. "Popular" would need a clue about many people wanting tickets. "Pleasant" says nothing about price, and "expensive" is the opposite.`,
      },
    ],
  },
  [r`How do you shorten "made a decision" or "did a review of"?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Read this sentence: "We had a discussion about the trip." Which one word can replace "had a discussion about" and keep the meaning?`,
        options: [r`discussing`, r`discussed`, r`discussion`, r`dismissed`],
        correctAnswer: 1,
        explanation: r`Turning the phrase back into one verb gives "We discussed the trip." "We discussing the trip" and "We discussion the trip" are not correct sentences. "Dismissed" is a real verb, but it means something different.`,
      },
      {
        question: r`One of these sentences hides its real verb inside a longer phrase. Which sentence is it?`,
        options: [r`Tara made a suggestion about the menu.`, r`Tara suggested a new menu to the cook.`, r`Tara changed the menu for the party.`, r`Tara ordered soup from the lunch menu.`],
        correctAnswer: 0,
        explanation: r`"Made a suggestion" hides the verb "suggested," so the sentence could start "Tara suggested." The other three sentences already use one direct verb: "suggested," "changed" and "ordered."`,
      },
    ],
  },
  [r`On a notes question, what decides the right answer?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Notes: "The Lantern Fair is held every October. It raises money for the fire station." Goal: name the fair and tell why it is held. Why is this choice wrong? "The Lantern Fair is held every October."`,
        options: [r`It leaves out the name of the fair`, r`It gives a fact that is not in the notes`, r`It leaves out why the fair is held`, r`It gives the wrong month for the fair`],
        correctAnswer: 2,
        explanation: r`The goal has two parts, and this choice covers only the name. It never says that the fair raises money for the fire station. The fact about October is true and comes straight from the notes, so accuracy is not the problem.`,
      },
      {
        question: r`A goal has two parts. One choice is true and well written, but it covers only one part. Should you pick it?`,
        options: [r`Yes, because every fact in the choice is true`, r`No, because it must cover both parts of the goal`, r`Yes, because covering one part is good enough`, r`No, because a well-written choice is a trick`],
        correctAnswer: 1,
        explanation: r`The stated goal decides the answer, so the right choice must cover every part of it. Being true is not enough when part of the goal is missing. Good writing is not a trick, and it is not the reason to cross this choice out.`,
      },
    ],
  },
  [r`What are the three steps for a notes question?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Jay read the goal, saw that the first choice was true, and picked it right away. Which step did he skip?`,
        options: [r`Checking the spelling of each word in the notes`, r`Counting how many of the notes each choice uses`, r`Putting the notes in order from first to last`, r`Checking the choice against each part of the goal`],
        correctAnswer: 3,
        explanation: r`After reading the goal, Jay should check each choice against every part of it and cross out any that miss a part. A choice can be true and still miss the goal. Checking spelling, counting notes and putting notes in order are not steps for this kind of question.`,
      },
      {
        question: r`Goal: name the animal and tell what it eats. You check each choice against both parts. Which one should you keep?`,
        options: [r`The koala sleeps for most of the day in trees.`, r`This animal eats the leaves of only a few trees.`, r`The koala eats the leaves of eucalyptus trees.`, r`The koala lives in the forests of Australia.`],
        correctAnswer: 2,
        explanation: r`The sentence to keep names the animal, the koala, and tells what it eats, eucalyptus leaves. The sentences about sleeping and about Australia name the animal but not its food. The sentence that starts "This animal" tells about food but never names the animal.`,
      },
    ],
  },
}
