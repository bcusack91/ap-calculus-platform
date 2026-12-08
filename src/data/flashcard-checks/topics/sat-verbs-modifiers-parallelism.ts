import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-verbs-modifiers-parallelism`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Which tense? 'Since 1990, the city's population ___ (grew / has grown) every year.'`]: {
    question: r`For more than sixty years, the family ______ the same recipe for its plum jam, and it has no plans to change the recipe now.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`used`, r`has used`, r`had used`, r`will use`],
    correctAnswer: 1,
    explanation: r`'For more than sixty years' and 'now' show an action that began in the past and is still going on, so the present perfect 'has used' is correct. 'Used' would close the action off in the past. 'Had used' needs a later past event to come before, and 'will use' ignores the sixty years already gone.`,
  },
  [r`Which tense? 'By the time the rescue boat arrived, the storm ___ (passed / had passed).'`]: {
    question: r`When the hikers reached the hut at midnight, they discovered that someone ______ a fire and left a pot of soup on the stove.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`had lit`, r`lights`, r`has lit`, r`will light`],
    correctAnswer: 0,
    explanation: r`There are two past events: the hikers reached the hut, and before that someone lit a fire. The earlier one takes 'had' + verb, so 'had lit' is correct. 'Lights' is present in a past story, 'has lit' ties the action to now, and 'will light' is future.`,
  },
  [r`Which verb, and why? 'In a 2015 book, the historian argues that the road is Roman. He also ___ (claims / claimed) that it once reached the sea.'`]: {
    question: r`In his 2008 essay on city parks, the architect Paulo Mendes describes benches as invitations to stay. He ______ that a park without seating is only a corridor.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`added`, r`adds`, r`had added`, r`will add`],
    correctAnswer: 1,
    explanation: r`The text reports what the essay says in the present tense ('describes'), and the blank reports another point from the same essay, so it stays in the present: 'adds'. 'Added' is the trap set by the date 2008. 'Had added' needs a later past event, and 'will add' puts a published claim in the future.`,
  },
  [r`Which form completes the sentence? 'The old mill, built beside a waterfall in 1790, ___ (grinding / grinds / to grind) flour for the whole valley.'`]: {
    question: r`The snow leopard, a cat whose thick tail helps it balance on steep rock, ______ across ledges that few other hunters can reach.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`moving`, r`to move`, r`having moved`, r`moves`],
    correctAnswer: 3,
    explanation: r`Cross out the description between the commas and what is left is 'The snow leopard ______ across ledges'. The subject has no verb yet, so the blank needs a finite verb: 'moves'. 'Helps' belongs to the 'whose' group and does not count. 'Moving', 'to move' and 'having moved' each leave a fragment.`,
  },
  [r`Which form? 'The crew sailed north for a week, ___ (mapped / mapping / they mapped) the coast along the way.'`]: {
    question: r`The river floods the plain every spring, ______ a layer of rich soil that farmers depend on.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`leaves`, r`leaving`, r`it leaves`, r`left`],
    correctAnswer: 1,
    explanation: r`The sentence already has its main verb, 'floods'. After the comma, the -ing form 'leaving' adds the result without starting a new statement. 'Leaves' and 'left' put a second finite verb after a comma with no 'and', and 'it leaves' joins two complete sentences with only a comma.`,
  },
  [r`What is wrong with 'Climbing the tower stairs, the bells were heard by the visitors'?`]: {
    question: r`Woven from river reeds more than a century ago, ______

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`the farm's kitchen still uses the basket for grain.`, r`grain is still kept in the basket in the kitchen.`, r`the family still keeps grain in the basket today.`, r`the basket still holds grain in the farm's kitchen.`],
    correctAnswer: 3,
    explanation: r`Ask what was woven from river reeds: the basket. Only 'the basket still holds grain' puts that noun right after the comma. The other three begin with 'the farm's kitchen', 'grain' or 'the family', and so say that a kitchen, grain or a family was woven from reeds.`,
  },
  [r`Does this modifier dangle? 'Raised on a fishing boat, the author's stories are full of storms.'`]: {
    question: r`Having studied chemistry for a decade before opening a restaurant, ______

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`Okonkwo's recipes list every ingredient by the gram.`, r`the recipes of Okonkwo give every weight in grams.`, r`Okonkwo measures every ingredient to the gram.`, r`every ingredient in Okonkwo's kitchen is weighed.`],
    correctAnswer: 2,
    explanation: r`Only a person can have studied chemistry, so 'Okonkwo' must be the noun after the comma. 'Okonkwo's recipes' is the possessive trap: its noun is 'recipes', and recipes did not study anything. 'The recipes of Okonkwo' and 'every ingredient' make the same mistake with other nouns.`,
  },
  [r`Fix the list: 'The class spent the morning sorting shells, labeling jars, and they drew maps.'`]: {
    question: r`To prepare the field for planting, the crew must remove the stones, level the soil, and ______ a fence along the road.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`build`, r`building`, r`to build`, r`builds`],
    correctAnswer: 0,
    explanation: r`The first two items are plain verbs after 'must': 'remove' and 'level'. The third must match, so 'build' is correct: 'must remove', 'must level', 'must build'. 'Building' and 'to build' are different forms, and 'must builds' is not possible.`,
  },
  [r`Which is right? 'The guide spoke both in Spanish and ___ (English / in English).'`]: {
    question: r`The new library was designed not only to store books but also ______ a meeting place for the neighborhood.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`to provide`, r`providing`, r`it provides`, r`provision of`],
    correctAnswer: 0,
    explanation: r`'Not only' is followed by 'to store', a 'to' verb, so 'but also' needs the same form: 'to provide'. 'Providing' is an -ing word, 'it provides' is a whole statement, and 'provision of' is a noun phrase. Each is a different form from 'to store'.`,
  },
  [r`Fix the comparison: 'The beak of a toucan is longer than a parrot.'`]: {
    question: r`The geologist found that the layers of rock in the northern cliff were much older than ______

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`that of the southern cliff.`, r`the southern cliff.`, r`those of the southern cliff.`, r`the southern cliff was.`],
    correctAnswer: 2,
    explanation: r`The left side of 'than' is 'the layers', a plural noun, so the right side must also name layers: 'those of the southern cliff'. 'That of' is singular and cannot stand in for 'layers'. 'The southern cliff' and 'the southern cliff was' compare layers with a whole cliff.`,
  },
  [r`Which is right? 'Mount Elbrus is higher than (any peak / any other peak / that of any other peak) in Europe.'`]: {
    question: r`Over a short distance, the cheetah can run faster than ______

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`any other land animal.`, r`any land animal.`, r`that of any other land animal.`, r`any other land animal's.`],
    correctAnswer: 0,
    explanation: r`The cheetah is itself a land animal, so it must be compared with 'any other land animal'. 'Any land animal' leaves out 'other' and compares the cheetah with a group that includes the cheetah. 'That of' and the possessive are over-corrections: an animal is already being compared with an animal.`,
  },
  [r`Which small word completes each phrase? 'as fast ___ a horse', 'regarded ___ a classic', 'capable ___ flight'.`]: {
    question: r`The second edition of the atlas sold nearly as quickly ______ the first, even though it cost twice as much.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`than`, r`as`, r`to`, r`from`],
    correctAnswer: 1,
    explanation: r`'As quickly' must be completed by a second 'as': the pair is 'as ... as'. 'Than' belongs with 'more', 'less' or an '-er' word, so 'as quickly than' mixes two pairs. 'To' and 'from' are not comparison partners at all.`,
  },
  [r`Which is right? 'The three (sisters / sister's / sisters') shop sells only candles.'`]: {
    question: r`Every autumn, the ______ fill the square with stalls selling honey and cheese.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`villages farmers`, r`village's farmer's`, r`villages' farmers'`, r`village's farmers`],
    correctAnswer: 3,
    explanation: r`The farmers belong to one village, so 'village's' is a singular possessive. The farmers own nothing in the sentence; they are simply plural and are followed by the verb 'fill', so 'farmers' has no apostrophe. 'Villages farmers' shows no ownership, and the two options with an apostrophe on 'farmers' give that word nothing to own.`,
  },
  [r`Its or it's? 'The glacier has lost half of ___ ice.' What is the test?`]: {
    question: r`Although ______ only a few centimeters long, the mantis shrimp can strike hard enough to crack a snail's shell.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`its`, r`its'`, r`it's`, r`it`],
    correctAnswer: 2,
    explanation: r`Read the contraction in full: 'although it is only a few centimeters long' makes sense, so 'it's' is correct. 'Its' is the possessive and has nothing after it to own. 'Its'' is never a word, and 'it' alone leaves the clause without a verb.`,
  },
}
