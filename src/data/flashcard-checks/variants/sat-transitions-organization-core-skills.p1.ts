import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for `sat-transitions-organization-core-skills`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What is the first step on a transition question?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Kim sees a transition question. She tries all four words in the blank and picks the one that sounds best. What should she have done first?`,
        options: [r`Crossed out the longest and shortest of the words`, r`Looked for the word that sounds the most formal`, r`Read only the sentence that comes after the blank`, r`Said in her own words how the sentences connect`],
        correctAnswer: 3,
        explanation: r`The first step is to cover the choices and name how the two sentences connect. Length and a formal sound say nothing about meaning. Reading only the sentence after the blank hides half of the connection.`,
      },
      {
        question: r`Ray covers the choices and writes this note: "The first sentence made the second one happen." Which transition matches his note?`,
        options: [r`For example`, r`As a result`, r`In addition`, r`Even so`],
        correctAnswer: 1,
        explanation: r`Ray's note describes a cause and its effect, and "as a result" signals that. "For example" gives one case of a general idea, "in addition" adds more of the same kind of information, and "even so" signals a contrast.`,
      },
    ],
  },
  [r`Name three contrast transitions.`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which words best finish the second sentence? "Taking the bus costs very little. On the other hand, ______."`,
        options: [r`it can take a long time`, r`a ticket is only a dollar`, r`students can ride for free`, r`a monthly pass saves money`],
        correctAnswer: 0,
        explanation: r`"On the other hand" signals a turn, so after a good point about the bus, a bad point should follow. Being slow is a bad point. The other three choices all say again that the bus is cheap, so nothing turns.`,
      },
      {
        question: r`In which pair of sentences does "nevertheless" fit the blank?`,
        options: [r`The water was freezing. ______, Kim stayed out.`, r`The water was warm. ______, Kim jumped in.`, r`The water was freezing. ______, Kim jumped in.`, r`The water was clean. ______, it looked clear.`],
        correctAnswer: 2,
        explanation: r`"Nevertheless" signals something you would not expect, such as jumping into freezing water. Staying out of freezing water and jumping into warm water are both what you would expect. Clean water that looks clear is no surprise either.`,
      },
    ],
  },
  [r`Name three cause-and-effect transitions.`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which words best finish the second sentence? "The team bus broke down on the highway. Consequently, ______."`,
        options: [r`the team has bright new uniforms`, r`the team got to the game late`, r`the team got to the game early`, r`the team has fifteen players`],
        correctAnswer: 1,
        explanation: r`"Consequently" must introduce something the breakdown caused, and arriving late is a natural effect. Arriving early is the opposite of what a breakdown causes. The uniforms and the number of players have nothing to do with the bus.`,
      },
      {
        question: r`In which pair of sentences does "therefore" fit the blank?`,
        options: [r`The store had no milk. ______, we bought juice.`, r`The store sells milk. ______, it sells bread.`, r`The store looked closed. ______, it was open.`, r`The store sells many fruits. ______, it sells figs.`],
        correctAnswer: 0,
        explanation: r`"Therefore" needs a cause and its effect, and having no milk is the reason for buying juice. Selling bread is only added information. Being open is a contrast with looking closed, and figs are just one example of the fruits.`,
      },
    ],
  },
  [r`Name three addition transitions.`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which words best finish the second sentence? "This app is free. Furthermore, ______."`,
        options: [r`it crashes all the time`, r`it costs five dollars`, r`it is very easy to use`, r`it is not worth trying`],
        correctAnswer: 2,
        explanation: r`"Furthermore" adds more of the same kind of information, so a second good point should follow the first. Being easy to use is another good point. Crashing, costing money and not being worth trying all go against the first sentence.`,
      },
      {
        question: r`Read this: "Walking to school is good exercise. Also, it saves money." What does "also" tell the reader about saving money?`,
        options: [r`It is the reason that walking is exercise`, r`It is the opposite of getting exercise`, r`It is one kind of exercise you can get`, r`It is a second good thing about walking`],
        correctAnswer: 3,
        explanation: r`"Also" adds another point of the same kind, so saving money is a second benefit of walking. A reason would need a word like "because," and an opposite would need a word like "however." Saving money is not a kind of exercise.`,
      },
    ],
  },
  [r`Which transitions introduce a specific case of a general idea?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which words best finish the second sentence? "Many animals are active at night. For instance, ______."`,
        options: [r`most cows sleep after sunset`, r`owls hunt for food after dark`, r`the night sky is full of stars`, r`some birds sing in the morning`],
        correctAnswer: 1,
        explanation: r`"For instance" must introduce a specific case of animals that are active at night, and owls hunting after dark is one. Sleeping cows and birds that sing in the morning do not show animals being active at night. The stars are not animals.`,
      },
      {
        question: r`In which pair of sentences does "for example" fit the blank?`,
        options: [r`Jo loves winter sports. ______, she enjoys skiing.`, r`Jo loves winter sports. ______, she hates the cold.`, r`Jo hurt her leg. ______, she cannot ski this year.`, r`Jo enjoys skiing. ______, she swims on Mondays.`],
        correctAnswer: 0,
        explanation: r`Skiing is one specific winter sport, so it is an example of the general idea. Hating the cold is a contrast with loving winter sports. Not being able to ski is a result of the hurt leg, and swimming is a separate activity, not a kind of skiing.`,
      },
    ],
  },
  [r`What do conclusion transitions do, and what are three of them?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A paragraph says that sleep lifts your mood, helps your memory and keeps you healthy. Which words best finish its last sentence? "In conclusion, ______."`,
        options: [r`sleep can help your memory`, r`some people sleep too much`, r`many people nap after lunch`, r`sleep helps you in many ways`],
        correctAnswer: 3,
        explanation: r`"In conclusion" should sum up the whole paragraph, and "in many ways" covers mood, memory and health. The sentence about memory repeats only one detail. The sentences about sleeping too much and napping bring in new ideas.`,
      },
      {
        question: r`A paragraph describes a team's three big wins. Where does this sentence belong? "In short, it was a great season."`,
        options: [r`At the start, before any of the wins`, r`At the end, after all three wins`, r`In the middle, after the first win`, r`In the middle, before the last win`],
        correctAnswer: 1,
        explanation: r`"In short" signals a summary, so it belongs after everything it sums up. At the start, there would be nothing to sum up yet. In the middle, it would leave out at least one of the wins.`,
      },
    ],
  },
  [r`What does a transition word do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Read this: "The movie got bad reviews. However, it sold many tickets." What does "however" tell the reader about the two sentences?`,
        options: [r`They point in opposite directions`, r`The first one caused the second`, r`The second is a case of the first`, r`They add up to one final point`],
        correctAnswer: 0,
        explanation: r`"However" names a contrast: bad reviews point one way, and strong ticket sales point the other. Bad reviews would not cause high sales, and high sales are not a kind of bad review. A final point would use a phrase like "in conclusion."`,
      },
      {
        question: r`Each choice pairs a transition with the job it does. Which pair is correct?`,
        options: [r`"For instance" shows a contrast`, r`"In addition" shows an example`, r`"As a result" shows an effect`, r`"Nevertheless" shows a cause`],
        correctAnswer: 2,
        explanation: r`"As a result" tells the reader that the first idea caused the second, so it shows an effect. "For instance" introduces an example, "in addition" adds another point, and "nevertheless" signals a contrast.`,
      },
    ],
  },
  [r`What clue tells you where a sentence belongs in a paragraph?`]: {
    kind: 'concept',
    more: [
      {
        question: r`This sentence comes from the middle of a paragraph: "This made the trip take three extra hours." Which word points back to an idea in an earlier sentence?`,
        options: [r`trip`, r`hours`, r`This`, r`three`],
        correctAnswer: 2,
        explanation: r`"This" stands for something already described, such as a storm or a flat tire, so the sentence must come after that idea. "Trip" and "hours" name things directly. "Three" only tells how many hours.`,
      },
      {
        question: r`Put these sentences in order. (1) It had a flat tire. (2) Ben found an old bike in the garage. (3) He fixed the tire and rode the bike to the park. Which order makes sense?`,
        options: [r`1, 2, 3`, r`3, 2, 1`, r`1, 3, 2`, r`2, 1, 3`],
        correctAnswer: 3,
        explanation: r`Sentence 2 names Ben and the bike, so it must come before "it" in sentence 1 and "he" in sentence 3. Ben can fix the tire only after we learn that it is flat, so 1 comes before 3. The other orders start with "it" or "he" before anyone knows what the word points to.`,
      },
    ],
  },
}
