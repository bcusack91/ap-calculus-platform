import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-english-agreement-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`The choices are one verb in different forms, such as 'is / are / was / have been'. What is being tested, and what do you do first?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The flavor of the wild berries in these jams [shine] through in every spoonful.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`shines`, r`have shone`, r`are shining`],
        correctAnswer: 1,
        explanation: r`The choices are forms of one verb, so find the subject instead of trusting the ear. Cross out "of the wild berries in these jams" and the subject is "flavor," singular, so the verb is "shines." "Shine," "have shone" and "are shining" are plural forms that agree with "berries" or "jams," the nouns closest to the verb.`,
      },
      {
        question: r`Which set of answer choices tells you to stop judging by sound and find the subject of a verb?`,
        options: [
          r`was / were / has been / have been`,
          r`its / their / it's / they're`,
          r`who / whom / whoever / whomever`,
          r`then / than / though / thought`,
        ],
        correctAnswer: 0,
        explanation: r`Choices that give one verb in singular and plural forms ("was" and "has been" against "were" and "have been") signal subject-verb agreement, so the move is to find the subject and match its number. A set built on "its" and "their" tests pronoun agreement, "who" and "whom" test pronoun case, and "then" and "than" test word choice.`,
      },
    ],
  },
  [r`'The box of old maps in the closets ___ heavy.' Which words do you cross out to find the subject?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which version of this sentence about a school mural is correct?`,
        options: [
          r`The mural, painted by students from both art clubs, have covered the wall.`,
          r`The mural, painted by students from both art clubs, cover the east wall.`,
          r`The mural, painted by students from both art clubs, covers the east wall.`,
          r`The murals, painted by a student from the art club, covers the east wall.`,
        ],
        correctAnswer: 2,
        explanation: r`Lift out the phrase between the two commas, "painted by students from both art clubs," and the subject is "mural," singular, so the verb is "covers." "Cover" and "have covered" are plural forms that agree with "students" or "clubs" inside the commas. The version with "murals" has a plural subject but keeps the singular "covers."`,
      },
      {
        question: r`In the sentence "The keys to the gate at the back of the gardens ___ missing," what is the subject of the missing verb?`,
        options: [r`gate`, r`back`, r`gardens`, r`keys`],
        correctAnswer: 3,
        explanation: r`"To the gate," "at the back" and "of the gardens" are all prepositional phrases, and the subject is never inside one. Crossing them out leaves "The keys ... missing," so the subject is "keys" and the verb is "are." "Gate," "back" and "gardens" each sit inside one of the phrases.`,
      },
    ],
  },
  [r`'The mayor, along with two aides, ___ at the opening.' Does 'along with' make the subject plural?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The bakery's owner, as well as two of the cooks, [intend] to enter the pie contest.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`intends`, r`are intending`, r`have intended`],
        correctAnswer: 1,
        explanation: r`"As well as two of the cooks" is an add-on phrase between commas, so it does not join the subject. The subject is "owner," singular, and the verb is "intends." "Intend," "are intending" and "have intended" are plural forms that treat "as well as" as if it meant "and."`,
      },
      {
        question: r`In "The singer, along with the drummer, ___ on stage," which change would make the plural verb "are" correct?`,
        options: [
          r`Write "The singer and the drummer"`,
          r`Write "The singer with the drummer"`,
          r`Write "The singer as well as the drummer"`,
          r`Write "The singer, together with the drummer,"`,
        ],
        correctAnswer: 0,
        explanation: r`Only "and" joins two subjects into a plural compound subject, so "The singer and the drummer are" is correct. "With," "as well as" and "together with" are add-on words: the subject stays "singer," which is singular, so each of those versions would still need "is."`,
      },
    ],
  },
  [r`'There ___ several reasons' and 'Beside the dock ___ two warehouses': where is the subject in each?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which version of this sentence about a bus is correct?`,
        options: [
          r`There was just four empty seats on the last bus.`,
          r`There's just four empty seats on the last bus.`,
          r`There has been just four empty seats on the last bus.`,
          r`There were just four empty seats on the last bus.`,
        ],
        correctAnswer: 3,
        explanation: r`"There" is never the subject. The subject comes after the verb and is "seats," which is plural, so the verb is "were." "Was" and "has been" are singular, and "There's" is short for "There is," the spoken habit the ACT marks wrong before a plural subject.`,
      },
      {
        question: r`Which choice completes the sentence correctly?

"Behind the tall hedges along the road ___ an old stone cottage."`,
        options: [r`stand`, r`have stood`, r`stands`, r`were standing`],
        correctAnswer: 2,
        explanation: r`The sentence opens with a place phrase, so turn it around to find the subject: "An old stone cottage stands behind the tall hedges." "Cottage" is singular, so the verb is "stands." "Stand," "have stood" and "were standing" are plural forms that agree with "hedges," a noun inside the opening phrase.`,
      },
    ],
  },
  [r`'The size of the crowd and the noise it made ___ a surprise.' Singular or plural verb?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The museum's map and its audio guide [is available] free at the front desk.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`was available`, r`are available`, r`has been available`],
        correctAnswer: 2,
        explanation: r`"The museum's map" and "its audio guide" are two things joined by "and," so the subject is plural and takes "are available." "Is available," "was available" and "has been available" are singular forms that treat the map and the guide as a single item.`,
      },
      {
        question: r`Which subject would need a plural verb, as in "___ are ready on the counter"?`,
        options: [
          r`The tray of muffins and the pot of tea`,
          r`The tray of muffins with the pot of tea`,
          r`The tray of muffins as well as the tea`,
          r`The tray of fresh muffins and rolls`,
        ],
        correctAnswer: 0,
        explanation: r`In "The tray of muffins and the pot of tea," "and" joins two subjects, "tray" and "pot," so the verb is plural. "With" and "as well as" are add-on words that leave "tray" as a singular subject. In "The tray of fresh muffins and rolls," the "and" sits inside the "of" phrase, so the only subject is still "tray."`,
      },
    ],
  },
  [r`'Either the two assistants or the professor ___ (unlock) the room each morning.' Which subject does the verb match, and which form is right?`]: {
    kind: 'concept',
    more: [
      {
        question: r`By now, either the twins or their cousin [has fed] the cat.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`have fed`, r`are feeding`, r`were feeding`],
        correctAnswer: 0,
        explanation: r`With "either ... or," the verb matches the nearer subject, "cousin," which is singular, so "has fed" is already correct. "Have fed," "are feeding" and "were feeding" are plural forms that match "twins," the farther subject, or treat "or" as if it were "and."`,
      },
      {
        question: r`Which version of this sentence about a kitchen is correct?`,
        options: [
          r`Neither the oven nor the burners works.`,
          r`Neither the burners nor the oven work.`,
          r`Neither the burners nor the oven are working.`,
          r`Neither the oven nor the burners work.`,
        ],
        correctAnswer: 3,
        explanation: r`With "neither ... nor," the verb matches the nearer subject. In "Neither the oven nor the burners," the nearer subject is "burners," plural, so "work" is right and "works" is wrong. When "the oven" comes last, the nearer subject is singular and needs "works" or "is working," so "work" and "are working" are both wrong.`,
      },
    ],
  },
  [r`'The jury ___ reached ___ verdict.' Which verb and which pronoun does a collective noun take?`]: {
    kind: 'concept',
    more: [
      {
        question: r`After three hours of debate, the committee [have voted] to repave Main Street.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`has voted`, r`were voting`, r`are voting`],
        correctAnswer: 1,
        explanation: r`"Committee" is a collective noun naming one group, so it is singular on the ACT. Swap in "it": "it has voted." "Have voted," "were voting" and "are voting" are plural forms that count the members one by one instead of treating the committee as a unit.`,
      },
      {
        question: r`Which choice completes the sentence correctly?

"The Okafor family ___ farm at the end of this season."`,
        options: [r`are selling its`, r`are selling their`, r`is selling its`, r`is selling their`],
        correctAnswer: 2,
        explanation: r`"Family" is a collective noun, one group, so both words must be singular: "it is selling its farm" works, so "The family is selling its farm." "Are selling their" treats the family as many people, and the two mixed versions fix only one of the two words.`,
      },
    ],
  },
  [r`Which indefinite pronouns are always singular on the ACT, and which are always plural?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Everything in the two storage rooms [has been] packed into crates.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`have been`, r`were`, r`are being`],
        correctAnswer: 0,
        explanation: r`Words ending in "-thing" are always singular, so "Everything ... has been" is already correct. "In the two storage rooms" is a phrase in the way. "Have been," "were" and "are being" are plural forms that agree with "rooms," the noun next to the verb.`,
      },
      {
        question: r`In which of these sentences about party guests is the verb correct?`,
        options: [
          r`Few of the guests has arrived.`,
          r`Both of the guests has arrived.`,
          r`Neither of the guests have arrived.`,
          r`Each of the guests has arrived.`,
        ],
        correctAnswer: 3,
        explanation: r`"Each" is always singular, so "Each of the guests has arrived" is correct (each one has). "Few" and "both" are always plural and need "have," and "neither" is always singular and needs "has," so the other three sentences pair the pronoun with the wrong verb.`,
      },
    ],
  },
  [r`'Neither of the bridges ___ open' and 'Neither the bridge nor the roads ___ open': which verb goes in each?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Neither of the goalies [have ever missed] a practice this season.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`were ever missing`, r`are ever missing`, r`has ever missed`],
        correctAnswer: 3,
        explanation: r`Cross out "of the goalies" and the subject is "Neither," which is always singular: "neither one has." The verb is "has ever missed." "Have ever missed," "were ever missing" and "are ever missing" are plural forms that agree with "goalies," a noun inside the "of" phrase.`,
      },
      {
        question: r`Which pair of verbs completes both sentences correctly?

"Neither of the cabins ___ heat." "Neither the cabin nor the tents ___ heat."`,
        options: [r`have ... have`, r`has ... have`, r`has ... has`, r`have ... has`],
        correctAnswer: 1,
        explanation: r`"Neither of the cabins" is always singular, so it takes "has." In "Neither the cabin nor the tents," the nearer noun decides, and "tents" is plural, so it takes "have." The other pairs either treat "Neither of" as plural or make the second verb match "cabin," the farther noun.`,
      },
    ],
  },
  [r`'The museum, which holds nine thousand paintings, will close ___ east wing.' How do you pick the pronoun?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which choice completes the sentence correctly?

"The geese that nest beside the reservoir fly south in October, and the town celebrates ___ return each spring."`,
        options: [r`its`, r`her`, r`their`, r`our`],
        correctAnswer: 2,
        explanation: r`Ask whose return it is: the geese come back, so the antecedent is "geese," plural, and the pronoun is "their." "Its" is pulled toward "town" or "reservoir," singular nouns closer to the blank, "her" has no woman to refer to, and "our" shifts to first person.`,
      },
      {
        question: r`Which choice completes the sentence correctly?

"The vase on the shelf of old books was cracked, so Lena wrapped ___ in tape."`,
        options: [r`it`, r`them`, r`those`, r`they`],
        correctAnswer: 0,
        explanation: r`What was cracked is what Lena wrapped, and that is the "vase," one thing, so the pronoun is "it." "Them" and "those" are pulled toward "books," the plural noun right before the verb, and "they" is a plural subject form that cannot follow "wrapped."`,
      },
    ],
  },
  [r`The bracket holds a pronoun and its verb, and the choices are 'it use / they uses / it uses / they use'. How do you choose?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which version of this sentence about wild horses is correct?`,
        options: [
          r`The island's wild horses need water, so in dry summers it walks to the spring.`,
          r`The island's wild horses need water, so in dry summers they walks to the spring.`,
          r`The island's wild horses need water, so in dry summers it walk to the spring.`,
          r`The island's wild horses need water, so in dry summers they walk to the spring.`,
        ],
        correctAnswer: 3,
        explanation: r`The ones walking to the spring are the "horses," plural, so the pronoun and the verb must both be plural: "they walk." "It walks" treats the herd as one thing or points to "island." "They walks" and "it walk" each fix one word and break the other.`,
      },
      {
        question: r`In a sentence about two kittens, a student changes "[it keep]" to "they keeps." What is still wrong?`,
        options: [
          r`The pronoun still does not match "kittens."`,
          r`The verb still does not match "they."`,
          r`Both words are now wrong for "kittens."`,
          r`Nothing; "they keeps" matches "kittens."`,
        ],
        correctAnswer: 1,
        explanation: r`"They" now matches the plural "kittens," but a plural pronoun needs a plural verb, and "keeps" is singular: the full fix is "they keep." The pronoun is no longer the problem, and "they keeps" is not correct, because it fixes one word and leaves the other wrong.`,
      },
    ],
  },
  [r`'When Priya called her aunt, she was at work.' What is wrong with 'she', and what is the fix?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which version of this sentence about a county fair is clear?`,
        options: [
          r`At the county fair, the judges award ribbons for the biggest pumpkins.`,
          r`At the county fair, they award ribbons for the biggest pumpkins.`,
          r`At the county fair, he awards ribbons for the biggest pumpkins.`,
          r`At the county fair, those award ribbons for the biggest pumpkins.`,
        ],
        correctAnswer: 0,
        explanation: r`No people have been named, so "they," "he" and "those" have no noun to stand for, even though "they" sounds normal in speech. The fix is a noun, and "the judges" tells the reader who awards the ribbons.`,
      },
      {
        question: r`In which sentence does the pronoun have exactly one noun it can stand for?`,
        options: [
          r`Theo told his brother that he had won.`,
          r`When Ana met Rosa, she was very nervous.`,
          r`Theo locked the shed before he left for work.`,
          r`At the clinic, they examined the boy first.`,
        ],
        correctAnswer: 2,
        explanation: r`In "Theo locked the shed before he left for work," Theo is the only person named, so "he" is clear and needs no change. "He" in the sentence about Theo's brother and "she" in the sentence about Ana and Rosa could each mean two people, and "they" at the clinic stands for no noun at all.`,
      },
    ],
  },
  [r`'When hikers reach the summit, you can see three states.' Which pronoun belongs, and how do you tell?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which choice completes the passage correctly?

"When you start a vegetable garden, test the soil first. If ___ skip this step, the seeds may never sprout."`,
        options: [r`they`, r`you`, r`one`, r`we`],
        correctAnswer: 1,
        explanation: r`The passage speaks to "you" outside the blank ("When you start" and the command "test the soil"), so it stays in second person: "If you skip this step." "One" shifts to third person (and would need "skips"), "we" shifts to first person, and "they" has no noun to stand for.`,
      },
      {
        question: r`Which version of this sentence about sailing keeps the same person throughout?`,
        options: [
          r`If one wants to learn to sail, you should start on a calm lake.`,
          r`If one wants to learn to sail, they should start on a calm lake.`,
          r`If one wants to learn to sail, we should start on a calm lake.`,
          r`If one wants to learn to sail, one should start on a calm lake.`,
        ],
        correctAnswer: 3,
        explanation: r`The sentence opens with "one," and "one" pairs only with "one," so "one should start" is correct. "You" and "we" shift to second or first person, and "they" is plural and has no plural noun to stand for.`,
      },
    ],
  },
  [r`'The coach asked Dario and I to carry the nets.' What test picks the right pronoun?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The guide showed [Lucia and we] the room where the treaty was signed.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`Lucia and ourselves`, r`Lucia and us`, r`we and Lucia`],
        correctAnswer: 2,
        explanation: r`Drop "Lucia and": "The guide showed us the room" works, and "showed we the room" does not, so the object form "us" is needed. "We and Lucia" only changes the order and keeps the subject form. "Ourselves" only points back to a subject "we," and the subject here is "The guide."`,
      },
      {
        question: r`Ana wrote "Kofi and them won the relay." What does the drop test show?`,
        options: [
          r`"Them won" fails, so it should be "they."`,
          r`"Them won" works, so "them" is correct.`,
          r`"Kofi won" works, so "them" is correct.`,
          r`"Them won" fails, so it should be "themselves."`,
        ],
        correctAnswer: 0,
        explanation: r`Cover "Kofi and" and read what is left: "Them won the relay" fails, so the pronoun needs the subject form, "Kofi and they won." Checking "Kofi won" tests the wrong word, and "themselves" only points back to a subject, so it cannot be one.`,
      },
    ],
  },
  [r`'between you and I' and 'Send it to Jo or myself': what is wrong with each?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which sentence uses the word "myself" correctly?`,
        options: [
          r`Jo and myself will water the plants.`,
          r`Jo asked myself to water the plants.`,
          r`The plants were watered by Jo and myself.`,
          r`I reminded myself to water the plants.`,
        ],
        correctAnswer: 3,
        explanation: r`"Myself" only points back to a subject "I," as in "I reminded myself." It never replaces "I" or "me": "Jo and myself will water" needs "I," and "Jo asked myself" and "by Jo and myself" need "me."`,
      },
      {
        question: r`The landlord left a note on the door for [Sam and I] about the broken heater.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`Sam and me`, r`Sam and myself`, r`I and Sam`],
        correctAnswer: 1,
        explanation: r`"For" is a preposition, so the pronoun after it takes the object form; drop "Sam and" and "a note for me" works while "a note for I" does not. "I and Sam" keeps the subject form, and "myself" only points back to a subject "I," which this sentence does not have.`,
      },
    ],
  },
  [r`The choices include 'who' and 'whom'. Which words in the sentence decide between them?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which version of this sentence about a diver is correct?`,
        options: [
          r`The diver whom found the shipwreck spoke at our school.`,
          r`The diver which found the shipwreck spoke at our school.`,
          r`The diver who found the shipwreck spoke at our school.`,
          r`The diver whose found the shipwreck spoke at our school.`,
        ],
        correctAnswer: 2,
        explanation: r`The verb "found" comes right after the pronoun, so the pronoun is its subject: "she found the shipwreck." That calls for "who." "Whom" is the object form, "which" is for things, and "whose" shows possession and needs a noun after it.`,
      },
      {
        question: r`Which choice completes the sentence correctly?

"The chef ___ most critics agree makes the city's best soup is opening a second restaurant."`,
        options: [r`whom`, r`who`, r`which`, r`whose`],
        correctAnswer: 1,
        explanation: r`"Most critics agree" is an inserted clause; skip it and the sentence reads "The chef who makes the city's best soup," so the pronoun is the subject of "makes" and takes "who." "Whom" is tempting because "most critics" follows the pronoun, but "critics" is the subject of "agree," not of "makes." "Which" is for things, and "whose" shows possession.`,
      },
    ],
  },
}
