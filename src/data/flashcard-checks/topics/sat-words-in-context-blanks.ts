import type { CardCheck } from '@/lib/flashcard-check-core'
import { SAT_VOCAB_CONTEXT } from '@/data/flashcard-checks/sat-vocabulary-context'
import { SAT_VOCABULARY, satVocabCard } from '@/data/flashcards/sat-vocabulary'

/**
 * Card-check questions for the cards of `sat-words-in-context-blanks`: the word
 * cards (sat-vocabulary-context.ts), then the strategy cards. One per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

/** The word cards: a new passage for each word, in the test's own form. */
const WORDS = new Map(SAT_VOCABULARY.map((w) => [w.word, w]))
const wordChecks: Record<string, CardCheck> = Object.fromEntries(
  SAT_VOCAB_CONTEXT.map((q, i) => {
    const at = (i % 4) as 0 | 1 | 2 | 3
    return [
      satVocabCard(WORDS.get(q.word)!).front,
      {
        question: `${q.text} Which choice completes the text with the most logical and precise word or phrase?`,
        options: [...q.wrong.slice(0, at), q.answer, ...q.wrong.slice(at)] as [string, string, string, string],
        correctAnswer: at,
        explanation: `${q.why} "${q.answer[0].toUpperCase()}${q.answer.slice(1)}" fits: ${WORDS.get(q.word)!.definition[0].toLowerCase()}${WORDS.get(q.word)!.definition.slice(1)}`,
      },
    ]
  }),
)

export const checks: Record<string, CardCheck> = {
  ...wordChecks,
  [r`What are the four steps for a 'Which choice completes the text' question with a blank?`]: {
    question: r`Riya is working on a blank question. She has covered the options and found that the text describes a footbridge as "built in a week from scrap lumber". According to the four-step method, what does she do next?`,
    options: [r`Say her own plain word for the blank`, r`Uncover the options and compare them`, r`Reread the sentence with each option`, r`Cut any option that she cannot define`],
    correctAnswer: 0,
    explanation: r`After finding the clue, the next step is to predict a plain word such as "rough" before looking at any option. Uncovering the options or rereading with each one skips the prediction, which is what protects her from options written to sound right. Cutting unfamiliar words is never part of the method.`,
  },
  [r`An option matches the topic of the text, but no words in the text say it (for example, 'obsolete' for an old lighthouse that the text never says was replaced). Keep it or cut it?`]: {
    question: r`The 1790 farmhouse at the edge of town is surprisingly ______: visitors find its rooms warm in January and cool in July, though it has no modern heating or cooling. Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`antiquated`, r`comfortable`, r`neglected`, r`ornamental`],
    correctAnswer: 1,
    explanation: r`The clue after the colon is that the rooms stay pleasant in every season, which is "comfortable". "Antiquated" suits the topic of an old house, but the clue is not about its age, and an old house being old would not be surprising. Nothing in the text says the house is neglected or decorated.`,
  },
  [r`A blank is followed by a colon, a dash, 'that is' or 'in other words'. Where is the clue?`]: {
    question: r`The desert fox is ______: it sleeps through the heat of the day and hunts only after dark. Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`dormant`, r`solitary`, r`nocturnal`, r`migratory`],
    correctAnswer: 2,
    explanation: r`The words after the colon explain the blank: active at night and asleep by day, which is "nocturnal". "Dormant" picks up on the sleeping but means inactive for a long stretch, and this fox hunts every night. The text says nothing about living alone or traveling with the seasons.`,
  },
  [r`A blank is followed by 'such as', 'for example' or 'including' and a list. How do you predict the word?`]: {
    question: r`The pack held ______ gear, such as a foil blanket, a paper-thin rain shell and a stove that weighs less than an apple. Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`waterproof`, r`borrowed`, r`expensive`, r`lightweight`],
    correctAnswer: 3,
    explanation: r`Foil, a paper-thin shell and a stove lighter than an apple share one quality: they weigh very little, so the gear is "lightweight". "Waterproof" fits the rain shell but not the blanket or the stove. Nothing in the list is about who owns the gear or what it cost.`,
  },
  [r`Which words tell you the blank means the OPPOSITE of the clue?`]: {
    question: r`Although the trail looks ______ on the map, hikers report steep climbs and loose rock along most of its length. Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`rugged`, r`scenic`, r`gentle`, r`remote`],
    correctAnswer: 2,
    explanation: r`"Although" sets the blank against the clue. The clue is steep climbs and loose rock, so flip it: on the map the trail looks easy, or "gentle". "Rugged" matches the clue without the flip, which is the reverse trap. The text has no clue about views or about distance from towns.`,
  },
  [r`'The new data served to ______ the theory rather than to overturn it.' What does 'rather than' tell you about the blank?`]: {
    question: r`The second survey did not reverse the first one's finding that most residents favor the park. It showed only that support is weaker among renters than among owners. The new survey thus served to ______ the earlier finding rather than to contradict it. Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`refine`, r`refute`, r`repeat`, r`ignore`],
    correctAnswer: 0,
    explanation: r`"Rather than to contradict it" rules out reversal, and the text says what happened instead: the finding stands, with a detail added about renters. That is to "refine" it. "Refute" means the same as "contradict", which the sentence rejects. The survey added something new, so it did not merely repeat the finding, and it plainly did not ignore it.`,
  },
  [r`Which words tie a blank to a cause or a result, and what do you ask yourself?`]: {
    question: r`Because the lake's water level had ______ during the dry summer, boats that normally floated at the pier were left sitting on mud. Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`risen`, r`frozen`, r`cleared`, r`fallen`],
    correctAnswer: 3,
    explanation: r`"Because" makes the blank the cause of boats sitting on mud. Only a lower water level would do that, so the level had "fallen". "Risen" is the reverse and would leave the boats afloat. A dry summer does not freeze a lake, and clear water would not strand a boat.`,
  },
  [r`'The effect was anything but ______.' The evidence shows the effect was good. What must the blank mean?`]: {
    question: r`Critics expected the sequel to be dull. It was far from ______: audiences gasped at the opening scene and were still arguing about the ending weeks later. Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`thrilling`, r`tedious`, r`popular`, r`faithful`],
    correctAnswer: 1,
    explanation: r`The evidence shows an exciting film, and "far from" flips the blank, so the blank is the opposite of exciting: "tedious". "Thrilling" matches the evidence but ignores "far from", which would make the sentence say the film was dull. "Far from popular" is contradicted by the audiences, and nothing is said about faithfulness to the first film.`,
  },
  [r`What do 'not uncommon' and 'no one doubted' mean?`]: {
    question: r`A guidebook says: "Snow in April is not unheard of in the valley." What is the guidebook telling readers?`,
    options: [r`Snow never falls there in April`, r`Snow falls there every single April`, r`Snow sometimes falls there in April`, r`No one there has heard of April snow`],
    correctAnswer: 2,
    explanation: r`"Not" and "un-" cancel, leaving "heard of": April snow is known to happen. Reading only one negative gives "never falls" or "no one has heard of it", which is the reverse. Cancelling the negatives does not turn "sometimes" into "every April".`,
  },
  [r`Two options mean nearly the same thing, but one is positive and one is negative (thrifty, stingy). How do you choose?`]: {
    question: r`The coach's former players speak of her with gratitude. They say she was ______ about practice, and that the habits she demanded are the reason they later succeeded. Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`rigorous`, r`merciless`, r`nitpicking`, r`lenient`],
    correctAnswer: 0,
    explanation: r`The players speak "with gratitude" and credit her demands for their success, so the word must be positive and mean strict: "rigorous". "Merciless" and "nitpicking" describe the same strictness as a complaint, which does not match grateful speakers. "Lenient" is the reverse of a coach who demanded good habits.`,
  },
  [r`Strength check: the trial was small and the data 'do not establish' the claim. Do the data suggest it, show it or prove it?`]: {
    question: r`Only twelve patients took part in the first test of the therapy, and the researchers themselves call the results preliminary. The findings ______ that the therapy eases pain, but larger trials are needed. Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`guarantee`, r`disprove`, r`confirm`, r`indicate`],
    correctAnswer: 3,
    explanation: r`A twelve-patient test that its authors call preliminary supports only a cautious verb: the findings "indicate" a benefit. "Guarantee" and "confirm" are too strong, since the text says larger trials are still needed. "Disprove" is the reverse, because the results favored the therapy.`,
  },
  [r`Fit check: why can data not 'presume' anything or be 'reluctant'?`]: {
    question: r`The two studies' conclusions are ______: one finds that the drug helps patients sleep, and the other finds that it keeps them awake. Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`quarrelsome`, r`incompatible`, r`resentful`, r`stubborn`],
    correctAnswer: 1,
    explanation: r`One study says the drug helps sleep and the other says it prevents sleep, so the conclusions cannot both be true: they are "incompatible". "Quarrelsome", "resentful" and "stubborn" all describe conflict, but they are feelings and habits of people. Conclusions cannot have them, so each fails the fit check.`,
  },
  [r`One or two of the options are words you do not know. What do you do?`]: {
    question: r`The new neighbor was ______: he said nothing for the first minute, answered each question in a single word and left without a goodbye. A student knows every option except "taciturn". Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`talkative`, r`cheerful`, r`taciturn`, r`eloquent`],
    correctAnswer: 2,
    explanation: r`The clue is a man who barely speaks. "Talkative" and "eloquent" are the reverse, and "cheerful" has no support in a visit that ends without a goodbye. Every known word fails the clue, so the unknown word is the answer: "taciturn" means saying very little.`,
  },
}
