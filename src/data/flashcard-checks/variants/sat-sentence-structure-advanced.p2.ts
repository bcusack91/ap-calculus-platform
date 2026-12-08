import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-sentence-structure-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

const STEM = 'Which choice completes the text so that it conforms to the conventions of Standard English?'

export const variants: Record<string, CardCheckVariants> = {
  [r`'Since the quota was introduced in 2012, the stock ___' — which tense?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student wrote "Since the bakery moved to Elm Street in 2017, its sales doubled." What should replace "doubled"?`,
        options: [r`have doubled`, r`had doubled`, r`double`, r`were doubling`],
        correctAnswer: 0,
        explanation: r`"Since…2017" opens a span that runs to the present, so the verb needs the present perfect, and the plural "sales" takes "have doubled." "Had doubled" needs a later past moment that the sentence does not give. "Double" cannot reach back to 2017, and "were doubling" leaves the span closed in the past.`,
      },
      {
        question: r`The paper mill upstream shut down for good in 1976, and trout ______ in the river below it ever since.

` + STEM,
        options: [r`thrived`, r`had thrived`, r`have thrived`, r`thrive`],
        correctAnswer: 2,
        explanation: r`"Ever since" describes a span from 1976 to the present, so the present perfect "have thrived" is required. "Thrived" is tempting because "shut down" is simple past, but the simple past would close the period that "ever since" keeps open. "Had thrived" would describe a time before 1976, and "thrive" cannot cover a span that began in the past.`,
      },
    ],
  },
  [r`A closed past period ('in 1834', 'in the two years after the vote') with no link to the present: which tense?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In 1869, the year the railroad finally reached the valley, its farmers ______ their first wheat crop to markets in the East.

` + STEM,
        options: [r`have shipped`, r`shipped`, r`had shipped`, r`ship`],
        correctAnswer: 1,
        explanation: r`"In 1869" names a closed past period with no link to the present, so the simple past "shipped" is correct. "Have shipped" cannot sit inside a dated past year. "Had shipped" needs a later past moment to look back from, and the railroad's arrival happens in the same year, not after. "Ship" puts a dated event in the present.`,
      },
      {
        question: r`Which sentence uses the present perfect correctly?`,
        options: [
          r`The council has voted on the budget in the spring of 2009.`,
          r`The council has voted on the budget during the war years.`,
          r`The council has voted on the budget late last spring.`,
          r`The council has voted on the budget twice since 2009.`,
        ],
        correctAnswer: 3,
        explanation: r`The present perfect needs a link to now, and "twice since 2009" counts votes over a span that reaches the present. "In the spring of 2009," "during the war years" and "late last spring" each name a closed past period, which takes the simple past "voted."`,
      },
    ],
  },
  [r`Series item blank after 'asked the volunteers to sort..., to label..., and ___'`]: {
    kind: 'concept',
    more: [
      {
        question: r`The receptionist's job involves sorting the incoming mail, answering the phones, and ______ visitors at the front desk.

` + STEM,
        options: [r`to greet`, r`greets`, r`greeting`, r`the greeting of`],
        correctAnswer: 2,
        explanation: r`The frame is "The receptionist's job involves," and the first two items are the -ing forms "sorting" and "answering," so the third must be "greeting." "To greet" is an infinitive and "greets" a present-tense verb, so both break the list's form. "The greeting of" is a noun phrase that matches neither item.`,
      },
      {
        question: r`A student checks this sentence: "The manual tells drivers to check the tire pressure weekly, to rotate the tires each spring, and that they should replace the wipers every year." What is wrong with it?`,
        options: [
          r`The third item is a clause, not an infinitive like the first two.`,
          r`The second item needs its own "and" to join it to the first item.`,
          r`"Weekly" should be "every week" to match "each spring" exactly.`,
          r`"Tells" should be "told" to match the past form of the other verbs.`,
        ],
        correctAnswer: 0,
        explanation: r`The frame "tells drivers" takes "to check" and "to rotate," so the third item must be "to replace the wipers every year"; "that they should replace" switches to a clause. Only the last item in a series takes "and." "Weekly" and "each spring" are both correct, and "check" and "rotate" are infinitives, not past forms.`,
      },
    ],
  },
  [r`Series of past-tense verbs ('The pilot checked..., radioed..., and ___'). Why do 'was circling' and 'would circle' fail?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Each morning the baker lights the ovens, weighs out the flour, and ______ the first loaves before six o'clock.

` + STEM,
        options: [r`shaped`, r`is shaping`, r`shaping`, r`shapes`],
        correctAnswer: 3,
        explanation: r`The frame is "the baker," and the first two verbs are the simple present "lights" and "weighs," so the third is "shapes." "Shaped" switches to the past, and "is shaping" switches to the progressive, so both break the list's form. "Shaping" is a participle and cannot be the third verb of the subject.`,
      },
      {
        question: r`Which revision of the last item makes this sentence correct? "The volunteers cleared the trail, repaired two footbridges, and were painting the trail markers."`,
        options: [
          r`would paint the trail markers`,
          r`painted the trail markers`,
          r`painting the trail markers`,
          r`had been painting the markers`,
        ],
        correctAnswer: 1,
        explanation: r`The first two verbs are the simple past "cleared" and "repaired," so the third must be the simple past "painted." "Would paint" and "had been painting" are real past forms, but they change the form of the list. "Painting" is a participle that cannot serve as a verb of "The volunteers."`,
      },
    ],
  },
  [r`Sentence opens with a place phrase: 'Inside the cellar ___ the barrels of last year's cider.'`]: {
    kind: 'concept',
    more: [
      {
        question: r`Behind the crumbling walls of the two abandoned chapels ______ a single oak that had survived the fire of 1890.

` + STEM,
        options: [r`stand`, r`stood`, r`were standing`, r`have stood`],
        correctAnswer: 1,
        explanation: r`Turned round, the sentence reads "A single oak…stood behind the crumbling walls," so the subject is the singular "oak," and "had survived" sets the scene in the past. "Stood" passes both checks. "Stand," "were standing" and "have stood" are plural forms that agree with "walls" or "chapels," which sit inside the opening prepositional phrase.`,
      },
      {
        question: r`In the sentence "Across the street from the twin towers of the cathedral ______ a row of narrow houses," what is the subject of the verb that fills the blank?`,
        options: [r`street`, r`towers`, r`cathedral`, r`row`],
        correctAnswer: 3,
        explanation: r`The sentence is inverted: turned round, it reads "A row of narrow houses ______ across the street," so the subject is "row" and the verb is singular. "Street," "towers" and "cathedral" are all objects of prepositions in the opening phrase, and "houses" sits inside "of narrow houses."`,
      },
    ],
  },
  [r`'Neither the coaches nor the referee ___': which subject controls the verb?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Neither the captain nor the two officers on watch ______ aware of the iceberg until it lay less than a mile ahead.

` + STEM,
        options: [r`were`, r`was`, r`is`, r`has been`],
        correctAnswer: 0,
        explanation: r`With "neither…nor," the verb agrees with the nearer subject, here the plural "officers," and the story is in the past, so "were" is correct. "Was" agrees with "captain," the farther half of the pair. "Is" and "has been" are singular and also break the past setting.`,
      },
      {
        question: r`Which of these sentences about who holds the office keys is correct?`,
        options: [
          r`Either the manager or the clerks is responsible for the keys.`,
          r`Neither the clerks nor the manager are responsible for the keys.`,
          r`Either the clerks or the manager is responsible for the keys.`,
          r`Neither the manager nor the clerks is responsible for the keys.`,
        ],
        correctAnswer: 2,
        explanation: r`In "Either the clerks or the manager is," the verb agrees with "manager," the subject nearer to it. In the other three the verb follows the farther subject: "the clerks…are" ignores the nearer "manager," and the two sentences ending in "the clerks is" pair a plural near subject with a singular verb.`,
      },
    ],
  },
  [r`'The pilot, along with three engineers and a navigator, ___': singular or plural verb?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which of these subjects takes a plural verb?`,
        options: [
          r`The mayor, along with her aides,`,
          r`The mayor, as well as her aides,`,
          r`The mayor, together with her aides,`,
          r`The mayor and her two closest aides`,
        ],
        correctAnswer: 3,
        explanation: r`Only "and" builds a compound subject, so "The mayor and her two closest aides" takes a plural verb. "Along with," "as well as" and "together with" add people to the picture without adding them to the subject, so each of those subjects is still the singular "mayor."`,
      },
      {
        question: r`The lead author of the study, as well as the nine coauthors at three other universities, ______ that the results must be repeated with a larger sample.

` + STEM,
        options: [r`agree`, r`agrees`, r`have agreed`, r`are agreeing`],
        correctAnswer: 1,
        explanation: r`"As well as" never makes a subject plural, so strike the phrase between the commas: "The lead author ______ that the results must be repeated." The singular "agrees" fits. "Agree," "have agreed" and "are agreeing" are plural forms that count the nine coauthors as part of the subject.`,
      },
    ],
  },
  [r`'Every one of the five wells ___ dry since the drought began': two checks stacked on one blank`]: {
    kind: 'concept',
    more: [
      {
        question: r`Each of the two bridges built over the canal in the 1880s ______ a toll until the city bought both of them in 1921.

` + STEM,
        options: [r`has charged`, r`have charged`, r`charged`, r`charge`],
        correctAnswer: 2,
        explanation: r`"Each" is singular, and "until the city bought both of them in 1921" closes the period in the past, so the simple past "charged" passes both checks. "Has charged" passes on number but fails on tense, since nothing links the tolls to now. "Have charged" and "charge" are plural and fail on number.`,
      },
      {
        question: r`For the blank in "The variety of crops grown in the valley ______ since the irrigation canal opened," which option passes the number check but fails the tense check?`,
        options: [r`grew`, r`has grown`, r`have grown`, r`grow`],
        correctAnswer: 0,
        explanation: r`"Grew" can follow the singular "variety," but "since" needs the present perfect, so it fails only on tense. "Has grown" passes both checks and is the correct answer to the item itself. "Have grown" fails on number, and "grow" fails on number and on tense.`,
      },
    ],
  },
  [r`'Not only for X but also ___' / 'less for X than ___' — what must follow the second half?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The new grant pays both for the laboratory equipment and ______ the technicians who keep it running.

` + STEM,
        options: [r`to`, r`for`, r`on`, r`toward`],
        correctAnswer: 1,
        explanation: r`After "both" comes "for" and a noun phrase, so after "and" must come the same word: "for the technicians." "To," "on" and "toward" are prepositions too, but none is the one the first half uses, so the two halves of the pair no longer match and "pays to the technicians" changes the meaning.`,
      },
      {
        question: r`Which sentence keeps its matched pair parallel?`,
        options: [
          r`The fair is known not for its music but because of its food.`,
          r`The fair is known less for its music than its food.`,
          r`The fair is known not only for its music but also its food.`,
          r`The fair is known not for its music but for its food.`,
        ],
        correctAnswer: 3,
        explanation: r`In "not for its music but for its food," the word after each marker is "for," so the halves match. "But because of" swaps in a different phrase with a similar meaning. "Than its food" and "but also its food" drop the "for" that follows the first marker, which does not carry over.`,
      },
    ],
  },
  [r`'thanked the crew not only for its speed but also ___': why does 'its care' fail when 'for its care' works?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The guide thanked the hikers for not only their stamina but also ______ on the long descent.

` + STEM,
        options: [r`their steady good humor`, r`for their good humor`, r`because of their humor`, r`with their good humor`],
        correctAnswer: 0,
        explanation: r`Here "for" stands before "not only," so it governs both halves, and the halves themselves are noun phrases: "their stamina" and "their good humor." Adding "for" after "but also" would repeat a word that already covers the pair. "Because of their humor" and "with their good humor" bring in prepositions that the first half does not have.`,
      },
      {
        question: r`The new rule applies not only to drivers of trucks but also ______ who tow trailers longer than six meters.

` + STEM,
        options: [r`drivers`, r`for drivers`, r`to drivers`, r`with drivers`],
        correctAnswer: 2,
        explanation: r`"To" stands after "not only," so it belongs to the first half alone and must be repeated after "but also": "to drivers." "Drivers" drops the preposition. "For drivers" and "with drivers" use prepositions the first half does not use, so the two halves no longer match.`,
      },
    ],
  },
}
