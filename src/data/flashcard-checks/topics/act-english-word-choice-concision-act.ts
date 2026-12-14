import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-english-word-choice-concision-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`All four choices say the same thing, some in more words and some in fewer. What is being tested, and which choice wins?`]: {
    question: r`Which version of the sentence is the most concise while keeping its full meaning?`,
    options: [
      r`At the shelter, volunteers walk each dog twice a day.`,
      r`At the shelter, volunteers take each dog for a walk two times a day.`,
      r`At the shelter, volunteers walk each of the dogs two times daily, twice a day.`,
      r`At the shelter, volunteers walk each dog twice.`,
    ],
    correctAnswer: 0,
    explanation: r`"Walk each dog twice a day" says the whole idea once, in the fewest words. "Take each dog for a walk two times a day" stretches the verb into more words, and "two times daily, twice a day" says the same thing twice. "Walk each dog twice" is shorter but drops "a day," so it no longer keeps the meaning.`,
  },
  [r`'returned back', 'first began', 'an annual event each year': what error do these share, and how do you fix it?`]: {
    question: r`Which version of the sentence contains no redundancy?`,
    options: [
      r`The two trains collided together just outside the station.`,
      r`The two trains collided just outside the station.`,
      r`The two trains crashed and collided just outside the station.`,
      r`The two trains collided with each other together near the station.`,
    ],
    correctAnswer: 1,
    explanation: r`"Collided" already means that two things struck each other, so it needs no helper. "Collided together" and "with each other together" repeat that idea, and "crashed and collided" uses two verbs for one action. The version with "collided" alone says it once.`,
  },
  [r`'The barn was built in 1902. [More than a century old, the] building still shelters forty cows.' Why is 'The' the best choice?`]: {
    question: r`The vote on the new park was held on March 3.

Which version of the next sentence avoids repeating information the reader already has?`,
    options: [
      r`On that day in early March, the council approved the new park by a wide margin.`,
      r`On March 3, the council approved the new park by a wide margin.`,
      r`The council approved the new park by a wide margin.`,
      r`On the third, the council approved the new park by a wide margin.`,
    ],
    correctAnswer: 2,
    explanation: r`The first sentence already gives the date of the vote, so the next sentence does not need it again. "On March 3," "On the third," and "On that day in early March" each restate the date in different words. Beginning with "The council" keeps every fact without the repeat.`,
  },
  [r`Give the concise form of 'due to the fact that', 'in order to', 'at this point in time', 'has the ability to' and 'the reason is because'.`]: {
    question: r`Which version of the sentence is the most concise?`,
    options: [
      r`In order to save water, the park waters its lawns only at night.`,
      r`For the purpose of saving water, the park waters its lawns only at night.`,
      r`So as to be able to save water, the park waters its lawns only at night.`,
      r`To save water, the park waters its lawns only at night.`,
    ],
    correctAnswer: 3,
    explanation: r`"To" does the job of "in order to" in one word, and the sentence keeps its full meaning. "For the purpose of saving" and "So as to be able to save" are other padded ways of saying the same thing. All four versions mean the same, so the shortest grammatical one wins.`,
  },
  [r`One choice reads 'DELETE the bracketed portion.' How do you test it?`]: {
    question: r`The musicians tuned their instruments before the concert[, in advance of the performance].

The writer is considering deleting the bracketed words. Should the writer make this deletion?`,
    options: [
      r`No, because it tells the reader when the tuning took place.`,
      r`No, because without it the sentence would be incomplete.`,
      r`Yes, because it repeats what "before the concert" says.`,
      r`Yes, because it contradicts the time given earlier.`,
    ],
    correctAnswer: 2,
    explanation: r`Take the words out and reread: "The musicians tuned their instruments before the concert" is complete and loses nothing, because "before the concert" already says when. The time is still given without the phrase, and the sentence stays complete. The phrase agrees with the earlier time; it does not contradict it.`,
  },
  [r`When is the shortest choice wrong on a concision question, and in what order do you check the choices?`]: {
    question: r`Which version of the sentence is the best choice?`,
    options: [
      r`The hikers carried extra water so that they could refill the dog's bowl.`,
      r`The hikers carried extra water refill the dog's bowl.`,
      r`The hikers carried extra water so they would have the ability to refill the dog's bowl.`,
      r`The hikers carried extra water in order that they would be able to refill the dog's bowl.`,
    ],
    correctAnswer: 0,
    explanation: r`Check grammar first: "carried extra water refill the dog's bowl" leaves "refill" with no link to the sentence, so the shortest version fails. Of the grammatical versions, "so that they could refill" is the shortest. "Would have the ability to" and "in order that they would be able to" pad the same idea.`,
  },
  [r`'The drought had a lasting [affect] on the orchards.' Affect or effect, and what is the quick test?`]: {
    question: r`Which version of the sentence uses the right word and the right preposition?`,
    options: [
      r`The new schedule had a positive affect on attendance.`,
      r`The new schedule had a positive effect on attendance.`,
      r`The new schedule had a positive effect to attendance.`,
      r`The new schedule had a positive affect to attendance.`,
    ],
    correctAnswer: 1,
    explanation: r`"A positive ___" follows "a," so the blank is a noun, and the noun meaning a result is "effect." Something has an effect on something else, so the preposition is "on." The "affect" versions use the verb where a noun belongs, and the "to" versions use the wrong preposition.`,
  },
  [r`'fewer' or 'less', 'number' or 'amount': how do you choose?`]: {
    question: r`Which version of the sentence uses the right word for each noun?`,
    options: [
      r`The new bus route has less stops and fewer traffic than the old one.`,
      r`The new bus route has less stops and less traffic than the old one.`,
      r`The new bus route has fewer stops and fewer traffic than the old one.`,
      r`The new bus route has fewer stops and less traffic than the old one.`,
    ],
    correctAnswer: 3,
    explanation: r`Stops can be counted one by one, so they take "fewer." Traffic cannot be counted, so it takes "less." The other versions use "less" for the countable stops, "fewer" for the uncountable traffic, or both errors at once.`,
  },
  [r`'The river is wider then the creek' and 'They could of won': what is wrong with each?`]: {
    question: r`Which version of the sentence is written correctly?`,
    options: [
      r`The test was harder than we expected, and we should have studied more.`,
      r`The test was harder then we expected, and we should have studied more.`,
      r`The test was harder than we expected, and we should of studied more.`,
      r`The test was harder then we expected, and we should of studied more.`,
    ],
    correctAnswer: 0,
    explanation: r`"Harder" sets up a comparison, so it is completed by "than"; "then" is about time. "Should of" is never correct: the phrase is "should have." The other versions keep "then," keep "should of," or make both mistakes.`,
  },
  [r`The four choices differ only in a preposition (of, to, on, for). How do you decide?`]: {
    question: r`Many desert plants rely [to] deep roots to reach water during the dry season.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`on`, r`at`, r`with`],
    correctAnswer: 1,
    explanation: r`The word just before the brackets is "rely," and "rely" always takes "on": plants rely on their roots. "Rely to," "rely at" and "rely with" are not standard English. No grammar rule decides it; the verb's fixed preposition does.`,
  },
  [r`'The lighthouse lamp [emits] a beam.' The other choices are 'expels', 'ejects' and 'evicts'. How do you choose among near-synonyms?`]: {
    question: r`The landlord [expelled] the tenants who had not paid rent for six months.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`ejected`, r`evicted`, r`emitted`],
    correctAnswer: 2,
    explanation: r`All four words mean some kind of "sending out," but a landlord who removes tenants from a home evicts them. A school expels a student, a machine ejects a disc, and a lamp emits light. Ask what is doing the action and to what, and pick the word that belongs with that pair.`,
  },
  [r`'Over thousands of years, the river [made] a deep canyon.' The choices are 'made', 'carved', 'did' and 'chopped'. Which wins, and why?`]: {
    question: r`At the spring recital, the pianist [did] a difficult sonata without a single mistake.

Which choice is most precise?`,
    options: [r`NO CHANGE`, r`handled`, r`made`, r`performed`],
    correctAnswer: 3,
    explanation: r`A pianist at a recital plays a piece for an audience, and "performed" names that exact action. "Did" and "made" are vague words that tell the reader almost nothing, and "handled" could mean anything from practicing to carrying the sheet music.`,
  },
  [r`'Which choice best maintains the tone of the passage?' What are the two kinds of wrong answer?`]: {
    question: r`A city report states: "The survey of 2,000 voters found broad support for the new library."

Which sentence best maintains the report's tone?`,
    options: [
      r`Support for the library was off the charts among parents.`,
      r`Support for the library was strongest among parents.`,
      r`Parents, like, totally loved the idea of the library.`,
      r`Support attained its apogee within the parental cohort.`,
    ],
    correctAnswer: 1,
    explanation: r`The report is plain and factual, and "was strongest among parents" matches that voice. "Off the charts" and "like, totally loved" are too casual. "Attained its apogee within the parental cohort" is too inflated, using heavy words for a simple idea.`,
  },
  [r`'The coach admired how [stubborn] the players were.' Three choices have the right dictionary meaning. How do you pick?`]: {
    question: r`Fans admired the young skater's [cocky] attitude, which never wavered even after a fall.

Which choice best conveys the fans' admiration?`,
    options: [r`NO CHANGE`, r`arrogant`, r`smug`, r`confident`],
    correctAnswer: 3,
    explanation: r`"Admired" shows the attitude, so the word must praise. "Confident" praises self-belief. "Cocky," "arrogant" and "smug" describe the same self-belief but criticize it as too much, so they clash with the fans' admiration.`,
  },
  [r`'Which choice most effectively combines the sentences?' What does the best answer do, and what four wrong-answer types do you check for?`]: {
    question: r`The museum's new telescope cost two million dollars. It was paid for by local donors.

Which choice most effectively combines the two sentences?`,
    options: [
      r`The museum's new telescope, which cost two million dollars, was paid for by local donors.`,
      r`The museum's new telescope cost two million dollars, it was paid for by local donors.`,
      r`Costing two million dollars, local donors paid for the museum's new telescope.`,
      r`The museum's new telescope cost two million dollars, and it was paid for, and local donors paid it.`,
    ],
    correctAnswer: 0,
    explanation: r`The "which" clause folds the cost in beside "telescope," so everything is said once in one correct sentence. Joining two full sentences with only a comma is a comma splice. "Costing two million dollars, local donors" makes the donors cost the money, a dangling opener, and the "and ... and" version is a wordy chain that says the payment twice.`,
  },
  [r`The two sentences to be combined state a contrast. What must a correct combination keep?`]: {
    question: r`Ticket prices at the county fair rose sharply this year. Attendance still grew.

Which choice most effectively combines the two sentences?`,
    options: [
      r`Because ticket prices at the fair rose sharply this year, attendance still grew.`,
      r`Since ticket prices at the fair rose sharply this year, attendance still grew.`,
      r`Although ticket prices at the fair rose sharply this year, attendance still grew.`,
      r`Ticket prices at the fair rose sharply this year, so attendance still grew.`,
    ],
    correctAnswer: 2,
    explanation: r`Higher prices would be expected to lower attendance, and "still" signals that the second fact runs against the first. "Although" keeps that contrast. "Because," "Since" and "so" all turn the contrast into a cause, as if higher prices made attendance grow.`,
  },
}
