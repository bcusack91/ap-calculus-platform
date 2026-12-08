import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-verbs-modifiers-parallelism`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Which tense? 'Since 1990, the city's population ___ (grew / has grown) every year.'`]: {
    kind: 'concept',
    more: [
      {
        question: r`In 1912, the engineer Rosa Lindt ______ the first bridge across the gorge, a structure that stood until a flood destroyed it in 1950.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`has built`, r`built`, r`builds`, r`will build`],
        correctAnswer: 1,
        explanation: r`'In 1912' is a finished past time, and the other verbs ('stood', 'destroyed') are simple past, so 'built' is correct. 'Has built' would connect the building to the present, but the bridge is long gone. 'Builds' and 'will build' leave the past altogether.`,
      },
      {
        question: r`Ever since the factory closed its doors, the old canal ______ as a path for walkers and cyclists rather than as a route for cargo.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`has served`, r`had served`, r`will serve`, r`is serving`],
        correctAnswer: 0,
        explanation: r`'Ever since' marks something that started at a past point and is still true, which calls for the present perfect 'has served'. 'Had served' would place the action before another past event, and none is given. 'Will serve' and 'is serving' cannot follow 'ever since', because they leave out the time already passed.`,
      },
    ],
  },
  [r`Which tense? 'By the time the rescue boat arrived, the storm ___ (passed / had passed).'`]: {
    kind: 'concept',
    more: [
      {
        question: r`If the glacier keeps melting at its present rate, by 2060 it ______ more than half of the ice it held a century ago.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`will have lost`, r`had been losing`, r`has been losing`, r`was losing`],
        correctAnswer: 0,
        explanation: r`'By 2060' names a future point, and the loss will be complete before it, so 'will have lost' is correct. 'Had been losing' and 'was losing' are past forms, and 'has been losing' stops at the present. None of the three can reach a point that is still in the future.`,
      },
      {
        question: r`The printer Anders Vik opened his shop in 1840. Before that, he ______ for nine years as an apprentice to a mapmaker in another town.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`has worked`, r`works`, r`had worked`, r`will work`],
        correctAnswer: 2,
        explanation: r`'Opened' in 1840 is past, and 'before that' places the apprenticeship earlier still. The earlier of two past events takes 'had' + verb: 'had worked'. 'Has worked' connects the action to the present, 'works' is present, and 'will work' is future.`,
      },
    ],
  },
  [r`Which verb, and why? 'In a 2015 book, the historian argues that the road is Roman. He also ___ (claims / claimed) that it once reached the sea.'`]: {
    kind: 'concept',
    more: [
      {
        question: r`Like all hummingbirds, the bee hummingbird of Cuba ______ its wings so quickly that they blur, and it feeds mostly on nectar.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`flapped`, r`had flapped`, r`flaps`, r`will flap`],
        correctAnswer: 2,
        explanation: r`The sentence states a general truth about the bird, and the other verbs ('blur', 'feeds') are present, so the present 'flaps' is correct. 'Flapped' and 'had flapped' shift to the past in the middle of a present-tense description, and 'will flap' places a permanent fact in the future.`,
      },
      {
        question: r`The geographer Hana Novak's 1994 atlas shows every well in the region. Novak ______ the wells herself, walking from village to village over three summers in the 1980s.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`mapped`, r`maps`, r`has mapped`, r`will map`],
        correctAnswer: 0,
        explanation: r`The blank does not report what the atlas says. It tells what Novak did at a finished past time, 'over three summers in the 1980s', so the simple past 'mapped' is correct. 'Maps' copies the present 'shows' without checking the time clue, 'has mapped' ties the work to now, and 'will map' is future.`,
      },
    ],
  },
  [r`Which form completes the sentence? 'The old mill, built beside a waterfall in 1790, ___ (grinding / grinds / to grind) flour for the whole valley.'`]: {
    kind: 'concept',
    more: [
      {
        question: r`The archive that the two sisters assembled from letters, tickets and photographs now ______ an entire floor of the town library.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`filling`, r`to fill`, r`fills`, r`having filled`],
        correctAnswer: 2,
        explanation: r`'Assembled' is the verb of the 'that' group, so it does not count as the main verb. 'The archive' still needs a finite verb of its own, and only 'fills' has a tense. 'Filling', 'to fill' and 'having filled' leave a subject and its description with nothing stated about it.`,
      },
      {
        question: r`Farmers who planted the new variety of rice last spring ______ a larger harvest than their neighbors did.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`reported`, r`reporting`, r`to report`, r`having reported`],
        correctAnswer: 0,
        explanation: r`'Planted' belongs to the 'who' group, so 'Farmers' has no verb until the blank supplies one. Only 'reported' is finite. 'Reporting', 'to report' and 'having reported' have no tense and leave the sentence a fragment.`,
      },
    ],
  },
  [r`Which form? 'The crew sailed north for a week, ___ (mapped / mapping / they mapped) the coast along the way.'`]: {
    kind: 'concept',
    more: [
      {
        question: r`Bakers in the town still shape each loaf by hand, ______ the dough three times before it goes into the oven.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`fold`, r`they fold`, r`folding`, r`folded`],
        correctAnswer: 2,
        explanation: r`The main verb is 'shape', so the blank must not add another statement. 'Folding' attaches a detail to 'shape'. 'Fold' and 'folded' are second finite verbs with no 'and' to join them, and 'they fold' makes two sentences joined by only a comma.`,
      },
      {
        question: r`The footbridge crosses the gorge in a single span, ______ by steel cables as thick as a tree trunk.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`supports`, r`it is supported`, r`supported`, r`supporting`],
        correctAnswer: 2,
        explanation: r`The main verb is 'crosses', and the blank describes the footbridge, which is held up by the cables. The describing form 'supported' does that without adding a statement. 'Supports' is a second finite verb with no 'and', 'it is supported' joins two sentences with only a comma, and 'supporting by' would make the footbridge do the supporting.`,
      },
    ],
  },
  [r`What is wrong with 'Climbing the tower stairs, the bells were heard by the visitors'?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Hoping to see the comet before sunrise, ______

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`a telescope was carried to the hilltop by students.`, r`the students carried a telescope to the hilltop.`, r`the hilltop was where students carried a telescope.`, r`the telescope went to the hilltop with the students.`],
        correctAnswer: 1,
        explanation: r`Who was hoping to see the comet? The students, so 'the students' must follow the comma. The options that begin with 'a telescope', 'the hilltop' and 'the telescope' all mention the students, but too late: they make a telescope or a hilltop the one that hopes.`,
      },
      {
        question: r`A skilled navigator who had crossed the strait many times, ______

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`the ferry was steered through the fog by Diallo.`, r`the fog did not stop Diallo from steering the ferry.`, r`the ferry's passengers trusted Diallo in the fog.`, r`Diallo steered the ferry through the fog with ease.`],
        correctAnswer: 3,
        explanation: r`The opening label 'a skilled navigator' describes a person, so the person, Diallo, must come right after the comma. The other options start with 'the ferry', 'the fog' and 'the ferry's passengers', which turns a boat, the weather or the passengers into the skilled navigator.`,
      },
    ],
  },
  [r`Does this modifier dangle? 'Raised on a fishing boat, the author's stories are full of storms.'`]: {
    kind: 'concept',
    more: [
      {
        question: r`Known for its smooth orange bark, ______

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`the madrone tree's leaves stay green all winter.`, r`hikers often stop to photograph the madrone tree.`, r`the coast's rocky cliffs shelter the madrone tree.`, r`the madrone tree grows along the rocky coast.`],
        correctAnswer: 3,
        explanation: r`What is known for its orange bark? The tree, so 'the madrone tree' must follow the comma as the subject. 'The madrone tree's leaves' is the possessive trap: the noun is 'leaves', and leaves do not have bark. The options beginning with 'hikers' and 'the coast's rocky cliffs' describe the wrong noun altogether.`,
      },
      {
        question: r`Printed in a tiny edition in 1921, ______

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`the poet now sees her first book sell for a fortune.`, r`the poet's first book now sells for a fortune.`, r`collectors now pay a fortune for the poet's first book.`, r`a fortune is now paid for the poet's first book.`],
        correctAnswer: 1,
        explanation: r`Ask what was printed in a tiny edition: the book. In 'the poet's first book', the noun after the comma is 'book', so here the possessive form is exactly right. 'The poet' is the over-correction: a poet is not printed. 'Collectors' and 'a fortune' were not printed in 1921 either.`,
      },
    ],
  },
  [r`Fix the list: 'The class spent the morning sorting shells, labeling jars, and they drew maps.'`]: {
    kind: 'concept',
    more: [
      {
        question: r`The guidebook praises the valley for its quiet trails, its clear streams, and ______

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`how wide its views are.`, r`the views are wide.`, r`being wide in its views.`, r`its wide open views.`],
        correctAnswer: 3,
        explanation: r`The first two items are nouns with 'its': 'its quiet trails' and 'its clear streams'. The third must be the same form, 'its wide open views'. 'How wide its views are' and 'the views are wide' are clauses, and 'being wide in its views' is an -ing phrase, so none of them matches.`,
      },
      {
        question: r`On weekends the retired pilot enjoys repairing old radios, teaching her grandchildren to fish, and ______ along the river.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`walking`, r`to walk`, r`she walks`, r`walked`],
        correctAnswer: 0,
        explanation: r`The list after 'enjoys' is made of -ing words: 'repairing' and 'teaching'. The third item must match, so 'walking' is correct. 'To walk' copies the nearby 'to fish', which is not one of the list items. 'She walks' is a whole statement, and 'walked' is a past-tense verb.`,
      },
    ],
  },
  [r`Which is right? 'The guide spoke both in Spanish and ___ (English / in English).'`]: {
    kind: 'concept',
    more: [
      {
        question: r`Visitors may reach the island either by taking the morning ferry or ______ a seat on the mail plane.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`to book`, r`they book`, r`booked`, r`by booking`],
        correctAnswer: 3,
        explanation: r`'Either' is followed by 'by taking', so 'or' must be followed by 'by' and an -ing word: 'by booking'. 'To book' is a 'to' verb, 'they book' is a whole statement, and 'booked' is a past-tense verb. None of them matches 'by taking'.`,
      },
      {
        question: r`The old map shows neither where the river begins nor ______ the sea.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`its reaching`, r`does it reach`, r`to reach`, r`where it reaches`],
        correctAnswer: 3,
        explanation: r`'Neither' is followed by a 'where' clause, 'where the river begins', so 'nor' needs a 'where' clause too: 'where it reaches'. 'Its reaching' is an -ing phrase, 'does it reach' is a question form, and 'to reach' is a 'to' verb, so each breaks the pair.`,
      },
    ],
  },
  [r`Fix the comparison: 'The beak of a toucan is longer than a parrot.'`]: {
    kind: 'concept',
    more: [
      {
        question: r`According to the survey, the rent for a studio in the harbor district is now higher than ______

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`those of a house inland.`, r`that of a house inland.`, r`a house inland.`, r`houses inland are.`],
        correctAnswer: 1,
        explanation: r`The left side is 'the rent', a singular noun, so the right side must be a rent too: 'that of a house inland'. 'Those of' is plural and cannot stand in for 'rent'. 'A house inland' and 'houses inland are' compare a rent with buildings.`,
      },
      {
        question: r`Measured from tip to tip, the wingspan of the wandering albatross is greater than ______

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`any other bird.`, r`any other bird's.`, r`those of any other bird.`, r`any other birds.`],
        correctAnswer: 1,
        explanation: r`The left side is 'the wingspan', so the right side must be a wingspan as well. The possessive 'any other bird's' means 'any other bird's wingspan'. 'Any other bird' and 'any other birds' compare a wingspan with animals, and 'those of' is plural where 'wingspan' is singular.`,
      },
    ],
  },
  [r`Which is right? 'Mount Elbrus is higher than (any peak / any other peak / that of any other peak) in Europe.'`]: {
    kind: 'concept',
    more: [
      {
        question: r`Zofia Marek has repaired more of the village's clocks than ______

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`anyone in her family.`, r`that of anyone else in her family.`, r`anyone else in her family.`, r`anyone else's in her family.`],
        correctAnswer: 2,
        explanation: r`Marek belongs to her own family, so the comparison needs 'else': 'anyone else in her family'. Without 'else' she is compared with a group that includes her. 'That of' and 'anyone else's' are over-corrections, because a person is already being compared with people.`,
      },
      {
        question: r`Engineers confirmed that the new ferry crosses the bay more quickly than ______

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`that of the old steamship.`, r`the old steamship's.`, r`the old steamship did.`, r`those of the old steamship.`],
        correctAnswer: 2,
        explanation: r`The sentence compares one boat's crossing with another's: the new ferry crosses more quickly than the old steamship did. The two sides already match, so nothing needs to stand in for a noun. 'That of', 'those of' and the possessive are over-corrections with no noun to refer to.`,
      },
    ],
  },
  [r`Which small word completes each phrase? 'as fast ___ a horse', 'regarded ___ a classic', 'capable ___ flight'.`]: {
    kind: 'concept',
    more: [
      {
        question: r`The cave paintings were once attributed ______ a single artist, but new dating shows that they were made over several centuries.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`with`, r`to`, r`as`, r`for`],
        correctAnswer: 1,
        explanation: r`'Attributed' takes one fixed partner, 'to': work is attributed to the person thought to have made it. 'With', 'as' and 'for' are partners of other words ('credited with', 'regarded as', 'known for') and are not standard after 'attributed'.`,
      },
      {
        question: r`Although the two birds look alike, the song of the marsh wren differs ______ that of the house wren in both pitch and speed.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`than`, r`to`, r`with`, r`from`],
        correctAnswer: 3,
        explanation: r`The standard partner of 'differ' is 'from': one thing differs from another. 'Than' belongs with 'more', 'less' or an '-er' word, and the sentence has none. 'To' and 'with' are not standard partners of 'differs' in a comparison of two things.`,
      },
    ],
  },
  [r`Which is right? 'The three (sisters / sister's / sisters') shop sells only candles.'`]: {
    kind: 'concept',
    more: [
      {
        question: r`The museum has restored the two ______ so that visitors can see how the ships were steered.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`ships' wheels`, r`ship's wheels`, r`ships wheels`, r`ships' wheel's`],
        correctAnswer: 0,
        explanation: r`The text speaks of 'the ships', so there are several owners: 'ships''. The wheels own nothing and are simply plural: 'wheels'. 'Ship's wheels' has one ship, 'ships wheels' shows no ownership, and 'wheel's' has an apostrophe with nothing to own.`,
      },
      {
        question: r`The library's reading room for young visitors holds more than two thousand ______

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`children's books.`, r`childrens' books.`, r`childrens books.`, r`children's book's.`],
        correctAnswer: 0,
        explanation: r`'Children' is a plural that does not end in s, so its possessive is formed with 's: 'children's'. The books own nothing and are simply plural. 'Childrens'' and 'childrens' assume a plural 'childrens' that does not exist, and 'book's' has an apostrophe with nothing to own.`,
      },
    ],
  },
  [r`Its or it's? 'The glacier has lost half of ___ ice.' What is the test?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The two potters sell ______ bowls at a market stall that has been in the family for decades.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`they're`, r`there`, r`theirs`, r`their`],
        correctAnswer: 3,
        explanation: r`The bowls belong to the potters, so the possessive 'their' is correct. 'They're' means 'they are', and 'sell they are bowls' fails the test. 'There' names a place, and 'theirs' stands alone and cannot come before a noun.`,
      },
      {
        question: r`The committee has not yet decided ______ design will be used for the new footbridge.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`who's`, r`whose`, r`whos'`, r`who`],
        correctAnswer: 1,
        explanation: r`The design belongs to someone, so the possessive 'whose' is needed. 'Who's' means 'who is' or 'who has', and 'decided who is design will be used' makes no sense. 'Whos'' is not a word, and 'who' shows no ownership.`,
      },
    ],
  },
}
