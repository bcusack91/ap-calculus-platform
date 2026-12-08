import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-agreement`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Find the subject, then choose the verb: 'The stack of old postcards in the two drawers ___ (is / are) covered in dust.'`]: {
    question: r`The route between the two mountain villages, marked on the map by a line of small red dots, ______ only in the summer months.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`open`, r`have opened`, r`are opening`, r`opens`],
    correctAnswer: 3,
    explanation: r`Cross out 'between the two mountain villages' and the supplement between the commas. What is left is 'The route ______ only in the summer months', and 'route' is singular, so 'opens' is correct. 'Open', 'have opened' and 'are opening' are plural forms that agree with 'villages' or 'dots', nouns inside the crossed-out parts.`,
  },
  [r`Singular or plural verb? 'The pilot, along with two engineers, ___ (checks / check) the engines before each flight.'`]: {
    question: r`The head gardener, as well as the four volunteers who water the beds each morning, ______ a key to the greenhouse.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`carry`, r`carries`, r`have carried`, r`are carrying`],
    correctAnswer: 1,
    explanation: r`'As well as' is an add-on phrase, not 'and', so the subject is still the singular 'gardener' and the verb is 'carries'. 'Carry', 'have carried' and 'are carrying' are plural: they count the volunteers as part of the subject.`,
  },
  [r`Which verb? 'Beside the frozen pond ___ (stands / stand) three wooden huts.'`]: {
    question: r`Beyond the rows of apple trees ______ a low stone wall built by the farm's first owners.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`runs`, r`run`, r`have run`, r`are running`],
    correctAnswer: 0,
    explanation: r`The sentence is inverted. Ask what runs beyond the trees: a low stone wall. In normal order it reads 'A low stone wall runs beyond the rows', so the singular 'runs' is correct. 'Run', 'have run' and 'are running' are plural and agree with 'rows' or 'trees', which are inside the opening place phrase.`,
  },
  [r`Which verb? 'There ___ (is / are) several reasons for the delay.'`]: {
    question: r`In the museum's storage rooms, there ______ a single painting that the curators have never been able to date.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`are`, r`were`, r`is`, r`have been`],
    correctAnswer: 2,
    explanation: r`'There' is not the subject. The subject comes after the verb and is 'a single painting', which is singular, so 'is' is correct. 'Are', 'were' and 'have been' are plural: they agree with 'rooms' or 'curators', neither of which is the subject.`,
  },
  [r`The four options differ in both number and tense (for example: was / were / is / are). What do you settle first?`]: {
    question: r`When the survey ended in 1998, the nests on the northern cliff ______ far more numerous than the team had expected.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`was`, r`were`, r`is`, r`are`],
    correctAnswer: 1,
    explanation: r`Number first: the subject is the plural 'nests', which removes 'was' and 'is'. Then tense: 'ended' and 'had expected' place the text in the past, which removes 'are' and leaves 'were'. 'Was' and 'is' agree with 'cliff', the noun nearest the blank.`,
  },
  [r`Which verb? 'Each of the bridges ___ (is / are) inspected yearly.' Which similar words are plural instead?`]: {
    question: r`One of the tunnels beneath the city's oldest streets ______ to a cellar that was sealed in the 1700s.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`lead`, r`have led`, r`are leading`, r`leads`],
    correctAnswer: 3,
    explanation: r`Cross out 'of the tunnels' and 'beneath the city's oldest streets'. The subject is 'one', which is singular, so 'leads' is correct. 'Lead', 'have led' and 'are leading' are plural and agree with 'tunnels' or 'streets'.`,
  },
  [r`'The number of visitors ___ doubled' and 'A number of visitors ___ complained': has or have in each?`]: {
    question: r`Over the past decade, the number of beekeepers in the province ______ by nearly half.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`have grown`, r`has grown`, r`are growing`, r`were growing`],
    correctAnswer: 1,
    explanation: r`'The number' is one figure, so it is singular and takes 'has grown'. 'Have grown', 'are growing' and 'were growing' are plural: they agree with 'beekeepers', but it is the figure that grew, not the beekeepers.`,
  },
  [r`Which verb? 'Neither the letters nor the diary ___ (reveals / reveal) the date.' What changes if the two subjects are joined by 'and'?`]: {
    question: r`Either the captain or the two deckhands ______ the ropes each evening before the boat is locked for the night.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`checks`, r`has checked`, r`is checking`, r`check`],
    correctAnswer: 3,
    explanation: r`With 'either ... or', the verb matches the nearer subject. That is the plural 'deckhands', so 'check' is correct. 'Checks', 'has checked' and 'is checking' are singular: they agree with 'captain', the farther subject.`,
  },
  [r`Which verbs? 'The jury ___ (has / have) reached a verdict.' 'A series of storms ___ (has / have) delayed the harvest.'`]: {
    question: r`The orchestra, whose sixty players come from eleven countries, ______ every season with a free concert in the park.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`open`, r`opens`, r`have opened`, r`are opening`],
    correctAnswer: 1,
    explanation: r`'Orchestra' is a collective noun acting as one unit, so it is singular and takes 'opens'. 'Open', 'have opened' and 'are opening' are plural: they agree with 'players' or 'countries', which are inside the supplement between the commas.`,
  },
  [r`Which verbs? 'Collecting fossils ___ (takes / take) patience.' 'What the divers found ___ (was / were) unexpected.'`]: {
    question: r`Restoring the faded murals in the city's subway stations ______ a steady hand and months of patient work.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`require`, r`have required`, r`requires`, r`are requiring`],
    correctAnswer: 2,
    explanation: r`The subject is the whole -ing phrase 'restoring the faded murals', one activity, so it is singular and takes 'requires'. 'Require', 'have required' and 'are requiring' are plural and agree with 'murals' or 'stations', nouns inside the phrase.`,
  },
  [r`Which verb? 'She is one of the engineers who ___ (designs / design) bridges.'`]: {
    question: r`Among the hikers on the canyon trail was a guide who ______ the names of all the birds that nest there.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`knows`, r`know`, r`have known`, r`are knowing`],
    correctAnswer: 0,
    explanation: r`'Who' stands for 'guide', the singular noun just before it, so the verb inside the clause is the singular 'knows'. 'Know', 'have known' and 'are knowing' are plural: they agree with 'hikers' or 'birds', which 'who' does not stand for.`,
  },
  [r`Its or their? 'The museum extended ___ hours for the summer.' What is the method?`]: {
    question: r`After months of debate among the nine members, the city council finally published ______ plan for the waterfront.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`its`, r`their`, r`his`, r`these`],
    correctAnswer: 0,
    explanation: r`Whose plan? The council's. A council is one organization, so the singular 'its' is correct. 'Their' points at 'members' or 'months', plural nouns nearby, but the plan belongs to the council. 'His' has no man to point at, and 'these' cannot answer 'whose?'.`,
  },
  [r`Its or their? 'Each of the rivers has ___ own delta.' 'The arctic fox changes ___ coat in winter.'`]: {
    question: r`The barn owl hunts at night, relying on ______ hearing to find mice moving under the snow.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`their`, r`it`, r`its`, r`those`],
    correctAnswer: 2,
    explanation: r`'The barn owl' names a kind of animal in the singular, so the pronoun is the singular 'its'. 'Their' treats the species as plural or points at 'mice', but the hearing is the owl's. 'It' does not show ownership, and 'those' has nothing to point at.`,
  },
  [r`'When Ramos met Kimura, she explained the design.' What is wrong, and what do you choose on the SAT?`]: {
    question: r`The botanists Lucy Adeyemi and Greta Holm shared a greenhouse for years. When the rare fern finally bloomed, ______ was away at a conference, so Adeyemi photographed the flower alone.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`Holm`, r`she`, r`they`, r`it`],
    correctAnswer: 0,
    explanation: r`Two women have been named, so 'she' lands on both and a noun is needed. Adeyemi was there to take the photograph, so the one who was away is 'Holm'. 'They' would include Adeyemi and does not fit 'was', and 'it' would point at the fern, which cannot be away at a conference.`,
  },
}
