import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-agreement`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Find the subject, then choose the verb: 'The stack of old postcards in the two drawers ___ (is / are) covered in dust.'`]: {
    kind: 'concept',
    more: [
      {
        question: r`The patterns on the wing of this tropical moth ______ predators by imitating the eyes of an owl.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`startles`, r`has startled`, r`is startling`, r`startle`],
        correctAnswer: 3,
        explanation: r`Cross out 'on the wing of this tropical moth' and the subject is the plural 'patterns', so the plural 'startle' is correct. 'Startles', 'has startled' and 'is startling' are singular: each one agrees with 'wing' or 'moth', which sit inside the prepositional phrases.`,
      },
      {
        question: r`The recipe for the festival's sweet breads, loaves that bakers shape into rings and braids, ______ from a cookbook printed in 1852.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`come`, r`have come`, r`comes`, r`are coming`],
        correctAnswer: 2,
        explanation: r`The subject is the singular 'recipe'. 'For the festival's sweet breads' is a prepositional phrase and the words between the commas are a supplement, so neither can hold the subject, and 'comes' is correct. 'Come', 'have come' and 'are coming' are plural and agree with 'breads', 'loaves' or 'braids'.`,
      },
    ],
  },
  [r`Singular or plural verb? 'The pilot, along with two engineers, ___ (checks / check) the engines before each flight.'`]: {
    kind: 'concept',
    more: [
      {
        question: r`The head chef and the two assistants who prepare the sauces ______ at the fish market before sunrise.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`shops`, r`has shopped`, r`is shopping`, r`shop`],
        correctAnswer: 3,
        explanation: r`Here the two subjects are joined by 'and', which does make a plural subject, so the plural 'shop' is correct. 'Shops', 'has shopped' and 'is shopping' are singular: they treat 'and the two assistants' as if it were an add-on phrase such as 'along with', or they agree with 'chef' alone.`,
      },
      {
        question: r`The lighthouse, together with the keeper's cottage and two storage sheds, ______ to the town's historical society.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`belong`, r`belongs`, r`have belonged`, r`are belonging`],
        correctAnswer: 1,
        explanation: r`'Together with' never makes a subject plural, so the subject is the singular 'lighthouse' and the verb is 'belongs'. The 'and' sits inside the add-on phrase and joins only the cottage and the sheds. 'Belong', 'have belonged' and 'are belonging' are plural forms that agree with those crossed-out nouns.`,
      },
    ],
  },
  [r`Which verb? 'Beside the frozen pond ___ (stands / stand) three wooden huts.'`]: {
    kind: 'concept',
    more: [
      {
        question: r`At the bottom of the sea chest ______ a silver whistle and a bundle of letters tied with string.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`were`, r`was`, r`is`, r`has been`],
        correctAnswer: 0,
        explanation: r`The subject follows the verb and is a list joined by 'and': a whistle and a bundle. Two things are plural, so 'were' is correct. 'Was', 'is' and 'has been' are singular: they agree with 'chest' or 'bottom', or with the whistle alone.`,
      },
      {
        question: r`Behind the theater's heavy curtain ______ the ropes that stagehands use to raise the painted backdrops.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`hangs`, r`has hung`, r`hang`, r`is hanging`],
        correctAnswer: 2,
        explanation: r`What hangs behind the curtain? The ropes. Put back in normal order, the sentence is 'The ropes hang behind the curtain', so the plural 'hang' is correct. 'Hangs', 'has hung' and 'is hanging' are singular and agree with 'curtain', the noun just before the blank.`,
      },
    ],
  },
  [r`Which verb? 'There ___ (is / are) several reasons for the delay.'`]: {
    kind: 'concept',
    more: [
      {
        question: r`Although the trail is short, there ______ two river crossings that hikers must make without a bridge.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`is`, r`are`, r`was`, r`has been`],
        correctAnswer: 1,
        explanation: r`The subject follows the verb: 'two river crossings', a plural noun, so 'are' is correct. 'Is', 'was' and 'has been' are singular. They treat 'there' as the subject or copy the singular 'trail is' from the first half of the sentence.`,
      },
      {
        question: r`At the edge of the village, there ______ once two mills and a bakery that served farmers from the whole valley.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`was`, r`is`, r`were`, r`has been`],
        correctAnswer: 2,
        explanation: r`After 'there', look past the verb for the subject. It is 'two mills and a bakery', which is plural, so 'were' is correct. 'Was', 'is' and 'has been' are singular: they agree with 'village' and miss the real subject after the verb.`,
      },
    ],
  },
  [r`The four options differ in both number and tense (for example: was / were / is / are). What do you settle first?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The engineer who designed both of the town's bridges still ______ in the house where she grew up, and she walks across the older bridge every morning.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`live`, r`lived`, r`have lived`, r`lives`],
        correctAnswer: 3,
        explanation: r`Number first: the subject is the singular 'engineer', which removes the plural 'live' and 'have lived' (they agree with 'bridges'). Then tense: 'still' and 'walks' show the sentence is about the present, so 'lives' is correct and the past 'lived' is not.`,
      },
      {
        question: r`Each spring the streams that feed the reservoir ______ with melted snow, and the water level rises by several meters.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`fills`, r`fill`, r`filled`, r`has filled`],
        correctAnswer: 1,
        explanation: r`Number first: the subject is the plural 'streams', which removes the singular 'fills' and 'has filled' (they agree with 'reservoir'). Then tense: 'each spring' and 'rises' describe something that happens regularly, so the present 'fill' is correct and the past 'filled' is not.`,
      },
    ],
  },
  [r`Which verb? 'Each of the bridges ___ (is / are) inspected yearly.' Which similar words are plural instead?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Several of the clocks in the watchmaker's front window ______ the wrong time on purpose, a joke that regular customers enjoy.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`shows`, r`has shown`, r`show`, r`is showing`],
        correctAnswer: 2,
        explanation: r`'Several' is one of the words that are plural, so the plural 'show' is correct. 'Shows', 'has shown' and 'is showing' are singular: they treat 'several' like 'each' or 'one', or they agree with 'window', the noun nearest the blank.`,
      },
      {
        question: r`Neither of the paths that climb the ridge's steep sides ______ safe after heavy rain.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`are`, r`were`, r`have been`, r`is`],
        correctAnswer: 3,
        explanation: r`'Neither' followed by an 'of' phrase is singular, so 'is' is correct. 'Are', 'were' and 'have been' are plural: they agree with 'paths' or 'sides', which are inside the parts to cross out. The plural 'climb' belongs to 'that' (the paths), not to the main verb.`,
      },
    ],
  },
  [r`'The number of visitors ___ doubled' and 'A number of visitors ___ complained': has or have in each?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A number of the sailors who crossed the strait that night ______ a strange green light on the water.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`have described`, r`has described`, r`is describing`, r`was describing`],
        correctAnswer: 0,
        explanation: r`'A number of the sailors' means 'several sailors', so the subject is plural and takes 'have described'. 'Has described', 'is describing' and 'was describing' are singular: they treat 'a number' as one figure, the way 'the number' would be.`,
      },
      {
        question: r`Although a number of rare orchids grow on the island, the number of people allowed to visit them each year ______ strictly limited.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`are`, r`were`, r`is`, r`have been`],
        correctAnswer: 2,
        explanation: r`The subject of the blank is 'the number', one figure, so the singular 'is' is correct. 'Are', 'were' and 'have been' are plural: they agree with 'people' or copy the plural pattern of 'a number of rare orchids grow' from the first half of the sentence.`,
      },
    ],
  },
  [r`Which verb? 'Neither the letters nor the diary ___ (reveals / reveal) the date.' What changes if the two subjects are joined by 'and'?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Neither the ticket sellers nor the station manager ______ when the delayed train will arrive.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`know`, r`knows`, r`have known`, r`are knowing`],
        correctAnswer: 1,
        explanation: r`With 'neither ... nor', the verb matches the nearer subject, the singular 'manager', so 'knows' is correct. 'Know', 'have known' and 'are knowing' are plural: they agree with 'sellers', the farther subject, or add the two subjects together as 'and' would.`,
      },
      {
        question: r`Both the violin and the bow that came with it ______ from a workshop in the north of Italy.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`come`, r`comes`, r`has come`, r`is coming`],
        correctAnswer: 0,
        explanation: r`Two subjects joined by 'both ... and' are plural, so 'come' is correct. 'Comes', 'has come' and 'is coming' are singular: they apply the nearer-subject rule, which belongs to 'or' and 'nor', and agree with 'bow' or 'it'.`,
      },
    ],
  },
  [r`Which verbs? 'The jury ___ (has / have) reached a verdict.' 'A series of storms ___ (has / have) delayed the harvest.'`]: {
    kind: 'concept',
    more: [
      {
        question: r`A series of small earthquakes beneath the lake ______ scientists to move their instruments closer to the shore.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`have led`, r`are leading`, r`were leading`, r`has led`],
        correctAnswer: 3,
        explanation: r`'A series of' is singular: it is one series, however many earthquakes it contains. So 'has led' is correct. 'Have led', 'are leading' and 'were leading' are plural and agree with 'earthquakes', a noun inside the 'of' phrase.`,
      },
      {
        question: r`Economics, like the other social sciences taught at the college, ______ on evidence that can be hard to collect.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`depend`, r`have depended`, r`depends`, r`are depending`],
        correctAnswer: 2,
        explanation: r`'Economics' ends in -s but names one field of study, so it is singular and takes 'depends'. 'Depend', 'have depended' and 'are depending' are plural: they are fooled by the final -s or agree with 'sciences' inside the supplement.`,
      },
    ],
  },
  [r`Which verbs? 'Collecting fossils ___ (takes / take) patience.' 'What the divers found ___ (was / were) unexpected.'`]: {
    kind: 'concept',
    more: [
      {
        question: r`Why the lanterns along the canal's bridges flicker on windless nights ______ residents for years.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`has puzzled`, r`have puzzled`, r`are puzzling`, r`were puzzling`],
        correctAnswer: 0,
        explanation: r`The subject is the whole clause 'why the lanterns flicker'. A clause counts as one thing, so the singular 'has puzzled' is correct. 'Have puzzled', 'are puzzling' and 'were puzzling' are plural and agree with 'lanterns', 'bridges' or 'nights' inside the clause.`,
      },
      {
        question: r`The fishermen mending nets on the harbor's stone steps ______ long before the market opens.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`arrive`, r`arrives`, r`has arrived`, r`is arriving`],
        correctAnswer: 0,
        explanation: r`Here the -ing phrase is not the subject. 'Mending nets on the harbor's stone steps' only describes the fishermen, and the plural 'fishermen' is the subject, so 'arrive' is correct. 'Arrives', 'has arrived' and 'is arriving' are singular: they treat 'mending nets' as an activity that is the subject, which it would be only if it came first with no noun before it.`,
      },
    ],
  },
  [r`Which verb? 'She is one of the engineers who ___ (designs / design) bridges.'`]: {
    kind: 'concept',
    more: [
      {
        question: r`Mateo Ruiz is one of the few bakers in the city who still ______ their ovens with wood.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`heats`, r`has heated`, r`is heating`, r`heat`],
        correctAnswer: 3,
        explanation: r`'Who' stands for 'bakers', the plural group Ruiz belongs to, so the plural 'heat' is correct, and the plural 'their' confirms it. 'Heats', 'has heated' and 'is heating' are singular: they agree with 'Mateo Ruiz' or 'one' instead of the noun 'who' stands for.`,
      },
      {
        question: r`The bridge's cables, which ______ the full weight of the roadway, are inspected every spring.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`carries`, r`carry`, r`has carried`, r`is carrying`],
        correctAnswer: 1,
        explanation: r`'Which' stands for 'cables', the plural noun just before it, so the plural 'carry' is correct. 'Carries', 'has carried' and 'is carrying' are singular: they agree with 'bridge', which is only a possessive describing the cables, or with 'weight' or 'roadway' after the blank.`,
      },
    ],
  },
  [r`Its or their? 'The museum extended ___ hours for the summer.' What is the method?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The canyon's walls change ______ color from pale gold to deep red as the sun sets.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`its`, r`his`, r`that`, r`their`],
        correctAnswer: 3,
        explanation: r`Whose color? The color of the 'walls', a plural noun, so 'their' is correct. 'Its' points at 'canyon', but 'canyon's' is only a possessive describing the walls, and it is the walls that change. 'His' has no noun to point at, and 'that' does not show ownership.`,
      },
      {
        question: r`Although the bells in the old tower are cracked, the town still rings ______ on the first day of spring.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`it`, r`them`, r`her`, r`this`],
        correctAnswer: 1,
        explanation: r`What does the town ring? The bells, a plural noun, so 'them' is correct. 'It' points at 'tower' or 'town', the singular nouns nearer the blank, but a tower is not rung. 'Her' has no noun to point at, and 'this' is singular and unclear.`,
      },
    ],
  },
  [r`Its or their? 'Each of the rivers has ___ own delta.' 'The arctic fox changes ___ coat in winter.'`]: {
    kind: 'concept',
    more: [
      {
        question: r`Sea otters wrap ______ bodies in kelp so that the current cannot carry the animals away during sleep.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`their`, r`its`, r`it`, r`these`],
        correctAnswer: 0,
        explanation: r`Here the animal is named in the plural, 'sea otters', so the plural 'their' is correct. 'Its' would be right only for 'the sea otter' in the singular, or it points at 'kelp' or 'current'. 'It' does not show ownership, and 'these' leaves it unclear whose bodies are meant.`,
      },
      {
        question: r`Each of the clay tablets was photographed before the team wrapped ______ in cloth for the journey.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`it`, r`them`, r`its`, r`those`],
        correctAnswer: 0,
        explanation: r`The team wrapped each tablet. 'Each' is singular (the singular verb 'was' confirms it), so the pronoun is 'it'. 'Them' and 'those' agree with 'tablets', which is inside the 'of' phrase to cross out. 'Its' is a possessive and has nothing after it to own.`,
      },
    ],
  },
  [r`'When Ramos met Kimura, she explained the design.' What is wrong, and what do you choose on the SAT?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The harbor's old warning bell was removed last year. In its place, ______ an electric horn that can be heard across the bay.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`they installed`, r`engineers installed`, r`it installed`, r`those installed`],
        correctAnswer: 1,
        explanation: r`The text has not named anyone who could install a horn, so no pronoun has a noun to point at and the noun 'engineers' is needed. 'They' and 'those' have no plural noun for people to stand for. 'It' would point at the bell or the harbor, and neither can install anything.`,
      },
      {
        question: r`The sculptor Dana Petrov spent two years carving a block of green marble. When the statue was finished, ______ gave it to the town where the marble had been quarried.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`they`, r`it`, r`she`, r`the town`],
        correctAnswer: 2,
        explanation: r`Point first: who gave the statue away? Only one person has been named, Petrov, so 'she' lands on exactly one noun and is clear. 'They' has no plural noun to point at. 'It' would make the statue give itself away, and 'the town' would make the town give the statue to the town.`,
      },
    ],
  },
}
